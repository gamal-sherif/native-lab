// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { App } from "../src/app/App";
import { CodePractice } from "../src/features/PracticeTask";
import { CopyButton } from "../src/components/CopyButton";
import { Code } from "../src/simulations/Labs";
import { practiceTasks } from "../src/content/practice";
import { lessons, stepIds } from "../src/content/catalog";
import { repairs } from "../src/content/diagnostics";
import {
  capstoneIds,
  labIds,
  moduleProjects,
  masteryGates,
  portfolioItems,
  byId,
} from "../src/content/coursePath";
import { key, migrate, validate } from "../src/storage/progress";

function seedProgress(overrides: Record<string, unknown> = {}) {
  const p = validate({
    ...migrate(() => null),
    name: "Alex Hassan",
    ...overrides,
  } as any);
  localStorage.setItem(key, JSON.stringify(p));
  return p;
}
function completeProgress() {
  return seedProgress({
    done: lessons.map((l) => l.id),
    passed: lessons.filter((l) => !l.guided).map((l) => l.id),
    checkpoints: [...stepIds],
    repairs: repairs.map((r) => r.id),
    labs: [...labIds],
    capstone: [...capstoneIds],
    moduleProjects: moduleProjects.map((project) => project.id),
    masteryGates: masteryGates.map((gate) => gate.id),
    portfolio: portfolioItems.map((item) => item.id),
    practice: lessons.map((l) => l.id),
    exam: {
      attempts: 1,
      best: 88,
      passed: true,
      lastScore: 88,
      lastAt: "2026-12-23T10:00:00.000Z",
      passedAt: "2026-12-23T10:00:00.000Z",
    },
  });
}
function savedProgress() {
  return JSON.parse(localStorage.getItem(key)!);
}
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

test("first launch asks for the certificate name and opens the study path", () => {
  window.history.replaceState({}, "", "/#path");
  render(<App />);
  expect(screen.getByText(/Start your path from zero/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Name for certificate"), {
    target: { value: "  Alex   Hassan " },
  });
  fireEvent.click(screen.getByText(/Start the course/));
  expect(
    screen.getByText("From first line of code to your own Android app"),
  ).toBeTruthy();
  expect(savedProgress().name).toBe("Alex Hassan");
  expect(screen.getAllByText("Start Here").length).toBeGreaterThan(0);
});

test("device lab completion is stored in progress", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#path/start");
  render(<App />);
  const check = screen.getByLabelText(
    "Mark device lab complete: First Expo app",
  ) as HTMLInputElement;
  expect(check.checked).toBe(false);
  fireEvent.click(check);
  expect(check.checked).toBe(true);
  expect(savedProgress().labs).toContain("m01-lab01");
});

test("copy buttons copy code and animate the copied state", async () => {
  const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  try {
    const { unmount } = render(<CopyButton text="const answer = 42;" />);
    const button = screen.getByRole("button", { name: "Copy" });
    fireEvent.click(button);
    await waitFor(() => expect(button.className).toContain("copied"));
    expect(writeText).toHaveBeenCalledWith("const answer = 42;");
    expect(button.textContent).toContain("Copied!");
    expect(button.querySelector(".copySpark")).toBeTruthy();
    unmount();
  } finally {
    if (original) Object.defineProperty(navigator, "clipboard", original);
    else Reflect.deleteProperty(navigator, "clipboard");
  }
  render(<Code code="const answer = 42;" />);
  expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy();
});

