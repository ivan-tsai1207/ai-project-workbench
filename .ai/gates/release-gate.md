# Release Gate

## 目的

確認功能可進入 merge 或 release。

## 檢查項目

- Spec Gate、Design Gate、Implementation Gate 已通過或有明確豁免。
- Required Independent Reviews與 `DELIVERY_ASSURANCE_GATE`已通過，且 evidence綁定目前 release candidate。
- 依 [三層測試分工](../WORKFLOW.md#三層測試分工) 核對候選 SHA 的完整測試套件結果，涵蓋專案定義的 unit / integration / E2E 測試。
- 以工具、工作階段與 execution ID 核對 Maker 與 Checker 為不同執行者，Checker 未參與製作且未重用 Maker context。Codex 備援須核對 [Claude 額度用完的確認紀錄、全新工作階段與 PR 註記](../WORKFLOW.md#claude-審查額度用完)。
- 依 [Development and Release](../WORKFLOW.md#development-and-release) 核對測試與獨立審查的 SHA，並確認預定部署版本與 GitHub 提交一致。
- Security review 依 MVP / Standard / Formal 模式完成。
- Migration、環境變數、外部服務與部署風險已確認。
- Living Spec 已更新。
- PR 說明包含更新內容、影響範圍、測試結果、風險與未解問題。
- 依 [PR 合併權限](../WORKFLOW.md#pr-合併權限)核對該 repo 的授權合併者與合併條件。
- 依 [Commit 訊息與 PR 說明](../WORKFLOW.md#commit-訊息與-pr-說明)核對撰寫範圍及本次變更的測試與審查證據。

## Fail 條件

- 重大資安問題未處理。
- 正式環境部署未經 Ivan 批准。
- 規格與實作不一致。
- Required Delivery Assurance缺失、失效、存在 `OPEN BLOCKING` finding或 candidate hash已改變。

## Result Separation

Reviewer / Assurance decision使用 `PASS / REQUEST_CHANGES / BLOCK`；本 GateResult只使用 `PASS / FAILED / NEEDS_CLARIFICATION`。Release Gate `PASS` 只確認候選版本符合本 Gate 條件。PR 由 repo 的授權合併者合併。正式環境部署須經 Ivan 批准。
