"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { categories } from "@/lib/content";
import Photo from "./ui/Photo";
import s from "./Categories.module.css";

/** Three full-height doorways into the treatment areas (adapted Categories spec, see decisions.md). */
export default function Categories() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const rm = reducedMotion();
      // videos never autoplay under reduced motion (poster shows instead)
      if (!rm) el.querySelectorAll<HTMLVideoElement>("video").forEach((v) => v.play().catch(() => {}));
      if (rm) return;
      const cards = el.querySelectorAll<HTMLElement>("[data-cat]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: "3rem" },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="categories" className={s.section} aria-label="Treatment areas">
      {categories.map((c) => (
        <article key={c.name} className={`${s.card} ${s[c.name]}`} data-cat>
          <div className={s.media}>
            {c.video ? (
              <video className={s.video} src={c.video} poster={c.image.src} loop muted playsInline preload="metadata" />
            ) : (
              <Photo image={c.image} className={s.photo} sizes="(max-width: 767px) 100vw, 34vw" />
            )}
          </div>
          <div className={s.scrim} aria-hidden="true" />
          <h2 className={s.name}>{c.name}</h2>
          <Link href={c.href} className={s.btn}>
            {c.cta}
          </Link>
        </article>
      ))}
    </section>
  );
}
