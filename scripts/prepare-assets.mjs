import sharp from "sharp";

const src = "public/landing-page.png";
const meta = await sharp(src).metadata();
const { width: w, height: h } = meta;

// Full shield including AUTHENTICS banner area
const lw = Math.round(w * 0.13);
const lh = Math.round(h * 0.155);
const left = Math.round((w - lw) / 2);
const top = Math.round(h * 0.01);

await sharp(src)
  .extract({ left, top, width: lw, height: lh })
  .resize(512, null, { kernel: sharp.kernel.lanczos3 })
  .png()
  .toFile("public/logo-cb-authentics.png");

// Favicon from logo
await sharp("public/logo-cb-authentics.png")
  .resize(64, 64, { fit: "contain", background: { r: 5, g: 6, b: 8, alpha: 1 } })
  .png()
  .toFile("public/icon.png");

await sharp("public/logo-cb-authentics.png")
  .resize(180, 180, { fit: "contain", background: { r: 5, g: 6, b: 8, alpha: 1 } })
  .png()
  .toFile("public/apple-touch-icon.png");

await sharp("public/logo-cb-authentics.png")
  .resize(32, 32, { fit: "contain", background: { r: 5, g: 6, b: 8, alpha: 1 } })
  .toFile("public/favicon.ico");

await sharp("public/logo-cb-authentics.png")
  .resize(64, 64, { fit: "contain", background: { r: 5, g: 6, b: 8, alpha: 1 } })
  .png()
  .toFile("src/app/icon.png");

// OG image: branded composition using hero assets
const ogW = 1200;
const ogH = 630;
const mansion = await sharp("public/hero-mansion.png")
  .resize(ogW, ogH, { fit: "cover", position: "left" })
  .modulate({ brightness: 0.55, saturation: 0.7 })
  .toBuffer();
const golf = await sharp("public/hero-golf.png")
  .resize(Math.round(ogW / 2), ogH, { fit: "cover", position: "right" })
  .modulate({ brightness: 0.55, saturation: 0.7 })
  .toBuffer();

const svgOverlay = Buffer.from(`
<svg width="${ogW}" height="${ogH}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050608" stop-opacity="0.35"/>
      <stop offset="55%" stop-color="#050608" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#050608" stop-opacity="0.92"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#v)"/>
  <text x="600" y="250" text-anchor="middle" fill="#ffffff" font-family="Arial Black, Arial, sans-serif" font-size="42" letter-spacing="8">THE</text>
  <text x="600" y="340" text-anchor="middle" fill="#ffffff" font-family="Arial Black, Arial, sans-serif" font-size="92" font-weight="900" letter-spacing="2">BREAKER</text>
  <text x="600" y="420" text-anchor="middle" fill="#1E6BFF" font-family="Arial Black, Arial, sans-serif" font-size="64" font-weight="900" letter-spacing="4">INVITATIONAL</text>
  <text x="600" y="480" text-anchor="middle" fill="#C8CDD4" font-family="Arial, sans-serif" font-size="22" letter-spacing="6">PRESENTED BY CB AUTHENTICS</text>
</svg>`);

await sharp(mansion)
  .composite([
    { input: golf, left: Math.round(ogW / 2), top: 0 },
    { input: svgOverlay, left: 0, top: 0 },
    {
      input: await sharp("public/logo-cb-authentics.png").resize(110).png().toBuffer(),
      top: 70,
      left: Math.round((ogW - 110) / 2),
    },
  ])
  .jpeg({ quality: 88 })
  .toFile("public/og-image.jpg");

console.log("assets ready", { left, top, lw, lh });
