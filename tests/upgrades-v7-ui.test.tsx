import { lessonRoute } from "../src/content/v7/catalog";
// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { App } from "../src/app/App";
import { Anatomy } from "../src/features/Anatomy";
import { Api } from "../src/simulations/Labs";
import { references } from "../src/content/reference";
import {
  byId,
  lessons,
  moduleProjects,
  modules,
  portfolioItems,
} from "../src/content/catalog";
import { lessonComplete } from "../src/content/v7/requirements";
import { examCoverage } from "../src/engines/exam";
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

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

test("Anatomy filters by module, links the roadmap and adds a props quick reference", () => {
  const view = render(<Anatomy id="textinput" />);
  const { container } = view;
  const textInput = references.find((item) => item.name === "TextInput")!;
  const lesson = byId(textInput.lesson)!;
  const moduleLessons = references.filter(
    (item) => byId(item.lesson)?.moduleId === lesson.moduleId,
  );

  expect(container.querySelector(".anatomyShowing")?.textContent).toContain(
    "Showing 18 of 18 components",
  );
  expect(container.querySelector(".anatomyModulePill")?.textContent).toContain(
    lesson.moduleTitle,
  );
  expect(
    container
      .querySelector('.anatomyV7Links a[href^="#path/"]')
      ?.getAttribute("href"),
  ).toBe("#path/" + lesson.moduleId);
  expect(
    container
      .querySelector('.anatomyV7Links a[href^="#roadmap/"]')
      ?.getAttribute("href"),
  ).toBe("#roadmap/" + lessonRoute(lesson.id));

  const moduleButton = Array.from(
    container.querySelectorAll(".anatomyModuleFilters button"),
  ).find((button) => button.textContent?.includes(lesson.moduleTitle))!;
  fireEvent.click(moduleButton);
  expect(container.querySelector(".anatomyShowing")?.textContent).toContain(
    `Showing ${moduleLessons.length} of 18 components · ${lesson.moduleTitle}`,
  );
  expect(container.querySelectorAll(".anatomyTab").length).toBe(
    moduleLessons.length,
  );

  const allButton = Array.from(
    container.querySelectorAll(".anatomyModuleFilters button"),
  ).find((button) => button.textContent?.includes("All modules"))!;
  fireEvent.click(allButton);
  fireEvent.change(screen.getByLabelText("Find component"), {
    target: { value: "no-such-component-xyz" },
  });
  expect(container.querySelector(".anatomyShowing")?.textContent).toContain(
    "Showing 0 of 18 components",
  );
  expect(container.querySelector(".anatomyNoMatches")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Find component"), {
    target: { value: "" },
  });

  fireEvent.click(screen.getByRole("button", { name: "FlatList" }));
  const flatList = references.find((item) => item.name === "FlatList")!;
  const rows = container.querySelectorAll(".anatomyPropTable tbody tr");
  expect(rows).toHaveLength(flatList.props.length);
  expect(container.querySelector(".anatomyPropTable")?.textContent).toContain(
    "Props at a glance",
  );
  const firstProp = flatList.props[0];
  const tableButton = screen.getByRole("button", {
    name: `Select ${firstProp.name} in inspector`,
  });
  fireEvent.click(tableButton);
  expect(tableButton.getAttribute("aria-pressed")).toBe("true");
  expect(
    rows[0].classList.contains("selected") ||
      container.querySelector(".anatomyPropTable tr.selected"),
  ).toBeTruthy();
  expect(
    screen.getByLabelText("Compare").querySelectorAll("option"),
  ).toHaveLength(6);
  view.unmount();
});

