"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, BarChart3, Bell, Bookmark, CalendarDays, ChartNoAxesColumn, CircleDollarSign, Rocket, Search, Settings, SlidersHorizontal, TrendingUp } from "lucide-react";
import s from "./mobile-app-previews.module.css";

const offers = [
  { id: "harbor", name: "Harbor Robotics", type: "Mainboard", stage: "Current", status: "Open · closes 14 Jan", date: "12–14 Jan", price: "₹180–₹190", lot: "70", size: "₹420 Cr", gmp: "₹24 (+12.6%)", allotment: "17 Jan", listing: "19 Jan" },
  { id: "cedar", name: "Cedar Solar", type: "SME", stage: "Current", status: "Open · closes 16 Jan", date: "13–16 Jan", price: "₹80–₹84", lot: "1,600", size: "₹42 Cr", gmp: "₹8 (+9.5%)", allotment: "19 Jan", listing: "21 Jan" },
  { id: "maple", name: "Maple Digital", type: "Mainboard", stage: "Upcoming", status: "Opens 22 Jan", date: "22–24 Jan", price: "₹110–₹116", lot: "125", size: "₹310 Cr", gmp: "TBA", allotment: "TBA", listing: "TBA" },
  { id: "rowan", name: "Rowan Foods", type: "Mainboard", stage: "Past", status: "Listed 8 Jan", date: "2–4 Jan", price: "₹105–₹112", lot: "100", size: "₹148 Cr", gmp: "—", allotment: "6 Jan", listing: "8 Jan" },
] as const;

type Offer = typeof offers[number];
const stages = ["Current", "Upcoming", "Past"] as const;
const boards = ["Mainboard", "SME"] as const;

function OfferFacts({ offer }: { offer: Offer }) {
  const facts = [
    { icon: CalendarDays, name: "Date", value: offer.date },
    { icon: CircleDollarSign, name: "Price", value: offer.price, note: ` (${offer.lot} × 1 lot)` },
    { icon: ChartNoAxesColumn, name: "Issue Size", value: offer.size },
    { icon: TrendingUp, name: "GMP (Rumors)", value: offer.gmp, accent: true },
    { icon: CalendarDays, name: "Allotment Date", value: offer.allotment },
    { icon: Rocket, name: "Listing Date", value: offer.listing },
  ];
  return (
    <dl className={s.facts}>
      {facts.map(({ icon: Icon, name, value, note, accent }) => (
        <div key={name}>
          <dt><Icon size={15} aria-hidden="true" />{name}</dt>
          <dd className={accent ? s.gmp : undefined}>{value}{note && <small>{note}</small>}</dd>
        </div>
      ))}
    </dl>
  );
}