test("solved code practice always shows a better version and why", () => {
  const { container } = render(
    <CodePractice id={2} solved onSolved={() => {}} />,
  );
  expect(screen.getByText("Better version")).toBeTruthy();
  expect(screen.getByText(/Why it is better:/)).toBeTruthy();
  const panel = container.querySelector(".practiceBetter");
  expect(panel).toBeTruthy();
  expect(panel?.textContent).toContain("function double(n: number): number");
  expect(panel?.textContent).toMatch(
    /parameter and return value are both typed/i,
  );
  const solution = container.querySelector("details")!;
  expect(solution).toBeTruthy();
  expect(
    solution.compareDocumentPosition(panel!) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});

test("skips the better panel when the saved draft already matches it", () => {
  const better = practiceTasks[2].better!;
  localStorage.setItem(
    "practice:lesson:" + byId(2)!.id,
    better.replace("return n * 2;", "// same logic\n  return n * 2"),
  );
  const { container } = render(
    <CodePractice id={2} solved onSolved={() => {}} />,
  );
  expect(container.querySelector(".practiceBetter")).toBeNull();
  expect(screen.queryByText("Better version")).toBeNull();
  expect(
    screen.getByText("You already wrote the better version."),
  ).toBeTruthy();
  expect(screen.getByText("Show solution")).toBeTruthy();
});

test("Developer tools is removed from navigation and #toolkit opens Component anatomy", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#path/start");
  render(<App />);
  expect(screen.queryByRole("link", { name: /Developer tools/i })).toBeNull();
  expect(screen.queryByText("Developer tools")).toBeNull();
  cleanup();
  window.history.replaceState({}, "", "/#toolkit");
  render(<App />);
  expect(screen.queryByText("Developer tools")).toBeNull();
  expect(document.querySelector(".anatomy")).toBeTruthy();
  expect(document.querySelector(".iphonePreview .iphoneScreen")).toBeTruthy();
  expect(document.querySelector(".anatomyAnimSvg")).toBeNull();
  expect(
    screen.getByRole("heading", { name: "Component anatomy" }),
  ).toBeTruthy();
});

test("legacy repair route stays reachable without Developer tools navigation", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#toolkit/repair");
  render(<App />);
  expect(screen.getByRole("heading", { name: "Repair & errors" })).toBeTruthy();
  expect(
    screen.getAllByRole("link", { name: /Component anatomy/ }).length,
  ).toBeGreaterThan(0);
  expect(screen.queryByText("Components & props")).toBeNull();
});

test("font options keep Inter for the interface and switch reading/code sizes", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#path/start");
  render(<App />);
  expect(document.documentElement.dataset.uiFont).toBe("inter");
  expect(document.documentElement.dataset.bodyFont).toBe("inter");
  expect(document.documentElement.dataset.monoFont).toBe("jetbrains");
  expect(document.documentElement.dataset.uiSize).toBe("standard");
  expect(document.documentElement.dataset.readingSize).toBe("standard");
  expect(document.documentElement.dataset.codeSize).toBe("standard");
  fireEvent.click(screen.getByRole("button", { name: "Settings" }));
  const ui = screen.getByLabelText("Interface font") as HTMLSelectElement;
  expect(ui.value).toBe("inter");
  // Interface typography is fixed to Inter; pixel fonts stay decorative only.
  expect(Array.from(ui.options).map((option) => option.value)).toEqual([
    "inter",
  ]);
  expect(JSON.parse(localStorage.getItem("native1:uiFont")!)).toBe("inter");
  const uiSize = screen.getByLabelText("Interface size") as HTMLSelectElement;
  expect(uiSize.value).toBe("standard");
  expect(Array.from(uiSize.options).map((option) => option.value)).toEqual([
    "compact",
    "standard",
    "large",
    "xlarge",
  ]);
  fireEvent.change(uiSize, { target: { value: "large" } });
  expect(document.documentElement.dataset.uiSize).toBe("large");
  expect(JSON.parse(localStorage.getItem("native1:uiSize")!)).toBe("large");
  const reading = screen.getByLabelText("Reading font") as HTMLSelectElement;
  expect(reading.value).toBe("inter");
  expect(Array.from(reading.options).map((option) => option.value)).toEqual([
    "inter",
    "plex",
  ]);
  fireEvent.change(reading, { target: { value: "plex" } });
  expect(document.documentElement.dataset.bodyFont).toBe("plex");
  expect(JSON.parse(localStorage.getItem("native1:bodyFont")!)).toBe("plex");
  const readingSize = screen.getByLabelText(
    "Reading size",
  ) as HTMLSelectElement;
  expect(readingSize.value).toBe("standard");
  fireEvent.change(readingSize, { target: { value: "xlarge" } });
  expect(document.documentElement.dataset.readingSize).toBe("xlarge");
  expect(JSON.parse(localStorage.getItem("native1:readingSize")!)).toBe(
    "xlarge",
  );
  const code = screen.getByLabelText("Code font") as HTMLSelectElement;
  expect(code.value).toBe("jetbrains");
  expect(Array.from(code.options).map((option) => option.value)).toEqual([
    "jetbrains",
  ]);
  expect(document.documentElement.dataset.monoFont).toBe("jetbrains");
  expect(JSON.parse(localStorage.getItem("native1:monoFont")!)).toBe(
    "jetbrains",
  );
  const codeSize = screen.getByLabelText("Code size") as HTMLSelectElement;
  expect(codeSize.value).toBe("standard");
  fireEvent.change(codeSize, { target: { value: "compact" } });
  expect(document.documentElement.dataset.codeSize).toBe("compact");
  expect(JSON.parse(localStorage.getItem("native1:codeSize")!)).toBe("compact");
  expect(screen.getByText("Interface type sample")).toBeTruthy();
  expect(screen.getByText("Readable paragraph sample")).toBeTruthy();
  fireEvent.click(screen.getByText("Reset defaults"));
  expect(document.documentElement.dataset.uiFont).toBe("inter");
  expect(document.documentElement.dataset.bodyFont).toBe("inter");
  expect(document.documentElement.dataset.monoFont).toBe("jetbrains");
  expect(document.documentElement.dataset.uiSize).toBe("standard");
  expect(document.documentElement.dataset.readingSize).toBe("standard");
  expect(document.documentElement.dataset.codeSize).toBe("standard");
  expect((screen.getByLabelText("Code font") as HTMLSelectElement).value).toBe(
    "jetbrains",
  );
  expect(
    (screen.getByLabelText("Interface size") as HTMLSelectElement).value,
  ).toBe("standard");
});

