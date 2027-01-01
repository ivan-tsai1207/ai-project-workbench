# QA_REVIEWER Profile

Parent Role：`REVIEWER`

## Review Subject

Acceptance Criteria、test plan / cases、test implementation、execution results與 observable product behavior。

## Required Checks

- Acceptance Criteria coverage與 requirement mapping。
- Normal、boundary、exception、negative與 recovery cases。
- Regression、integration、state transition、permission behavior與 idempotency where applicable。
- Required tests未被 skip / disable，結果可重現。
- Test scope符合 changed behavior與 Risk；failure interpretation正確。
- 依 [三層測試分工](../../WORKFLOW.md#三層測試分工) 核對已推送 SHA 的完整測試結果。使用 GitHub Actions CI 的 run 證據，或在 repo 尚未建立 CI 時使用獲指派的獨立審查者在同一 SHA 的乾淨 checkout 執行完整套件的證據。另記錄依指派親自執行的驗收或回歸檢查。

## Required Evidence

記錄 CI run 連結或完整套件的執行指令，以及 runner、結果、時間、test reference、commit / artifact hash 與相關紀錄。核對既有證據與親自執行的檢查須分別標明。

## Decision and Escalation

只輸出 `PASS / REQUEST_CHANGES / BLOCK`。Code / test correction退回 `IMPLEMENTER`；QA再對新 hash re-review。無法執行 required test形成 finding，不得轉寫成 PASS。
