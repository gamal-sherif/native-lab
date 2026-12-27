# Contributing to Native Lab

Start with [local setup](docs/getting-started.md). For a bug report, provide the lesson URL or tool name, browser version, expected result and a minimal reproduction. Remove names and personal drafts from screenshots.

## Change the app

1. Create a branch for one fix or improvement.
2. Add a test that covers the behavior you changed. For grading, include a valid solution and a failing edge case.
3. Check keyboard navigation, narrow screens and both themes. For interface text, check Arabic direction and keep code left-to-right.
4. Run `npm run test:release`. For routing, worker or offline changes, also run `npm run browser:smoke -- --full`.
5. Explain the change, verification results and any untested steps in the pull request.

## Change a lesson

Keep public routes in syllabus order. Existing storage IDs are used by real learner backups. Avoid changing them without an explicit migration and regression tests. See the [curriculum notes](docs/architecture.md#curriculum-changes).

Use examples you have permission to share. Explain the expected behavior, a common mistake and how the learner can verify the correction. Label simulated behavior and include real-device steps when needed.

## Maintain the showcase

Use a clean example profile. Capture genuine interactions and keep important text readable at README width. Update the [gallery](docs/showcase.md), alt text and walkthrough when the relevant UI changes. Commit the final media, keeping raw recordings, local backups and generated reports outside the public tree.
