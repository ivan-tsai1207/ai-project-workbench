# GitHub Actions CI 範本

- 使用 Node.js 的前後端專案可採用 [基本版](ci.yml)。
- 後端測試需要 Postgres 的專案可採用 [Postgres 版](ci-postgres.yml)。資料庫隨後端 job 啟動，範例帳密僅供 CI 測試使用。

## 採用方式

從本規範 repo 選一份 YAML，複製到目標專案的 `.github/workflows/ci.yml`。兩份範本都在工作分支推送時 checkout 該次推送的 SHA，並在前端與後端各執行 build、typecheck 和測試。

1. 修改 `NODE_VERSION`、`FRONTEND_DIR` 和 `BACKEND_DIR` 以符合專案。預設使用 Node.js 24，前後端各自擁有 `package.json` 和 `package-lock.json`。若使用共用 lockfile，將兩個 job 的 `cache-dependency-path` 指向共用檔案，並讓安裝與執行指令從正確的 workspace 層級執行。
2. 預設以 `npm ci` 安裝並透過 `actions/setup-node` 的 `cache` 與 `cache-dependency-path` 快取相依套件的下載資料。若改用 pnpm 或 Yarn，須在 `setup-node` 查詢快取前備妥對應的套件管理器，並修改 `cache` 為 `pnpm` 或 `yarn`、指定對應 lockfile、替換安裝和執行指令。
3. 核對兩個 job 的 `npm run build`、`npm run typecheck` 和 `npm test`。將指令改成專案實際的 script 名稱，並讓測試指令以非 watch 模式執行完整套件。專案另有獨立的單元、整合或 E2E 指令時，在對應 job 增列步驟。
4. 採用 Postgres 版時，依專案調整 `image` 的版本與測試連線變數。`DATABASE_URL`、service 的帳密與資料庫名稱、port mapping 和 health check 要維持一致。測試若需事先建立 schema 或執行遷移，請在首個需要資料庫 schema 的步驟前加入專案的測試資料庫初始化指令。
5. 推送工作分支後，確認 GitHub Actions 的 run SHA 與遠端分支 SHA 相符，並保留 run 連結及結果。

本範本對應 [三層測試分工](../../.ai/WORKFLOW.md#三層測試分工) 的 GitHub Actions CI 層，由 CI 對實際推送的 SHA 執行完整測試套件。repo 尚未建立 CI 時，由審查者（Claude）在同一 SHA 的乾淨 checkout 執行完整套件。
