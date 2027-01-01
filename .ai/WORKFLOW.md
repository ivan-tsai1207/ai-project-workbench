# Agentic SDLC Workflow

本文件定義 ChatGPT、Claude、Codex 與其他 Agent 的交接流程，避免 Intent Debt 與 Context Drift。新專案在進入正式規格與 Harness execution 前，依 `.ai/PROJECT_INTAKE_CONTRACT.md` 完成 intake 與 repository provisioning。

## 標準流程

```text
Natural Language Request
  ↓
Intent Classification
  ↓
Project Intake / Discovery
  ↓
Project Context / Project Proposal
  ↓
Human Repo Approval
  ↓
Repo Provisioning / Framework Bootstrap
  ↓
ChatGPT / Product Architect：建立 Source of Truth
  ↓
PRODUCT_VISION / PRD / SRS / ARCHITECTURE / SDD / FEATURE SPEC
  ↓
Maker Self Review / Artifact Hash / Risk Classification
  ↓
Independent SPEC_REVIEWER
  ↓
SPEC GATE
  ↓
Claude / UX Designer：受約束的 UI/UX 設計
  ↓
UX CONTRACT / SCREEN SPEC / DESIGN TOKENS
  ↓
Maker Self Review / Independent UX_REVIEWER
  ↓
DESIGN GATE
  ↓
Codex / Implementer：受約束的實作
  ↓
CODE / TEST
  ↓
Maker Self Review
  ↓
推送 GitHub 工作分支並核對遠端 SHA
  ↓
已建立 GitHub Actions CI 時，由 CI 對已推送的 SHA 執行完整測試套件
  ↓
獨立 TECH_REVIEWER（預設 Claude，額度備援見 Development and Release）審查已推送的 SHA（repo 尚未建立 GitHub Actions CI 時，由獲指派的獨立審查者對該 SHA 執行完整測試套件）
  ↓
QA_REVIEWER / SECURITY_REVIEWER when required by Risk
  ↓
IMPLEMENTATION GATE
  ↓
Required Independent Reviews Complete / Candidate Aggregation
  ↓
Delivery Candidate
  ↓
DELIVERY_ASSURANCE_REVIEWER
  ↓
DELIVERY_ASSURANCE_GATE
  ↓
RELEASE_GATE
  ↓
PR / Review / Merge（由 repo 的授權合併者合併）
  ↓
Living Spec Update
```

## New Project Intake

- 使用者以自然語言提出新專案，不需手動建立 Work Item、指定 Role / Phase 或準備 Harness Execution Profile。
- Intent 無法確認時先進行最小必要釐清，不得直接啟動 Implementer。
- 建立 Project Repo 前必須呈現 Project Proposal，並取得使用者對 repo target 與 visibility 的明確核准。
- 新 repo 預設 private；Framework Repo 與 Project Repo 必須分離。
- Repo Provisioning 完成後，由系統建立內部 specification work item，交由 Harness 綁定 `PRODUCT_ARCHITECT`。
- 初始規格通過 Spec Gate 後才能進入 Design；Design Gate 通過後才能建立 implementation work items。
- 初始 specification Maker不得自行通過 Spec review；Orchestrator必須產生 `SPEC_REVIEWER` Work Item並驗證 artifact hash。
- Project Intake 負責 execution 前的 intake、initialization 與 orchestration；Harness 只負責特定 Agent task 的 runtime boundary，不決定產品需求。

## State 與 Delta

- `docs/02_product/PRODUCT_VISION.md`、`docs/02_product/PRD.md`、`docs/03_requirements/SRS.md`、`docs/04_system/ARCHITECTURE.md`、`docs/04_system/SDD.md`、`specs/<feature>/spec.md` 描述系統應該是什麼。
- `work-items/<WORK-ITEM-ID>.md` 描述這一次要改什麼。
- Work item 不應重複整份規格，只引用相關 State 文件與版本。

## Harness Runtime Binding

當任務由 Agent Harness 執行時：

