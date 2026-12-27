<p align="center">
  <img src="docs/media/hero.webp" alt="Native Lab. Learn React Native with Expo. Build in your browser." width="100%">
</p>

<p align="center">
  <a href="https://gamal-sherif.github.io/native-lab/"><b>Try the live demo</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/gamal-sherif/native-lab/releases/latest"><b>Download the apps</b></a> &nbsp;·&nbsp;
  <a href="#quick-start"><b>Quick start</b></a> &nbsp;·&nbsp;
  <a href="docs/showcase.md"><b>Product tour</b></a> &nbsp;·&nbsp;
  <a href="docs/architecture.md">Architecture</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a> &nbsp;·&nbsp;
  <a href="LICENSE">MIT license</a>
</p>

# Native Lab

Learn React Native by changing code and watching the result. Start with a JavaScript lesson, follow a value through an execution trace, then build a small app and download its Expo source.

**255 lessons** across 14 teaching modules and a capstone · **241 coding tasks** · **6 guided Expo projects**

<p align="center">
  <img src="docs/media/walkthrough.gif" width="100%" alt="A useRef trace, followed by editing a task board, passing its three milestones, adding a task and exporting Expo source.">
  <br>
  <a href="docs/media/native-lab.mp4">Watch the 23-second video</a> &nbsp;·&nbsp; <a href="docs/showcase.md#walkthrough">Read the walkthrough</a>
</p>

## Download Native Lab 0.1.1

[Windows, Android, macOS and Linux downloads](https://github.com/gamal-sherif/native-lab/releases/latest) · [Installation and offline use](docs/apps.md)

## Quick start

Use Node.js 24.15 or later in the 24.x series with npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Choose **Explore as a guest** or enter a display name. The course runs without an account, API key, or Android SDK.

Choose **Windows CMD**, **Windows PowerShell**, **Linux Bash** or **macOS Zsh** on the welcome screen. Switch anytime in **Settings → Terminal**. The terminal lesson and Developer Lab use your selection. Type `help` in either simulator for supported commands. [Compare terminal commands](docs/getting-started.md#choose-your-terminal)

> The course has not had a full expert review. The certificate records completion of self-paced exercises and is not an accredited qualification.

### Try a first exercise

1. Open **Project studio → Task board** and select `logic/apply.ts`.
2. Replace the starter return statement with the two lines below.
3. Select **Validate project**. Four checks should pass. The last two fail because the code accepts both exact duplicates and names that differ only by case.
4. Try fixing the duplicates. Validate again, select **Run**, and add a task. Use **Export Expo ZIP** to save your edited project.

```ts
const task = input.trim();
return task ? [...items, task] : items;
```

<details>
<summary>See one way to pass all six checks</summary>

Replace both lines above with this code. Try adding `plan sprint` when `Plan sprint` already exists. The count should stay the same.

```ts
const task = input.trim();
const duplicate = items.some(item => item.toLowerCase() === task.toLowerCase());
return task && !duplicate ? [...items, task] : items;
```

</details>

## Explore the course

| Trace a lesson | Build a project |
| :--- | :--- |
| [![A useRef lesson with before and after values](docs/media/lessons.webp)](docs/showcase.md#lessons) | [![Task Board source beside an interactive preview and Expo export controls](docs/media/projects.webp)](docs/showcase.md#projects) |
| Step through an example, change the input and compare results. | Edit multiple files, check types and test your solution against milestones. |
| **Practice developer tools** | **Study on a phone** |
| [![Simulated Git repository and layered dependency diagram](docs/media/developer.webp)](docs/showcase.md#developer-lab) | [![The course, roadmap and lesson in narrow browser layouts](docs/media/mobile.webp)](docs/showcase.md#mobile-and-themes) |
| Try a Git merge, inspect an HTTP request, roll back a SQL transaction or fix a bug. | Follow the roadmap, review a topic or open a saved lesson on a narrow screen. |

The **Learning studio** builds a weekly plan from your available time. Revisit missed questions, practice interview answers and track topics that need another look. Switch between light and dark themes or use the Arabic interface with right-to-left navigation. Some technical explanations and exercises remain in English.

## Run offline and keep your work

```sh
npm run build
npm start
```

Keep the production app online until **Settings** reports that its offline cache is ready. The course, editor and local simulations can then reopen offline. Installing Expo dependencies and visiting external references still require connectivity.

Progress and drafts stay in the current browser profile and origin. Before changing browser, hostname or port, choose **Settings → Export full workspace backup**. Restore that JSON with **Import backup**. [Setup and troubleshooting](docs/getting-started.md)

## How it works

The React and TypeScript interface loads lessons on demand. QuickJS executes learner code in a worker. A separate TypeScript worker checks the supported preview types. The browser preview models a subset of React Native, so check the exported app on your target device.

[![Native Lab architecture showing the browser interface, code workers, local storage and Expo export](docs/media/architecture.svg)](docs/architecture.md)

| I want to… | Start here |
| --- | --- |
| Follow the practical examples | [Product tour](docs/showcase.md) |
| Understand the codebase | [Architecture and project structure](docs/architecture.md) |
| Verify a change | [Tests and release checks](docs/testing.md) |
| Publish a demo | [GitHub Pages and social preview](docs/publishing.md) |
| Help improve the course | [Contributing](CONTRIBUTING.md) · [Roadmap](docs/roadmap.md) |
| Review release changes | [Changelog](CHANGELOG.md) · [Security](SECURITY.md) |

## License

Native Lab is available under the [MIT License](LICENSE). Bundled libraries and fonts retain their [third-party notices](public/THIRD_PARTY_NOTICES.txt).
