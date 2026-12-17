import Link from "next/link";
import { nav, salon } from "@/lib/content";
import HoverStagger from "./ui/HoverStagger";
import SocialIcon from "./ui/SocialIcon";
import s from "./Header.module.css";

/** Brief §6.3 menu card. Driven by Header's GSAP (open/close, focus trap). Starts inert. */
export default function MenuPanel() {
  return (
    <section className={s.menu}>
      <div className={s.menuMain} data-intro="menu">
        <nav id="site-menu" className={s.card} aria-label="Site menu" data-menu-card inert>
          <div className={s.item} data-menu-group>
            <p className="u-small-text-1 u-fonts-50">Services</p>
            <ul className={s.list}>
              {nav.services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="u-title-3">
                    <HoverStagger text={l.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${s.item} ${s.lined}`} data-menu-group>
            <p className="u-small-text-1 u-fonts-50">Salon</p>
            <ul className={s.list}>
              {nav.salon.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="u-title-2">
                    <HoverStagger text={l.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${s.item} ${s.last}`} data-menu-group>
            <p className="u-small-text-1 u-fonts-50">Social</p>
            <ul className={s.row}>
              {nav.social.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={`u-title-2 ${s.social}`} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={l.icon} className={s.socialIcon} />
                    <HoverStagger text={l.label} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${s.item} ${s.auth}`} data-menu-group>
            <a href={salon.phoneHref} className="btn u-btn" data-hs-wrap>
              <HoverStagger text="Book now" />
            </a>
          </div>
        </nav>
      </div>
    </section>
  );
}
