import { companyFit } from "@/lib/prospects/companyFit.mjs";
import { fetchBluesky, fetchHn } from "@/lib/prospects/sources";
import { select, type Feed } from "./selection";
export async function listings(feed: Feed) {
  const since = Date.now() - 86400000;
  if (feed === "hacker-news")
    return select(feed, await fetchHn(Math.floor(since / 1000)), since).filter(j=>companyFit(j.brief));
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
          '"looking for" "agency"',
          '"need" "chatbot"',
          '"looking for" "automation"',
          '"looking for" "UI/UX"',
          '"need" "mobile app"',
        ],
        new Date(since).toISOString()
      ),
      since
    ).filter(j=>companyFit(j.brief));
  throw Error("Unknown feed");
}
