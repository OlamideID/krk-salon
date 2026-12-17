"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { initScrollFlashes } from "@/lib/flash";
import { riseIn } from "@/lib/reveal";
import { treatments } from "@/lib/content";
import Photo from "./ui/Photo";
import FlashWords from "./ui/FlashWords";
import s from "./Treatments.module.css";

export default function Treatments() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      initScrollFlashes(el);

      // Each slide's photos rise into place as the slide comes up, so a fast scroll still registers
      // that new content has arrived (a fade only, under reduced motion).
      el.querySelectorAll<HTMLElement>("[data-row]").forEach((row) =>
        riseIn(row.querySelectorAll("[data-card]"), row, { y: "6rem", stagger: 0.1, start: "top 92%", scale: 0.94 }),
      );
      if (reducedMotion()) return;

      // §8.14 pinned 3D stack, every slide except the last, with a reading hold first:
      // each slide stays fully visible for HOLD × viewport of scroll before the next one rises
      // over it (slides are 100vh + HOLD tall, see the CSS). Then the brief's tip-back runs.
      const HOLD = 0.5;
      const slides = el.querySelectorAll<HTMLElement>("[data-slide]");
      slides.forEach((slide, i) => {
        if (i === slides.length - 1) return;
        const wrap = slide.querySelector<HTMLElement>("[data-wrap]")!;
        const card = slide.querySelector<HTMLElement>("[data-content]")!;
        const vh = () => window.innerHeight;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: slide,
              start: "top top",
              end: () => "+=" + (1 + HOLD) * vh(),
              scrub: true,
              pin: wrap,
              pinSpacing: false,
            },
          })
          .to({}, { duration: HOLD })
          .to(card, { rotationZ: (Math.random() - 0.5) * 10, scale: 0.7, rotationX: 40, ease: "power1.in", duration: 1 });
        gsap.to(card, {
          autoAlpha: 0,
          ease: "power1.in",
          scrollTrigger: {
            trigger: slide,
            start: () => "top+=" + (HOLD + 0.8) * vh() + " top",
            end: () => "+=" + 0.5 * vh(),
            scrub: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={s.list} aria-label="Treatments">
      <div className={s.wrap}>
        <div className={s.mainWrap}>
          {treatments.map((t) => (
            <div key={t.id} id={t.id} className={s.slide} data-slide>
              <div className={s.contentWrap} data-wrap>
                <div className={`${s.content} ${s[t.gradient]}`} data-content>
                  <div className={s.top}>
                    <div className={s.titleRow}>
                      <h2 className={s.h} data-flash-stb>
                        <FlashWords>{t.title[0]}</FlashWords>{" "}
                        <span className="it">
                          <FlashWords>{t.title[1]}</FlashWords>
                        </span>
                      </h2>
                      <div className={s.numWrap}>
                        {t.factBefore && <p className={s.numCap}>{t.factBefore}</p>}
                        <p className={s.num} data-flash-stb>
                          <FlashWords>{t.fact}</FlashWords>
                          {t.factBefore && <span className="sr-only"> months</span>}
                        </p>
                        {t.factAfter && <p className={s.numCap}>{t.factAfter}</p>}
                      </div>
                    </div>
                    <div className={s.info}>
                      {t.bullets.map((b) => (
                        <div key={b.tag}>
                          <h3 className={s.tag}>
                            <i aria-hidden="true" />
                            {b.tag}
                          </h3>
                          <p className={s.p}>{b.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={s.row} data-row>
                    {t.cards.map((c, i) => (
                      <div key={i} className={`${s.card} ${i === 0 ? s.w : ""} ${c.pick ? s.pick : ""}`} data-card>
                        <Photo
                          image={c.image}
                          className={s.cardPh}
                          sizes={i === 0 ? "(max-width: 767px) 92vw, 38vw" : "(max-width: 767px) 46vw, 20vw"}
                        />
                        {c.chip && <span className={s.chip}>{c.chip}</span>}
                        {i === 0 &&
                          (t.caption.external ? (
                            <a href={t.caption.href} className={s.cap}>
                              <span>{t.caption.label}</span>
                              <span aria-hidden="true">{t.caption.glyph}</span>
                            </a>
                          ) : (
                            <Link href={t.caption.href} className={s.cap}>
                              <span>
                                {t.caption.label}
                                <span className="sr-only"> about this treatment</span>
                              </span>
                              <span aria-hidden="true">{t.caption.glyph}</span>
                            </Link>
                          ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
