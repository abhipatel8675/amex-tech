"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { ClientReview } from "@/data/reviews";
import s from "./agency.module.css";

export default function HomeReviews({ reviews }: { reviews: ClientReview[] }) {
  const region = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [playing, setPlaying] = useState(false);
  const count = reviews.length;
  const rotating = playing && visible && !hover && count > 1;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => setPlaying(false);
    let initial = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (initial && !motion.matches) setPlaying(true);
      initial = false;
      setVisible(entry.isIntersecting);
    });
    if (region.current) observer.observe(region.current);
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % count), 12000);
    return () => window.clearInterval(timer);
  }, [rotating, count]);

  function select(i: number) {
    setPlaying(false);
    setIndex((i + count) % count);
  }

  if (!count) return null;
  return (
    <section ref={region} className={s.quote} aria-roledescription="carousel" aria-label="Client reviews"
      data-chat-clear
      onFocus={event => {
        if (event.target.matches(":focus-visible")) setPlaying(false);
      }}
    >
      <div className={`${s.wrap} ${s.quoteGrid}`}>
        <div>
          <p className={s.eyebrow}>Client reviews</p>
          <h2 className={s.heading}>What clients say <em>about Amex.</em></h2>
          {count > 1 && (
            <div className={s.reviewControls} role="group" aria-label="Review controls"
              onKeyDown={event => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                select(index + (event.key === "ArrowRight" ? 1 : -1));
              }}
            >
              <button type="button" aria-label={playing ? "Pause reviews" : "Play reviews"}
                onClick={() => setPlaying(!playing)}>
                {playing ? <Pause size={17} /> : <Play size={17} />}
              </button>
              <button type="button" onClick={() => select(index - 1)} aria-label="Previous review">
                <ChevronLeft size={20} />
              </button>
              <span aria-hidden="true">{index + 1} / {count}</span>
              <button type="button" onClick={() => select(index + 1)} aria-label="Next review">
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
        <div className={s.reviewCard}
          onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true); }}
          onPointerLeave={() => setHover(false)}
          onTouchStart={e => {
            const point = e.touches[0];
            touch.current = { x: point.clientX, y: point.clientY };
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={e => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > Math.max(50, Math.abs(dy))) select(index + (dx < 0 ? 1 : -1));
          }}
        >
          <div className={s.reviewTrack} aria-live={rotating ? "off" : "polite"} aria-atomic="true">
            {reviews.map((review, i) => (
              <figure key={review.name} className={s.reviewSlide} role="group"
                aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}
                aria-hidden={i !== index} inert={i !== index}>
                <figcaption>
                  <strong>{review.name}</strong>
                  {review.site && <a href={review.site.url} target="_blank" rel="noopener noreferrer">{review.site.label}</a>}
                  <span role="img" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}</span>
                </figcaption>
                <blockquote>“{review.content}”</blockquote>
              </figure>
            ))}
          </div>
          {count > 1 && (
            <div className={s.reviewDots} role="group" aria-label="Choose a review">
              {reviews.map((review, i) => (
                <button key={review.name} type="button" aria-pressed={index === i}
                  aria-label={`Review from ${review.name}`} onClick={() => select(i)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
