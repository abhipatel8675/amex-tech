import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { notFound } from "next/navigation";
import { emailBoard } from "../wordpress/actions";
import { Connection } from "../wordpress/ApplyAll";
import type { Feed } from "./selection";
import Composer from "./Composer";

export default async function FeedPage({ feed }: { feed: Feed }) {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    notFound();
  const board = await emailBoard(feed).catch(() => null);
  const label = feed === "hacker-news" ? "Hacker News" : "Bluesky";
  return (
    <main className="view">
      <span className="eyebrow">Email applications</span>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>{label} feed</h1>
        <a className="outlineBtn" href={"/dashboard/dev/pipeline/" + feed}>
          Refresh feed
        </a>
      </div>
      <p className="sub mb-5">
        {feed === "hacker-news"
          ? "Contract and freelance posts from the latest Who is hiring? thread."
          : "Public developer, engineering and design searches."}{" "}
        Only posts from the last 31 days with one identifiable email invitation
        appear here.
      </p>
      {board ? (
        <>
          <Connection direct={board.direct} />
          <p className="my-5">
            {board.jobs.length} email opportunities · Review the original
            instructions before sending. Text only, no attachments.
          </p>
          {!board.jobs.length && (
            <p className="panel">
              No eligible posts right now. Check again later.
            </p>
          )}
          <div className="space-y-4">
            {board.jobs.map((job) => (
              <Composer
                key={job.url + job.version}
                feed={feed}
                job={job}
                direct={board.direct}
              />
            ))}
          </div>
        </>
      ) : (
        <p role="alert">
          Couldn’t load the feed or private delivery history. Refresh to try
          again.
        </p>
      )}
    </main>
  );
}
