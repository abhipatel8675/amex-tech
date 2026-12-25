import { fetchBluesky, fetchHn } from "@/lib/prospects/sources";
import { select, type Feed } from "./selection";
export async function listings(feed: Feed) {
  const since = Date.now() - 31 * 86400000;
  if (feed === "hacker-news")
    return select(feed, await fetchHn(Math.floor(since / 1000)), since);
  if (feed === "bluesky")
    return select(
      feed,
      await fetchBluesky(
        [
          '"hiring" "developer" "email"',
          '"looking for" "developer" "email"',
          '"hiring" "designer" "email"',
          '"hiring" "developer" "apply"',
          '"looking for" "designer" "email"',
          '"hiring" "engineer" "email"',
        ],
        new Date(since).toISOString()
      ),
      since
    );
  throw Error("Unknown feed");
}