test("Projects hub supports search and filters; module projects store evidence checklists", () => {
  seed();
  window.history.replaceState({}, "", "/#projects");
  const first = render(<App />);
  const metrics = first.container.querySelector(".v7ProjectMetrics")!;
  expect(metrics.textContent).toContain("0/14");
  expect(metrics.textContent).toContain("0/" + portfolioItems.length);
  const count = () =>
    first.container.querySelector(".v7ProjectFilterRow .libraryCount")
      ?.textContent ?? "";
  expect(count()).toContain("Showing 14 of 14 module projects");

  fireEvent.change(screen.getByLabelText("Search projects"), {
    target: { value: "expense tracker" },
  });
  expect(count()).toContain("Showing 1 of 14 module projects");
  expect(
    screen.getByRole("link", { name: "JavaScript expense tracker" }),
  ).toBeTruthy();

  fireEvent.change(screen.getByLabelText("Project status"), {
    target: { value: "done" },
  });
  expect(first.container.querySelector(".libraryEmpty")).toBeTruthy();
  fireEvent.click(
    screen.getByRole("button", { name: "Clear project filters" }),
  );
  expect(count()).toContain("Showing 14 of 14 module projects");

  const project = moduleProjects[0];
  const cardCheck = screen.getByLabelText(
    "Mark module project complete: " + project.title,
  ) as HTMLInputElement;
  fireEvent.click(cardCheck);
  expect(saved().moduleProjects).toContain(project.id);
  expect(
    first.container.querySelector(".v7ProjectMetrics")?.textContent,
  ).toContain("1/14");
  fireEvent.change(screen.getByLabelText("Project status"), {
    target: { value: "done" },
  });
  expect(
    first.container.querySelectorAll(".stageGrid .stageCard"),
  ).toHaveLength(1);
  first.unmount();

  window.history.replaceState({}, "", "/#projects/m01");
  const second = render(<App />);
  const m01 = modules.find((mod) => mod.id === "m01")!;
  expect(second.container.querySelector(".v7BuildContext")).toBeTruthy();
  expect(
    second.container.querySelectorAll(
      ".v7ContextBlock:first-child .v7ContextItem",
    ),
  ).toHaveLength(m01.lessons.length);
  expect(second.container.querySelectorAll(".v7EvidenceItem")).toHaveLength(
    project.deliverables.length + project.acceptanceCriteria.length,
  );

  const firstEvidence = screen.getByLabelText(
    project.deliverables[0],
  ) as HTMLInputElement;
  fireEvent.click(firstEvidence);
  expect(firstEvidence.checked).toBe(true);
  expect(
    JSON.parse(localStorage.getItem("project-evidence:" + project.id) || "[]"),
  ).toContain("d0");
  expect(
    second.container.querySelector(".v7EvidenceCount")?.textContent,
  ).toContain(
    "1/" + (project.deliverables.length + project.acceptanceCriteria.length),
  );

  const backup = makeBackup(saved(), localStorage);
  expect(backup.drafts["project-evidence:" + project.id]).toContain("d0");
  const restored = readBackup(JSON.parse(JSON.stringify(backup)));
  expect(restored.drafts["project-evidence:" + project.id]).toContain("d0");
  const bad = JSON.parse(JSON.stringify(backup));
  bad.drafts["project-evidence:" + project.id] = "{}";
  expect(() => readBackup(bad)).toThrow();
  second.unmount();

  window.history.replaceState({}, "", "/#projects/m01");
  const third = render(<App />);
  expect(
    (screen.getByLabelText(project.deliverables[0]) as HTMLInputElement)
      .checked,
  ).toBe(true);
  third.unmount();

  window.history.replaceState({}, "", "/#projects/portfolio-independent");
  const fourth = render(<App />);
  expect(fourth.container.querySelector(".progress")).toBeTruthy();
  expect(fourth.container.textContent).toContain(`0/${portfolioItems.length}`);
  fourth.unmount();
});

