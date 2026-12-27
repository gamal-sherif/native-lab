import { lessonRoute } from "../src/content/v7/catalog";
// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { App } from "../src/app/App";
import { Anatomy } from "../src/features/Anatomy";
import { CertificateSheet, certificateSvg } from "../src/features/Course";
import {
  byId,
  lessons,
  modules,
  deviceLabs,
  moduleProjects,
  masteryGates,
  capstoneIds,
} from "../src/content/catalog";
import { courseSummary, nextLesson } from "../src/content/v7/requirements";
import { key, migrate, validate } from "../src/storage/progress";
import type { CertificateRecord } from "../src/storage/progress";

function seed(overrides: Record<string, unknown> = {}) {
  const progress = validate({
    ...migrate(() => null),
    name: "Alex Hassan",
    ...overrides,
  } as any);
  localStorage.setItem(key, JSON.stringify(progress));
  return progress;
}

const certificate: CertificateRecord = {
  id: "NL-2026-ABC234",
  name: "سارة نور",
  issuedAt: "2026-12-24T10:00:00.000Z",
  examScore: 88,
  summary: {
    quizzes: 100,
    checkpoints: 25,
    repairs: 12,
    labs: 10,
    capstone: 8,
    practice: 100,
  },
};

const idOf = (legacyId: number) => byId(legacyId)!.id;

function summaryOf(p: Parameters<typeof courseSummary>[0]) {
  return courseSummary(p, modules, {
    labs: deviceLabs,
    projects: moduleProjects,
    gates: masteryGates,
    checkIds: capstoneIds,
  });
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

test("unified Library merges Visual Lab into filterable cards, list, filters and bookmarks", () => {
  seed({ done: [idOf(1), idOf(2)], saved: [idOf(3)] });
  window.history.replaceState({}, "", "/#library");
  const view = render(<App />);

  expect(screen.queryByText("Visual Lab")).toBeNull();
  expect(document.querySelectorAll(".libraryGrid .libraryCard")).toHaveLength(
    255,
  );
  expect(document.querySelectorAll(".libraryCard.complete")).toHaveLength(2);
  expect(document.querySelector(".libraryCount")?.textContent).toContain(
    "Showing 255 of 255 lessons",
  );

  fireEvent.click(screen.getByRole("button", { name: "List" }));
  expect(document.querySelectorAll(".libraryList .lessonRow")).toHaveLength(
    255,
  );

  fireEvent.click(screen.getByRole("button", { name: "Learn" }));
  const learnCount = lessons.filter(
    (lesson) => lesson.phaseId === "learn",
  ).length;
  expect(document.querySelectorAll(".libraryList .lessonRow")).toHaveLength(
    learnCount,
  );

  fireEvent.change(screen.getByLabelText("Lesson status"), {
    target: { value: "completed" },
  });
  expect(document.querySelectorAll(".libraryList .lessonRow")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: "Build" }));
  expect(screen.getByText("No lessons match these filters.")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(document.querySelectorAll(".libraryList .lessonRow")).toHaveLength(
    255,
  );

  fireEvent.change(screen.getByLabelText("Lesson status"), {
    target: { value: "bookmarked" },
  });
  const rows = document.querySelectorAll(".libraryList .lessonRow");
  expect(rows).toHaveLength(1);
  expect(rows[0].textContent).toContain(byId(3)!.name);
  fireEvent.click(screen.getByRole("button", { name: "Remove bookmark" }));
  expect(screen.getByText("No lessons match these filters.")).toBeTruthy();
  expect(JSON.parse(localStorage.getItem(key)!).saved).toEqual([]);

  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  fireEvent.change(screen.getByLabelText("Sort lessons"), {
    target: { value: "name" },
  });
  const sortedFirst = document.querySelector(
    ".libraryList .lessonRow strong",
  )?.textContent;
  expect(sortedFirst).toBe(
    [...lessons].sort((a, b) => a.name.localeCompare(b.name))[0].name,
  );

  // Guided outline / module filters.
  fireEvent.change(screen.getByLabelText("Filter by lesson type"), {
    target: { value: "guided" },
  });
  expect(document.querySelectorAll(".libraryList .lessonRow")).toHaveLength(
    lessons.filter((lesson) => lesson.guided).length,
  );
  view.unmount();

  localStorage.clear();
  seed({ done: [idOf(1)] });
  window.history.replaceState({}, "", "/#visual");
  const alias = render(<App />);
  expect(alias.container.querySelector(".libraryGrid")).toBeTruthy();
  expect(screen.queryByText("Visual Lab")).toBeNull();
}, 90000);

