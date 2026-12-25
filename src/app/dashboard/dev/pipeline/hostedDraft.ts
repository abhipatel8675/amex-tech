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
            " Return the body only, in one paragraph. Use plain text. Keep client details private. Do not repeat contact details or any listing instructions.",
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
    if (individual) {
      const email = personalLetter(body, skill.byline, examples);
      return noLinks
        ? email.replace(
            /\nhttps:\/\/profiles\.wordpress\.org\/abhipatel8675\/$/,
            ""
          )
        : email;
    }
    return assemble(body, skill.author, examples);
  } catch (e) {
    const code =
      e instanceof Error && "statusCode" in e ? Number(e.statusCode) : 0;
    console.warn("Proposal generation unavailable", code);
    return "";
  }
}
