"use client";

import { gsap, ScrollTrigger, bodyVar, reducedMotion } from "./gsap";

/**
 * Brief §8.10 scroll word flash. Call inside useGSAP() so the triggers are
 * reverted with the component. Targets [data-flash] and [data-flash-stb].
 */
export function initScrollFlashes(root: HTMLElement) {
  if (reducedMotion()) return;
  const a = bodyVar("--flash-a");
  const b = bodyVar("--flash-b");
  root.querySelectorAll<HTMLElement>("[data-flash], [data-flash-stb]").forEach((el) => {
    const words = el.querySelectorAll<HTMLElement>(".fw");
    if (!words.length) return;
    // final ink: --ink (#3a1d43) on the step slides, otherwise --fonts-100. Cleared afterwards so theme swaps still apply.
    const ink = el.hasAttribute("data-flash-stb") ? "#3a1d43" : bodyVar("--fonts-100");
    gsap.set(words, { opacity: 0, color: a });
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(words, {
          stagger: 0.1,
          keyframes: [
            { opacity: 1, color: a, duration: 0.2, ease: "power2.out" },
            { color: b, duration: 0.05 },
            { color: ink, duration: 0.1, clearProps: "color" },
          ],
        });
      },
    });
  });
}
