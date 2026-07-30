# The Breaker Invitational

Premium animated landing page for **The Breaker Invitational**, presented by CB Authentics.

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

## Notes

- Hero uses a single cinematic background image with HTML branding layered on top.
- Social destinations live in `src/data/site.ts` (`href: "#"` placeholders until real URLs are supplied).
- Animations respect `prefers-reduced-motion`.
