import { redirect, notFound } from "next/navigation";
import { countDays, dayKey } from "./review/daily";
import { listDrafts } from "./review/actions";
import { currentUser } from "@/lib/access";
import { localReview, readReview } from "@/lib/localOutreach";
import { qualify } from "./qualify";
import { freelancerFeed } from "@/lib/prospects/freelancerCache";
import { freelancerQuerySummary } from "@/lib/prospects/freelancer";
import {
  remotive,
  remoteOk,
  weWorkRemotely,
  fetchHn,
  fetchBluesky,
  wordpressJobs,
  publicContracts,
  freelancerContests,
  type RawPost,
} from "@/lib/prospects/sources";

import Board, { type Opportunity } from "./Board";
export const dynamic = "force-dynamic";

export default async function Pipeline() {
  if ((!localReview && process.env.NODE_ENV!=="production")) notFound();
  if ((await currentUser())?.role !== "dev") redirect("/dashboard");
  const [
    { report, stats, rows, checked, feedInfo, freelancerDiagnostics },
    { drafts, pending, asOf },
  ] = await Promise.all([
    collectRequests(),
    listDrafts().catch(() => ({ drafts: [], pending: [], asOf: 0 })),
  ]);
  return (
    <Board
      batchApproved={process.env.FREELANCER_BATCH_APPROVED === "true"}
      todayCount={countDays(drafts)[dayKey(asOf)] ?? 0}
      checked={checked}
      feedInfo={feedInfo}
      freelancerDiagnostics={freelancerDiagnostics}
      pending={pending.map(({id,account}) => ({id,account}))}
      existing={drafts.map(({id,account,stage,amount,period,description,version,budget}) => ({
        id, account, stage,
        reviewed: stage === "Reviewed" ? { amount, period, description, version, budget, account } : undefined,
      }))}
      submitted={drafts
        .filter((d) => d.stage === "Submitted")
        .map(({ id, account, amount, period, description }) => ({
          account,
          id,
          amount,
          period,
          description,
        }))}
      rows={rows}
      stats={stats}
      draftCount={
        drafts.filter((d) => !["Skip", "Submitted"].includes(d.stage)).length
      }
      sender={report ? (report.enabled ? "Active" : "Paused") : "Unavailable"}
    />
  );
}
async function collectRequests() {
  const now = Date.now(),
    since = now - 86400000;
  const details = new Map<
    string,
    {
      country: string;
      heading: string;
      budget: string;
      brief: string;
      buyer: import("@/lib/prospects/freelancer").Buyer;
      bidCount: number | null;
      posted: number;
    }
  >();
  let checked = 0;
  let feedInfo = "Freelancer feed unavailable";
  let freelancerDiagnostics:ReturnType<typeof freelancerQuerySummary>=[];
  const feeds: Record<string, () => Promise<RawPost[]>> = {
    "WordPress Jobs": wordpressJobs,
    "Freelancer projects": async () => {
      const result = await freelancerFeed();
      checked = result.checked;
      freelancerDiagnostics=freelancerQuerySummary(result.queries);
      feedInfo =
        result.fetched +
        " listings across " +
        (result.total - result.failed) +
        " of " +
        result.total +
        " searches · " +
        result.items.length +
        " unique matches from the past 24 hours. Up to 50 listings per search. Duplicate and unrelated listings are filtered out.";
      if (result.failed === result.total) throw Error("Freelancer unavailable");
      for (const p of result.items)
        details.set(p.url, {
          country: p.country,
          heading: p.title,
          buyer:p.buyer,
          bidCount: p.bidCount,
          posted: p.posted,
          budget: p.budget,
          brief: p.brief,
        });
      return result.items.map((p) => ({
        platform: "jobboard",
        title: p.title,
        body: p.budget + " " + (p.preview || p.brief.slice(0,700)),
        posted_at: new Date(p.posted).toISOString(),
        external_id: String(p.id),
        url: p.url,
        community: "Freelancer",
        author: null,
        author_url: null,
      }));
    },
    "We Work Remotely": weWorkRemotely,
    Remotive: remotive,
    "Remote OK": remoteOk,
    Bluesky: () =>
      fetchBluesky(
        [
          "need a website",
          "looking for a Shopify developer",
          "need an app built",
          "looking for a GoHighLevel specialist",
        ],
        new Date(since).toISOString()
      ),
    "Hacker News": () => fetchHn(Math.floor(since / 1000)),
    Jobicy: () => publicContracts("Jobicy"),
    Himalayas: () => publicContracts("Himalayas"),
    "Freelancer contests": freelancerContests,
  };
  const [report, results] = await Promise.all([
    localReview ? readReview() : Promise.resolve(null),
    Promise.allSettled(Object.values(feeds).map((f) => f())),
  ]);
  const items = new Map<string, Opportunity>();
  const stats = Object.keys(feeds).map((source, i) => {
    const result = results[i];
    if (result.status === "rejected") return [source, "Unavailable"];
    let matches = 0;
    for (const p of result.value) {
      const date = Date.parse(p.posted_at ?? "");
      if (
        !(date >= since && date <= now) ||
        !/^https:\/\//i.test(p.url) ||
        items.has(p.url)
      )
        continue;
      const text = [p.title, p.body].join(" ").replace(/\s+/g, " ").trim();
      const match=qualify([p.title,p.body,details.get(p.url)?.brief].join("\n"),source,p.platform,p.title);
      if(!match)continue;
      items.set(p.url, {
        ...details.get(p.url),
        url: p.url,
        projectId:
          source === "Freelancer projects" ? Number(p.external_id) : undefined,
        title: text.slice(0, 215),
        source,
        service: match.service,
        question: match.draft,
        score: source === "Freelancer contests" ? 1 : match.score,
        date: new Date(date).toISOString().slice(0, 10),
      });
      matches++;
    }
    return [
      source,
      result.value.length +
        " fetched · " +
        matches +
        (matches === 1 ? " match" : " matches"),
    ];
  });
  const rows = [...items.values()].sort(
    (a, b) => b.score - a.score || b.date.localeCompare(a.date)
  );
  for (const p of report?.picks ?? [])
    rows.push({
      title: p.business + " · " + p.category + " · " + p.city,
      source: "Cold research",
      url: p.website,
      service: "Quote requests",
      date: "",
      score: 0,
      question:
        "Check the mobile estimate form, confirm the business and decision-maker, and record a reproducible issue before drafting.",
    });
  return { report, stats, rows, checked, feedInfo, freelancerDiagnostics };
}
