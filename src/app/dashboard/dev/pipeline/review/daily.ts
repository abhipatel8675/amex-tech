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
