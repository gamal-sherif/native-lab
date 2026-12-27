import { lessonRoute } from "../src/content/v7/catalog";
// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { App } from "../src/app/App";
import { byId, lessons } from "../src/content/catalog";
import {
  key,
  makeBackup,
  migrate,
  readBackup,
  validate,
  type Progress,
} from "../src/storage/progress";

function seed(overrides: Record<string, unknown> = {}) {
  const record = validate({
    ...migrate(() => null),
    name: "Alex Hassan",
    ...overrides,
  } as never);
  localStorage.setItem(key, JSON.stringify(record));
  return record;
}
function saved(): Progress {
  return JSON.parse(localStorage.getItem(key)!) as Progress;
}
function openLesson(id: string) {
  window.history.replaceState({}, "", "/#lesson/" + lessonRoute(id));
  return render(<App />);
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

test("Git lesson teaches all six tabs with interactive checks, pitfalls, practice and Arabic", () => {
  seed();
  const view = openLesson("m01-l01");
  const { container } = view;

  expect(
    container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("git");
  expect(container.querySelector(".authoredBaseline")?.textContent).toContain(
    "Version baseline",
  );
  expect(container.querySelector(".authoredBaseline")?.textContent).toContain(
    "illustrative",
  );
  expect(container.querySelector(".authoredRealRun")?.textContent).toContain(
    "git init -b main",
  );
  expect(container.textContent).toContain("Version control prevents that.");
  fireEvent.click(
    screen.getByRole("button", { name: "Translate lesson overview" }),
  );
  expect(container.querySelector(".authoredArabic")?.textContent).toContain(
    "التحكم بالإصدارات",
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Translate lesson overview" }),
  );
  expect(container.querySelector(".authoredArabic")).toBeNull();

  fireEvent.click(screen.getByRole("tab", { name: "Concept" }));
  expect(container.textContent).toContain(
    "Working directory, staging area and commit history",
  );
  expect(
    container.querySelectorAll(".authoredTerm").length,
  ).toBeGreaterThanOrEqual(4);
  expect(
    container.querySelectorAll(".authoredCode").length,
  ).toBeGreaterThanOrEqual(2);
  const conceptOption = Array.from(
    container.querySelectorAll(".authoredCheckOptions button"),
  ).find((button) => button.textContent?.includes("Only one.js"))!;
  fireEvent.click(conceptOption);
  expect(container.querySelector(".authoredCheck")?.textContent).toContain(
    "Correct",
  );

  fireEvent.click(screen.getByRole("tab", { name: "Walkthrough" }));
  expect(container.querySelectorAll(".authoredStep")).toHaveLength(4);
  expect(
    container.querySelectorAll(
      "#lesson-content-panel-walkthrough .authoredExpectedGrid",
    ),
  ).toHaveLength(4);
  expect(container.textContent).toContain("git init -b main");
  expect(container.textContent).toContain("Final result");

  fireEvent.click(screen.getByRole("tab", { name: "Pitfalls" }));
  const pitfalls = container.querySelectorAll(".authoredPitfall");
  expect(pitfalls).toHaveLength(3);
  const firstPitfall = within(pitfalls[0] as HTMLElement);
  expect(pitfalls[0].querySelector(".authoredCode-bad")).toBeTruthy();
  fireEvent.click(firstPitfall.getByRole("button", { name: "Fix it" }));
  expect(pitfalls[0].querySelector(".authoredCode-good")).toBeTruthy();
  expect(pitfalls[0].textContent).toContain("Why this fixes it");
  expect(pitfalls[0].textContent).toContain("Check where you are");
  fireEvent.click(firstPitfall.getByRole("button", { name: "Break it" }));
  expect(pitfalls[0].querySelector(".authoredCode-bad")).toBeTruthy();

  fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
  expect(container.querySelectorAll(".authoredTask")).toHaveLength(2);
  expect(container.querySelectorAll(".authoredTask details")).toHaveLength(2);
  fireEvent.click(screen.getAllByRole("button", { name: "Show hint 1" })[0]);
  expect(container.textContent).toContain("git add accepts one file name");
  const guided = byId("m01-l01")!;
  const boxes = Array.from(
    container.querySelectorAll(".guidedPractice input[type='checkbox']"),
  ) as HTMLInputElement[];
  expect(boxes).toHaveLength(guided.practice.acceptanceCriteria.length);
  const complete = screen.getByRole("button", {
    name: /Mark practice complete/,
  }) as HTMLButtonElement;
  expect(complete.disabled).toBe(true);
  for (const box of boxes) fireEvent.click(box);
  expect(complete.disabled).toBe(false);
  fireEvent.click(complete);
  expect(saved().practice).toContain(guided.id);
  expect(container.querySelector(".guidedPractice.solved")).toBeTruthy();

  fireEvent.click(screen.getByRole("tab", { name: "Review" }));
  expect(container.querySelectorAll(".authoredQuizQuestion")).toHaveLength(3);
  expect(container.querySelectorAll(".authoredInterview details")).toHaveLength(
    2,
  );
  expect(container.querySelectorAll(".flashcard")).toHaveLength(4);
  const quizOptions = () =>
    Array.from(
      container
        .querySelectorAll(".authoredQuizQuestion")[0]
        .querySelectorAll(".answer"),
    );
  fireEvent.click(
    quizOptions().find((button) =>
      button.textContent?.includes("It is already in the staging area"),
    )!,
  );
  expect(
    container.querySelector(".authoredFeedback.wrong")?.textContent,
  ).toContain("Not quite");
  fireEvent.click(
    quizOptions().find((button) =>
      button.textContent?.includes("It is in the working directory only"),
    )!,
  );
  expect(
    container.querySelector(".authoredFeedback.correct")?.textContent,
  ).toContain("Correct");
  expect(container.textContent).toContain("Git is local version control");
  view.unmount();
}, 30000);

test("Git workflow simulator moves files from working directory through commit and push", () => {
  seed();
  const view = openLesson("m01-l01");
  const { container } = view;
  const gitDemo = within(
    container.querySelector(".authoredDemo") as HTMLElement,
  );

  fireEvent.click(
    gitDemo.getByRole("button", { name: /git config user\.name/ }),
  );
  fireEvent.click(
    gitDemo.getByRole("button", { name: /git config user\.email/ }),
  );
  fireEvent.click(gitDemo.getByRole("button", { name: "git init" }));
  fireEvent.click(gitDemo.getByRole("button", { name: "git status" }));
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("Untracked files");
  fireEvent.click(gitDemo.getByRole("button", { name: "git add ." }));
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).not.toContain("nothing to commit");
  fireEvent.click(gitDemo.getByRole("button", { name: /git commit -m/ }));
  emitGit(gitDemo, "git log --oneline");
  emitGit(
    gitDemo,
    "git remote add origin https://github.com/you/recipe-app.git",
  );
  emitGit(gitDemo, "git push -u origin main");

  const missionDone = container.querySelectorAll(".authoredMission li.done");
  expect(missionDone).toHaveLength(6);
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("Initialized empty Git repository");
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("Add recipe app");
  expect(container.querySelector(".authoredGitBoard")?.textContent).toContain(
    "origin/main is up to date",
  );
  expect(container.querySelectorAll(".authoredGitColumn")).toHaveLength(3);
  expect(JSON.parse(localStorage.getItem("authored-lab:m01-l01")!)).toEqual({
    done: 6,
    total: 6,
  });
  fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
  expect(
    container.querySelector(".authoredLabProgress")?.textContent,
  ).toContain("6/6 completed · Lab complete");
  const backup = makeBackup(saved(), localStorage);
  expect(backup.drafts["authored-lab:m01-l01"]).toBe('{"done":6,"total":6}');
  expect(
    readBackup(JSON.parse(JSON.stringify(backup))).drafts[
      "authored-lab:m01-l01"
    ],
  ).toBe('{"done":6,"total":6}');
  const invalid = JSON.parse(JSON.stringify(backup));
  invalid.drafts["authored-lab:m01-l01"] = '{"done":9,"total":6}';
  expect(() => readBackup(invalid)).toThrow();
  view.unmount();
});

function emitGit(scope: ReturnType<typeof within>, name: string | RegExp) {
  const button =
    typeof name === "string"
      ? scope.getByRole("button", { name })
      : scope.getByRole("button", { name });
  fireEvent.click(button);
}

test("Terminal workflow simulator teaches paths, failures and exit codes", () => {
  seed();
  const view = openLesson("m01-v3-01");
  const { container } = view;
  const input = screen.getByLabelText(
    "Terminal command input",
  ) as HTMLInputElement;
  const run = (command: string) => {
    fireEvent.change(input, { target: { value: command } });
    fireEvent.submit(input.closest("form")!);
  };
  run("cd");
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("C:\\Users\\you");
  run("cd native-lab-projects");
  run("mkdir mobile-lab");
  run("cd mobile-lab");
  run("cd");
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("C:\\Users\\you\\native-lab-projects\\mobile-lab");
  run("cd missing-folder");
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("Cannot find path");
  run("echo %ERRORLEVEL%");
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("1");
  run("node missing-file.js");
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("Cannot find module");
  run("echo %ERRORLEVEL%");
  expect(
    container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("exit code 1");
  expect(container.querySelectorAll(".authoredMission li.done")).toHaveLength(
    5,
  );
  expect(container.querySelector(".authoredFs")?.textContent).toContain(
    "mobile-lab",
  );
  fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
  expect(
    container.querySelector(".authoredLabProgress")?.textContent,
  ).toContain("5/5 completed");
  view.unmount();
});

test("the remaining Module m01 labs react to real interactions", () => {
  seed();

  // Toolchain doctor: healthy then outdated Node failure.
  let view = openLesson("m01-v4-01");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  fireEvent.click(demo.getByRole("button", { name: /npx expo-doctor/ }));
  expect(
    view.container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("all checks passed");
  fireEvent.change(screen.getByLabelText("Simulated Node version"), {
    target: { value: "old" },
  });
  fireEvent.click(demo.getByRole("button", { name: /npx expo-doctor/ }));
  expect(
    view.container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("too old");
  view.unmount();

  // package.json explorer.
  view = openLesson("m01-l02");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(demo.getByRole("button", { name: /npm run lint/ }));
  expect(
    view.container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("0 errors");
  fireEvent.click(demo.getByRole("button", { name: "private" }));
  expect(
    view.container.querySelector(".authoredJsonView")?.textContent,
  ).toContain("Prevents accidental publishing");
  view.unmount();

  // SemVer & lockfile lab.
  view = openLesson("m01-v3-02");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.change(screen.getByLabelText("Dependency range"), {
    target: { value: "~1.4.2" },
  });
  fireEvent.click(demo.getByRole("button", { name: "npm install" }));
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    '"version": "1.4.9"',
  );
  fireEvent.click(demo.getByRole("button", { name: "npm ci" }));
  expect(
    view.container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("Installed exact lockfile version 1.4.9");
  view.unmount();

  // Expo Router project explorer.
  view = openLesson("m01-l03");
  fireEvent.click(
    screen.getByRole("treeitem", { name: "Inspect app/recipe/[id].tsx" }),
  );
  expect(
    view.container.querySelector(".authoredTreeDetail")?.textContent,
  ).toContain("/recipe/:id");
  view.unmount();

  // Android setup doctor.
  view = openLesson("m01-l05");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(demo.getByRole("button", { name: "Ready machine" }));
  fireEvent.click(demo.getByRole("button", { name: /Run environment check/ }));
  expect(
    view.container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("All Android checks passed");
  view.unmount();

  // Emulator + adb + logcat.
  view = openLesson("m01-v3-03");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(screen.getByRole("checkbox", { name: /Emulator running/ }));
  fireEvent.click(demo.getByRole("button", { name: "adb devices" }));
  expect(
    view.container.querySelector(".authoredDeviceList")?.textContent,
  ).toContain("device");
  fireEvent.click(demo.getByRole("button", { name: "adb logcat -d" }));
  expect(
    view.container.querySelector(".authoredTerminalOut")?.textContent,
  ).toContain("TypeError");
  view.unmount();

  // Build mode switch.
  view = openLesson("m01-l04");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(demo.getByRole("button", { name: "Production" }));
  fireEvent.click(
    demo.getByRole("button", { name: "Simulate production AAB build" }),
  );
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "Signed AAB ready",
  );
  expect(
    view.container
      .querySelector(".authoredPhoneMock")
      ?.getAttribute("data-mode"),
  ).toBe("prod");
  view.unmount();

  // Branch + PR graph.
  view = openLesson("m01-l06");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(
    demo.getByRole("button", { name: "1. Create feature branch" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "2. Commit on branch" }));
  fireEvent.click(demo.getByRole("button", { name: "3. Open pull request" }));
  fireEvent.click(demo.getByRole("button", { name: "4. Merge pull request" }));
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "Merged",
  );
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Docs triage lab.
  view = openLesson("m01-v5-01");
  const correctChoices = [
    '"Unable to resolve module expo-router" expo-router 6',
    "Official Expo Router docs page for SDK 54 (matching your version selector)",
    "Stay on SDK 54 docs and run npx expo install expo-router (then expo-doctor)",
    "A fresh project with app/_layout.tsx, app/index.tsx, the expo-router import, exact versions and steps",
  ];
  correctChoices.forEach((choice, index) => {
    fireEvent.click(screen.getByRole("button", { name: choice }));
    fireEvent.click(
      screen.getByRole("button", {
        name:
          index === correctChoices.length - 1
            ? "Finish walkthrough"
            : "Next decision",
      }),
    );
  });
  expect(
    view.container.querySelector(".authoredResultBox")?.textContent,
  ).toContain("Research walkthrough complete");
  view.unmount();
}, 60000);

test("Module m02 JavaScript labs teach types, operators, control flow and truthiness", () => {
  seed();
  // Primitive types & coercion lab.
  let view = openLesson("m02-v3-01");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsTypes");
  fireEvent.click(demo.getByRole("button", { name: 'Number("")' }));
  expect(
    view.container.querySelector(".authoredTypeResult")?.textContent,
  ).toContain("Empty string becomes 0");
  fireEvent.change(screen.getByLabelText("Value to convert"), {
    target: { value: "12px" },
  });
  expect(
    view.container.querySelector(".authoredConverterGrid")?.textContent,
  ).toContain("NaN");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain('Number("12px")');
  view.unmount();

  // Operators & control-flow lab.
  view = openLesson("m02-v3-02");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(demo.getByRole("button", { name: "0 ?? 10" }));
  expect(
    view.container.querySelector(".authoredTypeResult")?.textContent,
  ).toContain("falls back only for null");
  fireEvent.click(demo.getByRole("button", { name: "error" }));
  expect(
    view.container.querySelector(".authoredFlowResult")?.textContent,
  ).toContain("red · show retry button");
  view.unmount();

  // Truthiness & JSX guard lab.
  view = openLesson("m02-l39");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  const truthButtons = Array.from(
    view.container.querySelectorAll(".authoredTruthItem"),
  );
  const zeroString = truthButtons.find((button) =>
    button.textContent?.startsWith('"0"'),
  )!;
  fireEvent.click(zeroString);
  expect(zeroString.textContent).toContain("truthy");
  const arrayValue = truthButtons.find((button) =>
    button.textContent?.startsWith("[]"),
  )!;
  fireEvent.click(arrayValue);
  expect(arrayValue.textContent).toContain("All arrays are truthy");
  fireEvent.change(screen.getByLabelText("Badge count"), {
    target: { value: "0" },
  });
  expect(
    view.container.querySelector(".authoredGuardCompare")?.textContent,
  ).toContain("stray zero on screen");
  fireEvent.click(demo.getByRole("button", { name: "Falsy only" }));
  expect(view.container.querySelectorAll(".authoredTruthItem")).toHaveLength(8);
  view.unmount();
}, 40000);

test("Module m02 batch 2 labs teach scope, arrow functions/callbacks and references", () => {
  seed();
  // Scope & hoisting lab.
  let view = openLesson("m02-l35");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsScope");
  fireEvent.click(demo.getByRole("button", { name: "Run snippet" }));
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "undefined",
  );
  fireEvent.click(demo.getByRole("button", { name: "let TDZ" }));
  fireEvent.click(demo.getByRole("button", { name: "Run snippet" }));
  expect(
    view.container.querySelector(".authoredTypeResult")?.textContent,
  ).toContain("ReferenceError");
  fireEvent.click(demo.getByRole("button", { name: "loop bindings" }));
  fireEvent.click(demo.getByRole("button", { name: "Run snippet" }));
  expect(
    view.container.querySelector(".authoredTypeResult")?.textContent,
  ).toContain("[3, 3, 3]");
  view.unmount();

  // Arrow functions & callbacks lab.
  view = openLesson("m02-l36");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(demo.getByRole("button", { name: "object literal" }));
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "{ name: 'Alex', active: true }",
  );
  fireEvent.click(demo.getByRole("button", { name: "block body" }));
  fireEvent.click(demo.getByRole("button", { name: "handler bug" }));
  for (let i = 0; i < 3; i++) {
    fireEvent.click(demo.getByRole("button", { name: "Apply next callback" }));
  }
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "[84]",
  );
  expect(
    view.container.querySelectorAll(".authoredMission li.done").length,
  ).toBeGreaterThanOrEqual(3);
  view.unmount();

  // Values, references & immutability lab.
  view = openLesson("m02-l37");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(demo.getByRole("button", { name: "Change b = 6" }));
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "5, 6",
  );
  fireEvent.click(demo.getByRole("button", { name: "Mutate b.n = 2" }));
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "a.n becomes 2",
  );
  fireEvent.click(demo.getByRole("button", { name: "{ ...a }" }));
  fireEvent.click(
    demo.getByRole("button", { name: "Change copy address.city to Giza" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "copy address too" }));
  fireEvent.click(
    demo.getByRole("button", { name: "Change copy address.city to Giza" }),
  );
  const guard =
    view.container.querySelector(".authoredGuardCompare")?.textContent ?? "";
  expect(guard).toContain("Cairo");
  expect(guard).toContain("Giza");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();
}, 40000);