```text
Active Role + Phase + Feature + Work Item
  ↓
.ai/HARNESS_CONTRACT.md
  ↓
Risk + Review Profile + Context Package + Filesystem Boundary + Tool Boundary
  ↓
Agent Execution
  ↓
Role Completion Evidence + Findings + Active Gate + Audit Evidence
```

- Harness Contract 只負責 runtime enforcement，不建立新的 Authority、Role 或 Gate 規則。
- Runtime permissions 必須由 active role、assigned work item 與既有治理規則的交集產生。
- Harness 無法組成 required context 或發現越權、spec gap、spec conflict 時，必須依 contract 停止受影響工作。

## Accountability and Independent Review

```text
Maker Execution
→ Mandatory Self Review
→ Immutable Artifact Hash
→ Orchestrator / Harness Risk Classification
→ Independent Review Assignment
→ Required REVIEWER Executions
→ Existing Phase Gate
→ Delivery Candidate Manifest
→ DELIVERY_ASSURANCE_REVIEWER
→ DELIVERY_ASSURANCE_GATE
→ RELEASE_GATE
```

- Maker不得 final approve自己的 Spec、Design或 Implementation。
- Reviewer Profile是 `REVIEWER` 的 subordinate binding，不是新的 Role；Agent不得自選 profile或降低 Risk。
- 一個 review execution綁定一個 primary profile與 reviewed artifact hash。
- Checker不得在同一 execution修改並批准 artifact；若成為 Maker修正，必須有新 execution、新 hash與新的 independent Checker。
- Artifact hash變更後，所有針對舊 hash的 review PASS失效。
- Review decision使用 `PASS / REQUEST_CHANGES / BLOCK`；GateResult使用 `PASS / FAILED / NEEDS_CLARIFICATION`。
- Risk-based assignment不得讓所有 task機械式經過全部 profile；QA / Security依 artifact與 risk trigger決定。

### Responsibility Return Path

| Finding subject | Return owner |
|---|---|
| Requirement / scope / business rule | `PRODUCT_ARCHITECT` |
| UX flow / state / accessibility | `UX_DESIGNER` |
| Implementation / code / test correction | `IMPLEMENTER` |
| Test coverage verification | `IMPLEMENTER` correction + `QA_REVIEWER` re-review |
| Security finding | `IMPLEMENTER` or actual Maker correction + `SECURITY_REVIEWER` re-review |

Final Assurer只驗證 completion chain與 finding closure，不得自行修改受審 artifact。

### Delivery Assurance

Required reviews與 existing phase Gates完成後，Orchestrator建立 immutable delivery candidate manifest與 `DELIVERY_ASSURANCE_REVIEWER` Work Item。`OPEN BLOCKING` finding、missing review、stale artifact hash、unresolved SPEC GAP / CONFLICT或 scope drift都阻止 `DELIVERY_ASSURANCE_GATE` PASS。

