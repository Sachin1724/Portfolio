// Usage: node scripts/prep-portrait.mjs <input.png>
// Flips the mirrored portrait, removes green background blobs, trims the halo, exports webp and a png master.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const input = process.argv[2];
if (!input) throw new Error("Pass the input png path");
mkdirSync("public/assets", { recursive: true });

// 1. Flip so the lanyard text reads correctly.
const { data, info } = await sharp(input).flop().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;

// 2. Zero alpha on green-dominant pixels (foliage blobs). Skin is red-dominant, shirt blue or beige, hair dark.
for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (g > r * 1.08 && g > b * 1.25 && g > 90) data[i + 3] = 0;
    else if (data[i + 3] < 40) data[i + 3] = 0;
}

// 3. Erode alpha by 1px (3x3 min filter), then soften it slightly to kill the halo.
const alpha = Buffer.alloc(w * h);
for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
        let min = 255;
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const yy = Math.min(h - 1, Math.max(0, y + dy));
                const xx = Math.min(w - 1, Math.max(0, x + dx));
                const a = data[(yy * w + xx) * 4 + 3];
                if (a < min) min = a;
            }
        }
        alpha[y * w + x] = min;
    }
}
const { data: soft, info: softInfo } = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } }).blur(0.6).raw().toBuffer({ resolveWithObject: true });
for (let p = 0; p < w * h; p++) data[p * 4 + 3] = soft[p * softInfo.channels];

// 4. Trim transparent bounds, export master png and webp.
let x0 = w, y0 = h, x1 = 0, y1 = 0;
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
console.log("bbox", { x0, y0, x1, y1 });
const base = sharp(data, { raw: { width: w, height: h, channels: 4 } }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 });
await base.clone().png().toFile("public/assets/sachin-portrait.png");
const out = await base.clone().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 78, alphaQuality: 90 }).toFile("public/assets/sachin-portrait.webp");
console.log(JSON.stringify({ width: out.width, height: out.height, kb: Math.round(out.size / 1024) }));
