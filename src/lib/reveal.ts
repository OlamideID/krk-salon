import { gsap, reducedMotion } from "./gsap";

/**
 * Rise into view as the trigger enters the screen: things come *up* so a fast scroller notices them.
 * Reduced motion keeps only the fade. Plays again each time you scroll back down to it, and ends
 * fully visible (nothing is left faded). Content is visible without JS: the hidden start is set here.
 */
export function riseIn(
  targets: gsap.TweenTarget,
  trigger: Element,
  { y = "3rem", stagger = 0.08, start = "top 88%", scale = 1 }: { y?: string; stagger?: number; start?: string; scale?: number } = {},
) {
  const rm = reducedMotion();
  return gsap.fromTo(
    targets,
    { autoAlpha: 0, y: rm ? 0 : y, scale: rm ? 1 : scale },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: rm ? 0.5 : 0.9,
      stagger,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger, start, toggleActions: "play none none reverse" },
    },
  );
}
