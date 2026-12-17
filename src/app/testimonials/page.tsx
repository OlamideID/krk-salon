import type { Metadata } from "next";
import { share } from "@/lib/share";
import { reviews, reviewsUrl, formatDate } from "@/lib/content";
import PageHead from "@/components/sub/PageHead";
import s from "@/components/sub/Sub.module.css";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients say about Krk Threading Salon and Spa in North Hollywood, from Yelp.",
  alternates: { canonical: "/testimonials" },
  ...share("Testimonials", "What clients say about Krk Threading Salon and Spa in North Hollywood, from Yelp.", "/testimonials"),
};

export default function TestimonialsPage() {
  return (
    <main id="main" className="page">
      <div className="sub__wrap">
        <PageHead
          tag="Testimonials"
          title="Kind"
          accent="words."
          lead="Seven reviews from our clients on Yelp, quoted exactly as they were written."
        />
        <ul className={s.reviews}>
          {reviews.map((r) => (
            <li key={r.name} className={s.review}>
              <blockquote>
                <p>“{r.text}”</p>
              </blockquote>
              <div>
                <p className="u-title-2">{r.name}</p>
                <p className="u-small-text-1 u-fonts-64">
                  <time dateTime={r.date}>{formatDate(r.date)}</time> · {r.source}
                </p>
              </div>
              <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">
                Read on Yelp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