test("Profile dashboard shows the saved name and edits it only after Edit name", () => {
  seed({
    done: [idOf(1), idOf(2), idOf(3)],
    passed: [idOf(1)],
    saved: [idOf(4), idOf(5)],
  });
  window.history.replaceState({}, "", "/#overview");
  const view = render(<App />);

  fireEvent.click(screen.getByLabelText("Learning profile"));
  expect(document.querySelector(".profilePanel")).toBeTruthy();
  expect(screen.getByText(/Learner profile/)).toBeTruthy();
  const stats = document.querySelector(".profileStats")?.textContent ?? "";
  expect(stats).toContain("3/255Lessons complete");
  expect(stats).toContain("1/255Quizzes passed");
  expect(stats).toContain("0/255Practice complete");
  expect(stats).toContain("2Bookmarks");
  expect(document.querySelector(".profileRing")?.textContent).toContain("%");
  expect(stats).toContain("0/14Module projects");
  expect(stats).toContain("0/15Mastery gates");

  // Saved view first: the name is readable and the input only appears after Edit.
  expect(document.querySelector(".namePreview")?.textContent).toBe(
    "Alex Hassan",
  );
  expect(screen.queryByLabelText("Name for certificate")).toBeNull();
  fireEvent.click(screen.getByText("Edit name"));
  const input = screen.getByLabelText(
    "Name for certificate",
  ) as HTMLInputElement;
  expect(input.value).toBe("Alex Hassan");
  fireEvent.change(input, { target: { value: "  Sara   Noor  " } });
  expect(document.querySelector(".namePreview")?.textContent).toBe("Sara Noor");
  const save = screen.getByText("Save name") as HTMLButtonElement;
  expect(save.disabled).toBe(false);
  fireEvent.click(save);

  expect(JSON.parse(localStorage.getItem(key)!).name).toBe("Sara Noor");
  expect(screen.queryByLabelText("Name for certificate")).toBeNull();
  expect(document.querySelector(".namePreview")?.textContent).toBe("Sara Noor");
  expect(screen.getByText("Saved on this device.")).toBeTruthy();

  fireEvent.click(screen.getByText("Edit name"));
  const editInput = screen.getByLabelText(
    "Name for certificate",
  ) as HTMLInputElement;
  expect(editInput.value).toBe("Sara Noor");
  fireEvent.change(editInput, { target: { value: "   " } });
  expect((screen.getByText("Save name") as HTMLButtonElement).disabled).toBe(
    true,
  );
  fireEvent.change(editInput, { target: { value: "Temp Name" } });
  expect(screen.getByText("Cancel")).toBeTruthy();
  fireEvent.click(screen.getByText("Cancel"));
  expect(screen.queryByLabelText("Name for certificate")).toBeNull();
  expect(document.querySelector(".namePreview")?.textContent).toBe("Sara Noor");
  view.unmount();

  localStorage.clear();
  seed({ name: "Sara Noor", done: [idOf(1)], certificate });
  window.history.replaceState({}, "", "/#overview");
  render(<App />);
  fireEvent.click(screen.getByLabelText("Learning profile"));
  expect(screen.queryByLabelText("Name for certificate")).toBeNull();
  expect(screen.queryByText("Edit name")).toBeNull();
  expect(document.querySelector(".namePreview")?.textContent).toBe("Sara Noor");
  expect(screen.getByText("Locked after issue")).toBeTruthy();
  expect(screen.getAllByText("Certificate issued").length).toBeGreaterThan(0);
});

