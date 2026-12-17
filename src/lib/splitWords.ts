/**
 * Brief §8.11, rendered by React instead of a TreeWalker: a string becomes
 * alternating word / whitespace tokens. FlashWords wraps each word in a span.
 */
export function splitWords(text: string): { word: boolean; value: string }[] {
  return text
    .split(/(\s+)/)
    .filter((t) => t.length > 0)
    .map((value) => ({ word: !/^\s+$/.test(value), value }));
}
