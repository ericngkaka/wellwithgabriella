---
description: WellWithGabriella project workflow, Cloudflare deployment, and GEO/bilingual standards
---

# WellWithGabriella 工作流程與網站規則

## 1. 雙人協作同步流程（Eric & Gabriella）
每次修改此專案（無論喺邊一部機開工），請嚴格跟隨以下流程：
1. **開工前先拉最新版（Pull）**：先執行 `git pull --ff-only origin main`，確保同步另一部電腦嘅最新改動。
2. **改完必測 Build**：執行 `ASTRO_TELEMETRY_DISABLED=1 npm run build`（避免沙盒環境因 Astro telemetry 寫入失敗），確認所有靜態頁面及 `sitemap-index.xml` 編譯無報錯。
3. **確認無誤即推上 GitHub（Commit + Push）**：將改動 `git add`、`git commit` 並 `git push origin main`，讓 Cloudflare Workers 自動部署。
- 切勿 commit `node_modules/`、`.astro/`、`dist/`、`.DS_Store` 或 `*.zip` 壓縮檔，亦唔好將本機 credential helper 寫入追蹤檔案。

## 2. Cloudflare Workers Static Deployment
- 此網站為純靜態 HTML（`astro.config.mjs` 設定 `output: 'static'`），透過 Cloudflare Workers Static Assets 部署（`wrangler.jsonc` 將 `assets.directory` 指向 `./dist`）。
- 切勿刪除 `wrangler.jsonc` 或加入 `@astrojs/cloudflare`（除非刻意轉為 SSR）；缺少 `wrangler.jsonc` 會令 `npx wrangler deploy` autoconfig 失敗並報 `Found wrangler.jsonc but no cloudflare.config.ts`。
- 切勿喺 Cloudflare 開啟會阻擋或對 AI 爬蟲（`GPTBot`、`OAI-SearchBot`、`ChatGPT-User`、`PerplexityBot`、`ClaudeBot`、`Googlebot`、`Bingbot`）做 JS Challenge 嘅防火牆規則。

## 3. 版面、雙語、GEO 與事實準則
- 首頁保持不顯示價錢及服務方案卡（價錢與詳細方案保留於 `/services/` 及 `/en/services/`）。
- 全站品牌名、地區、WhatsApp、電郵、專業資歷、收費、FAQ 及學員見證統一由 `src/data/site.ts` 管理，避免不同頁面出現資料不一致。
- 透過 `src/views/` 共用元件保持繁體中文（`/`）與英文（`/en/`）頁面同步，並保持主體文字與 JSON-LD（`src/utils/schema.ts`）於無 JavaScript 環境下仍可完整讀取。
- 保持 `wellwithgabriella.com` 一致於 `astro.config.mjs`（`site`）、`src/data/site.ts`（`siteUrl`）及 `public/robots.txt`（`Sitemap`）。
- 嚴禁虛構學員見證、數據或認證；只可刊登真實並獲當事人同意之內容。