test("certificate SVG embeds Inter and Arabic fonts with RTL name support", () => {
  const arabic = certificateSvg(certificate);
  expect(arabic).toContain('direction="rtl"');
  expect(arabic).toContain("سارة نور");
  expect(arabic).toContain('@font-face{font-family:"Inter Variable"');
  expect(arabic).toContain('@font-face{font-family:"IBM Plex Sans Arabic"');
  expect(arabic).toContain(
    "font-family=\"'Inter Variable', 'IBM Plex Sans Arabic', Arial, sans-serif\"",
  );
  expect(arabic).toContain('format("woff2")');
  expect(arabic).not.toContain("Georgia");
  expect(arabic).not.toContain('src:url("")');

  const latin = certificateSvg({ ...certificate, name: "Alex Hassan" });
  expect(latin).toContain('direction="ltr"');
  expect(latin).toContain("Alex Hassan");

  const sheet = renderToStaticMarkup(<CertificateSheet cert={certificate} />);
  expect(sheet).toContain('class="certName" dir="auto"');
  expect(sheet).not.toContain("Georgia");

  const css = readFileSync("src/app/course.css", "utf8");
  const certRule = css.slice(
    css.indexOf(".certName {"),
    css.indexOf(".certFrame h2 {"),
  );
  expect(certRule).toContain(
    'font-family: "Inter Variable", "IBM Plex Sans Arabic", sans-serif;',
  );
  expect(certRule).not.toContain("Georgia");
});

