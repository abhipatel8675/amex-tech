"use client";
import {useState, useTransition} from "react";
import {mailbox, emailBody, senderName, validMessage, type Voice} from "@/lib/prospects/buyerMail";
import {markSent,buyerMailOptions,sendBuyerEmail} from "@/app/dashboard/prospecting/actions";

type Props={isDev:boolean;id:string;version:string;recipient:string;mode?:Voice;subject:string;draft:string;done:(msg?:string)=>void};
export default function BuyerEmail(p:Props){
  const [open,setOpen]=useState(false);
  const [version,setVersion]=useState("");
  const [mode,setMode]=useState<Voice>(p.mode??"company");
  const [subject,setSubject]=useState("");
  const [body,setBody]=useState("");
  const [error,setError]=useState("");
  const [pending,start]=useTransition();
  const [submitted,setSubmitted]=useState(false);
  const [gmail,setGmail]=useState("");
  const [company,setCompany]=useState<boolean|null>(null);
  const locked=!!p.mode;
  if(!open)return <button type="button" onClick={()=>{
    setCompany(null);void buyerMailOptions().then(r=>{setGmail(r.gmail);setCompany(r.company)}).catch(()=>setError("Unable to check mailbox settings. Close and retry."));
    setSubject(p.subject);setBody(emailBody(p.draft,mode));setVersion(p.version);setOpen(true);setError("");
  }} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Review email · {p.recipient}</button>;
  return <div className="basis-full rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm space-y-3">
    <strong>Review email to {p.recipient}</strong>
    <p>From {senderName(mode)} {mode==="company"?mailbox:gmail||"· personal Gmail"}</p>
    {!locked && <div className="flex flex-wrap gap-2">{(["individual","company"] as const).map(v=>
      <button type="button" key={v} aria-pressed={mode===v} disabled={pending||submitted} onClick={()=>{
        if(v!==mode && (body===emailBody(p.draft,mode)||window.confirm("Replace the edited body with the other version?"))){setMode(v);setBody(emailBody(p.draft,v));}
      }} className={"rounded-lg border px-3 py-2 "+(mode===v?"bg-slate-900 text-white":"bg-white")}>{senderName(v)}</button>)}</div>}
    <label className="block">Subject<input disabled={pending||submitted} value={subject} onChange={e=>setSubject(e.target.value)} maxLength={140} className="mt-1 block w-full rounded-lg border bg-white p-2"/></label>
    <label className="block">Message<textarea disabled={pending||submitted} value={body} onChange={e=>setBody(e.target.value)} rows={8} maxLength={2000} className="mt-1 block w-full rounded-lg border bg-white p-2"/></label>
    <p>Check the original post, eligibility and recipient. {mode==="company"?company===null?"Checking sender…":company?"Send email now sends one message from the shared mailbox.":"Direct sending is unavailable. Choose the Amex contact address in your mail app and return here to confirm after sending.":"Send in Gmail, then return here to confirm."}</p>
    {mode==="individual" && <p>Only Abhi should send this. Confirm the From address in Gmail. Opening a draft does not mark it sent.</p>}
    {version!==p.version && <p role="alert">This request changed. Close and review again.</p>}
    {error && <p role="alert" className="text-red-800">{error}</p>}
    <div className="flex gap-3">
      {company===null ? null : mode==="individual" || !company ? (p.isDev || mode==="company" ? <>
        {version===p.version && validMessage(subject,body,mode) && (mode==="company"?<a className="underline" href={"mailto:"+encodeURIComponent(p.recipient).replace("%40","@")+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body)}>Open mail app</a>:<a className="underline" target="_blank" rel="noreferrer" href={"https://mail.google.com/mail/?"+new URLSearchParams({view:"cm",fs:"1",to:p.recipient,su:subject,body,...(gmail?{authuser:gmail}:{})})}>Open Gmail draft</a>)}
        <button type="button" disabled={pending||version!==p.version||!validMessage(subject,body,mode)} onClick={()=>{if(window.confirm("Already sent this email from the correct mailbox?"))start(async()=>{
          const r=await markSent(p.id,body);
          if(r.error)setError(r.error);else p.done("Marked email as sent");
        })}}>I sent this email</button>
      </> : <p>Ready for Abhi to review in his account.</p>) :
      <button type="button" disabled={pending||submitted||version!==p.version||!validMessage(subject,body,mode)} onClick={()=>start(async()=>{
        setError("");
        try {
          const r=await sendBuyerEmail(p.id,version,p.recipient,mode,subject,body);
          if(r.error){setError(r.error);return;}
          setSubmitted(true);p.done("Email accepted by Zoho · moved to Sent");
        }catch{setError("Could not confirm delivery. Check the shared mailbox before trying again.");}
      })} className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:opacity-50">{submitted?"Accepted":pending?"Sending…":"Send email now"}</button>}
      <button type="button" disabled={pending} onClick={()=>setOpen(false)}>Cancel</button>
    </div>
  </div>;
}
