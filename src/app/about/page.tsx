import type { Metadata } from "next";
import { share } from "@/lib/share";
import { img, salon } from "@/lib/content";
import PageHead from "@/components/sub/PageHead";
import RiseIn from "@/components/ui/RiseIn";
import Photo from "@/components/ui/Photo";
import Visit from "@/components/Visit";
import Watch from "@/components/Watch";
import s from "@/components/sub/Sub.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "A friendly beauty salon on Lankershim Blvd in North Hollywood: threading, facials, waxing, lashes and more.",
  alternates: { canonical: "/about" },
  ...share("About", "A friendly beauty salon on Lankershim Blvd in North Hollywood: threading, facials, waxing, lashes and more.", "/about"),
};

export default function AboutPage() {
  return (
    <main id="main" className="page">
      <div className="sub__wrap">
        <PageHead tag="About us" title="Look and feel your" accent="best." />
        <div className={s.split}>
          <div className="prose">
            {salon.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              <a href={salon.phoneHref} className="btn u-btn" style={{ marginTop: "1rem" }}>
                Call to book
              </a>
            </p>
          </div>
          <RiseIn className={`${s.photos} ${s.two}`}>
            <Photo image={img.threadingSalon} className={s.tile} natural sizes="(max-width: 991px) 46vw, 24vw" priority />
            <Photo image={img.happyClient} className={s.tile} natural sizes="(max-width: 991px) 46vw, 24vw" />
          </RiseIn>
        </div>
      </div>
      <Watch />
      <Visit />
    </main>
  );
}
