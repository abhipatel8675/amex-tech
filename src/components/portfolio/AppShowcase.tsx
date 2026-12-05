"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bookmark, BookOpen, Gamepad2, Play, Plus, Smartphone } from "lucide-react";
import s from "./app-showcase.module.css";

const playUrl = "https://play.google.com/store/apps/details?id=com.iposky.app";
const fairPourUrl = "/demos/fairpour/index.html";
const apps = [
  { id: "ipo", name: "IPO Sky", category: "Finance", copy: "Browse a sample IPO calendar, see a company’s issue details, and save it to your watchlist." },
  { id: "notary", name: "AttestBook", category: "Business", copy: "Walk through an example notarial act and see how it appears in a digital journal." },
  { id: "game", name: "FairPour", category: "Puzzle game", copy: "Play Amex’s water-sort game in your browser. Tap a bottle to pick it up, then pour into a matching or empty bottle." },
] as const;
type AppId = typeof apps[number]["id"];

const exampleIpos = [
  { id: "harbor", name: "Harbor Robotics", type: "Mainboard", date: "12–14 Jan", price: "₹180–190", lot: "70 shares" },
  { id: "cedar", name: "Cedar Solar", type: "SME", date: "17–19 Jan", price: "₹80–84", lot: "1,600 shares" },
  { id: "maple", name: "Maple Digital", type: "Mainboard", date: "22–24 Jan", price: "₹110–116", lot: "125 shares" },
];

function IpoPreview() {
  const [saved, setSaved] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [selection, setSelection] = useState(exampleIpos[0].id);
  const items = showSaved ? exampleIpos.filter(({ id }) => saved.includes(id)) : exampleIpos;
  const chosen = items.find(({ id }) => id === selection) ?? items[0];

  return (
    <div className={`${s.appScreen} ${s.ipo}`}>
      <p className={s.appLabel}>Sample data</p>
      <h3>IPO Sky</h3>
      <div className={s.screenTabs} role="group" aria-label="IPO Sky views">
        <button type="button" aria-pressed={!showSaved} onClick={() => setShowSaved(false)}>Upcoming</button>
        <button type="button" aria-pressed={showSaved} onClick={() => setShowSaved(true)}>Saved ({saved.length})</button>
      </div>
      <div className={s.itemList} aria-label="IPO examples">
        {items.map(({ id, name, type, date }) => (
          <button type="button" key={id} aria-pressed={chosen?.id === id} onClick={() => setSelection(id)}>
            <span><strong>{name}</strong><small>{type}</small></span>
            <span>{date}</span>
          </button>
        ))}
        {items.length === 0 && <p>Save an example IPO to put it on your watchlist.</p>}
      </div>
      {chosen && (
        <div className={s.summary} aria-live="polite">
          <strong>{chosen.name}</strong>
          <dl>
            <div><dt>Price band</dt><dd>{chosen.price}</dd></div>
            <div><dt>Lot size</dt><dd>{chosen.lot}</dd></div>
          </dl>
          <button type="button" className={s.screenAction} aria-pressed={saved.includes(chosen.id)} onClick={() => setSaved((list) => list.includes(chosen.id) ? list.filter((id) => id !== chosen.id) : [...list, chosen.id])}>
            <Bookmark size={16} aria-hidden="true" /> {saved.includes(chosen.id) ? "Remove from watchlist" : "Save to watchlist"}
          </button>
        </div>
      )}
    </div>
  );
}

const sampleActs = ["Acknowledgment", "Jurat", "Oath or affirmation"] as const;

