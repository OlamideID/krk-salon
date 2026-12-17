import { splitWords } from "@/lib/splitWords";

/** Renders text as word spans (.fw) for the word-flash animations (brief §8.3, §8.10). */
export default function FlashWords({ children, className = "fw" }: { children: string; className?: string }) {
  return (
    <>
      {splitWords(children).map((t, i) =>
        t.word ? (
          <span key={i} className={className}>
            {t.value}
          </span>
        ) : (
          t.value
        ),
      )}
    </>
  );
}
