<div align="center">
  <h1>Flipside</h1>
  <p>
    <a href="https://github.com/nagameTW/astro-flipside/actions/workflows/ci.yml"><img src="https://github.com/nagameTW/astro-flipside/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/github/license/nagameTW/astro-flipside?style=flat-square&logo=opensourceinitiative&logoColor=white&color=3DA639" alt="License"></a>
    <img src="https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 7">
  </p>
  <p><a href="README.md">繁體中文</a> | English</p>
</div>

Flipside is an [Astro](https://astro.build/) template for a personal web page and blog. The About page has two faces, Work and Life. A visitor switches between them to see one person from two sides.

<p align="center">
  <a href="https://astro-flipside.vercel.app/"><img src="docs/hero.jpg" width="720" alt="Flipside at a glance: the Work and Life faces, gallery, post list, code blocks, and the dark theme"></a>
</p>

**[Open the live demo](https://astro-flipside.vercel.app/)**. The person and the content in the demo are fictional.

[Why Flipside](#why-flipside) · [Quick start](#quick-start) · [Change the content](#change-the-content) · [Limitations](#limitations) · [Update and remove](#update-and-remove)

## Why Flipside

- **Two faces:** Your work and your interests each get a face. They share one site and one blog.
- **Chinese text:** The interface is in zh-TW by default, and English is included. It uses [Tocas UI](https://tocas-ui.com/), a UI framework designed for Chinese.
- **Built in:** Posts, tags, projects, a gallery, RSS, a dark theme and [Pagefind](https://pagefind.app/) full-text search.
- **Static files:** It needs no database and no server code. You can deploy it to GitHub Pages, Vercel and other hosts.

Use something else when: you want a documentation site ([Starlight](https://starlight.astro.build/)), or you want to write posts in a web admin page (WordPress).

## Quick start

These steps need only a browser and a GitHub account. They publish the site to GitHub Pages. The example repo is named `my-flipside`. If you use another name, change it in every step.

**1. Create the repo.** On [the page of this repo](https://github.com/nagameTW/astro-flipside), select **Use this template → Create a new repository**. Enter the name `my-flipside`, select **Public**, then select the create button at the bottom. GitHub Pages needs a public repo on the free plan.

**2. Turn on GitHub Pages.** In the new repo, open **Settings → Pages**. Set **Source** to **GitHub Actions**.

**3. Set your URL.** In the new repo, open `src/config.ts` and select the pencil icon. Change the `site` and `base` lines, then select **Commit changes**. Replace `YOUR-NAME` with your GitHub account:

```ts
  site: "https://YOUR-NAME.github.io",
  base: "/my-flipside",
```

**4. Check that the site is live.** Open the **Actions** tab and wait for a green check mark on **Deploy to GitHub Pages**. Then open `https://YOUR-NAME.github.io/my-flipside/`. The page shows the demo content. Each later change to `main` deploys again.

| You see                                                                          | Do this                                                                |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| The deploy fails and the message contains `Ensure GitHub Pages has been enabled` | Finish step 2. Then select **Re-run all jobs** on the page of that run |
| The page has no styles or images                                                 | Set `base` to `/` plus the repo name                                   |

For Vercel, other hosts, or a repo named `YOUR-NAME.github.io`, see [Deploy](docs/deploy.en.md).

### Preview on your computer

You need Node.js 22.23.4 or later, and Git. Tested on Ubuntu 24.04. Not tested on macOS or Windows. First create the repo and download it. With the [GitHub CLI](https://cli.github.com/):

```bash
gh repo create my-flipside --template nagameTW/astro-flipside --public --clone
```

If you already created the repo in the browser, run this instead:

```bash
git clone https://github.com/YOUR-NAME/my-flipside.git
```

Then install and start it:

```bash
cd my-flipside
npm ci
npm run dev
```

Open the `Local` URL that the terminal prints. The page updates when you save a file. Press Ctrl+C to stop.

If you use a coding agent, give it [docs/agent-install.md](docs/agent-install.md).

## Change the content

| File                                                                  | Content                                                                            |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `src/config.ts`                                                       | Site name, author, interface language, navigation, social links, optional features |
| `src/data/about.ts`, `src/data/life.ts`                               | The text of the Work face and the Life face                                        |
| `src/content/blog/`                                                   | Posts. It contains 3 demo posts that you can delete before you publish             |
| `src/data/projects.ts`, `src/data/gallery.ts`, `src/data/trophies.ts` | Projects, gallery, trophy wall                                                     |
| `src/assets/`                                                         | Avatars and photos                                                                 |
| `public/og.png`, `public/favicon.svg`                                 | The preview image for shared links, the tab icon                                   |

[Adding content](docs/adding-content.en.md) shows the format of posts, projects and photos. To change the interface to English, set `locale` to `"en"` in `src/config.ts`.

When you write your own `README.md`, delete `README.en.md`. The `test` job in CI fails if the headings or code blocks of the two files differ. `.github/workflows/claude-review.yml` is an optional PR review. It is skipped if its secret is not set, and you can delete it.

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | Starts the local dev server                               |
| `npm run build`   | Builds the site into `dist/` and creates the search index |
| `npm run preview` | Shows the result of the build                             |
| `npm run check`   | Checks the types                                          |

## Limitations

- A site has one interface language. zh-TW and English are included. For another language, translate `src/locales/en.ts`.
- In `npm run dev`, search works only after you run `npm run build` once, and math has no styles. Use `npm run preview` to check these two.
- Math, Mermaid diagrams and [giscus](https://giscus.app/) comments are off by default. Turn them on under `features` in `src/config.ts`.
- The demo posts "Kitchen sink" and 「功能總覽」 each have one image with the fixed path `/astro-flipside/og.png`. It does not show if `base` is different, which includes Vercel. Other pages are not affected.

## Update and remove

**Update.** A repo made from the template does not update itself. Read [CHANGELOG.md](CHANGELOG.md), then copy the changes that you need. Versions before 1.0.0 can change the format of the settings.

**Remove.** Open **Settings → Pages** in your repo, select the menu next to the URL, then select **Unpublish site**. The site goes offline and the repo stays. On your computer, all files are in the `my-flipside` folder.

## Contributing and license

Bug reports and small fixes are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Use the [issue forms](https://github.com/nagameTW/astro-flipside/issues/new/choose) for problems and ideas. To report a vulnerability, see [SECURITY.md](SECURITY.md).

The license is [MIT](LICENSE). The blog follows the official Astro blog starter. Code blocks use [Expressive Code](https://expressive-code.com/). [About Flipside](docs/about.en.md) describes the idea behind it.
