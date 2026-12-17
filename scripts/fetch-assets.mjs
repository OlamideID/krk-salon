#!/usr/bin/env node
// Downloads the salon's own images from treadingnorthhollywood.com into
// public/images/krk/raw/ and writes public/images/krk/manifest.json.
// No dependencies: Node 18+ (global fetch). Same-domain only.
//
//   node scripts/fetch-assets.mjs

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/images/krk/raw");
const MANIFEST = path.join(ROOT, "public/images/krk/manifest.json");
const ORIGIN = "https://treadingnorthhollywood.com";
const HOST = new URL(ORIGIN).host;
const UA = "Mozilla/5.0 (compatible; krk-redesign-asset-fetch/1.0)";

const GALLERY = [
  "/images/1008349/0_0.jpg",
  "/images/1008350/0_0.jpg",
  "/images/1008351/0_0.jpg",
  "/images/1008352/0_0.jpg",
  "/images/1008353/0_0.jpg",
  "/images/1008354/0_0.jpg",
  "/images/1008355/0_0.jpg",
  "/images/1009317/0_0.png",
  "/images/1011961/0_0.png",
  "/images/1011957/0_0.jpg",
];

const PAGES = [
  "/",
  "/about_us",
  "/services",
  "/facials",
  "/microdermabrasion",
  "/microblading",
  "/bb-glow-facials",
  "/testimonials",
  "/gallery",
  "/contact",
];

const IMG_EXT = /\.(jpe?g|png|webp|gif|svg|ico|avif)$/i;
// Social icons, phone glyphs, map badges, tracking pixels.
const SKIP = /(\/sm_[a-z_]+\.|phone_icon|gold_star|grey_star|link_graphic|map[_-]?badge|pixel|spacer|blank\.gif|1x1|tracking|\/fonts\/)/i;

async function get(url, as = "text") {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, { headers: { "user-agent": UA }, redirect: "follow" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return as === "text" ? await res.text() : Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt === 2) throw err;
      await new Promise((r) => setTimeout(r, 800));
    }
  }
}

