import { companyFit, freshPost } from "./companyFit.mjs";
import type { LinkedInTerms } from "@/lib/prospects/sources";
import { isRemoteHiring, linkedInProfile, LINKEDIN_REACTIONS, LINKEDIN_REACTIONS_ACTOR } from "./linkedinReactions.mjs";
import { isLinkedInContract, LINKEDIN_CONTRACTS, LINKEDIN_CONTRACT_HOURS } from "./linkedinContracts.mjs";
import { analyzeRequest, initialReview, SEARCHES } from "./intent";
import type { SupabaseClient } from "@supabase/supabase-js";
import { mergeSettings, pacificDay, AUTO_SOURCES, type AutoSource, type Prospect, type ProspectSettings, type ScheduledSource } from "./types";
import { classifyProspect, aiConfigured, ScreeningUnavailable } from "./ai";
import { fetchRecentX, officialX, xConfigured, fetchReddit, fetchHn, fetchBluesky, fetchJobBoards, redditConfigured, apifyEnabled, apifyInput, startApifyRun, collectApifyRun, normalizeApifyItem, normalizeLinkedInReaction, type RawPost } from "./sources";

export async function loadSettings(db: SupabaseClient): Promise<ProspectSettings> {
  const { data } = await db.from("prospect_settings").select("data").eq("id", 1).maybeSingle();
  return mergeSettings(data?.data);
}

const lower = (p: RawPost) => `${p.title ?? ""}\n${p.body ?? ""}`.toLowerCase();

// Cheap keyword gate before anything is stored or sent to the AI.
export function passesKeywords(p: RawPost, s: ProspectSettings): boolean {
  const text = lower(p);
  if (s.exclude.some((k) => k && text.includes(k.toLowerCase()))) return false;
  const match = analyzeRequest(text);
  if (match.blocked || (p.platform==="bluesky" && !match.explicit && !aiConfigured())) return false;
  return match.explicit || companyFit(text) || s.keywords.some((k) => k && text.includes(k.toLowerCase()));
}

