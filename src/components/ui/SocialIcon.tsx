import { siInstagram, siFacebook, siYelp, siGoogle, siX, siYoutube } from "simple-icons";

// Official brand marks from simple-icons (CC0), keyed by the socials in content.ts.
const ICONS = {
  instagram: siInstagram,
  facebook: siFacebook,
  yelp: siYelp,
  google: siGoogle,
  x: siX,
  youtube: siYoutube,
} as const;

export type SocialKey = keyof typeof ICONS;

/** A brand mark in currentColor; decorative, since the link beside it carries the name. */
export default function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="currentColor">
      <path d={ICONS[name].path} />
    </svg>
  );
}

export const brandHex = (name: SocialKey) => `#${ICONS[name].hex}`;
