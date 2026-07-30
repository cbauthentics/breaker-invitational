import sharp from "sharp";

const src = "public/landing-page.png";
const meta = await sharp(src).metadata();
const { width: w, height: h } = meta;

const variants = [
  { name: "a", lw: 0.1, lh: 0.12, ty: 0.012 },
  { name: "b", lw: 0.14, lh: 0.16, ty: 0.008 },
  { name: "c", lw: 0.11, lh: 0.13, ty: 0.02 },
  { name: "d", lw: 0.09, lh: 0.11, ty: 0.015 },
];

for (const v of variants) {
  const lw = Math.round(w * v.lw);
  const lh = Math.round(h * v.lh);
  const left = Math.round((w - lw) / 2);
  const top = Math.round(h * v.ty);
  await sharp(src)
    .extract({ left, top, width: lw, height: lh })
    .resize(320, null, { fit: "inside" })
    .png()
    .toFile(`public/logo-test-${v.name}.png`);
  console.log(v.name, { left, top, lw, lh });
}
