import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/access";
import { leadsDb } from "@/lib/leads";
import { loadSettings } from "@/lib/prospects/engine";
import { verifyApify, apifyEnabled, apifyConfigured, redditConfigured, xConfigured, officialX } from "@/lib/prospects/sources";
import { AUTO_SOURCES } from "@/lib/prospects/types";

export default async function SourcesHub(){
  const user=await currentUser();
  if(!user) redirect("/login");
  if(user.role==="client") redirect("/dashboard/client");
  const admin=user.role==="dev";
  const db=leadsDb();
  const settings=db?await loadSettings(db):null;
  const feed="/dashboard/sales";
  const channels={
    x:["X / Twitter",officialX()?xConfigured():apifyConfigured(),officialX()?"Official recent search. Set the spending limit in X.":"Apify selected. Official recent search is available with a developer account."],
    reddit:["Reddit",redditConfigured(),"Commercial approval and OAuth credentials required. Check community rules before replying."],
    bluesky:["Bluesky",true,"Search public posts for requests for help."],
    hn:["Hacker News",true,"Find public hiring and project discussions."],
    jobs:["Job boards",true,"Selected Ashby, Lever, Greenhouse and SmartRecruiters employers, Workable, Arbeitnow, RemoteJobs.org (72+ hour delay), Freelancer Contests (prize competitions), WordPress Jobs, Jobicy, Himalayas, We Work Remotely, Remotive and RemoteOK."],
    linkedin:["LinkedIn",apifyConfigured(),"Check provider permissions before enabling. You can also save public links manually."]
  } as const;
  const runs=await Promise.all(AUTO_SOURCES.map(async source=>{
    if(!db)return null;
    const {data}=await db.from("prospect_runs").select("created_at,status,kept").eq("source",source).order("created_at",{ascending:false}).limit(1).maybeSingle();
    return data;
  }));
  const actions=admin?[
    ["SAM.gov","Federal contract opportunities","Open the official search. Automatic import requires an API key.","https://sam.gov/opportunities"],
    ["Cold leads","Find businesses","Daily US home services research. Check the public contact and fit.","/dashboard/dev/cold-leads?f=research"],
    ["Review emails","Approve a batch","Read up to 10 messages together. Only approved drafts can be scheduled.","/dashboard/dev/queue?tab=drafts"],
    ["Inquiries","Follow up","Check website forms, bookings and email replies. Search by campaign.","/dashboard/dev/leads"]
  ]:[
    ["Buyer requests","Find a request","Check the original post and whether it is still open.",feed],
    ["Playbook","Prepare a reply","Check the team guidance before replying on the original platform.","/dashboard/sales/playbook"]
  ];
  return <main className="max-w-6xl mx-auto px-4 sm:px-7 py-8 space-y-7">
    <header className="bg-slate-950 text-white rounded-3xl p-6 sm:p-9">
      <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Amex Technology · Sales</p>
      <h1 className="text-3xl font-semibold mt-2">Lead sources</h1>
      <div className="grid md:grid-cols-3 mt-6 gap-3">{actions.map(([label,title,desc,url],idx)=>
        <Link className="p-4 rounded-xl bg-white/10 hover:bg-white/15 transition-colors" key={url} href={url}>
          <p className="text-amber-300 text-xs font-semibold">0{idx+1} · {label} ↗</p>
          <h2 className="font-semibold my-2">{title}</h2><p className="text-sm text-slate-300">{desc}</p>
        </Link>)}</div>
    </header>
    <section><div className="flex flex-wrap items-baseline gap-4 mb-3"><h2 className="text-xl font-bold">Social searches</h2>
      {!admin&&<Link href={feed} className="underline text-sm">Open feed</Link>}
      {admin&&<Link href="/dashboard/dev/prospecting/settings" className="underline text-sm">Manage searches</Link>}</div>
      {admin&&<p className="mb-3 text-sm">Apify · {await verifyApify()}</p>}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">{AUTO_SOURCES.map((key,i)=>{
        const [label,ready,desc]=channels[key], run=runs[i];
        const status=!settings?"Unavailable":!settings[key].enabled?"Off":!ready?"Setup needed":(key==="linkedin"||(key==="x"&&!officialX()))&&!apifyEnabled(key)?"Paused · approval required":!run?"Awaiting first run":run.status==="failed"?"Check connection":run.status==="running"?"Running":"Last run recorded";
        return <article className="rounded-2xl bg-white p-5 border border-slate-200" key={key}>
          <div className="flex flex-wrap justify-between gap-2"><h3 className="font-semibold">{label}</h3><span className="bg-slate-100 rounded-full px-2 py-1 text-xs">{status}</span></div>
          <p className="text-sm text-slate-600 my-3">{desc}</p>
          {admin&&key==="linkedin"&&<Link href="/dashboard/dev/linkedin" className="mb-2 inline-block text-sm underline">Open LinkedIn leads</Link>}
          {run&&<p className="text-xs text-slate-600">{new Date(run.created_at).toLocaleString("en-US",{timeZone:"America/Los_Angeles"})} PT · {run.status} · {run.kept??0} saved</p>}
        </article>
      })}<article className="rounded-2xl bg-white p-5 border border-slate-200">
          <h3 className="font-semibold">Freelancer.com · Active projects</h3>
          <p className="my-3 text-sm">Worldwide service searches every 15 minutes. Review proposals here and place bids on Freelancer.</p>
          <Link className="underline" href={admin ? "/dashboard/dev/pipeline" : "/dashboard/sales#freelancer"}>View projects</Link>
        </article><article className="rounded-2xl bg-white p-5 border border-slate-200">
          <h3 className="font-semibold">Craigslist · Saved links</h3>
          <p className="my-3 text-sm">Open current local searches and track team bookmarks. No automatic imports.</p>
          <Link className="underline" href={admin ? "/dashboard/dev/pipeline/craigslist" : "/dashboard/sales#craigslist"}>Open Craigslist list</Link>
        </article></div>
    </section>
    <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
      <h2 className="font-semibold text-lg">Upwork and Fiverr · manual review</h2>
      <p className="text-sm text-slate-600">Save a permitted public link for your team. Keep proposals, messages and payments on the original platform. These accounts are not connected.</p>
      <div className="flex gap-4 flex-wrap text-sm font-semibold underline"><Link href="/dashboard/sales/add">Save opportunity</Link><a href="https://www.upwork.com/nx/find-work/" target="_blank" rel="noreferrer">Upwork ↗</a><a href="https://www.fiverr.com/" target="_blank" rel="noreferrer">Fiverr ↗</a></div>
    </section>
    {admin&&<section className="rounded-2xl bg-amber-50 p-5">
      <h2 className="font-semibold">Website campaign tracking</h2>
      <p className="text-sm my-2">Link directly to the contact page. Change the source and campaign for each channel. Search the same name in Inquiries after a submission.</p>
      <code className="text-xs break-all">https://amextechnology.com/contact?utm_source=google&amp;utm_medium=cpc&amp;utm_campaign=california</code>
    </section>}
  </main>
}
