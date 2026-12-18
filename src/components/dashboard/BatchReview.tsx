"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { QueueState } from "@/lib/outreachWorker";
import { approveSelected, changeSending } from "@/app/dashboard/dev/queue/actions";
import QueueCard from "./QueueCard";

type Draft = QueueState["queue"][number];
const button = "rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold disabled:opacity-40";
const primary = button + " bg-slate-900 text-white";
const field = "rounded-lg border border-slate-300 bg-white p-2 text-sm min-w-0";

export function Delivery({enabled, waiting}: {enabled:boolean; waiting:number}) {
  const [busy, start] = useTransition();
  const [notice, setNotice] = useState("");
  const router = useRouter();
  return <section className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-sm">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><strong>{enabled ? "Scheduled sending on" : "Sending paused"} · {waiting} approved</strong>
        <p className="text-slate-600">10 per weekday including follow-ups. Approvals expire in 7 days. A new bounce pauses sending.</p></div>
      <button className={button} disabled={busy || (!enabled && !waiting)} onClick={()=>{
        if(!enabled && !window.confirm("Enable scheduled delivery for all approved messages, including follow-ups? Check the waiting list first.")) return;
        start(async()=>{
          try {setNotice(await changeSending(!enabled)); router.refresh()}
          catch {setNotice("Refresh to check the current delivery setting.")}
        })
      }}>{enabled ? "Pause sending" : "Enable scheduled sending"}</button>
    </div><p role="status">{notice}</p>
  </section>
}

export default function BatchReview({drafts, enabled}: {drafts:Draft[]; enabled:boolean}) {
  const [query, search] = useState("");
  const [offer, filter] = useState("");
  const [offset, setOffset] = useState(0);
  const [selected, select] = useState<Draft[]>([]);
  const [busy, start] = useTransition();
  const [notice, setNotice] = useState("");
  const [edit, setEdit] = useState("");
  const router = useRouter();
  const service = (d:Draft)=> d.kind==="followup" ? "Follow-up" : d.offer || "Other introduction";
  const matches = drafts.filter(d=>(!offer || service(d)===offer) && [d.business,d.email,d.city,d.category,d.state,d.offer,d.evidence].join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  const pos = offset >= matches.length ? 0 : offset;
  const visible = matches.slice(pos,pos+10);
  const editing = visible.some(d=>d.id===edit);
  const chosen = visible.filter(d=>selected.includes(d));
  function move(n:number){setOffset(n); select([]); setEdit(""); setNotice("")}
  function approve(){
    start(async()=>{
      try {
        const result = await approveSelected(chosen.map(({id,email,subject,body,kind,thread})=>({id,email,subject,body,kind,thread})));
        setNotice(result);
      } catch {setNotice("Check the waiting list before retrying.")}
      select([]);router.refresh();
    });
  }
  return <fieldset disabled={busy} className="min-w-0">
    <legend className="sr-only">Review drafts</legend>
    <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_auto]">
      <input className={field} aria-label="Search drafts" placeholder="Find a business, city or trade" value={query} onChange={e=>{search(e.target.value);move(0)}}/>
      <select className={field} aria-label="Service" value={offer} onChange={e=>{filter(e.target.value);move(0)}}>
        <option value="">All services</option>{Array.from(new Set(drafts.map(service))).sort().map(s=><option key={s}>{s}</option>)}
      </select>
    </div>
    <p className="text-xs text-slate-600 mb-3">Each message includes the Amex signature, postal address and reply-to-opt-out instructions. Verify the offer and contact before approval.</p>
    <div className="sticky top-16 lg:top-1 z-10 bg-white border border-slate-200 shadow-sm p-3 rounded-xl mb-4">
      <div className="flex flex-wrap gap-3 items-center justify-between text-sm">
        <label className="flex gap-2 items-center"><input type="checkbox" disabled={!visible.length||editing} checked={!!visible.length&&chosen.length===visible.length} onChange={e=>select(e.target.checked?visible:[])}/>Select all {visible.length} shown</label>
        <div className="flex gap-2 items-center"><button className={button} disabled={!pos} onClick={()=>move(pos-10)}>Previous</button>
        {matches.length?pos+1:0}–{pos+visible.length} of {matches.length}
        <button className={button} disabled={pos+10>=matches.length} onClick={()=>move(pos+10)}>Next</button></div>
        <button className={primary} disabled={!chosen.length||editing} onClick={approve}>{busy?"Checking…":"Approve selected ("+chosen.length+")"}</button>
      </div>
      <p role="status" className="text-sm font-medium text-slate-800">{notice}</p>
      {enabled && <p className="text-amber-800 text-sm">Approved messages enter scheduled delivery.</p>}
    </div>
    {!visible.length && <p>No matching drafts. Try clearing the filters.</p>}
    <div className="grid gap-4 md:grid-cols-2 items-start">{visible.map(d=>
      <article key={d.id} className={"rounded-2xl border p-5 bg-white min-w-0 break-words "+(chosen.includes(d)?"border-amber-600 ring-1 ring-amber-600":"border-slate-200")}>
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" disabled={editing} className="mt-1 size-4 shrink-0" checked={chosen.includes(d)} onChange={e=>select(e.target.checked?[...chosen,d]:chosen.filter(x=>x!==d))}/>
          <span className="min-w-0"><strong>{d.business}</strong><span className="block text-sm text-slate-600">{d.email}</span></span>
        </label>
        <div className="my-4 p-3 bg-slate-50 rounded-xl text-sm text-slate-700">
          <strong>{service(d)}</strong> · {[d.city,d.state,d.category].filter(Boolean).join(" · ")}
          {d.evidence && <p>On the website “{d.evidence}”</p>}
          {[d.contact||d.website,d.source].map((url,i)=>url && /^https:\/\//i.test(url) && <a key={i} href={url} rel="noreferrer" target="_blank" className="mr-3 underline text-xs">{i?"Listing":"Business site"} ↗</a>)}
        </div>
        <h3 className="font-semibold">{d.subject}</h3>
        <p className="text-sm leading-relaxed whitespace-pre-wrap my-3">{d.body}</p>
        <button className={button} onClick={()=>{select([]);setEdit(edit===d.id?"":d.id)}} disabled={editing&&edit!==d.id}>{edit===d.id?"Close editor":"Edit or remove"}</button>
        {edit===d.id&&<ul><QueueCard key={d.subject+d.body} item={d} tab="drafts" canApprove={false} expanded/></ul>}
      </article>)}</div>
  </fieldset>
}
