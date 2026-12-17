"use client";

import { useRef } from "react";
import { gsap, useGSAP, bodyVar, reducedMotion } from "@/lib/gsap";
import { hero, deco } from "@/lib/content";
import Photo from "./ui/Photo";
import FlashWords from "./ui/FlashWords";
import CurrentYear from "./ui/CurrentYear";
import s from "./Hero.module.css";

const DEGS = [0, 45, 90, 135, 180, 225, 270, 315];

export default function Hero({ year }: { year: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const spinner = el.querySelector<HTMLElement>("[data-ring]")!;
      const holders = el.querySelectorAll<HTMLElement>("[data-deg]");
      const photos = el.querySelectorAll<HTMLElement>("[data-ring-photo]");
      const cards = el.querySelectorAll<HTMLElement>("[data-ring-card]");
      const chips = el.querySelectorAll<HTMLElement>("[data-chip]");
      const texts = el.querySelectorAll<HTMLElement>("[data-hero-text]");

      // §8.4: fixed angles (also rendered inline for SSR) — runs under reduced motion too
      holders.forEach((h, i) => gsap.set(h, { rotation: DEGS[i] }));
      photos.forEach((p, i) => gsap.set(p, { rotation: -DEGS[i] }));

      if (reducedMotion()) return;

      // header elements live in the layout; scope them via document
      const hLogo = document.querySelector('[data-intro="logo"]');
      const hPill = document.querySelector('[data-intro="pill"]');
      const hMenu = document.querySelector('[data-intro="menu"]');
      const hBtns = document.querySelectorAll(".is-header-btn");
      const headerAll = [hLogo, hPill, hMenu, ...hBtns].filter(Boolean) as Element[];

      // §8.3 hidden states
      if (!window.__krkPreloaderDone) {
        gsap.set(texts, { opacity: 0 });
        gsap.set(headerAll, { opacity: 0, y: 24, scale: 0.9 });
        gsap.set(cards, { opacity: 0, scale: 0.5 });
        gsap.set(chips, { opacity: 0, x: 40, scale: 0.9 });
      }

      // §8.4 orbit, paused while the hero is off screen
      const spin = gsap.to(spinner, { rotation: 360, duration: 32, ease: "none", repeat: -1 });
      const counter = gsap.to(photos, { rotation: "-=360", duration: 32, ease: "none", repeat: -1 });
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          spin.play();
          counter.play();
        } else {
          spin.pause();
          counter.pause();
        }
      });
      io.observe(el);

      const play = () => {
        if (el.dataset.introPlayed) return;
        el.dataset.introPlayed = "1";
        const a = bodyVar("--flash-a");
        const b = bodyVar("--flash-b");
        const ink = bodyVar("--fonts-100");
        const tl = gsap.timeline();
        texts.forEach((t) => {
          const words = t.querySelectorAll<HTMLElement>(".hfw");
          gsap.set(words, { opacity: 0, color: a });
          gsap.set(t, { opacity: 1 });
          words.forEach((w, i) => {
                        tl.to(
              w,
              {
                ease: "power2.out",
                keyframes: [
                  { opacity: 1, color: a, duration: 0.05 },
                  { color: b, duration: 0.05 },
                  { opacity: 1, color: ink, duration: 0.05, clearProps: "color" },
                ],
              },
              i * 0.2,
            );
          });
        });
        const pop = { opacity: 1, y: 0, scale: 1, ease: "power2.out" };
        if (hLogo) tl.to(hLogo, { ...pop, duration: 0.5 }, 0.1);
        tl.to([hPill, hMenu].filter(Boolean), { ...pop, duration: 0.6 }, 0.2)
          .to(cards, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: "power2.out" }, 0.3)
          .to(hBtns, { ...pop, duration: 0.5 }, 0.35)
          .to(chips, { opacity: 1, x: 0, scale: 1, duration: 0.5, stagger: 0.12, ease: "power2.out" }, 0.35)
          .add(() => gsap.set(headerAll, { clearProps: "transform,opacity" }));
      };

      if (window.__krkPreloaderDone) play();
      else document.addEventListener("preloader:done", play, { once: true });

      return () => {
        io.disconnect();
        document.removeEventListener("preloader:done", play);
        delete el.dataset.introPlayed;
      };
    },
    { scope: root },
  );

  const chipRow = () => (
    <div className={s.row}>
      {hero.chips.map((c) => (
        <div key={c} className={s.chip} data-chip>
          {c}
        </div>
      ))}
    </div>
  );

  return (
    <section ref={root} id="hero" className={s.hero}>
      <div className={s.wrap}>
        <div className={s.cell} />
        <div className={`u-small-text-2 ${s.copy}`} data-hero-text>
          <span className="hfw">
            ©<CurrentYear initial={year} />
          </span>{" "}
          <FlashWords className="hfw">· North Hollywood</FlashWords>
        </div>
        <div className={`${s.cell} ${s.end}`}>
          <a href="#services" className="u-small-text-2" data-hero-text>
            <FlashWords className="hfw">scroll down</FlashWords>
          </a>
        </div>
      </div>

      <div className={s.slider}>
        {chipRow()}
      </div>

      <div className={s.ringWrap} aria-hidden="true">
        <div className={s.ring} data-ring>
          {hero.ring.map((img, i) => (
            <div key={i} className={s.deg} data-deg={DEGS[i]} style={{ transform: `rotate(${DEGS[i]}deg)` }}>
              <div className={s.card} data-ring-card>
                <Photo
                  image={deco(img)}
                  className={s.photo}
                  sizes="(max-width: 767px) 19vw, (max-width: 991px) 16vw, 12vw"
                  priority
                  style={{ transform: `rotate(${-DEGS[i]}deg)` }}
                  data-ring-photo=""
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={s.center}>
        <h1 className={s.title} data-hero-text>
          <FlashWords className="hfw">Your brows,</FlashWords>
          <br />
          <span className="it">
            <FlashWords className="hfw">beautifully</FlashWords>
          </span>{" "}
          <FlashWords className="hfw">shaped.</FlashWords>
        </h1>
      </div>
    </section>
  );
}
