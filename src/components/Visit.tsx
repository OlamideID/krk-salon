"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { initScrollFlashes } from "@/lib/flash";
import { salon, hours } from "@/lib/content";
import FlashWords from "./ui/FlashWords";
import MapEmbed from "./ui/MapEmbed";
import HoverStagger, { initHoverStagger } from "./ui/HoverStagger";
import s from "./Visit.module.css";

export default function Visit() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      initScrollFlashes(root.current!);
      return initHoverStagger(root.current!);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="visit" className={s.visit}>
      <div className={s.left}>
        <p className="u-tag">Find us</p>
        <h2 className={s.h} data-flash>
          <FlashWords>Visit us on</FlashWords>
          <br />
          <span className="it">
            <FlashWords>Lankershim.</FlashWords>
          </span>
        </h2>
        <MapEmbed className={s.map} />
      </div>

      <div className={s.right}>
        <div className={s.block}>
          <h3 className="u-small-text-1 u-fonts-64">Address</h3>
          <address className={s.addr}>
            {salon.address.street}
            <br />
            {salon.address.city}, {salon.address.region} {salon.address.postalCode}
          </address>
          <a href={salon.mapsUrl} className={s.link} target="_blank" rel="noopener noreferrer">
            Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div className={s.block}>
          <h3 className="u-small-text-1 u-fonts-64">Hours</h3>
          <table className={s.hours}>
            <tbody>
              {hours.map((d) => (
                <tr key={d.day} className={d.open ? undefined : s.closed}>
                  <th scope="row">{d.day}</th>
                  <td>{d.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={s.block}>
          <h3 className="u-small-text-1 u-fonts-64">Call to book</h3>
          <a href={salon.phoneHref} className={s.phone}>
            {salon.phone}
          </a>
          <p className="u-body-2 u-fonts-64">{salon.bookingNote}</p>
          <div className={s.ctas}>
            <a href={salon.phoneHref} className="btn u-btn" data-hs-wrap>
              <HoverStagger text="Book now" />
            </a>
            <Link href="/contact" className={s.msg}>
              Send a message
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
