"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { scramble } from "@/lib/scramble";
import { logo, salon } from "@/lib/content";
import HoverStagger, { initHoverStagger } from "./ui/HoverStagger";
import { Use } from "./ui/SvgSprite";
import MenuPanel from "./MenuPanel";
import s from "./Header.module.css";

const remPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
const mq = (q: string) => window.matchMedia(q).matches;

function openState() {
  return mq("(max-width: 991px)")
    ? { width: "16.2rem", height: "auto", padding: "5rem 1rem 1rem 1rem" }
    : { width: "18rem", height: "auto", padding: "6.25rem 1.25rem 2.5rem 1.25rem" };
}
function closedState() {
  const mobile = mq("(max-width: 767px)");
  return { width: mobile ? "15.5rem" : "15rem", height: "2.7rem", y: (mobile ? 0.5 : 1.25) * remPx(), padding: 0 };
}

export default function Header() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = root.current!;
      const safe = contextSafe!;
      const btn = el.querySelector<HTMLButtonElement>("[data-menu-btn]")!;
      const label = el.querySelector<HTMLElement>("[data-menu-label]")!;
      const card = el.querySelector<HTMLElement>("[data-menu-card]")!;
      const groups = el.querySelectorAll<HTMLElement>("[data-menu-group]");
      const [top, bottom] = el.querySelectorAll<HTMLElement>("[data-burger] i");
      const progress = el.querySelector<HTMLElement>("[data-progress]")!;
      const themeBtn = el.querySelector<HTMLButtonElement>("[data-theme-toggle]")!;
      const brand = el.querySelector<HTMLElement>("[data-intro=\"logo\"]")!;

      // ---- menu (brief §8.6)
      let open = false;
      let cancelScramble = () => {};
      gsap.set(card, closedState());
      gsap.set(groups, { opacity: 0 });
      gsap.set(top, { y: -0.2 * remPx() });
      gsap.set(bottom, { y: 0.2 * remPx() });
      const burger = gsap
        .timeline({ paused: true, defaults: { duration: 0.25, ease: "power2.out" } })
        .to(top, { y: 0.025 * remPx(), rotate: 45 }, 0)
        .to(bottom, { y: -0.025 * remPx(), rotate: -45 }, 0);

      const setLabel = (t: string) => {
        cancelScramble();
        cancelScramble = scramble(label, t);
      };

      const openMenu = safe(() => {
        open = true;
        btn.classList.add(s.isOpen);
        btn.setAttribute("aria-expanded", "true");
        btn.setAttribute("aria-label", "Close menu");
        card.inert = false;
        burger.play();
        setLabel("Close");
        gsap.killTweensOf([card, groups]);
        gsap
          .timeline()
          .to(card, { y: 0, ...openState(), duration: 0.4, ease: "power2.out" })
          .to(groups, { opacity: 1, stagger: 0.05, duration: 0.3 }, "-=0.2");
      });

      const closeMenu = safe((returnFocus = false) => {
        if (!open) return;
        open = false;
        btn.classList.remove(s.isOpen);
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Open menu");
        card.inert = true;
        burger.reverse();
        setLabel("Menu");
        gsap.killTweensOf([card, groups]);
        gsap.to([...groups].reverse(), { opacity: 0, stagger: 0.05, duration: 0.2 });
        // equivalent of openTl.reverse(.3): a quick ~0.3 s collapse
        gsap.to(card, { ...closedState(), duration: 0.3, ease: "power2.in" });
        if (returnFocus) btn.focus();
      });

      const onBtn = () => (open ? closeMenu(false) : openMenu());
      const onDoc = (e: PointerEvent) => {
        if (open && !card.contains(e.target as Node) && !btn.contains(e.target as Node)) closeMenu(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (!open) return;
        if (e.key === "Escape") {
          e.preventDefault();
          closeMenu(true);
          return;
        }
        if (e.key === "Tab") {
          // focus trap: menu button + everything focusable inside the card
          const items = [btn, ...card.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter(
            (n) => n.offsetParent !== null,
          );
          const first = items[0];
          const last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          } else if (!items.includes(document.activeElement as HTMLElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      const onGroupClick = () => closeMenu(false);
      let resizeRaf = 0;
      const onResize = () => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          if (open) gsap.to(card, { ...openState(), duration: 0.2 });
          else gsap.set(card, closedState());
        });
      };

      btn.addEventListener("click", onBtn);
      document.addEventListener("pointerdown", onDoc);
      document.addEventListener("keydown", onKey);
      groups.forEach((g) => g.addEventListener("click", onGroupClick));
      window.addEventListener("resize", onResize);

      // ---- theme (brief §8.9)
      const apply = (on: boolean, initial = false) => {
        document.body.classList.toggle("light", on);
        try {
          localStorage.setItem("krk-light", String(on));
        } catch {}
        themeBtn.setAttribute("aria-pressed", String(!on));
        if (!initial) window.dispatchEvent(new CustomEvent("theme:changed", { detail: on }));
      };
      apply(document.body.classList.contains("light"), true);
      const onTheme = () => apply(!document.body.classList.contains("light"));
      themeBtn.addEventListener("click", onTheme);

      // ---- scroll percentage (brief §8.8): updated on scroll/resize via rAF instead of a permanent loop
      let raf = 0;
      const update = () => {
        raf = 0;
        const m = document.documentElement.scrollHeight - window.innerHeight;
        const v = m <= 0 ? 0 : Math.min(100, Math.max(0, (window.scrollY / m) * 100));
        progress.textContent = `${Math.round(v)}%`;
        brand.classList.toggle(s.scrolled, window.scrollY > window.innerHeight * 0.5);
      };
      const schedule = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      const ro = new ResizeObserver(schedule);
      ro.observe(document.body);

      const offHover = initHoverStagger(el);

      return () => {
        cancelScramble();
        cancelAnimationFrame(raf);
        cancelAnimationFrame(resizeRaf);
        btn.removeEventListener("click", onBtn);
        document.removeEventListener("pointerdown", onDoc);
        document.removeEventListener("keydown", onKey);
        groups.forEach((g) => g.removeEventListener("click", onGroupClick));
        window.removeEventListener("resize", onResize);
        themeBtn.removeEventListener("click", onTheme);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        ro.disconnect();
        offHover();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={s.root}>
      <header className={s.header}>
        <Link href="/" className={s.brand} aria-label="Krk Threading Salon and Spa, home" data-intro="logo">
          <Image src={logo.src} alt="" width={400} height={400} className={s.logo} quality={90} priority />
        </Link>

        <div className={s.main} data-intro="pill">
          <button
            type="button"
            className={s.menuBtn}
            data-menu-btn
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="site-menu"
          >
            <span className={s.burger} data-burger aria-hidden="true">
              <i />
              <i />
            </span>
            <span className={`u-btn ${s.menuLabel}`} data-menu-label aria-hidden="true">
              Menu
            </span>
          </button>
          <button type="button" className={s.theme} data-theme-toggle aria-label="Night theme" aria-pressed="false">
            <svg className={s.moon} viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
            <svg className={s.sun} viewBox="0 0 20 20" aria-hidden="true">
              <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <circle cx="10" cy="10" r="3.6" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                  <path key={d} d="M10 1.8v1.9" transform={`rotate(${d} 10 10)`} />
                ))}
              </g>
            </svg>
          </button>
          <div className={s.prc} aria-hidden="true">
            <span className="u-btn" data-progress>
              100%
            </span>
          </div>
        </div>

        <div className={s.right}>
          <a href={salon.phoneHref} className={`${s.call} is-header-btn`} aria-label={`Call the salon, ${salon.phone}`}>
            <Use id="phone" />
          </a>
          <a href={salon.phoneHref} className="btn u-btn is-header-btn" data-hs-wrap>
            <HoverStagger text="Book now" />
          </a>
        </div>
      </header>
      <MenuPanel />
    </div>
  );
}
