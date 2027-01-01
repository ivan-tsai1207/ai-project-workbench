# Role Completion and Agent Review Log

Canonical project path：`docs/08_agent_reviews/review_log.md`

本模板是 Role Completion Evidence、Independent Review與 Finding的共用紀錄格式。Harness可投影成 versioned machine-readable audit record，但不得建立語意衝突的第二套 evidence / finding enum。

## Evidence Metadata

| Field | Value |
|---|---|
| Evidence ID | `<evidence-id>` |
| Execution ID | `<execution-id>` |
| Maker / Checker | 各自的執行者、工具、工作階段及 execution ID |
| Codex 備援（僅 Claude 額度用完） | 記錄 Claude 額度用完的確認時間與來源（可引用既有 Notes 或證據），另開新工作階段，附載明「因 Claude 額度用完改由 Codex 審查」的 PR 連結，未使用填 N/A |
| Work Item | `work-items/<WORK-ITEM-ID>.md` |
| Role | `<PRODUCT_ARCHITECT \| UX_DESIGNER \| IMPLEMENTER \| REVIEWER>` |
| Review Profile | `<canonical-profile-or-N/A>` |
| Risk Class | `<LOW \| MEDIUM \| HIGH \| CRITICAL>` |
| Maker Execution ID | `<execution-id-or-N/A>` |
| Reviewer Execution ID | `<execution-id-or-N/A>` |
| Artifact | `<repository-relative-path-or-manifest>` |
| Artifact Hash | `<sha256:64-lowercase-hex>` |
| Commit Hash | `<commit-or-N/A>` |
| Timestamp | `<ISO-8601-with-timezone>` |

## Specification References

- Requirement IDs：
- Feature / System Spec：
- Screen Specs：
- Architecture / SDD：

## Checks Performed

| Check ID | Check | Method | Evidence Reference | Result |
|---|---|---|---|---|
|  |  |  |  | `PASS / FAILED / NOT_APPLICABLE` |

涉及 UI 時，依 [Apple 設計規範](../.ai/WORKFLOW.md#apple-設計規範) 各填一列對比、深色模式、減少動態效果、點擊目標尺寸與螢幕閱讀器，並寫明畫面或元件、方法、證據與結果。實作審查另記錄實際走查的使用者流程。

## Tests Performed

| Test Type | Command / Runner | Result | Evidence Reference |
|---|---|---|---|
| Typecheck |  |  |  |
| Lint |  |  |  |
| 本次變更相關的測試 |  |  |  |
| Build |  |  |  |
| 其他適用的專案檢查 |  |  |  |
| 完整測試套件 | GitHub Actions CI 或獲指派的獨立審查者（repo 尚未建立 CI 時） |  |  |

依 [三層測試分工](../.ai/WORKFLOW.md#三層測試分工) 填寫適用的測試列，標明親自執行或查閱既有結果。記錄 CI run 或執行指令、runner、結果、時間、相同 artifact / commit hash。未執行的適用檢查須記錄原因與影響。

## Implementer Scope Evidence

- Changed Files：
- Diff Scope：
- Unauthorized Change Check：
- Backward Compatibility：

非 Implementer填 `N/A`。

## Findings

| Finding ID | Review Profile | Owner Role | Work Item | Artifact / Hash | Requirement Reference | Description | Severity | Evidence Reference | Required Action | Status |
|---|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  | `BLOCKING / MAJOR / MINOR / OBSERVATION` |  |  | `OPEN / RESOLVED / ACCEPTED_RISK / SUPERSEDED` |

`OPEN BLOCKING` finding阻止 Delivery Assurance PASS。`ACCEPTED_RISK`必須引用既有 Governance授權的 Human / authority evidence，Agent不得自行決定。

## Known Limitations and Unresolved Issues

- Known Limitations：
- Unresolved Issues：
- Accepted Risk References：

## Result

Maker completion result：`READY_FOR_REVIEW / BLOCKED`。

Reviewer decision：`PASS / REQUEST_CHANGES / BLOCK`。

GateResult不是本欄位，仍由 active Gate記錄 `PASS / FAILED / NEEDS_CLARIFICATION`。

## Integrity and Independence Validation

- [ ] Artifact hash與實際 reviewed version一致。
- [ ] Maker與 final Checker execution ID不同。
- [ ] Reviewer Profile由 Orchestrator / Harness指派。
- [ ] Reviewer execution未修改受審 artifact。
- [ ] Required evidence與 findings已寫入受控 audit / review log。
- [ ] Artifact變更後舊 PASS已標示失效或 superseded。
