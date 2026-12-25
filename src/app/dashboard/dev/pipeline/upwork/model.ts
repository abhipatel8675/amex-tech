export type Draft = {
  id: string;
  version: number;
  title: string;
  brief: string;
  letter: string;
  url: string;
  notes: string;
};
export function jobUrl(raw: string) {
  try {
    const u = new URL(raw);
    if (
      u.protocol !== "https:" ||
      !["www.upwork.com", "upwork.com"].includes(u.hostname) ||
      u.port ||
      u.username ||
      u.password ||
      !/^\/(?:jobs\/[^/]*~\w+|freelance-jobs\/apply\/[^/]*~\w+|nx\/find-work\/[^/]+)\/?$/.test(
        u.pathname
      )
    )
      return "";
    return "https://www.upwork.com" + u.pathname;
  } catch {
    return "";
  }
}
export function validate(d: Draft) {
  if (
    !d ||
    !Object.hasOwn(d, "id") ||
    typeof d.id !== "string" ||
    !/^([a-f0-9-]{36})?$/.test(d.id) ||
    !Number.isSafeInteger(d.version) ||
    d.version < 0 ||
    Boolean(d.id) !== Boolean(d.version)
  )
    return false;
  return (
    (
      [
        ["title", 160],
        ["url", 1000],
        ["brief", 3000],
        ["letter", 5000],
        ["notes", 2000],
      ] as const
    ).every(([k, n]) => typeof d[k] === "string" && d[k].length <= n) &&
    !!d.title.trim() &&
    !!d.brief.trim() &&
    (!d.url || !!jobUrl(d.url))
  );
}
export function cover(text: string) {
  return text
    .split(/\n\nPortfolio\n/)[0]
    .replace(/\n\nAbhi Patel · Amex Technology\s*$/, "")
    .trim();
}
