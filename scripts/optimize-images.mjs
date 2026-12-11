// Converts downloaded PNG/JPG/GIF stills in public/ to WebP (max 1800px) and removes the originals.
import sharp from "sharp";
import { readdir, stat, unlink } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("public");
async function walk(dir) {
  for (const name of await readdir(dir)) {
    const p = path.join(dir, name);
    if ((await stat(p)).isDirectory()) { await walk(p); continue; }
    if (!/\.(png|jpe?g)$/i.test(name)) continue;
    const out = p.replace(/\.(png|jpe?g)$/i, ".webp");
    const img = sharp(p);
    const meta = await img.metadata();
    await img
      .resize({ width: Math.min(meta.width ?? 1800, 1800), withoutEnlargement: true })
      .webp({ quality: 86, alphaQuality: 95, effort: 5 })
      .toFile(out);
    const before = (await stat(p)).size, after = (await stat(out)).size;
    console.log(`${path.relative(root, p)} ${meta.width}x${meta.height} ${(before/1024)|0}K -> ${(after/1024)|0}K`);
    await unlink(p);
  }
}
await walk(path.join(root, "products"));
await walk(path.join(root, "site"));
