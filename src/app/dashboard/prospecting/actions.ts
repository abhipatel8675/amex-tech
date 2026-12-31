"use server";

import { activeCompanyLead, rejectedPost } from "@/lib/prospects/companyFit.mjs";
import type { LinkedInTerms } from "@/lib/prospects/sources";
import { LINKEDIN_REACTIONS } from "@/lib/prospects/linkedinReactions.mjs";
import { LINKEDIN_CONTRACTS } from "@/lib/prospects/linkedinContracts.mjs";
import { bookmarks } from "@/lib/prospects/craigslist";
import { revalidatePath } from "next/cache";
import { currentUser } from "@/lib/access";
import { leadsDb } from "@/lib/leads";
import { feedPage } from "@/lib/prospects/feedPagination";
import { canonicalOpportunity,opportunityMatch } from "@/lib/prospects/opportunityIdentity";
import { historyFilters } from "@/lib/prospects/historySearch";
import nodemailer from "nodemailer";
import { invitation, voiceFor, validMessage, definiteFailure, senderName, mailbox, type Voice } from "@/lib/prospects/buyerMail";
import { parseShortlist, audienceFor } from "@/lib/prospects/shortlist";
import { analyzeRequest, initialReview } from "@/lib/prospects/intent";
import { classifyProspect, aiConfigured } from "@/lib/prospects/ai";
import { fetchJobBoards, apifyEnabled, officialX, redditConfigured, xConfigured, type JobFeedHealth } from "@/lib/prospects/sources";
import { diagnosticsAvailable, storePosts, loadSettings, apifySpendThisMonth, requestLinkedInSearch, tick } from "@/lib/prospects/engine";
import { PLATFORMS, AUTO_SOURCES, mergeSettings, pacificDay, platformFromUrl, type Platform, type Prospect, type ProspectSettings } from "@/lib/prospects/types";

// Server Functions are reachable by direct POST, so every one re-checks the user.
async function requireTeam() {
  const user = await currentUser();
  if (!user || (user.role !== "dev" && user.role !== "sales")) throw new Error("Unauthorized");
  const db = leadsDb();
  if (!db) throw new Error("Supabase service role is not configured");
  return { db, user };
}

async function requireDevRole() {
  const ctx = await requireTeam();
  if (ctx.user.role !== "dev") throw new Error("Unauthorized");
  return ctx;
}

const clean = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

export type FeedView = "reactions" | "contracts" | "history" | "shortlist" | "new" | "followup" | "sent" | "replied" | "skipped";

export type FeedQuery = { page?:number; currentRunOnly?:boolean; latestLinkedInOnly?: boolean; jobSource?:string; recent?:boolean; search?:string; view: FeedView; platform: Platform | "all"; maxAgeHours: number; minScore: number };

export type FeedStats = {
  diagnosticsAvailable:boolean; page:number; total:number;
  sourceHealth:{source:string;status:string;lastCheck:string|null;lastSuccess:string|null;found:number|null;kept:number|null;error:string|null;feeds?:JobFeedHealth[]}[];
  availability: Partial<Record<Platform,string>>;
  todayFound: number;
  sentToday: Partial<Record<Platform, number>>;
  caps: Partial<Record<Platform, number>>;
  repliedToday: number;
  skippedToday: number;
  followUpsDue: number;
  waitingForAi: number;
  apifySpend: number;
  apifyBudget: number;
  latestLinkedInRun: { id:string; apify_run_id:string|null; created_at:string; finished_at:string|null; status:string; found:number; kept:number; error:string|null; search_criteria:Record<string,unknown>|null; diagnostics:import("@/lib/prospects/engine").RunDiagnosticCounts|null; lastSuccess:string|null; cohort:{pending:number;rejected:number;qualified:number;everVisible:number}|null } | null;
  lastRuns: { source: string; created_at: string; status: string; kept: number; error: string | null }[];
};

