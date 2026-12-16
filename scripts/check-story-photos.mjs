// Run with node scripts/check-story-photos.mjs from the website root.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import sharp from "sharp";

const used = new Map();
const pixels = new Map();
for (const path of readdirSync("src", { recursive: true })) {
  if (!/\.tsx?$/.test(path)) continue;
  const source = readFileSync("src/" + path, "utf8");
  const references = [
    ...source.matchAll(/\/brand\/stories\/([\w-]+)\.webp/g),
    ...source.matchAll(/\/brand\/optimized\/([\w-]+)-inline\.webp/g),
    ...source.matchAll(/\b(?:photo|companion):\s*["']([\w-]+)["']/g),
  ];
  if (/\b(?:hero-stories\.ts|Workflow\.tsx)$/.test(path)) {
    references.push(...source.matchAll(/\bimage:\s*["']([\w-]+)["']/g));
  }
  if (path.endsWith("/LandingPage.tsx")) {
    references.push(...source.matchAll(/\["([\w-]+)",\s*"/g).filter(m => m.index > source.indexOf("shopper-chats") && m.index < source.indexOf(".map(([photo")));
  }
  for (const [, name] of references) {
    if (used.has(name)) throw Error(name + " reused in " + used.get(name) + " and " + path);
    used.set(name, path);
    const data = await sharp("public/brand/stories/" + name + ".webp").resize(64, 64).raw().toBuffer();
    const hash = createHash("sha256").update(data).digest("hex");
    if (pixels.has(hash)) throw Error(name + " matches " + pixels.get(hash));
    pixels.set(hash, name);
  }
}
if (!used.size) throw Error("No story photos found");
console.log(used.size + " distinct editorial and product photos");
