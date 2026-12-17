"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/lib/gsap";
import { riseIn } from "@/lib/reveal";

/** A wrapper whose children rise into view on scroll (fade only under reduced motion). */
export default function RiseIn({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => void riseIn(ref.current!.children, ref.current!, { y: "4rem", stagger: 0.12 }), { scope: ref });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