const startOfPacificDayIso = () => {
  // Midnight Pacific expressed in UTC: take today's PT date and its UTC offset.
  const now = new Date();
  const pt = new Date(now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
  const offsetMs = now.getTime() - pt.getTime();
  const midnightPt = new Date(pt.getFullYear(), pt.getMonth(), pt.getDate()).getTime();
  return new Date(midnightPt + offsetMs).toISOString();
};

export async function listProspects(q: FeedQuery): Promise<{ items: Prospect[]; stats: FeedStats }> {
  const { db } = await requireTeam();
  const s = await loadSettings(db);
  const today = pacificDay();
  const dayStart = startOfPacificDayIso();

  const tracking=await diagnosticsAvailable(db);
  const {page,from,to}=feedPage(q.page);
  const linkedInView=q.platform==="linkedin"&&["new","contracts","reactions"].includes(q.view);
  const searchKind=q.view==="reactions"?"reactions":q.view==="contracts"?"contract":"buyer";
  const [linkedInRun,linkedInSuccess]=await Promise.all(linkedInView?[
    db.from("prospect_runs").select("*").eq("source","linkedin").eq("search_kind",searchKind).order("created_at",{ascending:false}).limit(1).maybeSingle(),
    db.from("prospect_runs").select("*").eq("source","linkedin").eq("search_kind",searchKind).eq("status","done").order("created_at",{ascending:false}).limit(1).maybeSingle()
  ]:[Promise.resolve({data:null,error:null}),Promise.resolve({data:null,error:null})]);
  if(linkedInRun.error||linkedInSuccess.error)throw Error("Could not load LinkedIn run diagnostics.");
  const run=linkedInRun.data;
  let query = db.from("prospects").select("*",{count:"exact"});
  if(tracking&&linkedInView&&q.currentRunOnly)query=query.eq("discovery_run_id",run?.id??"00000000-0000-0000-0000-000000000000");
  if (q.platform !== "all" && PLATFORMS.includes(q.platform)) query = query.eq("platform", q.platform);
  if(q.platform==="jobboard" && q.jobSource && /^[a-zA-Z0-9 .-]{1,40}$/.test(q.jobSource)){
    query=query.or("community.eq."+q.jobSource+",community.like."+q.jobSource+" · %");
  }
  if(q.view==="history"){
    query=query.in("status",["new","sent","replied","lost","expired","skipped"]).order("updated_at",{ascending:false});
    if(q.search?.trim())for(const filter of historyFilters(q.search))query=query.or(filter);
  } else if (q.view === "shortlist") {
    query = query.eq("community","Team shortlist").in("status",["new","expired"]).order("created_at",{ascending:false});
  } else if (q.view === "contracts" || q.view === "reactions") {
    query = query.eq("platform", "linkedin").eq("origin", "auto").eq("community", q.view === "reactions" ? LINKEDIN_REACTIONS : LINKEDIN_CONTRACTS)
      .eq("status", "new").gte("posted_at", new Date(Date.now() - 24 * 3600000).toISOString())
      .order("posted_at", { ascending: false });
  } else if (q.view === "new") {
    query = query.eq("status", "new");
    if (q.minScore > 0) query = query.gte("score", q.minScore);
    const latestLinkedIn = q.platform === "linkedin" && q.latestLinkedInOnly;
    const maxAgeHours = latestLinkedIn ? 24 : Math.min(24,q.maxAgeHours || 24);
    if (latestLinkedIn) query = query.eq("origin", "auto").or(`community.is.null,community.not.in.(${LINKEDIN_CONTRACTS},${LINKEDIN_REACTIONS})`);
    if (maxAgeHours > 0) query = query.gte("posted_at", new Date(Date.now() - maxAgeHours * 3600000).toISOString());
    query = query.order(q.recent===false?"score":"posted_at",{ascending:false,nullsFirst:false}).order("created_at", { ascending: false });
  } else if (q.view === "followup") {
    query = query.eq("status", "sent").lte("follow_up_at", today).order("follow_up_at", { ascending: true });
  } else if (q.view === "sent") {
    query = query.eq("status", "sent").order("sent_at", { ascending: false });
  } else if (q.view === "replied") {
    query = query.eq("status", "replied").order("replied_at", { ascending: false });
  } else {
    query = query.in("status", ["skipped", "expired", "lost"]).order("updated_at", { ascending: false });
  }
  const { data, error, count } = await query.order("id",{ascending:true}).range(from,to);
  if (error) throw new Error(error.message);

  const [found, sent, replied, skipped, due, waiting, runs, spend] = await Promise.all([
    db.from("prospects").select("id", { count: "exact", head: true }).gte("created_at", dayStart).not("status", "in", "(pending_ai,filtered)"),
    db.from("prospects").select("platform").gte("sent_at", dayStart),
    db.from("prospects").select("id", { count: "exact", head: true }).gte("replied_at", dayStart),
    db.from("prospects").select("id", { count: "exact", head: true }).eq("status", "skipped").gte("updated_at", dayStart),
    db.from("prospects").select("id", { count: "exact", head: true }).eq("status", "sent").lte("follow_up_at", today),
    db.from("prospects").select("id", { count: "exact", head: true }).eq("status", "pending_ai"),
    db.from("prospect_runs").select("source, created_at, status, kept, error").order("created_at", { ascending: false }).limit(20),
    apifySpendThisMonth(db),
  ]);

  const sourceHealth=await Promise.all(AUTO_SOURCES.map(async source=>{
    const base=()=>db.from("prospect_runs").select("*").eq("source",source).order("created_at",{ascending:false}).limit(1);
    const [latest,success]=await Promise.all([base().maybeSingle(),base().eq("status","done").maybeSingle()]);
    return {source,status:latest.error||success.error?"unavailable":latest.data?.status??"not recorded",lastCheck:latest.data?.created_at??null,lastSuccess:success.data?.finished_at??success.data?.created_at??null,found:latest.data?.found??null,kept:latest.data?.kept??null,error:latest.error||success.error?"Run history could not be checked":latest.data?.error??null,feeds:source==="jobs"&&Array.isArray(latest.data?.diagnostics?.feeds)?latest.data.diagnostics.feeds:undefined};
  }));
  let cohort:NonNullable<FeedStats["latestLinkedInRun"]>["cohort"]=null;
  if(tracking&&run?.diagnostics){
    const base=()=>db.from("prospects").select("id",{count:"exact",head:true}).eq("discovery_run_id",run.id);
    const [pending,rejected,qualified,visible]=await Promise.all([base().eq("status","pending_ai"),base().eq("status","filtered"),base().not("qualified_at","is",null),base().not("visible_at","is",null)]);
    if(![pending,rejected,qualified,visible].some(r=>r.error||r.count===null))cohort={pending:pending.count!,rejected:rejected.count!,qualified:qualified.count!,everVisible:visible.count!};
  }
  const sentToday: Partial<Record<Platform, number>> = {};
  for (const r of sent.data ?? []) sentToday[r.platform as Platform] = (sentToday[r.platform as Platform] ?? 0) + 1;
  const latest = new Map<string, FeedStats["lastRuns"][number]>();
  for (const r of runs.data ?? []) if (!latest.has(r.source)) latest.set(r.source, r);

  return {
    items: ((data as Prospect[]) ?? []).filter(p => ["new","contracts","reactions"].includes(q.view)
      ? activeCompanyLead(p)
      : !(p.status === "new" && rejectedPost(p))),
    stats: {
      diagnosticsAvailable:tracking,page,total:count??0,sourceHealth,
      availability: {
        linkedin: !s.linkedin.enabled?"Off":!apifyEnabled("linkedin")?"Paused · approval required":"Enabled",
        x: !s.x.enabled?"Off":officialX()?(xConfigured()?"Enabled":"Setup needed"):apifyEnabled("x")?"Enabled":"Paused · approval required",
        reddit: !s.reddit.enabled?"Off":redditConfigured()?"Enabled":"Setup needed",
        hn:s.hn.enabled?"Enabled":"Off", bluesky:s.bluesky.enabled?"Enabled":"Off", jobboard:s.jobs.enabled?"Enabled":"Off",
      },
      todayFound: found.count ?? 0,
      sentToday,
      caps: s.dailyCaps,
      repliedToday: replied.count ?? 0,
      skippedToday: skipped.count ?? 0,
      followUpsDue: due.count ?? 0,
      waitingForAi: waiting.count ?? 0,
      apifySpend: spend,
      apifyBudget: s.monthlyBudgetUsd,
      latestLinkedInRun: run?{...run,finished_at:run.finished_at??null,search_criteria:run.search_criteria??null,diagnostics:run.diagnostics??null,lastSuccess:linkedInSuccess.data?.finished_at??linkedInSuccess.data?.created_at??null,cohort}:null,
      lastRuns: AUTO_SOURCES.map((src) => latest.get(src)).filter((r): r is FeedStats["lastRuns"][number] => Boolean(r)),
    },
  };
}

async function getProspect(db: NonNullable<ReturnType<typeof leadsDb>>, id: string) {
  const { data, error } = await db.from("prospects").select("*").eq("id", id).single<Prospect>();
  if (error || !data) throw new Error("Post not found");
  return data;
}

const feedbackOutcomes=["qualified","not_relevant","duplicate","closed","uncertain"] as const;
type FeedbackOutcome=typeof feedbackOutcomes[number];

export async function getFeedbackSummary(){
  const {db}=await requireDevRole();
  const tracking=await diagnosticsAvailable(db);
  const feedbackSummary=tracking?await Promise.all(PLATFORMS.map(async platform=>{
    const results=await Promise.all(feedbackOutcomes.map(async outcome=>{
      const r=await db.from("prospects").select("id",{count:"exact",head:true}).eq("platform",platform).eq("manual_feedback->>outcome",outcome);
      return [outcome,r.error||r.count===null?-1:r.count] as const;
    }));
    return {platform,outcomes:Object.fromEntries(results)};
  })):[];
  return feedbackSummary;
}
export async function saveProspectFeedback(id:string,version:string,outcome:FeedbackOutcome,reason:string){
  const {db,user}=await requireTeam();
  if(!feedbackOutcomes.includes(outcome)||typeof reason!=="string"||reason.length>500)return {error:"Choose a valid feedback outcome and a short reason."};
  if(!await diagnosticsAvailable(db))return {error:"Feedback tracking awaits the database migration."};
  const {error}=await db.from("prospects").update({manual_feedback:{outcome,reason:clean(reason,500),by:user.email,at:new Date().toISOString()}}).eq("id",id).eq("updated_at",version).select("id").single();
  return error?{error:"Request changed; refresh and try again."}:{};
}

// Bounded manual review of campaign/history matches, never an automatic merge.
async function previousMatches(db:NonNullable<ReturnType<typeof leadsDb>>,p:Prospect){
  const lookups=[];
  const canonical=canonicalOpportunity(p.url);
  if(canonical){
    // Find variants for the same path, then compare canonical URLs precisely.
    const hostPath=canonical.split("?")[0];
    const escaped=hostPath.replace(/[\\%_]/g,"\\$&");
    lookups.push(db.from("prospects").select("*").ilike("url","%"+escaped+"%").neq("id",p.id).limit(100));
  }
  if(p.external_id)lookups.push(db.from("prospects").select("*").eq("platform",p.platform).eq("external_id",p.external_id).neq("id",p.id).limit(100));
  if(p.title&&p.title.length>=24)lookups.push(db.from("prospects").select("*").eq("title",p.title).neq("id",p.id).limit(100));
  const recipient=invitation([p.title,p.body].join("\n"));
  if(recipient)lookups.push(db.from("prospects").select("*").eq("buyer_email->>to",recipient).neq("id",p.id).limit(100));
  const results=await Promise.all(lookups);
  if(results.some(r=>r.error))throw Error("Previous contact history could not be checked.");
  const seen=new Set<string>();
  return results.flatMap(result=>((result.data??[]) as Prospect[]).flatMap(candidate=>{
    if(seen.has(candidate.id))return [];
    seen.add(candidate.id);
    const kind=opportunityMatch(p,candidate)??(recipient&&candidate.buyer_email?.to===recipient?"ambiguous":null);
    return kind?[{id:candidate.id,url:candidate.url,title:candidate.title,platform:candidate.platform,status:candidate.status,sent_at:candidate.sent_at,contacted:Boolean(candidate.sent_at||candidate.buyer_email||candidate.status==="sent"||candidate.status==="replied"),kind}]:[];
  }));
}
export async function reviewProspectHistory(id:string){
  const {db}=await requireTeam();
  const p=await getProspect(db,id);
  return previousMatches(db,p);
}

const addDays = (days: number) => pacificDay(new Date(Date.now() + days * 86400000));

export async function markSent(id: string, finalText: string | null): Promise<{ error?: string }> {
  const { db, user } = await requireTeam();
  if (!finalText?.trim()) return { error: "Enter the message you sent." };
  const p = await getProspect(db, id);
  if (p.status !== "new") return { error: "This prospect has already been handled." };
  const s = await loadSettings(db);
  const cap = s.dailyCaps[p.platform];
  if (cap) {
    const { count } = await db.from("prospects").select("id", { count: "exact", head: true }).eq("platform", p.platform).gte("sent_at", startOfPacificDayIso());
    if ((count ?? 0) >= cap) return { error: `Daily limit reached for this platform (${cap}). Keeps the account safe; try again tomorrow.` };
  }
  const { error } = await db
    .from("prospects")
    .update({ status: "sent", sent_at: new Date().toISOString(), sent_by: user.email, follow_up_at: addDays(s.followUpDays), draft: clean(finalText, 2000) ?? p.draft })
    .eq("id", id).eq("status","new").is("buyer_email",null).select("id").single();
  return error ? { error: error.message } : {};
}

export async function markFollowedUp(id: string): Promise<{ error?: string }> {
  const { db } = await requireTeam();
  const s = await loadSettings(db);
  const { error } = await db.from("prospects").update({ followed_up_at: new Date().toISOString(), follow_up_at: addDays(s.followUpDays) }).eq("id", id).eq("status", "sent");
  return error ? { error: error.message } : {};
}

// A reply means a real conversation: copy it into the leads pipeline for Abhi.
export async function markReplied(id: string, note: string | null): Promise<{ error?: string }> {
  const { db, user } = await requireTeam();
  const p = await getProspect(db, id);
  if(p.buyer_email?.state==="sending")return {error:"Check pending email first."};
  let leadId = p.lead_id;
  if (!leadId) {
    const { data, error } = await db
      .from("leads")
      .insert({
        source: "social",
        status: "replied",
        name: clean(p.author, 120),
        email:p.buyer_email?.to ?? null,
        website: null,
        service: clean(p.ai?.need, 120),
        budget: clean(p.ai?.budget, 60),
        message: clean([p.title, p.body].filter(Boolean).join("\n\n"), 5000),
        notes: clean([`${p.platform} post: ${p.url}`, p.author_url ? `Profile: ${p.author_url}` : null, `Replied (marked by ${user.email})`, note].filter(Boolean).join("\n"), 5000),
        next_follow_up: pacificDay(),
        meta: { prospect_id: p.id, platform: p.platform, community: p.community, url: p.url, author_url: p.author_url },
      })
      .select("id")
      .single();
    if (error) return { error: error.message };
    leadId = data.id;
  }
  const { error } = await db
    .from("prospects")
    .update({ status: "replied", replied_at: new Date().toISOString(), lead_id: leadId, notes: clean(note, 2000) ?? p.notes })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/dashboard/dev/leads");
  return {};
}

export async function setProspectStatus(id: string, status: "skipped" | "new" | "lost"): Promise<{ error?: string }> {
  const { db } = await requireTeam();
  const { error } = await db.from("prospects").update({ status }).eq("id", id).or(status==="lost"?"buyer_email.is.null,buyer_email->>state.eq.accepted":"buyer_email.is.null").select("id").single();
  return error ? { error: error.message } : {};
}

export async function saveDraft(id: string, draft: string): Promise<{ error?: string }> {
  const { db } = await requireTeam();
  const { error } = await db.from("prospects").update({ draft: clean(draft, 2000) }).eq("id", id).is("buyer_email",null).eq("status", "new").select("id").single();
  return error ? { error: error.message } : {};
}

export async function redraft(id: string): Promise<{ draft?: string | null; error?: string }> {
  const { db } = await requireTeam();
  if (!aiConfigured()) return { error: "NVIDIA_API_KEY is not set in Vercel yet." };
  const p = await getProspect(db, id);
  const s = await loadSettings(db);
  try {
    const c = await classifyProspect(p, s, 40000);
    await db.from("prospects").update({ ai: c.ai, score: c.score, draft: c.draft ?? p.draft }).eq("id", id).is("buyer_email",null).eq("status","new");
    return { draft: c.draft ?? p.draft };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "AI request failed" };
  }
}

