# apple-design

凡具備 UI 的專案皆以 `apple-design` 為預設設計標準。設計、實作與獨立審查的要求見 [Apple 設計規範](../../.ai/WORKFLOW.md#apple-設計規範)。

## 來源與授權

- 上游為 [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill)，指定 commit 為 [`1a49b2289d23e34be196334786c8d176827586a5`](https://github.com/dickwu/apple-design-skill/commit/1a49b2289d23e34be196334786c8d176827586a5)。
- 署名為 Copyright (c) 2026 Peilin Wu。MIT 授權涵蓋 skill 本身的程式與自撰文字。`references/hig/` 收錄 Apple Human Interface Guidelines 的原文，該文字不在 MIT 授權範圍內。`references/hig-lookup.md` 含 Apple 的摘要。公開的 `ai-project-workbench` 只保留這份來源索引與安裝說明，不轉載上游檔案。[LICENSE](https://github.com/dickwu/apple-design-skill/blob/1a49b2289d23e34be196334786c8d176827586a5/LICENSE)、[NOTICE.md](https://github.com/dickwu/apple-design-skill/blob/1a49b2289d23e34be196334786c8d176827586a5/NOTICE.md)

## 本機安裝與載入

本機已安裝完整版時，直接使用對應工具的 `apple-design/SKILL.md`。尚未安裝時，依使用的工具執行對應指令，將指定版本安裝到本機的 skills 目錄。

### Claude Code

```sh
mkdir -p "$HOME/.claude/skills"
git clone --no-checkout https://github.com/dickwu/apple-design-skill "$HOME/.claude/skills/apple-design" &&
  git -C "$HOME/.claude/skills/apple-design" checkout --detach 1a49b2289d23e34be196334786c8d176827586a5
```

### Codex

```sh
mkdir -p "$HOME/.agents/skills"
git clone --no-checkout https://github.com/dickwu/apple-design-skill "$HOME/.agents/skills/apple-design" &&
  git -C "$HOME/.agents/skills/apple-design" checkout --detach 1a49b2289d23e34be196334786c8d176827586a5
```

設計與審查時依任務讀取 `SKILL.md` 指向的相關資料。實作者須在開始實作 UI 前讀取 `SKILL.md`。
