export const zone = "America/Los_Angeles";
const calendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: zone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
export function dayKey(time: string | number) {
  const date = new Date(time);
  return Number.isFinite(date.getTime()) ? calendar.format(date) : "";
}
export function countDays(bids: { stage: string; submittedAt?: string }[]) {
  const counts: Record<string, number> = {};
  for (const bid of bids) {
    if (bid.stage !== "Submitted" || !bid.submittedAt) continue;
    const day = dayKey(bid.submittedAt);
    if (day) counts[day] = (counts[day] ?? 0) + 1;
  }
  return counts;
}

export function bidPage(page: number, total: number) {
  const size = 10;
  const pages = Math.max(1, Math.ceil(total / size));
  const current = Math.max(1, Math.min(page, pages));
  const start = (current - 1) * size;
  return { current, pages, start, end: Math.min(total, start + size) };
}