/** Every image-ish URL referenced by a page, resolved against the page URL. */
function collect(html, pageUrl) {
  const found = new Map(); // url -> kind
  const add = (raw, kind = "img") => {
    if (!raw) return;
    raw = raw.trim().replace(/&amp;/g, "&").replace(/^['"]|['"]$/g, "");
    if (!raw || raw.startsWith("data:")) return;
    let u;
    try {
      u = new URL(raw, pageUrl);
    } catch {
      return;
    }
    if (u.host !== HOST) return; // same domain only
    u.hash = "";
    if (!IMG_EXT.test(u.pathname)) return;
    if (SKIP.test(u.pathname)) return;
    if (!found.has(u.href) || kind !== "img") found.set(u.href, kind);
  };
  const attr = (tag, name) => {
    const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
    return m ? (m[2] ?? m[3]) : null;
  };
  const srcset = (v, kind) => v && v.split(",").forEach((part) => add(part.trim().split(/\s+/)[0], kind));

  for (const tag of html.match(/<img\b[^>]*>/gi) ?? []) {
    add(attr(tag, "src"));
    add(attr(tag, "data-src"));
    srcset(attr(tag, "srcset"));
    srcset(attr(tag, "data-srcset"));
  }
  for (const tag of html.match(/<source\b[^>]*>/gi) ?? []) {
    srcset(attr(tag, "srcset"));
    srcset(attr(tag, "data-srcset"));
  }
  for (const tag of html.match(/<link\b[^>]*>/gi) ?? []) {
    const rel = (attr(tag, "rel") || "").toLowerCase();
    if (rel.includes("apple-touch-icon")) add(attr(tag, "href"), "apple-touch-icon");
    else if (rel.includes("icon")) add(attr(tag, "href"), "favicon");
  }
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const p = (attr(tag, "property") || attr(tag, "name") || "").toLowerCase();
    if (p === "og:image" || p === "twitter:image") add(attr(tag, "content"), "og:image");
  }
  // Header logo: any <img> inside the element with id/class "logo".
  const logoBlock = html.match(/<[^>]+(?:id|class)="[^"]*logo[^"]*"[^>]*>([\s\S]{0,1500}?)<\/(?:a|div|header)>/i);
  if (logoBlock) for (const tag of logoBlock[1].match(/<img\b[^>]*>/gi) ?? []) add(attr(tag, "src") || attr(tag, "data-src"), "logo");
  // CSS background images (inline styles and <style> blocks).
  for (const m of html.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) add(m[2], "background");
  for (const m of html.matchAll(/data-(?:bg|background)(?:-image)?\s*=\s*"([^"]+)"/gi)) add(m[1], "background");
  return found;
}

/** /images/<id>/<w>_<h>.<ext>  ->  key "img:<id>", preferring the 0_0 original in jpg/png. */
function canonical(href) {
  const u = new URL(href);
  const m = u.pathname.match(/^\/images\/(\d+)\/(\d+)_(\d+)\.(\w+)$/);
  if (!m) return { key: u.href, url: u.href, rank: 0 };
  const [, id, w, h, ext] = m;
  const original = w === "0" && h === "0";
  const rank = (original ? 10 : 0) + (/webp|avif/i.test(ext) ? 0 : 5);
  return { key: `img:${id}`, id, url: u.href, rank };
}

function dimensions(buf) {
  try {
    if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
    if (buf.toString("ascii", 0, 3) === "GIF") return { w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
    if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
      const chunk = buf.toString("ascii", 12, 16);
      if (chunk === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
      if (chunk === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
      if (chunk === "VP8L") {
        const b = buf.readUInt32LE(21);
        return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
      }
    }
    if (buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i < buf.length) {
        if (buf[i] !== 0xff) { i++; continue; }
        const marker = buf[i + 1];
        const len = buf.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
          return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
        i += 2 + len;
      }
    }
    if (buf.readUInt16LE(0) === 0 && buf.readUInt16LE(2) === 1) return { w: buf[6] || 256, h: buf[7] || 256 };
    if (/<svg/i.test(buf.toString("utf8", 0, 512))) {
      const s = buf.toString("utf8", 0, 2048);
      const vb = s.match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/);
      return vb ? { w: +vb[1], h: +vb[2] } : null;
    }
  } catch {}
  return null;
}

const extOf = (url) => path.extname(new URL(url).pathname).toLowerCase().replace(".jpeg", ".jpg");

async function main() {
  await mkdir(OUT, { recursive: true });
  const failures = [];
  const assets = new Map(); // key -> { url, rank, pages:Set, kinds:Set, name? }
  const seenCss = new Set();

  const register = (href, page, kind, name) => {
    const c = canonical(href);
    const cur = assets.get(c.key);
    if (!cur) assets.set(c.key, { ...c, pages: new Set([page]), kinds: new Set([kind]), name });
    else {
      cur.pages.add(page);
      cur.kinds.add(kind);
      if (c.rank > cur.rank) Object.assign(cur, { url: c.url, rank: c.rank });
      if (name && !cur.name) cur.name = name;
    }
  };

  GALLERY.forEach((p, i) => register(ORIGIN + p, "(gallery list)", "gallery", `gallery-${String(i + 1).padStart(2, "0")}`));

  for (const page of PAGES) {
    const pageUrl = ORIGIN + page;
    try {
      const html = await get(pageUrl);
      const found = collect(html, pageUrl);
      // linked same-domain stylesheets can hold background images
      for (const m of html.matchAll(/<link\b[^>]*rel=["']?stylesheet[^>]*>/gi)) {
        const href = m[0].match(/href=["']([^"']+)["']/i)?.[1];
        if (!href) continue;
        const cssUrl = new URL(href, pageUrl);
        if (cssUrl.host !== HOST || seenCss.has(cssUrl.href)) continue;
        seenCss.add(cssUrl.href);
        try {
          const css = await get(cssUrl.href);
          for (const mm of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
            const u = new URL(mm[2], cssUrl.href);
            if (u.host === HOST && IMG_EXT.test(u.pathname) && !SKIP.test(u.pathname)) found.set(u.href, "background");
          }
        } catch (err) {
          failures.push({ url: cssUrl.href, error: err.message });
        }
      }
      for (const [href, kind] of found) register(href, page, kind);
      console.log(`page ${page.padEnd(20)} ${found.size} refs`);
    } catch (err) {
      console.warn(`! page ${page} failed: ${err.message}`);
      failures.push({ url: pageUrl, error: err.message });
    }
  }

  // Images referenced as a resized variant only: also try the 0_0 original in jpg/png.
  for (const a of assets.values()) {
    if (a.id && a.rank < 15) a.fallbacks = [`${ORIGIN}/images/${a.id}/0_0.jpg`, `${ORIGIN}/images/${a.id}/0_0.png`];
  }

  const manifest = [];
  for (const a of assets.values()) {
    const kinds = [...a.kinds];
    let name = a.name;
    if (!name && kinds.includes("logo")) name = "logo";
    else if (!name && kinds.includes("favicon")) name = "favicon";
    else if (!name && kinds.includes("apple-touch-icon")) name = "apple-touch-icon";
    else if (!name && a.id) name = `img-${a.id}`;
    else if (!name) name = path.basename(new URL(a.url).pathname, extOf(a.url));

    let buf = null;
    let url = a.url;
    for (const candidate of [...(a.fallbacks ?? []), a.url]) {
      try {
        buf = await get(candidate, "buffer");
        url = candidate;
        break;
      } catch (err) {
        if (candidate === a.url) {
          console.warn(`! ${a.url} failed: ${err.message}`);
          failures.push({ url: a.url, error: err.message });
        }
      }
    }
    if (!buf) continue;
    const file = `${name}${extOf(url)}`;
    await writeFile(path.join(OUT, file), buf);
    const dim = dimensions(buf);
    manifest.push({
      file: `raw/${file}`,
      source: url,
      foundOn: [...a.pages],
      role: kinds,
      width: dim?.w ?? null,
      height: dim?.h ?? null,
      bytes: buf.length,
    });
    console.log(`  ${file.padEnd(26)} ${dim ? `${dim.w}x${dim.h}` : "?"}  ${(buf.length / 1024).toFixed(0)} KB`);
  }

  manifest.sort((a, b) => a.file.localeCompare(b.file));
  await writeFile(MANIFEST, JSON.stringify({ origin: ORIGIN, fetchedAt: new Date().toISOString(), files: manifest, failures }, null, 2));
  console.log(`\n${manifest.length} files saved, ${failures.length} failures -> ${path.relative(ROOT, MANIFEST)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
