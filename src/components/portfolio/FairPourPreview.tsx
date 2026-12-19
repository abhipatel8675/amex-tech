"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import s from "./app-showcase.module.css";

export const fairPourUrl = "/demos/fairpour/index.html?v=1.0.3-4";

export function FairPourPreview() {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return <iframe className={s.gameFrame} title="Play FairPour inside the phone" src={fairPourUrl} sandbox="allow-scripts" />;
  }
  return (
    <div className={s.gamePoster}>
      <Image src="/images/app-showcase/fairpour-river.png" fill sizes="350px" alt="FairPour river map with puzzle levels along the trail" />
      <button type="button" onClick={() => setPlaying(true)} className={s.play}>
        <Play size={18} aria-hidden="true" /> Play FairPour
      </button>
    </div>
  );
}
