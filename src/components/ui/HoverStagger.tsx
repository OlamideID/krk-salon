"use client";

import { gsap, reducedMotion } from "@/lib/gsap";

/**
 * Brief §8.7 hover-stagger label. Characters are rendered by React (no DOM
 * rewriting), with the clone row underneath. Screen readers get the plain text.
 */
export default function HoverStagger({ text }: { text: string }) {
  const chars = Array.from(text);
  const row = (cls: string) => (
    <span className={cls}>
      {chars.map((c, i) => (
        <span key={i} className="c">
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="hs" data-hs aria-hidden="true">
        {row("hs__a")}
        {row("hs__b")}
      </span>
    </>
  );
}

/**
 * Wires every [data-hs] inside root. The hover target is the closest
 * [data-hs-wrap] (whole pill for buttons) or the link itself. Call inside useGSAP.
 */
export function initHoverStagger(root: HTMLElement) {
  if (reducedMotion()) return () => {};
  const offs: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>("[data-hs]").forEach((el) => {
    const target = (el.closest("[data-hs-wrap]") as HTMLElement) ?? (el.closest("a,button") as HTMLElement) ?? el;
    const tl = gsap.timeline({ paused: true, defaults: { duration: 0.2, stagger: 0.02, ease: "power1.inOut" } });
    tl.to(el.querySelectorAll(".hs__a .c"), { yPercent: -100, opacity: 1 }, 0).to(
      el.querySelectorAll(".hs__b .c"),
      { yPercent: -100, opacity: 1 },
      0,
    );
    const enter = () => tl.restart();
    const leave = () => tl.reverse();
    target.addEventListener("mouseenter", enter);
    target.addEventListener("mouseleave", leave);
    offs.push(() => {
      target.removeEventListener("mouseenter", enter);
      target.removeEventListener("mouseleave", leave);
      tl.kill();
    });
  });
  return () => offs.forEach((f) => f());
}