test("API Lab simulates protected endpoints with metadata, history, replay and reset", async () => {
  const view = render(<Api />);
  const { container } = view;
  expect(screen.getByText("No request sent yet")).toBeTruthy();

  fireEvent.change(screen.getByLabelText("Endpoint"), {
    target: { value: "/api/profile" },
  });
  expect(container.querySelector(".apiHint")?.textContent).toContain(
    "Protected endpoint",
  );
  fireEvent.click(screen.getByRole("button", { name: /Send request/ }));
  await screen.findByRole(
    "heading",
    { name: "Response · 401" },
    { timeout: 3000 },
  );
  expect(container.querySelector(".apiStatusPill")?.textContent).toBe("Error");
  expect(container.querySelector(".apiMeta")?.textContent).toContain("req-001");
  expect(container.querySelector(".apiResponseHeaders")?.textContent).toContain(
    "x-request-id: req-001",
  );
  expect(container.querySelectorAll(".apiHistoryList li")).toHaveLength(1);

  fireEvent.change(screen.getByLabelText("Authorization"), {
    target: { value: "Bearer demo-token" },
  });
  expect(container.querySelector(".apiHint")?.textContent).toContain(
    "Demo bearer token attached",
  );
  fireEvent.click(screen.getByRole("button", { name: /Retry request/ }));
  await screen.findByRole(
    "heading",
    { name: "Response · 200" },
    { timeout: 3000 },
  );
  expect(container.querySelector(".apiStatusPill")?.textContent).toBe(
    "Success",
  );
  expect(container.textContent).toContain("Alex Hassan");
  const meta = container.querySelector(".apiMeta")?.textContent ?? "";
  expect(meta).toContain("req-002");
  expect(meta).toMatch(/\d+ ms/);
  expect(meta).toMatch(/\d+ B/);
  const historyButtons = container.querySelectorAll(
    ".apiHistoryList li button",
  );
  expect(historyButtons).toHaveLength(2);
  expect(historyButtons[0].getAttribute("aria-label")).toBe(
    "Replay GET /api/profile",
  );
  fireEvent.click(historyButtons[1]);
  expect((screen.getByLabelText("Endpoint") as HTMLSelectElement).value).toBe(
    "/api/profile",
  );

  fireEvent.click(screen.getByRole("button", { name: /Reset lab/ }));
  expect(screen.getByText("No request sent yet")).toBeTruthy();
  expect(container.querySelectorAll(".apiHistoryList li")).toHaveLength(0);
  view.unmount();
});

test("Challenges combine the daily quiz, guided practice challenge, next steps and awards", () => {
  seed();
  window.history.replaceState({}, "", "/#challenges");
  const view = render(<App />);
  const { container } = view;

  expect(
    screen.getByRole("heading", { name: /^Daily challenge/ }),
  ).toBeTruthy();
  expect(
    screen.getByRole("heading", { name: /^Guided practice/ }),
  ).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Learning review" })).toBeTruthy();
  expect(container.querySelectorAll(".challengeCard")).toHaveLength(4);
  expect(container.querySelector(".challengeNext")?.textContent).toContain(
    "Continue challenge",
  );

  const awards = container.querySelector(".challengeAwards")!;
  expect(awards.textContent).toContain("lesson complete");
  expect(awards.textContent).toContain("Five guided practice tasks");
  expect(awards.textContent).toContain("Device lab complete");
  expect(awards.textContent).toContain("Final exam passed");
  expect(awards.textContent).toContain("Locked");

  const guidedHeading =
    screen.getByRole("heading", { name: /^Guided practice/ }).textContent ?? "";
  const guidedName = guidedHeading.replace(/^Guided practice\s+\S+\s+/, "");
  const guided = lessons.find(
    (item) => item.guided && item.name === guidedName,
  )!;
  expect(guided).toBeTruthy();
  const criteria = Array.from(
    container.querySelectorAll(".challengeGuided .guidedCriterion input"),
  ) as HTMLInputElement[];
  expect(criteria.length).toBeGreaterThan(0);
  for (const input of criteria) fireEvent.click(input);
  const complete = screen.getByRole("button", {
    name: /Mark practice complete/,
  }) as HTMLButtonElement;
  expect(complete.disabled).toBe(false);
  fireEvent.click(complete);
  expect(saved().practice).toContain(guided.id);
  expect(
    container.querySelector(".challengeGuided .guidedPractice.solved"),
  ).toBeTruthy();

  const nextLesson = lessons.find(
    (item) => item.required && !lessonComplete(saved(), item),
  )!;
  expect(container.querySelector(".challengeNext h2")?.textContent).toBe(
    nextLesson.name,
  );
  expect(
    container.querySelector(".challengeNext a.primary")?.getAttribute("href"),
  ).toBe("#lesson/" + lessonRoute(nextLesson.id));
  view.unmount();
});

