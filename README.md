# Walder Foundation 2026 — Concept Rebuild

A conceptual 2026 redesign of walderfoundation.org plus a strategy & economics brief, built as a static site.

## What's in here

- `site/index.html` — homepage rebuild (the "Impact Mosaic")
- `site/strategy.html` — marketing strategy, platform shift, AI build method, and cost brief
- `site/styles.css` — shared design system
- `site/script.js` — interactivity mockups (intent search, animated counters, accessibility dock, scroll reveals)
- `site/assets/img/` — real assets pulled from walderfoundation.org (logos, founders portrait, pillar images, grantee photos)
- `site/assets/generated/` — conceptual imagery generated with gpt-image-2
- `Walder Foundation Website Redesign Strategy.md` — source strategy document
- `walder-sitemap.xml` — sitemap of the current Walder site (used for scope estimation)

## Run locally

```bash
cd site
python3 -m http.server 8765
```

Then open http://127.0.0.1:8765/ for the homepage or http://127.0.0.1:8765/strategy.html for the brief.

## Deploy

Deployable as-is to any static host. Drag `site/` into Netlify, or connect this repo and set the publish directory to `site`.

## Notes

- Logos, founders portrait, and grantee photographs are the property of The Walder Foundation and are used here for illustrative/concept purposes only.
- Generated imagery was produced with gpt-image-2 for concept presentation.
