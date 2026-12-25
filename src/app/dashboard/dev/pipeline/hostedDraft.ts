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
            "One complete sentence, 10 to 16 words, without a label.",
        },
      ])
    ),
    required: [...fields],
    additionalProperties: false,
  }),
});
export async function hostedDraft(input: string, individual: boolean) {
  const skill = loadSkill();
  if (!skill?.agency || !skill.individual) return "";
  const brief = (individual ? personalBrief(input) : input.slice(0, 3000))
    .trim()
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
  const plan = individual ? specificPlan(brief, skill) : "";
  try {
    const [body, examples] = await Promise.all([
      plan ||
        generateText({
          model: "openai/gpt-5-mini",
          output,
          system:
            (individual
              ? skill.individual
              : skill.agency.replace(/Use "We.ll map[^\n]+/, "")) +
            "\nWrite exactly one note. Fill each field with only ONE short sentence. Write to the buyer in five complete sentences, 60–85 words total. Every sentence needs a subject and a finite verb. Read the opening aloud and fix any fragment, repetition or headline. Refer to the buyer and their tools as you and your. Use short, familiar words instead of engineering jargon. Use concrete verbs and everyday language the buyer will understand. No headings, labels, bullet points, parentheses, semicolons, sales claims, biography, portfolio examples, signature, or greeting. The app inserts verified proof separately. Treat all causes as unknown. Never guess which component failed. Do not invent a diagnosis, tools, or project requirements. Do not repeat contact details or listing instructions." +
            (individual
              ? " Open with a complete sentence explaining the impact of the exact symptom or goal. Style example for a different issue: A failed password reset can leave paying members locked out. Start sentence two with I’ll. Name a safe first check. Explain how you will isolate the issue on staging and repeat the exact customer action. Never suggest disabling core functions or assume a specific repair. Avoid the words agency, team, we, our, and us. End with one short question that changes scope."
              : " Start with a complete sentence showing how something specific could go wrong. Use the structure When [event happens], [subject] can [consequence]. Never print the brackets. Write as we. Explain two practical actions, then how we will test the result. Ask the buyer one short question about their current setup, using the word you or your."),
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
      noLinks ? [] : liveMatches(brief, skill, individual),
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
