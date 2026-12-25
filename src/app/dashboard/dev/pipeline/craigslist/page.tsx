import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { notFound } from "next/navigation";
import { readNotes } from "./actions";
import Notes from "./Notes";
export default async function Page() {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    notFound();
  return (
    <main className="view">
      <span className="eyebrow">Lead tracker</span>
      <h1>Craigslist</h1>
      <p className="sub">
        Organize your own leads, draft replies and track follow-ups here.
        Listing searches and replies still require Craigslist access outside
        Amex.
      </p>
      <Notes initial={await readNotes().catch(() => null)} />
    </main>
  );
}
