#!/usr/bin/env node
// Section screenshots for design review.
//   node scripts/shots.mjs --base http://localhost:3210 --out docs/screens --widths 1440,390 [--only hero,services] [--night] [--reduced] [--path /]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  if (i === -1) return d;
  const v = process.argv[i + 1];
  return !v || v.startsWith("--") ? true : v;
};
const base = arg("base", "http://localhost:3210");
const out = arg("out", "docs/screens");
const widths = String(arg("widths", "1440,390")).split(",").map(Number);
const only = arg("only", "") ? String(arg("only")).split(",") : null;
const night = !!arg("night", false);
const reduced = !!arg("reduced", false);
const path = String(arg("path", "/"));
const intro = !!arg("intro", false);

// [name, selector, scroll offset in viewport heights]
const SECTIONS = [
  ["hero", "#hero", 0],
  ["services", "#services", 0],
  ["services-full-menu", "[data-full-menu]", -0.3],
  ["categories", "#categories", 0],
  ["welcome", "#welcome", 0],
  ["welcome-cards", "#welcome ul", -0.15],
  ["gallery", "#gallery", 0],
  ["treatments-1", "#threading", 0],
  ["treatments-2", "#facials", 0],
  ["treatments-3", "#microblading", 0],
  ["treatments-4", "#lashes", 0],
  ["reviews", "#reviews", 0],
  ["watch", "#watch", 0],
  ["visit", "#visit", 0],
  ["footer", "footer", -0.6],
];

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const w of widths) {
  const h = w <= 767 ? 844 : w <= 991 ? 1100 : 900;
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  await ctx.addInitScript(
    ([n]) => {
      try {
        localStorage.setItem("krk_preloader_v1", "1");
        if (n) localStorage.setItem("krk-light", "false");
      } catch {}
    },
    [night],
  );
  const page = await ctx.newPage();
  const logs = [];
  page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && logs.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => logs.push(`pageerror: ${e.message}`));
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(intro ? 600 : 3500);
  const tag = `${w}${night ? "-night" : ""}${reduced ? "-rm" : ""}`;
  if (path !== "/") {
    const name = path.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home";
    // scroll through once so scroll-triggered reveals and lazy embeds run, then return to the top
    for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 400) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${out}/${name}-${tag}.png`, fullPage: true });
    console.log("saved", name, tag);
  } else {
    for (const [name, sel, off] of SECTIONS) {
      if (only && !only.includes(name)) continue;
      const el = await page.$(sel);
      if (!el) {
        console.log("missing", name);
        continue;
      }
      await page.evaluate(
        ([s, o]) => {
          const e = document.querySelector(s);
          const y = e.getBoundingClientRect().top + window.scrollY + o * window.innerHeight;
          window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
        },
        [sel, off],
      );
      await page.waitForTimeout(1300);
      await page.screenshot({ path: `${out}/${name}-${tag}.png` });
      console.log("saved", name, tag);
    }
  }
  if (logs.length) console.log(`console @${w}:\n  ` + [...new Set(logs)].slice(0, 15).join("\n  "));
  await ctx.close();
}
await browser.close();
