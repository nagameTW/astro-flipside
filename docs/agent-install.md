# Set up a Flipside site with a coding agent

You are making a personal website for your user from the Flipside template. The result is a new GitHub repo, a local copy of it and, if the user wants it, a site on GitHub Pages.

- Source: <https://github.com/nagameTW/astro-flipside>, MIT license.
- Version: GitHub copies the current `main` of the template into the new repo. The lockfile fixes the version of every package.
- It changes only: the new GitHub repo and the folder `~/my-flipside`. npm also writes to its cache.

## Rules

- Show the user each command that changes the system or GitHub before you run it.
- Stop and ask before you create a repo, turn on GitHub Pages, push, delete or overwrite data, use `sudo`, or install something globally.
- Do not ask the user to paste a token into the chat. If `gh` is not signed in, ask the user to run `gh auth login`.
- Keep permission prompts and sandboxing on.
- If a step still fails after one retry, stop. Report the step and the full error text.

Ask the user first for the name of the repo. These steps use `my-flipside`. Each code block sets the variables that it needs, so change the name in every block.

## 1. Check the requirements

```bash
node --version
git --version
gh auth status
```

Expected: Node.js `v22.23.4` or later, a Git version, and a line that contains `Logged in to github.com`. If one is missing, stop and tell the user.

## 2. Look for an existing site

```bash
name=my-flipside
owner="$(gh api user --jq .login)"
gh repo view "$owner/$name" --json url --jq .url
ls -d "$HOME/$name"
```

- Both commands report that nothing exists: continue with step 3.
- The repo or the folder exists: ask the user if it is their Flipside site. If it is, skip the part of step 3 that is done. If it is not, choose another name.

## 3. Create the repo and install

Ask the user before you run this. It creates a public repo. GitHub Pages needs a public repo on the free plan.

```bash
name=my-flipside
owner="$(gh api user --jq .login)"
gh repo create "$owner/$name" --template nagameTW/astro-flipside --public
```

Expected: the URL of the new repo. GitHub copies the files in the background, so wait a few seconds before the next block.

```bash
name=my-flipside
owner="$(gh api user --jq .login)"
[ -d "$HOME/$name" ] || gh repo clone "$owner/$name" "$HOME/$name"
cd "$HOME/$name"
test -f package.json
npm ci
```

Expected: exit code 0. If `test` fails, the clone came too early. Run `git pull` in the folder, then run `npm ci`.

### Configure

Edit `src/config.ts` in the new folder.

| Name                             | Value                       | How to get it                                                              |
| -------------------------------- | --------------------------- | -------------------------------------------------------------------------- |
| `site`                           | `"https://OWNER.github.io"` | The GitHub account from step 2. No slash at the end                        |
| `base`                           | `"/my-flipside"`            | A slash and the repo name. Use `""` if the repo is named `OWNER.github.io` |
| `title`, `description`, `author` | Text                        | Ask the user                                                               |
| `locale`                         | `"zh-TW"` or `"en"`         | Ask the user                                                               |

No setting is a secret. The [README](https://github.com/nagameTW/astro-flipside/blob/main/README.en.md#change-the-content) lists the files with the demo content.

## 4. Verify

```bash
cd "$HOME/my-flipside"
npm run check
npm run build
npm test
test -f dist/index.html
test -f dist/pagefind/pagefind.js
```

Expected: every command ends with exit code 0. `npm run check` reports `0 errors`, and `npm test` reports `# fail 0`.

To show the site to the user, tell them to run `npm run preview` in the folder and open the `Local` URL that it prints. The command runs until they stop it.

## 5. Publish

Skip this step if the user does not want to publish now. Ask before each command.

```bash
name=my-flipside
owner="$(gh api user --jq .login)"
gh api -X POST "repos/$owner/$name/pages" -f build_type=workflow
```

Expected: JSON that contains `"build_type": "workflow"`. HTTP 409 means that Pages is already on.

```bash
cd "$HOME/my-flipside"
git add -A
git commit -m "feat: set up the site"
git push
gh run list --workflow deploy.yml --limit 1
```

Expected: one run for the new commit. Wait until its status is `completed` and its result is `success`. An older failed run is normal if it started before Pages was on. The site is at `https://OWNER.github.io/my-flipside/`.

## 6. Report

Tell the user the URL of the repo, the URL of the site, the settings that you changed, the output of step 4, and which files still contain demo content.

## Update

A repo made from the template does not update itself. Read the [changelog](https://github.com/nagameTW/astro-flipside/blob/main/CHANGELOG.md), show the user the changes that apply, and ask which ones to copy. Then run step 4 again.

## Remove

- Site: ask the user to open **Settings → Pages** in the repo and select **Unpublish site** in the menu next to the URL. The repo stays.
- Local copy: check `git status` and `git log origin/main..HEAD` for work that is not on GitHub. Show the result and ask the user. Then delete the folder `~/my-flipside`.
- GitHub repo: the user deletes it in **Settings**. Warning: GitHub can restore a deleted repo only within 90 days.
