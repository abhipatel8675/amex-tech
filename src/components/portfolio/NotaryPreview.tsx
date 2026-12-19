"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, Banknote, BookOpen, Car, CheckCircle2, ChevronRight, Flag, Gauge, House, LockKeyhole, Plus, Settings, SquarePen } from "lucide-react";
import s from "./notary.module.css";

const tabs = { Home: House, Journal: BookOpen, Mileage: Car, Settings };
type Tab = keyof typeof tabs;
const steps = ["Docs", "Signers", "Fees", "Sign", "Review"];
const acts = ["Acknowledgment", "Jurat", "Oath"];
const initial = [
  { id: 2, name: "Jordan Rivera", doc: "Deed of trust", act: acts[0], date: "Dec 5", fee: 25 },
  { id: 1, name: "Alex Chen", doc: "Affidavit", act: acts[1], date: "Nov 3", fee: 10 },
];
const money = (n: number) => "$" + n.toFixed(2);

export default function NotaryPreview() {
  const [tab, setTab] = useState<Tab>("Home");
  const [step, setStep] = useState(-1);
  const [selected, select] = useState<typeof initial[number] | null>(null);
  const [entries, setEntries] = useState(initial);
  const [act, setAct] = useState(acts[0]);
  const [query, setQuery] = useState("");
  const [range, setRange] = useState("All time");
  const [filter, setFilter] = useState("All types");
  const [signed, setSigned] = useState(false);
  const [extra, setExtra] = useState(false);
  const miles = extra ? 46.4 : 40.4;
  const month = entries.filter(item => item.date.startsWith("Dec"));
  const current = step >= 0 ? "New appointment" : selected ? "Entry details" : tab;
  const results = entries.filter(item =>
    (range === "All time" || range === "This year" || item.date.startsWith("Dec")) &&
    (filter === "All types" || filter === item.act) &&
    (item.name + " " + item.doc).toLowerCase().includes(query.trim().toLowerCase()));

  function showJournal() {
    setFilter("All types");
    setQuery("");
    setRange("All time");
    setTab("Journal");
  }
  function next() {
    if (step < 4) return setStep(step + 1);
    setEntries([{ id: entries[0].id + 1, name: "Morgan Lee", doc: "Power of attorney", act, date: "Dec 19", fee: 25 }, ...entries]);
    setStep(-1);
    showJournal();
  }
  function rows(items: typeof initial) {
    return items.map(item => <button type="button" key={item.id} className={s.card} onClick={() => select(item)}>
      <span className={s.row}><b>{item.name}</b><b>{money(item.fee)}</b></span>
      <small>{item.date}, 2026 · {item.doc}</small>
      {tab === "Home" ? <span className={s.tags}><span>1 doc</span><span>1 entry</span><em>Locked</em></span> :
        <span className={s.line}>#{item.id} · {item.act}<ChevronRight size={15}/></span>}
    </button>);
  }
  function choices(options: string[], value: string, update: (v: string) => void) {
    return <div className={s.choices}>{options.map(option =>
      <button type="button" key={option} aria-pressed={option === value} onClick={() => update(option)}>{option}</button>)}</div>;
  }
  return <section aria-label="AttestBook sample app" className={s.app}>
    <header>
      {step >= 0 || selected ? <button type="button" aria-label="Go back" onClick={() => selected ? select(null) : setStep(step - 1)}><ArrowLeft size={20}/></button> : null}
      {current === "Home" ? <span className={s.brand}>ATTEST<span>BOOK</span></span> : current}
      <Image src="/images/app-showcase/attestbook-seal.png" width={29} height={29} alt="" />
    </header>
    <div className={s.body} key={current + step} tabIndex={0} aria-label="AttestBook screen content">
      {current === "Home" && <>
        <div className={s.hero}>
          Good afternoon,<strong>Taylor</strong>Brooks Mobile Notary
          <div className={s.line}><div><b>Texas commission</b><small>No. 13579246 · expires Jun 30, 2029</small></div><em>924 days left</em></div>
        </div>
        <button type="button" className={s.gold} onClick={() => { setStep(0); setSigned(false); setAct(acts[0]); }}><Plus size={18}/> Start new appointment</button>
        <div className={s.label}>This month</div>
        <div className={s.stats}>
          <div><SquarePen/>{month.length}<small>Notarizations</small></div>
          <div><Banknote/>{money(month.reduce((n, e) => n + e.fee, 0))}<small>Fees</small></div>
          <div><Car/>{Math.round(miles)}<small>Miles</small></div>
        </div>
        <div className={s.label}>Recent appointments<button type="button" onClick={showJournal}>See all</button></div>
        {rows(entries.slice(0, 3))}
      </>}
      {current === "Journal" && <>
        <label>Search journal<input type="search" placeholder="Signer name or document" value={query} onChange={e => setQuery(e.target.value)}/></label>
        {choices(["All time", "Last 30 days", "This month", "This year"], range, setRange)}
        {choices(["All types", ...acts], filter, setFilter)}
        <small>{results.length} {results.length === 1 ? "entry" : "entries"}</small>{rows(results)}
      </>}
      {selected && <div className={s.card}><em>Locked</em><h3>#{selected.id} · {selected.name}</h3>{selected.doc} · {selected.act}<div className={s.line}>{selected.date}, 2026 <b>{money(selected.fee)}</b></div></div>}
      {current === "Mileage" && <>
        <div className={s.stats}><div><Car/>{miles}<small>Miles in 2026</small></div><div><Flag/>{extra ? 3 : 2}<small>Trips</small></div><div><Gauge/>{(miles / (extra ? 3 : 2)).toFixed(1)}<small>Avg per trip</small></div></div>
        <button type="button" className={s.gold} onClick={() => setExtra(!extra)}>{extra ? "Undo sample trip" : "+ Add trip"}</button>
        <div className={s.card}><div className={s.label}>Miles by month</div><div className={s.chart}>{"JFMAMJJASOND".split("").map((m,i)=><span key={i}>{m}</span>)}</div></div>
        <div className={s.label}>December · {extra ? 3 : 2} trips · {miles} mi</div>
        {extra && <div className={s.card}>Office → County clerk · 6 mi</div>}
        <div className={s.card}>Office → 1200 Main Street, Austin <small>Dec 5 · Loan signing · 12.4 mi</small></div>
        <div className={s.card}>Office → 88 River Road, Dallas <small>Dec 3 · Loan signing · 28 mi</small></div>
      </>}
      {current === "Settings" && <>
        <div className={s.hero}><strong>Taylor Brooks</strong>Brooks Mobile Notary</div>
        <div className={s.label}>Journal</div><div className={s.card}>Export journal PDF<div className={s.line}>Verify journal integrity</div></div>
        <div className={s.label}>Security + appearance</div><div className={s.card}>App lock<div className={s.line}>Theme <b>Light</b></div></div>
        <small>Sample profile. Export and device settings are available in the app.</small>
      </>}
      {step >= 0 && <>
        <div className={s.progress}>{steps.map((name,i) => <span key={name} data-active={i <= step}>{name}</span>)}</div>
        {step === 0 && <><div className={s.card}><small>Document 1</small><b>Power of attorney</b></div><b>Notarial act</b>{choices(acts, act, setAct)}</>}
        {step === 1 && <div className={s.card}><small>Signer 1</small><b>Morgan Lee</b><div className={s.line}>Driver’s license · TX · ••••5678</div></div>}
        {step === 2 && <div className={s.card}>Fee per notarization · $10.00<div className={s.line}>Travel fee · $15.00</div><div className={s.line}>Total <b>$25.00</b></div></div>}
        {step === 3 && <button type="button" className={s.card} onClick={() => setSigned(!signed)}>{signed ? "✓ Sample signature added" : "Add sample signature"}</button>}
        {step === 4 && <><em><CheckCircle2 size={15}/> Ready to save 1 journal entry</em><div className={s.card}><b>Morgan Lee</b>Power of attorney · {act}<div className={s.line}>Fees <b>$25.00</b></div></div></>}
        <small>This walkthrough uses fictional records. Changes reset when you reload.</small>
      </>}
    </div>
    {step >= 0 ? <footer><button type="button" onClick={() => setStep(step - 1)}>{step ? "Back" : "Cancel"}</button><button className={s.gold} type="button" onClick={next} disabled={step === 3 && !signed}>{step === 4 ? <><LockKeyhole size={14}/> Save and lock 1 entry</> : "Next: " + steps[step + 1]}</button></footer> :
      !selected && <nav aria-label="AttestBook navigation">{Object.entries(tabs).map(([name,Icon]) =>
        <button type="button" key={name} aria-pressed={tab === name} onClick={() => setTab(name as Tab)}><Icon size={19}/>{name}</button>)}</nav>}
  </section>;
}
