/** Brief §6.0 sprite (spin, spark, plus a phone glyph for the header). The logo symbol is kept as a fallback mark. */
export default function SvgSprite() {
  const bars = [1, 0.3, 0.6, 0.2, 0.4, 0.5, 0.8, 0.1];
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="logo" viewBox="0 0 56 56">
          <rect x="20" y="2" width="16" height="16" rx="4" transform="rotate(45 28 10)" fill="currentColor" />
          <rect x="34" y="16" width="16" height="16" rx="4" transform="rotate(45 42 24)" fill="currentColor" opacity=".55" />
          <rect x="6" y="16" width="16" height="16" rx="4" transform="rotate(45 14 24)" fill="currentColor" opacity=".8" />
          <rect x="20" y="30" width="16" height="16" rx="4" transform="rotate(45 28 38)" fill="currentColor" opacity=".35" />
        </symbol>
        <symbol id="spin" viewBox="0 0 56 56">
          {bars.map((o, i) => (
            <rect key={i} x="25" y="4" width="6" height="14" rx="3" fill="currentColor" opacity={o} transform={`rotate(${i * 45} 28 28)`} />
          ))}
        </symbol>
        <symbol id="spark" viewBox="0 0 32 32">
          <path
            d="M16 4c.9 5.2 3.4 7.6 10 10-6.6 2.4-9.1 4.8-10 10-.9-5.2-3.4-7.6-10-10 6.6-2.4 9.1-4.8 10-10z"
            fill="currentColor"
          />
          <circle cx="25" cy="25" r="2.2" fill="currentColor" />
          <circle cx="7" cy="7" r="1.6" fill="currentColor" />
        </symbol>
        <symbol id="phone" viewBox="0 0 16 16">
          <path
            d="M5.2 1.6 3.4 2c-.9.2-1.5 1-1.4 1.9.5 5 4.6 9.6 9.9 10.1.9.1 1.7-.5 1.9-1.4l.4-1.8c.1-.5-.1-1-.6-1.2l-2.2-1c-.4-.2-.9-.1-1.2.3l-.8 1c-1.6-.8-2.9-2.1-3.7-3.7l1-.8c.4-.3.5-.8.3-1.2l-1-2.2c-.2-.4-.7-.7-1.2-.6z"
            fill="currentColor"
          />
        </symbol>
      </defs>
    </svg>
  );
}

export const Use = ({ id, className }: { id: string; className?: string }) => (
  <svg className={className} aria-hidden="true" focusable="false">
    <use href={`#${id}`} />
  </svg>
);
