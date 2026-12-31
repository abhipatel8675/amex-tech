import { serviceQuery, serviceSearch, validQuery } from "./linkedInService.mjs";
import { LINKEDIN_CONTRACT_QUERY } from "./linkedinContracts.mjs";
import type { Platform, ProspectSettings } from "./types";

// A post as fetched, before filtering and AI.
export type RawPost = {
  platform: Platform;
  url: string;
  external_id: string | null;
  author: string | null;
  author_url: string | null;
  title: string | null;
  body: string | null;
  posted_at: string | null;
  community: string | null;
};

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
const UA = process.env.REDDIT_USER_AGENT || "web:amextechnology-prospects:v1.0";

// ---------- Reddit (official API, commercial access required) ----------

export const redditConfigured = () => Boolean(process.env.REDDIT_COMMERCIAL_APPROVED === "true" && process.env.REDDIT_CLIENT_ID && process.env.REDDIT_CLIENT_SECRET);

async function redditToken(): Promise<string> {
  const basic = Buffer.from(`${process.env.REDDIT_CLIENT_ID}:${process.env.REDDIT_CLIENT_SECRET}`).toString("base64");
  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded", "User-Agent": UA },
    body: "grant_type=client_credentials",
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Reddit auth ${res.status}`);
  const token = (await res.json()).access_token;
  if (!token) throw new Error("Reddit auth returned no token");
  return token;
}

type RedditChild = { data: Record<string, unknown> };

function redditPost(d: Record<string, unknown>): RawPost | null {
  const permalink = str(d.permalink);
  if (!permalink || !/^\/r\/[\w]+\/comments\/[a-z0-9]+(?:\/|$)/i.test(permalink) ||
      d.stickied === true || d.removed_by_category || d.author==="[deleted]" ||
      ["[removed]","[deleted]"].includes(String(d.selftext))) return null;
  const author = str(d.author);
  return {
    platform: "reddit",
    url: `https://www.reddit.com${permalink}`,
    external_id: str(d.name),
    author: author ? `u/${author}` : null,
    author_url: author && author !== "[deleted]" ? `https://www.reddit.com/user/${author}` : null,
    title: [str(d.link_flair_text) ? `[${d.link_flair_text}]` : null, str(d.title)].filter(Boolean).join(" ") || null,
    body: str(d.selftext),
    posted_at: typeof d.created_utc === "number" ? new Date(d.created_utc * 1000).toISOString() : null,
    community: str(d.subreddit) ? `r/${d.subreddit}` : null,
  };
}

