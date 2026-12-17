"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Read a CSS custom property from <body> (flash colours follow the theme). */
export const bodyVar = (name: string) =>
  getComputedStyle(document.body).getPropertyValue(name).trim();

export { gsap, ScrollTrigger, useGSAP };
