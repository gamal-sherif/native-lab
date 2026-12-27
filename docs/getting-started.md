# Getting started

[README](../README.md) · [Project tour](showcase.md) · [Testing](testing.md)

## Choose a launch method

| What you have | Commands from the project root |
| --- | --- |
| Source checkout, editing the app | `npm ci` then `npm run dev` |
| Source checkout, testing offline use | `npm ci`, `npm run build`, then `npm start` |
| GitHub source ZIP | Extract it, open the folder containing `package.json`, then run `npm ci` and `npm run dev` |

Use Node.js 24.15 or later in the 24.x series. The bundled server listens on the loopback interface at port 4173 by default. It serves only files under `dist/`. Open the URL printed in the terminal. Opening the HTML directly from your file manager will bypass the server.

## Choose your terminal

The **Terminal** selector appears on the welcome screen and under **Settings**. It also works for guests. Existing workspaces start with Command Prompt. Your choice stays in this browser and is included in a full workspace backup.

Windows Terminal can open several shells. Check your tab title. A prompt like `PS C:\Users\you>` normally means PowerShell. A prompt like `C:\Users\you>` usually means Command Prompt. Choose the shell you actually use. If your Linux or macOS shell differs from the choices, select the closest match and check its syntax before copying commands.

| Task | CMD | PowerShell | Linux Bash / macOS Zsh |
| --- | --- | --- | --- |
| Show current folder | `cd` | `Get-Location` | `pwd` |
| List files | `dir /a` | `Get-ChildItem -Force` | `ls -a` |
| Create an empty file | `type nul > note.txt` | `New-Item -ItemType File -Path note.txt` | `touch note.txt` |
| Read a file | `type note.txt` | `Get-Content note.txt` | `cat note.txt` |
| Check a Node exit code | `echo %ERRORLEVEL%` | `$LASTEXITCODE` | `echo $?` |

Use a new practice folder. The CMD redirect will empty an existing file. In PowerShell, `$?` reports a Boolean for the preceding command. Use `$LASTEXITCODE` for a native program such as Node.

The first terminal lesson adapts the walkthrough, practice and quiz. Review questions, interview prompts and newly started exams use your selection. A paper already in progress keeps its original questions. The Developer Lab adapts its prompt, file commands, shortcuts and help. Both are simulations with a limited command set. They never access your real files. Git commands are shared. Some reference material and assessments include examples for a specific OS. Match those examples to the shell named in the question.

## Upgrade from a previous version

1. In the existing app, open **Settings → Export full workspace backup**. Keep a copy outside the repository.
2. Stop the old server with Ctrl+C. Extract the new release into a separate folder.
3. For an earlier address of `http://localhost:5173`, run `npm ci`, `npm run build`, then `node start.mjs 5173` in the extracted source folder. If port 5173 is available, open the same **localhost** URL in the same browser profile. A different port or the hostname `127.0.0.1` uses separate browser storage.
4. If the address changed, open **Settings → Import backup**, inspect the preview and confirm the restore. Reload to apply restored preferences.
5. Check a recent lesson, bookmark and project draft before discarding the previous copy.

The public lesson URLs follow syllabus order. For example, Module 2 begins with `#lesson/m02-l01`, `#lesson/m02-l02` and `#lesson/m02-l03`. Historical IDs remain internal so progress can be carried forward. Where an old bookmark overlaps a sequential URL, search the Library by title.

## Run an exported app

In **Project studio**, choose an app, edit its source, run validation and select **Export Expo ZIP**. Extract that ZIP into a new directory. In the directory containing the exported app's own package.json, run

```sh
npm install
npm run typecheck
npm start
```

The templates target Expo SDK 54. Use a compatible Expo client or development build. Check the app on a device before relying on native behavior. The editor's web preview uses simulated native components, network responses and storage. Behavior can differ on Android or iOS.

## Troubleshooting

- **Port busy** — the bundled server tries subsequent ports. To keep an existing profile, stop the previous server and request its original port again.
- **No production build found** — run `npm ci` and `npm run build` before `npm start`. Generated build files are ignored by Git.
- **Offline route unavailable** — reconnect, open the production app and use the offline controls in Settings. Wait for the cache to finish installing before disconnecting.
- **An exercise loses its state** — developer simulations reset on navigation. Project and debugging code drafts are saved locally when browser storage is available. Private browsing and clearing site data can remove progress.
- **Changed devices** — import a workspace backup. An Expo ZIP contains one project's source and cannot restore course progress.

The completion certificate records local activity, including learner-confirmed work. It is not an independently verified qualification.