export function IpoPreview() {
  const [section, setSection] = useState<"IPO" | "Saved" | "Settings">("IPO");
  const [stage, setStage] = useState<typeof stages[number]>("Current");
  const [types, setTypes] = useState<readonly string[]>(boards);
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Offer | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [reminders, setReminders] = useState(false);
  const [sortByName, setSortByName] = useState(false);

  function show(next: typeof section) {
    setSection(next);
    setSelected(null);
    setShowSearch(false);
    setQuery("");
    setReminders(false);
  }

  function toggleSaved(id: string) {
    setSaved((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  }

  const visible = offers.filter((offer) => {
    const matches = section === "Saved" ? saved.includes(offer.id) : offer.stage === stage && types.includes(offer.type);
    return matches && offer.name.toLowerCase().includes(query.toLowerCase().trim());
  });
  if (sortByName) visible.sort((first, second) => first.name.localeCompare(second.name));

  return (
    <section className={`${s.workspace} ${s.ipo}`} aria-label="IPO Sky sample app">
      <header className={s.bar}>
        {selected ? (
          <button type="button" className={s.iconButton} aria-label="Back to IPOs" onClick={() => setSelected(null)}><ArrowLeft size={21} aria-hidden="true" /></button>
        ) : (
          <Image src="/images/app-showcase/ipo-sky-logo.webp" alt="IPO Sky" width={50} height={44} />
        )}
        {selected ? <strong>{selected.name}</strong> : section !== "IPO" && <strong>{section}</strong>}
        <div className={s.barActions}>
          {section === "IPO" && !selected && (
            <button type="button" className={s.iconButton} aria-label="Search IPOs" aria-expanded={showSearch} onClick={() => { setShowSearch(!showSearch); setQuery(""); }}><Search size={20} aria-hidden="true" /></button>
          )}
          <button type="button" className={s.iconButton} aria-label="Reminders" aria-expanded={reminders} onClick={() => setReminders(!reminders)}><Bell size={20} aria-hidden="true" /></button>
        </div>
      </header>
      {section === "IPO" && !selected && (
        <>
          <div className={s.segments} role="group" aria-label="IPO status">
            {stages.map((item) => (
              <button type="button" key={item} aria-pressed={stage === item} onClick={() => setStage(item)}>{item}</button>
            ))}
          </div>
          <div className={s.boardFilters} role="group" aria-label="Board filters">
            {boards.map((board) => <label key={board}><input type="checkbox" checked={types.includes(board)} onChange={() => setTypes((list) => list.includes(board) ? list.filter((item) => item !== board) : [...list, board])} />{board}</label>)}
            <button type="button" aria-label="Sort IPOs by name" aria-pressed={sortByName} onClick={() => setSortByName(!sortByName)}><SlidersHorizontal size={15} aria-hidden="true" /> Sort</button>
          </div>
        </>
      )}
      <div key={selected?.id ?? `${section}-${stage}`} className={s.body} tabIndex={0} aria-label="IPO Sky screen content">
        <p className={s.sample}>Sample data</p>
        {showSearch && <input className={s.fieldInput} aria-label="Search IPO names" placeholder="Search IPOs" value={query} onChange={(event) => setQuery(event.target.value)} />}
        {reminders && <p className={s.notice}>The sample portfolio has no scheduled reminders.</p>}
        {section === "Settings" ? (
          <div className={s.offer}>
            <h3>IPO Sky</h3>
            <p>This sample uses the app’s light theme. Get the app for live data, notifications, and settings.</p>
          </div>
        ) : (
          (selected ? [selected] : visible).map((offer) => (
            <article className={s.offer} key={offer.id}>
              <div className={s.offerMeta}>
                <span>{offer.type}</span>
                <button className={s.iconButton} type="button" aria-label={`${saved.includes(offer.id) ? "Remove" : "Save"} ${offer.name}`} aria-pressed={saved.includes(offer.id)} onClick={() => toggleSaved(offer.id)}>
                  <Bookmark size={18} fill={saved.includes(offer.id) ? "currentColor" : "none"} aria-hidden="true" />
                </button>
              </div>
              <div className={s.offerHeading}>
                <button type="button" disabled={!!selected} onClick={() => setSelected(offer)}>{offer.name}</button>
                <span>{offer.status}</span>
              </div>
              <OfferFacts offer={offer} />
            </article>
          ))
        )}
        {section !== "Settings" && !selected && visible.length === 0 && (
          <p className={s.notice}>{section === "Saved" ? "No saved IPOs yet. Tap a bookmark to save an IPO." : "No sample IPOs match these filters."}</p>
        )}
      </div>
      <nav className={s.bottom} aria-label="IPO Sky navigation">
        {([{ name: "IPO", icon: BarChart3 }, { name: "Saved", icon: Bookmark }, { name: "Settings", icon: Settings }] as const).map(({ name, icon: Icon }) => (
          <button key={name} type="button" aria-pressed={section === name} onClick={() => show(name)}><Icon size={21} aria-hidden="true" />{name}</button>
        ))}
      </nav>
    </section>
  );
}
