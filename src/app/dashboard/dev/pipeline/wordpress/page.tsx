import { notFound } from "next/navigation";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { jobBoard } from "./actions";
import Applications from "./Applications";
export const dynamic = "force-dynamic";
export const metadata = { title: "WordPress Jobs" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ job?: string }>;
}) {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    notFound();
  const board = await jobBoard().catch(() => null);
  if (!board)
    return (
      <main className="view">
        <h1>WordPress Jobs</h1>
        <p>Couldn’t load the feed. Reload to try again.</p>
      </main>
    );
  return <Applications {...board} selected={(await searchParams).job} />;
}
