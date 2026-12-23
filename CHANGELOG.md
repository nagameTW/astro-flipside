# 更新紀錄 / Changelog

本檔記錄使用者會注意到的變更。格式依循 [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/)，版本號依循 [Semantic Versioning 2.0.0](https://semver.org/)。

This file records the changes that users can notice. The format follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning 2.0.0](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-12-23

首個有版本號的 release。

The first release with a version number.

### Added

- 「關於」頁有 Work 與 Life 兩面，訪客可以切換。 / An About page with a Work face and a Life face. Visitors can switch between them.
- 文章、標籤、依年份瀏覽、專案、相簿、RSS 與 sitemap。 / Posts, tags, posts by year, projects, a gallery, RSS and a sitemap.
- 以 Pagefind 建立的全文搜尋，不需要伺服器。 / Full-text search with Pagefind. It needs no server.
- 介面文字有繁體中文與英文，由 `src/config.ts` 的 `locale` 設定。 / Interface text in zh-TW and English, set by `locale` in `src/config.ts`.
- 淺色與深色主題。 / A light theme and a dark theme.
- 數學公式、Mermaid 圖表與 giscus 留言，預設關閉。 / Math, Mermaid diagrams and giscus comments. All three are off by default.
- GitHub Pages 的部署 workflow，並支援 Vercel。 / A deploy workflow for GitHub Pages, and support for Vercel.
- 給 coding agent 的建站步驟：`docs/agent-install.md`。 / Setup steps for a coding agent: `docs/agent-install.md`.
- `scripts/check.sh` 以一個指令執行全部檢查。 / `scripts/check.sh` runs every check with one command.

### Changed

- **不相容變更**：Astro 由 5 升級到 7。舊的複本若自訂了 remark 或 rehype 外掛，要移到 `astro.config.mjs` 的 `unified()` 內。 / **Breaking:** Astro 5 is now Astro 7. In an older copy, move your own remark and rehype plugins into `unified()` in `astro.config.mjs`.
- **不相容變更**：KaTeX 的 CSS class 改用 `katex-` 開頭的新名稱。自訂過這些樣式的網站要修改名稱。 / **Breaking:** KaTeX CSS classes use new names that start with `katex-`. Update your styles if they use the old names.
- 讀不到 `CLAUDE_CODE_OAUTH_TOKEN` 時，`claude-review.yml` 會略過審查並通過。以前會失敗。 / `claude-review.yml` skips the review and passes when it cannot read `CLAUDE_CODE_OAUTH_TOKEN`. It failed before.
- 英文 README 移到根目錄的 `README.en.md`。 / The English README is now `README.en.md` in the root folder.

### Fixed

- README 的 Node.js 需求改為 22.23.4 以上，與 Astro 7.5 的需求一致。 / The README now asks for Node.js 22.23.4 or later, which is what Astro 7.5 needs.
- 文章中以 `/` 開頭的圖片路徑會自動加上 `base`。兩篇示範文章的圖片在 Vercel 與其他 `base` 都會顯示。 / Image paths in posts that start with `/` now get the `base`. The images in the two demo posts show on Vercel and with any other `base`.

### Security

- 更新有已知漏洞的相依套件。 / Updated dependencies that had known vulnerabilities.
- workflow 只在需要的 job 使用寫入權限，checkout 不保留憑證。 / Workflows give write access only to the job that needs it, and checkout keeps no credentials.

[Unreleased]: https://github.com/nagameTW/astro-flipside/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/nagameTW/astro-flipside/releases/tag/v0.1.0
