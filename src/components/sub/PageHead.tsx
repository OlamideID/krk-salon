import type { ReactNode } from "react";

/** Shared subpage heading: tag, h1 with one italic accent word, optional lead. */
export default function PageHead({
  tag,
  title,
  accent,
  lead,
}: {
  tag: string;
  title: string;
  accent: string;
  lead?: ReactNode;
}) {
  return (
    <header className="sub__head">
      <p className="u-tag">{tag}</p>
      <h1 className="sub__title">
        {title} <span className="it">{accent}</span>
      </h1>
      {lead && <p className="sub__lead">{lead}</p>}
    </header>
  );
}
