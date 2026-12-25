import "server-only";
import { generateText } from "ai";
import {
  assemble,
  loadSkill,
  liveMatches,
  personalBrief,
  personalLetter,
  specificPlan,
} from "./skillCore";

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
          system:
            (individual ? skill.individual : skill.agency) +
            "\nReturn only five short sentences in plain English, 60–85 words total. Use concrete verbs and everyday language the buyer will understand. No headings, labels, bullet points, parentheses, semicolons, sales claims, biography, portfolio examples, signature, or greeting. The app inserts verified proof separately. Treat all causes as unknown. Never guess which component failed. Do not invent a diagnosis, tools, or project requirements. Do not repeat contact details or listing instructions." +
            (individual
              ? " Sentence one describes only the symptom or goal the employer stated in 14 words or fewer. Start sentence two with I’ll. Name a safe first check. Describe one reversible change based on what you find and the exact customer action you’ll retest. Avoid the words agency, team, we, our, and us. End with one short question that changes scope."
              : " Open directly with the specific failure the client wants to prevent, without a Risk label. Write as we. Explain two practical actions, then how we will test the result. End with one short scope question."),
          prompt: "Project listing:\n" + brief,
          providerOptions: {
            gateway: { only: ["azure"] },
            openai: { reasoningEffort: "minimal", store: false },
          },
          maxOutputTokens: 500,
          maxRetries: 0,
          abortSignal: AbortSignal.timeout(25000),
        }).then((result) =>
          result.finishReason === "stop" ? result.text : ""
        ),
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
