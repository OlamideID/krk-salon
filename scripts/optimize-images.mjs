// Builds the web copies in public/images/krk/*.webp from the originals in raw/.
// High quality on purpose: next/image re-encodes these per screen size, so the copies keep
// every original pixel up to 2560px on the long edge and use near-visually-lossless webp.
//   node scripts/optimize-images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const RAW = "public/images/krk/raw";
const OUT = "public/images/krk";
const DIMS = "src/lib/image-dims.json";
const MAX = 2560;

// Banners on the old site had a dark overlay baked into the file (it sat behind white text).
// Stretch their levels back so the photo reads as a photo, not a brown blur.
const LEVEL = new Set(["img-1008346", "img-1008348"]);

const dims = fs.existsSync(DIMS) ? JSON.parse(fs.readFileSync(DIMS, "utf8")) : {};

for (const f of fs.readdirSync(RAW)) {
  if (!/\.(jpe?g|png)$/i.test(f) || f.startsWith("logo")) continue;
  const name = f.replace(/\.[^.]+$/, "");
  let img = sharp(path.join(RAW, f)).rotate().resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true });
  if (LEVEL.has(name)) img = img.normalise({ lower: 1, upper: 99.5 }).modulate({ saturation: 0.85 });
  const out = path.join(OUT, name + ".webp");
  const info = await img.webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(out);
  dims[`/images/krk/${name}.webp`] = [info.width, info.height];
  console.log(name.padEnd(14), `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}kB`);
}

fs.writeFileSync(DIMS, JSON.stringify(dims, null, 1) + "\n");
console.log("dims ->", DIMS);
