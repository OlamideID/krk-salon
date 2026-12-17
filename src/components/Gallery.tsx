"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { initScrollFlashes } from "@/lib/flash";
import { riseIn } from "@/lib/reveal";
import { gallery, galleryPage, salon, deco } from "@/lib/content";
import Photo from "./ui/Photo";
import FlashWords from "./ui/FlashWords";
import { Use } from "./ui/SvgSprite";
import s from "./Gallery.module.css";

const Check = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      initScrollFlashes(el);
      // the work photos rise into place as the panel arrives
      riseIn(el.querySelectorAll(".ph"), el, { y: "2.5rem", stagger: 0.05, start: "top 70%" });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="gallery" className={s.ai}>
      <div className={s.top}>
        <a href={salon.phoneHref} className={s.spark} aria-label={`Call to book, ${salon.phone}`}>
          <Use id="spark" />
        </a>

        <div className={s.tag}>
          <i />
          <span className="u-title-2">Our work</span>
        </div>

        {/* desktop showcase: one input photo → the recent-work dashboard */}
        <div className={s.grid}>
          <Photo image={gallery.feature} className={s.input} sizes="18rem" />
          <svg className={s.arrow} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className={s.dash}>
            <div className={s.dMain}>
              <div className={s.dHead}>
                <div>
                  <p className={s.dTitle}>Recent work</p>
                  <p className={s.dSub}>
                    North Hollywood · 10 of {galleryPage.length} photos
                  </p>
                </div>
                <Link href="/gallery" className={s.dPill}>
                  <span aria-hidden="true">✦</span> View gallery
                </Link>
              </div>
              <ul className={s.dGrid}>
                {gallery.grid.map((img, i) => {
                  const sel = gallery.selected.includes(i);
                  return (
                    <li key={i} className={`${s.cell} ${sel ? s.sel : ""}`}>
                      <Photo image={img} className={s.cellPh} sizes="(max-width: 1728px) 11vw, 190px" />
                      <span className={s.badge} aria-hidden="true">
                        <Check />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* ≤991 collage */}
        <div className={s.alt} aria-hidden="true">
          <div className={s.altCol}>
            <Photo image={deco(gallery.alt.left[0])} className={`${s.altT} ${s.t}`} sizes="26vw" />
            <Photo image={deco(gallery.alt.left[1])} className={s.altT} sizes="26vw" />
          </div>
          <div className={`${s.altCol} ${s.md}`}>
            <Photo image={deco(gallery.alt.mid[0])} className={s.altT} sizes="40vw" />
            <Photo image={deco(gallery.alt.mid[1])} className={s.altT} sizes="40vw" />
          </div>
          <div className={s.altCol}>
            <Photo image={deco(gallery.alt.right[0])} className={`${s.altT} ${s.t}`} sizes="26vw" />
            <Photo image={deco(gallery.alt.right[1])} className={s.altT} sizes="26vw" />
          </div>
        </div>

        <div className={s.title}>
          <h2 className={`u-h3 ${s.h}`} data-flash>
            <FlashWords>Precision you can see,</FlashWords>
            <br />
            <FlashWords>from brow to glow.</FlashWords>
          </h2>
          <p className={`u-body-2 u-fonts-64 ${s.p}`}>
            Every treatment is tailored to you, in a calm, unhurried space.
            <br className={s.brk} /> Settle in and switch off while we take care of the detail.
          </p>
        </div>
      </div>
    </section>
  );
}
