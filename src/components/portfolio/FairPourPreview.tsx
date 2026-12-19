"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import s from "./app-showcase.module.css";

export const fairPourUrl = "/demos/fairpour/index.html";

export function FairPourPreview() {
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
