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
  return ready ? (
    <Settings />
  ) : (
    <main className="view">
      <h1>Connections</h1>
      <p role="alert">
        Private bid storage is unavailable. Bidding is disabled.
      </p>
    </main>
  );
}
