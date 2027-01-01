# AI System Delivery Framework

本 repo 是系統開發專案的全域交付框架，適用於 Codex、Claude Code 與其他可讀取 Markdown 規則的 LLM / Agent 工具。

## 目的

- 將新概念、MVP、客戶案與正式系統開發整理成可執行流程。
- 以 GitHub private repo 作為長期記憶與版本控制來源。
- 以 Obsidian-compatible Markdown vault 建立知識圖譜。
- 透過 Agent 角色、Skills、文件模板與 Git workflow，降低重複溝通與 token 消耗。

## Repo 類型

全域框架 repo：

```text
ai-system-delivery-framework/
  AGENTS.md
  CLAUDE.md
  LLM_OPERATING_RULES.md
  .ai/
  agent_roles/
  docs/
  skills/
  templates/
```

## Agentic Substrate

本 repo 不只是 AI 工具使用手冊，而是 AI 開發治理層。核心概念：

```text
Constitution
  ↓
Authority
  ↓
Workflow
  ↓
Product Vision
  ↓
Architecture
  ↓
Living Feature Specs
  ↓
UX Contract
  ↓
Work Item
  ↓
Automated Gates
  ↓
Code
```

重要文件：

- `.ai/CONSTITUTION.md`：最高治理規則。
- `.ai/AUTHORITY.md`：規格衝突時的權威順序。
- `.ai/WORKFLOW.md`：ChatGPT / Claude / Codex 交接流程。
- 平常由 Grok Bot（Mia）統籌，僅在其額度用完時由 ChatGPT Dot 接手執行至結案。平常由 Claude 審查。僅確認 Claude 額度用完時，才可由未參與製作的獨立執行者另開 Codex 新工作階段獨立審查同一 SHA，PR 須註明「因 Claude 額度用完改由 Codex 審查」。一般錯誤或延遲不適用。詳見[派工與驗收](.ai/WORKFLOW.md#development-and-release)。
- [Development and Release](.ai/WORKFLOW.md#development-and-release) 說明三層測試分工、先推送工作分支再驗證，以及獨立審查與發布交接。
- [PR 合併權限](.ai/WORKFLOW.md#pr-合併權限)列出各 repo 的授權合併者、合併條件與正式部署核准。[Commit 訊息與 PR 說明](.ai/WORKFLOW.md#commit-訊息與-pr-說明)規範變更文字的寫法。
- [GitHub Actions CI 範本](templates/ci/README.md) 可用於三層測試分工的 CI 層，對實際推送的 SHA 執行完整測試套件。repo 尚未建立 CI 時，由獲指派的獨立審查者對同一 SHA 執行完整套件。
- `.ai/roles/`：角色邊界。
- `.ai/gates/`：SPEC → DESIGN → IMPLEMENTATION → DELIVERY_ASSURANCE → RELEASE。
- [`apple-design` 安裝說明](skills/apple-design/README.md) 是 UI 預設設計標準的載入入口。設計與審查要求見 [Apple 設計規範](.ai/WORKFLOW.md#apple-設計規範)。
- `templates/PRODUCT_VISION.md`：Product Vision 模板。
- `templates/Feature_Spec.md`：Living Feature Spec 模板。
- `templates/Screen_Spec.md`：UX Contract / Screen Spec 模板。
- `templates/Design_Source_Map.md`：Figma、Claude design、HTML prototype 等設計來源整理模板。
- `templates/Work_Item.md`：單次 Agent 任務邊界模板。
- `templates/Change_Request.md`：規格不足或需要擴張時使用。

## 跨 LLM 使用入口

| 工具 | 建議入口 |
|---|---|
| Codex | `AGENTS.md` |
| Claude / Claude Code | `CLAUDE.md` |
| Google AI Studio / Gemini | `docs/llm_bootstrap_prompt.md` + `LLM_OPERATING_RULES.md` |
| 其他 LLM / Agent | `docs/llm_bootstrap_prompt.md` |

詳細載入方式見 `docs/tool_adapters.md`。

### 新專案如何追蹤共用規則

新專案須依 [Project Intake §10–10.1](.ai/PROJECT_INTAKE_CONTRACT.md#10-project-bootstrap-manifest) 完成 Bootstrap Manifest 與來源紀錄。固定版本連結僅供導覽，不能取代本機治理文件。根目錄 `AGENTS.md` 必須保留並驗證本機 `.ai/WORKFLOW.md#development-and-release` 可解析。workbench revision 與 `framework.version` 須指向同一已核准的完整 commit SHA（release 須解析至該 SHA），既有本機 `.ai` 治理文件也須與該版本一致。

既有專案若只補兩個入口，不得宣稱已完成 bootstrap。如需完整 bootstrap，另案交辦。

1. 在專案根目錄建立 `AGENTS.md`，連到 [workbench](https://github.com/ivan-tsai1207/ai-project-workbench) 的 `AGENTS.md` 與其指向的 canonical 文件。記錄目前採用的 **workbench revision（已核准的完整 commit SHA）**、專案 **Spec Version** 與規格路徑。連結用 `/blob/<SHA>/AGENTS.md` 固定版本。多功能專案可指向版本索引，派工時填入該功能的實際版本。
2. 使用 Claude 時，根目錄 `CLAUDE.md` 先指向同層 `AGENTS.md`，再引用同一 revision 的 workbench `CLAUDE.md`。兩個入口共用一份版本紀錄，保留相容的本地限制。遇到衝突依 [Authority](.ai/AUTHORITY.md) 處理。
3. 首次接入、新任務派工前、收到規範或規格更新通知時，將 workbench main SHA 與已記錄的 revision 比對，另將專案最新核准的規格版本與派工的 `Spec Version` 比對。交接及驗收前再核對派工版本。未合併的 PR 只列為待核准依賴，不當作現行規則。
4. 版本未變時沿用該版本的必要內容。版本有變時只查相關 diff、受影響條文及任務必讀的 Tier 1 文件，不逐次重讀整個 repo。核准採用後同步核對並更新版本紀錄、本機治理文件與派工資料，依 [跨 AI 派工流程](.ai/WORKFLOW.md#development-and-release) 處理進行中的工作。

專案 repo：

```text
project-name/
  .ai/
  docs/
    00_index.md
    01_sources/
    02_product/
      PRODUCT_VISION.md
      PRD.md
    03_requirements/
      SRS.md
    04_system/
      ARCHITECTURE.md
      SDD.md
    05_decisions/
      ADR-*.md
    06_risks/
    07_open_questions/
    08_agent_reviews/
    09_session_logs/
  specs/<feature>/spec.md
  design/<feature>/
    Design_Source_Map.md
    screens/<SCREEN-ID>.md
  work-items/<WORK-ITEM-ID>.md
  traceability/traceability.yaml
  README.md
  AGENTS.md
```

## 使用原則

1. 新系統概念先進行 project intake 與 Source Map。
2. 依任務深度選擇 MVP、Standard 或 Formal 模式。
3. 高風險操作必須先用繁體中文詢問使用者。
4. 產出文件需寫回專案記憶，並推送到 GitHub。
5. 重大技術決策需建立 ADR。