test("Module m02 batch 3 labs teach destructuring, rest/spread and ES modules", () => {
  seed();
  // Destructuring pattern explorer.
  let view = openLesson("m02-l34");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsDestructuring");
  expect(
    view.container.querySelector(".authoredBindings")?.textContent,
  ).toContain('"drinks"');
  fireEvent.click(
    demo.getByRole("button", { name: "Remove category from product" }),
  );
  expect(
    view.container.querySelector(".authoredBindings")?.textContent,
  ).toContain("undefined");
  fireEvent.click(demo.getByRole("button", { name: "Nested safe default" }));
  fireEvent.click(
    demo.getByRole("button", { name: "Add address { city: 'Cairo' }" }),
  );
  expect(
    view.container.querySelector(".authoredBindings")?.textContent,
  ).toContain("Cairo");
  fireEvent.click(
    demo.getByRole("button", { name: "Remove address from user" }),
  );
  expect(
    view.container.querySelector(".authoredBindings")?.textContent,
  ).toContain("undefined (safe)");
  fireEvent.click(demo.getByRole("button", { name: "Array holes and rest" }));
  expect(
    view.container.querySelector(".authoredBindings")?.textContent,
  ).toContain('["d", "e"]');
  fireEvent.click(demo.getByRole("button", { name: "Array swap" }));
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Rest parameters & spread merge lab.
  view = openLesson("m02-v3-03");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  fireEvent.click(demo.getByRole("button", { name: "sum(...[4, 6, 8])" }));
  expect(
    view.container.querySelector(".authoredRestResult")?.textContent,
  ).toContain("[4, 6, 8]");
  expect(
    view.container.querySelector(".authoredRestResult")?.textContent,
  ).toContain("18");
  fireEvent.click(
    demo.getByRole("button", { name: "sum([4, 6]) // forgot spread" }),
  );
  expect(
    view.container.querySelector(".authoredRestResult")?.textContent,
  ).toContain("[[4, 6]]");
  fireEvent.click(demo.getByRole("button", { name: "sum()" }));
  fireEvent.click(demo.getByRole("button", { name: 'theme = "light"' }));
  expect(
    view.container.querySelector(".authoredMergeResult")?.textContent,
  ).toContain('"light"');
  fireEvent.click(demo.getByRole("button", { name: 'lang = "ar"' }));
  fireEvent.click(demo.getByRole("button", { name: "notifications = false" }));
  expect(
    view.container.querySelector(".authoredMergeResult")?.textContent,
  ).toContain("overrides wins");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // ES modules explorer & import checker.
  view = openLesson("m02-l38");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsModules");
  fireEvent.click(demo.getByRole("button", { name: "Inspect format.mjs" }));
  expect(
    view.container.querySelector(".authoredModuleDetail")?.textContent,
  ).toContain("named: formatPrice");
  fireEvent.click(demo.getByRole("button", { name: "Inspect card.mjs" }));
  expect(
    view.container.querySelector(".authoredModuleDetail")?.textContent,
  ).toContain("default: Card");
  fireEvent.click(demo.getByRole("button", { name: /^import Card from/ }));
  expect(
    view.container.querySelector(".authoredImportCheck")?.textContent,
  ).toContain("Valid");
  fireEvent.click(
    demo.getByRole("button", { name: /^import \{ Card \} from/ }),
  );
  expect(
    view.container.querySelector(".authoredImportCheck")?.textContent,
  ).toContain("SyntaxError");
  fireEvent.click(
    demo.getByRole("button", { name: /^import \* as card from/ }),
  );
  expect(
    view.container.querySelector(".authoredImportCheck")?.textContent,
  ).toContain("card.default");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();
}, 40000);

