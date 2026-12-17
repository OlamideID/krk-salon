"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { initScrollFlashes } from "@/lib/flash";
import { riseIn } from "@/lib/reveal";
import { reviews, reviewsUrl, formatDate } from "@/lib/content";
import FlashWords from "./ui/FlashWords";
import s from "./Reviews.module.css";

/** Every review, in full, all on screen at once (no moving row, no edge fades, no truncation). */
export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      initScrollFlashes(el);
      riseIn(el.querySelectorAll("[data-review]"), el.querySelector("ul")!);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="reviews" className={s.reviews}>
      <div className={s.head}>
        <p className="u-tag">Kind words</p>
        <h2 className={s.h} data-flash>
          <FlashWords>Nearly ten years of</FlashWords>{" "}
          <span className="it">
            <FlashWords>regulars.</FlashWords>
          </span>
        </h2>
      </div>
      <ul className={s.grid}>
        {reviews.map((r) => (
          <li key={r.name} className={s.card} data-review>
            <blockquote className={`u-body-2 ${s.quote}`}>
              <p>“{r.text.replace(/\s+/g, " ").trim()}”</p>
            </blockquote>
            <div className={s.meta}>
              <p className="u-title-2">{r.name}</p>
              <p className="u-small-text-1 u-fonts-64">
                <time dateTime={r.date}>{formatDate(r.date)}</time> · {r.source}
              </p>
            </div>
            <a href={reviewsUrl} className={s.link} target="_blank" rel="noopener noreferrer">
              Read on Yelp<span className="sr-only"> (review by {r.name}, opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
