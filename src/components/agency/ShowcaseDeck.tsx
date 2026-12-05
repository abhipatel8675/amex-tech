"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import s from "./showcase.module.css";

export type ShowcaseCard = {
  title: string;
  description: string;
  image?: string;
  details?: readonly string[];
  href?: string;
  linkLabel?: string;
};

export default function ShowcaseDeck({ label, cards }: { label: string; cards: readonly ShowcaseCard[] }) {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const card = cards[selected] ?? cards[0];
  if (!card) return null;

  return (
    <section className={s.deck} aria-label={label}>
      <div className={s.options} role="group" aria-label={label}>
        {cards.map((item, index) => (
          <button key={item.title} type="button" aria-pressed={index === selected} aria-controls={panelId} onClick={() => setSelected(index)}>
            {item.title}
          </button>
        ))}
      </div>
      <div id={panelId} aria-live="polite">
        <div className={s.panel} key={card.title}>
          {card.image && (
            <div className={s.image}>
              <Image src={card.image} alt="" fill unoptimized={card.image.startsWith("http")} sizes="(max-width: 800px) 90vw, 44vw" />
            </div>
          )}
          <h2>{card.title}</h2>
          <p>{card.description}</p>
          {card.details && (
            <ul aria-label="What we work with">
              {card.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          )}
          {card.href && (
            <Link href={card.href} className={s.panelLink}>
              {card.linkLabel ?? "Explore service"} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
