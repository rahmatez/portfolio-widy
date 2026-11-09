# Tri Nur Widiya Ningrum - Legal Portfolio

Personal portfolio site built with React, TypeScript, Vite, GSAP, and Lenis.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The output goes to `dist/`. `vercel.json` already sends every route to `index.html`, so the `/experience` page works on Vercel.

## Updating the content

All text lives in `src/config.ts`: profile, career timeline, experience cards, awards, certificates, and contact links.

- Experience images: `public/images/work/` (1200x900)
- Certificates: `public/images/certificates/`
- Hero photo: `public/images/portrait.webp` (transparent background)

Cards with `featured: true` appear in the horizontal section on the home page. All cards appear on `/experience`.

## Credits

Layout and motion are adapted from the MIT-licensed [portfolio-website](https://github.com/red1-for-hek/portfolio-website) by Redoyanul Haque. See `LICENSE`.