export async function addManualProspect(formData: FormData): Promise<{ error?: string; id?: string }> {
  const { db, user } = await requireTeam();
  const url = clean(formData.get("url"), 1000);
  const body = clean(formData.get("body"), 8000);
  if (!url || !/^https?:\/\//i.test(url)) return { error: "Paste the full post link (starting with https://)." };
  if (!body) return { error: "Paste the post text so the AI can draft a reply." };
  const chosen = clean(formData.get("platform"), 20) as Platform | null;
  const platform = chosen && PLATFORMS.includes(chosen) ? chosen : platformFromUrl(url);

  const { data, error } = await db
    .from("prospects")
    .upsert(
      {
        platform,
        origin: "manual",
        ...initialReview(clean(formData.get("title"),300),body,platform),
        url,
        author: clean(formData.get("author"), 160),
        author_url: clean(formData.get("author_url"), 1000),
        title: clean(formData.get("title"), 300),
        body,
        community: clean(formData.get("community"), 120),
        posted_at: platform==="craigslist"?null:new Date().toISOString(),
        notes: clean([clean(formData.get("notes"), 2000), `Added by ${user.email}`].filter(Boolean).join("\n"), 2000),
        status: aiConfigured() ? "pending_ai" : "new",
      },
      { onConflict: "url", ignoreDuplicates: true },
    )
    .select("id");
  if (error) return { error: error.message };
  if (!data?.length) return { error: "This post is already in the feed." };
  return { id: data[0].id };
}

// ---------- Dev only ----------

const lines = (v: FormDataEntryValue | null) => String(v ?? "").split("\n").map((x) => x.trim()).filter(Boolean);
const num = (v: FormDataEntryValue | null, fallback: number, min: number, max: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
};

export async function saveProspectSettings(formData: FormData): Promise<{ error?: string }> {
  const { db } = await requireDevRole();
  const cur = await loadSettings(db);
  const on = (k: string) => formData.get(k) === "on";

  const next: ProspectSettings = mergeSettings({
    ...cur,
    reddit: { ...cur.reddit, enabled: on("reddit_enabled"), everyMin: num(formData.get("reddit_every"), 3, 2, 1440), subreddits: lines(formData.get("reddit_subs")), search: String(formData.get("reddit_search") ?? "").trim() },
    hn: { ...cur.hn, enabled: on("hn_enabled"), everyMin: num(formData.get("hn_every"), 15, 5, 1440) },
    bluesky: { ...cur.bluesky, enabled: on("bsky_enabled"), everyMin: num(formData.get("bsky_every"), 10, 3, 1440), queries: lines(formData.get("bsky_queries")) },
    jobs: { ...cur.jobs, enabled: on("jobs_enabled"), everyMin: num(formData.get("jobs_every"), 60, 15, 1440) },
    x: { ...cur.x, enabled: on("x_enabled"), everyMin: num(formData.get("x_every"), 120, 15, 1440), query: String(formData.get("x_query") ?? "").trim() || cur.x.query, maxItems: num(formData.get("x_max"), 50, 10, 500) },
    linkedin: { ...cur.linkedin, enabled: on("li_enabled"), everyMin: num(formData.get("li_every"), 180, 30, 1440), queries: lines(formData.get("li_queries")), maxPosts: num(formData.get("li_max"), 10, 5, 100) },
    keywords: lines(formData.get("keywords")),
    exclude: lines(formData.get("exclude")),
    monthlyBudgetUsd: num(formData.get("budget"), 15, 0, 1000),
    followUpDays: num(formData.get("follow_up_days"), 3, 1, 30),
    // Only platforms shown in the form are posted; 0 means no limit (kept as 0 so the default doesn't come back).
    dailyCaps: { ...cur.dailyCaps, ...Object.fromEntries(PLATFORMS.filter((p) => formData.has(`cap_${p}`)).map((p) => [p, num(formData.get(`cap_${p}`), 0, 0, 500)])) },
    projects: lines(formData.get("projects")),
  });
  if (!next.keywords.length) return { error: "Keep at least one keyword, or nothing will be collected." };

  const { error } = await db.from("prospect_settings").upsert({ id: 1, data: next, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };
  revalidatePath("/dashboard/dev/prospecting/settings");
  return {};
}

export async function checkLinkedInReactions(profile: string): Promise<string> {
  const { db } = await requireDevRole();
  try {
    return await requestLinkedInSearch(db, await loadSettings(db), "reactions", profile);
  } catch {
    return "Could not confirm the profile check. Check the latest run before trying again.";
  }
}

export async function findLinkedInLeads(contractsOnly = false, terms?: LinkedInTerms): Promise<string> {
  const { db } = await requireDevRole();
  try {
    return await requestLinkedInSearch(db, await loadSettings(db), contractsOnly === true ? "contract" : "buyer", undefined, terms);
  } catch {
    return "Could not confirm the cloud search. Check the latest run before trying again.";
  }
}

// Runs one scheduler tick now (for testing setup without waiting for the cron).
export async function runProspectTickNow(): Promise<{ summary?: string; error?: string }> {
  const { db } = await requireDevRole();
  try {
    const r = await tick(db, Date.now() + 45000);
    const parts = r.runs.map((x) => `${x.source}: ${x.result}`);
    return { summary: [...(parts.length ? parts : ["No source was due (or keys are missing)."]), `AI screened: ${r.classified}`].join(" · ") };
  } catch (err) {
    return { error: err instanceof Error ? err.message : String(err) };
  }
}


export async function importShortlist(raw:string) {
  const {db}=await requireTeam();
  try {
    const rows = parseShortlist(raw).map(({who,...r})=>({
      ...r, platform:"linkedin", origin:"manual", status:"new", community:"Team shortlist",
      ai:{ audience:who }, score:initialReview(r.title,r.body,"linkedin").score
    }));
    const {data,error}=await db.from("prospects").upsert(rows,{onConflict:"url",ignoreDuplicates:true}).select("id");
    if(error) return {error:"Could not save requests. Check the connection and retry."};
    return {count:data.length};
  } catch(e) {
    return {error:e instanceof Error ? e.message : "Check the request format."};
  }
}

function buyerTransport(){
  const dedicated=process.env.BUYER_ZOHO_APP_PASSWORD;
  // Zoho lists the company From address as an alias of this primary login.
  const primary="abhi@amextech.org";
  const user=dedicated?primary:process.env.ZOHO_USER?.trim().toLowerCase();
  const pass=dedicated||process.env.ZOHO_APP_PASSWORD;
  if(!pass || (user!==mailbox && user!==primary))return;
  return nodemailer.createTransport({host:"smtppro.zoho.in",port:465,secure:true,auth:{user,pass},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:15000});
}
export async function verifyBuyerMailbox(){
  await requireDevRole();
  const transport=buyerTransport();
  if(!transport)return {error:"The Amex contact mailbox is not configured."};
  try{await transport.verify();return {};}
  catch{return {error:"Zoho login failed. Check the contact mailbox settings."};}
}
export async function sendBuyerEmail(id:string,version:string,recipient:string,mode:Voice,subject:string,body:string):Promise<{error?:string}>{
  const {db,user}=await requireTeam();
  if(mode!=="company"||!validMessage(subject,body,mode))return {error:"Review the company subject and message."};
  const p=await getProspect(db,id);
  const text=[p.title,p.body].join("\n");
  if((p.origin==="auto"&&!activeCompanyLead(p))||p.platform==="craigslist"||!recipient||invitation(text)!==recipient||p.ai?.is_buyer===false||analyzeRequest(text).blocked||
    voiceFor(text,p.ai?.audience??audienceFor(text))==="individual"||p.status!=="new"||p.updated_at!==version||p.buyer_email||p.sent_at)
    return {error:"Request unavailable for company email. Refresh and review the original."};
  const history=await previousMatches(db,p);
  if(history.some(match=>match.kind==="confirmed"&&match.contacted))return {error:"This same request has already been contacted. Review saved history; do not resend."};
  const transport=buyerTransport();
  if(!transport)return {error:"The Amex contact mailbox is not configured."};
  const settings=await loadSettings(db);
  const cap=settings.dailyCaps[p.platform];
  if(cap){
    const {count,error}=await db.from("prospects").select("id",{count:"exact",head:true}).eq("platform",p.platform).gte("sent_at",startOfPacificDayIso());
    if(error||count===null||count>=cap)return {error:"Platform limit reached or unavailable."};
  }
  const claim={token:crypto.randomUUID(),state:"sending",to:recipient,subject:subject.trim(),mode,by:user.email,at:new Date().toISOString()};
  const lock=await db.from("prospects").update({buyer_email:claim}).eq("id",id).eq("status","new").eq("updated_at",version).is("sent_at",null).is("buyer_email",null).select("id").maybeSingle();
  if(lock.error||!lock.data)return {error:"Another teammate or edit changed this request. Refresh before continuing."};
  const uncertain={error:"Email outcome needs review. Check the shared mailbox before retrying."};
  try {
    if(!await deliverCompanyMail(transport,recipient,claim.subject,body.trim()))return uncertain;
  }catch(e){
    if(!definiteFailure(e))return uncertain;
    const release=await db.from("prospects").update({buyer_email:null}).eq("id",id).eq("buyer_email->>token",claim.token);
    return release.error?uncertain:{error:"Email rejected. Refresh the request and review the address."};
  }
  const finished=await db.from("prospects").update({buyer_email:{...claim,state:"accepted"},status:"sent",sent_at:new Date().toISOString(),sent_by:user.email,follow_up_at:addDays(settings.followUpDays),draft:body.trim()}).eq("id",id).eq("buyer_email->>token",claim.token).select("id").single();
  return finished.error||!finished.data?{error:"Zoho accepted the message, but tracking failed. Do not resend."}:{};
}

export async function buyerMailOptions(){
  const {user}=await requireTeam();
  const gmail=user.role==="dev"?(process.env.BUYER_PERSONAL_GMAIL || (/@gmail\.com$/i.test(user.email)?user.email:"")):"";
  return {gmail,company:!!buyerTransport()};
}

async function deliverCompanyMail(transport:NonNullable<ReturnType<typeof buyerTransport>>,recipient:string,subject:string,text:string){
  const info=await transport.sendMail({
    from:{address:mailbox,name:senderName("company")},to:{address:recipient,name:""},
    subject,text,disableFileAccess:true,disableUrlAccess:true
  });
  return info.accepted.some(a=>String(a).toLowerCase()===recipient.toLowerCase());
}

// No request data or caller-supplied recipient is accepted by the diagnostic.
export async function testOwnerMailbox(){
  const {user}=await requireDevRole();
  const transport=buyerTransport();
  if(!transport)return "Company sender is not configured.";
  const ref=crypto.randomUUID().slice(0,8);
  try{
    const ok=await deliverCompanyMail(transport,user.email,"Amex Buyer Requests delivery test "+ref,
      "This is the company mailbox test you requested. No buyer was contacted. Please check the From address and inbox placement.");
    if(ok)return "Zoho accepted the owner test. Check your inbox for "+ref+".";
  }catch(e){
    if(definiteFailure(e))return "Zoho rejected the test. Check the sender and mailbox settings.";
  }
  return "Check your inbox for "+ref+" before retrying. Zoho did not confirm acceptance.";
}

export async function saveBuyerName(id:string,version:string,name:string){
  const {db}=await requireTeam();
  if(typeof name!=="string"||!name.trim()||name.length>160)return {error:"Enter a name, up to 160 characters."};
  const {error}=await db.from("prospects").update({author:name.trim()}).eq("id",id).eq("updated_at",version).select("id").single();
  return error?{error:"Request changed. Refresh before saving the name."}:{};
}

export async function importCraigslist(raw:string){
  const {db}=await requireTeam();
  try {
    const rows=bookmarks(raw);
    const {data,error}=await db.from("prospects").upsert(rows,{onConflict:"url",ignoreDuplicates:true}).select("id");
    return error?{error:"Bookmarks could not be saved. Check the connection."}:{count:data.length};
  } catch(e){return {error:e instanceof Error?e.message:"Check the bookmark format."};}
}

export async function refreshPublicJobs(){
  const {db}=await requireDevRole();
  const settings=await loadSettings(db);
  if(!settings.jobs.enabled)return "Enable job boards in Search settings first.";
  try{
    let feeds:JobFeedHealth[]=[];
    const posts=await fetchJobBoards(health=>{feeds=health;});
    const tracking=await diagnosticsAvailable(db);
    const kept=await storePosts(db,posts,settings,true,undefined,tracking);
    await db.from("prospect_runs").insert({source:"jobs",status:"done",found:posts.length,kept,...(tracking?{finished_at:new Date().toISOString(),diagnostics:{feeds}}:{}),error:feeds.some(f=>f.status==="failed")?"One or more job adapters failed":null});
    return "Public job boards checked. "+kept+" new records saved.";
  }catch{
    await db.from("prospect_runs").insert({source:"jobs",status:"failed",error:"Manual job board refresh failed"});
    return "Job board refresh failed. Check the source connections.";
  }
}

export async function liveFreelancer(){
  await requireTeam();
  const {freelancerFeed}=await import("@/lib/prospects/freelancerCache");
  return freelancerFeed();
}