test("Overview dashboard is a today view connected to Study path and Roadmap", () => {
  const seededProgress = seed({
    done: [idOf(1), idOf(2), idOf(3), idOf(4), idOf(5)],
    passed: [idOf(1), idOf(2)],
    practice: [idOf(1), idOf(2), idOf(3)],
    saved: [idOf(7), idOf(8), idOf(9)],
    notes: { [idOf(7)]: "Review the flex direction on this lesson." },
  });
  window.history.replaceState({}, "", "/#overview");
  const { container } = render(<App />);

  expect(container.querySelector(".overviewWelcome")).toBeTruthy();
  expect(
    screen.getByRole("heading", { name: /Welcome back, Alex/ }),
  ).toBeTruthy();
  const summary = summaryOf(seededProgress);
  expect(
    container.querySelector(".overviewRing")?.getAttribute("aria-label"),
  ).toBe(summary.percent + "% of the course complete");

  // Compact progress statistics use the real course summary totals.
  const stats = Array.from(container.querySelectorAll(".overviewStat"));
  expect(stats).toHaveLength(4);
  const compact = (el: Element) => (el.textContent ?? "").replace(/\s+/g, "");
  expect(compact(stats[0])).toContain(
    `${summary.lessonsDone}/${summary.lessonsTotal}`,
  );
  expect(compact(stats[0])).toContain("/255");
  expect(compact(stats[1])).toContain(
    `${summary.modulesDone}/${summary.modulesTotal}`,
  );
  expect(compact(stats[1])).toContain("/15");
  expect(compact(stats[2])).toContain(
    `${summary.labsDone}/${summary.labsTotal}`,
  );
  expect(compact(stats[2])).toContain("/21");
  expect(compact(stats[3])).toContain(
    `${summary.projectsDone}/${summary.projectsTotal}`,
  );
  expect(compact(stats[3])).toContain("/14");

  const expectedNext = nextLesson(seededProgress, modules)!;
  const continuation = container.querySelector(".overviewContinue")!;
  expect(continuation.textContent).toContain(expectedNext.name);
  expect(continuation.querySelector("a.primary")?.getAttribute("href")).toBe(
    "#lesson/" + lessonRoute(expectedNext.id),
  );
  expect(
    continuation.querySelector("canvas.summit[aria-hidden=true]"),
  ).toBeTruthy();
  expect(continuation.textContent).toContain(expectedNext.moduleTitle);
  expect(continuation.textContent).toContain(`${expectedNext.time} min`);
  expect(
    container.querySelector(".overviewWelcomeCta")?.getAttribute("href"),
  ).toBe("#lesson/" + lessonRoute(expectedNext.id));

  const heroLinks = Array.from(
    container.querySelectorAll(".overviewHeroMeta a"),
  ).map((link) => link.getAttribute("href"));
  expect(heroLinks).toEqual(["#path/m01", "#roadmap/m01"]);

  const place = container.querySelector(".overviewCourseLinks")!;
  expect(place.textContent).toContain("Current module");
  expect(place.textContent).toContain("Start Here");
  const placeHrefs = Array.from(place.querySelectorAll("a")).map((link) =>
    link.getAttribute("href"),
  );
  expect(placeHrefs).toEqual(
    expect.arrayContaining(["#path/m01", "#roadmap/m01", "#projects/m01"]),
  );
  expect(place.textContent).toContain("Mastery gate");

  // Today's Learning is derived from saved progress and review data.
  expect(
    screen.getByRole("heading", { name: /Today's Learning/ }),
  ).toBeTruthy();
  const today = container.querySelector(".overviewToday")!;
  const todayItems = Array.from(container.querySelectorAll(".todayItem"));
  expect(todayItems).toHaveLength(4);
  expect(today.textContent).toMatch(/(Continue|Start) current lesson/);
  expect(today.textContent).toContain("Review due concepts");
  expect(today.textContent).toContain("Complete unfinished practice");
  expect(todayItems[0].getAttribute("href")).toBe(
    "#lesson/" + lessonRoute(expectedNext.id),
  );

  const quick = container.querySelector(".overviewQuick")!;
  expect(quick.textContent).toContain("Quick access");
  expect(quick.textContent).toContain("Saved lessons");
  expect(quick.textContent).toContain("Bookmarks & notes");
  expect(quick.textContent).toContain("Review");
  expect(quick.textContent).toContain("Certificate");
  const quickHrefs = Array.from(quick.querySelectorAll("a")).map((link) =>
    link.getAttribute("href"),
  );
  expect(quickHrefs).toEqual([
    "#saved",
    "#saved",
    "#challenges",
    "#certificate",
  ]);
  expect(quick.textContent).toContain("3 bookmarks");
  expect(quick.textContent).toContain("1 notes");
  expect(container.querySelector(".overviewDashboard")).toBeTruthy();
  expect(container.querySelectorAll(".overviewNextRow")).toHaveLength(0);
});

test("Anatomy multi-prop inspector updates the preview, JSX and callback event log", () => {
  const first = render(<Anatomy id="textinput" />);
  expect(first.container.querySelector(".propList")).toBeNull();
  expect(first.container.querySelectorAll(".propInspector")).toHaveLength(1);
  expect(first.container.querySelector(".anatomyInspector")).toBeTruthy();
  expect(
    first.container.querySelectorAll(".propInspectorRow").length,
  ).toBeGreaterThan(3);
  const anatomyRight = first.container.querySelector(".anatomyRight")!;
  expect(anatomyRight.firstElementChild?.className).toContain(
    "anatomyPreviewBlock",
  );
  expect(anatomyRight.children[1]?.className).toContain("anatomyCodeBlock");
  expect(
    anatomyRight.querySelector(".anatomyPreviewBlock .iphonePreview"),
  ).toBeTruthy();
  expect(anatomyRight.querySelector(".anatomyCodeBlock .code")).toBeTruthy();
  const screenCode = () =>
    first.container.querySelector(".anatomyCodeBlock .code")?.textContent ?? "";
  expect(screenCode()).toContain("export default function SignInScreen()");
  expect(screenCode()).toContain("TextInput");
  expect(screenCode()).toContain("onChangeText={setText}");
  expect(screenCode()).not.toContain("// placeholder");
  expect(screenCode()).not.toContain("See the related lesson");

  // Clicking anywhere on a property card selects it for the detail card,
  // preview state and screen snippet.
  const maxRow = screen
    .getByLabelText("Inspector maxLength")
    .closest(".propInspectorRow") as HTMLElement;
  fireEvent.click(maxRow);
  expect(maxRow.getAttribute("data-selected")).toBe("true");
  expect(
    first.container.querySelector(".anatomyPreviewState")?.textContent,
  ).toContain("maxLength: 4");

  fireEvent.change(screen.getByLabelText("Inspector placeholder"), {
    target: { value: "Your name" },
  });
  const sample = screen.getByLabelText("Sample input") as HTMLInputElement;
  expect(sample.placeholder).toBe("Your name");
  expect(first.container.querySelector(".code")?.textContent).toContain(
    'placeholder="Your name"',
  );

  fireEvent.change(screen.getByLabelText("Inspector accessibilityLabel"), {
    target: { value: "Search field" },
  });
  expect(first.container.querySelector(".code")?.textContent).toContain(
    'accessibilityLabel="Search field"',
  );

  fireEvent.change(screen.getByLabelText("Inspector maxLength"), {
    target: { value: "12" },
  });
  expect(sample.maxLength).toBe(12);
  fireEvent.change(sample, { target: { value: "hello" } });
  expect(screen.getByText("5 / 12")).toBeTruthy();
  const log = first.container.querySelector(".anatomyEventLog")!;
  expect(log.textContent).toContain("onChangeText");
  expect(log.textContent).toContain("hello");

  fireEvent.click(screen.getByRole("button", { name: "Reset props" }));
  expect(
    (screen.getByLabelText("Sample input") as HTMLInputElement).placeholder,
  ).toBe("Email address");
  expect(log.textContent).not.toContain("onChangeText");
  first.unmount();

  const second = render(<Anatomy id="switch" />);
  const sw = screen.getByRole("switch", { name: "Sample switch" });
  fireEvent.click(sw);
  expect(sw.getAttribute("aria-checked")).toBe("true");
  expect(
    second.container.querySelector(".anatomyEventLog")?.textContent,
  ).toContain("onValueChange");
  fireEvent.click(screen.getByRole("button", { name: "Reset preview" }));
  expect(
    screen
      .getByRole("switch", { name: "Sample switch" })
      .getAttribute("aria-checked"),
  ).toBe("false");
  expect(
    second.container.querySelector(".anatomyEventLog")?.textContent,
  ).not.toContain("onValueChange");
  second.unmount();

  const third = render(<Anatomy id="button" />);
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  const buttonLog = third.container.querySelector(".anatomyEventLog");
  expect(buttonLog?.textContent).toContain("onPress");
  expect(buttonLog?.textContent).toContain("Continue pressed");
});

test("Study path is a phased syllabus distinct from Overview and Roadmap", () => {
  seed({
    done: [idOf(1), idOf(2), idOf(3)],
    passed: [idOf(1), idOf(2)],
    practice: [idOf(1)],
  });
  window.history.replaceState({}, "", "/#path");
  const { container } = render(<App />);

  expect(container.querySelector(".pathHero h1")?.textContent).toContain(
    "From first line of code",
  );
  expect(container.querySelector(".pathPlanCard")?.textContent).toContain(
    "Course blueprint",
  );
  expect(container.querySelector(".pathPlanCard")?.textContent).toContain(
    "Learn → Build → Ship",
  );
  expect(container.querySelectorAll(".pathPhase")).toHaveLength(3);
  expect(container.querySelectorAll(".stageCard")).toHaveLength(15);
  expect(container.querySelectorAll(".stageLessonDetails")).toHaveLength(14);
  expect(container.querySelectorAll(".stageIncludesList")).toHaveLength(1);
  expect(container.querySelectorAll(".stagePreviewLine")).toHaveLength(0);
  expect(container.querySelectorAll(".pathLoopStep")).toHaveLength(4);
  expect(container.querySelector(".stageCard.current")?.textContent).toContain(
    "Start Here",
  );
  expect(container.querySelector(".stageOutcomeList li")).toBeTruthy();
  // The syllabus lists every lesson in order per module.
  const firstDetails = container.querySelector(".stageLessonDetails")!;
  expect(firstDetails.querySelector("summary")?.textContent).toContain(
    "Lesson sequence",
  );
  expect(firstDetails.querySelectorAll(".stageLessonSequence li").length).toBe(
    11,
  );
  expect(
    firstDetails.querySelector(".stageLessonSequence a")?.getAttribute("href"),
  ).toMatch(/^#lesson\//);
  // Each module connects to its Roadmap node and phase links to the journey.
  expect(
    container.querySelector(".stageRoadmapLink")?.getAttribute("href"),
  ).toBe("#roadmap/m01");
  expect(
    container.querySelectorAll(".pathPhaseRoadmap")[0]?.getAttribute("href"),
  ).toBe("#roadmap/m01");
  expect(
    container.querySelectorAll(".pathPhaseRoadmap")[1]?.getAttribute("href"),
  ).toBe("#roadmap/m05");
  // Progress bars live on Overview and Roadmap, not in the syllabus cards.
  expect(container.querySelector(".stageCard .progress")).toBeNull();
  expect(container.querySelector(".pathPlanCard .progress")).toBeNull();
  expect(screen.getByRole("heading", { name: "Learn" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Build" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Ship" })).toBeTruthy();
  expect(container.querySelector(".overviewRing")).toBeNull();
  expect(container.querySelector(".rm-map")).toBeNull();
  expect(container.querySelector(".stageDetail")).toBeNull();
});

test("lesson content is split into focused keyboard-friendly tabs", () => {
  seed();
  window.history.replaceState({}, "", "/#lesson/" + lessonRoute(idOf(25)));
  const { container } = render(<App />);

  const tablist = screen.getByRole("tablist", { name: "Lesson content" });
  const tabLabels = Array.from(tablist.querySelectorAll('[role="tab"]')).map(
    (tab) => tab.textContent?.trim(),
  );
  expect(tabLabels).toEqual([
    "Overview",
    "Concept",
    "Walkthrough",
    "Pitfalls",
    "Practice",
    "Review",
  ]);
  expect(tabLabels).not.toContain("Android");
  expect(container.querySelector("#lesson-content-panel-android")).toBeNull();
  expect(screen.queryByText("On Android & Expo")).toBeNull();

  expect(
    screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected"),
  ).toBe("true");
  const overviewPanel = container.querySelector(
    "#lesson-content-panel-overview",
  )!;
  expect(overviewPanel.hasAttribute("hidden")).toBe(false);
  expect(overviewPanel.querySelector(".detailGoal")).toBeTruthy();
  expect(overviewPanel.textContent).toContain("Quick recap");
  expect(overviewPanel.querySelector(".lessonOverview")).toBeNull();
  expect(overviewPanel.textContent).not.toContain("Predict first");
  expect(
    container
      .querySelector("#lesson-content-panel-practice")!
      .hasAttribute("hidden"),
  ).toBe(true);

  const conceptPanel = container.querySelector(
    "#lesson-content-panel-concept",
  )!;
  expect(conceptPanel.hasAttribute("hidden")).toBe(true);
  expect(conceptPanel.querySelector(".lessonOverview")).toBeTruthy();
  expect(conceptPanel.textContent).toContain("Predict first");
  expect(conceptPanel.textContent).toContain("The idea");
  expect(conceptPanel.textContent).toContain("Download .tsx");

  fireEvent.click(screen.getByRole("tab", { name: "Concept" }));
  expect(
    screen.getByRole("tab", { name: "Concept" }).getAttribute("aria-selected"),
  ).toBe("true");
  expect(conceptPanel.hasAttribute("hidden")).toBe(false);
  expect(overviewPanel.hasAttribute("hidden")).toBe(true);

  fireEvent.click(screen.getByRole("tab", { name: "Walkthrough" }));
  expect(
    screen
      .getByRole("tab", { name: "Walkthrough" })
      .getAttribute("aria-selected"),
  ).toBe("true");
  expect(
    container
      .querySelector("#lesson-content-panel-walkthrough")!
      .hasAttribute("hidden"),
  ).toBe(false);
  expect(
    container.querySelector("#lesson-content-panel-walkthrough")?.textContent,
  ).toContain("Step-by-step explanation");
  expect(
    screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected"),
  ).toBe("false");

  fireEvent.keyDown(tablist, { key: "ArrowRight" });
  expect(
    screen.getByRole("tab", { name: "Pitfalls" }).getAttribute("aria-selected"),
  ).toBe("true");
  expect(
    container.querySelector("#lesson-content-panel-pitfalls")?.textContent,
  ).toContain("Common mistakes");

  fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
  expect(screen.getByRole("combobox", { name: "Practice code" })).toBeTruthy();
  fireEvent.click(screen.getByRole("tab", { name: "Review" }));
  const reviewPanel = container.querySelector("#lesson-content-panel-review")!;
  expect(reviewPanel.textContent).toContain("Flashcards");
  expect(reviewPanel.textContent).not.toContain("Quick recap");
});
