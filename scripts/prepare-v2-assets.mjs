import sharp from "sharp";
import { copyFileSync } from "fs";

const assetsRoot =
  "C:/Users/Cory/.cursor/projects/c-Users-Cory-Documents-Breaker-Invitational/assets";

copyFileSync(`${assetsRoot}/scene-mansion.png`, "public/scene-mansion.png");
copyFileSync(`${assetsRoot}/scene-pool.png`, "public/scene-pool.png");
copyFileSync(`${assetsRoot}/scene-golf.png`, "public/scene-golf.png");

const src = "public/creative-direction-v2.png";
const meta = await sharp(src).metadata();
const w = meta.width ?? 1024;
const h = meta.height ?? 682;

// Logo sits top-center; include AUTHENTICS INC. banner
const lw = Math.round(w * 0.118);
const lh = Math.round(h * 0.168);
const left = Math.round((w - lw) / 2);
const top = Math.round(h * 0.018);

await sharp(src)
  .extract({ left, top, width: lw, height: lh })
  .resize(480, null, { kernel: sharp.kernel.lanczos3 })
  .png()
  .toFile("public/logo-cb-authentics.png");

await sharp("public/logo-cb-authentics.png")
  .resize(64, 64, {
    fit: "contain",
    background: { r: 5, g: 6, b: 8, alpha: 1 },
  })
  .png()
  .toFile("public/icon.png");

await sharp("public/logo-cb-authentics.png")
  .resize(180, 180, {
    fit: "contain",
    background: { r: 5, g: 6, b: 8, alpha: 1 },
  })
  .png()
  .toFile("public/apple-touch-icon.png");

await sharp("public/logo-cb-authentics.png")
  .resize(32, 32, {
    fit: "contain",
    background: { r: 5, g: 6, b: 8, alpha: 1 },
  })
  .toFile("public/favicon.ico");

await sharp("public/logo-cb-authentics.png")
  .resize(64, 64, {
    fit: "contain",
    background: { r: 5, g: 6, b: 8, alpha: 1 },
  })
  .png()
  .toFile("src/app/icon.png");

copyFileSync("public/favicon.ico", "src/app/favicon.ico");

// Open Graph composite
const ogW = 1200;
const ogH = 630;
const leftBg = await sharp("public/scene-mansion.png")
  .resize(ogW, ogH, { fit: "cover", position: "left" })
  .modulate({ brightness: 0.5, saturation: 0.75 })
  .toBuffer();
const rightBg = await sharp("public/scene-golf.png")
  .resize(Math.round(ogW / 2), ogH, { fit: "cover", position: "right" })
  .modulate({ brightness: 0.5, saturation: 0.75 })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="${ogW}" height="${ogH}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050608" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#050608" stop-opacity="0.88"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="600" y="265" text-anchor="middle" fill="#fff" font-family="Arial Black, sans-serif" font-size="36" letter-spacing="10">THE</text>
  <text x="600" y="355" text-anchor="middle" fill="#fff" font-family="Arial Black, sans-serif" font-size="96">BREAKER</text>
  <text x="600" y="425" text-anchor="middle" fill="#1E6BFF" font-family="Arial Black, sans-serif" font-size="52" letter-spacing="6">INVITATIONAL</text>
  <text x="600" y="480" text-anchor="middle" fill="#C8CDD4" font-family="Arial, sans-serif" font-size="20" letter-spacing="5">PRESENTED BY CB AUTHENTICS</text>
</svg>`);

await sharp(leftBg)
  .composite([
    { input: rightBg, left: Math.round(ogW / 2), top: 0 },
    { input: overlay, left: 0, top: 0 },
    {
      input: await sharp("public/logo-cb-authentics.png").resize(100).png().toBuffer(),
      top: 78,
      left: Math.round((ogW - 100) / 2),
    },
  ])
  .jpeg({ quality: 90 })
  .toFile("public/og-image.jpg");

console.log("ready", { w, h, left, top, lw, lh });