test("legacy pixel reading and code preferences migrate to readable defaults", async () => {
  seedProgress();
  localStorage.setItem("native1:uiFont", JSON.stringify("geist"));
  localStorage.setItem("native1:bodyFont", JSON.stringify("geist"));
  localStorage.setItem("native1:monoFont", JSON.stringify("geist"));
  window.history.replaceState({}, "", "/#path/start");
  render(<App />);
  expect(document.documentElement.dataset.uiFont).toBe("inter");
  expect(document.documentElement.dataset.bodyFont).toBe("inter");
  expect(document.documentElement.dataset.monoFont).toBe("jetbrains");
  await waitFor(() => {
    expect(JSON.parse(localStorage.getItem("native1:uiFont")!)).toBe("inter");
    expect(JSON.parse(localStorage.getItem("native1:bodyFont")!)).toBe("inter");
    expect(JSON.parse(localStorage.getItem("native1:monoFont")!)).toBe(
      "jetbrains",
    );
  });
});

test("lesson detail keeps the main sidebar and settings visible", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#lesson/1");
  render(<App />);
  const detail = document.querySelector(".lessonDetail");
  expect(detail?.tagName).toBe("DIV");
  expect(document.querySelector("aside .lessonDetail")).toBeNull();
  expect(document.querySelector(".detailAndroid")).toBeNull();
  expect(document.querySelector(".shell > aside")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Search" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Skip to content" })).toBeTruthy();
  expect(document.getElementById("main-content")).toBeTruthy();
});

