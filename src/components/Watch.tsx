"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@/lib/gsap";
import { initScrollFlashes } from "@/lib/flash";
import { riseIn } from "@/lib/reveal";
import { video } from "@/lib/content";
import Photo from "./ui/Photo";
import FlashWords from "./ui/FlashWords";
import s from "./Watch.module.css";

/**
 * The salon's YouTube video. A poster + play button first; the youtube-nocookie
 * player only loads (and contacts YouTube) once someone presses play.
 */
export default function Watch() {
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  useGSAP(
    () => {
      const el = root.current!;
      initScrollFlashes(el);
      riseIn(el.querySelector("[data-frame]"), el.querySelector("[data-frame]")!, { y: "5rem", scale: 0.96 });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="watch" className={s.watch}>
      <div className={s.left}>
        <p className="u-tag">Watch</p>
        <h2 className={s.h} data-flash>
          <FlashWords>See our work in</FlashWords>{" "}
          <span className="it">
            <FlashWords>motion.</FlashWords>
          </span>
        </h2>
        <a href={video.watchUrl} className={s.link} target="_blank" rel="noopener noreferrer">
          Watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

      <div className={s.frame} data-frame>
        {playing ? (
          <iframe
            className={s.iframe}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={`${video.title} (YouTube video)`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className={s.poster} onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`}>
            <Photo image={video.poster} alt="" className={s.posterPh} sizes="(max-width: 991px) 92vw, 60vw" />
            <span className={s.play} aria-hidden="true">
              {/* YouTube play button (YouTube brand mark, used to link to the salon's YouTube video) */}
              <svg viewBox="0 0 68 48">
                <path
                  d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                  fill="#FF0000"
                  className={s.yt}
                />
                <path d="M45 24 27 14v20z" fill="#fff" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
