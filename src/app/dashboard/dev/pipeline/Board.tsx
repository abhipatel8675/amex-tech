"use client";
import {
  ProjectLink,
  CheckBid,
  BidStats,
  Bid,
  useFreelancerIdentity,
} from "./Bid";
import {
  ArrowRight,
  Bookmark,
  Code2,
  Globe,
  Smartphone,
  Workflow,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { useBidQueue } from "./BidQueue";
import Batch from "./Batch";
import { pacificTime, projectTime } from "./projectTime";
import Competition from "@/components/dashboard/Competition";
import { byCompetition } from "@/lib/prospects/competition";
import Art from "./Art";
import { base } from "./Nav";
import { useSearchParams, useRouter } from "next/navigation";
import { diagnoseProject, lookupProject, refreshProjects } from "./refresh";
import { RefreshCw } from "lucide-react";
import {
  useTransition,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import PortfolioMatch from "./PortfolioMatch";
export type Opportunity = {
  buyer?: import("@/lib/prospects/freelancer").Buyer;
  country?: string;
  bidCount?: number | null;
  posted?: number;
  heading?: string;
  brief?: string;
  budget?: string;
  projectId?: number;
  url: string;
  title: string;
  source: string;
  service: string;
  question: string;
  score: number;
  date: string;
};
type Card = Opportunity & { stage: string; note: string; due: string };
const key = "amex.review.v1";
const stages = [
  "Review",
  "Qualified",
  "Contacted",
  "Replied",
  "Call booked",
  "Won",
  "Lost",
  "Do not contact",
];
function subscribe(fn: () => void) {
  window.addEventListener("storage", fn);
  return () => window.removeEventListener("storage", fn);
}
const current = () => localStorage.getItem(key) ?? "[]";
const empty = () => "[]";
function canonical(raw: string) {
  const u = new URL(raw);
  if (u.protocol !== "https:" || u.username || u.password) throw Error();
  u.hash = "";
  for (const k of [...u.searchParams.keys()])
    if (/^utm_|^(trk|ref|fbclid)$/i.test(k)) u.searchParams.delete(k);
  return u.href.replace(/\/$/, "");
}
export default function Board({
  batchApproved,
  rows,
  stats,
  sender,
  existing: allDrafts,
  submitted: allSubmitted,
  draftCount,
  pending: allPending,
  checked,
  feedInfo,
  freelancerDiagnostics,
  todayCount,
}: {
  batchApproved: boolean;
  existing: {id:number;account?:number;stage:string;reviewed?:{
    amount:number;period:number;description:string;version:number;budget:string;account?:number;
  }}[];
  pending: {id:number;account:number}[];
  checked: number;
  todayCount: number;
  feedInfo: string;
  freelancerDiagnostics:ReturnType<typeof import("@/lib/prospects/freelancer").freelancerQuerySummary>;
  submitted: {
    account?:number;
    id: number;
    amount: number;
    period: number;
    description: string;
  }[];
  rows: Opportunity[];
  stats: string[][];
  sender: string;
  draftCount: number;
}) {
  const {name: account, account: accountId} = useFreelancerIdentity();
  const relevant = (row: {account?: number}) => !row.account || !accountId || row.account === accountId;
  const submitted = allSubmitted.filter(relevant);
  const existing = allDrafts.filter(relevant).map(d=>d.id);
  const pending = allPending.filter(relevant).map(d=>d.id);
  const view = useSearchParams().get("view") || "projects";
  const [mode, setMode] = useState("All projects");
  const tracking = view === "saved";
  const [source, choose] = useState("Freelancer projects");
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [notice, reportRefresh] = useState("");
  function refreshNow() {
    startRefresh(async () => {
      reportRefresh("");
      try {
        const result = await refreshProjects();
        if (result.failed === result.total) {
          reportRefresh("Refresh failed. Try again later.");
          return;
        }
        reportRefresh(
          result.failed
            ? result.failed + " searches failed. Results may be incomplete."
            : "Projects refreshed."
        );
        router.refresh();
      } catch {
        reportRefresh("Refresh failed. Previous results are still shown.");
      }
    });
  }
  const [clock, setClock] = useState(checked);
  useEffect(() => {
    const interval = 15 * 60 * 1000;
    let next = Date.now() + interval;
    function check() {
      if (!document.hidden) setClock(Date.now());
      if (
        document.querySelector("dialog[open], [data-applying]") ||
        document.hidden ||
        Date.now() < next
      )
        return;
      if (
        document.activeElement?.matches(
          "input, textarea, select, [contenteditable=true]"
        )
      )
        return;
      next = Date.now() + interval;
      router.refresh();
    }
    const initial = window.setTimeout(check, 0);
    const timer = window.setInterval(check, 30000);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [router, checked]);
  const saved: Card[] = JSON.parse(
    useSyncExternalStore(subscribe, current, empty)
  );
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [term, setTerm] = useState("looking for a Shopify developer");
  const [verified, setVerified] = useState(false);
  const [order, orderBy] = useState("newest");
  const [search, setSearch] = useState("");
  const queue = useBidQueue(JSON.stringify([accountId, account, view, source, mode, verified, search, order]));
  const store = (cards: Card[]) => {
    localStorage.setItem(key, JSON.stringify(cards));
    window.dispatchEvent(new Event("storage"));
  };
  const today = new Date().toLocaleDateString("en-CA");
  const [found, setFound] = useState<Opportunity | null>(null);
  const [looking, lookup] = useTransition();
  const [lookupNote, explain] = useState("");
  const [diagnostic,setDiagnostic]=useState<Awaited<ReturnType<typeof diagnoseProject>>|null>(null);
  const currentRows = found && String(found.projectId) === search.trim()
    ? [found, ...rows.filter(r=>r.projectId!==found.projectId)] : rows;
  const cards = [
    ...saved.map((c) => ({
      ...c,
      bidCount: null,
      ...currentRows.find((r) => canonical(r.url) === canonical(c.url)),
    })),
    ...currentRows
      .filter((r) => !saved.some((s) => canonical(s.url) === canonical(r.url)))
      .map((r) => ({ ...r, stage: "New", note: "", due: "" })),
  ];
  const due = (c: Card) =>
    !!c.due && c.due <= today && !stages.slice(-3).includes(c.stage);
  const [recent, hide] = useState<{account?:number;id:number}[]>([]);
  const sentIds = recent.filter(relevant).map(d=>d.id);
  const completed = new Set([...allDrafts.filter(d=>relevant(d) && d.stage==="Skip").map(d=>d.id), ...sentIds, ...submitted.map((d) => d.id)]);
  const focused = !tracking && source === "Freelancer projects";
  const shown = cards.filter(
    (c) =>
      (tracking || (!["Won","Lost","Do not contact"].includes(c.stage) && (c.stage==="New" || currentRows.some(r=>canonical(r.url)===canonical(c.url))))) &&
      (!focused || !verified || c.buyer?.payment===true) &&
      (tracking || !c.projectId || !completed.has(c.projectId)) &&
      (tracking
        ? c.stage !== "New" &&
          (filter === "All" || (filter === "Due" ? due(c) : c.stage === filter))
        : source === "All" || source === c.source) &&
      [c.source, c.service, c.title, c.note, c.country, c.projectId]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
  );
  function update(c: Card, change: Partial<Card>) {
    const next = {
      ...c,
      stage: c.stage === "New" ? "Review" : c.stage,
      ...change,
    };
    store(
      saved.some((s) => s.url === c.url)
        ? saved.map((s) => (s.url === c.url ? next : s))
        : [next, ...saved]
    );
  }
  if (view === "add" || view === "sources") {
    const style =
      "border border-slate-300 rounded-lg bg-white px-3 py-2 min-w-0";
    return (
      <main className="view">
        <Link href={base + "?view=projects"} className="textLink">
          ← Projects
        </Link>
        {view === "sources" ? (
          <>
            <h1>Source activity</h1>
            <p className="sub">
              Company projects from the past 24 hours · Public feeds refresh every 15 minutes
              while this page is open and idle.
            </p>
            <div className="panel">
              {stats.map(([label, value]) => (
                <div key={label} className="line">
                  <b>{label}</b>
                  <small>{value}</small>
                </div>
              ))}
              <Link className="line" href="/dashboard/dev/outreach">
                Cold email · {sender} <ArrowRight size={18} />
              </Link>
            </div>
          </>
        ) : (
          <>
            <h1>Add a lead</h1>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
              <h2 className="font-semibold text-xl">Find a buyer request</h2>
              <p className="text-sm">
                Manual search · Check the original post and community rules.
                Save a public link and a short brief. Keep replies on the source
                platform.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <input
                  aria-label="Search phrase"
                  className={style + " grow"}
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                />
                {Object.entries({
                  LinkedIn:
                    "https://www.linkedin.com/search/results/content/?keywords=",
                  Reddit: "https://www.reddit.com/search/?sort=new&t=week&q=",
                  X: "https://x.com/search?f=live&q=",
                  Upwork: "https://www.upwork.com/nx/search/jobs/?q=",
                }).map(([name, base]) => (
                  <a
                    key={name}
                    target="_blank"
                    rel="noreferrer"
                    className="underline font-semibold"
                    href={base + encodeURIComponent(term)}
                  >
                    {name} ↗
                  </a>
                ))}
              </div>
              <form
                className="flex gap-2 flex-wrap"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const data = new FormData(form);
                  try {
                    const url = canonical(String(data.get("url")));
                    if (cards.some((c) => canonical(c.url) === url)) {
                      setError(
                        "Already in this pipeline. Check the existing record before contacting."
                      );
                      return;
                    }
                    update(
                      {
                        url,
                        title: String(data.get("title")),
                        stage: "Review",
                        source: new URL(url).hostname,
                        service: "Manual",
                        score: 0,
                        date: today,
                        question:
                          "What is the specific deliverable, budget and desired launch date?",
                        note: "",
                        due: "",
                      },
                      {}
                    );
                    form.reset();
                    setError("");
                    setFilter("All");
                    setSearch("");
                    router.push(base + "?view=saved");
                  } catch {
                    setError(
                      "Use a public HTTPS link and allow local storage."
                    );
                  }
                }}
              >
                <input
                  name="url"
                  required
                  type="url"
                  placeholder="Public post URL"
                  aria-label="Public post URL"
                  className={style + " flex-1"}
                />
                <input
                  required
                  name="title"
                  maxLength={280}
                  placeholder="Buyer’s request"
                  aria-label="Buyer’s request"
                  className={style + " flex-1"}
                />
                <button className="rounded-lg bg-stone-950 text-white px-4 py-2">
                  Save request
                </button>
              </form>
              {error && <p role="alert">{error}</p>}
              <p className="text-xs text-stone-600">
                Tracked locally in this browser. Changing a stage records
                progress only. Keep sensitive details out of notes.
              </p>
            </div>
          </>
        )}
      </main>
    );
  }
  if (focused)
    shown.sort(
      order === "fewest"
        ? byCompetition
        : (a, b) => (b.posted ?? 0) - (a.posted ?? 0)
    );
  const matches = (c: Card, kind: string) =>
    kind === "All projects" ||
    (kind === "Hourly"
      ? c.budget?.includes("/ hour")
      : c.budget && !c.budget.includes("/ hour"));
  const list = focused ? shown.filter((c) => matches(c, mode)) : shown;
  const eligible = list.filter(
    (c) =>
      c.projectId &&
      c.budget &&
      !pending.includes(c.projectId) &&
      ["New", "Qualified", "Review"].includes(c.stage) &&
      !submitted.some((d) => d.id === c.projectId)
  );

  return (
    <main className="view">
      <section className="hero daily">
        <Art />
        <div>
          <span className="eyebrow">Freelancer</span>
          <h1>{tracking ? "Saved projects" : "Find projects"}</h1>
          <div className="dailyActions">
            {tracking ? (
              <Link className="action" href={base}>
                Find projects
              </Link>
            ) : (
              <Batch key={accountId ?? "offline"} account={accountId}
                onSent={(id) => {
                  hide((old) => [...old, {account:accountId,id}]);
                  router.refresh();
                }}
                existing={existing}
                rows={eligible}
              />
            )}
            <Link className="myBids" href={base + "/review"}>
              My bids · {todayCount} submitted today · {draftCount} drafts{" "}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <div className="line">
        <div className="flex flex-wrap gap-2">
          {tracking ? (
            <Link className="outlineBtn" href={base}>
              ← Find projects
            </Link>
          ) : (
            focused && (
              <>
                {(["All projects", "Fixed price", "Hourly"] as const).map(
                  (kind) => (
                    <button
                      key={kind}
                      className={mode === kind ? "action" : "outlineBtn"}
                      aria-pressed={mode === kind}
                      onClick={() => setMode(kind)}
                    >
                      {kind} · {shown.filter((c) => matches(c, kind)).length}
                    </button>
                  )
                )}
              </>
            )
          )}
          {!tracking && (
            <Link className="outlineBtn" href={base + "?view=saved"}>
              <Bookmark size={15} /> Saved · {saved.length}
            </Link>
          )}
        </div>
        <Link className="textLink" href={base+"/insights"}>Bid dashboard →</Link>
        <Link className="textLink" href={base + "/connections"}>
          {account ? "Connected · @" + account : "Check connection"}{" "}
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="filters">
        {focused && <button className="outlineBtn" aria-pressed={verified} onClick={()=>setVerified(!verified)}>{verified?"✓ ":""}Payment verified only</button>}
        <input
          aria-label="Search projects"
          placeholder="Search title, country or project ID…"
          value={search}
          onChange={(e) => {setSearch(e.target.value);explain("");setFound(null);setDiagnostic(null)}}
          disabled={looking}
        />
        {focused && /^[1-9]\d{0,11}$/.test(search.trim()) && <button className="outlineBtn" disabled={looking}
          onClick={()=>lookup(async()=>{
            const id=Number(search.trim());
            if(completed.has(id)){explain("Already submitted or skipped. Check your bid history.");return}
            try{
              const result=await lookupProject(id);
              setFound(result);
              if(result){setMode("All projects");setVerified(false);setSearch(String(id))}
              explain(result?"Loaded from Freelancer.":"No eligible active public project found for that ID.");
            }catch{explain("Freelancer lookup unavailable. Try again later.")}
          })}>{looking?"Checking…":"Look up ID"}</button>}
        {focused && /^[1-9]\d{0,11}$/.test(search.trim()) && <button className="outlineBtn" disabled={looking} onClick={()=>lookup(async()=>{
          setDiagnostic(null);explain("");
          try{setDiagnostic(await diagnoseProject(Number(search.trim())));}catch{explain("Diagnostic unavailable. Try again later.");}
        })}>Trace ID</button>}
        {lookupNote && <span role="status">{lookupNote}</span>}
        {focused && (
          <select
            aria-label="Sort projects"
            value={order}
            onChange={(e) => orderBy(e.target.value)}
          >
            <option value="fewest">Fewest bids first</option>
            <option value="newest">Newest first</option>
          </select>
        )}
        {tracking ? (
          <select
            aria-label="Stage filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["All", "Due", ...stages].map((s) => (
              <option key={s} value={s}>
                {s === "All" ? "All stages" : s}
              </option>
            ))}
          </select>
        ) : (
          <select
            aria-label="Source"
            value={source}
            onChange={(e) => choose(e.target.value)}
          >
            {[
              "All",
              ...new Set([
                ...stats.map(([s]) => s),
                ...cards.map((c) => c.source),
              ]),
            ].map((s) => (
              <option key={s} value={s}>
                {s === "All" ? "All sources" : s}
              </option>
            ))}
          </select>
        )}
        {focused && (
          <button
            className="outlineBtn"
            type="button"
            disabled={refreshing}
            onClick={refreshNow}
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing…" : "Refresh projects"}
          </button>
        )}
      </div>
      {focused && diagnostic && <section className="panel p-4" aria-label="Project lookup diagnostics">
        <h3 className="font-semibold">Project ID trace · {pacificTime(diagnostic.checked)}</h3>
        <p role="status">{diagnostic.eligibility}</p>
        <ul className="space-y-1">{diagnostic.queries.map(q=><li key={q.query}>{q.query}: {q.status!=="success"?q.status:q.matches.length?q.matches.map(m=>"rank "+m.rank+" · "+(m.reason??"passed listing filter")).join(", "):"not returned on this page"}{q.capped?" · cap reached":""} ({q.returned}/{q.pageLimit})</li>)}</ul>
        <p>Current snapshot only, not historical evidence. The direct lookup tests current eligibility separately.</p>
      </section>}
      {focused ? (
        <section className="projectOverview" aria-label="Project results">
          <div className="projectSummary">
            <strong>{list.length} {list.length === 1 ? "project" : "projects"}</strong>
            <small role="status">
              {checked > 0 && (
                <span>Checked <time dateTime={new Date(checked).toISOString()}>
                  {pacificTime(checked)}
                </time></span>
              )}
              <span>Auto-refresh every 15 min</span>
              {notice && <span>{notice}</span>}
            </small>
            <details className="competitionHelp">
              <summary>How projects are selected <ChevronDown size={15} aria-hidden /></summary>
              <p>{feedInfo} Select a title to see project details. Refresh pauses while the tab is hidden, a dialog is open or you’re editing.</p>
              {freelancerDiagnostics.length>0 && <div className="overflow-auto"><table><thead><tr><th>Query</th><th>Returned</th><th>Passed listing filter</th><th>Excluded</th><th>Outcome</th></tr></thead><tbody>
                {freelancerDiagnostics.map(q=><tr key={q.query}><td>{q.query}</td><td>{q.returned}/{q.pageLimit}</td><td>{q.passed}</td><td>{q.excluded}</td><td>{q.status==="success"?(q.capped?"Page cap reached":"Success"):q.status}</td></tr>)}
              </tbody></table><p>Per-query results before cross-query deduplication and board qualification. A capped page is not a complete source search.</p></div>}
              <p>With 9 existing bids, yours would be 1 of 10. The 10% figure assumes a random choice. It ignores fit, reviews, timing and future bids. Counts come from the latest feed. Unknown counts appear last when sorted by competition.</p>
            </details>
          </div>
          {accountId && queue.toolbar(eligible.map(c => c.projectId!), batchApproved)}
        </section>
      ) : (
        <small>
          {tracking
            ? saved.filter(due).length + " follow-ups due"
            : list.length + " results · Select a title for details"}
        </small>
      )}
      <section className="panel">
        {!list.length && (
          <p className="p-6">
            {tracking
              ? "No saved leads match this view."
              : "No matching projects right now."}{" "}
            <Link
              className="textLink"
              href={base + "?view=" + (tracking ? "projects" : "sources")}
            >
              {tracking ? "Browse projects" : "Check sources"}
            </Link>
          </p>
        )}
        {list.map((c) => {
          const title = c.heading || c.title;
          const Icon = /app|mobile/i.test(title)
            ? Smartphone
            : /crm|automat/i.test(title)
            ? Workflow
            : /wordpress|website/i.test(title)
            ? Globe
            : Code2;
          const saved = allDrafts.find(d => d.id === c.projectId && d.account === accountId)
            ?? allDrafts.find(d => d.id === c.projectId && !d.account);
          const receipt = submitted.find((d) => d.id === c.projectId);

          const posted = projectTime(c.posted, clock);
          const selection = focused && accountId && c.projectId ? queue.row(c.projectId) : undefined;
          return (
            <article key={c.url} className={selection ? "project withSelection" : "project"}>
              {selection && (
                <div className="selectionSlot">
                  {selection.eligible && (
                    <label className="selectProject" title="Select project">
                      <input type="checkbox" checked={selection.checked} disabled={selection.locked}
                        aria-label={"Select " + title} onChange={selection.toggle} />
                    </label>
                  )}
                </div>
              )}
              <details>
                <summary>
                  <span className="tile">
                    <Icon size={19} />
                  </span>
                  <div>
                    <b>{title}</b>
                    {c.projectId && (
                      <small>
                        {posted ? <time dateTime={posted.iso}>{posted.label}</time> : "Posting time unavailable"}
                      </small>
                    )}
                    <small>
                      {c.budget ? "Budget " + c.budget : c.source} ·{" "}
                      {c.budget ? "Freelancer" : c.service}
                      {c.projectId && (
                        <span
                          className="inline-flex items-center gap-1 ml-2"
                          title="Client country on Freelancer"
                        >
                          <Globe size={13} aria-hidden="true" />
                          {c.country || "Country unavailable"}
                        </span>
                      )}
                      {c.buyer?.payment===true && <span className="text-teal-800"> · Payment verified</span>}
                      {c.stage !== "New" ? " · " + c.stage : ""}
                      {due(c) ? " · Due" : ""}
                    </small>
                    {c.projectId && (
                      <Competition count={c.bidCount} submitted={!!receipt} />
                    )}
                  </div>
                  <ChevronDown size={16} />
                </summary>
                <div className="detail">
                  {c.projectId && c.budget && (
                    <BidStats id={c.projectId} budget={c.budget} />
                  )}
                  {c.projectId && <PortfolioMatch buyer={c.buyer} brief={title+" "+(c.brief||c.question)} />}
                  <section className="briefBox">
                    <h3>Project brief</h3>
                    <p>{c.brief || c.question}</p>
                  </section>
                  {receipt && (
                    <section className="briefBox">
                      <h3>
                        Submitted proposal · {receipt.amount}{" "}
                        {c.budget?.split(" ")[1]} · {receipt.period}{" "}
                        {receipt.period === 1 ? "day" : "days"}
                      </h3>
                      <p>{receipt.description}</p>
                    </section>
                  )}
                  {c.brief && !c.projectId && <p>{c.question}</p>}
                  {!receipt && (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="textLink"
                    >
                      Original listing ↗
                    </a>
                  )}
                  <div className="filters">
                    <label>
                      Stage
                      <select
                        value={c.stage}
                        onChange={(e) => update(c, { stage: e.target.value })}
                      >
                        {c.stage === "New" && <option disabled>New</option>}
                        {stages.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Next review
                      <input
                        type="date"
                        value={c.due}
                        onChange={(e) => update(c, { due: e.target.value })}
                      />
                    </label>
                  </div>
                  <label>
                    Private notes
                    <textarea
                      placeholder="Budget, requirements, next step"
                      maxLength={500}
                      value={c.note}
                      onChange={(e) => update(c, { note: e.target.value })}
                    />
                  </label>
                </div>
              </details>
              <div className="tools">
                {c.stage === "New" && (
                  <button
                    type="button"
                    aria-label={"Save " + title}
                    title="Save lead"
                    className="save"
                    onClick={() => update(c, {})}
                  >
                    <Bookmark size={18} />
                  </button>
                )}
                {c.source === "WordPress Jobs" && (
                  <Link
                    className="action"
                    href={base + "/wordpress?job=" + encodeURIComponent(c.url)}
                  >
                    Apply in Amex
                  </Link>
                )}
                {c.projectId && <ProjectLink id={c.projectId} url={c.url} />}
                {receipt ? (
                  <span className="tag">Submitted</span>
                ) : c.projectId && pending.includes(c.projectId) ? (
                  accountId ? <CheckBid key={accountId} account={accountId} id={c.projectId} /> : <Link href={base + "/review?tab=unconfirmed"}>Check My bids</Link>
                ) : c.projectId &&
                  c.budget &&
                  ["New", "Review", "Qualified"].includes(c.stage) ? (
                  <Bid
                    key={JSON.stringify([accountId,c.projectId,c.budget,saved?.stage,saved?.reviewed?.version])}
                    selection={selection}
                    direct={saved ? "saved" : "new"}
                    draft={saved?.reviewed?.budget === c.budget ? saved?.reviewed : undefined}
                    account={accountId}
                    id={c.projectId}
                    title={title + " · " + c.budget}
                    budget={c.budget}
                    brief={title + "\n" + c.brief}
                    name={account}
                    onSuccess={() => {
                      hide((old) => [...old, {account:accountId,id:c.projectId!}]);
                      router.refresh();
                    }}
                  />
                ) : null}
              </div>
            </article>
          );
        })}
      </section>
      <div className="line">
        <Link className="textLink" href={base + "?view=sources"}>
          Source activity
        </Link>
        <Link className="textLink" href={base + "?view=add"}>
          + Add lead
        </Link>
      </div>
    </main>
  );
}
