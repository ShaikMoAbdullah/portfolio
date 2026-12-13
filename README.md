# Shaik Mohammad Abdullah — Portfolio

A clean, accessible product engineer portfolio built with Next.js, React, and Tailwind CSS.

## Features

- **Responsive** — Works on all screen sizes
- **Dark/Light mode** — Toggle with persistence
- **Accessible** — Semantic HTML, ARIA labels, focus states
- **Subtle animations** — Framer Motion for scroll and hover effects

## Setup

1. Install dependencies: `npm install`
2. Keep the resume PDF at `public/Shaik_Mohammad_Abdullah_Resume.pdf`. The header, footer, and contact links point to this path (set in `src/data/site.ts` as `profile.resume`).
3. Run dev server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Deploy

Deploy to Vercel, Netlify, or any static/hybrid host. Before deploying, make sure `public/Shaik_Mohammad_Abdullah_Resume.pdf` is current, and replace every `TODO` value in the `scale` blocks in `src/data/site.ts`.

## Google Search (SEO)

To improve how shaikmoabdullah.com appears in Google search results:

1. **Add your site to Google Search Console**: https://search.google.com/search-console
2. **Verify ownership** (DNS record or HTML file)
3. **Submit your sitemap**: `https://shaikmoabdullah.com/sitemap.xml`
4. **Request indexing** for your homepage to speed up discovery
