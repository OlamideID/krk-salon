import type { Metadata, Viewport } from "next";
import { SHARE_IMAGE } from "@/lib/share";
import { Inter, Instrument_Serif } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SvgSprite from "@/components/ui/SvgSprite";
import FontsReady from "@/components/ui/FontsReady";
import { salon, fullAddress, hours, socials } from "@/lib/content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif", display: "swap" });

const description =
  "Eyebrow threading, facials, microblading, BB Glow and lash lifts on Lankershim Blvd in North Hollywood. Friendly, skilled staff. Call (323) 831-7180 to book.";

export const metadata: Metadata = {
  metadataBase: new URL(salon.url),
  title: { default: "Krk Threading Salon & Spa — North Hollywood", template: "%s · Krk Threading Salon & Spa" },
  description,
  openGraph: {
    type: "website",
    siteName: "Krk Threading Salon & Spa",
    title: "Krk Threading Salon & Spa — North Hollywood",
    description,
    url: "/",
    // the salon's logo badge on the site's blush background; ?v= busts platforms' preview caches
    images: [SHARE_IMAGE],
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Krk Threading Salon & Spa — North Hollywood", description, images: [{ url: "/og.jpg?v=2", alt: "Krk Threading Salon and Spa logo" }] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f9f0f5",
};

// Runs before paint. is-loading only on a hard load of "/" without reduced motion (brief §4, §9).
const headScript = `(function(){var h=document.documentElement;h.classList.add('is-loading');if(location.pathname!=='/'||matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.remove('is-loading');})();`;
// Theme with no flash: blush (light) is the default; "false" means night.
const themeScript = `try{if(localStorage.getItem('krk-light')==='false')document.body.classList.remove('light')}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: salon.name,
  url: salon.url,
  telephone: "+1-323-831-7180",
  image: `${salon.url}/og.jpg?v=2`,
  logo: `${salon.url}/icon.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: salon.address.street,
    addressLocality: salon.address.city,
    addressRegion: salon.address.region,
    postalCode: salon.address.postalCode,
    addressCountry: salon.address.country,
  },
  areaServed: { "@type": "City", name: "North Hollywood" },
  hasMap: salon.mapsUrl,
  openingHoursSpecification: hours
    .filter((d) => d.open)
    .map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${d.schema}`,
      opens: d.open,
      closes: d.close,
    })),
  sameAs: Object.values(socials).map((s) => s.href),
  description: `Threading, facials, waxing, microblading, BB Glow, lash lifts and extensions at ${fullAddress}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`is-loading ${inter.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="body light" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SvgSprite />
        <FontsReady />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
