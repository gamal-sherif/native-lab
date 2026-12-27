# Publish Native Lab

[README](../README.md) · [Verification](testing.md) · [Brand assets](brand/README.md)

## First push

Extract the source ZIP and open the directory containing `package.json`. The ZIP has no Git history. Build output is deliberately excluded. Use Git for the upload so the ignore rules apply even after a local build. Avoid dragging the directory into the website. Keep local-only documents under `private/` or outside the project.

Create an empty GitHub repository if you plan to use an existing remote URL. If you already have a repository with history, use a branch there and review your changes before committing.

For a new repository, run these commands one at a time in CMD, PowerShell, Bash or Zsh. Review the staged list before committing.

```sh
git init -b main
git add .
git status --short
git diff --cached --stat
```

The staged files should include the source, tests, workflows, README, license, notices and showcase media. Keep backups, credentials, internal planning files, archives, `dist/`, `exports/`, `node_modules/` and `qa/` out of the commit.

```sh
git commit -m "Release Native Lab 0.1"
```

If you use GitHub CLI and want a public repository, run `gh repo create native-lab --public --source=. --remote=origin --push` instead of creating the empty remote first. Otherwise connect your existing empty repository with the remote command GitHub provides and run `git push -u origin main`.

## Repository details

Suggested description

> Learn React Native in your browser with 255 lessons, interactive code, Git and SQL simulations, and six guided Expo projects.

Suggested topics

`react-native` · `expo` · `typescript` · `learn-to-code` · `interactive-learning` · `javascript` · `pwa` · `quickjs`

Upload [social-preview.png](brand/social-preview.png) as the repository's social preview. The [brand guide](brand/README.md) lists the other reusable assets.

## Optional live demo

1. Set the Pages publishing source to **GitHub Actions** in repository settings.
2. After the verification workflow passes, open **Actions → Publish Native Lab to Pages → Run workflow** on the default branch.
3. The workflow reads the configured base path, builds the site, and deploys only `dist/`. It does not run automatically on push.
4. Open the deployment URL from the workflow. Test a lesson, project validation and an offline reload. Use that verified URL in the repository Website field and add a **Try the live demo** link as the first item in the README navigation immediately below the hero. Use the actual Pages URL, including the repository path.

The app uses hash routing. A project site retains its repository path before the hash. For example, a site served at `/native-lab/` opens a lesson at `/native-lab/#lesson/m02-l01`.

For another static host, set `NATIVE_LAB_BASE` to the path including both slashes before running `npm run build`. The default is `/`. Deploy the resulting files at that exact path with HTTPS. Localhost can be used for offline testing.

See GitHub's [Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [social preview instructions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview).