Delivery Assurance PASS不自動 merge、release或 deploy；Human仍保留 business approval、accepted risk、high-risk side effect與 release / production decision。PR 合併依[合併權限](#pr-合併權限)辦理。

## Development and Release

### 跨 AI 派工與驗收（2027/01/01）

任何 AI 都可發起派工。每項任務由同一統籌窗口從釐清範圍、分派、追蹤修正到最後驗證與向 Ivan 回報，負責到底。平常由 Grok Bot（Mia）統籌，只有 Grok Bot 額度用完時才由 ChatGPT Dot 接手執行至結案。沿用 Work Item 的 `Notes` 記錄進度、規格版本、證據與未完成事項。交接不改變角色分工或獨立驗收要求，未經核准不得執行不可逆操作。派工不授予額外權限，仍由 Orchestrator / Harness 依 Work Item、Risk 與 Gate 指派角色及 Reviewer Profile。

- 本 repo 所有治理文件、範本與說明（含流程圖、交接範例、Role、Reviewer Profile 與 Gate）中的工具名稱均表示預設分工。Codex 負責開發、修正及大量執行，Claude 負責設計與主審。Dot 也可依既有 Profile 與 Gate 獲指派獨立審查，須符合相同獨立性要求，不得自審。此分工不屬額度備援，也不得據此任意取代 Claude 主審。Claude 是 Maker 時必須迴避，由未參與製作的其他獨立工具審查。迴避本身不授權 Codex 接審，改派 Codex 僅依下方[額度備援](#claude-審查額度用完)辦理。
- Maker 與 Checker 必須是不同執行者（AI 或自然人皆可，不要求由兩位自然人擔任）。以工具、工作階段與 execution ID 識別雙方。Checker 不得參與製作該成果或重用 Maker context，必須使用不同工作階段與 execution ID。原則上使用不同工具（Claude 與 Claude Code 視為同一工具），唯一同工具例外見下方[額度備援](#claude-審查額度用完)。Maker Self Review 只算自檢，不得換角色、對話或模型標籤自審自核。審查紀錄須列出雙方工具、工作階段、execution ID 與對應的 artifact hash。統籌若兼任實作者，也須取得另一方的驗收證據。
- 統籌逐項核對驗收條件、實際交付版本、測試與獨立審查證據，向 Ivan 回報結果、連結、未驗證項目與阻礙。統籌核對不得取代既有 Gate 或 `DELIVERY_ASSURANCE_REVIEWER` 的獨立驗收。未驗證或仍待必要驗收時只能回報進度，不得宣稱完成。

#### 規格更新期間

每次派工、轉派與複審都使用 [Work Item](../templates/Work_Item.md) 既有欄位。`Notes` 記錄 workbench revision 與統籌窗口，`Requirement References` 列出可解析的規格來源，`Spec Version` 填當前核准版本。僅規格確實不適用時可填 `N/A`，原因記入 `Notes`，不得以此代替未定版本。

未定決策會改變產出或驗收條件時，先暫停受影響工作，列出待決事項，避免反覆重做。規格衝突依 [Authority](AUTHORITY.md) 回報 `SPEC CONFLICT`。能確認不受影響且仍有用的部分可在原授權範圍內繼續。新版須寫回 canonical spec 並通過對應 Gate。統籌更新相關 Work Item，向執行及驗收雙方同步版本與差異。Harness 必須另建 execution ID，重新綁定規格版本、context 與 permissions 後才可復工。復工後核對既有成果並重驗受影響部分。

### 三層測試分工

| 執行者 | 責任 |
|---|---|
| 實作者（Codex） | 在 Maker Self Review 執行 build、typecheck、lint 與本次變更相關的測試，將指令與結果綁定交付 commit。 |
| GitHub Actions CI | 對實際推送到 GitHub 的 commit SHA 執行專案完整測試套件，並保存 CI run 連結與結果。 |
| 審查者（預設 Claude） | 讀取同一 SHA 的 CI 結果、審查程式碼。有 UI 變更時走一遍受影響的使用者流程，並做 Apple 設計審查。repo 尚未建立 GitHub Actions CI 時，由獲指派的獨立審查者在該已推送 SHA 的乾淨 checkout 執行完整測試套件。一次列出本輪發現的所有測試失敗、程式問題與設計問題。 |

新專案可採用 [GitHub Actions CI 範本](../templates/ci/README.md)，讓 CI 對實際推送的 SHA 執行專案完整測試套件。repo 尚未建立 CI 時，由審查者（預設 Claude）在同一 SHA 的乾淨 checkout 執行完整套件。

1. **開發。** 依 Work Item 確認驗收條件、影響範圍與測試方式，沿用專案的 Git 分支策略。完成實作與 Maker Self Review，記錄未執行的適用檢查及原因與影響。
2. **先推 GitHub，再驗證。** 完成 Maker Self Review 後，依 [Commit 訊息與 PR 說明](#commit-訊息與-pr-說明)撰寫 commit 訊息，推送工作分支並核對遠端 commit SHA。工作分支的推送是 CI 與獨立審查的前置步驟，允許並應在審查通過前執行。分支推送限制及合併程序依 [PR 合併權限](#pr-合併權限)辦理。
3. **送交獲指派的獨立審查者。** 提供 GitHub 提交連結、diff、Work Item 驗收條件與實作者的測試證據。審查者核對該 SHA 的 CI 結果，或在 repo 尚未建立 CI 時親自跑完整套件，再依指派的 Read Scope 完成程式碼與適用的 UI 審查。資料庫變更仍須在測試庫演練遷移及還原，並提供同一 SHA 的證據。審查紀錄須附 SHA、artifact hash、CI run 或執行指令、親自走查的流程、finding 與 `PASS / REQUEST_CHANGES / BLOCK`。應有的 CI 結果缺失或 SHA 不符時，須列為 finding。
4. **整批修正並重驗。** 審查者在一份交接報告列出該輪所有問題，保留各指派 Profile 的審查證據。實作者一次修正本輪退回的程式、測試與 UI 實作問題，再整批送回複審。需變更正式規格或 Design Contract 的 finding 依既有責任退回對應 owner。修正後推送新提交，對新 SHA 重做三層驗證與獨立審查。PR 合併產生新 SHA 時，也以實際預定部署的 SHA 重新驗證和審查。
5. **合併 PR，核准後上線。** 依 [Release Gate](gates/release-gate.md) 確認必要測試、獨立審查、既有 Gates 與 Delivery Assurance 均已通過，再由 [repo 的授權合併者](#pr-合併權限)合併 PR。正式環境部署須取得 Ivan 核准，由具部署權限的執行者依專案順序部署已驗證 SHA。有資料庫變更時，沿用已演練的遷移順序。
6. **核對正式環境。** 比對正式站或服務的部署版本與 GitHub SHA，驗證本次變更的核心流程。記錄 GitHub 提交、測試結果、獨立審查結論、正式網址或部署識別碼，以及待驗證項目。

### PR 合併權限

- 執行者不得直接推送 `main` 或預設分支。所有分支均禁止 force-push。合併一律透過 PR，由該 repo 的授權合併者在符合適用 Gate 後執行。新 repo 的首次初始化依 [Project Intake](PROJECT_INTAKE_CONTRACT.md#14-git-strategy-and-bootstrap-exception)由 Repo Provisioner 執行。
- `ivan-tsai1207/ai-project-workbench`、`ivan-tsai1207/alion-hr-ivan-sandbox-frontend`、`ivan-tsai1207/alion-hr-ivan-sandbox-backend` 的 PR 由統籌窗口 Grok Bot（Mia）合併。合併前須同時符合三項條件：
  1. Claude 對已推送的 PR head SHA 獨立審查並給出 `PASS`。只有依[既有備援規則](#claude-審查額度用完)確認 Claude 額度用完時，才採用符合備援條件的 Codex 獨立審查 `PASS`。
  2. 已推送的 PR head SHA 的 CI 全部通過。
  3. Mia 自行核對 PR 內容。

  合併後由 Mia 向 Ivan 回報。統籌工作交接時，仍由本節指定的授權合併者執行合併。
- Alion-Tech 公司 repo 的 PR 由 Kevin 合併。Ivan 在公司 repo 只能開 PR，沒有合併權限。
- 正式環境部署須經 Ivan 批准。

### Commit 訊息與 PR 說明

- Commit 訊息與 PR 說明只寫這個改動或這支 PR 做了什麼。不得寫指示來源、人名、時間或背景經過。
- PR 可附與本次變更直接相關的測試和獨立審查證據。依 [PR 範本](../templates/PR_Template.md) 填寫必要審查資訊，並依[既有備援規則](#claude-審查額度用完)填寫適用的 PR 註記。

### Claude 審查交接

符合下方額度備援條件時，沿用同一交接內容，另附 PR 註記及 Maker 與 Checker 的工具、工作階段和 execution ID。

```text
請依已指派的 REVIEWER Work Item 與 Review Profile 獨立審查。

workbench revision、Spec Version 與規格來源、統籌窗口
Work Item、Review Profile 與 Gate
GitHub 提交連結、完整 commit SHA、artifact hash 與 diff
驗收條件、影響範圍與測試證據

請核對同一 SHA 的 CI 結果、規格符合性、既有功能影響與測試缺口。
repo 尚未建立 CI 時，請對同一 SHA 執行完整測試套件。
有 UI 變更時，請走一遍使用者流程並逐項記錄 Apple 設計審查。
請一次回報所有測試失敗、程式問題與設計問題。
每項 finding 請附上檔案或行為、影響、重現方式與證據。
回報同一 SHA、PASS / REQUEST_CHANGES / BLOCK，並列出實際執行的檢查。
```

#### Claude 審查額度用完

平常由 Claude 審查。只有確認 Claude 額度用完時，才可指派未參與本次製作的 Codex 審查者另開全新工作階段，獨立審查並在符合條件時給出 PASS。PR 必須明確註明「因 Claude 額度用完改由 Codex 審查」。Claude 正常可用、一般錯誤、逾時、延遲或原因未明均不得啟用備援。延遲時向派工者或 Ivan 回報原因與預計恢復時間，未知時先說明再更新。

即使 Maker 也使用 Codex，Checker 仍須是未參與製作的獨立執行者，不得沿用撰寫或修正本次變更的工作階段。使用獨立 context 與新的 REVIEWER execution ID，依同一已推送 SHA、artifact hash、規格與驗收證據重新判斷。無法滿足獨立性時不得通過。此例外僅限審查，不豁免任何 Profile、測試、Gate、Delivery Assurance 或 Ivan 正式上線批准。

已指定 Claude 的設計或其他非審查任務，若 Claude 額度用完，須暫停該任務，等待額度重置後由 Claude 繼續，不得換人接手。

## 交接規則

- ChatGPT / Product Architect 產出或更新規格，不直接產出未授權 UI 或 code。
- Claude / UX Designer 只能在既定規格內設計，不得改需求、角色、權限、API 或資料模型。
- Codex / Implementer 只能依 Feature Spec 與 Design Contract 實作，不得重設計或新增未授權能力。
- 任何角色發現規格不足，應提出 Change Request，而不是自行補完。

## Design Source Intake

設計來源不限於 Figma，也可能來自 Claude design output、HTML prototype、v0 output、static mockup 或其他可視化原型。

```text
Figma / Claude Design / HTML Prototype
  ↓
Design Source Map
  ↓
Screen Spec / UX Contract
  ↓
Design Gate
  ↓
Codex Implementation
```

規則：

- Raw design source 不能直接成為 Source of Truth。
- Raw design source 不得覆蓋 canonical Product Vision、PRD、SRS、Architecture、SDD 或 Feature Spec。
- 原型只作為功能參考，用於理解使用者任務、流程與狀態。視覺設計依下列 Apple 設計規範制定，並寫入正式 Design Contract。
- 交給 Codex 實作前，必須先登錄於 `design/<feature>/Design_Source_Map.md`，並轉成 `design/<feature>/screens/<SCREEN-ID>.md` 或其他明確 Design Contract。
- 若 design source 包含未授權功能、API、欄位、角色、權限或流程，必須提出 Change Request。

### Apple 設計規範

- 凡具備 UI 的專案皆以 [`apple-design`](../skills/apple-design/README.md) 為預設設計標準。UX Designer 依此定義視覺、互動與無障礙行為，並反映在 Screen Spec 與 Design Tokens。實作者在實作 UI 前必須先讀取已安裝的 `apple-design` skill，依通過 Design Gate 的 Design Contract 實作。
- 獨立審查報告至少逐項記錄對比（contrast）、深色模式（dark mode）、減少動態效果（reduced motion）、點擊目標尺寸（tap target size）、螢幕閱讀器（screen reader）。每項列出檢查的畫面或元件、方法、結果與證據。Design Gate 階段以設計產物的具體規格為證據，實作審查則對已推送 SHA 的可運行 UI 走查。
- 遇到無法驗證或不適用的項目，須逐項說明原因與影響。僅填整體 `PASS` 無法證明已逐項檢查。

## Canonical Spec Update

- Human approval、Accepted ADR 與 Approved Change Request 都必須寫回 canonical spec，才可供下游 Agent 執行。
- Change Request 不得取代正式規格；其狀態與寫回流程依 `.ai/AUTHORITY.md`。
- 發現上下層規格衝突時，停止受影響工作並回報 `SPEC CONFLICT`。
