"use client";
import {useState,useEffect} from "react";
import {liveFreelancer} from "@/app/dashboard/prospecting/actions";
import {buyerReply} from "@/lib/prospects/proposal";
import {terms} from "@/lib/prospects/freelancer";

export default function FreelancerProjects(){
  const [open,setOpen]=useState(false);
  const [data,setData]=useState<Awaited<ReturnType<typeof liveFreelancer>>>();
  const [failed,setFailed]=useState(false);
  const [term,setTerm]=useState("");
  const [limit,setLimit]=useState(10);
  const [copy,setCopy]=useState("");
  useEffect(()=>{
    const sync=()=>setOpen(location.hash==="#freelancer");
    sync();window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[]);
  useEffect(()=>{
    if(!open)return;
    let cancelled=false;
    async function load(){
      try{
        const next=await liveFreelancer();
        if(!cancelled){setData(next);setFailed(next.failed===next.total);}
      }catch{if(!cancelled)setFailed(true);}
    }
    void load();
    const timer=setInterval(load,300000);
    return ()=>{cancelled=true;clearInterval(timer);};
  },[open]);
  const rows=data?.items.filter(p=>!term||p.topics.includes(term))??[];
  return <section id="freelancer" className="mb-4 rounded-xl border border-slate-200 bg-white text-sm">
    <a className="flex justify-between p-4 font-semibold text-slate-900" href={open?"#requests":"#freelancer"} aria-expanded={open}
      onClick={()=>setOpen(!open)}>Freelancer.com · Latest projects <span>{open?"Close":"View projects ↗"}</span></a>
    {open&&<div className="px-4 pb-4">
      <p>Worldwide · Last 24 hours · Checks every 15 minutes. Review and bid on Freelancer. Draft edits last only while this project stays open.</p>
      <select className="my-3 border p-2 rounded-lg" value={term} aria-label="Freelancer search" onChange={e=>{setTerm(e.target.value);setLimit(10);}}>
        <option value="">All searches</option>{terms.map(t=><option key={t}>{t}</option>)}
      </select>
      <p role="status">{failed?"Freelancer unavailable. Retrying automatically.":!data?"Checking active projects…":
        rows.length+" projects · Checked "+new Date(data.checked).toLocaleString()+(data.failed?" · "+data.failed+" searches unavailable":"")}</p>
      {!failed&&rows.slice(0,limit).map(p=>{
        const draft=buyerReply(p.title+"\n"+p.brief,[],true)?.body;
        return <article key={p.id} className="py-4 border-t mt-2 space-y-2">
          <p className="text-slate-600">{new Date(p.posted).toLocaleString()} · {p.budget||"See budget on Freelancer"}</p>
          <h3 className="font-semibold text-base">{p.title}</h3>
          <p>{p.brief}</p>
          {draft&&<details><summary className="cursor-pointer font-medium">Review suggested proposal</summary>
            <textarea className="w-full border p-2 rounded-lg" aria-label={"Proposal for "+p.title} rows={7} defaultValue={draft}/>
            <button className="underline" onClick={async e=>{
              const value=e.currentTarget.parentElement?.querySelector("textarea")?.value;
              if(value)try{await navigator.clipboard.writeText(value);setCopy(String(p.id));}catch{setCopy("error"+p.id);}
            }}>{copy===String(p.id)?"Copied":copy==="error"+p.id?"Select the text and copy manually":"Copy proposal"}</button>
          </details>}
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-block text-blue-800 underline">Open project and bid on Freelancer ↗</a>
        </article>;
      })}
      {!failed&&rows.length>limit&&<button className="underline" onClick={()=>setLimit(limit+10)}>Show more projects</button>}
    </div>}
  </section>;
}
