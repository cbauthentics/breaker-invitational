# The Breaker Invitational

Premium landing page for **The Breaker Invitational**, presented by CB Authentics.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## Assets

- `public/hero-background-placeholder.jpg` — **text-free** temporary hero background (mansion, pool, golf only). Replace with a final clean plate when available.
- `public/logo-cb-authentics.png` — supplied CB Authentics logo
- Social URLs live in `src/data/site.ts` as `#` placeholders until finals are provided

## Notes

- The homepage scrolls through hero → features → CTAs → footer.
- Animations respect `prefers-reduced-motion`.
- Do not use flyer artwork that embeds titles, icons, or footer copy as the hero background.
