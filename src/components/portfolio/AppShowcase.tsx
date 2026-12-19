"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gamepad2, Play, Smartphone } from "lucide-react";
import s from "./app-showcase.module.css";
import { IpoPreview, NotaryPreview } from "./MobileAppPreviews";
import { IPO_SKY_PAGE, IPO_SKY_PLAY_URL } from "@/data/apps";

const fairPourUrl = "/demos/fairpour/index.html";
const apps = [
  { id: "ipo", name: "IPO Sky", category: "Finance", copy: "Browse a sample IPO calendar, see a company’s issue details, and save it to your watchlist." },
  { id: "notary", name: "AttestBook", category: "Business", copy: "Walk through an example notarial act and see how it appears in a digital journal." },
  { id: "game", name: "FairPour", category: "Puzzle game", copy: "Try FairPour in your browser or play all 500 puzzles offline on Android. Pour matching colors into the same bottle, one move at a time." },
] as const;
type AppId = typeof apps[number]["id"];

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

function subscribeToHashChange(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}

export default function AppShowcase() {
  const hash = useSyncExternalStore(subscribeToHashChange, () => window.location.hash, () => "");
  const [choice, setChoice] = useState<{ app: AppId; hash: string }>();
  const active = choice?.hash === hash ? choice.app : hash === "#fairpour" ? "game" : hash === "#attestbook-demo" ? "notary" : "ipo";
  const selected = apps.find((app) => app.id === active) ?? apps[0];

  function selectApp(app: AppId) {
    if (app === "game") {
      window.history.replaceState(null, "", "#fairpour");
    } else if (hash === "#fairpour" || (hash === "#attestbook-demo" && app !== "notary")) {
      window.history.replaceState(null, "", "#mobile-portfolio");
    }
    setChoice({ app, hash: window.location.hash });
  }
  return (
    <section id="mobile-portfolio" className={s.showcase} aria-labelledby="mobile-portfolio-title">
      <div className={s.wrap} data-app={active}>
        <div id="attestbook-demo" className={s.copy}>
          <div id="fairpour" className={s.anchor} />
          <p className={s.kicker}><Smartphone size={16} aria-hidden="true" /> Mobile app and game portfolio</p>
          <h2 id="mobile-portfolio-title">Try our apps <em>in your browser.</em></h2>
          <div className={s.apps} role="group" aria-label="Choose a mobile app">
            {apps.map(({ id, name, category }) => (
              <button type="button" key={id} aria-pressed={active === id} onClick={() => selectApp(id)}>
                {id === "game" ? <Gamepad2 size={19} aria-hidden="true" /> : <Smartphone size={19} aria-hidden="true" />}
                <span><strong>{name}</strong><small>{category}</small></span>
              </button>
            ))}
          </div>
        </div>
        <div className={s.details}>
          <p className={s.description}>{selected.copy}</p>
          <div className={s.links}>
            {active === "ipo" && <a href={IPO_SKY_PLAY_URL} target="_blank" rel="noopener noreferrer">IPO Sky on Google Play <ArrowUpRight size={17} aria-hidden="true" /></a>}
            {active === "ipo" && <Link href={IPO_SKY_PAGE}>About IPO Sky <ArrowUpRight size={17} aria-hidden="true" /></Link>}
            {active === "game" && <a className={s.install} href="https://play.google.com/store/apps/details?id=com.amextech.fairpour" target="_blank" rel="noopener noreferrer">Get it on Google Play <ArrowUpRight size={17} aria-hidden="true" /></a>}
            {active === "game" && <a href={fairPourUrl} target="_blank" rel="noopener noreferrer">Open FairPour full screen <ArrowUpRight size={17} aria-hidden="true" /></a>}
            <Link href="/contact?service=Mobile+App+Development#start-project">Discuss a mobile app <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          {active === "game" && (
            <figure className={s.trailer}>
              <video controls playsInline preload="none" poster="/images/app-showcase/fairpour-cover.png"
                aria-label="FairPour gameplay trailer with music and game sounds"
                src="/images/app-showcase/fairpour-trailer.mp4" />
              <figcaption>
                <span>Gameplay trailer · 0:29</span>
                <a href="https://www.youtube.com/watch?v=wsAFMvcfNS0" target="_blank" rel="noopener noreferrer">
                  Watch on YouTube <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          )}
          {active === "ipo" && (
            <a className={s.ipoShot} href="/images/app-showcase/ipo-sky.webp" target="_blank" rel="noopener noreferrer">
              <Image src="/images/app-showcase/ipo-sky.webp" alt="" width={42} height={66} /> View an IPO Sky app screenshot <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className={s.phone} data-portfolio-phone aria-label={`${selected.name} phone preview`}>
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
