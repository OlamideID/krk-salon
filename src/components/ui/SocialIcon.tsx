import { siInstagram, siFacebook, siYelp, siGoogle, siX, siYoutube } from "simple-icons";

// Official brand marks from simple-icons (CC0), keyed by the socials in content.ts.
// simple-icons has no Google Business Profile mark, so that one is a plain storefront glyph drawn here.
const storefront = {
  hex: "4285F4",
  path: "M3.2 3h17.6l1.7 5.6a3.1 3.1 0 0 1-5.3 2.6 3.1 3.1 0 0 1-4.6 0 3.1 3.1 0 0 1-4.6 0A3.1 3.1 0 0 1 1.5 8.6ZM4 12.6c.8.3 1.7.4 2.6.2a4.9 4.9 0 0 0 2.7-1 4.9 4.9 0 0 0 5.4 0 4.9 4.9 0 0 0 2.7 1c.9.2 1.8.1 2.6-.2V21H4Zm6 3.4V21h4v-5Z",
};
const ICONS = {
  instagram: siInstagram,
  facebook: siFacebook,
  yelp: siYelp,
  google: siGoogle,
  googlebusiness: storefront,
  x: siX,
  youtube: siYoutube,
} as const;

export type SocialKey = keyof typeof ICONS;

/** A brand mark in currentColor; decorative, since the link beside it carries the name. */
export default function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="currentColor" fillRule="evenodd">
      <path d={ICONS[name].path} />
    </svg>
  );
}

export const brandHex = (name: SocialKey) => `#${ICONS[name].hex}`;