export async function fetchReddit(s: ProspectSettings["reddit"]): Promise<RawPost[]> {
  if(!redditConfigured())throw Error("Reddit commercial access and OAuth credentials required");
  const subs = [...new Set(s.subreddits.map(x=>x.trim().replace(/^r\//i,"").toLowerCase()).filter(Boolean))];
  if(subs.some(x=>!/^[a-z0-9_]{2,21}$/.test(x)))throw Error("Check the Reddit community names in Search settings");
  if(!subs.length&&!s.search.trim())throw Error("Choose a Reddit community or search phrase");
  const token = await redditToken();
  const headers = { Authorization: `Bearer ${token}`, "User-Agent": UA };
  const get = async (path: string) => {
    const res = await fetch(`https://oauth.reddit.com${path}`, { headers, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`Reddit ${res.status} on ${path.split("?")[0]}`);
    const children=(await res.json()).data?.children;
    if(!Array.isArray(children))throw Error("Invalid Reddit listing response");
    return children as RedditChild[];
  };


  const calls: Promise<RedditChild[]>[] = [];
  // Reddit caps a multireddit URL, so ask for the newest posts in chunks.
  for (let i = 0; i < subs.length; i += 25) calls.push(get(`/r/${subs.slice(i, i + 25).join("+")}/new?limit=100&raw_json=1`));
  if (s.search.trim()) calls.push(get(`/search?q=${encodeURIComponent(s.search)}&sort=new&t=day&limit=50&raw_json=1&type=link`));

  const results = await Promise.allSettled(calls);
  const ok = results.filter((r): r is PromiseFulfilledResult<RedditChild[]> => r.status === "fulfilled");
  if (!ok.length) throw (results[0] as PromiseRejectedResult).reason;
  const posts=ok.flatMap(r=>r.value.map(c=>redditPost(c.data))).filter((p):p is RawPost=>p!==null);
  return [...new Map(posts.map(p=>[p.external_id||p.url,p])).values()];
}

// ---------- Hacker News (Algolia API; free) ----------

const stripHtml = (html: string) =>
  html
    // Feeds often escape their HTML, so unescape tags before removing them.
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/<(?:p\b[^>]*|br|\/p|\/li|\/h\d)\s*\/?>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;|&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&#x2F;/g, "/")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

// Top-level comments in the newest "Who is hiring?" thread that mention contract
// or freelance work. Full-time-only posts are left to the keyword filter + AI.
export async function fetchHn(sinceUnix: number): Promise<RawPost[]> {
  async function search(endpoint:string){
    const response=await fetch(endpoint,{signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error("Hacker News returned "+response.status);
    const data=await response.json();
    if(!Array.isArray(data?.hits))throw Error("Invalid Hacker News response");
    return data;
  }
  const stories = await search("https://hn.algolia.com/api/v1/search_by_date?tags=story,author_whoishiring&hitsPerPage=5");
  const thread = (stories.hits ?? []).find((h: { title?: string }) => h.title?.startsWith("Ask HN: Who is hiring?"));
  if (!thread?.objectID) throw Error("Hacker News hiring thread unavailable");
  const url = `https://hn.algolia.com/api/v1/search_by_date?tags=comment,story_${thread.objectID}&numericFilters=created_at_i>${sinceUnix}&hitsPerPage=200`;
  const data = await search(url);
  return ((data.hits ?? []) as Record<string, unknown>[])
    .filter((h) => String(h.parent_id) === String(thread.objectID))
    .map((h) => {
      const body = stripHtml(String(h.comment_text ?? ""));
      return {
        platform: "hn" as const,
        url: `https://news.ycombinator.com/item?id=${h.objectID}`,
        external_id: String(h.objectID),
        author: str(h.author),
        author_url: str(h.author) ? `https://news.ycombinator.com/user?id=${h.author}` : null,
        title: body.split("\n")[0].slice(0, 200) || null,
        body,
        posted_at: str(h.created_at),
        community: "Who is hiring?",
      };
    })
    .filter((p) => /\b(contract|contractor|freelanc|part[- ]time|consult)/i.test(p.body));
}

// ---------- X and LinkedIn (Apify actors; paid per result) ----------
// Runs are started on one tick and collected on a later one, so no request has
// to wait for a scraper to finish.

export const apifyConfigured = () => Boolean(process.env.APIFY_TOKEN);
const APIFY = "https://api.apify.com/v2";
const apifyToken = (source: "x" | "linkedin") =>
  (source === "linkedin" ? process.env.APIFY_LINKEDIN_TOKEN : process.env.APIFY_TOKEN)?.trim();
const apifyHeaders = (source: "x" | "linkedin" = "x") => ({ Authorization: "Bearer " + (apifyToken(source) ?? "") });
export const apifyEnabled = (source: "x" | "linkedin") => Boolean(apifyToken(source)) &&
  (source === "x" ? process.env.APIFY_X_APPROVED : process.env.APIFY_LINKEDIN_APPROVED) === "true";
export async function verifyApify(){
  if(!apifyConfigured())return "No token configured";
  try{
    const response=await fetch(APIFY+"/actor-runs?limit=1",{headers:apifyHeaders(),cache:"no-store",signal:AbortSignal.timeout(5000)});
    return response.ok?"Connected · run history readable":response.status===403?"Check run history permission":"Verification failed";
  }catch{return "Verification unavailable";}
}

export type LinkedInTerms = Parameters<typeof serviceQuery>[0];

export function apifyInput(source: "x" | "linkedin", s: ProspectSettings, now=Date.now(), searchKind: "buyer"|"contract" = "buyer", terms?: LinkedInTerms): Record<string, unknown> {
  if (source === "x") {
    const since = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    return { searchTerms: [`${s.x.query} since:${since}`], sort: "Latest", maxItems: s.x.maxItems, tweetLanguage: "en" };
  }
  if (!Number.isInteger(s.linkedin.maxPosts) || s.linkedin.maxPosts < 1) throw Error("Check LinkedIn search settings");
  if (searchKind === "contract") return {
    searchQueries: [LINKEDIN_CONTRACT_QUERY], maxPosts: Math.min(s.linkedin.maxPosts, 10),
    postedLimit: "24h", sortBy: "date",
  };
  if (terms !== undefined) {
    return { ...serviceSearch(terms, s.linkedin.maxPosts, now), postedLimit: "24h", sortBy: "date" };
  }
  const queries=s.linkedin.queries.map(q=>q.trim()).filter(validQuery);
  if(!queries.length)throw Error("Check LinkedIn search settings");
  const slot=Math.floor(now/(Math.max(30,s.linkedin.everyMin)*60000));
  return { searchQueries: [queries[slot%queries.length]], maxPosts: Math.min(s.linkedin.maxPosts, 10), postedLimit: "24h", sortBy: "date" };
}

export async function startApifyRun(source:"x"|"linkedin", actor: string, input: Record<string, unknown>, maxChargeUsd?: number): Promise<string> {
  if(!apifyEnabled(source))throw Error("Source paused");
  const runUrl = new URL(`${APIFY}/acts/${encodeURIComponent(actor)}/runs`);
  if (maxChargeUsd !== undefined) {
    runUrl.searchParams.set("maxTotalChargeUsd", String(maxChargeUsd));
    runUrl.searchParams.set("restartOnError", "false");
  }
  const res = await fetch(runUrl, {
    method: "POST",
    headers: { ...apifyHeaders(source), "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Apify start ${res.status}`);
  const id = (await res.json()).data?.id;
  if (!id) throw new Error("Apify returned no run id");
  return id;
}

export type ApifyRunState = { status: "running" | "done" | "failed"; items: Record<string, unknown>[]; usageUsd: number; error?: string };

export async function collectApifyRun(runId: string, source: "x" | "linkedin" = "x"): Promise<ApifyRunState> {
  const run = await fetch(`${APIFY}/actor-runs/${runId}`, { headers:apifyHeaders(source), cache:"no-store", signal: AbortSignal.timeout(10000) }).then((r) => r.json());
  if(!run.data?.status)throw Error("Apify run unavailable");
  const d = run.data;
  if (["READY", "RUNNING"].includes(d.status)) return { status: "running", items: [], usageUsd: 0 };
  const usageUsd = Number(d.usageTotalUsd) || 0;
  if (d.status !== "SUCCEEDED") return { status: "failed", items: [], usageUsd, error: `Apify run ${d.status ?? "unknown"}` };
  const items = await fetch(`${APIFY}/datasets/${d.defaultDatasetId}/items?clean=true&format=json`, { headers:apifyHeaders(source), cache:"no-store", signal: AbortSignal.timeout(15000) }).then((r) => r.json());
  if(!Array.isArray(items))throw Error("Apify dataset unavailable");
  return { status: "done", items, usageUsd };
}

// Actors name their fields differently; read whichever is present so another
// actor can be swapped in from Settings without a code change.
const pick = (o: Record<string, unknown>, paths: string[]): unknown => {
  for (const p of paths) {
    const v = p.split(".").reduce<unknown>((acc, k) => (acc && typeof acc === "object" ? (acc as Record<string, unknown>)[k] : undefined), o);
    if (v !== undefined && v !== null && v !== "") return v;
  }
  return undefined;
};

const toIso = (v: unknown): string | null => {
  if (v === undefined || v === null || v === "") return null;
  const d = typeof v === "number" ? new Date(v < 1e12 ? v * 1000 : v) : new Date(String(v));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

function parsePostDate(value: unknown): string | null {
  if (typeof value !== "number" && typeof value !== "string") return null;
  const raw = String(value).trim();
  // Actors serialize Unix seconds or milliseconds as numbers or strings.
  const epoch = /^(\d{10}|\d{13})(?:\.(\d+))?$/.exec(raw);
  if (epoch) {
    const [, whole, fraction = ""] = epoch;
    const millis = whole.length === 13 ? whole : whole + fraction.slice(0, 3).padEnd(3, "0");
    return toIso(Number(millis));
  }
  if (typeof value === "number" || /^[+-]?\d+(?:\.\d+)?$/.test(raw)) return null;

  // Date.parse rolls impossible days forward. Check the written calendar day
  // before applying a timezone offset that can legitimately change the UTC day.
  const day = /^\d{4}-\d{2}-\d{2}/.exec(raw)?.[0];
  if (day && toIso(day)?.slice(0, 10) !== day) return null;
  const month = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i.exec(raw)?.[1];
  if (month) {
    const calendar = raw.replace(/\d{1,2}:\d{2}(?::\d{2})?|[+-]\d{2}:?\d{2}/g, "");
    const year = /\b\d{4}\b/.exec(calendar)?.[0];
    const date = /\b\d{1,2}\b/.exec(calendar)?.[0];
    if (year && date && new Date(date + " " + month + " " + year + " GMT").getUTCDate() !== Number(date)) return null;
  }
  return toIso(raw);
}

function apifyPostDate(item: Record<string, unknown>): string | null {
  // A stale or future post date must reach freshPost, never be replaced by a fresher fallback.
  for (const path of ["postedAt.timestamp", "postedAt.date", "postedAt", "postedDate", "createdAt", "date", "timestamp"]) {
    const iso = parsePostDate(pick(item, [path]));
    if (iso) return iso;
  }
  return null;
}

export function normalizeLinkedInReaction(item: Record<string, unknown>): RawPost | null {
  const post = item.post;
  if (!post || typeof post !== "object" || Array.isArray(post)) return null;
  return normalizeApifyItem("linkedin", post as Record<string, unknown>);
}

export function normalizeApifyItem(platform: "x" | "linkedin", o: Record<string, unknown>): RawPost | null {
  let url = str(pick(o, platform === "x" ? ["url", "twitterUrl", "tweetUrl"] : ["linkedinUrl", "url", "postUrl", "shareUrl"]));
  const body = str(pick(o, ["fullText", "text", "content", "postText", "commentary"]));
  if (!url || !body) return null;
  if(platform==="linkedin"){
    try{
      const post=new URL(url);
      if(post.protocol!=="https:"||!/(^|\.)linkedin\.com$/i.test(post.hostname)||!/^\/(posts|feed\/update)\//.test(post.pathname))return null;
      url="https://www.linkedin.com"+post.pathname.replace(/\/$/,"");
    }catch{return null;}
  }
  const handle = str(pick(o, ["author.userName", "author.username", "author.screen_name", "user.screen_name"]));
  const name = str(pick(o, ["author.name", "author.fullName", "authorName", "author.firstName", "user.name"]));
  return {
    platform,
    url,
    external_id: str(pick(o, ["id", "tweetId", "urn", "entityId"])?.toString()),
    author: platform === "x" && handle ? `@${handle}` : name ?? handle,
    author_url: str(pick(o, ["author.url", "author.linkedinUrl", "author.profileUrl", "authorProfileUrl"])) ?? (platform === "x" && handle ? `https://x.com/${handle}` : null),
    title: null,
    body,
    posted_at: apifyPostDate(o),
    community: null,
  };
}

// ---------- Bluesky (public AppView search; free, no login) ----------

export async function fetchBluesky(queries: string[], sinceIso: string): Promise<RawPost[]> {
  const calls = queries.filter(Boolean).map(async (q) => {
    const url = `https://api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=${encodeURIComponent(q)}&sort=latest&limit=50&since=${encodeURIComponent(sinceIso)}`;
    const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`Bluesky ${res.status}`);
    return ((await res.json()).posts ?? []) as Record<string, unknown>[];
  });
  const results = await Promise.allSettled(calls);
  const ok = results.filter((r): r is PromiseFulfilledResult<Record<string, unknown>[]> => r.status === "fulfilled");
  if (!ok.length && results.length) throw (results[0] as PromiseRejectedResult).reason;
  return ok.flatMap((r) => r.value).map((p): RawPost | null => {
    const author = (p.author ?? {}) as Record<string, unknown>;
    const record = (p.record ?? {}) as Record<string, unknown>;
    const handle = str(author.handle);
    const rkey = String(p.uri ?? "").split("/").pop();
    if (!handle || !rkey) return null;
    return {
      platform: "bluesky",
      url: `https://bsky.app/profile/${handle}/post/${rkey}`,
      external_id: str(p.uri),
      author: str(author.displayName) ? `${author.displayName} (@${handle})` : `@${handle}`,
      author_url: `https://bsky.app/profile/${handle}`,
      title: null,
      body: str(record.text),
      posted_at: toIso(record.createdAt ?? p.indexedAt),
      community: null,
    };
  }).filter((p): p is RawPost => p !== null && Boolean(p.body));
}

// ---------- Remote job boards (free feeds): contract / freelance / part-time roles ----------

// Judged on the job title only: descriptions mention "AI" and "web" everywhere.
const DEV_ROLE = /\b(visual designer|motion design\w*|experience designer|social media|programmatic|ui designer|graphic design\w*|brand designer|logo designer|ui\/ux|ux\/ui|ux designer|product designer|digital designer|paid (?:media|social|search)|media buyer|ppc|seo|aeo|geo specialist|google ads|meta ads|facebook ads|email marketing|marketing automation|performance marketing|digital marketing|crm|ai agents?|n8n|software engineer|ai engineer|go\s*high\s*level|ghl|automation specialist|seo specialist|web designer|chatbot|developer|programmer|full[- ]?stack|front[- ]?end|back[- ]?end|react|next\.?js|node\.?js|python|django|ios|android|flutter|react native|wordpress|shopify|webflow)\b/i;
const NOT_DEV = /\b(trainer|annotat\w*|rater|transcri\w*|reviewer|tutor|writer|evaluator|labell?er|tester|data entry|support|sales|recruit\w*)\b/i;
const NON_FULL_TIME = /\b(contract|contractor|freelanc\w*|part[- ]time|consult\w*|project[- ]based|hourly)\b/i;
const clip = (t: string | null, n: number) => (t && t.length > n ? `${t.slice(0, n)}…` : t);

function rssField(item: string, tag: string) {
  const m = item.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m ? m[1].trim() : null;
}

export async function remotive(): Promise<RawPost[]> {
  const res = await fetch("https://remotive.com/api/remote-jobs?limit=200", { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`Remotive ${res.status}`);
  const jobs = ((await res.json()).jobs ?? []) as Record<string, unknown>[];
  return jobs
    .filter((j) => ["contract", "freelance", "part_time"].includes(String(j.job_type)))
    .map((j) => ({
      platform: "jobboard" as const,
      url: String(j.url),
      external_id: `remotive:${j.id}`,
      author: str(j.company_name),
      author_url: null,
      title: `${j.title} (${String(j.job_type).replace("_", "-")})`,
      body: clip(stripHtml(String(j.description ?? "")), 3000),
      posted_at: toIso(j.publication_date),
      community: `Remotive${j.salary ? ` · ${j.salary}` : ""}`,
    }));
}

export async function weWorkRemotely(): Promise<RawPost[]> {
  const feeds = ["remote-jobs"];
  const out: RawPost[] = [];
  for (const f of feeds) {
    const res = await fetch(`https://weworkremotely.com/${f}.rss`, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw Error("We Work Remotely "+res.status);
    const xml = await res.text();
    for (const item of xml.match(/<item>[\s\S]*?<\/item>/g) ?? []) {
      const type = rssField(item, "type") ?? "";
      if (!NON_FULL_TIME.test(type)) continue;
      const title = rssField(item, "title") ?? "";
      const link = rssField(item, "link");
      if (!link) continue;
      out.push({
        platform: "jobboard",
        url: link,
        external_id: `wwr:${rssField(item, "guid") ?? link}`,
        author: title.includes(":") ? title.split(":")[0].trim() : null,
        author_url: null,
        title: `${title} (${type})`,
        body: clip(stripHtml(rssField(item, "description") ?? ""), 3000),
        posted_at: toIso(rssField(item, "pubDate")),
        community: `We Work Remotely${rssField(item, "region") ? ` · ${rssField(item, "region")}` : ""}`,
      });
    }
  }
  return out;
}

export async function remoteOk(): Promise<RawPost[]> {
  const res = await fetch("https://remoteok.com/api", { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`RemoteOK ${res.status}`);
  const jobs = ((await res.json()) as Record<string, unknown>[]).filter((j) => j && typeof j === "object" && j.position);
  return jobs
    .filter((j) => {
      const tags = Array.isArray(j.tags) ? (j.tags as string[]).join(" ") : "";
      const text = `${j.position} ${tags}`;
      return DEV_ROLE.test(String(j.position)) && NON_FULL_TIME.test(`${text} ${String(j.description ?? "").slice(0, 2000)}`);
    })
    .map((j) => ({
      platform: "jobboard" as const,
      url: String(j.url ?? `https://remoteok.com/remote-jobs/${j.slug}`),
      external_id: `remoteok:${j.id}`,
      author: str(j.company),
      author_url: null,
      title: String(j.position),
      body: clip(stripHtml(String(j.description ?? "")), 3000),
      posted_at: toIso(j.date ?? j.epoch),
      community: `RemoteOK${j.location ? ` · ${j.location}` : ""}`,
    }));
}

function validSource(value: unknown, host:string) {
  if(typeof value!=="string")return false;
  try {
    const u=new URL(value);
    return u.protocol==="https:" && (u.hostname===host||u.hostname==="www."+host) && !u.username && !u.password && u.pathname.length>1;
  } catch { return false; }
}

async function feed(url:string) {
  const response=await fetch(url,{headers:{"User-Agent":"AmexTechnology/1.0 (+https://amextechnology.com)"},signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw Error(new URL(url).hostname+" "+response.status);
  return response;
}

export async function wordpressJobs(full=false):Promise<RawPost[]> {
  const xml=await (await feed("https://jobs.wordpress.net/feed/")).text();
  const jobs:RawPost[]=[];
  for (const item of xml.match(/<item>[\s\S]*?<\/item>/g)??[]) {
    const title=stripHtml(rssField(item,"title")??"").replace(/&#038;/g,"&");
    const url=rssField(item,"link");
    const posted_at=toIso(rssField(item,"pubDate"));
    const description=stripHtml((full?rssField(item,"content:encoded"):null)??rssField(item,"description")??"").replace(/&#(\d{1,6});/g,(_,digits)=>String.fromCodePoint(Number(digits)));
    if(!url||!validSource(url,"jobs.wordpress.net")||!posted_at||!title||/full[- ]time|unpaid|volunteer/i.test(title+" "+description))continue;
    if(!NON_FULL_TIME.test(title+" "+description)&&!/\b(project|audit|redesign|one.off|fix|customi[sz]e|migration)\b/i.test(title+" "+description))continue;
    jobs.push({platform:"jobboard",url,external_id:"wp:"+url,author:null,author_url:null,title,body:clip(description,full?14000:1500),posted_at,community:"WordPress Jobs"});
  }
  return jobs;
}

export async function publicContracts(source:"Jobicy"|"Himalayas"):Promise<RawPost[]> {
  const isJ=source==="Jobicy";
  const endpoint=isJ?"https://jobicy.com/api/v2/remote-jobs?type=contract,part-time&count=100":"https://himalayas.app/jobs/api/search?employment_type=Contractor&limit=20&sort=recent";
  const data=await (await feed(endpoint)).json();
  if(!Array.isArray(data.jobs))throw Error(source+" feed unavailable");
  const out:RawPost[]=[];
  for(const j of data.jobs){
    const title=str(isJ?j.jobTitle:j.title);
    const url=str(isJ?j.url:j.applicationLink);
    const posted_at=toIso(j.pubDate);
    const expires=toIso(j.expiryDate);
    const type=String(isJ?j.jobType:j.employmentType);
    if(!title||!url||!validSource(url,isJ?"jobicy.com":"himalayas.app")||!posted_at||!NON_FULL_TIME.test(type)||/full[- ]time/i.test(type))continue;
    if(expires&&Date.parse(expires)<Date.now())continue;
    const location=isJ?str(j.jobGeo):Array.isArray(j.locationRestrictions)?j.locationRestrictions.join(", "):null;
    out.push({platform:"jobboard",url,external_id:source+":"+(j.id??j.guid??url),author:str(j.companyName),author_url:null,
      title:title+" ("+type+")",body:clip(stripHtml(String(j.jobExcerpt||j.excerpt||j.description||"")),1500),
      posted_at,community:source+(location?" · "+location:"")});
  }
  return out;
}
// Prize competitions have different terms from commissioned Freelancer projects.
export async function freelancerContests(): Promise<RawPost[]> {
  const results = await Promise.allSettled(["website", "app", "automation"].map(contestSearch));
  if (results.every(r => r.status === "rejected")) throw Error("Freelancer contests unavailable");
  const unique = new Map<string, RawPost>();
  for (const result of results) {
    if (result.status === "fulfilled") {
      for (const post of result.value) unique.set(post.url, post);
    } else console.warn("Contest search unavailable");
  }
  return [...unique.values()];
}

async function contestSearch(query: string): Promise<RawPost[]> {
  const response = await feed("https://www.freelancer.com/api/contests/0.1/contests/active/?limit=50&full_description=true&query="+encodeURIComponent(query));
  const rows = (await response.json())?.result?.contests;
  if (!Array.isArray(rows)) throw Error("Freelancer contests unavailable");
  const now = Date.now()/1000;
  const matches = /\b(web ?sites?|web design|web apps?|apps?|ios|android|flutter|shopify|wordpress|woocommerce|e-?commerce|landing pages?|saas|software|automation|chatbots?|ai agents?|go ?high ?level|ui[ /-]?ux|graphic design|social media|performance marketing|google ads|meta ads)\b/i;
  const posts: RawPost[] = [];
  for (const row of rows) {
    if (!row || row.status !== "active" || row.deleted || row.locked || row.nonpublic || row.private || row.is_private) continue;
    const date = row.time_posted ?? row.time_submitted;
    const currency = str(row.currency?.code);
    const path = str(row.seo_url);
    if (!Number.isSafeInteger(row.id) || !path || !/^contest\/[\w-]+\.html$/.test(path) || !path.endsWith("-"+row.id+".html")) continue;
    if (!Number.isFinite(date) || date>now || date<now-72*3600 || !Number.isFinite(row.time_ended) || row.time_ended<=now) continue;
    if (!Number.isFinite(row.prize) || row.prize<=0 || !currency || !/^[A-Z]{3}$/.test(currency)) continue;
    const title = stripHtml(str(row.title) ?? "").trim();
    const details = stripHtml(str(row.description) ?? "").trim();
    if (!title || !details || /\b(logo|icon|naming|business cards?)\b/i.test(title) || !matches.test(title) || government.test(title+" "+details)) continue;
    posts.push({
      platform:"jobboard", community:"Freelancer Contests", external_id:"contest:"+row.id,
      author:null, author_url:null, posted_at:new Date(date*1000).toISOString(),
      url:"https://www.freelancer.com/"+path,
      title:"Contest · "+row.prize+" "+currency+" prize · "+title,
      body:"Only winning entries earn a prize. Deadline "+new Date(row.time_ended*1000).toUTCString()+".\n"+clip(details,1200)
    });
  }
  return posts;
}

export type JobFeedHealth={source:string;status:"success"|"failed";returned:number|null;error:string|null};
export async function fetchJobBoards(report?:(health:JobFeedHealth[])=>void): Promise<RawPost[]> {
  const results=await Promise.allSettled([remotive(),weWorkRemotely(),remoteOk(),wordpressJobs(),publicContracts("Jobicy"),publicContracts("Himalayas"),fetchEmployerBoards(),smartRecruiters(),additionalJobs(),freelancerContests()]);
  const hosts=["remotive.com","weworkremotely.com","remoteok.com","jobs.wordpress.net","jobicy.com","himalayas.app"];
  const labels=[...hosts,"employer boards","SmartRecruiters","additional jobs","Freelancer Contests"];
  report?.(results.map((r,i)=>({source:labels[i],status:r.status==="fulfilled"?"success":"failed",returned:r.status==="fulfilled"?r.value.length:null,error:r.status==="rejected"?"Feed unavailable":null})));
  if(results.every(r=>r.status==="rejected"))throw Error("Job feeds unavailable");
  return results.flatMap((r,i)=>{
    if(r.status==="rejected"){ console.warn("Feed unavailable",hosts[i]??["employer boards","SmartRecruiters","additional jobs","Freelancer Contests"][i-hosts.length]);return []; }
    if(i>=hosts.length)return r.value;
    return r.value.filter(p=>validSource(p.url,hosts[i])&&p.posted_at&&DEV_ROLE.test(p.title??"")&&!NOT_DEV.test(p.title??"")&&!/\b(full[- ]time|unpaid|volunteer|internship|civil engineer|business developer|real estate developer)\b/i.test(p.title??""));
  }).filter(p=>!government.test([p.title,p.author,p.community,p.body].join(" ")));
}

// The official connector requires an explicit provider choice and a billing limit in X.
export const officialX = () => process.env.X_SEARCH_PROVIDER === "official";
export const xConfigured = () => Boolean(process.env.X_BEARER_TOKEN?.trim());

export async function fetchRecentX(s: ProspectSettings["x"], last: number): Promise<RawPost[]> {
  if (!officialX() || !xConfigured()) throw new Error("Configure X recent search first");
  const url = new URL("https://api.x.com/2/tweets/search/recent");
  const now = Date.now();
  const start = Math.max(now - 86400000, last - 60000);
  url.search = new URLSearchParams({
    query: s.query.replaceAll("-filter:retweets", "-is:retweet"),
    start_time: new Date(start).toISOString(),
    max_results: String(Math.max(10, Math.min(100, s.maxItems))),
    "tweet.fields":"created_at,author_id",
    expansions:"author_id", "user.fields":"username"
  }).toString();
  const response = await fetch(url, {headers: {Authorization:"Bearer "+process.env.X_BEARER_TOKEN},
    redirect:"error", cache:"no-store", signal:AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error("X recent search returned "+response.status);
  const json: {data?: {id:string;text:string;author_id:string;created_at:string}[];includes?:{users?:{id:string;username:string}[]}; errors?:unknown[]} = await response.json();
  if (json.errors?.length && !json.data) throw new Error("Check X API access and search query");
  return (json.data??[]).slice(0,s.maxItems).flatMap(post=>{
    if (!/^\d+$/.test(post.id) || !post.text || !post.created_at) return [];
    const handle = json.includes?.users?.find(u=>u.id===post.author_id)?.username;
    const author = handle && /^\w{1,15}$/.test(handle)?handle:null;
    return [{platform:"x" as const,external_id:post.id,url:"https://x.com/"+(author||"i")+"/status/"+post.id,
      author,author_url:author?"https://x.com/"+author:null,body:post.text,title:null,posted_at:post.created_at,community:null}];
  });
}

const employers = [
  ["Ashby","replit","Replit","jobs.ashbyhq.com"],
  ["Lever","netomi","Netomi","jobs.lever.co"],
  ["Lever","applydigital","Apply Digital","jobs.lever.co"],
  ["Greenhouse","dept","DEPT","job-boards.greenhouse.io"],
  ["Greenhouse","monks","Monks","monks.com"],
  ["Greenhouse","akqa","AKQA","akqa.com"],
  ["Greenhouse","vaynermedia","VaynerMedia","vaynermedia.com"],
] as const;

export async function fetchEmployerBoards():Promise<RawPost[]> {
  const batches=await Promise.allSettled(employers.map(async ([site,slug,author,host])=>{
    const endpoint=site==="Lever"?"https://api.lever.co/v0/postings/"+slug+"?mode=json":
      site==="Ashby"?"https://api.ashbyhq.com/posting-api/job-board/"+slug:
      "https://boards-api.greenhouse.io/v1/boards/"+slug+"/jobs";
    const data=await (await feed(endpoint)).json();
    const jobs=site==="Lever"?data:data.jobs;
    if(!Array.isArray(jobs))throw Error("Invalid employer feed");
    const rows:RawPost[]=[];
    for(const job of jobs){
      if(!job||job.isListed===false)continue;
      const title=str(job.title??job.text);
      const url=str(job.absolute_url??job.hostedUrl??job.jobUrl);
      const posted_at=toIso(job.first_published??job.publishedAt??job.createdAt);
      const deadline=toIso(job.application_deadline);
      if(!title||!url||!posted_at||Date.parse(posted_at)>Date.now()||!validSource(url,host)||(deadline&&Date.parse(deadline)<=Date.now()))continue;
      const type=str(job.categories?.commitment??job.employmentType)??"";
      const label=title+" "+type;
      if(!/\b(contract(?:or)?|freelanc\w*|part[- ]?time|temporary|fixed[- ]term)\b/i.test(label)||/full[- ]?time|unpaid|internship|volunteer|contract manager|contracts? specialist/i.test(label))continue;
      if(!DEV_ROLE.test(title)||NOT_DEV.test(title))continue;
      const location=str(job.location?.name??job.categories?.location??job.location);
      const body=[author,type,location,str(job.descriptionPlain)].filter(Boolean).join(" · ");
      rows.push({platform:"jobboard",url,external_id:site+":"+slug+":"+(job.id??url),author,author_url:null,title,body:clip(body,1500),posted_at,community:site+" · "+author});
    }
    return rows;
  }));
  if(batches.every(batch=>batch.status==="rejected"))throw Error("Employer feeds unavailable");
  return batches.flatMap(batch=>batch.status==="fulfilled"?batch.value:[]);
}

// The public listing endpoint does not reliably filter by employment type.
const government=/\b(government(?:al)?|federal|public[- ]sector|public administration|public service|local government|bundeswehr|stadtverwaltung|öffentlicher dienst|municipal|military|defen[cs]e|security clearance|civil service|state agency|public trust|department of|public safety|secteur public|ministry of|local authority|city council)\b/i;
const smartCompanies=["Blend360","Canva","Devoteam","Endava","Experian","SoftwareMind","Talan","Ubisoft2","Cricut"];
export async function smartRecruiters():Promise<RawPost[]>{
  const now=Date.now();
  const contract=/\b(contract(?:or)?|freelanc\w*|temporary|fixed[- ]term)\b/i;
  const results=await Promise.allSettled(smartCompanies.map(async company=>{
    const base="https://api.smartrecruiters.com/v1/companies/"+company+"/postings";
    const page=await (await feed(base+"?limit=100")).json();
    if(!Array.isArray(page.content))throw Error("Invalid SmartRecruiters response");
    const rows:RawPost[]=[];
    const seen=new Set<string>();
    for(const p of page.content){
      const id=str(p?.id),title=str(p?.name),posted_at=toIso(p?.releasedDate);
      if(!id||!/^\d+$/.test(id)||seen.has(id)||p.company?.identifier!==company||!posted_at||Date.parse(posted_at)>now||Date.parse(posted_at)<now-72*3600000)continue;
      const type=[p.typeOfEmployment?.id,p.typeOfEmployment?.label].join(" ");
      if(!title||!contract.test(title+" "+type)||government.test(title)||NOT_DEV.test(title))continue;
      if(!DEV_ROLE.test(title)&&!/\b(creative designer|marketing designer|web development|automation engineer)\b/i.test(title))continue;
      if(/internship|unpaid|volunteer|contract manager|contracts? specialist|student/i.test(title+" "+type))continue;
      seen.add(id);
      if(seen.size>10)break;
      try{
        const detail=await (await feed(base+"/"+id)).json();
        const url=str(detail.postingUrl);
        if(detail.id!==id||detail.company?.identifier!==company||!url||!validSource(url,"jobs.smartrecruiters.com"))continue;
        const path=new URL(url).pathname;
        if(path!=="/"+company+"/"+id&&!path.startsWith("/"+company+"/"+id+"-"))continue;
        const desc=stripHtml(Object.values(detail.jobAd?.sections??{}).map(section=>str((section as {text?:unknown})?.text)??"").join(" "));
        if(!desc||government.test(desc)||/\b(?:unpaid|volunteer position|permanent position)\b/i.test(desc))continue;
        const author=str(detail.company.name)??company;
        rows.push({platform:"jobboard",external_id:"smartrecruiters:"+id,author,author_url:null,title,posted_at,url,
          community:"SmartRecruiters · "+author,body:clip([author,p.typeOfEmployment?.label,p.location?.fullLocation,desc].filter(Boolean).join(" · "),1500)});
      }catch{console.warn("SmartRecruiters detail unavailable",company);}
    }
    return rows;
  }));
  if(results.every(r=>r.status==="rejected"))throw Error("SmartRecruiters unavailable");
  return results.flatMap(r=>r.status==="fulfilled"?r.value:[]);
}

const extraFeeds=[
  ["Arbeitnow","https://www.arbeitnow.com/api/job-board-api","arbeitnow.com"],
  ["RemoteJobs.org","https://remotejobs.org/api/v1/jobs?limit=50&type=contract","remotejobs.org"],
  ...["1000heads","cloudfactory","fifty-five"].map(slug=>["Workable","https://www.workable.com/api/accounts/"+slug,"apply.workable.com"])
];
export async function additionalJobs():Promise<RawPost[]>{
  const batches=await Promise.allSettled(extraFeeds.map(async ([site,api,host])=>{
    const data=await (await feed(api)).json();
    const list=site==="Workable"?data.jobs:data.data;
    if(!Array.isArray(list))throw Error("Invalid job feed");
    const rows:RawPost[]=[];
    for(const j of list){
      const title=str(j?.title), url=str(site==="RemoteJobs.org"?j?.apply_url:j?.url);
      const posted_at=toIso(j?.posted_at??j?.published_on??j?.created_at);
      const author=str(site==="Workable"?data.name:j?.company_name??j?.company?.name);
      if(!title||!author||!url||!validSource(url,host)||!posted_at||Date.parse(posted_at)>Date.now())continue;
      const path=new URL(url).pathname;
      if(!path.startsWith(site==="Workable"?"/j/":site==="Arbeitnow"?"/jobs/":"/remote-jobs/"))continue;
      const type=Array.isArray(j.job_types)?j.job_types.join(" "):str(j.type??j.employment_type)??"";
      const label=title+" "+type;
      if(!/\b(contract(?:or)?|freelanc\w*|part[- ]?time|temporary|fixed[- ]term|befristeter arbeitsvertrag)\b/i.test(label))continue;
      if(/\b(indefinite|permanent|unbefristeter|internship|praktikum|student|volunteer|unpaid|business developer|real estate developer|contract manager|contracts? specialist)\b/i.test(label))continue;
      if(NOT_DEV.test(title)||(!DEV_ROLE.test(title)&&!/\b(creative designer|marketing designer|web development|automation engineer|growth marketing|growth & marketing|ecommerce designer)\b/i.test(title)))continue;
      const desc=stripHtml(str(j.description)??"");
      const location=site==="Workable"?[j.city,j.country].filter(Boolean).join(", "):str(j.location);
      if(government.test([title,author,desc,j.industry,j.department].join(" ")))continue;
      rows.push({platform:"jobboard",external_id:site+":"+(j.shortcode??j.slug??j.id??url),author,author_url:null,
        url,title,posted_at,community:site+" · "+author,body:clip([author,type,location,desc].filter(Boolean).join(" · "),1500)});
    }
    return rows;
  }));
  if(batches.every(b=>b.status==="rejected"))throw Error("No additional sources available");
  return batches.flatMap((b,i)=>{
    if(b.status==="fulfilled")return b.value;
    console.warn("Job source unavailable",extraFeeds[i][0]);
    return [];
  });
}
