import type { Metadata } from "next";
import { share } from "@/lib/share";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePages, salon } from "@/lib/content";
import Photo from "@/components/ui/Photo";
import RiseIn from "@/components/ui/RiseIn";
import Visit from "@/components/Visit";
import s from "@/components/sub/Sub.module.css";
import v from "./Service.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = servicePages.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} in North Hollywood`,
    description: p.intro.slice(0, 155),
    alternates: { canonical: `/services/${p.slug}` },
    ...share(`${p.name} in North Hollywood`, p.intro.slice(0, 155), `/services/${p.slug}`),
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const p = servicePages.find((x) => x.slug === slug);
  if (!p) notFound();
  const [hero, ...more] = p.images;

  return (
    <main id="main" className="page">
      <div className="sub__wrap">
        <header className={v.hero}>
          <div className={v.heroText}>
            <p className="u-tag">
              <Link href="/#services" className={v.crumb}>
                Services
              </Link>{" "}
              / {p.name}
            </p>
            <h1 className="sub__title">
              {p.title[0]} <span className="it">{p.title[1]}</span>
            </h1>
            <p className="sub__lead">{p.intro}</p>
            <div className={v.ctas}>
              <a href={salon.phoneHref} className="btn u-btn">
                Call {salon.phone}
              </a>
              <Link href="/contact" className={v.ghost}>
                Send a message
              </Link>
            </div>
          </div>
          {hero && (
            <div className={v.heroPh}>
              <Photo
                image={hero}
                className={v.tile}
                natural
                priority
                sizes="(max-width: 991px) 92vw, 46vw"
              />
            </div>
          )}
        </header>

        <div className={v.body}>
          <div className={v.copy}>
            {p.page && (
              <section aria-labelledby="about-service">
                <h2 id="about-service" className={s.sectionTitle}>
                  {p.page.heading}
                </h2>
                <p className={v.long}>{p.page.body}</p>
              </section>
            )}
            <section aria-labelledby="highlights">
              <h2 id="highlights" className={s.sectionTitle}>
                {p.page ? "At a glance" : `About ${p.name.toLowerCase()}`}
              </h2>
              <ul className={s.points}>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </section>
          </div>
          <div className={v.side}>
            <aside className={s.panel} aria-label="Book this treatment">
              <h2>Book by phone</h2>
              <a href={salon.phoneHref} className={s.big}>
                {salon.phone}
              </a>
              {/* TODO: prices and durations are not published yet (see content.ts) */}
              <p className="u-body-2 u-fonts-64">
                Call for current prices and appointment times. Closed Tuesdays.
              </p>
              <a href={salon.phoneHref} className="btn u-btn">
                Call to book
              </a>
            </aside>
            {more.length > 0 && (
              <RiseIn className={v.more}>
                {more.map((im, i) => (
                  <Photo
                    key={im.src + i}
                    image={im}
                    className={v.tile}
                    natural
                    sizes="(max-width: 991px) 92vw, 36vw"
                  />
                ))}
              </RiseIn>
            )}
          </div>
        </div>

        <nav
          aria-label="Other services"
          className="sub__head"
          style={{ gap: "1.25rem" }}
        >
          <h2 className={s.sectionTitle}>All services</h2>
          <ul className={s.others}>
            {servicePages.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  aria-current={o.slug === p.slug ? "page" : undefined}
                >
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Visit />
    </main>
  );
}
