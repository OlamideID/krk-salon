"use client";

import { useRef } from "react";
import { gsap, useGSAP, bodyVar, reducedMotion } from "@/lib/gsap";
import { initScrollFlashes } from "@/lib/flash";
import { riseIn } from "@/lib/reveal";
import { services } from "@/lib/content";
import FlashWords from "./ui/FlashWords";
import s from "./Services.module.css";

const STYLES = ["a", "b", "c", "d", "e"] as const;

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      initScrollFlashes(el);

      // The three phrases are always all on screen at full strength. They rise in as the section
      // arrives, then a colour flash steps down them one at a time so the eye keeps moving.
      const list = el.querySelector<HTMLElement>("[data-phrases]")!;
      const phrases = list.querySelectorAll<HTMLElement>("[data-phrase]");
      riseIn(phrases, list, { y: "4rem", stagger: 0.12, start: "top 85%" });

      const a = bodyVar("--flash-a");
      const b = bodyVar("--flash-b");
      const tl = gsap.timeline({ repeat: -1, paused: true, delay: 1 });
      phrases.forEach((p) => {
        tl.to(p, {
          keyframes: [
            { color: a, duration: 0.25, ease: "power1.out" },
            { color: b, duration: 0.25 },
            { color: bodyVar("--fonts-100"), duration: 0.5, ease: "power1.in", clearProps: "color" },
          ],
        }).to({}, { duration: 1.4 });
      });
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()));
      io.observe(list);

      // Full menu carousel: each tile is as wide as its name (nothing spills out). The row slides
      // one tile left, holds so the names can be read, and the tile that left joins the end.
      // Pauses on hover or keyboard focus and while off screen. Reduced motion: all ten, wrapped.
      const menu = el.querySelector<HTMLElement>("[data-full-menu]")!;
      const track = menu.querySelector<HTMLElement>("[data-track]")!;
      riseIn(track.querySelectorAll("[data-tile]"), menu, { y: "2.5rem", stagger: 0.05 });
      const offs: (() => void)[] = [];
      let dc: gsap.core.Tween | undefined;
      if (!reducedMotion()) {
        let hold = false;
        let onScreen = false;
        const step = () => {
          if (hold || !onScreen) return void dc!.restart(true);
          const first = track.firstElementChild as HTMLElement;
          const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
          gsap.to(track, {
            x: -(first.offsetWidth + gap),
            duration: 0.9,
            ease: "power3.inOut",
            onComplete: () => {
              track.appendChild(first);
              gsap.set(track, { x: 0 });
              dc!.restart(true);
            },
          });
        };
        dc = gsap.delayedCall(1.6, step);
        const stop = () => (hold = true);
        const go = () => (hold = false);
        menu.addEventListener("mouseenter", stop);
        menu.addEventListener("mouseleave", go);
        menu.addEventListener("focusin", stop);
        menu.addEventListener("focusout", go);
        const mio = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
        mio.observe(menu);
        offs.push(() => {
          mio.disconnect();
          menu.removeEventListener("mouseenter", stop);
          menu.removeEventListener("mouseleave", go);
          menu.removeEventListener("focusin", stop);
          menu.removeEventListener("focusout", go);
        });
      }

      return () => {
        io.disconnect();
        tl.kill();
        dc?.kill();
        offs.forEach((f) => f());
      };
    },
    { scope: root },
  );

  const phrases = [
    <>Shapes brows</>,
    <>Lifts lashes</>,
    <>
      Keeps the <span className="it">glow</span>
    </>,
  ];

  return (
    <section ref={root} id="services" className={s.how}>
      <div className={s.main}>
        <div className={s.left}>
          <p className="u-tag">What we do</p>
          <h2 className={s.h} data-flash>
            <FlashWords>From your</FlashWords>{" "}
            <span className="it">
              <FlashWords>first visit</FlashWords>
            </span>
            <br />
            <FlashWords>to your</FlashWords>
            <br />
            <FlashWords>best skin.</FlashWords>
          </h2>
        </div>
        <div className={s.right} data-phrases>
          {phrases.map((p, i) => (
            <p key={i} className={s.phrase} data-phrase>
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className={s.bottom} data-full-menu>
        <div className={s.bLeft}>
          <h3 className="u-tag">Full menu</h3>
        </div>
        <div className={s.menu}>
        <ul className={s.track} data-track>
          {services.map((name, i) => {
            const st = STYLES[i % STYLES.length];
            return (
              <li key={name} className={s.tile} data-tile>
                <span className={`${s.wm} ${s[st]}`}>
                  {st === "d" && <i aria-hidden="true" />}
                  {name}
                </span>
              </li>
            );
          })}
        </ul>
        </div>
      </div>
    </section>
  );
}
