"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined, Factory, Handshake, Pause, PhoneCall, Play, ScanLine } from "lucide-react";
import { heroSystems } from "@/data/heroSystems";
import s from "./hero-systems.module.css";

const icons = { factory: Factory, chart: ChartNoAxesCombined, phone: PhoneCall, handshake: Handshake, scan: ScanLine };
const count = heroSystems.length;

export default function HeroSystems() {
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let initial = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (initial && !motion.matches) setPlaying(true);
      initial = false;
      setVisible(entry.isIntersecting);
    });
    if (root.current) observer.observe(root.current);
    const stop = () => setPlaying(false);
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      observer.disconnect();
    };
  }, []);

  function select(next: number, focus = false) {
    const target = (next + count) % count;
    setPlaying(false);
    setIndex(target);
    if (focus) tabs.current[target]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next, true);
  }

  return (
    <section
      ref={root}
      className={s.board}
      aria-labelledby="hero-systems"
      data-chat-clear
      data-running={playing && visible && !hover}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onFocus={(event) => { if (event.target.matches("[role=tab]:focus-visible, a:focus-visible")) setPlaying(false); }}
    >
      <div className={s.head}>
        <h2 id="hero-systems">Systems we’ve built</h2>
        <button type="button" className={s.toggle} onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause project slideshow" : "Play project slideshow"}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      </div>
      <div className={s.tabs} role="tablist" aria-label="Choose a system" onKeyDown={onKeyDown}>
        {heroSystems.map((system, i) => {
          const Icon = icons[system.icon];
          return (
            <button key={system.slug} type="button" role="tab" id={`system-tab-${system.slug}`}
              ref={(node) => { tabs.current[i] = node; }}
              aria-selected={i === index} aria-controls={`system-${system.slug}`} tabIndex={i === index ? 0 : -1}
              onClick={() => select(i)}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{system.tab}</span>
              {/* The bar is the timer: when it fills, the next system shows. */}
              {i === index && playing && (
                <i className={s.timer} aria-hidden="true" onAnimationEnd={() => setIndex((index + 1) % count)} />
              )}
            </button>
          );
        })}
      </div>
      <div className={s.panels}>
        {heroSystems.map((system, i) => (
          <div key={system.slug} role="tabpanel" id={`system-${system.slug}`} aria-labelledby={`system-tab-${system.slug}`}
            className={s.panel} data-active={i === index} inert={i !== index}>
            <p className={s.industry}>{system.industry}</p>
            <h3>{system.title}</h3>
            <ol className={s.flow}>
              {system.steps.map((step) => (
                <li key={step.label}>
                  <strong>{step.label}</strong>
                  <span>{step.detail}</span>
                </li>
              ))}
            </ol>
            <Link href={`/portfolio/${system.slug}`} className={s.link}>
              {system.client} case study <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
