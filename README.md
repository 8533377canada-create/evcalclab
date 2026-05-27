# evcalclab.com

A static, SEO-focused EV cost calculator site built with Astro 5 + Tailwind CSS v4. Generates real static HTML for every URL at build time — the architectural foundation for a passive AdSense income site.

## What's built

**8 calculator pages** — all with working math, preset chips, FAQ schema, methodology sections, vanilla TypeScript interactivity, and AdSense slots:

1. `/charging-cost-calculator/` — cost to charge any EV
2. `/ev-vs-gas-savings-calculator/` — lifetime savings vs gas with break-even
3. `/home-charging-cost-calculator/` — TOU-aware monthly billing
4. `/road-trip-cost-calculator/` — home + DC fast charging mix
5. `/charging-time-calculator/` — duration by charger level
6. `/range-calculator/` — temperature, speed, climate adjustments
7. `/tco-calculator/` — 5-year total cost of ownership
8. `/lease-vs-buy-calculator/` — side-by-side with break-even analysis

**~660 programmatic SEO pages** — generated at build time via `getStaticPaths`:

- `/cars/[slug]/` — 75 EV model detail pages with charging cost, time, range, related models, FAQ
- `/cities/[slug]/` — 550 US city pages with local rates and EV savings calculations
- `/networks/[slug]/` — 10 charging network detail pages with comparison tables
- `/guides/[slug]/` — 20 guide article pages

**4 directory pages** — `/cars/`, `/cities/`, `/networks/`, `/guides/` — each with vanilla JS search/filter.

**4 static pages + 404** — about, contact, privacy, terms, 404.

**Site infrastructure** — Base layout with full SEO meta + JSON-LD schema injection, lazy-loaded AdSense, GA4 placeholder, dark mode with localStorage persistence and system preference detection, sticky header, four-column footer, AdSlot component, sitemap-index.xml (auto-generated covering all ~668 URLs), robots.txt, ads.txt, SVG favicon.

**Total**: 22 source page files + 4 components + 2 lib helpers + 4 data files + global CSS = generates ~668 static HTML files at build.

## Stack

- Astro 5 with `output: 'static'`
- Tailwind CSS v4 via `@tailwindcss/vite`
- TypeScript strict mode
- Zero runtime backend, zero database, zero client-side router
- Each calculator's interactivity is a small inline `<script>` block of vanilla TypeScript

## Two ways to deploy

### Option A — Cloudflare Pages with GitHub (recommended)

This is the easiest path because Cloudflare builds the site automatically every time you update it. You never need to run any build commands locally.

