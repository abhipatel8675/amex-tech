export const validJob = (url: string) =>
  /^https:\/\/jobs\.wordpress\.net\/job\/[a-z0-9-]+\/$/.test(url);
export function destination(html: string) {
  const link = html
    .match(
      /<aside\b[^>]*class="job-sidebar"[^>]*>\s*<div[^>]+>\s*<div class="job-sidebar__apply">\s*<a\s+href="([^"]+)"/i
    )?.[1]
    ?.replaceAll("&amp;", "&");
  if (!link) return null;
  if (/^mailto:[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(link))
    return { kind: "email" as const, to: link.slice(7) };
  try {
    const url = new URL(link);
    if (url.protocol === "https:" && !url.username && !url.password)
      return { kind: "form" as const, to: url.href };
  } catch {}
  return null;
}
export const profile = "https://profiles.wordpress.org/abhipatel8675/";

export function applicationChecks(brief: string) {
  const rules: [RegExp, string][] = [
    [
      /\b(hourly rate|estimated cost|your rates?|pricing|price quote)\b/i,
      "Add your rate or cost estimate.",
    ],
    [
      /monthly (service|maintenance|arrangement)/i,
      "Describe your monthly service options.",
    ],
    [
      /availability|available to start|start date/i,
      "Confirm your availability.",
    ],
    [
      /AI.assisted|AI coding/i,
      "Describe how you use AI and review its output.",
    ],
    [
      /personally (worked|built)|portfolio|examples of/i,
      "Check your role on each portfolio example.",
    ],
    [
      /\b(include the word|subject line|keyword|AI assistant|automated application|code word)\b/i,
      "Check the job requirements above for special wording or AI disclosure.",
    ],
    [
      /\b(resume|résumé|cv|loom|video introduction)\b/i,
      "Check the listing for required attachments or a video.",
    ],
  ];
  return rules.filter(([test]) => test.test(brief)).map(([, label]) => label);
}

export const mailbox = "abhi@amextech.org";
export function manualReason(brief: string) {
  if (
    /\b(?:based in|residing in|located in|residents of) (?:Latin America|LATAM)\b|\b(?:LATAM|Latin America) only\b/i.test(
      brief
    )
  )
    return "Requires a Latin America location. Your profile says Los Angeles.";
  if (
    /\b(?:resume|résumé|cv|loom|video introduction|attachment|attach)\b/i.test(
      brief
    )
  )
    return "Review attachments or video requirements separately.";
  return "";
}
export function eligibleForReview(status: string, applied?: boolean) {
  return !status && !applied;
}
