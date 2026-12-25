import { gateway } from "ai";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { notFound } from "next/navigation";
import { listDrafts } from "../review/actions";
import Settings from "./Settings";
export default async function Page() {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    notFound();
  const ready =
    localReview ||
    (await listDrafts().then(
      () => true,
      () => false
    ));
  const credits = localReview
    ? null
    : await gateway
        .getCredits()
        .then((r) => Number(r.balance))
        .catch(() => null);
  return ready ? (
    <Settings balance={Number.isFinite(credits) ? credits : null} />
  ) : (
    <main className="view">
      <h1>Connections</h1>
      <p role="alert">
        Private bid storage is unavailable. Bidding is disabled.
      </p>
    </main>
  );
}
