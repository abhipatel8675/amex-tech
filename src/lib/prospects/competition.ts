type Entry = { bidCount?: number | null; posted?: number };
export function byCompetition(a: Entry, b: Entry) {
  return (
    (a.bidCount ?? Infinity) - (b.bidCount ?? Infinity) ||
    (b.posted ?? 0) - (a.posted ?? 0)
  );
}
export function competition(count?: number | null) {
  if (count == null || !Number.isSafeInteger(count) || count < 0) return null;
  const level =
    count < 10
      ? "Very low"
      : count < 30
      ? "Low"
      : count < 100
      ? "Moderate"
      : count < 500
      ? "High"
      : "Very high";
  const share = 100 / (count + 1);
  const estimate =
    count === 0
      ? null
      : share < 0.01
      ? "<0.01%"
      : Number(share.toFixed(2)) + "%";
  return { level, estimate };
}
