# TECH_REVIEWER Profile

Parent Role：`REVIEWER`

## Review Subject

`IMPLEMENTER`產出的 source、tests、config、migration與 authorized engineering artifact。

## Required Checks

- Architecture / SDD、API / Data Contract與 Work Item scope compliance。
- Correctness、typing、input validation、error handling與 observability。
- Structure、maintainability、testability、dependency與 supply-chain impact。
- Performance、concurrency、resource、backward compatibility與 migration risk。
- Dead code、unsafe shortcut、technical debt與 unauthorized change。
- 核對 diff scope 與實作者的 build、typecheck、lint 和變更相關測試證據，確認均綁定已推送的 commit SHA 與受審 artifact hash。
- 讀取同一 SHA 的 GitHub Actions 完整測試套件結果。repo 尚未建立 CI 時，依 [三層測試分工](../../WORKFLOW.md#三層測試分工) 對該 SHA 執行完整套件並記錄結果。
- 以工具、工作階段與 execution ID 核對 Maker 與 Checker 為不同執行者，Checker 未參與製作且未重用 Maker context。Codex 備援須核對 [Claude 額度用完的確認紀錄、全新工作階段與 PR 註記](../../WORKFLOW.md#claude-審查額度用完)。
- 有 UI 變更時，針對該 SHA 走一遍受影響的使用者流程，並依 [Apple 設計規範](../../WORKFLOW.md#apple-設計規範) 逐項記錄 UI 檢查與證據。

## Required Evidence

記錄 reviewed commit / artifact hash、Maker execution ID、changed files、diff scope、technical checks、CI run 或完整套件的執行指令與結果。列出實際走查的 UI 流程與各項 Apple 設計檢查結果（如適用），一次回報本輪所有測試失敗、程式問題與設計問題。

## Decision and Escalation

只輸出 `PASS / REQUEST_CHANGES / BLOCK`。Implementation問題退回 `IMPLEMENTER`。Tech Review不得取代 QA、Security或產品需求決策；spec問題走 Change Request / conflict流程。