function NotaryPreview() {
  const selectId = useId();
  const [act, setAct] = useState<string>(sampleActs[0]);
  const [entries, setEntries] = useState<string[]>([]);
  return (
    <div className={`${s.appScreen} ${s.notary}`}>
      <p className={s.appLabel}>Practice journal · Sample data</p>
      <div className={s.appHeading}>
        <Image src="/images/app-showcase/attestbook-icon.webp" alt="" width={36} height={36} />
        <h3>AttestBook</h3>
      </div>
      <div className={s.summary}>
        <strong>New sample entry</strong>
        <label htmlFor={selectId}>Notarial act</label>
        <select id={selectId} value={act} onChange={(event) => setAct(event.target.value)}>
          {sampleActs.map((item) => <option key={item}>{item}</option>)}
        </select>
        <p>Signer: Sample signer<br />Document: Example document</p>
        <button type="button" className={s.screenAction} onClick={() => setEntries((list) => [act, ...list].slice(0, 4))}>
          <Plus size={17} aria-hidden="true" /> Add sample entry
        </button>
      </div>
      <div className={s.journal} aria-live="polite">
        <strong>Journal</strong>
        {entries.length ? (
          <ol className={s.itemList}>
            {entries.map((label, index) => <li key={index}><BookOpen size={16} aria-hidden="true" /><span>{label}<small>Sample signer</small></span></li>)}
          </ol>
        ) : <p>Add a sample entry to see how it appears here.</p>}
      </div>
    </div>
  );
}

function FairPourPreview() {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return <iframe className={s.gameFrame} title="Play FairPour inside the phone" src={fairPourUrl} sandbox="allow-scripts" />;
  }
  return (
    <div className={s.gamePoster}>
      <Image src="/images/app-showcase/fairpour-game.webp" fill sizes="350px" alt="FairPour gameplay with colored bottles and an animated companion" />
      <button type="button" onClick={() => setPlaying(true)} className={s.play}>
        <Play size={18} aria-hidden="true" /> Play FairPour
      </button>
    </div>
  );
}

export default function AppShowcase() {
  const [active, setActive] = useState<AppId>("ipo");
  const selected = apps.find((app) => app.id === active) ?? apps[0];
  return (
    <section id="mobile-portfolio" className={s.showcase} aria-labelledby="mobile-portfolio-title">
      <div className={s.wrap}>
        <div className={s.copy}>
          <p className={s.kicker}><Smartphone size={16} aria-hidden="true" /> Mobile app and game portfolio</p>
          <h2 id="mobile-portfolio-title">Try our apps <em>in your browser.</em></h2>
          <div className={s.apps} role="group" aria-label="Choose a mobile app">
            {apps.map(({ id, name, category }) => (
              <button type="button" key={id} aria-pressed={active === id} onClick={() => setActive(id)}>
                {id === "game" ? <Gamepad2 size={19} aria-hidden="true" /> : <Smartphone size={19} aria-hidden="true" />}
                <span><strong>{name}</strong><small>{category}</small></span>
              </button>
            ))}
          </div>
          <p className={s.description}>{selected.copy}</p>
          <div className={s.links}>
            {active === "ipo" && <a href={playUrl} target="_blank" rel="noopener noreferrer">IPO Sky on Google Play <ArrowUpRight size={17} aria-hidden="true" /></a>}
            {active === "game" && <a href={fairPourUrl} target="_blank" rel="noopener noreferrer">Open FairPour full screen <ArrowUpRight size={17} aria-hidden="true" /></a>}
            <Link href="/contact?service=Mobile+App+Development#start-project">Discuss a mobile app <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          {active === "game" && (
            <div className={s.thumbnails}>
              <Image src="/images/app-showcase/fairpour-home.webp" alt="FairPour campaign and puzzle menu" width={95} height={140} />
              <Image src="/images/app-showcase/fairpour-game.webp" alt="FairPour playing board and water-sort controls" width={95} height={140} />
            </div>
          )}
          {active === "ipo" && (
            <a className={s.ipoShot} href="/images/app-showcase/ipo-sky.webp" target="_blank" rel="noopener noreferrer">
              <Image src="/images/app-showcase/ipo-sky.webp" alt="" width={42} height={66} /> View an IPO Sky app screenshot <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className={s.phone} aria-label={`${selected.name} phone preview`}>
          <div className={s.phoneTop} aria-hidden="true"><span /></div>
          <div className={s.screen}>
            {active === "ipo" && <IpoPreview />}
            {active === "notary" && <NotaryPreview />}
            {active === "game" && <FairPourPreview />}
          </div>
          <div className={s.phoneBottom} aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  );
}
