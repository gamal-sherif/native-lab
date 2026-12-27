# How Native Lab works

[README](../README.md) · [Testing](testing.md) · [Contributing](../CONTRIBUTING.md)

![Flow between the browser, code execution and local data](media/architecture.svg)

## Follow one project edit

1. `src/app/App.tsx` reads the URL fragment. `src/app/deferredRoutes.tsx` loads the selected page.
2. `src/features/ProjectStudio.tsx` opens a workspace from the current browser or seeds it with starter files from `src/engines/projectStudio.ts`.
3. **Run** sends the files to `runner.worker.ts`. The runtime transforms supported TSX, runs it with QuickJS and returns a description of the preview and trace events. React renders the result on the page.
4. **Validate project** runs the project examples in isolated contexts and compares both outputs and input arrays. The TypeScript worker checks files against the teaching declarations. Editing a draft invalidates earlier results.
5. **Export Expo ZIP** packages the edited files with an entry point and Expo configuration. Installation, native builds and device access happen outside the course.

## Repository map

| Location | Responsibility |
| --- | --- |
| [src/app](../src/app/) | Application shell, routes, navigation, accessibility and shared styling |
| [src/content](../src/content/) | Lessons, labs, exams, quiz data and project templates |
| [src/components](../src/components/) | Code editor, timeline, illustrations and shared UI |
| [src/features](../src/features/) | Learning studio, lessons, projects, developer tools and assessment pages |
| [src/engines](../src/engines/) | Execution, grading, type checking, simulations and export logic |
| [src/storage](../src/storage/) | Progress migrations and validated workspace backup/restore |
| [src/locales](../src/locales/) | Interface labels and Arabic translations |
| [src/pwa.ts](../src/pwa.ts) and [offline.mjs](../offline.mjs) | Update state and build-time service worker generation |
| [scripts](../scripts/) and [tests](../tests/) | Curriculum generation, asset export and regression testing |

## Data and offline behavior

The course can run from a static host. Its built-in exercises require no application server or remote database. Browser storage holds progress, notes, preferences and supported code drafts. Backups may contain personal data and source code.

The production service worker downloads the app shell and assets for offline use. A Pages build scopes the service worker and cache to its configured path. Local storage is shared by applications on the same origin. Use a dedicated origin when isolation from other applications is important.

## Curriculum changes

The version in [curriculum.v7.json](../src/content/v7/curriculum.v7.json) describes the curriculum schema. It is independent of the app release version. Edit the JSON, run `npm run curriculum` and commit the generated `src/content/v7/source.ts` alongside it. Preserve existing IDs and verify the public lesson sequence after reordering.
