<div align="center">
  <h1>Flipside</h1>
  <p>
    <a href="https://github.com/nagameTW/astro-flipside/actions/workflows/ci.yml"><img src="https://github.com/nagameTW/astro-flipside/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/github/license/nagameTW/astro-flipside?style=flat-square&logo=opensourceinitiative&logoColor=white&color=3DA639" alt="授權"></a>
    <img src="https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 7">
  </p>
  <p>繁體中文 | <a href="README.en.md">English</a></p>
</div>

Flipside 是 [Astro](https://astro.build/) 的個人網頁與部落格範本。「關於」頁有 Work 與 Life 兩面，訪客可以切換，從不同角度認識同一個人。

<p align="center">
  <a href="https://astro-flipside.vercel.app/"><img src="docs/hero.jpg" width="720" alt="Flipside 頁面總覽，包含 Work 與 Life 兩面、相簿、文章列表、程式碼區塊與暗色主題"></a>
</p>

**[開啟線上示範](https://astro-flipside.vercel.app/)**。示範的人物與內容為虛構。

[選擇理由](#選擇-flipside-的理由) · [快速開始](#快速開始) · [修改內容](#修改內容) · [限制](#限制) · [更新與移除](#更新與移除)

## 選擇 Flipside 的理由

- **兩面**：工作經歷與個人興趣各有一面，共用同一個網站與文章。
- **中文排版**：介面預設為繁體中文，也提供英文。介面使用為中文設計的 [Tocas UI](https://tocas-ui.com/)。
- **內建功能**：文章、標籤、專案、相簿、RSS、深色主題，以及 [Pagefind](https://pagefind.app/) 全文搜尋。
- **靜態檔案**：不需要資料庫或伺服器程式。可以部署到 GitHub Pages、Vercel 等平台。

適合改用其他工具的情況：製作文件網站時使用 [Starlight](https://starlight.astro.build/)。需要在網頁後台撰寫文章時使用 WordPress。

## 快速開始

下列步驟只使用瀏覽器與 GitHub 帳號，網站會發佈到 GitHub Pages。範例的 repo 名稱是 `my-flipside`，換成其他名稱時，步驟中的名稱也要一起更換。

**1. 建立 repo。** 在[本 repo 的頁面](https://github.com/nagameTW/astro-flipside)選取 **Use this template → Create a new repository**。名稱填 `my-flipside`，選擇 **Public**，再選取頁面底部的建立按鈕。免費方案的 GitHub Pages 需要公開的 repo。

**2. 開啟 GitHub Pages。** 在新 repo 開啟 **Settings → Pages**，將 **Source** 設為 **GitHub Actions**。

**3. 設定網址。** 在新 repo 開啟 `src/config.ts`，選取鉛筆圖示，修改 `site` 與 `base` 兩行，再選取 **Commit changes**。`YOUR-NAME` 換成 GitHub 帳號：

```ts
  site: "https://YOUR-NAME.github.io",
  base: "/my-flipside",
```

**4. 確認網站已上線。** 開啟 **Actions** 分頁，等 **Deploy to GitHub Pages** 出現綠色勾號。接著開啟 `https://YOUR-NAME.github.io/my-flipside/`，頁面會顯示示範內容。之後每次修改 `main` 都會重新部署。

| 看到的情況                                                | 處理方式                                               |
| --------------------------------------------------------- | ------------------------------------------------------ |
| 部署失敗，訊息包含 `Ensure GitHub Pages has been enabled` | 完成步驟 2，再到該次執行的頁面選取 **Re-run all jobs** |
| 網頁沒有樣式或圖片                                        | 將 `base` 改為 `/` 加上 repo 名稱                      |

使用 Vercel、其他平台，或名稱為 `YOUR-NAME.github.io` 的 repo 時，見[部署說明](docs/deploy.md)。

### 在本機預覽

需要 Node.js 22.23.4 以上與 Git。已在 Ubuntu 24.04 測試，macOS 與 Windows 未經測試。先建立 repo 並下載。以 [GitHub CLI](https://cli.github.com/) 建立：

```bash
gh repo create my-flipside --template nagameTW/astro-flipside --public --clone
```

若已用網頁建立 repo，改為執行：

```bash
git clone https://github.com/YOUR-NAME/my-flipside.git
```

接著安裝並啟動：

```bash
cd my-flipside
npm ci
npm run dev
```

開啟終端機印出的 `Local` 網址。存檔後頁面會更新，按 Ctrl+C 可以停止。

使用 coding agent 時，把 [docs/agent-install.md](docs/agent-install.md) 交給他。

## 修改內容

| 檔案                                                                  | 內容                                                 |
| --------------------------------------------------------------------- | ---------------------------------------------------- |
| `src/config.ts`                                                       | 網站名稱、作者、介面語言、導覽列、社群連結、選用功能 |
| `src/data/about.ts`、`src/data/life.ts`                               | Work 面與 Life 面的自我介紹                          |
| `src/content/blog/`                                                   | 文章。內附 3 篇示範文章，上線前可以刪除              |
| `src/data/projects.ts`、`src/data/gallery.ts`、`src/data/trophies.ts` | 專案、相簿、獎盃牆                                   |
| `src/assets/`                                                         | 頭像與照片                                           |
| `public/og.png`、`public/favicon.svg`                                 | 分享連結時的預覽圖、分頁圖示                         |

文章、專案與相簿的格式見[新增內容](docs/adding-content.md)。將 `src/config.ts` 的 `locale` 設為 `"en"`，介面會改為英文。

改寫 `README.md` 時，刪除 `README.en.md`。兩份的標題與程式碼區塊不一致時，CI 的 `test` 會失敗。`.github/workflows/claude-review.yml` 是選用的 PR 審查，未設定 secret 時會略過，也可以刪除。

| 指令              | 作用                               |
| ----------------- | ---------------------------------- |
| `npm run dev`     | 啟動本機開發伺服器                 |
| `npm run build`   | 建置網站到 `dist/`，並建立搜尋索引 |
| `npm run preview` | 預覽建置結果                       |
| `npm run check`   | 執行型別檢查                       |

## 限制

- 一個網站只有一種介面語言。內建繁體中文與英文，其他語言要自行翻譯 `src/locales/en.ts`。
- `npm run dev` 要先執行過一次 `npm run build` 才能搜尋，也不顯示數學公式的樣式。檢查這兩項時使用 `npm run preview`。
- 數學公式、Mermaid 圖表與 [giscus](https://giscus.app/) 留言預設關閉，在 `src/config.ts` 的 `features` 開啟。
- 示範文章「功能總覽」與「Kitchen sink」各有一張圖寫死路徑 `/astro-flipside/og.png`。`base` 不同時該圖不會顯示，Vercel 也是如此，其他頁面不受影響。

## 更新與移除

**更新。** 從範本建立的 repo 不會自動更新。先讀 [CHANGELOG.md](CHANGELOG.md)，再把需要的變更複製過去。1.0.0 以前的版本可能改變設定的格式。

**移除。** 在 repo 的 **Settings → Pages** 選取網址旁的選單，再選取 **Unpublish site**，網站會下線，repo 會保留。本機的檔案都在 `my-flipside` 資料夾內。

## 貢獻與授權

歡迎回報錯誤與小型修正，請先讀 [CONTRIBUTING.md](CONTRIBUTING.md)。問題與建議使用 [issue 表單](https://github.com/nagameTW/astro-flipside/issues/new/choose)。回報漏洞的方式見 [SECURITY.md](SECURITY.md)。

授權是 [MIT](LICENSE)。部落格骨架依循 Astro 官方的 blog starter。程式碼區塊使用 [Expressive Code](https://expressive-code.com/)。設計理念見[關於 Flipside](docs/about.md)。
