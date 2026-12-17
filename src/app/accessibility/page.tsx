import type { Metadata } from "next";
import { share } from "@/lib/share";
import { salon } from "@/lib/content";
import PageHead from "@/components/sub/PageHead";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  alternates: { canonical: "/accessibility" },
  ...share("Accessibility Statement", "How Krk Threading Salon and Spa makes this website accessible.", "/accessibility"),
};

// TODO: client to review this statement (and add a named contact if they want one).
export default function AccessibilityPage() {
  return (
    <main id="main" className="page">
      <div className="sub__wrap">
        <PageHead tag="Accessibility" title="Accessibility" accent="statement." />
        <div className="prose">
          <p>
            We want everyone to be able to find us, read about our services and book an appointment. This website aims to
            meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
          </p>
          <p>
            Every page works with a keyboard, focus is always visible, and text meets contrast guidelines in both the light
            and dark themes. If your device asks for reduced motion, the site switches off its animations, including the
            opening screen, the rotating photos and the moving rows.
          </p>
          <p>
            If anything on the site is hard to use, please tell us. Call{" "}
            <a href={salon.phoneHref}>{salon.phone}</a> or use the <a href="/contact">contact page</a>, and we&rsquo;ll
            help you book and fix the problem.
          </p>
        </div>
      </div>
    </main>
  );
}
