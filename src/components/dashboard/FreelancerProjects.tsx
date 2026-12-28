"use client";
import {useState,useEffect,useCallback,useImperativeHandle,useRef,type Ref} from "react";
import {liveFreelancer} from "@/app/dashboard/prospecting/actions";
import {buyerReply} from "@/lib/prospects/proposal";
import {companyFit} from "@/lib/prospects/companyFit.mjs";
import {terms} from "@/lib/prospects/freelancer";

export default function FreelancerProjects({ref}:{ref:Ref<()=>Promise<void>>}){

  const [data,setData]=useState<Awaited<ReturnType<typeof liveFreelancer>>>();
  const [failed,setFailed]=useState(false);
  const [term,setTerm]=useState("");
  const [limit,setLimit]=useState(10);
  const [copy,setCopy]=useState("");
  const sequence=useRef(0);
  const load=useCallback(async()=>{
    const current=++sequence.current;
    try{
      const next=await liveFreelancer();
      if(current!==sequence.current)return;
      const unavailable=next.failed===next.total;
      if(!unavailable)setData(next);
      setFailed(unavailable);
    }catch{if(current===sequence.current)setFailed(true);}
  },[]);
  useImperativeHandle(ref,()=>load,[load]);
  useEffect(()=>{
    const initial=setTimeout(load,0);
    const timer=setInterval(load,300000);
    return ()=>{clearTimeout(initial);clearInterval(timer);};
  },[load]);
  const rows=data?.items.filter(p=>companyFit(p.title+"\n"+p.brief,true) && (!term||p.topics.includes(term)))??[];
  return <section id="freelancer" className="mb-4 rounded-xl border border-slate-200 bg-white text-sm">
    <a className="flex justify-between p-4 font-semibold text-slate-900" href="#requests">Freelancer.com · Latest projects <span>Close</span></a>
    <div className="px-4 pb-4">
      <p>Worldwide · Last 24 hours · Checks every 15 minutes. Review and bid on Freelancer. Draft edits last only while this project stays open.</p>
      <select className="my-3 border p-2 rounded-lg" value={term} aria-label="Freelancer search" onChange={e=>{setTerm(e.target.value);setLimit(10);}}>
        <option value="">All searches</option>{terms.map(t=><option key={t}>{t}</option>)}
      </select>
      <p role="status">{failed?(data?"Refresh failed. Showing previous results. Retrying automatically.":"Freelancer unavailable. Retrying automatically."):!data?"Checking active projects…":
        rows.length+" projects · Checked "+new Date(data.checked).toLocaleString()+(data.failed?" · "+data.failed+" searches unavailable":"")}</p>
      {rows.slice(0,limit).map(p=>{
        const draft=buyerReply(p.title+"\n"+p.brief,[],true)?.body;
        return <article key={p.id} className="py-4 border-t mt-2 space-y-2">
          <p className="text-slate-600"><strong className="mr-2 text-blue-800">Freelancer.com</strong>{new Date(p.posted).toLocaleString()} · {p.budget||"See budget on Freelancer"}</p>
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
    </div>
  </section>;
}
