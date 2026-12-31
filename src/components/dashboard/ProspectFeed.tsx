"use client";
import { projectPriority, services, requestWords, serviceQuery, defaultTerms, workplaces, jobTypes } from "@/lib/prospects/linkedInService.mjs";
import { inArea } from "@/lib/prospects/craigslist";
import FreelancerProjects from "./FreelancerProjects";
import BuyerEmail from "./BuyerEmail";
import {invitation,voiceFor} from "@/lib/prospects/buyerMail";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { ExternalLink, Copy, Check, Send, SkipForward, RefreshCw, MessageSquareReply, Clock, Volume2, VolumeX, Sparkles, UserRound, Undo2, Ban } from "lucide-react";
import { analyzeRequest, REQUESTS } from "@/lib/prospects/intent";
import { audiences, audienceFor } from "@/lib/prospects/shortlist";
import { buyerReply, type PortfolioEntry } from "@/lib/prospects/proposal";
import { dmStarter } from "@/lib/salesDrafts";
import { PLATFORM_LABEL, PLATFORM_COLOR, PLATFORMS, type Platform, type Prospect } from "@/lib/prospects/types";
import {
  getFeedbackSummary, reviewProspectHistory, saveProspectFeedback, checkLinkedInReactions, findLinkedInLeads, refreshPublicJobs, importCraigslist, saveBuyerName, testOwnerMailbox, importShortlist, listProspects, markSent, markFollowedUp, markReplied, setProspectStatus, saveDraft, redraft,
  type FeedQuery, type FeedStats, type FeedView,
} from "@/app/dashboard/prospecting/actions";

import { linkedInProfile, LINKEDIN_REACTIONS } from "@/lib/prospects/linkedinReactions.mjs";
import { LINKEDIN_CONTRACTS } from "@/lib/prospects/linkedinContracts.mjs";

const POLL_MS = 15000;

const VIEWS: { id: FeedView; label: string }[] = [
  { id: "new", label: "New posts" },
  { id: "history", label: "All requests" },
  { id: "shortlist", label: "Team shortlist" },
  { id: "followup", label: "Follow up due" },
  { id: "sent", label: "Sent" },
  { id: "replied", label: "Replied" },
  { id: "skipped", label: "Skipped / closed" },
];
const AGES = [{ h: 1, label: "1h" }, { h: 2, label: "2h" }, { h: 6, label: "6h" }, { h: 24, label: "24h" }];

const inputCls = "bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#B8860B]/50";

function ago(iso: string | null) {
  if (!iso) return "";
  const m = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  return h < 48 ? `${h}h ago` : `${Math.round(h / 24)}d ago`;
}

function readPref(key: string, fallback: string) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}
function writePref(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function beep() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.25);
  } catch {}
}

function ScorePill({ score }: { score: number | null }) {
  if (score === null) return <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">unscored</span>;
  const color = score >= 7 ? "#16a34a" : score >= 4 ? "#CC9A1A" : "#94a3b8";
  return (
    <span className="text-xs font-semibold px-2 py-0.5 rounded-full border" style={{ color, borderColor: `${color}55`, background: `${color}12` }}>
      {score}/10
    </span>
  );
}

const wording = [
  ["Hiring or seeking",/\b(hiring|hire|seeking|looking for|in search of|wanted|need (a|an|help|someone)|recruiting)\b/i],
  ["Recommendations",/\b(recommend\w*|referrals?|suggestions?|anyone know)\b/i],
  ["Freelance or contract",/\b(freelanc\w*|contracts?|contractor[s]?|project[- ]based|one[- ]off|fixed[- ]price)\b/i],
  ["Remote mentioned",/\b(remote|work from home|distributed team|anywhere)\b/i],
] as const;

function PlatformSearch({name, cloud}:{name:"LinkedIn"|"Reddit"; cloud?: {
  terms:typeof defaultTerms; change:(terms:typeof defaultTerms)=>void; controls:React.ReactNode;
}}){
  const [local,setLocal]=useState(defaultTerms);
  const terms=cloud?.terms ?? local;
  const change=cloud?.change ?? setLocal;
  const {skill,intent}=terms;
  const [period,setPeriod]=useState("past-24h");
  const [externalService,setExternalService]=useState(services[0].label);
  const phrase=skill.replace(/"/g,"").trim();
  const keywords=name==="LinkedIn" ? serviceQuery(terms.preset==="all" ? {...terms,preset:externalService} : terms) : (intent?'"'+intent+'"':'("looking for" OR hiring OR seeking OR recommend)')+' "'+phrase+'"';
  const href=name==="Reddit"
    ?"https://www.reddit.com/search/?"+new URLSearchParams({q:keywords,sort:"new",t:"day",type:"posts"})
    :"https://www.linkedin.com/search/results/content/?"+new URLSearchParams({keywords,datePosted:JSON.stringify(period),sortBy:'"date_posted"'});
  return <aside className="mb-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-slate-800">
    {cloud && <>
      <strong>Find client projects · {terms.preset==="all" ? "All ten services" : terms.preset || skill}</strong>
      <p className="my-2">One search checks up to {terms.extended ? 20 : 10} posts from the last 24 hours for up to $0.05. Includes individual and company buyers. No messages are sent.</p>
      {cloud.controls}
    </>}
    <details open={!cloud} className="mt-3">
    <summary className="cursor-pointer font-semibold">{cloud ? "Optional filters and external LinkedIn search" : "Search by service"}</summary>
    <strong>{name} · Search by service</strong>
    <p className="mt-1">{cloud ? "Search in Amex for posts from the past 24 hours. Each cloud search costs up to $0.05." : "Results open on "+name+", newest first."}</p>
    {cloud && <p className="mt-1">Includes posts from people and companies. {terms.preset==="all" && "Searches for client requests across ten services."}</p>}
    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cloud && <label>Service
        <select className={inputCls+" mt-1 block w-full"} value={terms.preset} onChange={e=>change({...terms,preset:e.target.value})}>
          <option value="all">All Amex services</option>
          {services.map(item=><option key={item.label}>{item.label}</option>)}
          <option value="">Custom keywords</option>
        </select>
      </label>}
      {cloud && <label>Search size
        <select className={inputCls+" mt-1 block w-full"} value={terms.extended?"20":"10"} onChange={e=>change({...terms,extended:e.target.value==="20"})}>
          <option value="10">Up to 10 posts</option>
          <option value="20">Up to 20 posts</option>
        </select>
      </label>}
      {!terms.preset && <label>Service keywords
        <input aria-label={name+" skill"} placeholder="Skill or service" className={inputCls+" mt-1 block w-full"} maxLength={90} value={skill} onChange={e=>change({...terms,skill:e.target.value})}/>
      </label>}
      {([
        ["intent","Request wording","Any request",requestWords],
        ["workplace","Work arrangement","Any arrangement",workplaces],
        ["jobType","Job type","Any job type",jobTypes],
      ] as const).map(([field,label,any,options]) =>
        (name==="LinkedIn" || field==="intent") && <label key={field}>{label}
          <select className={inputCls+" mt-1 block w-full"} value={terms[field]} onChange={e=>change({...terms,[field]:e.target.value})}>
            <option value="">{any}</option>
            {options.map(option=><option key={option}>{option}</option>)}
          </select>
        </label>)}
      {name==="LinkedIn" && <>
        <label>Location mentioned
          <input className={inputCls+" mt-1 block w-full"} placeholder="City, region or country" maxLength={60} value={terms.location} onChange={e=>change({...terms,location:e.target.value})}/>
        </label>
        <button type="button" className="self-end justify-self-start py-2 underline" onClick={()=>{change({...defaultTerms,skill,preset:terms.preset});setPeriod("past-24h");}}>Reset filters</button>
      </>}
    </div>
    {name==="LinkedIn" && <p className="mt-2 text-sm" role="status">{keywords ? "Filters match words in posts. Clear optional filters for more results." : "Enter a valid service and check the location."}</p>}
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <div className={cloud ? "flex w-full flex-wrap items-center gap-2 border-t border-blue-200 pt-3" : "contents"}>
      {cloud && <span>Open on LinkedIn only</span>}
      {cloud && terms.preset==="all" && <select aria-label="Service to open on LinkedIn" className={inputCls} value={externalService} onChange={e=>setExternalService(e.target.value)}>
        {services.map(item=><option key={item.label}>{item.label}</option>)}
      </select>}
      {name==="LinkedIn" && <select aria-label="LinkedIn post date" className={inputCls} value={period} onChange={e=>setPeriod(e.target.value)}>
        <option value="past-24h">Past 24 hours</option>
        <option value="past-week">Past week</option>
        <option value="past-month">Past month</option>
      </select>}
      {keywords && (phrase || terms.preset) && <a className="rounded-lg bg-[#0A66C2] px-3 py-2 font-semibold text-white" target="_blank" rel="noopener noreferrer" href={href}>{cloud ? "View on LinkedIn" : "Search " + name + " posts"} ↗</a>}
      {name==="LinkedIn" && <a className="underline" href="/dashboard/sales/add">Save a request</a>}
      </div>
    </div>
    </details>
  </aside>;
}

