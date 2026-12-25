export type Snapshot = {
  budget: string;
  checked: number;
  count: number;
  days: number;
  currency: string;
};
export function batchTerms(
  budget: string,
  snapshot: Snapshot | null,
  now = Date.now()
) {
  const match = /^(\d+(?:\.\d+)?)–(\d+(?:\.\d+)?) ([A-Z]{3})(?: \/ hour)?$/.exec(budget);
  if (
    !match ||
    !Number.isFinite(Number(match[1])) ||
    Number(match[1]) <= 0 ||
    Number(match[1]) > Number(match[2])
  )
    return null;
  const usable =
    snapshot &&
    snapshot.budget === budget &&
    snapshot.currency === match[3] &&
    snapshot.count > 0 &&
    snapshot.checked <= now &&
    now - snapshot.checked < 15 * 60 * 1000 &&
    Number.isInteger(snapshot.days) &&
    snapshot.days >= 1 &&
    snapshot.days <= 365;
  return {
    amount: Number(match[1]),
    currency: match[3],
    period: usable ? snapshot.days : 0,
  };
}

export function comparison(id: number): Snapshot | null {
  try {
    return JSON.parse(
      sessionStorage.getItem("amex.comparison." + id) || "null"
    );
  } catch {
    return null;
  }
}
