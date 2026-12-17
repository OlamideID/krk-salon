"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/** Re-measure every ScrollTrigger once web fonts have loaded (text metrics change). */
export default function FontsReady() {
  useEffect(() => {
    let live = true;
    document.fonts?.ready.then(() => live && ScrollTrigger.refresh());
    return () => {
      live = false;
    };
  }, []);
  return null;
}