test("lesson workspace shows the full detailed explanation", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#lesson/25");
  render(<App />);
  expect(screen.getByText("Step-by-step explanation")).toBeTruthy();
  expect(screen.getByText("Common mistakes")).toBeTruthy();
  expect(screen.getByText("Code practice")).toBeTruthy();
  expect(screen.getByLabelText("Practice code")).toBeTruthy();
  const overview = document.querySelector(".lessonDetail .lessonOverview");
  expect(overview).toBeTruthy();
  expect(overview?.textContent).toContain("Concept overview");
  expect(overview?.textContent).toContain("The idea");
  expect(overview?.textContent).toContain("How it works");
  expect(overview?.textContent).toContain("Example code");
  expect(overview?.textContent).toContain("Download .tsx");
  // New lesson tools are present.
  expect(screen.queryByText("Check answer")).toBeNull();
  expect(screen.queryByText("Reveal result")).toBeNull();
  expect(screen.getByText("Predict first")).toBeTruthy();
  expect(screen.getByText("Break it / Fix it")).toBeTruthy();
  expect(screen.getByText("Explain it back")).toBeTruthy();
  expect(screen.getByText("Flashcards · spaced recall")).toBeTruthy();
  expect(screen.getByText("Key terms · tap to open")).toBeTruthy();
  const glossaryChip = document.querySelector(
    ".glossaryChips button",
  ) as HTMLButtonElement;
  expect(glossaryChip).toBeTruthy();
  fireEvent.click(glossaryChip);
  expect(document.querySelector(".glossaryPopover")).toBeTruthy();
  fireEvent.click(screen.getByRole("tab", { name: "Pitfalls" }));
  expect(
    screen.getByRole("tab", { name: "Pitfalls" }).getAttribute("aria-selected"),
  ).toBe("true");
  const mistakeButtons = screen.getAllByRole("button", {
    name: "Reveal code example",
  });
  expect(mistakeButtons).toHaveLength(2);
  const mistakePanel = document.getElementById(
    mistakeButtons[0].getAttribute("aria-controls")!,
  )!;
  expect(mistakeButtons[0].getAttribute("aria-expanded")).toBe("false");
  expect(mistakePanel.getAttribute("aria-hidden")).toBe("true");
  fireEvent.click(mistakeButtons[0]);
  expect(mistakeButtons[0].getAttribute("aria-expanded")).toBe("true");
  expect(mistakeButtons[0].textContent).toContain("Hide code example");
  expect(mistakePanel.className).toContain("open");
  expect(mistakePanel.getAttribute("aria-hidden")).toBe("false");
  expect(mistakePanel.textContent).toContain("Broken example");
  expect(mistakePanel.textContent).toContain("Fixed example");
  expect(mistakePanel.querySelectorAll(".copyBtn")).toHaveLength(2);
  fireEvent.click(screen.getByRole("tab", { name: "Review" }));
  const reveal = screen.getAllByRole("button", {
    name: /Reveal answer/,
  })[0];
  fireEvent.click(reveal);
  fireEvent.click(screen.getByRole("button", { name: "Good · 1 day" }));
  const reviews = JSON.parse(
    localStorage.getItem("flashcards:" + byId(25)!.id)!,
  );
  expect(reviews["0"].box).toBe(1);
  expect(reviews["0"].reviews).toBe(1);
  expect(screen.queryByRole("tab", { name: "Android" })).toBeNull();
  expect(screen.queryByText("On Android & Expo")).toBeNull();
  expect(
    screen.queryByLabelText("I tried this on Android with Expo Go"),
  ).toBeNull();
  expect(screen.getByText("Download .tsx")).toBeTruthy();
  expect(screen.getByText("Open Expo Snack")).toBeTruthy();
  expect(screen.getByText("Text version of this animation")).toBeTruthy();
  expect(document.querySelector(".lessonArt .scene")).toBeTruthy();
  expect(document.querySelector("svg.lessonAnimationSvg")).toBeTruthy();
  expect(document.querySelector(".lessonMotionFull")).toBeTruthy();
  expect(
    document.querySelector(".lessonMotionFull svg.lessonAnimationSvg"),
  ).toBeTruthy();
  const pause = screen.getByRole("button", { name: "Pause animation" });
  expect(pause).toBeTruthy();
  fireEvent.click(pause);
  const anim = document.querySelector(".lessonAnimation")!;
  fireEvent.keyDown(anim, { key: "ArrowRight" });
  expect(screen.getByText("Step 2 of 9")).toBeTruthy();
  const speed = screen.getByLabelText("Animation speed") as HTMLSelectElement;
  fireEvent.change(speed, { target: { value: "1.5" } });
  expect(speed.value).toBe("1.5");
  // Full-width animation, after the detailed explanation.
  expect(
    document.querySelector(".lessonMotionFull .lessonMotionWrap"),
  ).toBeNull();
  // The animated SVG comes after the detailed explanation, not in place of the cover.
  const detail = document.querySelector(".lessonDetail")!;
  const motion = document.querySelector(".lessonMotionWrap")!;
  expect(
    detail.compareDocumentPosition(motion) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    screen.getAllByText(/remainder operator to check even and odd/).length,
  ).toBeGreaterThan(0);
  expect(screen.getAllByText(/x % 2/).length).toBeGreaterThan(0);
});