1. Sign up for free at **github.com** (if you don't have an account)
2. Click **+ → New repository**, name it `evcalclab`, choose Public, click Create repository
3. On the new empty repo page, click **uploading an existing file**
4. Drag every file and folder inside this `site/` directory into the GitHub upload page (or use "choose your files")
5. Scroll down and click **Commit changes**
6. Sign up for free at **dash.cloudflare.com**
7. In Cloudflare: **Workers & Pages → Create application → Pages → Connect to Git**
8. Authorize GitHub, pick the `evcalclab` repo
9. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
10. Click **Save and Deploy**

Cloudflare runs `npm install && npm run build` on its servers (no timeout limits) and serves the resulting static files. First deploy takes 2–4 minutes. You get a free URL like `evcalclab-xyz.pages.dev` immediately. Then add `evcalclab.com` as a custom domain in the Pages dashboard — Cloudflare handles SSL automatically.

Future updates: any time you change a file on GitHub (via web upload, drag-and-drop), Cloudflare rebuilds and redeploys within a minute.

### Option B — Build locally then upload

1. Install Node.js LTS from **nodejs.org**
2. Open a terminal in this directory
3. Run `npm install` (2–3 minutes the first time)
4. Run `npm run build` (5–15 seconds, produces a `dist/` folder)
5. Sign up for free at **dash.cloudflare.com**
6. In Cloudflare: **Workers & Pages → Create application → Pages → Upload assets**
7. Drag the `dist/` folder into the upload area
8. Click Deploy

Faster for the first deploy but you'll need to repeat steps 4–7 every time you want to update the site. Use Option A for ongoing changes.

## Configure before going live

Two IDs need to be swapped in once you have them. Both are placeholders right now and the site works without them.

**AdSense publisher ID** — once your AdSense account is approved (apply after the site has been live with the 20 guides indexed for ~7 days):
- Edit `src/layouts/Base.astro`, find `const ADSENSE_PUB = 'ca-pub-XXXXXXXXXXXXXXXX'`, paste your real ID
- Edit `public/ads.txt`, replace `pub-XXXXXXXXXXXXXXXX` with the same ID (no `ca-` prefix in this file)

**GA4 measurement ID** — once you've created a property at analytics.google.com:
- Edit `src/layouts/Base.astro`, find `const GA4_ID = 'G-XXXXXXXXXX'`, paste your real ID
- The Base layout only emits the GA4 script when the ID is not the placeholder, so it's safe to leave as-is until you have one

## Data

Four JSON files in `src/data/` drive all the programmatic content. They were compiled from public datasets (EPA fueleconomy.gov, EIA state electricity and gas data, US Census). Refresh them periodically — annually for vehicle specs, quarterly for electricity rates, weekly for gas prices if you care.

- `ev-models.json` — 75 EV models (room to expand to 200+ with luxury brands, Volvo/Polestar, Genesis, Lucid)
- `cities.json` — 550 US cities with state-level electricity rates and gas prices
- `networks.json` — 10 major charging networks
- `guides.json` — 20 guides (short — 260–470 words each — these are deployable as-is but would benefit from expansion to 1,500–2,500 words each over time)

## File tree

```
site/
├── astro.config.mjs           # Astro config (static output, sitemap, Tailwind)
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript paths + strict mode
├── README.md                  # This file
├── .gitignore
├── public/
│   ├── ads.txt                # AdSense publisher verification
│   ├── favicon.svg
│   └── robots.txt             # Allows all crawlers, points to sitemap
└── src/
    ├── components/
    │   ├── AdSlot.astro       # Reusable ad placement
    │   ├── CalcStyles.astro   # Shared calculator styles
    │   ├── Footer.astro       # 4-column site footer
    │   └── Header.astro       # Sticky nav + theme toggle
    ├── data/
    │   ├── cities.json
    │   ├── ev-models.json
    │   ├── guides.json
    │   └── networks.json
    ├── layouts/
    │   └── Base.astro         # HTML shell, SEO meta, schema, AdSense, GA4
    ├── lib/
    │   ├── data.ts            # Typed data accessors + helpers
    │   └── seo.ts             # Schema generators (Article, FAQ, Breadcrumb)
    ├── pages/
    │   ├── 404.astro
    │   ├── about.astro
    │   ├── contact.astro
    │   ├── privacy.astro
    │   ├── terms.astro
    │   ├── index.astro                              # Homepage
    │   ├── charging-cost-calculator.astro           # 8 calculators
    │   ├── charging-time-calculator.astro
    │   ├── ev-vs-gas-savings-calculator.astro
    │   ├── home-charging-cost-calculator.astro
    │   ├── lease-vs-buy-calculator.astro
    │   ├── range-calculator.astro
    │   ├── road-trip-cost-calculator.astro
    │   ├── tco-calculator.astro
    │   ├── cars/
    │   │   ├── [slug].astro                         # Generates 75 model pages
    │   │   └── index.astro                          # Searchable directory
    │   ├── cities/
    │   │   ├── [slug].astro                         # Generates 550 city pages
    │   │   └── index.astro
    │   ├── networks/
    │   │   ├── [slug].astro                         # Generates 10 network pages
    │   │   └── index.astro
    │   └── guides/
    │       ├── [slug].astro                         # Generates 20 guide pages
    │       └── index.astro
    └── styles/
        └── global.css         # Design tokens + calculator UI styles
```

## Roadmap (future improvements)

These aren't blockers for launch — the site is complete and rankable as-is.

- **Expand the 20 guides** from 260-word stubs to 1,500–2,500-word long-form articles. Highest priority for the 5 highest-volume queries (charging cost, EV vs gas, Tesla Supercharger, winter range, federal tax credit).
- **Add more EV models** — Genesis, Lucid, Polestar, Volvo, Mercedes EQS/EQE, Audi, Porsche Taycan. Bring the total to 150+.
- **Quarterly data refresh** — re-pull EIA electricity rates and gas prices, update model MSRPs.
- **Optional: cookie consent banner** for GDPR compliance once you target EU traffic.
- **Optional: per-city state EV incentive lookup** to enrich city pages.

## License & content

You own all content in this repository. Data sourced from public US government datasets (EPA, EIA, US Census) is in the public domain. Astro framework code is MIT licensed.
