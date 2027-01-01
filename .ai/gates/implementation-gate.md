# Implementation Gate

## 目的

確認 Codex 或 Implementer 的程式碼符合 Feature Spec、Design Contract 與 Work Item。

## 檢查項目

- Diff 只修改 work item 授權的路徑。
- 沒有新增未授權 API、DB schema、role、permission 或 UX flow。
- 測試涵蓋 acceptance scenarios。
- API 行為符合 contract。
- UI 符合 Screen Spec 與 Design Token Mapping。
- 依 [三層測試分工](../WORKFLOW.md#三層測試分工) 核對實作者的 build、typecheck、lint、變更相關測試與其他專案要求的適用檢查證據。
- GitHub Actions CI 已對實際推送的 SHA 完成完整測試套件。repo 尚未建立 CI 時，獲指派的獨立審查者已在同一 SHA 的乾淨 checkout 執行完整套件並記錄結果。
- 以工具、工作階段與 execution ID 核對 Maker 與 Checker 為不同執行者，Checker 未參與製作且未重用 Maker context。Codex 備援須核對 [Claude 額度用完的確認紀錄、全新工作階段與 PR 註記](../WORKFLOW.md#claude-審查額度用完)。
- 有 UI 變更時，獲指派的獨立審查者已對同一 SHA 走查受影響流程，並記錄逐項 Apple 設計審查結果。
- 存在獨立 `TECH_REVIEWER` evidence，decision為 `PASS`且綁定目前 implementation artifact / commit hash。
- `QA_REVIEWER`與 `SECURITY_REVIEWER` evidence依 Work Item Risk Class與 canonical Risk Policy完成。

## Fail 條件

- Code 偏離 Feature Spec 或 Design Contract。
- 新增未授權能力。
- 重要 acceptance criteria 未驗證。
- 必要測試失敗、缺少結果，或測試證據與遠端候選 SHA 不符。
- 缺少 required Tech / QA / Security review、artifact hash不符、self approval或存在 `OPEN BLOCKING` finding。

## Result Separation

Reviewer decision使用 `PASS / REQUEST_CHANGES / BLOCK`；本 GateResult只使用 `PASS / FAILED / NEEDS_CLARIFICATION`。