test("Module m02 batch 4 labs teach JSON, the event loop and Promise.all", () => {
  seed();
  // JSON & runtime data lab.
  let view = openLesson("m02-l41");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsJson");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("JSON.stringify");
  fireEvent.click(demo.getByRole("button", { name: "Pretty print: off" }));
  expect(
    view.container.querySelector(".authoredJsonOutput")?.textContent,
  ).toContain('"id": 7');
  expect(
    view.container.querySelector(".authoredJsonOutput")?.textContent,
  ).toContain("\n");
  fireEvent.click(
    demo.getByRole("button", { name: "Round-trip with JSON.parse" }),
  );
  expect(
    view.container.querySelector(".authoredRoundTrip")?.textContent,
  ).toContain("string");
  expect(
    view.container.querySelector(".authoredRoundTrip")?.textContent,
  ).toContain("false");
  fireEvent.click(demo.getByRole("button", { name: "Valid product" }));
  fireEvent.click(demo.getByRole("button", { name: "Parse & validate" }));
  expect(
    view.container.querySelector(".authoredJsonResult")?.textContent,
  ).toContain("Valid");
  fireEvent.click(demo.getByRole("button", { name: "Single quotes" }));
  fireEvent.click(demo.getByRole("button", { name: "Parse & validate" }));
  expect(
    view.container.querySelector(".authoredJsonResult")?.textContent,
  ).toContain("SyntaxError");
  fireEvent.click(demo.getByRole("button", { name: "Missing name" }));
  fireEvent.click(demo.getByRole("button", { name: "Parse & validate" }));
  expect(
    view.container.querySelector(".authoredJsonResult")?.textContent,
  ).toContain("name must be a string");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();

  // Event loop & promise order lab.
  view = openLesson("m02-l40");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  const outputs = () =>
    Array.from(
      view.container.querySelectorAll(".authoredEventLoopLog code"),
    ).map((node) => node.textContent);
  fireEvent.click(demo.getByRole("button", { name: "Run order" }));
  expect(outputs()).toEqual(["A", "D", "C", "B"]);
  fireEvent.click(
    demo.getByRole("button", { name: "Executor runs immediately" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Run order" }));
  expect(outputs()).toEqual(["1", "2", "3", "4 value"]);
  fireEvent.click(demo.getByRole("button", { name: "Return value in chains" }));
  fireEvent.click(demo.getByRole("button", { name: "Run order" }));
  expect(outputs()).toEqual(["returned 6", "missing return undefined"]);
  fireEvent.click(
    demo.getByRole("button", { name: "Rejection with catch and finally" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Run order" }));
  expect(outputs()).toEqual([
    "caught network down",
    "after catch recovered",
    "finally",
  ]);
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Promise.all concurrency & failure lab.
  view = openLesson("m02-l33");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsPromiseAll");
  fireEvent.click(demo.getByRole("button", { name: "Run scenario" }));
  expect(
    view.container.querySelector(".authoredPromiseResult")?.textContent,
  ).toContain('["A", "B", "C"]');
  expect(
    view.container.querySelector(".authoredPromiseResult")?.textContent,
  ).toContain("≈300 ms");
  fireEvent.click(
    demo.getByRole("button", { name: "Promise.all: one rejects" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Run scenario" }));
  expect(
    view.container.querySelector(".authoredPromiseResult.rejected")
      ?.textContent,
  ).toContain("network error");
  expect(
    view.container.querySelector(".authoredPromiseResult")?.textContent,
  ).toContain("≈120 ms");
  fireEvent.click(
    demo.getByRole("button", { name: "Promise.allSettled: partial failure" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Run scenario" }));
  expect(
    view.container.querySelector(".authoredPromiseResult")?.textContent,
  ).toContain("allSettled resolved");
  expect(
    view.container.querySelector(".authoredPromiseResult")?.textContent,
  ).toContain("fulfilled");
  fireEvent.click(demo.getByRole("button", { name: "Sequential: one by one" }));
  fireEvent.click(demo.getByRole("button", { name: "Run scenario" }));
  expect(
    view.container.querySelector(".authoredPromiseResult")?.textContent,
  ).toContain("≈640 ms");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();
}, 40000);

test("Module m02 batch 5 labs teach error handling, Sets/Maps and Dates/Intl", () => {
  seed();
  // try / catch / finally lab.
  let view = openLesson("m02-l32");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsErrors");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("finally");
  fireEvent.click(demo.getByRole("button", { name: "Run load" }));
  expect(
    view.container.querySelector(".authoredErrorRun")?.textContent,
  ).toContain("profile loaded");
  expect(
    view.container.querySelector(".authoredErrorLog")?.textContent,
  ).toContain("finally: loading = false");
  fireEvent.click(demo.getByRole("button", { name: "Task rejects" }));
  fireEvent.click(demo.getByRole("button", { name: "Run load" }));
  expect(
    view.container.querySelector(".authoredErrorRun")?.textContent,
  ).toContain("error shown, loading cleared");
  expect(
    view.container.querySelector(".authoredErrorLog")?.textContent,
  ).toContain("catch: show error state");
  fireEvent.click(
    demo.getByRole("button", { name: "Clear loading after success" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Run load" }));
  expect(
    view.container.querySelector(".authoredErrorRun")?.textContent,
  ).toContain("spinner stuck");
  expect(
    view.container.querySelector(".authoredErrorLog")?.textContent,
  ).toContain("loading never cleared");
  const finallyTexts = () =>
    Array.from(view.container.querySelectorAll(".authoredFinallyLog code")).map(
      (node) => node.textContent,
    );
  fireEvent.click(demo.getByRole("button", { name: "Throw is caught" }));
  fireEvent.click(demo.getByRole("button", { name: "Run snippet" }));
  expect(finallyTexts()).toEqual(["1. A", "2. B boom", "3. C"]);
  fireEvent.click(demo.getByRole("button", { name: "Un-awaited rejection" }));
  fireEvent.click(demo.getByRole("button", { name: "Run snippet" }));
  expect(finallyTexts()).toContain("3. catch: never runs");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();

  // Set & Map explorer lab.
  view = openLesson("m02-v3-04");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsSetsMaps");
  fireEvent.click(demo.getByRole("button", { name: "Mixed types" }));
  expect(
    view.container.querySelector(".authoredSetResult")?.textContent,
  ).toContain("4 unique from 6 inputs");
  expect(
    view.container.querySelector(".authoredSetResult")?.textContent,
  ).toContain('"1"');
  fireEvent.click(demo.getByRole("button", { name: 'has("1")' }));
  expect(
    view.container.querySelector(".authoredSetQueryResult")?.textContent,
  ).toContain("true");
  fireEvent.click(demo.getByRole("button", { name: 'has("z9")' }));
  expect(
    view.container.querySelector(".authoredSetQueryResult")?.textContent,
  ).toContain("false");
  fireEvent.click(demo.getByRole("button", { name: 'get("u1")' }));
  expect(
    view.container.querySelector(".authoredMapLookup")?.textContent,
  ).toContain("Alex");
  fireEvent.click(demo.getByRole("button", { name: 'get("u9")' }));
  expect(
    view.container.querySelector(".authoredMapLookup")?.textContent,
  ).toContain("undefined");
  fireEvent.click(demo.getByRole("button", { name: "map.get(keyA)" }));
  expect(
    view.container.querySelector(".authoredMapKeyResult")?.textContent,
  ).toContain('"A"');
  fireEvent.click(demo.getByRole("button", { name: "map.get({ id: 1 })" }));
  expect(
    view.container.querySelector(".authoredMapKeyResult")?.textContent,
  ).toContain("undefined");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Dates & Intl formatting lab.
  view = openLesson("m02-v3-05");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsDates");
  const dateOutput = () =>
    view.container.querySelector(".authoredDateOutput")?.textContent ?? "";
  expect(dateOutput()).toContain("Jan 15, 2026");
  expect(dateOutput()).toContain("10:30 PM");
  fireEvent.click(demo.getByRole("button", { name: "Africa/Cairo" }));
  expect(dateOutput()).toContain("Jan 16, 2026");
  expect(dateOutput()).toContain("12:30 AM");
  fireEvent.click(demo.getByRole("button", { name: "America/New_York" }));
  expect(dateOutput()).toContain("Jan 15, 2026");
  expect(dateOutput()).toContain("5:30 PM");
  fireEvent.click(demo.getByRole("button", { name: "Asia/Tokyo" }));
  expect(dateOutput()).toContain("Jan 16, 2026");
  expect(dateOutput()).toContain("7:30 AM");
  const englishTokyo = dateOutput();
  fireEvent.click(demo.getByRole("button", { name: "ar-EG" }));
  expect(dateOutput()).not.toBe(englishTokyo);
  expect(dateOutput().length).toBeGreaterThan(5);
  expect(
    view.container.querySelector(".authoredBirthdayResult")?.textContent,
  ).toContain("January 15, 2026");
  fireEvent.click(demo.getByRole("button", { name: "Birthday in New York" }));
  expect(
    view.container.querySelector(".authoredBirthdayResult")?.textContent,
  ).toContain("January 14, 2026");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();
}, 40000);

test("Module m02 batch 6 labs teach cancellation, complexity and data structures", () => {
  seed();
  // Concurrency & cancellation lab.
  let view = openLesson("m02-v3-06");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsCancellation");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("AbortController");
  fireEvent.click(demo.getByRole("button", { name: "Run search" }));
  expect(
    view.container.querySelector(".authoredSearchResult")?.textContent,
  ).toContain("id 2 is latest");
  expect(
    view.container.querySelector(".authoredSearchFinal")?.textContent,
  ).toContain('rendered: "tea"');
  fireEvent.click(demo.getByRole("button", { name: "No cancellation" }));
  fireEvent.click(demo.getByRole("button", { name: "Run search" }));
  expect(
    view.container.querySelector(".authoredSearchResult")?.textContent,
  ).toContain("overwrites newer result");
  expect(
    view.container.querySelector(".authoredSearchFinal")?.textContent,
  ).toContain('rendered: "te" (stale)');
  fireEvent.click(demo.getByRole("button", { name: "Run batch" }));
  expect(
    view.container.querySelector(".authoredBatchResult")?.textContent,
  ).toContain("Promise.all rejected");
  expect(
    view.container.querySelector(".authoredBatchResult")?.textContent,
  ).toContain("no partial results");
  fireEvent.click(
    demo.getByRole("button", { name: "Promise.allSettled + abort" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Run batch" }));
  const batch =
    view.container.querySelector(".authoredBatchResult")?.textContent ?? "";
  expect(batch).toContain("Promise.allSettled resolved");
  expect(batch).toContain("A data");
  expect(batch).toContain("AbortError (cancelled)");
  expect(batch).toContain("1 ok · 1 failed · 1 cancelled");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Complexity & lookup lab.
  view = openLesson("m02-v5-01");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsComplexity");
  const complexity = () =>
    view.container.querySelector(".authoredComplexityResult")?.textContent ??
    "";
  fireEvent.click(demo.getByRole("button", { name: "Run comparison" }));
  expect(complexity()).toContain("100,000 comparisons");
  expect(complexity()).toContain("1,100 operations");
  fireEvent.click(demo.getByRole("button", { name: "First id" }));
  fireEvent.click(demo.getByRole("button", { name: "Run comparison" }));
  expect(complexity()).toContain("100 comparisons");
  expect(complexity()).toContain("1,100 operations");
  fireEvent.click(demo.getByRole("button", { name: "Missing id" }));
  fireEvent.click(demo.getByRole("button", { name: "Run comparison" }));
  expect(complexity()).toContain("100,000 comparisons");
  fireEvent.click(demo.getByRole("button", { name: "n = 10,000" }));
  fireEvent.click(demo.getByRole("button", { name: "Run comparison" }));
  expect(complexity()).toContain("1,000,000 comparisons");
  expect(complexity()).toContain("10,100 operations");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Queue & binary search lab.
  view = openLesson("m02-v5-02");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("jsStructures");
  fireEvent.click(demo.getByRole("button", { name: "Dequeue front" }));
  fireEvent.click(demo.getByRole("button", { name: "Dequeue front" }));
  const queueLog = () =>
    view.container.querySelector(".authoredQueueLog")?.textContent ?? "";
  expect(queueLog()).toContain("dequeue() → T1");
  expect(queueLog()).toContain("dequeue() → T2");
  fireEvent.click(demo.getByRole("button", { name: "Enqueue next ticket" }));
  expect(queueLog()).toContain("enqueue(T4)");
  expect(
    view.container.querySelector(".authoredQueueView")?.textContent,
  ).toContain("T4");
  fireEvent.click(demo.getByRole("button", { name: "44" }));
  fireEvent.click(demo.getByRole("button", { name: "Run binary search" }));
  expect(
    view.container.querySelector(".authoredBsResult")?.textContent,
  ).toContain("found at index 6");
  expect(view.container.querySelectorAll(".authoredBsSteps li")).toHaveLength(
    4,
  );
  fireEvent.click(demo.getByRole("button", { name: "30 (missing)" }));
  fireEvent.click(demo.getByRole("button", { name: "Run binary search" }));
  expect(
    view.container.querySelector(".authoredBsResult")?.textContent,
  ).toContain("-1 (not found)");
  expect(view.container.querySelectorAll(".authoredBsSteps li")).toHaveLength(
    4,
  );
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();
}, 40000);

test("Library and Study path label authored lessons separately from outlines", () => {
  seed();
  window.history.replaceState({}, "", "/#library");
  const library = render(<App />);
  const gitCard = library.container.querySelector('a[href="#lesson/m01-l03"]');
  expect(gitCard?.textContent).toContain("Authored lesson");
  const outlineCard = library.container.querySelector(
    'a[href="#lesson/m04-l20"]',
  );
  expect(outlineCard?.textContent).toContain("Case study");
  library.unmount();

  window.history.replaceState({}, "", "/#path/m01");
  const path = render(<App />);
  const authoredRows = Array.from(
    path.container.querySelectorAll(".stageLessonRow"),
  ).filter((row) => row.textContent?.includes("Authored lesson"));
  expect(authoredRows).toHaveLength(11);
  path.unmount();
}, 30000);

test("an un-authored guided lesson still uses the outline fallback", () => {
  seed();
  const outline = lessons.find(
    (lesson) => lesson.guided && lesson.id === "m04-l17",
  )!;
  const view = openLesson(outline.id);
  expect(view.container.querySelector(".guidedBench")).toBeTruthy();
  expect(view.container.querySelector(".authoredDemo")).toBeNull();
  expect(view.container.querySelector(".authoredCover")).toBeNull();
  expect(view.container.textContent).toContain("Case study");
  view.unmount();
});

test("saved lab best survives reopening and fourth flashcard survives a backup", () => {
  const state = seed();
  localStorage.setItem("authored-lab:m01-l01", '{"done":4,"total":6}');
  const card = JSON.stringify({ 3: { box: 1, due: "2026-12-26", reviews: 1 } });
  localStorage.setItem("flashcards:m01-l01", card);
  openLesson("m01-l01");
  expect(JSON.parse(localStorage.getItem("authored-lab:m01-l01")!).done).toBe(
    4,
  );
  expect(
    readBackup(makeBackup(state, localStorage)).drafts["flashcards:m01-l01"],
  ).toBe(card);
});
test("a debugging challenge tracks mistakes and passes separately from evidence", () => {
  seed();
  const view = openLesson("m04-l17");
  const lab = within(view.container.querySelector(".caseLab") as HTMLElement);
  fireEvent.click(lab.getByText(/Import the same hook/));
  expect(saved().attempts!["m04-l17"].wrong).toBe(1);
  fireEvent.click(lab.getByText(/Call it once/));
  expect(saved().passed).toContain("m04-l17");
  expect(saved().practice).not.toContain("m04-l17");
});
test("review mastery persists after every question is answered correctly", async () => {
  const { authoredLessonFor } =
    await import("../src/content/authored/registry");
  seed();
  const view = openLesson("m01-l01");
  const quiz = authoredLessonFor("m01-l01")!.review.quiz;
  const nodes = view.container.querySelectorAll(".authoredQuizQuestion");
  expect(nodes).toHaveLength(quiz.length);
  quiz.forEach((q, i) => {
    expect(saved().passed).not.toContain("m01-l01");
    fireEvent.click(
      nodes[i].querySelectorAll(".authoredQuizOptions button")[
        q.options.findIndex((o) => o.correct)
      ],
    );
  });
  expect(saved().passed).toContain("m01-l01");
});
