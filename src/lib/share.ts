import type { Metadata } from "next";

/** The share preview every page uses: the logo badge image, with the page's own title and link. */
export const SHARE_IMAGE = { url: "/og.jpg?v=2", width: 1200, height: 630, type: "image/jpeg", alt: "Krk Threading Salon and Spa logo" };

export function share(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  const full = `${title} | Krk Threading Salon & Spa`;
  return {
    openGraph: {
      type: "website",
      siteName: "Krk Threading Salon & Spa",
      locale: "en_US",
      title: full,
      description,
      url: path,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [{ url: SHARE_IMAGE.url, alt: SHARE_IMAGE.alt }] },
  };
}
