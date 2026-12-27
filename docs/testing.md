# Testing and release checks

[README](../README.md) · [Architecture](architecture.md) · [Publishing](publishing.md)

Run `npm ci` with Node.js 24.15 or later in the 24.x series before using the development scripts.

## Reproduce the checks

| Command | What it checks |
| --- | --- |
| `npm run test:release` | Lint, the unit and interface suites, production build with type checking, course exports, documentation and all lesson routes in a production DOM harness |
| `npm run browser:smoke -- --full` | Chrome, Edge or Chromium with a temporary profile, including all lesson links, project workers, an interactive preview and offline reload |
| `npm run browser:smoke` | A shorter browser run with a sample of lesson links |
| `npm run docs:check` | Local links, images, brand assets and basic release metadata |
| `npm run export` | Creates standalone project examples, 255 covers and 255 animated diagrams plus the project and section SVGs under `exports/` |
| `npm run device:preflight` | Checks for an authorized Android device using an installed ADB client |

Run the release command before the browser check to create both `dist/` and the lesson index. If browser discovery fails, set `CHROME_PATH` to the executable. Reports under `qa/` stay local. For a focused edit, run a single test file with `npm test -- tests/v18.test.ts`.

## Terminal regression checks

Run `npm test -- tests/terminals.test.tsx` to check the first lesson against both simulators, Git workflows, case sensitivity, quiz identifiers and workspace backups. Before release, switch the terminal in Settings, reload and run the example from the lesson in the Developer Lab. Use a separate practice folder for any real shell tests.

## V20 terminal checks

The welcome screen and Settings offer four shell profiles. The browser check changes Bash to Zsh and inspects both simulators. Unit tests cover the Windows profiles, persistence, and the answer keys used by new and active exams. The README’s first snippet passes four of six checks, then the completed solution passes all six.

The Bash and Zsh practice commands were also run in temporary folders on Linux. Native Windows and macOS sessions were not tested.

## V19 verification snapshot

- 1,072 automated tests in 33 files passed on the release candidate.
- Headless Chromium 143 completed ten browser checks. These included all 255 lesson routes, a saved weekly plan, Arabic mobile navigation, project grading and preview interaction, and an offline reload.
- A separate local static host served the site under `/native-lab/`. The app loaded its own worker scope and reopened the project and a lesson offline.
- All six reference projects passed the simulator checks and TypeScript. Their Expo Android JavaScript bundles were generated with Metro. The browser-exported Task board also passed a separate installation, type check and Android bundling run.
- The original course export produced 560 SVG files. These are regenerated on demand and excluded from version control.

A JavaScript bundle does not verify an APK, native controls or a device installation. Physical Android and iOS validation, hosted GitHub Actions and publication to a real Pages URL are separate steps. The build can warn about large curriculum and worker chunks.

## Device checklist

1. Export an edited Studio project. Unpack it, install its dependencies and run the type checker as described in [Getting started](getting-started.md).
2. Open it in a compatible Expo client or development build. Verify text entry, keyboard behavior, scrolling, validation and reset.
3. Try a second screen width, larger text and the target device's accessibility settings. Check that all controls remain reachable.
4. Test the course in a phone browser separately. Check navigation, a lesson trace, the offline cache, backup and restore. Avoid including personal learner data in reports.
