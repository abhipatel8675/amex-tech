import type { RawPost } from "@/lib/prospects/sources";
export type Feed = "hacker-news" | "bluesky";
export function invitation(raw: string) {
  const text = raw.replace(/\s+/g, " ").trim();
  if (
    /\b(no (?:more )?(?:emails?|applications?|agencies)|do not (?:contact|e-?mail|apply)|don['’]t (?:contact|e-?mail|apply)|(?:position|role|job) (?:is )?(?:closed|filled)|applications? (?:are )?closed|no longer (?:accepting|hiring)|(?:form|portal|dm) only|apply (?:here|online|via (?:the )?(?:form|portal|website))|(?:for|any) questions|no (?:ai|automated) applications?)\b/i.test(
      text
    )
  )
    return "";
  // Leave date-specific windows and ambiguous instructions for manual review.
  if (
    /\b(?:deadline|apply (?:by|before|until) (?!e-?mail|sending|contacting)|applications? (?:close|due)|how (?:i|we) can help|i can see how to help|available for (?:work|hire)|looking for clients|accepting (?:clients|commissions)|questions only|no recruiters? or agencies|not hiring)\b/i.test(
      text
    )
  )
    return "";
  if (
    /\b(?:my portfolio|my cv|my resume|hire me)\b/i.test(text) &&
    !/\b(?:we.re hiring|we are hiring|join our team|to apply)\b/i.test(text)
  )
    return "";
  // Candidate profiles often label a contact address "Email:" without inviting applications.
  if (/\bwilling to relocate\s*:/i.test(text) &&
      /\b(?:r[eé]sum[eé]\s*\/\s*cv|portfolio|technologies)\s*:/i.test(text) &&
      !/\b(?:we.re hiring|we are hiring|join our team|to apply)\b/i.test(text))
    return "";
  const addresses = [
    ...text.matchAll(
      /(?<![\w.!#$%&'*+/=?^~|-])[a-z0-9_+-]+(?:\.[a-z0-9_+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}(?![\w-]|\.[\w])/gi
    ),
  ];
  if (new Set(addresses.map((m) => m[0].toLowerCase())).size !== 1) return "";
  for (const match of addresses) {
    const before = text.slice(0, match.index).slice(-130);
    if (
      /\b(?:apply(?: by e-?mail)?|e-?mail(?: us| me)?|send (?:us |me )?(?:your |a )?(?:cv|résumé|resume|application|portfolio|cover letter|email|note|intro)|reach out|contact (?:me|us))\b[^@.!?;]{0,65}$/i.test(
        before
      ) &&
      !/(?:questions?|support|sales|press|unsubscribe|not |don't |https?:\/\/|www\.)[^.!?;]{0,65}$/i.test(
        before
      )
    )
      return match[0];
  }
  return "";
}
export function select(feed: Feed, rows: RawPost[], since: number) {
  const seen = new Set<string>();
  return rows
    .flatMap((row) => {
      const brief = row.body?.trim() || "",
        url = row.url,
        time = Date.parse(row.posted_at || "");
      if (!brief || !(time >= since && time <= Date.now()) || seen.has(url))
        return [];
      if (feed === "hacker-news") {
        if (
          row.platform !== "hn" ||
          !/^https:\/\/news\.ycombinator\.com\/item\?id=\d+$/.test(url)
        )
          return [];
      } else if (feed === "bluesky") {
        if (
          row.platform !== "bluesky" ||
          !/^https:\/\/bsky\.app\/profile\/[\w.-]+\/post\/[\w-]+$/.test(url) ||
          !/\b(hiring|looking for|seeking|we need|join our team|job opening)\b/i.test(
            brief
          ) ||
          /\b(looking for (?:a |new )?(?:work|job|opportunities)|for hire|open to work)\b/i.test(
            brief
          )
        )
          return [];
      } else return [];
      const to = invitation(brief);
      if (!to) return [];
      seen.add(url);
      return [
        {
          title: (row.title || row.author || "Project").slice(0, 145),
          brief,
          url,
          to,
          date: new Date(time).toISOString().slice(0, 10),
        },
      ];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
