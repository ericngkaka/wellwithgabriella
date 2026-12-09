# WellWithGabriella

Bilingual (Traditional Chinese & English) personal training and corrective exercise website for **WellWithGabriella**, serving **Hung Hom** and **Happy Valley**, Hong Kong.

## Tech Stack
- **Astro** (pure static HTML output, zero JS dependency for reading content)
- **@astrojs/sitemap** (bilingual `sitemap-index.xml` with `hreflang`)
- Built-in JSON-LD structured data (`SportsActivityLocation`, `Person`, `Service`, `FAQPage`, `Article`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

To generate a production static build:

```bash
npm run build
```

## Updating Content
- **Core site facts (brand, contact, credentials, packages, FAQs)**: edit `src/data/site.ts`
- **Production domain**: update `site` in `astro.config.mjs`, `siteUrl` in `src/data/site.ts`, and `Sitemap:` in `public/robots.txt`
- **Problem pages / guides**: add matching Markdown files under `src/content/questions/zh/` and `src/content/questions/en/`

## Cloudflare Pages Deployment
- **Framework preset**: `Astro`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Important**: In Cloudflare Security / Bots settings, ensure AI crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Googlebot`, `Bingbot`) are not blocked.
