import { FairPourPreview } from "./FairPourPreview";
import { ArrowUpRight } from "lucide-react";
import s from "./app-showcase.module.css";

export function FairPourTrailer() {
  return (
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
  );
}

export function FairPourFeature() {
  return (
    <section id="fairpour-trailer" className={s.feature} aria-labelledby="fairpour-heading">
      <div className={s.featureInner}>
        <div className={s.featureHeader}>
          <div>
            <p className={s.kicker}>Our Own Product</p>
            <h2 id="fairpour-heading">FairPour</h2>
            <p>Sort colors across 500 offline puzzles. No ads, unlimited undo.</p>
          </div>
          <div className={s.links}>
            <a className={s.install} href={FAIRPOUR_PLAY} target="_blank" rel="noopener noreferrer">
              Get it on Google Play <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="/demos/fairpour/index.html?v=1.0.3-4" target="_blank" rel="noopener noreferrer">
              Open full screen <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={s.phone} role="group" aria-label="FairPour phone demo">
          <div className={s.phoneTop} aria-hidden="true"><span /></div>
          <div className={s.screen}><FairPourPreview /></div>
          <div className={s.phoneBottom} aria-hidden="true"><span /></div>
        </div>
        <FairPourTrailer />
      </div>
    </section>
  );
}

export const FAIRPOUR_PLAY = "https://play.google.com/store/apps/details?id=com.amextech.fairpour";
