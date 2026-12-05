/* Rasterizes the district crest into an apple-touch icon (180x180 PNG). */
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const svg = readFileSync(join(root, "src/app/icon.svg"));
await sharp(svg, { density: 300 })
  .resize(180, 180)
  .png()
  .toFile(join(root, "src/app/apple-icon.png"));
console.log("apple-icon.png written");