test("final exam shows the blueprint, persisted flags, breakdown and review links", async () => {
  seed();
  window.history.replaceState({}, "", "/#exam");
  const first = render(<App />);
  const coverage = examCoverage();

  expect(screen.getByText("Optional supplemental practice.")).toBeTruthy();
  expect(screen.getByText(/Exam blueprint/)).toBeTruthy();
  expect(
    first.container.querySelector(".examPoolCount")?.textContent,
  ).toContain(String(coverage.total));
  expect(coverage.reviews).toBeGreaterThanOrEqual(42 * 3);
  const blueprintCells = first.container.querySelectorAll(
    ".examBlueprintGrid [role='listitem']",
  );
  expect(blueprintCells).toHaveLength(4);
  expect(
    first.container.querySelector(".examBlueprintGrid")?.textContent,
  ).toContain(String(coverage.cases));
  expect(
    first.container.querySelector(".examBlueprintGrid")?.textContent,
  ).toContain(String(coverage.reviews));

  fireEvent.click(screen.getByRole("button", { name: /Start exam/ }));
  expect(screen.getByText(/Question 1 of 40/)).toBeTruthy();
  expect(
    first.container.querySelectorAll(".examQuestionMeta .tag").length,
  ).toBeGreaterThanOrEqual(1);
  fireEvent.click(screen.getByRole("button", { name: /Flag for review/ }));
  const afterFlag = JSON.parse(localStorage.getItem("lab-exam:active")!);
  expect(afterFlag.flagged).toHaveLength(1);
  expect(afterFlag.flagged[0]).toBe(afterFlag.paper[0].id);
  expect(
    first.container.querySelectorAll(".examGrid button.flagged"),
  ).toHaveLength(1);

  fireEvent.click(screen.getByRole("button", { name: /Next/ }));
  expect(screen.getByText(/Question 2 of 40/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /Flag for review/ }));
  expect(
    JSON.parse(localStorage.getItem("lab-exam:active")!).flagged,
  ).toHaveLength(2);
  first.unmount();

  const second = render(<App />);
  expect(screen.getByText(/Question 2 of 40/)).toBeTruthy();
  expect(
    second.container.querySelectorAll(".examGrid button.flagged"),
  ).toHaveLength(2);
  expect(
    screen.getByRole("button", { name: /Flagged for review/ }),
  ).toBeTruthy();
  fireEvent.click(second.container.querySelectorAll(".examOptions button")[0]);
  vi.spyOn(window, "confirm").mockReturnValue(true);
  fireEvent.click(screen.getByRole("button", { name: /Submit exam/ }));

  expect(screen.getByRole("heading", { name: "Not passed yet" })).toBeTruthy();
  expect(second.container.querySelector(".examBreakdown")).toBeTruthy();
  expect(second.container.querySelectorAll(".examPhaseCard")).toHaveLength(3);
  expect(
    second.container.querySelectorAll(".examModuleRow").length,
  ).toBeGreaterThanOrEqual(10);
  expect(second.container.querySelector(".examWeakModules")).toBeTruthy();
  expect(second.container.querySelectorAll(".examReviewItem")).toHaveLength(40);
  expect(
    second.container.querySelectorAll(".examReviewItem[data-flagged='true']"),
  ).toHaveLength(2);
  expect(
    second.container.querySelectorAll(".examReviewMeta a[href^='#lesson/']"),
  ).toHaveLength(40);
  expect(
    second.container.querySelectorAll(".examReviewMeta a[href^='#path/']"),
  ).toHaveLength(40);
  expect(saved().exam.attempts).toBe(1);
  expect(localStorage.getItem("lab-exam:active")).toBeNull();
  second.unmount();
});