function ProspectCard({ p, view, fresh, onDone, isDev, published, allowEmail = true, currentRunId, tracking }: { tracking?:boolean; currentRunId?:string; allowEmail?: boolean; published: PortfolioEntry[]; p: Prospect; view: FeedView; fresh: boolean; onDone: (msg?: string) => void; isDev: boolean }) {
  const jobApplication = p.community === LINKEDIN_CONTRACTS || p.community === LINKEDIN_REACTIONS;
  const text = [p.title,p.body].join("\n");
  const mode=voiceFor(text,p.ai?.audience??audienceFor(text));
  const brief=mode==="individual"?text.replace(/\bno agencies\b/gi,""):text;
  const match = analyzeRequest(brief,p.platform==="jobboard");
  const starter = jobApplication || match.blocked || p.ai?.is_buyer===false ? "" : match.draft || dmStarter(text);
  const [historyMatches,setHistoryMatches]=useState<Awaited<ReturnType<typeof reviewProspectHistory>>|null>(null);
  const [feedback,setFeedback]=useState<NonNullable<Prospect["manual_feedback"]>["outcome"]>(p.manual_feedback?.outcome??"uncertain");
  const [feedbackReason,setFeedbackReason]=useState(p.manual_feedback?.reason??"");
  const [historyNotice,setHistoryNotice]=useState("");
  const recipient=!jobApplication&&allowEmail&&p.community!=="Freelancer Contests"&&p.platform!=="craigslist"&&p.status==="new"&&!p.sent_at&&!match.blocked&&p.ai?.is_buyer!==false?invitation(text):undefined;
  const suggested = !jobApplication && view === "new" && !match.blocked && p.ai?.is_buyer !== false
    ? buyerReply(brief,published,mode==="individual") : undefined;
  const [emailMode,setEmailMode]=useState(p.platform==="craigslist" || !!recipient);
  const suggestion=emailMode?suggested?.email:suggested?.body;
  const [bodyCopied,setBodyCopied]=useState(false);
  const [subject, setSubject] = useState(suggested?.subject ?? "");
  const [subjectCopied, setSubjectCopied] = useState(false);
  const generated = p.community === "Team shortlist" || p.origin==="auto" && !p.sent_at && (p.draft?.length??0)<180 || !p.draft || p.draft === starter || /could you share the affected app version|which process takes the most manual work today/i.test(p.draft);
  const [draft, setDraft] = useState(view === "followup" ? "Is this project still open? I can share a short outline of the first step if that would help." : ((generated || (mode==="individual" && /amex technology/i.test(p.draft??""))) && suggestion ? suggestion : p.draft?.replace(/I[’\x27]m with Amex Technology/gi,"I’m Abhi Patel from Amex Technology") || starter));
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();
  const [err, setErr] = useState<string | null>(null);

  const run = (fn: () => Promise<{ error?: string } | void>, okMsg?: string) =>
    start(async () => {
      setErr(null);
      const r = await fn();
      if (r && "error" in r && r.error) setErr(r.error);
      else onDone(okMsg);
    });

  const copyAndOpen = async () => {
    try {
      setErr(null);
      await navigator.clipboard.writeText(draft.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErr("Copy failed. Select the message and copy it manually before opening the post.");
      return;
    }
    window.open(p.url, "_blank", "noopener,noreferrer");
    if (view === "new" && draft !== (p.draft ?? "") && !(p.draft && suggested?.body === draft)) {
      try {
        const result = await saveDraft(p.id, draft);
        if (result.error) setErr(result.error);
      } catch { setErr("Copied, but saving the draft failed. Keep a copy."); }
    }
  };

  const body = p.body?.trim()===p.title?.trim()?"":p.body?.trim()??"";
  const parts=p.community?.split(" · ")??[];
  const source=p.platform==="jobboard"?parts.shift()||"Job board":PLATFORM_LABEL[p.platform];
  const detail=parts.filter(part=>part!==p.author).join(" · ");
  const long = body.length > 420;
  const color = PLATFORM_COLOR[p.platform];

  return (
    <article className={`bg-white border rounded-xl p-4 sm:p-5 transition-colors ${fresh ? "border-[#B8860B] ring-2 ring-[#B8860B]/15" : "border-slate-200"}`}>
      <header>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border bg-white px-3 py-1.5 font-bold text-slate-900 hover:underline" style={{borderColor:color}}>
            <span className="size-2.5 rounded-full" style={{background:color}}/>{source}<ExternalLink className="size-3.5"/>
          </a>
          {detail && <span className="font-medium text-slate-700">{detail}</span>}
          {fresh && <span className="font-bold text-[#7A5807]">NEW</span>}
          <span className="ml-auto text-xs text-slate-600" title={p.posted_at ?? p.created_at}>{p.posted_at ? "Posted "+ago(p.posted_at) : "Post date unknown · Saved "+ago(p.created_at)}</span>
        </div>
        {p.platform==="linkedin"&&p.origin==="auto"&&<div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-600">
          <span>{p.discovery_run_id?(p.discovery_run_id===currentRunId?"Current search":"Earlier search")+" · Run "+p.discovery_run_id:"Previously saved · run not recorded"}</span>
          {p.discovered_at&&<span>Discovered {new Date(p.discovered_at).toLocaleString()}</span>}
          {p.qualified_at&&<span>Screened {new Date(p.qualified_at).toLocaleString()}</span>}
          {p.visible_at&&<span>Released to feed {new Date(p.visible_at).toLocaleString()}</span>}
        </div>}
        {p.title && <h2 className="mt-3 break-words text-lg font-semibold leading-snug text-slate-950">{p.title}</h2>}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-600">
        <strong className="text-slate-800">{match.service}</strong>
        <span className="rounded-full bg-indigo-50 px-2 py-1 text-indigo-800" title="Check eligibility in the original post">{p.ai?.audience ?? audienceFor(text)}</span>

        {p.author && (
          <span className="flex items-center gap-1">
            <UserRound className="w-3.5 h-3.5" />
            {p.author_url ? <a href={p.author_url} target="_blank" rel="noopener noreferrer" className="hover:underline">{p.author}</a> : p.author}
          </span>
        )}
        <span className="rounded bg-slate-100 px-2 py-1">{p.status}{p.sent_at?" · sent "+ago(p.sent_at):""}</span>
        <button disabled={pending || p.buyer_email?.state==="sending"} className="underline" onClick={()=>{
          const name=window.prompt("Contact name for this post",p.author??"")?.trim();
          if(name && name!==p.author)run(()=>saveBuyerName(p.id,p.updated_at,name),"Contact name saved");
        }}>{p.author?"Edit name":"Add name"}</button>
        {p.origin === "manual" && <span className="px-2 py-0.5 rounded-full bg-slate-100">{p.community==="Team shortlist"?"Shortlist import":"Saved link"}</span>}
        <span className="ml-auto"><ScorePill score={p.score} /></span>
        </div>
      </header>

      {(p.ai?.need || p.ai?.budget) && (
        <p className="mt-3 text-sm text-slate-900">
          <Sparkles className="inline w-4 h-4 text-[#B8860B] mr-1 -mt-0.5" />
          <strong>{p.ai.need ?? "Need unclear"}</strong>
          {p.ai.budget && <span className="ml-2 text-green-700">Budget: {p.ai.budget}</span>}
          {p.ai.urgency === "high" && <span className="ml-2 text-red-600">Urgent</span>}
        </p>
      )}
      {p.ai?.reason && <p className="mt-1 text-xs text-slate-500">{p.ai.reason}</p>}

      {(body || !p.title) && <div className={`mt-3 text-sm text-slate-700 whitespace-pre-wrap break-words ${!expanded && long ? "line-clamp-6" : ""}`}>{body || "(no text)"}</div>}
      {long && (
        <button onClick={() => setExpanded(!expanded)} className="mt-1 text-xs text-[#7A5807] hover:underline">
          {expanded ? "Show less" : "Show full post"}
        </button>
      )}

      {(view === "new" || view === "followup") && (
        <div className="mt-4">
          {suggested && <div className="mb-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
            <div className="flex flex-wrap items-center gap-3">
              {suggested.url ? <a href={suggested.url} target="_blank" rel="noopener noreferrer" className="font-medium text-[#72500b] underline">View work · {suggested.name}</a> : <span>{mode==="individual"?"Personal reply · Abhi Patel":"Review fit · No verified case study matched"}</span>}
              {draft !== suggestion && <button type="button" onClick={() => setDraft(suggestion!)} className="underline">Use suggested {emailMode?"email":"reply"}</button>}
              {p.draft && draft !== p.draft && <button type="button" onClick={() => setDraft(p.draft!)} className="underline">Restore saved draft</button>}
            </div>
            <div className="mt-2 flex gap-3 items-center flex-wrap">
              <button type="button" className="underline" onClick={()=>{
                if(draft!==suggestion && !window.confirm("Replace your current text with the suggested version?"))return;
                setDraft(emailMode?suggested.body:suggested.email);
                setEmailMode(!emailMode);
              }}>{emailMode?"Switch to short reply":"Write full email"}</button>
              {emailMode && <button type="button" className="font-medium" disabled={!draft.trim()} onClick={async()=>{
                try {await navigator.clipboard.writeText(draft.trim());setBodyCopied(true);setTimeout(()=>setBodyCopied(false),2000);}
                catch {setErr("Select the email body and copy it manually.");}
              }}>{bodyCopied?"Copied":"Copy email body"}</button>}
            </div>
            {suggested.links && !suggested.hasSample && !/https?:\/\//i.test(draft) && <p className="mt-2 text-amber-800">No matching published sample. Add a relevant work link in the draft if available.</p>}
            {(emailMode || p.platform === "linkedin") && <div className="mt-2">
              <label htmlFor={`s-${p.id}`} className="text-xs text-slate-600">{emailMode?"Email subject":"Optional subject for InMail or email"}</label>
              <div className="flex flex-wrap gap-2 mt-1">
                <input id={`s-${p.id}`} maxLength={120} value={subject} onChange={e => { setSubject(e.target.value); setSubjectCopied(false); }} className={inputCls+" min-w-0 flex-1"} />
                <button type="button" disabled={!subject.trim()} onClick={async () => {
                  try { await navigator.clipboard.writeText(subject.trim()); setSubjectCopied(true); setTimeout(() => setSubjectCopied(false), 2000); }
                  catch { setErr("Select the subject and copy it manually."); }
                }} className="font-medium">{subjectCopied ? "Copied" : "Copy subject"}</button>
              </div>
            </div>}
          </div>}
          <label className="text-xs font-medium text-slate-600" htmlFor={`d-${p.id}`}>
            {view === "followup" ? "Follow-up draft (paste into the original thread)" : suggested && emailMode ? "Email body (edit before sending)" : jobApplication ? "Application draft" : "Reply (edit before sending)"}
          </label>
          {view === "followup" && p.draft && <p className="my-2 text-xs text-slate-500">Original message · {p.draft}</p>}
          {view === "new" && starter && draft === starter && <p className="mt-2 text-xs text-amber-800">Suggested reply · check the original post and personalize this before responding.</p>}
          <textarea maxLength={2000} id={`d-${p.id}`} value={draft} onChange={(e) => {setDraft(e.target.value);setBodyCopied(false);}} rows={suggested ? emailMode ? 14 : 8 : 4} className={`${inputCls} w-full mt-1`} placeholder={p.status === "new" && !p.draft ? "No draft yet. Write one or click Redraft." : ""} />
        </div>
      )}
      {view !== "new" && view !== "followup" && p.draft && <p className="mt-3 text-xs text-slate-500 whitespace-pre-wrap border-l-2 border-slate-200 pl-3">{p.draft}</p>}
      {p.notes && <p className="mt-2 text-xs text-slate-500 whitespace-pre-wrap">{p.notes}</p>}
      {view === "sent" && (
        <p className="mt-2 text-xs text-slate-500">Sent {ago(p.sent_at)}{p.sent_by ? ` by ${p.sent_by}` : ""} · follow up on {p.follow_up_at}{p.followed_up_at ? " (already followed up once)" : ""}</p>
      )}
      {view === "replied" && p.lead_id && <p className="mt-2 text-xs text-green-700">Moved to the leads pipeline{isDev ? "" : " for Abhi"}.</p>}

      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-medium">Previous contact and duplicate review</summary>
        <button type="button" className="underline" onClick={async()=>{setHistoryNotice("Checking saved history…");try{setHistoryMatches(await reviewProspectHistory(p.id));setHistoryNotice("");}catch{setHistoryNotice("History check unavailable. Review before contacting.");}}}>Check matching saved requests</button>
        <p role="status">{historyNotice}</p>
        {historyMatches&&<div>{historyMatches.length?historyMatches.map(m=><p key={m.id}><a className="underline" href={m.url} target="_blank" rel="noreferrer">{m.title||m.platform}</a> · {m.kind==="confirmed"?"Same request identity":"Possible match — verify manually"} · {m.contacted?"Previously contacted or pending contact":m.status}</p>):<p>No matching records in the bounded saved-history check.</p>}</div>}
      </details>
      {tracking&&<details className="mt-3 text-sm"><summary>Manual lead quality feedback {p.manual_feedback?"· "+p.manual_feedback.outcome.replaceAll("_"," "):""}</summary>
        <p>Review the original; feedback is recorded, not used to send messages or change screening automatically.</p>
        <select className={inputCls} aria-label="Lead quality outcome" value={feedback} onChange={e=>setFeedback(e.target.value as typeof feedback)}>{["qualified","not_relevant","duplicate","closed","uncertain"].map(v=><option key={v} value={v}>{v.replaceAll("_"," ")}</option>)}</select>
        <input className={inputCls} aria-label="Feedback reason" placeholder="Reason or evidence" maxLength={500} value={feedbackReason} onChange={e=>setFeedbackReason(e.target.value)}/>
        <button className="underline" disabled={pending} onClick={()=>run(()=>saveProspectFeedback(p.id,p.updated_at,feedback,feedbackReason),"Feedback saved")}>Save feedback</button>
      </details>}
      {p.buyer_email && <p className="mt-2 text-sm">{p.buyer_email.state==="sending"?"Sending or awaiting verification. Check the shared mailbox before any further contact.":"Emailed"} · {p.buyer_email.to} · {p.buyer_email.subject}</p>}
      <footer className="mt-4 flex flex-wrap gap-2">
        {view==="new" && recipient && !p.buyer_email && <BuyerEmail isDev={isDev} id={p.id} version={p.updated_at} recipient={recipient} mode={mode} subject={subject.trim()||p.title?.replace(/[\r\n]+/g," ").slice(0,115)||"Your project request"} draft={draft} done={onDone}/>}
        {((view === "new" && !p.buyer_email) || view === "followup") && (
          <button disabled={pending || !draft.trim()} onClick={copyAndOpen} className="flex items-center gap-1.5 text-sm font-semibold text-white px-3.5 py-2 rounded-lg" style={{ background: "linear-gradient(135deg, #B8860B, #9C7208)" }}>
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? "Copied, now paste & send" : "Copy + open post"}
          </button>
        )}
        { (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-slate-700 border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-50">
            <ExternalLink className="w-4 h-4" /> {p.platform==="craigslist"?"Open on Craigslist":p.platform==="linkedin"?"Open LinkedIn post":p.community==="Freelancer Contests"?"View contest on Freelancer":p.platform==="jobboard"?"Open job on "+(p.community?.split(" · ")[0] || "original site"):"Open post"}
          </a>
        )}
        {view === "new" && !p.buyer_email && (
          <>
            <button disabled={pending || !draft.trim()} onClick={() => run(() => markSent(p.id, draft), "Marked as sent")} className="flex items-center gap-1.5 text-sm text-slate-700 border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-50 disabled:opacity-50">
              <Send className="w-4 h-4" /> I sent this
            </button>
            <button disabled={pending} onClick={() => run(() => setProspectStatus(p.id, "skipped"))} className="flex items-center gap-1.5 text-sm text-slate-500 px-3 py-2 rounded-lg hover:bg-slate-50 disabled:opacity-50">
              <SkipForward className="w-4 h-4" /> Skip
            </button>
            <button
              disabled={pending}
              onClick={() => start(async () => { setErr(null); if(suggested){setDraft(suggestion!);setSubject(suggested.subject);return;} const r = await redraft(p.id); if (r.error) setErr(r.error); else setDraft(r.draft ?? ""); })}
              className="flex items-center gap-1.5 text-sm text-slate-500 px-3 py-2 rounded-lg hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${pending ? "animate-spin" : ""}`} /> Redraft
            </button>
          </>
        )}
        {(view === "sent" || view === "followup") && (
          <>
            <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="What did they say? (optional)" className={`${inputCls} flex-1 min-w-[180px]`} />
            <button disabled={pending} onClick={() => run(() => markReplied(p.id, note), "Moved to leads")} className="flex items-center gap-1.5 text-sm font-semibold text-green-700 border border-green-200 bg-green-50 px-3 py-2 rounded-lg disabled:opacity-50">
              <MessageSquareReply className="w-4 h-4" /> They replied
            </button>
            {view === "followup" && !p.followed_up_at && (
              <button disabled={pending} onClick={() => run(() => markFollowedUp(p.id), "Follow-up logged")} className="flex items-center gap-1.5 text-sm text-slate-700 border border-slate-200 px-3 py-2 rounded-lg disabled:opacity-50">
                <Clock className="w-4 h-4" /> Followed up
              </button>
            )}
            <button disabled={pending} onClick={() => run(() => setProspectStatus(p.id, "lost"))} className="flex items-center gap-1.5 text-sm text-slate-500 px-3 py-2 rounded-lg hover:bg-slate-50 disabled:opacity-50">
              <Ban className="w-4 h-4" /> No reply, close
            </button>
          </>
        )}
        {view === "skipped" && (
          <button disabled={pending} onClick={() => run(() => setProspectStatus(p.id, "new"))} className="flex items-center gap-1.5 text-sm text-slate-700 border border-slate-200 px-3 py-2 rounded-lg disabled:opacity-50">
            <Undo2 className="w-4 h-4" /> Back to feed
          </button>
        )}
      </footer>
    </article>
  );
}

function OwnerTest(){
  const [pending,start]=useTransition();
  const [result,setResult]=useState("");
  return <details className="mb-4 text-sm text-slate-700">
    <summary className="cursor-pointer">Test company email</summary>
    <p className="my-2">Send one fixed test to your signed-in owner account only. No buyer details are included.</p>
    <button className="rounded-lg border px-3 py-2 disabled:opacity-50" disabled={pending||!!result}
      onClick={()=>start(async()=>{
        try{setResult(await testOwnerMailbox());}
        catch{setResult("Could not verify the test. Check your inbox before retrying.");}
      })}>{pending?"Sending…":"Send one test to myself"}</button>
    <p role="status">{result}</p>
  </details>;
}

export default function ProspectFeed({ isDev, published, linkedinOnly = false }: {
  isDev: boolean;
  published: PortfolioEntry[];
  linkedinOnly?: boolean;
}) {
  const defaultPlatform = linkedinOnly ? "linkedin" : "all";
  const [q, changeQ] = useState<FeedQuery>({ view: "new", platform: defaultPlatform, maxAgeHours: 24, minScore: 0, latestLinkedInOnly: linkedinOnly });
  const setQ=(next:FeedQuery|((prev:FeedQuery)=>FeedQuery))=>changeQ(prev=>({...typeof next==="function"?next(prev):next,page:0}));
  const [audience,setAudience]=useState("");
  const [freelancer,setFreelancer]=useState(false);
  function leaveFreelancer(){
    if(location.hash==="#freelancer"||location.hash==="#linkedin")window.history.replaceState(null,"",location.pathname+location.search);
    setFreelancer(false);
  }
  const [area,setArea]=useState("all");
  const [city,setCity]=useState("losangeles");
  const [clNotes,setClNotes]=useState("");
  const [clNotice,setClNotice]=useState("");
  const [batch,setBatch]=useState("");
  const [saving,save]=useTransition();
  const [notice,setNotice]=useState("");
  const [jobSource,setJobSource] = useState("");
  const [service,setService] = useState("");
  const [history,setHistory]=useState("");
  const [showSavedLinkedIn,setShowSavedLinkedIn]=useState(false);
  const [terms,setTerms] = useState({...defaultTerms,preset:"all",extended:true});
  const [linkedInNotice, setLinkedInNotice] = useState("");
  const [startingLinkedIn, setStartingLinkedIn] = useState(false);
  const [reactionProfile, setReactionProfile] = useState(() => linkedinOnly ? readPref("linkedin-reaction-profile", "") : "");
  const [kind,setKind]=useState("");
  const [term,setTerm] = useState("");
  const [projectsFirst,setProjectsFirst]=useState(true);
  const recent=q.recent!==false;
  const [items, setItems] = useState<Prospect[]>([]);
  const [feedbackSummary,setFeedbackSummary]=useState<Awaited<ReturnType<typeof getFeedbackSummary>>|null>(null);
  const [feedbackNotice,setFeedbackNotice]=useState("");
  const [stats, setStats] = useState<FeedStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [sound, setSound] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const known = useRef<Set<string> | null>(null);
  const qRef = useRef(q);
  const freelancerRefresh = useRef<(() => Promise<void>) | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [updated, setUpdated] = useState("");
  const latestLoad = useRef(0);
  useEffect(()=>{
    if (linkedinOnly) return;
    const openList=()=>{
      setFreelancer(window.location.hash==="#freelancer");
      if(window.location.hash==="#linkedin"){
        setShowSavedLinkedIn(false);
        changeQ(prev=>({...prev,page:0,platform:"linkedin",view:"new",minScore:0,maxAgeHours:24}));
      }
      if(window.location.hash==="#freelancer")changeQ(prev=>({...prev,page:0,view:"new",platform:"all"}));
      if(window.location.hash==="#craigslist")changeQ(prev=>({...prev,page:0,view:"new",platform:"craigslist",maxAgeHours:24}));else if(window.location.hash==="#shortlist") changeQ(prev=>({...prev,page:0,view:"shortlist",platform:"all"}));};
    openList();
    window.addEventListener("hashchange",openList);
    return ()=>window.removeEventListener("hashchange",openList);
  },[linkedinOnly]);

  const load = useCallback(async (resetKnown = false) => {
    const request = ++latestLoad.current;
    const requestedQuery = qRef.current;
    try {
      const r = await listProspects(requestedQuery);
      if(request!==latestLoad.current || qRef.current!==requestedQuery)return;
      if (resetKnown || !known.current) {
        known.current = new Set(r.items.map((i) => i.id));
      } else if (qRef.current.view === "new") {
        const added = r.items.filter((i) => !known.current!.has(i.id)).map((i) => i.id);
        if (added.length) {
          added.forEach((id) => known.current!.add(id));
          setFresh((prev) => new Set([...prev, ...added]));
          if (readPref("prospect-sound", "off") === "on") beep();
        }
      }

      setUpdated(new Date().toLocaleTimeString());
      setItems(r.items);
      setStats(r.stats);
      setSound(readPref("prospect-sound", "off") === "on");
      setError(null);
    } catch (err) {
      if(request===latestLoad.current && qRef.current===requestedQuery)
        setError(err instanceof Error ? err.message : "Could not load the feed");
    } finally {
      if(request===latestLoad.current)setLoaded(true);
    }
  }, []);

  // Keep the poller reading the latest filters, then reload with them.
  useEffect(() => {
    qRef.current = q;
    void load(true);
  }, [q, load]);

  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, POLL_MS);
    return () => clearInterval(t);
  }, [load]);

  const done = (msg?: string) => {
    if (msg) {
      setToast(msg);
      setTimeout(() => setToast(null), 2500);
    }
    void load();
  };

  const visible = q.view!=="new" && q.view!=="shortlist" ? items.filter(p=>q.platform!=="jobboard"||!jobSource||p.community?.split(" · ")[0]===jobSource) : items.filter(p=>{
    if(q.platform==="craigslist"&&!inArea(p.community??"",area))return false;
    const text = [p.title,p.body,p.ai?.need,p.author,p.community,PLATFORM_LABEL[p.platform]].join(" ");
    if(q.view==="new" && p.platform==="bluesky" && p.origin==="auto" && analyzeRequest([p.title,p.body].join(" ")).blocked)return false;
    if(q.view==="new" && /\bis anyone looking for (?:a |an )?(?:freelancer|designer|developer)\b/i.test(p.body??""))return false;
    if (q.platform==="jobboard" && jobSource && p.community?.split(" · ")[0]!==jobSource) return false;
    const who=p.ai?.audience ?? audienceFor([p.title,p.body].join(" "));
    if (audience && who!==audience && !(who==="Both" && ["Individual","Agency"].includes(audience))) return false;
    return (!service || analyzeRequest([p.title,p.body].join("\n")).service===service) && (wording.find(([name])=>name===kind)?.[1].test(text)??true) && term.trim().toLowerCase().split(/\s+/).every(word=>text.toLowerCase().includes(word));
  });
  if (recent && (q.view==="new"||q.view==="shortlist")) visible.sort((a,b)=>(b.posted_at?Date.parse(b.posted_at):0)-(a.posted_at?Date.parse(a.posted_at):0)||Date.parse(b.created_at)-Date.parse(a.created_at));
  const projectSort = linkedinOnly && q.view==="new";
  if (projectSort && projectsFirst) {
    const rank = (item: Prospect) => projectPriority([item.title,item.body].join(" "));
    visible.sort((a,b)=>rank(b)-rank(a));
  }
  const contractsOnly = linkedinOnly && q.view === "contracts";
  const reactionsOnly = linkedinOnly && q.view === "reactions";
  const viewRun = stats?.latestLinkedInRun;
  const selection=q.platform;
  const access=selection==="all"?undefined:stats?.availability?.[selection];
  const linkedInSearchOnly=!freelancer && selection==="linkedin" && q.view==="new" && access!=="Enabled" && !showSavedLinkedIn;
  const lastCheck=stats?.lastRuns.find(run=>run.source===(selection==="jobboard"?"jobs":selection));
  const cloudControls = isDev && <div className="flex flex-wrap items-center gap-3 text-sm">
          <button type="button" className="rounded-lg bg-slate-900 text-white px-4 py-2 font-semibold disabled:opacity-50"
            disabled={(!contractsOnly && !serviceQuery(terms.preset==="all" ? {...terms,preset:services[0].label} : terms)) || access!=="Enabled" || startingLinkedIn || lastCheck?.status==="running"}
            onClick={async () => {
              setStartingLinkedIn(true);
              try {
                setLinkedInNotice(await findLinkedInLeads(contractsOnly, contractsOnly ? undefined : terms));
                await load();
              } catch {
                setLinkedInNotice("Cloud search could not be started.");
              } finally {
                setStartingLinkedIn(false);
              }
            }}>
            {startingLinkedIn ? "Starting search…" : contractsOnly ? "Find remote contracts" : terms.preset==="all" ? "Search all 10 services" : "Search in Amex"}
          </button>
          <p role="status">{lastCheck?.status==="running" ? "Cloud search in progress." : linkedInNotice.startsWith("Cloud search started") && (viewRun?.status==="done" || viewRun?.status==="failed") ? "" : linkedInNotice}</p>
          {viewRun?.status==="done" && <span>Last {contractsOnly ? "contract" : "service"} search {ago(viewRun.created_at)} · {viewRun.found} returned · {viewRun.kept} newly saved before AI review</span>}
          {viewRun?.status==="failed" && <span role="alert">Last search failed. Check Source details.</span>}
        </div>;
  const capLine = stats
    ? (["reddit", "x", "linkedin", "hn", "bluesky", "jobboard"] as Platform[])
        .filter((p) => stats.caps[p])
        .map((p) => `${PLATFORM_LABEL[p]} ${stats.sentToday[p] ?? 0}/${stats.caps[p]}`)
        .join(" · ")
    : "";

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold text-slate-900">{linkedinOnly ? "LinkedIn leads" : "Buyer requests"}</h1>
          <p className="text-sm text-slate-500">{linkedinOnly
            ? "Search on demand and review drafts here. Send any replies yourself on LinkedIn."
            : "Worldwide · Review the original post. Where email is invited, review the draft and sender before sending."}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button type="button" disabled={refreshing} aria-busy={refreshing}
            title="Reload the latest available results with the current filters"
            onClick={async()=>{
              setRefreshing(true);
              try {
                if(freelancer) await freelancerRefresh.current?.();
                else await load();
              } finally {setRefreshing(false);}
            }}
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60">
            <RefreshCw aria-hidden="true" className={refreshing?"w-4 h-4 animate-spin":"w-4 h-4"}/>
            {refreshing?"Refreshing…":linkedinOnly?"Refresh saved list":"Refresh"}
          </button>
          {!freelancer && updated && !error && <span className="text-xs text-slate-500">List updated {updated}</span>}
        </div>
      </div>
      <div className="mb-3 flex justify-end">
        <button
          onClick={() => { const next = !sound; setSound(next); writePref("prospect-sound", next ? "on" : "off"); if (next) beep(); }}
          className="flex items-center gap-1.5 text-sm text-slate-600 border border-slate-200 bg-white px-3 py-2 rounded-lg"
          aria-pressed={sound}
        >
          {sound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />} Sound {sound ? "on" : "off"}
        </button>
      </div>


      {isDev && !linkedinOnly && <OwnerTest/>}
      {isDev && q.view==="new" && (q.platform==="jobboard"||q.platform==="all") && <button className="mb-3 text-sm underline" disabled={saving} onClick={()=>save(async()=>{
        const result=await refreshPublicJobs();
        done(result);
      })}>{saving?"Checking feeds…":"Check public job boards now"}</button>}
      {!linkedinOnly && <details className="mb-5 bg-slate-950 text-white p-4 rounded-2xl">
        <summary className="font-semibold cursor-pointer">Search LinkedIn or save a request</summary>
        <p className="text-sm text-slate-300 mt-1 mb-3">Search LinkedIn posts from the past 24 hours. Save a relevant public link and request text here for scoring and a suggested reply.</p>
        <div className="flex flex-wrap gap-2 text-sm">
          {["web developer","website developer","app developer","mobile app","GoHighLevel","Shopify","AI chatbot","AI agent","software developer","graphic designer","SEO","Google Ads","Meta Ads","email marketing","AEO","GEO expert"].map(skill=>
            <a key={skill} target="_blank" rel="noreferrer" className="px-3 py-2 bg-white/10 rounded-lg hover:bg-white/20" href={"https://www.linkedin.com/search/results/content/?"+new URLSearchParams({keywords:'("looking for" OR "need" OR "hiring" OR "seeking" OR "recommend") "'+skill+'"',datePosted:'"past-24h"',sortBy:'"date_posted"'})}>{skill} ↗</a>)}
          <a href="/dashboard/sales/add" className="px-3 py-2 bg-amber-300 text-slate-900 rounded-lg font-semibold">+ Save a request</a>
        </div>
      </details>}
      {!linkedinOnly && stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {[
            { label: "Found today", value: stats.todayFound, sub: stats.waitingForAi ? `${stats.waitingForAi} being screened` : "across sources" },
            { label: "Sent today", value: Object.values(stats.sentToday).reduce((a, b) => a + (b ?? 0), 0), sub: capLine || "no caps set" },
            { label: "Replies today", value: stats.repliedToday, sub: `${stats.skippedToday} skipped` },
            { label: "Follow-ups due", value: stats.followUpsDue, sub: isDev ? `Apify $${stats.apifySpend.toFixed(2)} / $${stats.apifyBudget}` : "check the Follow up tab" },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-3">
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-[13px] text-slate-500 truncate">{s.sub}</p>
            </div>
          ))}
        </div>
      )}

      <form className="mb-3 flex gap-2 flex-wrap" onSubmit={event=>{
        event.preventDefault();
        setItems([]);setLoaded(false);setJobSource("");setQ({...q,platform:defaultPlatform,view:"history",search:history.trim()});
      }}>
        <input className={inputCls+" flex-1 min-w-48"} aria-label="Find a conversation" placeholder={linkedinOnly ? "Search saved LinkedIn requests" : "Search all platforms by person, post words, email or message"} maxLength={100} value={history} onChange={e=>setHistory(e.target.value)}/>
        <button className="rounded-lg bg-slate-900 text-white px-4 py-2">{linkedinOnly ? "Search LinkedIn requests" : "Search all"}</button>
      </form>
      {q.view==="history" && <p className="text-sm mb-3">All dates · {q.search||"All requests"} · {(stats?.total??items.length)+" saved matches"}</p>}
      <div className="flex gap-1 overflow-x-auto mb-3 border-b border-slate-200" role="tablist">
        {(linkedinOnly ? [VIEWS[0], { id: "contracts" as const, label: "Remote contracts" }, { id: "reactions" as const, label: "Profile reactions" }, ...VIEWS.slice(1)] : VIEWS).map((v) => (
          <button
            key={v.id}
            role="tab"
            aria-selected={q.view === v.id}
            onClick={() => { leaveFreelancer(); setLinkedInNotice(""); setFresh(new Set()); setItems([]);setLoaded(false);setHistory("");setJobSource("");setQ({ ...q, search:"", view: v.id, platform:defaultPlatform,jobSource:"" }); setTerm("");setKind(""); setService(""); setAudience(""); }}
            className={`px-3 py-2 text-sm whitespace-nowrap border-b-2 ${q.view === v.id ? "border-[#B8860B] text-slate-900 font-medium" : "border-transparent text-slate-500"}`}
          >
            {v.label}
            {v.id === "followup" && !linkedinOnly && stats?.followUpsDue ? <span className="ml-1 text-xs text-[#7A5807]">({stats.followUpsDue})</span> : null}
          </button>
        ))}
      </div>

      <div id="requests" className="flex flex-wrap gap-2 mb-4">
        {!linkedinOnly && <select value={freelancer?"freelancer":q.platform} onChange={(e) => {
          if(e.target.value==="freelancer"){window.location.hash="freelancer";return;}
          leaveFreelancer();
          setShowSavedLinkedIn(false);
          const platform=e.target.value as FeedQuery["platform"];
          setArea("all");setService("");setAudience("");setTerm("");setKind("");setJobSource("");setItems([]);setLoaded(false);
          setQ({...q,jobSource:"",platform,view:q.view==="shortlist"&&platform!=="linkedin"&&platform!=="all"?"new":q.view,
            minScore:["craigslist","linkedin","hn"].includes(platform)?0:q.minScore,
            maxAgeHours:24});
        }} className={inputCls} aria-label="Platform">
          <option value="all">All platforms</option>
          <option value="freelancer">Freelancer.com · Live projects</option>
          {PLATFORMS.map((p) => <option key={p} value={p}>{PLATFORM_LABEL[p]}{["craigslist","slack","facebook","discord","nextdoor","indiehackers","other"].includes(p) ? " · saved only" : ""}</option>)}
        </select>}
        {!freelancer&&!linkedInSearchOnly&&<>
        {q.platform==="jobboard" && <select aria-label="Job source" className={inputCls} value={jobSource} onChange={e=>{
          const next=e.target.value;
          setJobSource(next);
          setQ({...q,jobSource:next,maxAgeHours:24});
        }}>
          <option value="">All job boards</option>
          {["Ashby","Lever","Greenhouse","SmartRecruiters","Arbeitnow","Workable","RemoteJobs.org","Freelancer Contests","WordPress Jobs","Jobicy","Himalayas","Remotive","We Work Remotely","RemoteOK"].map(name=><option key={name}>{name}</option>)}
        </select>}
        {q.view === "new" && (
          <>
            {linkedinOnly ? <span className="self-center px-1 text-sm text-slate-600">Company projects from the past 24 hours</span> :
            <select value={q.maxAgeHours} onChange={(e) => setQ({ ...q, maxAgeHours: Number(e.target.value) })} className={inputCls} aria-label="Age">
              {AGES.map((a) => <option key={a.h} value={a.h}>Posted in last {a.label}</option>)}
            </select>}
            <select value={q.minScore} onChange={(e) => setQ({ ...q, minScore: Number(e.target.value) })} className={inputCls} aria-label="Minimum score">
              <option value={0}>Any score</option>
              <option value={4}>Score 4+</option>
              <option value={7}>Score 7+ (best)</option>
            </select>
          </>
        )}
        </>}
      </div>
      {!freelancer && selection==="linkedin" && (q.view==="new" || contractsOnly) && <>
        {contractsOnly
          ? <p className="mb-3 text-sm text-slate-600">Paid remote developer contracts from the past 24 hours. Check the original post for eligibility and how to apply.</p>
           : <PlatformSearch name="LinkedIn" cloud={isDev && access==="Enabled" ? {
            terms, change:next=>{setTerms(next);setLinkedInNotice("");}, controls:cloudControls,
          } : undefined}/>}
        {contractsOnly && cloudControls}
        {access!=="Enabled" && !contractsOnly && <div className="mb-4 text-sm text-slate-600">
          <span>Cloud search {access?.toLowerCase()??"pending"}. </span>
          <button type="button" aria-expanded={showSavedLinkedIn} className="underline" onClick={()=>setShowSavedLinkedIn(v=>!v)}>
            {showSavedLinkedIn?"Hide saved LinkedIn posts":"Show saved LinkedIn posts"}
          </button>
          {error && <p role="alert">{error}</p>}
        </div>}
      </>}
      {reactionsOnly && <form className="mb-4 rounded-xl border border-slate-200 bg-white p-4" onSubmit={async event => {
        event.preventDefault();
        const profile = linkedInProfile(reactionProfile);
        if (!profile || access !== "Enabled" || startingLinkedIn || lastCheck?.status === "running") return;
        writePref("linkedin-reaction-profile", profile);
        setStartingLinkedIn(true);
        setLinkedInNotice("");
        try {
          setLinkedInNotice(await checkLinkedInReactions(profile));
          await load();
        } catch {
          setLinkedInNotice("Could not start the profile check.");
        } finally {
          setStartingLinkedIn(false);
        }
      }}>
        <p className="mb-3 text-sm text-slate-600">Check up to 10 reactions for public remote developer openings posted in the past 24 hours. Only company-compatible project requests qualify. Up to $0.05 per check.</p>
        <label className="mb-1 block text-sm font-medium" htmlFor="linkedin-reaction-profile">Public LinkedIn profile URL</label>
        <div className="flex flex-wrap gap-2">
          <input id="linkedin-reaction-profile" className={inputCls + " min-w-0 flex-1"} type="url" required maxLength={500}
            value={reactionProfile} onChange={event => setReactionProfile(event.target.value)} placeholder="https://www.linkedin.com/in/…" />
          <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            disabled={!linkedInProfile(reactionProfile) || access !== "Enabled" || startingLinkedIn || lastCheck?.status === "running"}>
            {startingLinkedIn ? "Starting check…" : "Check reactions"}
          </button>
        </div>
        <p role="status" className="mt-2 text-sm text-slate-600">
          {startingLinkedIn ? "Connecting to the search provider."
            : lastCheck?.status === "running" ? "A LinkedIn check is running. Results may take a few minutes."
            : viewRun?.status === "done" ? `Last check ${ago(viewRun.created_at)} · ${viewRun.found} reactions returned · ${viewRun.kept} new posts saved`
            : viewRun?.status === "failed" ? "The last profile check failed."
            : access !== "Enabled" ? "Cloud search is unavailable." : ""}
        </p>
        {linkedInNotice && <p className="mt-1 text-sm text-slate-600">{linkedInNotice}</p>}
      </form>}
      {linkedinOnly && ["new","contracts","reactions"].includes(q.view) && <section className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-sm" aria-label="LinkedIn search diagnostics">
        <h2 className="font-semibold">LinkedIn search diagnostics</h2>
        {viewRun ? <>
          <p>Run {viewRun.id} · {viewRun.apify_run_id?"Provider "+viewRun.apify_run_id:"Provider confirmation pending"} · {viewRun.status}</p>
          <p>Started {new Date(viewRun.created_at).toLocaleString()} · Finished {viewRun.finished_at?new Date(viewRun.finished_at).toLocaleString():"Not recorded"} · Last success {viewRun.lastSuccess?new Date(viewRun.lastSuccess).toLocaleString():"Not recorded"}</p>
          <p>{viewRun.found} returned · {viewRun.kept} newly saved {viewRun.diagnostics?<>· {viewRun.diagnostics.rejected} excluded before AI · {viewRun.diagnostics.duplicateInRun+viewRun.diagnostics.duplicateExisting} duplicate results</>:<>· detailed historical exclusions not recorded</>}</p>
          {viewRun.cohort?<p>{viewRun.cohort.pending} pending screening · {viewRun.cohort.rejected} rejected by screening · {viewRun.cohort.qualified} screened · {viewRun.cohort.everVisible} released to the feed (not necessarily still visible)</p>:<p>Exact cohort screening counts unavailable; this run may predate tracking.</p>}
          {viewRun.error&&<p role="alert">Last run error: {viewRun.error}</p>}
          <details><summary>Actual query, filters and exclusion counts</summary><pre className="whitespace-pre-wrap break-all">{JSON.stringify(viewRun.search_criteria??"Not recorded",null,2)}</pre>{viewRun.diagnostics&&<p>Invalid provider records {viewRun.diagnostics.returned-viewRun.diagnostics.normalized} · Date exclusions {viewRun.diagnostics.staleOrUnknownDate} · Scope exclusions {viewRun.diagnostics.outsideScope}</p>}</details>
        </>:<p>No recorded search for this view.</p>}
        <label className="mt-2 flex gap-2 items-center"><input type="checkbox" disabled={!stats?.diagnosticsAvailable} checked={Boolean(q.currentRunOnly)&&Boolean(stats?.diagnosticsAvailable)} onChange={e=>setQ({...q,page:0,currentRunOnly:e.target.checked})}/>Only show newly saved results from this search</label>
        {stats&&!stats.diagnosticsAvailable&&<p>Detailed cohort tracking awaits the database migration; saved requests still work.</p>}
        <p className="text-xs text-slate-600">Current view: {q.currentRunOnly&&stats?.diagnosticsAvailable?"current search cohort only":"saved eligible posts from current and previous searches"}. {visible.length} shown after view filters. A zero in this list does not prove a zero-result provider run.</p>
      </section>}
      {freelancer?<FreelancerProjects ref={freelancerRefresh}/>:linkedInSearchOnly?null:<>

      {q.view==="shortlist" && <div className="mb-4 p-4 border rounded-xl border-indigo-100 bg-indigo-50 text-sm text-indigo-950">
        <strong>Team shortlist</strong> · Confirm deadlines and location on the original post. Mark a request sent only after contacting the buyer.
        <details className="mt-2">
          <summary className="cursor-pointer font-semibold">Import reviewed LinkedIn posts</summary>
          <p className="my-2">One per line, up to 25. Separate each field with |. Use Individual, Agency, Both or Check post.</p>
          <textarea aria-label="Reviewed LinkedIn posts" placeholder="LinkedIn post URL | Who can apply | Title | Summary | Suggested reply" value={batch} onChange={e=>setBatch(e.target.value)} rows={4} className={inputCls+" w-full"}/>
          <button className="bg-indigo-900 rounded-lg px-3 py-2 text-white disabled:opacity-50" disabled={saving||!batch.trim()} onClick={()=>save(async()=>{
            const r=await importShortlist(batch);
            if(r.error){setNotice(r.error);return;}
            setNotice("Added "+r.count+" requests. Existing links were left unchanged.");
            setBatch("");setQ({...q,platform:defaultPlatform});setAudience("");setService("");setTerm("");setKind("");
          })}>{saving?"Saving…":"Add to shortlist"}</button>
          <p role="status">{notice}</p>
        </details>
      </div>}
      {(q.view==="new" || q.view==="shortlist") && <div className="flex flex-wrap gap-2 items-center mb-4">
        <select aria-label="Who can apply" className={inputCls} value={audience} onChange={e=>setAudience(e.target.value)}>
          <option value="">Who can apply</option>{audiences.map(a=><option key={a}>{a}</option>)}
        </select>
        <input aria-label="Search requests" placeholder="Search words, name or source" value={term} onChange={e=>setTerm(e.target.value)} className={inputCls+" min-w-0 max-w-full"}/>
        <select aria-label="Request wording" className={inputCls} value={kind} onChange={e=>setKind(e.target.value)}>
          <option value="">All request types</option>
          {wording.map(([name])=><option key={name}>{name}</option>)}
        </select>
        <select aria-label="Service" value={service} onChange={e=>setService(e.target.value)} className={inputCls}>
          <option value="">All services</option>{[...REQUESTS.map(r=>r[0]),"Other"].map(s=><option key={s}>{s}</option>)}
        </select>
        <select aria-label="Sort requests" value={projectSort && projectsFirst ? "projects" : recent?"recent":"score"} onChange={e=>{
          setProjectsFirst(e.target.value==="projects");
          setQ({...q,recent:e.target.value!=="score"});
        }} className={inputCls}>
          {projectSort && <option value="projects">Project requests first</option>}
          <option value="score">Best match first</option><option value="recent">Newest first</option>
        </select>
        <button type="button" className="text-sm underline" onClick={()=>{
          setKind("");setTerm("");setService("");setAudience("");setJobSource("");setArea("all");
          setQ({...q,jobSource:"",maxAgeHours:24,minScore:0,recent:true});
        }}>Clear filters</button>
        <span className="text-xs text-slate-600">{visible.length} of {items.length} loaded</span>
      </div>}
      {q.platform==="jobboard"&&jobSource==="RemoteJobs.org"&&<p className="mb-3 text-sm">Listings from <a href="https://remotejobs.org/" target="_blank" rel="noreferrer" className="underline">RemoteJobs.org</a> arrive at least 72 hours after publication, outside the 24-hour window for new projects.</p>}
      {q.platform==="craigslist" && <aside className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-sm">
        <strong>Craigslist · Newest listings</strong>
        <p className="my-2">Choose a city and open the latest results on Craigslist. Only saved links appear in the list below.</p>
        {(q.view==="new"||q.view==="shortlist")&&<select aria-label="Filter saved locations" className={inputCls} value={area} onChange={e=>setArea(e.target.value)}>
          <option value="all">All locations</option><option value="la">Los Angeles area</option><option value="ca">California</option>
        </select>}
        <div className="my-3 flex gap-3 flex-wrap items-center">
          <select className={inputCls} aria-label="Search Craigslist city" value={city} onChange={e=>setCity(e.target.value)}>
            {Object.entries({losangeles:"Los Angeles",orangecounty:"Orange County",sfbay:"Bay Area",sandiego:"San Diego",sacramento:"Sacramento",newyork:"New York",chicago:"Chicago",miami:"Miami",seattle:"Seattle",austin:"Austin",boston:"Boston",atlanta:"Atlanta",denver:"Denver",dallas:"Dallas",phoenix:"Phoenix"}).map(([key,label])=><option key={key} value={key}>{label}</option>)}
          </select>
          {Object.entries({cpg:"Computer gigs",crg:"Creative gigs",web:"Web jobs",mar:"Marketing jobs",sof:"Software jobs"}).map(([code,label])=>
            <a key={code} className="underline" href={"https://"+city+".craigslist.org/search/"+code+"?sort=date"} target="_blank" rel="noopener noreferrer">{label} ↗</a>)}
          <a className="underline" href="https://www.craigslist.org/about/sites#US" target="_blank" rel="noopener noreferrer">All US cities ↗</a>

        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {Object.entries({"Websites":"website|wordpress|shopify","Apps and software":"developer|software|flutter","Design":"graphic designer|logo|branding","Marketing":"SEO|PPC|marketing|advertising","Automation":"GoHighLevel|chatbot|automation"}).map(([label,query])=>
            <a key={label} className={inputCls} href={"https://"+city+".craigslist.org/search/ggg?sort=date&query="+encodeURIComponent(query.replace("graphic designer",'"graphic designer"'))} target="_blank" rel="noopener noreferrer">{label} gigs ↗</a>)}
        </div>
        <details><summary className="cursor-pointer font-medium">Save Craigslist bookmarks</summary>
          <p>One per line, up to 25. Include your own notes. Leave the timestamp blank if unknown.</p>
          <textarea aria-label="Craigslist bookmarks" className={inputCls+" w-full"} rows={4} value={clNotes} onChange={e=>setClNotes(e.target.value)} placeholder="URL | City, State | Title | Team notes | Optional date and time with offset"/>
          <button disabled={saving||!clNotes.trim()} className="bg-indigo-900 rounded-lg px-3 py-2 text-white" onClick={()=>save(async()=>{
            const r=await importCraigslist(clNotes);
            if(r.error){setClNotice(r.error);return;}
            setClNotes("");setClNotice("Saved "+r.count+" new bookmarks. Existing links unchanged.");
            setService("");setTerm("");setKind("");setArea("all");setAudience("");setQ({...q,view:"new",search:"",minScore:0,maxAgeHours:24});
          })}>Save bookmarks</button><p role="status">{clNotice}</p>
        </details>
      </aside>}
      {access && (q.view==="new" || contractsOnly) && <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border bg-white p-3 text-sm">
        <strong>{selection==="linkedin" ? "Cloud search" : "Automatic search"} · {access}</strong>
        {access!=="Enabled" ? <span>Only saved requests appear here.</span> : selection!=="linkedin" && lastCheck && <span>{lastCheck.status==="failed"?"Last check failed":lastCheck.status==="running"?"Checking":"Last checked"} {ago(lastCheck.created_at)}{lastCheck.status==="done"?" · "+lastCheck.kept+" new":""}</span>}
        {selection==="hn" && <span>Monthly Who is hiring? thread · contract, consulting and part-time work</span>}
        <a href="/dashboard/sales/sources" className="ml-auto underline">Source details</a>
      </div>}
      {q.platform==="reddit" && q.view==="new" && <PlatformSearch name="Reddit"/>}
      {q.platform==="linkedin" && q.view==="shortlist" && <PlatformSearch name="LinkedIn"/>}
      {error && <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{error}</p>}

      <div className="space-y-3">
        {visible.map((p) => (
          <ProspectCard tracking={stats?.diagnosticsAvailable} currentRunId={viewRun?.id} allowEmail={!linkedinOnly} published={published} key={q.view + p.id} p={p} view={q.view==="history"?(p.status==="sent"||p.status==="replied"||p.status==="new"?p.status:"skipped"):q.view==="shortlist"||contractsOnly||reactionsOnly?"new":q.view} fresh={fresh.has(p.id)} isDev={isDev} onDone={done} />
        ))}
        {loaded && !visible.length && !error && (
          <p className="text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
            {reactionsOnly ? "No matching posts from profile reactions have been collected yet."
              : contractsOnly
              ? "No remote contracts from the past 24 hours have been collected yet."
              : linkedinOnly && q.view === "new"
              ? "No matching company projects from the last 24 hours. Previously saved posts remain in All requests."
              : q.platform === "craigslist" ? "No saved Craigslist records match these filters." : q.platform==="linkedin" && q.view==="new" ? "No saved LinkedIn requests match. Clear filters or check Sent and Skipped for previously handled posts." : q.view==="new" && access && access!=="Enabled" ? "No saved posts match these filters. Automatic search is inactive." : q.view === "new" ? "No matches here yet. Try a different service or a wider time range." : "Nothing here yet."}
          </p>
        )}
      </div>

      {stats&&stats.total>150&&<nav aria-label="Saved request pages" className="mt-4 flex items-center gap-3 text-sm">
        <button disabled={stats.page===0} onClick={()=>changeQ(prev=>({...prev,page:Math.max(0,stats.page-1)}))} className="border rounded px-3 py-2 disabled:opacity-50">Previous</button>
        <span>Page {stats.page+1} of {Math.ceil(stats.total/150)} · {stats.total} saved before local filters</span>
        <button disabled={(stats.page+1)*150>=stats.total} onClick={()=>changeQ(prev=>({...prev,page:stats.page+1}))} className="border rounded px-3 py-2 disabled:opacity-50">Next</button>
      </nav>}
      {isDev && stats && <details className="mt-6 border rounded-xl p-4 text-sm"><summary>Source health · latest check and successful run</summary>
        <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr>{["Source","State","Last check","Last success","Returned","Saved","Error"].map(h=><th className="p-2" key={h}>{h}</th>)}</tr></thead><tbody>{stats.sourceHealth.map(h=><tr key={h.source}><td>{h.source}</td><td>{h.status}</td><td>{h.lastCheck?new Date(h.lastCheck).toLocaleString():"Not recorded"}</td><td>{h.lastSuccess?new Date(h.lastSuccess).toLocaleString():"Not recorded"}</td><td>{h.found??"—"}</td><td>{h.kept??"—"}</td><td>{h.error??"—"}</td></tr>)}</tbody></table></div>{stats.sourceHealth.flatMap(h=>h.feeds??[]).map(feed=><p key={feed.source}>{feed.source} · {feed.status} · {feed.returned??"unknown"} adapter results</p>)}
      </details>}
      {isDev&&stats?.diagnosticsAvailable&&<details className="mt-4 border rounded-xl p-4 text-sm"><summary>Manual lead quality feedback by source</summary><button className="underline" onClick={async()=>{setFeedbackNotice("Loading…");try{setFeedbackSummary(await getFeedbackSummary());setFeedbackNotice("");}catch{setFeedbackNotice("Feedback summary unavailable.");}}}>Load latest feedback</button><p role="status">{feedbackNotice}</p>{feedbackSummary?.filter(row=>Object.values(row.outcomes).some(n=>n!==0)).map(row=><p key={row.platform}>{row.platform}: {Object.entries(row.outcomes).map(([name,n])=>name.replaceAll("_"," ")+" "+(n<0?"unavailable":n)).join(" · ")}</p>)}</details>}
      {isDev && stats && stats.lastRuns.some(run => !linkedinOnly || run.source==="linkedin") && (
        <p className="mt-6 text-xs text-slate-500">
          Last checks: {stats.lastRuns.filter(run => !linkedinOnly || run.source==="linkedin").map((r) => `${r.source} ${ago(r.created_at)} (${r.status === "failed" ? `failed: ${r.error ?? ""}` : r.status === "running" ? "running" : `${r.kept} new`})`).join(" · ")}
        </p>
      )}

      </>}
      {toast && <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-sm px-4 py-2 rounded-lg shadow-lg">{toast}</div>}
    </main>
  );
}
