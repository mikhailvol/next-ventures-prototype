# Next Ventures Website

A standalone React + Vite + Tailwind site. All content is inlined in the components, and all images are bundled locally under `public/assets/` — no external content service or CDN is required (only Google Fonts for the typefaces).

## Requirements

- Node.js 18+ and npm

## Develop

```bash
npm install
npm run dev
```

Open the printed local URL (default http://localhost:5173).

## Production build

```bash
npm run build      # type-checks, then builds to dist/
npm run preview    # serves the built dist/ locally
```

Deploy the contents of `dist/` to any static host. Because the app uses client-side routing, configure your host to rewrite unknown paths to `/index.html` (SPA fallback).

## Notes

- **Contact form** — the form is not wired to a backend. On submit it shows a placeholder alert (`TODO: Replace with embed form link`); replace that handler in `src/site/components/Contact/HeroSection.tsx` with your embed/form service.
- **Placeholder images** — some team headshots / portfolio logos use generic placeholder SVGs under `public/assets/` where the source content hadn't been filled in; swap them for real assets when available.
- **SEO** — per-route `<title>`, meta description, canonical, and Open Graph tags are set on navigation by `src/site/components/SEO.tsx`, driven by `src/site/seoData.json`. JSON-LD structured data is in `index.html`.
- **Design tokens** — colors, fonts, and the responsive type scale are baked into `tailwind.config.ts`; global resets and helpers live in `src/site/App.css`. Edit the `:root` CSS variables in the Tailwind config to recolor the site.

## Project layout

- `src/site/pages/` — one component per route (`Index`, `Portfolio`, `Team`, `Contact`, `PrivacyPolicy`, `NotFound`)
- `src/site/routesConfig.tsx` — route table
- `src/site/components/` — page sections + shared `SiteLayout` (Header/Footer wrapper)
- `public/assets/` — all images used by the site
- Fonts (Inter, Fraunces, Geist) load from Google Fonts (links in `index.html`)
