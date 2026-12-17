"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { initScrollFlashes } from "@/lib/flash";
import { riseIn } from "@/lib/reveal";
import { salon, servicePages, img, type Img } from "@/lib/content";
import Photo from "./ui/Photo";
import FlashWords from "./ui/FlashWords";
import s from "./Welcome.module.css";

// the four services the old home page featured, each with its own READ MORE page
const PHOTO: Record<string, Img> = {
  facials: img.ledFacial,
  microdermabrasion: img.microderm,
  microblading: img.browMapping,
  "bb-glow": img.bbGlowPen,
};
const featured = servicePages.filter((p) => p.page);

export default function Welcome() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      initScrollFlashes(el);
      riseIn(el.querySelectorAll("[data-para]"), el.querySelector("[data-copy]")!, { y: "2rem", stagger: 0.1 });
      riseIn(el.querySelectorAll("[data-card]"), el.querySelector("[data-cards]")!, { y: "4rem", stagger: 0.1 });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="welcome" className={s.welcome}>
      <div className={s.top}>
        <div className={s.left}>
          <p className="u-tag">About us</p>
          <h2 className={s.h} data-flash>
            <FlashWords>Welcome to</FlashWords>{" "}
            <span className="it">
              <FlashWords>Krk.</FlashWords>
            </span>
          </h2>
        </div>
        <div className={s.copy} data-copy>
          <h3 className="sr-only">{salon.welcome.title}</h3>
          {salon.welcome.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} data-para>
              {p}
            </p>
          ))}
          <Link href="/about" className={s.more} data-para>
            Read more about us <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <ul className={s.cards} data-cards>
        {featured.map((p) => (
          <li key={p.slug} className={s.card} data-card>
            <Photo image={PHOTO[p.slug]} alt="" className={s.ph} sizes="(max-width: 767px) 92vw, (max-width: 991px) 46vw, 24vw" />
            <div className={s.body}>
              <h3 className={s.name}>{p.page!.heading.replace(" by Krk Threading Salon and Spa", "")}</h3>
              <p className={s.teaser}>{p.page!.teaser}</p>
              <Link href={`/services/${p.slug}`} className={s.read}>
                Read more<span className="sr-only"> about {p.name}</span> <span aria-hidden="true">→</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