// Inserts new posts, skipping URLs already stored. Returns how many were new.
// Job-board posts are already filtered to project and contract roles, so they skip the keyword gate.
export async function storePosts(db: SupabaseClient, posts: RawPost[], s: ProspectSettings, skipKeywords = false): Promise<number> {
  const now = Date.now();
  const seen = new Set<string>();
  const keep = posts.filter((p) => {
    if (!freshPost(p.posted_at,now) || !companyFit([p.title,p.body].join("\n"),p.community==="Freelancer Contests")) return false;
    if (!/^https?:\/\//i.test(p.url) || seen.has(p.url)) return false;
    seen.add(p.url);
    return skipKeywords || passesKeywords(p, s);
  });
  if (!keep.length) return 0;
  const { data, error } = await db
    .from("prospects")
    // Without an AI key, show posts unscored rather than holding them for screening.
    .upsert(keep.map((p) => ({ ...p, ...initialReview(p.title,p.body,p.platform), ...([LINKEDIN_CONTRACTS, LINKEDIN_REACTIONS].includes(p.community ?? "") ? { draft: null } : {}), origin: "auto", status: aiConfigured() ? "pending_ai" : "new" })), { onConflict: "url", ignoreDuplicates: true })
    .select("id");
  if (error) throw new Error(error.message);
  return data?.length ?? 0;
}

// ---------- Scheduling ----------

function hourAndWeekdayPT(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", hourCycle: "h23", weekday: "short" }).formatToParts(now);
  const hour = Number(parts.find((x) => x.type === "hour")?.value ?? 0);
  const weekday = parts.find((x) => x.type === "weekday")?.value ?? "Mon";
  return { hour, weekend: weekday === "Sat" || weekday === "Sun" };
}

function inWindow(cfg: ScheduledSource, now: Date) {
  const { hour, weekend } = hourAndWeekdayPT(now);
  if (cfg.weekdaysOnly && weekend) return false;
  return hour >= cfg.hoursPT[0] && hour < cfg.hoursPT[1];
}

async function lastRunAt(db: SupabaseClient, source: AutoSource): Promise<number> {
  const { data } = await db.from("prospect_runs").select("created_at").eq("source", source).order("created_at", { ascending: false }).limit(1).maybeSingle();
  return data ? new Date(data.created_at).getTime() : 0;
}

export async function apifySpendThisMonth(db: SupabaseClient): Promise<number> {
  const start = new Date();
  start.setUTCDate(1);
  start.setUTCHours(0, 0, 0, 0);
  const { data, error } = await db.from("prospect_runs").select("cost_usd").in("source", ["x", "linkedin"]).gte("created_at", start.toISOString());
  if (error) throw new Error("Could not verify the shared prospecting budget.");
  return (data ?? []).reduce((n, r) => n + Number(r.cost_usd || 0), 0);
}

type RunLog = { source: AutoSource; result: string };

async function logRun(db: SupabaseClient, row: Record<string, unknown>) {
  const { error } = await db.from("prospect_runs").insert(row);
  if (error) console.error("prospect_runs:", error.message);
}

// Both the dashboard and scheduler reserve the same database slot before a paid run.
export async function requestLinkedInSearch(db: SupabaseClient, s: ProspectSettings, searchKind: "buyer"|"contract"|"reactions" = "buyer", profile?: unknown, terms?: LinkedInTerms) {
  if (!s.linkedin.enabled || !apifyEnabled("linkedin")) return "Cloud search requires LinkedIn provider approval.";
  if (!aiConfigured()) return "Cloud search requires draft generation to be configured.";
  const reactions = searchKind === "reactions";
  const profileUrl = reactions ? linkedInProfile(profile) : null;
  if (reactions && !profileUrl) return "Paste the exact public LinkedIn profile URL.";
  const input = profileUrl ? { profiles: [profileUrl], maxItems: 10, postedLimit: "24h" }
    : apifyInput("linkedin", s, Date.now(), searchKind === "contract" ? "contract" : "buyer", terms);
  const actor = reactions ? LINKEDIN_REACTIONS_ACTOR : s.linkedin.actor;
  const maxChargeUsd = 0.05;
  const spend = await apifySpendThisMonth(db);
  if (spend + maxChargeUsd > s.monthlyBudgetUsd) return "The run limit exceeds the remaining prospecting budget.";

  const { data: reservation, error } = await db.from("prospect_runs").insert({
    source: "linkedin", status: "running", cost_usd: maxChargeUsd, search_kind: searchKind
  }).select("id").single();
  if (error?.code === "23505") return "A LinkedIn search is already running.";
  if (error || !reservation) throw new Error("Could not reserve a LinkedIn search.");

  // Keep the reservation on uncertain provider or database failures to prevent a duplicate paid run.
  const runId = await startApifyRun("linkedin", actor, input, maxChargeUsd);
  const { error: updateError } = await db.from("prospect_runs").update({ apify_run_id: runId }).eq("id", reservation.id);
  if (updateError) throw new Error("Could not record the LinkedIn search.");
  return "Cloud search started. Drafts will appear here after screening.";
}

async function finishRun(db:SupabaseClient,s:ProspectSettings,source:"x"|"linkedin",id:string,state:Awaited<ReturnType<typeof collectApifyRun>>, searchKind: string | null){
  const reactions = source === "linkedin" && searchKind === "reactions";
  const contracts = source === "linkedin" && searchKind === "contract";
  const posts = state.items.map(item => reactions ? normalizeLinkedInReaction(item) : normalizeApifyItem(source, item))
    .filter((post): post is RawPost => post !== null && (source !== "linkedin" || Boolean(post.posted_at && Date.parse(post.posted_at) <= Date.now() + 60000)));
  const candidates = reactions || contracts
    ? posts.filter(post => (reactions ? isRemoteHiring : isLinkedInContract)(post.body ?? ""))
      .map(post => ({ ...post, community: reactions ? LINKEDIN_REACTIONS : LINKEDIN_CONTRACTS }))
    : posts;
  const kept = state.status === "done" ? await storePosts(db, candidates, s, reactions || contracts) : 0;
  const cost = Math.max(state.usageUsd, state.items.length * (reactions ? 0.002 : s[source].pricePerItem));
  const {error}=await db.from("prospect_runs").update({status:state.status,found:state.items.length,kept,cost_usd:cost,error:state.error??null}).eq("id",id).eq("status","running");
  if(error)throw error;
  return kept;
}

// The notification is a wake-up only. Read data from the recorded run using server credentials.
export async function linkedInFinished(db:SupabaseClient,runId:string){
  if(!apifyEnabled("linkedin"))return;
  const {data,error}=await db.from("prospect_runs").select("id,status,search_kind").eq("source","linkedin").eq("apify_run_id",runId).maybeSingle();
  if(error)throw error;
  if(!data || data.status!=="running")return;
  const s=await loadSettings(db);
  if(!s.linkedin.enabled)return;
  const state=await collectApifyRun(runId, "linkedin");
  if(state.status==="running")return;
  const kept=await finishRun(db,s,"linkedin",data.id,state,data.search_kind);
  if(kept)await classifyPending(db,s,Date.now()+20000,"linkedin");
}

// One scheduler tick (called every few minutes by the Cloudflare Worker cron).
export async function tick(db: SupabaseClient, deadline: number): Promise<{ runs: RunLog[]; classified: number; housekeeping: Record<string, number> }> {
  const s = await loadSettings(db);
  const now = new Date();
  const runs: RunLog[] = [];

  // 1) Collect Apify runs started on earlier ticks.
  const { data: running } = await db.from("prospect_runs").select("*").eq("status", "running").limit(10);
  for (const r of running ?? []) {
    const source = r.source as "x" | "linkedin";
    if(!apifyEnabled(source))continue;
    if (!r.apify_run_id) {
      if (Date.now() - new Date(r.created_at).getTime() > 3600000) {
        await db.from("prospect_runs").update({ status: "failed", error: "Provider did not confirm the search" })
          .eq("id", r.id).eq("status", "running").is("apify_run_id", null);
      }
      continue;
    }
    try {
      const state = await collectApifyRun(r.apify_run_id, source);
      if (state.status === "running") {
        // Give up on runs stuck for over an hour.
        if (Date.now() - new Date(r.created_at).getTime() > 3600000) await db.from("prospect_runs").update({ status: "failed", error: "Timed out waiting for Apify" }).eq("id", r.id);
        continue;
      }
      const kept=await finishRun(db,s,source,r.id,state,r.search_kind);
      runs.push({ source, result: `collected ${state.items.length} → ${kept} new` });
    } catch (err) {
      await db.from("prospect_runs").update({ status: "failed", error: err instanceof Error ? err.message : String(err) }).eq("id", r.id).eq("status","running");
    }
  }

  // 2) Start whichever sources are due.
  const spend = await apifySpendThisMonth(db);
  for (const source of AUTO_SOURCES) {
    const cfg = s[source];
    if (!cfg.enabled || !inWindow(cfg, now)) continue;
    const last = await lastRunAt(db, source);
    // Small grace so a 3-minute cron doesn't skip a 3-minute interval.
    if (Date.now() - last < cfg.everyMin * 60000 - 20000) continue;

    try {
      if (source === "reddit") {
        if (!redditConfigured()) continue;
        const posts = await fetchReddit(s.reddit);
        const kept = await storePosts(db, posts, s);
        await logRun(db, { source, found: posts.length, kept });
        runs.push({ source, result: `${posts.length} → ${kept} new` });
      } else if (source === "x" && officialX()) {
        if (!xConfigured()) continue;
        const posts = await fetchRecentX(s.x, last);
        const kept = await storePosts(db, posts, s);
        await logRun(db, { source, found: posts.length, kept });
        runs.push({ source, result: posts.length+" → "+kept+" new" });
      } else if (source === "bluesky") {
        const since = new Date(Date.now() - 24 * 3600000).toISOString();
        const posts = await fetchBluesky(Array.from(new Set([...s.bluesky.queries, ...SEARCHES])), since);
        const kept = await storePosts(db, posts, s);
        await logRun(db, { source, found: posts.length, kept });
        runs.push({ source, result: `${posts.length} → ${kept} new` });
      } else if (source === "jobs") {
        const posts = await fetchJobBoards();
        const kept = await storePosts(db, posts, s, true);
        await logRun(db, { source, found: posts.length, kept });
        runs.push({ source, result: `${posts.length} → ${kept} new` });
      } else if (source === "hn") {
        const since = Math.floor((last || Date.now() - 86400000) / 1000) - 60;
        const posts = await fetchHn(since);
        const kept = await storePosts(db, posts, s);
        await logRun(db, { source, found: posts.length, kept });
        runs.push({ source, result: `${posts.length} → ${kept} new` });
      } else if (source === "linkedin") {
        if (process.env.APIFY_LINKEDIN_MANUAL_ONLY === "false" && apifyEnabled("linkedin")) {
          runs.push({ source, result: await requestLinkedInSearch(db, s) });
        }
      } else {
        if (!apifyEnabled(source)) continue;
        if (spend >= s.monthlyBudgetUsd) {
          runs.push({ source, result: `paused: $${spend.toFixed(2)} of $${s.monthlyBudgetUsd} budget used` });
          continue;
        }
        // Only one Apify run per source at a time.
        if ((running ?? []).some((r) => r.source === source && r.status === "running")) continue;
        const runId = await startApifyRun(source,s[source].actor, apifyInput(source, s));
        await logRun(db, { source, status: "running", apify_run_id: runId });
        runs.push({ source, result: "started" });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      await logRun(db, { source, status: "failed", error: msg.slice(0, 500) });
      runs.push({ source, result: `error: ${msg}` });
    }
  }

  // 3) AI screening for whatever is waiting, until the time budget runs out.
  const classified = await classifyPending(db, s, deadline);

  // 4) Expire stale posts and close leads that never answered a follow-up.
  const housekeeping = await housekeep(db);

  return { runs, classified, housekeeping };
}

export async function classifyPending(db: SupabaseClient, s: ProspectSettings, deadline: number, onlyPlatform?:"linkedin"): Promise<number> {
  if (!aiConfigured()) return 0;
  let done = 0;
  while (Date.now() < deadline - 8000) {
    const query=db.from("prospects").select("*").eq("status","pending_ai");
    if(onlyPlatform)query.eq("platform",onlyPlatform);
    const { data } = await query
      .lt("ai_attempts", 3)
      .order("created_at", { ascending: false })
      .limit(3);
    const batch = (data as Prospect[]) ?? [];
    if (!batch.length) break;
    let unavailable = false;
    const timeout = Math.max(5000, Math.min(25000, deadline - Date.now() - 3000));
    await Promise.all(
      batch.map(async (p) => {
        try {
          const c = await classifyProspect(p, s, timeout);
          // Hand-added posts always reach the feed; the AI only drafts for them.
          const status = p.origin === "manual" || c.ai.is_buyer ? "new" : "filtered";
          await db.from("prospects").update({ ai: c.ai, score: c.score, draft: c.draft ?? (c.ai.is_buyer ? p.draft : null), status, ai_attempts: p.ai_attempts + 1 }).eq("id", p.id).eq("status","pending_ai");
          done++;
        } catch (err) {
          const attempts = p.ai_attempts + 1;
          const msg = err instanceof Error ? err.message : String(err);
          // A missing model is a configuration problem, not a verdict on the post.
          if (err instanceof ScreeningUnavailable) {
            unavailable = true;
            await db.from("prospects").update({
              ai: { ...p.ai, error: msg }
            }).eq("id", p.id).eq("status", "pending_ai");
            return;
          }
          // Never promote a failed automatic review into the sales queue.
          await db
            .from("prospects")
            .update({ ai_attempts: attempts, ai: { ...p.ai, error: msg }, ...(attempts >= 3 ? { status: p.origin==="manual" ? "new" : "filtered" } : {}) })
            .eq("id", p.id).eq("status","pending_ai");
        }
      }),
    );
    if (unavailable) break;
  }
  return done;
}

async function housekeep(db: SupabaseClient) {
  const today = pacificDay();
  const threeDaysAgo = new Date(Date.now() - 3 * 86400000).toISOString();
  // Unanswered posts go cold fast.
  const contractsCutoff = new Date(Date.now() - LINKEDIN_CONTRACT_HOURS * 3600000).toISOString();
  const expired = await db.from("prospects").update({ status: "expired" }).is("buyer_email",null).eq("status", "new")
    .or(`and(or(community.is.null,community.not.in.(Team shortlist,${LINKEDIN_CONTRACTS},${LINKEDIN_REACTIONS})),created_at.lt.${threeDaysAgo}),and(community.in.(${LINKEDIN_CONTRACTS},${LINKEDIN_REACTIONS}),posted_at.lt.${contractsCutoff})`)
    .select("id");
  // Sent + already followed up once + follow-up date passed without a reply → lost.
  const lost = await db
    .from("prospects")
    .update({ status: "lost" })
    .eq("status", "sent")
    .not("followed_up_at", "is", null)
    .lt("follow_up_at", today)
    .select("id");
  // Old filtered rows are only kept to stop duplicates; trim after 30 days.
  await db.from("prospects").delete().eq("status", "filtered").lt("created_at", new Date(Date.now() - 30 * 86400000).toISOString());
  return { expired: expired.data?.length ?? 0, lost: lost.data?.length ?? 0 };
}
