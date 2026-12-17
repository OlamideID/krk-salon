/** Brief §8.6 label scramble: 20 frames, 20 ms apiece, "•" for unresolved characters. Returns a cancel function. */
export function scramble(el: HTMLElement, to: string): () => void {
  const from = el.textContent ?? "";
  const T = 20;
  const L = Math.max(from.length, to.length);
  let f = 0;
  const id = window.setInterval(() => {
    f++;
    if (f > T) {
      el.textContent = to;
      window.clearInterval(id);
      return;
    }
    let out = "";
    for (let i = 0; i < L; i++) out += i < to.length && f / T > i / L ? to[i] : "•";
    el.textContent = out;
  }, 20);
  return () => window.clearInterval(id);
}
