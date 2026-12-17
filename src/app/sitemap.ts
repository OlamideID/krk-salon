import type { MetadataRoute } from "next";
import { salon, servicePages } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = salon.url;
  const pages = ["", "/about", "/gallery", "/testimonials", "/contact", "/accessibility"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...servicePages.map((s) => ({ url: `${base}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
