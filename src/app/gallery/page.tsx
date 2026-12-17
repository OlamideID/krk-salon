import type { Metadata } from "next";
import { share } from "@/lib/share";
import { galleryPage } from "@/lib/content";
import PageHead from "@/components/sub/PageHead";
import Lightbox from "./Lightbox";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of brows, henna, facials and happy clients at Krk Threading Salon and Spa in North Hollywood.",
  alternates: { canonical: "/gallery" },
  ...share("Gallery", "Photos of brows, henna, facials and happy clients at Krk Threading Salon and Spa in North Hollywood.", "/gallery"),
};

export default function GalleryPage() {
  return (
    <main id="main" className="page">
      <div className="sub__wrap">
        <PageHead tag="Gallery" title="Our" accent="work." lead={`${galleryPage.length} photos from the salon. Select any photo to see it larger.`} />
        <Lightbox images={galleryPage} />
      </div>
    </main>
  );
}
