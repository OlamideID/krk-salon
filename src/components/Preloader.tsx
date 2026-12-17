"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from "@/lib/gsap";
import { logo, preloaderFrames as P, deco } from "@/lib/content";
import Photo from "./ui/Photo";
import { Use } from "./ui/SvgSprite";
import s from "./Preloader.module.css";

const KEY = "krk_preloader_v1";
let returningCache: boolean | null = null;

declare global {
  interface Window {
    __krkPreloaderDone?: boolean;
  }
}

function finish() {
  document.documentElement.classList.remove("is-loading");
  window.__krkPreloaderDone = true;
  document.dispatchEvent(new Event("preloader:done"));
  ScrollTrigger.refresh();
}

/** Brief §6.1 / §8.1. Only plays on a hard load of "/" (the head script sets html.is-loading there). */
export default function Preloader() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const html = document.documentElement;

      // Reduced motion, or a client-side navigation back to "/": skip entirely.
      if (reducedMotion() || !html.classList.contains("is-loading")) {
        el.style.display = "none";
        finish();
        return;
      }

      if (returningCache === null) {
        try {
          returningCache = localStorage.getItem(KEY) === "1";
          localStorage.setItem(KEY, "1");
        } catch {
          returningCache = false;
        }
      }
      const returning = returningCache;
      const sp = returning ? 1 / 5 : 1;
      const children = Array.from(el.children) as HTMLElement[];
      const counter = el.querySelector<HTMLElement>("[data-counter]")!;
      const layers = el.querySelectorAll<HTMLElement>("[data-layer]");

      let started = false;
      let interval = 0;
      let unlock: gsap.core.Tween | null = null;

      const start = () => {
        if (started) return;
        started = true;
        window.scrollTo(0, 0);
        html.style.overflow = "hidden";
        document.body.style.overflow = "hidden";

        let i = 0;
        interval = window.setInterval(() => {
          layers.forEach((l, n) => (l.style.zIndex = n === i ? "9" : "1"));
          i = (i + 1) % layers.length;
        }, 500 * sp);

        if (returning) {
          counter.textContent = "Welcome back";
          gsap.fromTo(
            counter,
            { opacity: 0, y: 8, filter: "blur(6px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.2, delay: 0.1, ease: "power2.out" },
          );
        } else {
          const steps = [0, 17, 35, 58, 76, 89, 100];
          const seg = 2.5 / 6;
          const n = { v: 0 };
          const ctl = gsap.timeline({ delay: 0.5 });
          for (let k = 1; k < steps.length; k++) {
            ctl.fromTo(
              n,
              { v: steps[k - 1] },
              { v: steps[k], duration: seg, ease: "power2.out", onUpdate: () => (counter.textContent = String(Math.round(n.v))) },
            );
          }
        }

        gsap
          .timeline({
            onComplete: () => {
              el.style.visibility = "hidden";
              window.clearInterval(interval);
              finish();
              unlock = gsap.delayedCall(1 * sp, () => {
                html.style.overflow = "";
                document.body.style.overflow = "";
              });
            },
          })
          .set(children, { visibility: "visible" })
          .fromTo(
            children,
            { opacity: 0, filter: "blur(20px)" },
            { opacity: 1, filter: "blur(0px)", duration: 1 * sp, stagger: 0.05 * sp, ease: "power2.out" },
          )
          .to(children, { opacity: 0, filter: "blur(20px)", duration: 1 * sp, delay: 2.5 * sp, stagger: 0.05 * sp, ease: "power2.in" })
          .to(el, { opacity: 0, duration: 0.6 * sp, ease: "power2.in" });
      };

      const failsafe = window.setTimeout(start, 8000);
      if (document.readyState === "complete") start();
      else window.addEventListener("load", start, { once: true });

      return () => {
        window.clearTimeout(failsafe);
        window.clearInterval(interval);
        window.removeEventListener("load", start);
        unlock?.kill();
        html.style.overflow = "";
        document.body.style.overflow = "";
      };
    },
    { scope: root },
  );

  // DOM order: pre-4, pre-1, pre-3, pre-2 (brief: pre:3, pre:0, pre:2, pre:1). The last layer shows first.
  const order = [3, 0, 2, 1];
  return (
    <section ref={root} className={`preloader ${s.preloader}`} aria-hidden="true">
      <div className={`u-h1 ${s.counter}`} data-counter>
        0
      </div>
      <div className={s.row}>
        <Image src={logo.src} alt="" width={200} height={200} className={s.logo} quality={90} priority />
        <div className={s.loader}>
          <Use id="spin" className={`${s.spin} rm-still`} />
        </div>
      </div>
      <div className={s.stackWrap}>
        <div className={s.stack}>
          {order.map((n, i) => (
            <Photo
              key={n}
              image={deco(P[n])}
              className={s.layer}
              sizes="(max-width: 767px) 44vw, 16rem"
              priority={i === order.length - 1}
              style={{ zIndex: i === order.length - 1 ? 9 : 1 }}
              data-layer=""
            />
          ))}
        </div>
      </div>
    </section>
  );
}
