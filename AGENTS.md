---
description: WellWithGabriella project workflow and site maintenance rules
---

# WellWithGabriella 工作流程與網站規則

每次協助修改此專案（無論喺邊一部機開工），請嚴格跟隨以下 3 步流程：

1. **開工前先拉最新版（Pull）**
   - 開始修改任何檔案之前，先執行 `git pull origin main`，確保同步另一部電腦嘅最新改動。

2. **改完必測 Build**
   - 完成修改後，執行 `npm run build` 確認所有靜態頁面及 `sitemap-index.xml` 編譯無報錯。

3. **確認無誤即推上 GitHub（Commit + Push）**
   - Build 通過後，將改動 `git add`、`git commit` 並 `git push origin main` 推上 GitHub。

## 內容與版面備註
- 首頁保持不顯示價錢及服務方案卡（價錢與詳細方案保留於 `/services/` 及 `/en/services/`）。
- 全站品牌事實、聯絡資料、資歷與學員見證統一由 `src/data/site.ts` 管理，避免不同頁面出現資料不一致。