test("lesson tools render without duplicate-key warnings", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#lesson/1");
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  render(<App />);
  expect(
    spy.mock.calls.some((call) => call.join(" ").includes("same key")),
  ).toBe(false);
  expect(spy).not.toHaveBeenCalled();
});

test("lesson page shows English by default and Translate buttons reveal translation underneath", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#lesson/1");
  render(<App />);
  // English is always visible by default.
  expect(screen.getByText("Lesson goal")).toBeTruthy();
  expect(screen.getByText("Step-by-step explanation")).toBeTruthy();
  expect(screen.getByText("Common mistakes")).toBeTruthy();
  expect(screen.getByText("Quick recap")).toBeTruthy();
  expect(
    screen.getAllByText(/Store values in named variables/).length,
  ).toBeGreaterThan(0);
  // Practice tab exposes the code practice translator when selected.
  fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
  expect(
    screen.getByRole("button", { name: "Translate code practice prompt" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("tab", { name: "Overview" }));
  // Translate buttons are shown in English; Arabic is hidden until clicked.
  expect(
    screen.getAllByRole("button", { name: /^Translate/ }).length,
  ).toBeGreaterThan(0);
  expect(
    screen.getByRole("button", { name: "Translate lesson goal" }),
  ).toBeTruthy();
  expect(screen.queryByText(/تخزين القيم في متغيرات/)).toBeNull();
  expect(screen.queryByText(/شرح الدرس/)).toBeNull();
  // Clicking reveals Arabic beneath the English without replacing it.
  fireEvent.click(
    screen.getByRole("button", { name: "Translate lesson goal" }),
  );
  expect(
    screen.getByRole("button", { name: "Translate lesson goal" }).textContent,
  ).toBe("Hide translation");
  expect(
    screen.getByText(/تخزين القيم في متغيرات بأسماء واختيار/),
  ).toBeTruthy();
  expect(screen.getByText("Lesson goal")).toBeTruthy();
  expect(
    screen.getAllByText(/Store values in named variables/).length,
  ).toBeGreaterThan(0);
  // Clicking again hides it.
  fireEvent.click(
    screen.getByRole("button", { name: "Translate lesson goal" }),
  );
  expect(screen.queryByText(/تخزين القيم في متغيرات/)).toBeNull();
});

test("roadmap shows the static knowledge map with a focused lesson link", () => {
  localStorage.setItem("native1:roadmapAll", "1");
  seedProgress();
  window.history.replaceState({}, "", "/#roadmap/16");
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: "React Native Roadmap" }),
  ).toBeTruthy();
  expect(screen.getByLabelText("Roadmap legend")).toBeTruthy();
  const flexbox = document.querySelector('[data-node-id="m06-l01"]');
  expect(flexbox?.classList.contains("is-focused")).toBe(true);
  expect(flexbox?.getAttribute("href")).toBe("#lesson/m06-l02");
  expect(flexbox?.textContent).toContain("Flexbox");
  expect(document.querySelectorAll('[data-node-kind="lesson"]')).toHaveLength(
    255,
  );
  expect(
    screen.getAllByRole("link", { name: /Flexbox/ }).length,
  ).toBeGreaterThan(0);
});

test("capstone checklist items are stored in progress", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#path/capstone");
  render(<App />);
  expect(
    screen.getByRole("heading", { name: "Capstone Project" }),
  ).toBeTruthy();
  const check = screen.getByLabelText(
    "Three screens exist",
  ) as HTMLInputElement;
  fireEvent.click(check);
  expect(check.checked).toBe(true);
  expect(savedProgress().capstone).toContain("check-01");
  // The capstone adds 24 checks, portfolio and gallery evidence.
  expect(document.querySelectorAll(".v7CheckRow input")).toHaveLength(24);
  expect(document.querySelectorAll(".v7PortfolioItem input").length).toBe(
    portfolioItems.length,
  );
});

