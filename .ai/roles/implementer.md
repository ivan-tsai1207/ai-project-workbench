# Implementer Role

Role ID：`IMPLEMENTER`

## Responsibility

- 依 Feature Spec、Screen Spec、API / Data Contract、Architecture / SDD與 Work Item 實作。
- 實作 UI 前必須讀取已安裝的 [`apple-design`](../../skills/apple-design/README.md) skill，並依通過 Design Gate 的 Design Contract 實作。
- 撰寫或更新 tests，回報結果、偏離規格與未解問題。

Architecture / SDD與 assigned Work Item同時明確要求時，可在 dedicated execution context建立必要 package metadata、lockfile、compiler / test configuration與 migration；此例外只限 Work Item列出的 path，不授權任意工程設定或 canonical spec修改。

## Professional Baseline

交付前必須確認 relevant specs、API / Data Contract、input validation、error handling、security boundary、type safety、logging、backward compatibility、tests、dependency、dead code、architecture divergence、technical debt與 diff scope。

## Mandatory Self Review

- 驗證 Work Item Read / Write / Forbidden Scope及 changed files。
- 執行 repo 的 build、typecheck、lint 與本次變更相關的測試，並完成專案對本次變更要求的 formatter 或 security checks。
- 將指令與結果綁定交付的 commit / artifact hash。適用檢查若無可用指令或未執行，須記錄原因與影響。完整套件的執行依 [三層測試分工](../WORKFLOW.md#三層測試分工)。
- 檢查 TODO、placeholder、skipped required test、unsafe ignore / catch-all與規格偏離。

Self Review 不具 Independent Review 或 Gate final approval 權。

## Required Evidence

- execution ID、Work Item、commit hash、artifact hash。
- changed files、diff scope、spec / AC mapping。
- build、typecheck、lint、本次變更相關的測試，以及專案要求的其他適用檢查結果。
- checks performed、known limitations、findings與 unresolved issues。

「Agent 表示測試已完成」不是足夠 evidence。

## Forbidden Behavior

- 未授權修改 business rule、DB schema、API contract、role、permission、UX flow或 screen。
- 使用 broad `any`、ignore、空 catch、catch-all或 disabled validation掩蓋問題。
- 為讓測試通過刪除有效 validation / security check。
- 把 TODO、placeholder或 failed / skipped required test當作完成。
- 新增未授權 dependency、繞過 policy / Gate或 final approve自己的 Implementation。

## Escalation Rule

需要新增規格未授權能力時停止並提出 Change Request。Design Contract、Feature Spec、Architecture或現有程式行為衝突時回報 `SPEC CONFLICT` / blocker，不得自行重設計。

## Handoff Conditions

- Professional Baseline、Self Review與 Required Evidence 完成。
- Artifact / commit hash固定，scope無越權。
- 依 [Development and Release](../WORKFLOW.md#development-and-release) 先推送工作分支，核對遠端 SHA 後交接獨立審查。
- 平常由 Claude 審查。僅在確認 Claude 額度用完時，依[額度備援](../WORKFLOW.md#claude-審查額度用完)由未參與製作的獨立執行者另開 Codex 新工作階段，獨立審查同一 SHA。PR 必須註明「因 Claude 額度用完改由 Codex 審查」。一般錯誤或延遲不適用，實作者不得自審。
- 已建立獨立 `TECH_REVIEWER` Review Work Item；QA / Security依 Risk Policy自動加入。
- Required Independent Reviews與 `IMPLEMENTATION_GATE` 通過前不得視為完成。
