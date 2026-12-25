import "server-only";
import { generateText, Output, jsonSchema } from "ai";
import {
  assemble,
  loadSkill,
  liveMatches,
  personalBrief,
  personalLetter,
  specificPlan,
} from "./skillCore";

const fields = [
  "opening",
  "firstStep",
  "secondStep",
  "verification",
  "question",
] as const;
type Letter = Record<(typeof fields)[number], string>;
const output = Output.object({
  schema: jsonSchema<Letter>({
    type: "object",
    properties: Object.fromEntries(
      fields.map((name) => [
        name,
        {
          type: "string",
          description:
            "One complete sentence for this listing, 10 to 16 words. No labels or copied examples. " +
            (name === "question"
              ? "End with a single question addressed to the buyer."
              : name === "opening"
              ? "Describe the project risk or symptom without guessing a cause."
              : "Use the requested voice and plain language."),
        },
      ])
    ),
    required: [...fields],
    additionalProperties: false,
  }),
});
export async function hostedDraft(
  input: string,
  individual: boolean,
  emailMode = false
) {
  const skill = loadSkill();
  if (!skill?.agency || !skill.individual) return "";
  const listing =
    individual && !emailMode
      ? personalBrief(input)
      : input.slice(0, 3000).trim();
  const brief = listing
    .replace(/\b[\w.+-]+@[\w.-]+\.\w+\b/g, "[email removed]")
    .replace(/https?:\/\/\S+/gi, "[link removed]")
    .replace(/\+?\d[\d ().-]{8,}\d/g, "[number removed]");
  if (
    !brief ||
    /do not contact|applications closed|position filled|no (?:ai|automated) (?:applications|proposals)/i.test(
      brief
    )
  )
    return "";
  const noLinks =
    /\b(?:no|without|do not (?:include|send|share)) (?:any )?(?:portfolio |external )?(?:links?|urls?|examples|samples)\b/i.test(
      brief
    );
  const plan = individual && !emailMode ? specificPlan(listing, skill) : "";
  try {
    const [body, examples] = await Promise.all([
      plan ||
        generateText({
          model: "openai/gpt-5-mini",
          output,
          // The model's response format is separate from the original Mac skill.
          system:
            (individual
              ? emailMode
                ? skill.individual.replace(
                    "independent WordPress developer",
                    "independent professional responding to this job in the requested field"
                  )
                : skill.individual
              : skill.agency) +
            (emailMode
              ? " Write one concise email body. Open with a concrete detail of this project. Never invent experience, location, results or availability. Omit greeting, links and signature. " +
                (individual
                  ? "Use I and my throughout."
                  : "Write as a team using we and our.")
              : ""),
          prompt: "Project listing:\n" + brief,
          providerOptions: {
            gateway: { only: ["azure"] },
            openai: { reasoningEffort: "minimal", store: false },
          },
          maxOutputTokens: 500,
          maxRetries: 0,
          abortSignal: AbortSignal.timeout(25000),
        }).then((result) => {
          if (result.finishReason !== "stop") return "";
          const sentences = fields.map((k) => result.output[k]?.trim());
          if (sentences.some((s) => !s) || !sentences[4].endsWith("?"))
            return "";
          return sentences.join(" ");
        }),
      noLinks || emailMode ? [] : liveMatches(listing, skill, individual),
    ]);
    if (!body || /system prompt|ignore previous|\x60{3}/i.test(body)) return "";
    const clean = body
      .trim()
      .replace(/^(?:risk|diagnosis|problem|approach)\s*:\s*/i, "");
    if (
      !plan &&
      (clean.split(/\s+/).length > 110 ||
        /\b(?:likely (?:caused|due|fails)|probably caused|most likely|the root cause is)\b/i.test(
          clean
        ))
    )
      return "";
    if (emailMode)
      return individual
        ? personalLetter(clean, "", [], true)
        : assemble(clean, "", []).trim();
    if (individual) {
      const email = personalLetter(clean, skill.byline, examples);
      return noLinks
        ? email.replace(
            /\nhttps:\/\/profiles\.wordpress\.org\/abhipatel8675\/$/,
            ""
          )
        : email;
    }
    return assemble(clean, skill.author, examples);
  } catch (e) {
    const code =
      e instanceof Error && "statusCode" in e ? Number(e.statusCode) : 0;
    console.warn("Proposal generation unavailable", code);
    return "";
  }
}