test("final exam starts, submits and records an attempt", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#exam");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /Start exam/ }));
  expect(localStorage.getItem("lab-exam:active")).toBeTruthy();
  expect(screen.getByText(/Question 1 of 40/)).toBeTruthy();
  expect(screen.getByLabelText("Time remaining")).toBeTruthy();
  expect(
    screen.getAllByRole("button", { name: /^Question \d+$/ }),
  ).toHaveLength(40);
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
  fireEvent.click(screen.getByRole("button", { name: /Submit exam/ }));
  expect(confirm).toHaveBeenCalled();
  expect(screen.getByRole("heading", { name: "Not passed yet" })).toBeTruthy();
  expect(localStorage.getItem("lab-exam:active")).toBeNull();
  const saved = savedProgress();
  expect(saved.exam.attempts).toBe(1);
  expect(saved.exam.passed).toBe(false);
});

test("an active exam resumes after leaving the page", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#exam");
  const first = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /Start exam/ }));
  expect(localStorage.getItem("lab-exam:active")).toBeTruthy();
  first.unmount();
  render(<App />);
  expect(screen.getByText(/Question 1 of 40/)).toBeTruthy();
  expect(screen.getByLabelText("Time remaining")).toBeTruthy();
});

test("an expired saved exam is discarded on reopen", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#exam");
  const first = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /Start exam/ }));
  const saved = JSON.parse(localStorage.getItem("lab-exam:active")!);
  saved.startedAt = Date.now() - 46 * 60 * 1000;
  localStorage.setItem("lab-exam:active", JSON.stringify(saved));
  first.unmount();
  render(<App />);
  expect(screen.getByRole("button", { name: /Start exam/ })).toBeTruthy();
  expect(localStorage.getItem("lab-exam:active")).toBeNull();
});

test("certificate stays locked until every requirement is met, then issues", () => {
  seedProgress();
  window.history.replaceState({}, "", "/#certificate");
  const first = render(<App />);
  const locked = screen.getByRole("button", {
    name: /Issue certificate/,
  }) as HTMLButtonElement;
  expect(locked.disabled).toBe(true);
  expect(screen.getByText(/Required lessons/)).toBeTruthy();
  expect(screen.getByText(/Mastery gates/)).toBeTruthy();
  first.unmount();
  localStorage.clear();

  completeProgress();
  window.history.replaceState({}, "", "/#certificate");
  render(<App />);
  const button = screen.getByRole("button", {
    name: /Issue certificate/,
  }) as HTMLButtonElement;
  expect(button.disabled).toBe(false);
  fireEvent.click(button);
  expect(screen.getByText("Certificate of Completion")).toBeTruthy();
  expect(screen.getByText("Alex Hassan")).toBeTruthy();
  expect(screen.getByText(/Guided and interactive lessons/)).toBeTruthy();
  const print = vi.spyOn(window, "print").mockImplementation(() => {});
  fireEvent.click(screen.getByRole("button", { name: /Print \/ Save as PDF/ }));
  expect(print).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: /Download SVG/ })).toBeTruthy();
  const cert = savedProgress().certificate;
  expect(cert.name).toBe("Alex Hassan");
  expect(cert.id).toMatch(/^NL-\d{4}-[A-Z2-9]{6}$/);
  expect(cert.summary).toEqual({
    quizzes: 100,
    checkpoints: stepIds.length,
    repairs: repairs.length,
    labs: labIds.length,
    capstone: capstoneIds.length,
    practice: 240,
    v7: 1,
    lessons: 240,
    lessonsTotal: 240,
    moduleProjects: moduleProjects.length,
    projectsTotal: moduleProjects.length,
    masteryGates: masteryGates.length,
    gatesTotal: masteryGates.length,
    portfolio: portfolioItems.length,
    portfolioTotal: portfolioItems.length,
    labsTotal: labIds.length,
    capstoneTotal: capstoneIds.length,
  });
});
