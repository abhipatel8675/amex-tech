export type Sender = "person" | "company";
export const names = { person: "Abhi Patel", company: "Amex Technology" };
export const signatures = {
  person: "— Abhi Patel\nabhi@amextech.org\n+1 (623) 301-2035",
  company: "Abhi Patel · Amex Technology",
};
export function signed(body: string, sender: Sender) {
  let text = body.trim();
  for (const signature of Object.values(signatures)) {
    if (text === signature || text.endsWith("\n" + signature))
      text = text.slice(0, -signature.length).trimEnd();
  }
  text = text
    .replace(/(?:^|\n)(?:— )?Abhi Patel(?: · Amex Technology)?$/i, "")
    .trim();
  return text + "\n\n" + signatures[sender];
}
export function matchQuery(brief: string) {
  const hints =
    /\b(creative designer|visual identity|branding|graphic design|brand identity)\b/i.test(
      brief
    )
      ? "personal branding site event ticketing"
      : /\b(web design|website|web designer)\b/i.test(brief)
      ? "corporate site"
      : "";
  return (hints + " " + brief).trim();
}
export function linksAllowed(brief: string) {
  return !/\b(?:no|without|do not (?:include|send|share)|don['’]t (?:include|send|share)) (?:any )?(?:portfolio |external )?(?:links?|urls?|examples|samples|portfolio)\b/i.test(
    brief
  );
}
export function portfolio(
  brief: string,
  items: { name: string; url: string }[]
) {
  if (!linksAllowed(brief)) return "";
  const links = Array.from(
    new Map(items.map((x) => [x.url, x])).values()
  ).slice(0, 6);
  return (
    "Portfolio\n" +
    (links.length
      ? links.map((x) => x.name + "\n" + x.url).join("\n\n")
      : "https://amextechnology.com/portfolio")
  );
}
