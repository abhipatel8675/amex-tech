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
              ? "Open with a specific design or implementation choice tied to the brief."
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
  emailMode = false,
  upwork = false,
  report?: (reason: string) => void
) {
  function unavailable(reason: string) {
    report?.(reason);
    return "";
  }
  const skill = loadSkill();
  if (!skill?.agency || !skill.individual)
    return unavailable("The hosted proposal skill is unavailable.");
  const listing =
    individual && !emailMode
      ? personalBrief(input)
      : input.slice(0, 5400).trim();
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
    return unavailable("Check the listing. It may be closed or prohibit automated proposals.");
  const noLinks =
    /\b(?:no|without|do not (?:include|send|share)|don['’]t (?:include|send|share)) (?:any )?(?:portfolio |external )?(?:links?|urls?|examples|samples|portfolio)\b/i.test(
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
              : skill.agency
                  .replace(
                    skill.rules || "___NO_RULES___",
                    "Use the buyer’s own terms. Start from the requested outcome or an observed symptom. Skip generic warnings and self-promotion. Explain the specific action and how to check it. Use only facts provided by the buyer. Ask one question whose answer changes the work."
                  )
                  .replace(
                    /Begin with one sentence about a concrete project risk[\s\S]*$/,
                    "Open with one concrete choice about the requested work and explain how it serves the buyer. Avoid predicting failure, diagnosing an unseen site or inventing scope, deliverable counts, timelines, tests or outcomes. For homepage work, describe the first screen and the visitor action. Vary sentence openings. Use agency voice with we. Give two practical steps, a check tied to the request and one question that changes scope. Omit greeting, biography, links, signature, credentials and prices."
                  )) +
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
    if (!body) return unavailable("The AI returned an incomplete proposal.");
    if (/system prompt|ignore previous|\x60{3}/i.test(body))
      return unavailable("The proposal failed content checks.");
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
      return unavailable("The proposal failed length or accuracy checks.");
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
    return assemble(
      clean,
      skill.author,
      upwork ? examples.slice(0, 6) : examples
    ) || unavailable("The proposal failed the Amex writing checks.");
  } catch (e) {
    const code =
      e instanceof Error && "statusCode" in e ? Number(e.statusCode) : 0;
    console.warn("Proposal generation unavailable", code);
    return unavailable("The proposal service could not finish this draft.");
  }
}
