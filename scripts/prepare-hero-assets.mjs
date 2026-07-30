import sharp from "sharp";
import { copyFileSync, unlinkSync, renameSync, existsSync } from "fs";

const assets =
  "C:/Users/Cory/.cursor/projects/c-Users-Cory-Documents-Breaker-Invitational/assets";

const bgSrc = `${assets}/c__Users_Cory_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_Breaker_invitational_web_landingv2-cd3fadc7-8104-4e04-b1b9-c8c3980b17a9.png`;
const logoSrc = `${assets}/c__Users_Cory_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_CB_PNG-f433100d-1177-4d40-84aa-77b145df1b15.png`;

await sharp(bgSrc)
  .resize(2400, null, { withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile("public/hero-background.jpg");

await sharp(bgSrc)
  .resize(1600, null, { withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile("public/hero-background.webp");

const { data, info } = await sharp(logoSrc)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  if (r < 28 && g < 28 && b < 28) {
    data[i + 3] = 0;
  }
}

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toFile("public/logo-cb-temp.png");

await sharp("public/logo-cb-temp.png")
  .trim({ threshold: 8 })
  .png()
  .toFile("public/logo-cb-trimmed.png");

if (existsSync("public/logo-cb-authentics.png")) {
  unlinkSync("public/logo-cb-authentics.png");
}
renameSync("public/logo-cb-trimmed.png", "public/logo-cb-authentics.png");
unlinkSync("public/logo-cb-temp.png");

const logoMeta = await sharp("public/logo-cb-authentics.png").metadata();
console.log("logo", logoMeta.width, logoMeta.height, logoMeta.hasAlpha);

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
  .png()
  .toFile("public/favicon-temp.png");

copyFileSync("public/favicon-temp.png", "public/favicon.ico");
copyFileSync("public/icon.png", "src/app/icon.png");
copyFileSync("public/favicon.ico", "src/app/favicon.ico");
unlinkSync("public/favicon-temp.png");

const ogW = 1200;
const ogH = 630;
const base = await sharp("public/hero-background.jpg")
  .resize(ogW, ogH, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.45, saturation: 0.85 })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="${ogW}" height="${ogH}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050608" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#050608" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="600" y="270" text-anchor="middle" fill="#fff" font-family="Arial Black, sans-serif" font-size="34" letter-spacing="12">THE</text>
  <text x="600" y="360" text-anchor="middle" fill="#fff" font-family="Arial Black, sans-serif" font-size="92">BREAKER</text>
  <text x="600" y="430" text-anchor="middle" fill="#1E6BFF" font-family="Arial Black, sans-serif" font-size="48" letter-spacing="6">INVITATIONAL</text>
  <text x="600" y="490" text-anchor="middle" fill="#C8CDD4" font-family="Arial, sans-serif" font-size="18" letter-spacing="5">PRESENTED BY CB AUTHENTICS</text>
</svg>`);

const logoBuf = await sharp("public/logo-cb-authentics.png")
  .resize(110)
  .png()
  .toBuffer();

await sharp(base)
  .composite([
    { input: overlay, left: 0, top: 0 },
    { input: logoBuf, top: 70, left: Math.round((ogW - 110) / 2) },
  ])
  .jpeg({ quality: 88 })
  .toFile("public/og-image.jpg");

console.log("assets ready");
