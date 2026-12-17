import Image from "next/image";
import type { CSSProperties } from "react";
import type { Img } from "@/lib/content";
import dims from "@/lib/image-dims.json";

type Props = {
  image: Img;
  /** override the image's own alt (e.g. "" for decorative duplicates) */
  alt?: string;
  fy?: number;
  fx?: number;
  priority?: boolean;
  sizes?: string;
  /** box matches the photo's own aspect ratio and is capped at its real width */
  natural?: boolean;
  className?: string;
  style?: CSSProperties;
  [data: `data-${string}`]: string | undefined;
};

const DIMS = dims as unknown as Record<string, [number, number]>;

/**
 * Every photo tile on the site: a .ph box with a cover-fitted next/image inside.
 * natural: the box takes the photo's own shape and is never wider than the photo's real pixel
 * width, so the photo is never stretched or blown up past its resolution.
 */
export default function Photo({ image, alt, fy, fx, priority, sizes = "50vw", natural, className, style, ...data }: Props) {
  const y = fy ?? image.fy ?? 0.5;
  const x = fx ?? image.fx ?? 0.5;
  const isSvg = image.src.endsWith(".svg");
  const nat = DIMS[image.src];
  const box: CSSProperties | undefined =
    natural && nat ? { aspectRatio: `${nat[0]} / ${nat[1]}`, width: "100%", maxWidth: nat[0], ...style } : style;
  return (
    <div className={className ? `ph ${className}` : "ph"} style={box} {...data}>
      <Image
        src={image.src}
        alt={alt ?? image.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={90}
        unoptimized={isSvg}
        style={{ objectFit: "cover", objectPosition: `${Math.round(x * 100)}% ${Math.round(y * 100)}%` }}
      />
    </div>
  );
}
