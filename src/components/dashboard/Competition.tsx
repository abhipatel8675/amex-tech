import { competition } from "@/lib/prospects/competition";
export default function Competition({
  count,
  submitted = false,
}: {
  count?: number | null;
  submitted?: boolean;
}) {
  const stats = competition(count);
  if (!stats || count == null)
    return (
      <span className="text-xs text-slate-500">Bid count unavailable</span>
    );
  const tint =
    count < 10
      ? "bg-emerald-100 text-emerald-900"
      : count < 30
      ? "bg-teal-50 text-teal-800"
      : count < 100
      ? "bg-amber-50 text-amber-900"
      : "bg-rose-50 text-rose-800";
  return (
    <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 items-center text-xs font-medium">
      <span className={"rounded-md px-2 py-1 " + tint}>
        {count.toLocaleString("en-US")} {count === 1 ? "bid" : "bids"} ·{" "}
        {stats.level} competition
      </span>
      {!submitted && (
        <span
          className="text-slate-600 tabular-nums"
          title="Assumes one award and equal chances among existing bids plus yours. Actual selection depends on the client."
        >
          {stats.estimate
            ? stats.estimate + " if all bids are equal"
            : "No bids yet"}
        </span>
      )}
    </span>
  );
}
