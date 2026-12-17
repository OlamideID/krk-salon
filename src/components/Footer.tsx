import Image from "next/image";
import Link from "next/link";
import { logo, salon, socials, servicePages } from "@/lib/content";
import CurrentYear from "./ui/CurrentYear";
import SocialIcon from "./ui/SocialIcon";
import s from "./Footer.module.css";

const list = [socials.instagram, socials.facebook, socials.yelp, socials.google, socials.x, socials.youtube];

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.serving}>
        <p className="u-small-text-1 u-fonts-64">Proudly serving</p>
        <p className={s.place}>North Hollywood, CA</p>
        <nav aria-label="Services">
          <ul className={s.services}>
            {servicePages.map((p) => (
              <li key={p.slug}>
                <Link href={`/services/${p.slug}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={`u-small-text-1 u-fonts-64 ${s.trending}`}>
          Popular: eyelash lifts, waxing, eyelash extensions, microblading, BB Glow facials, facials, ear candling, permanent
          makeup, threading, microdermabrasion.
        </p>
      </div>
      <div className={s.brand}>
        <Image src={logo.src} alt={logo.alt} width={320} height={320} className={s.logo} quality={90} />
        <p className="u-small-text-1 u-fonts-64">
          © <CurrentYear initial={new Date().getFullYear()} /> {salon.name}
        </p>
      </div>
      <nav aria-label="Social media" className={s.nav}>
        <ul>
          {list.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className={s.social}>
                <SocialIcon name={l.icon} className={s.icon} />
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Legal" className={s.nav}>
        <ul>
          <li>
            <Link href="/sitemap.xml" prefetch={false}>
              Sitemap
            </Link>
          </li>
          <li>
            <Link href="/accessibility">Accessibility Statement</Link>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
