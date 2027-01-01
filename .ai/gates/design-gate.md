# Design Gate

## 目的

確認 Claude 或 UX Designer 的設計沒有新增未授權 product capability，且可追溯到 Feature Spec。

## 檢查項目

- Figma、Claude design output、HTML prototype 或其他 raw design source 已記錄於 `design/<feature>/Design_Source_Map.md`。
- Raw design source 已轉成 Screen Spec / UX Contract，不直接作為 Source of Truth。
- 每個 screen 有 Screen ID，並保存於 `design/<feature>/screens/<SCREEN-ID>.md`。
- 每個 action 可追溯到 requirement 或 feature spec。
- Role visibility 與 permission 一致。
- API binding 不超出既有 API contract。
- States 包含 loading、empty、loaded、error、permission-denied 等必要狀態。
- Responsive、accessibility、empty state 與 error behaviour 已定義。
- 視覺與互動設計依 [`apple-design`](../../skills/apple-design/README.md) 記錄於 Design Contract，原型僅作功能參考。
- 獨立 `UX_REVIEWER` 已依 [Apple 設計規範](../WORKFLOW.md#apple-設計規範) 逐項記錄對比、深色模式、減少動態效果、點擊目標尺寸與螢幕閱讀器的檢查與證據。
- 存在獨立 `UX_REVIEWER` evidence，decision為 `PASS`且綁定目前 Design artifact hash。
- 以工具、工作階段與 execution ID 核對 Maker 與 Checker 為不同執行者，Checker 未參與製作且未重用 Maker context。Codex 備援須核對 [Claude 額度用完的確認紀錄、全新工作階段與 PR 註記](../WORKFLOW.md#claude-審查額度用完)。
- Risk Policy要求的 Security Review已完成。

## Fail 條件

- 新增未授權 screen、action、role、permission、API 或 business rule。
- Design 與 Feature Spec / PRD 衝突。
- Screen 無法追溯到需求。
- 缺少適用的 Apple 設計規格或逐項審查證據。
- Codex 以 raw Figma、Claude design 或 HTML prototype 取代 Design Contract 實作，或在 Design Gate 通過前開始實作 UI。
- 缺少 required `UX_REVIEWER` / conditional Security evidence、artifact hash不符、self approval或存在 `OPEN BLOCKING` finding。

## Result Separation

Reviewer decision使用 `PASS / REQUEST_CHANGES / BLOCK`；本 GateResult只使用 `PASS / FAILED / NEEDS_CLARIFICATION`。
