# Native Lab product tour

[Back to README](../README.md) · [Setup](getting-started.md) · [Video](media/native-lab.mp4)

![Native Lab dashboard with lesson and project screens](media/overview.webp)

## Walkthrough

The [silent 23-second walkthrough](media/native-lab.mp4) uses captures from the running application. The following steps also work as a text alternative.

| Time | On screen | What to look for |
| --- | --- | --- |
| 0–5 seconds | A React `useRef` exercise | The input is 3. The example compares the stale display of 0 with the corrected result of 3. |
| 5–9 seconds | Task board in Project studio | A learner trims the input and checks existing task names without regard to case. |
| 9–12 seconds | Project validation | The initial failures turn into six passing checks across three milestones. |
| 12–18 seconds | Interactive preview | Adding “Ship the update” changes the count from two to three. |
| 18–23 seconds | Expo export | The learner downloads the edited project as a ZIP. |

## Lessons

![A React lesson and execution trace on desktop and mobile](media/lessons.webp)

Find **useRef** in the Library or open `#lesson/m04-l22`. Advance the execution trace with the step controls. Updating a ref changes the value stored in `.current`. A component needs a render before it can display that new value.

<details>
<summary>Play the four-step example</summary>

![An input of three ticks yields zero before the fix and three afterward](media/trace.gif)

</details>

## Projects

![Task Board in the Project studio with code, preview and export controls](media/projects.webp)

| Workspace | What you implement |
| --- | --- |
| Task board | Keep tasks unique and reject blank entries. |
| Expense ledger | Validate amounts and display two decimal places. |
| Notes inbox | Prepend the newest note and keep the latest five. |
| Habit checklist | Toggle completed habits without mutating the original list. |
| Catalog search | Filter names without changing their original order. |
| Quiz scorecard | Grade a sequence of answers and stop at the last question. |

Each workspace starts with an editable screen and a logic file. Validation covers the stated examples and input mutation. Open the test details to compare expected and actual values. The ZIP always contains the current draft, even when a check fails.

## Developer lab

![Developer Lab showing Git and an editable dependency graph](media/developer.webp)

In **Terminal & Git**, type `help` to see examples for your [selected shell](getting-started.md#choose-your-terminal). Then try these commands in order. They affect a temporary repository in the browser. Leaving this tool resets the session.

```sh
git switch -c feature
echo "Native Lab" > README.md
git add README.md
git commit -m "Update title"
git switch main
git merge feature
```

<details>
<summary>Watch the branch and merge exercise</summary>

![A feature branch changes README.md, commits it and fast-forwards main](media/term.gif)

</details>

In **HTTP**, disable authorization and send `GET /tasks`. Turn it back on to compare the responses. In **SQL**, insert a row inside a transaction and roll it back. In **Architecture**, replace a direct UI-to-API dependency with the layers required by the exercise.

## Mobile and themes

![Responsive lesson, overview and roadmap screens](media/mobile.webp)

These are mobile browser layouts. To continue on another device, transfer a workspace backup. Automatic cloud synchronization is not provided.

![Identical dashboard views aligned at a light and dark theme divider](media/themes.webp)

Select **Switch theme** in the top bar. Settings also contains the interface language, text-size controls and workspace backup.
