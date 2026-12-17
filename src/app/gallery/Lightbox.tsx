"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/content";
import Photo from "@/components/ui/Photo";
import RiseIn from "@/components/ui/RiseIn";
import dims from "@/lib/image-dims.json";
import s from "./Gallery.module.css";

const DIMS = dims as unknown as Record<string, [number, number]>;

/** Masonry of every photo; each opens a native <dialog> viewer (arrows, Esc, focus returns to the photo). */
export default function Lightbox({ images }: { images: Img[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [i, setI] = useState(0);
  const n = images.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  const open = (k: number, btn: HTMLButtonElement) => {
    opener.current = btn;
    setI(k);
    dlg.current?.showModal();
  };

  useEffect(() => {
    const d = dlg.current!;
    const onKey = (e: KeyboardEvent) => {
      if (!d.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const onClose = () => opener.current?.focus();
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("close", onClose);
    };
  }, [go]);

  const cur = images[i];
  const [w, h] = DIMS[cur.src] ?? [1200, 1500];
  return (
    <>
      <RiseIn className={s.masonry}>
        {images.map((im, k) => {
          return (
            <button key={im.src} type="button" className={s.item} onClick={(e) => open(k, e.currentTarget)} aria-label={`View photo: ${im.alt}`}>
              <Photo image={im} alt="" className={s.thumb} natural sizes="(max-width: 767px) 92vw, (max-width: 991px) 46vw, 31vw" />
            </button>
          );
        })}
      </RiseIn>

      <dialog ref={dlg} className={s.dialog} aria-label="Photo viewer" onClick={(e) => e.target === dlg.current && dlg.current.close()}>
        <div className={s.stage}>
          <Image
            key={cur.src}
            src={cur.src}
            alt={cur.alt}
            width={w}
            height={h}
            quality={90}
            sizes="92vw"
            className={s.big}
          />
          <p className={s.caption}>
            {cur.alt} <span className={s.count}>{i + 1} / {n}</span>
          </p>
        </div>
        <button type="button" className={`${s.nav} ${s.prev}`} onClick={() => go(-1)} aria-label="Previous photo">
          ←
        </button>
        <button type="button" className={`${s.nav} ${s.next}`} onClick={() => go(1)} aria-label="Next photo">
          →
        </button>
        <button type="button" className={s.close} onClick={() => dlg.current?.close()} aria-label="Close viewer" autoFocus>
          ✕
        </button>
      </dialog>
    </>
  );
}
