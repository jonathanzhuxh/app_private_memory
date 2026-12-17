# Private Memory (`app_private_memory`)

Jonathan Zhu 的极简私人纪事与专题日志 PWA 应用，挂载于 `/private/` 端到端加密体系。

## 双栏结构

- **个人编年（`#chronicle`）**：按时间顺序排列的人生阶段与经历（对应 Obsidian `1. 个人编年/` 目录）。
- **专题日志（`#topics`）**：长篇纪实与特定主题的长期记录（对应 Obsidian `2. 专题日志/` 目录）。
- **单栏阅读（`#entry/<id>`）**：支持章节目录跳转、文内关联跳转、上一篇/下一篇切换与全文检索（`/` 快捷键）。

## 数据源与构建

- 源文件位于 `backup_obsidian/2-Writing/2.3 Private Memory/`，推送后经 Actions 自动单向同步至 `meta_obsidian/app/private_memory/`（`未完稿/` 不纳入构建与发布）。
- 由 `scripts/build.py` 解析为明文 JSON（Schema v4），再经 `meta_obsidian` 的 `encrypt-envelope.mjs`（gzip-9 + 公钥信封加密）发布为 `memory-data.enc.json`。

## 本地校验

```bash
python3 scripts/build.py --source-dir "/Users/Jonathan/Library/Mobile Documents/iCloud~md~obsidian/Documents/Project/app/private_memory" --strict
node --check site/app.js
node --check sw.js
```
