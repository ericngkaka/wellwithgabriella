---
name: add-question-page
description: >-
  Use when adding or updating bilingual (Traditional Chinese & English) Q&A
  problem pages under src/content/questions/ for WellWithGabriella, then
  verifying the Astro static build and pushing to Cloudflare Workers.
---

# Add a Bilingual Question Page

Follow the 1-question = 1-page = 1-direct-answer structure.

## Steps

1. **Sync first**: Run `git pull --ff-only origin main` to avoid conflicts with collaborator edits.
2. **Choose a shared `slugKey`**: Use lowercase hyphenated ASCII (e.g., `postpartum-strength-timeline`).
3. **Create matching Markdown files** in both languages:
   - `src/content/questions/zh/<slugKey>.md` (`lang: zh`)
   - `src/content/questions/en/<slugKey>.md` (`lang: en`)
4. **Required frontmatter** (validated by `src/content.config.ts`):
   - `lang`: `'zh'` or `'en'`
   - `slugKey`: exact shared slug
   - `title`: natural question phrased the way a user asks AI/search
   - `directAnswer`: 40–80 word direct answer placed at the very top
   - `publishedAt`: `'YYYY-MM-DD'`
   - `category`: concise category label
5. **Body formatting**: Use H2 subheadings, bullet lists, and comparison tables where helpful. Only state verified facts, rates (`src/data/site.ts`), and consented data.
6. **Verify & Deploy**:
   - Run `ASTRO_TELEMETRY_DISABLED=1 npm run build` and confirm both `/questions/<slugKey>/` and `/en/questions/<slugKey>/` are generated and included in `dist/sitemap-0.xml`.
   - Commit and `git push origin main`.
