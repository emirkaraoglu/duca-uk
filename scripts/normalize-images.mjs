// Gives every product cut-out the same visual weight: trims the transparent margin,
// scales the product so its area matches a common target (capped by its longest side),
// and centres it on a square transparent canvas.
//
//   node scripts/normalize-images.mjs public/products/drx20/1.webp   -> only the files given, in place
//   node scripts/normalize-images.mjs                                -> every product image + the hero set
//
// Input can be PNG or WebP with a transparent background; the result is always WebP.
// Hero images are written to public/site/hero/<name>.webp from the sources listed below (missing ones are skipped).
import sharp from "sharp";
import { existsSync, globSync, mkdirSync } from "node:fs";
import { rename } from "node:fs/promises";

const AREA = 0.7; // sqrt(w*h) of the product as a share of the canvas side
const MAX_SIDE = 0.92; // longest side never exceeds this share of the canvas

async function normalize(src, dest, size) {
  const trimmed = await sharp(src).ensureAlpha().trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = trimmed.info;
  const s = Math.min((AREA * size) / Math.sqrt(w * h), (MAX_SIDE * size) / Math.max(w, h));
  const nw = Math.round(w * s);
  const nh = Math.round(h * s);
  const product = await sharp(trimmed.data).resize(nw, nh, { kernel: "lanczos3" }).toBuffer();
  const tmp = dest + ".tmp.webp";
  await sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: product, left: Math.round((size - nw) / 2), top: Math.round((size - nh) / 2) }])
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toFile(tmp);
  await rename(tmp, dest);
  console.log(dest, `${w}x${h} -> ${nw}x${nh} on ${size}`);
}

const files = process.argv.slice(2);
if (files.length) {
  for (const f of files) await normalize(f, f.replace(/\.(png|jpe?g)$/i, ".webp"), 1400);
  process.exit(0);
}

const products = globSync("public/products/*/[0-9].webp").sort();
for (const f of products) await normalize(f, f, 1400);

const hero = {
  "cosmo-plus": "public/site/hero-cosmo-plus.webp",
  "cosmo-xl": "public/site/hero-cosmo-family.webp",
  "force-master": "public/site/hero-force-master.webp",
  "heat-master-l": "public/products/heat-master-l/1.webp",
  tre3l: "public/products/tre3l/1.webp",
};
mkdirSync("public/site/hero", { recursive: true });
for (const [name, src] of Object.entries(hero)) {
  if (existsSync(src)) await normalize(src, `public/site/hero/${name}.webp`, 1200);
  else console.log(`skip hero ${name}: ${src} not found`);
}
