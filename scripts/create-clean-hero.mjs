import sharp from "sharp";
import { copyFileSync, existsSync } from "fs";

const assets =
  "C:/Users/Cory/.cursor/projects/c-Users-Cory-Documents-Breaker-Invitational/assets";

const mansion = `${assets}/scene-mansion.png`;
const golf = `${assets}/scene-golf.png`;
const pool = `${assets}/scene-pool.png`;

const W = 1920;
const H = 1080;

// Text-free cinematic composite: mansion left, golf right, pool lower-left.
const left = await sharp(mansion)
  .resize(Math.round(W * 0.62), H, { fit: "cover", position: "left" })
  .modulate({ brightness: 0.82, saturation: 0.85 })
  .toBuffer();

const right = await sharp(golf)
  .resize(Math.round(W * 0.55), H, { fit: "cover", position: "right" })
  .modulate({ brightness: 0.8, saturation: 0.9 })
  .toBuffer();

const poolLayer = await sharp(pool)
  .resize(Math.round(W * 0.48), Math.round(H * 0.42), {
    fit: "cover",
    position: "centre",
  })
  .modulate({ brightness: 0.75, saturation: 1.05 })
  .ensureAlpha()
  .composite([
    {
      input: Buffer.from(`
        <svg width="${Math.round(W * 0.48)}" height="${Math.round(H * 0.42)}">
          <defs>
            <linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="white" stop-opacity="0"/>
              <stop offset="35%" stop-color="white" stop-opacity="0.55"/>
              <stop offset="100%" stop-color="white" stop-opacity="0.9"/>
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#f)"/>
        </svg>
      `),
      blend: "dest-in",
    },
  ])
  .png()
  .toBuffer();

await sharp({
  create: {
    width: W,
    height: H,
    channels: 3,
    background: { r: 5, g: 6, b: 8 },
  },
})
  .composite([
    { input: left, left: 0, top: 0 },
    { input: right, left: Math.round(W * 0.45), top: 0 },
    {
      input: Buffer.from(`
        <svg width="${W}" height="${H}">
          <defs>
            <linearGradient id="c" x1="0" y1="0" x2="1" y2="0">
              <stop offset="35%" stop-color="black" stop-opacity="0"/>
              <stop offset="50%" stop-color="black" stop-opacity="0.35"/>
              <stop offset="65%" stop-color="black" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#c)"/>
        </svg>
      `),
      left: 0,
      top: 0,
    },
    {
      input: poolLayer,
      left: Math.round(W * 0.02),
      top: Math.round(H * 0.58),
      blend: "over",
    },
  ])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile("public/hero-background-placeholder.jpg");

// Keep a web-optimized alias used by the app
copyFileSync(
  "public/hero-background-placeholder.jpg",
  "public/hero-background.jpg",
);

await sharp("public/hero-background-placeholder.jpg")
  .webp({ quality: 88 })
  .toFile("public/hero-background.webp");

// OG from clean background (no flyer text)
const ogW = 1200;
const ogH = 630;
const ogBase = await sharp("public/hero-background-placeholder.jpg")
  .resize(ogW, ogH, { fit: "cover" })
  .modulate({ brightness: 0.5 })
  .toBuffer();

const logoPath = "public/logo-cb-authentics.png";
const logoBuf = existsSync(logoPath)
  ? await sharp(logoPath).resize(110).png().toBuffer()
  : null;

const overlay = Buffer.from(`
<svg width="${ogW}" height="${ogH}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="rgba(5,6,8,0.55)"/>
  <text x="600" y="275" text-anchor="middle" fill="#fff" font-family="Arial Black, sans-serif" font-size="34" letter-spacing="12">THE</text>
  <text x="600" y="365" text-anchor="middle" fill="#fff" font-family="Arial Black, sans-serif" font-size="92">BREAKER</text>
  <text x="600" y="430" text-anchor="middle" fill="#1E6BFF" font-family="Arial Black, sans-serif" font-size="48" letter-spacing="6">INVITATIONAL</text>
  <text x="600" y="490" text-anchor="middle" fill="#C8CDD4" font-family="Arial, sans-serif" font-size="18" letter-spacing="5">PRESENTED BY CB AUTHENTICS</text>
</svg>`);

await sharp(ogBase)
  .composite([
    { input: overlay, left: 0, top: 0 },
    ...(logoBuf
      ? [{ input: logoBuf, top: 78, left: Math.round((ogW - 110) / 2) }]
      : []),
  ])
  .jpeg({ quality: 88 })
  .toFile("public/og-image.jpg");

console.log("Created public/hero-background-placeholder.jpg (text-free)");
