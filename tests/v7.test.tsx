import { lessonRoute } from "../src/content/v7/catalog";
// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { App } from "../src/app/App";
import { find } from "../src/engines/search";
import {
  certificateCriteria,
  certificateReady,
} from "../src/engines/certificate";
import {
  byId,
  capstoneChecks,
  capstoneIds,
  deviceLabs,
  gateIds,
  labIds,
  legacyIdMap,
  legacyLessonsList,
  lessonIds,
  lessons,
  masteryGates,
  moduleProjects,
  modules,
  optionalLessons,
  phases,
  portfolio,
  portfolioItems,
  projectIds,
  requiredLessons,
  stageById,
  v7ToLegacyMap,
} from "../src/content/catalog";
import {
  courseSummary,
  gateComplete,
  lessonComplete,
  lessonPracticeComplete,
  moduleProgress,
  nextModuleStep,
  portfolioItemComplete,
  projectComplete,
  quizPassed,
} from "../src/content/v7/requirements";
import { curriculumSource } from "../src/content/v7/source";
import {
  key,
  migrate,
  readBackup,
  makeBackup,
  validate,
  type Progress,
} from "../src/storage/progress";

function makeProgress(overrides: Record<string, unknown> = {}): Progress {
  return validate({
    ...migrate(() => null),
    name: "Alex Hassan",
    ...overrides,
  } as never);
}

function seed(overrides: Record<string, unknown> = {}) {
  const record = makeProgress(overrides);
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

describe("curriculum data", () => {
  test("source JSON and generated catalog preserve structure, order and counts", () => {
    const raw = JSON.parse(
      readFileSync("src/content/v7/curriculum.v7.json", "utf8"),
    );
    expect(raw).toEqual(curriculumSource);
    expect(curriculumSource.schemaVersion).toBe("7.0.0");
    expect(phases.map((phase) => phase.id)).toEqual(["learn", "build", "ship"]);
    expect(modules).toHaveLength(15);
    expect(lessons).toHaveLength(255);
    expect(modules.map((mod) => mod.id)).toEqual([
      "m01",
      "m02",
      "m03",
      "m04",
      "m05",
      "m06",
      "m07",
      "m08",
      "m13",
      "m09",
      "m14",
      "m15",
      "m10",
      "m11",
      "m12",
    ]);
    // Phase moduleIds follow the exact roadmap order.
    expect(phases.flatMap((phase) => phase.moduleIds)).toEqual(
      modules.map((mod) => mod.id),
    );
    for (const phase of phases) {
      expect(phase.modules.map((mod) => mod.id)).toEqual(phase.moduleIds);
    }
    // Lessons are flattened in module order then lesson roadmap.order.
    const sourceModules = [...curriculumSource.modules].sort(
      (a, b) => a.order - b.order,
    );
    const expectedLessonOrder = sourceModules.flatMap((mod) =>
      [...mod.lessons]
        .sort((a, b) => (a.roadmap?.order ?? 0) - (b.roadmap?.order ?? 0))
        .map((lesson) => lesson.id),
    );
    expect(lessons.map((lesson) => lesson.id)).toEqual(expectedLessonOrder);
    expect(new Set(lessonIds).size).toBe(255);
    for (const mod of modules) {
      expect(mod.lessons.map((lesson) => lesson.id)).toEqual(
        sourceModules
          .find((item) => item.id === mod.id)!
          .lessons.sort(
            (a, b) => (a.roadmap?.order ?? 0) - (b.roadmap?.order ?? 0),
          )
          .map((lesson) => lesson.id),
      );
    }

    expect(legacyLessonsList).toHaveLength(100);
    expect(lessons.filter((lesson) => lesson.guided)).toHaveLength(155);
    expect(legacyIdMap.size).toBe(100);
    expect(v7ToLegacyMap.size).toBe(100);
    for (const lesson of legacyLessonsList) {
      expect(lesson.legacyId).toBeGreaterThanOrEqual(1);
      expect(lesson.legacyId).toBeLessThanOrEqual(100);
      expect(lesson.guided).toBe(false);
      expect(byId(lesson.legacyId!)!.id).toBe(lesson.id);
      expect(lesson.intro.length).toBeGreaterThan(15);
    }
    for (const lesson of lessons.filter((item) => item.guided)) {
      expect(lesson.legacyId).toBeUndefined();
      expect(lesson.intro.length).toBeGreaterThan(15);
      expect(lesson.explain.length).toBeGreaterThan(30);
      expect(lesson.practice.task.length).toBeGreaterThan(3);
    }

    expect(deviceLabs).toHaveLength(21);
    expect(moduleProjects).toHaveLength(14);
    expect(masteryGates).toHaveLength(15);
    expect(capstoneChecks).toHaveLength(24);
    expect(capstoneIds).toHaveLength(24);
    expect(portfolioItems).toHaveLength(10);
    expect(
      portfolioItems.filter((item) => item.group === "deliverable"),
    ).toHaveLength(4);
    expect(
      portfolioItems.filter((item) => item.group === "criterion"),
    ).toHaveLength(6);
    expect(requiredLessons).toHaveLength(240);
    expect(optionalLessons).toHaveLength(15);
    expect(optionalLessons.every((lesson) => lesson.tier === "advanced")).toBe(
      true,
    );
    expect(requiredLessons.every((lesson) => lesson.required)).toBe(true);

    expect(curriculumSource.roadmap.nodes).toHaveLength(326);
    expect(curriculumSource.roadmap.edges).toHaveLength(338);
    for (const mod of modules) {
      expect(mod.deviceLabs.map((lab) => lab.id)).toEqual(
        (
          curriculumSource.modules.find((item) => item.id === mod.id)!
            .deviceLabs ?? []
        ).map((lab) => lab.id),
      );
      if (mod.moduleProject) expect(projectIds).toContain(mod.moduleProject.id);
      if (mod.gate) expect(gateIds).toContain(mod.gate.id);
    }
    // Every prerequisite resolves to a known curriculum node.
    const known = new Set<string>([
      ...phases.map((phase) => phase.id),
      ...modules.map((mod) => mod.id),
      ...lessons.map((lesson) => lesson.id),
      ...deviceLabs.map((lab) => lab.id),
      ...moduleProjects.map((project) => project.id),
      ...masteryGates.map((gate) => gate.id),
      ...capstoneIds,
      "capstone",
      portfolio.id,
      "certificate",
    ]);
    for (const mod of modules) {
      for (const id of mod.prerequisites)
        expect(known.has(id), mod.id + " -> " + id).toBe(true);
      for (const lesson of mod.lessons)
        for (const id of lesson.prerequisites)
          expect(known.has(id), lesson.id + " -> " + id).toBe(true);
      for (const lab of mod.deviceLabs)
        for (const id of lab.prerequisites)
          expect(known.has(id), lab.id + " -> " + id).toBe(true);
      if (mod.moduleProject)
        for (const id of mod.moduleProject.prerequisites)
          expect(known.has(id), mod.id + " project -> " + id).toBe(true);
    }
    for (const gate of masteryGates)
      for (const id of gate.prerequisites)
        expect(known.has(id), gate.id + " -> " + id).toBe(true);
  });
});

describe("requirements and progress", () => {
  test("module progress counts lessons, labs, project, gate and capstone work", () => {
    const m01 = modules.find((mod) => mod.id === "m01")!;
    const empty = makeProgress();
    const emptyInfo = moduleProgress(empty, m01);
    expect(emptyInfo.requiredLessonTotal).toBe(11);
    expect(emptyInfo.total).toBe(14);
    expect(emptyInfo.done).toBe(0);
    expect(emptyInfo.percent).toBe(0);
    expect(emptyInfo.complete).toBe(false);
    expect(nextModuleStep(empty, m01)?.kind).toBe("lesson");

    const m01Lessons = m01.lessons.map((lesson) => lesson.id);
    const lab = m01.deviceLabs[0].id;
    const project = m01.moduleProject!.id;
    const gate = m01.gate!.id;
    const afterLessons = makeProgress({
      done: m01Lessons,
      practice: m01Lessons,
    });
    expect(moduleProgress(afterLessons, m01).done).toBe(11);
    expect(nextModuleStep(afterLessons, m01)).toMatchObject({
      kind: "lab",
      id: lab,
    });
    const afterLab = makeProgress({
      done: m01Lessons,
      practice: m01Lessons,
      labs: [lab],
    });
    expect(nextModuleStep(afterLab, m01)).toMatchObject({
      kind: "project",
      id: project,
    });
    const afterProject = makeProgress({
      done: m01Lessons,
      practice: m01Lessons,
      labs: [lab],
      moduleProjects: [project],
    });
    expect(nextModuleStep(afterProject, m01)).toMatchObject({
      kind: "gate",
      id: gate,
    });
    expect(projectComplete(afterProject, m01.moduleProject!)).toBe(true);
    const complete = makeProgress({
      done: m01Lessons,
      practice: m01Lessons,
      labs: [lab],
      moduleProjects: [project],
      masteryGates: [gate],
    });
    expect(gateComplete(complete, m01.gate!)).toBe(true);
    expect(moduleProgress(complete, m01)).toMatchObject({
      done: 14,
      total: 14,
      percent: 100,
      complete: true,
    });
    expect(nextModuleStep(complete, m01)).toBeNull();
  });

  test("course completion needs every required requirement but not optional advanced lessons", () => {
    const m12 = modules.find((mod) => mod.id === "m12")!;
    const p = makeProgress({
      done: requiredLessons.map((lesson) => lesson.id),
      passed: legacyLessonsList
        .filter((lesson) => lesson.required)
        .map((lesson) => lesson.id),
      practice: requiredLessons.map((lesson) => lesson.id),
      labs: [...labIds],
      moduleProjects: [...projectIds],
      masteryGates: [...gateIds],
      capstone: [...capstoneIds],
      portfolio: portfolioItems.map((item) => item.id),
    });
    expect(certificateReady(p)).toBe(true);
    const criteria = certificateCriteria(p);
    expect(
      criteria.filter((criterion) => !criterion.fullCompletion),
    ).toHaveLength(7);
    const advanced = criteria.find((criterion) => criterion.fullCompletion)!;
    expect(advanced.id).toBe("advanced");
    expect(advanced.done).toBe(0);
    expect(advanced.total).toBe(15);
    expect(advanced.met).toBe(false);
    // Optional advanced lessons are not required for module m12 or the certificate.
    expect(moduleProgress(p, m12).complete).toBe(true);
    const m12Step = nextModuleStep(p, m12);
    expect(m12Step).toBeNull();
    const summary = courseSummary(p, modules, {
      labs: deviceLabs,
      projects: moduleProjects,
      gates: masteryGates,
      checkIds: capstoneIds,
      stepsTotal: 25,
    });
    expect(summary.requiredLessonsDone).toBe(240);
    expect(summary.optionalLessonsDone).toBe(0);
    expect(summary.modulesDone).toBe(15);
    expect(summary.percent).toBe(100);
    expect(summary.complete).toBe(true);

    // Removing one required guided lesson blocks the certificate.
    const guidedRequired = requiredLessons.find((lesson) => lesson.guided)!;
    const missing = makeProgress({
      ...p,
      done: p.done.filter((id) => id !== guidedRequired.id),
      practice: p.practice.filter((id) => id !== guidedRequired.id),
    });
    expect(lessonComplete(missing, guidedRequired)).toBe(false);
    expect(certificateReady(missing)).toBe(false);
    expect(
      certificateCriteria(missing).find(
        (criterion) => criterion.id === "lessons",
      )?.done,
    ).toBe(239);
  });

  test("lesson checks persist separately from practice evidence", () => {
    const legacy = byId(1)!;
    const guided = lessons.find((lesson) => lesson.guided)!;
    const p = makeProgress({
      passed: [legacy.id, guided.id],
      practice: [guided.id],
    });
    expect(quizPassed(p, legacy)).toBe(true);
    expect(quizPassed(p, guided)).toBe(true);
    expect(lessonPracticeComplete(p, guided)).toBe(true);
    expect(lessonComplete(p, legacy)).toBe(false);
    const legacyDone = makeProgress({
      passed: [legacy.id],
      practice: [legacy.id],
    });
    expect(lessonComplete(legacyDone, legacy)).toBe(true);
  });

  test("v2 numeric progress upgrades to string ids for every progress field", () => {
    const upgraded = validate({
      version: 2,
      done: [1, 16, 25],
      completed: ["todo.capture"],
      saved: [2, 14],
      notes: { 1: "first", 14: "pressable" },
      last: 16,
      steps: { 0: 2 },
      passed: [1, 2],
      dates: ["2026-12-20"],
      attempts: { 1: { correct: 2, wrong: 1, last: true } },
      name: "  Alex Hassan ",
      labs: [
        "start.hello-phone",
        "todo.device",
        "weather.device",
        "unknown-lab",
      ],
      capstone: ["capstone.screens", "capstone.code", "unknown-check"],
      checkpoints: ["todo.capture"],
      practice: [1, 16],
      exam: {
        attempts: 1,
        best: 88,
        passed: true,
        lastScore: 88,
        lastAt: "2026-12-23T10:00:00.000Z",
        passedAt: "2026-12-23T10:05:00.000Z",
      },
    } as any);
    expect(upgraded.version).toBe(3);
    expect(upgraded.done).toEqual([byId(1)!.id, byId(16)!.id, byId(25)!.id]);
    expect(upgraded.saved).toEqual([byId(2)!.id, byId(14)!.id]);
    expect(upgraded.notes).toEqual({
      [byId(1)!.id]: "first",
      [byId(14)!.id]: "pressable",
    });
    expect(upgraded.last).toBe(byId(16)!.id);
    expect(upgraded.passed).toEqual([byId(1)!.id, byId(2)!.id]);
    expect(upgraded.practice).toEqual([byId(1)!.id, byId(16)!.id]);
    expect(upgraded.labs).toEqual(["m01-lab01", "m05-lab01", "m08-lab01"]);
    expect(upgraded.capstone).toEqual(["check-01", "check-09"]);
    expect(upgraded.attempts?.[byId(1)!.id]).toEqual({
      correct: 2,
      wrong: 1,
      last: true,
    });
    expect(upgraded.checkpoints).toEqual(["todo.capture"]);
    expect(upgraded.completed).toEqual(["todo.capture"]);
    expect(upgraded.steps).toEqual({ 0: 2 });
    expect(upgraded.name).toBe("Alex Hassan");
    expect(upgraded.exam.passed).toBe(true);
    expect(upgraded.moduleProjects).toEqual([]);
    expect(upgraded.masteryGates).toEqual([]);
    expect(upgraded.portfolio).toEqual([]);

    // Per-lesson draft keys with legacy numeric suffixes are still valid backup entries.
    const store = new Map<string, string>([
      ["explain:1", "explanation"],
      [
        "flashcards:" + byId(1)!.id,
        JSON.stringify({ 0: { box: 1, due: "2026-12-24", reviews: 1 } }),
      ],
      ["practice:lesson:" + byId(2)!.id, "const x = 1;"],
      ["practice:solved:" + byId(2)!.id, "true"],
      ["rounds:" + byId(25)!.id, "[1,2]"],
    ]);
    const memoryStore = {
      get length() {
        return store.size;
      },
      key: (i: number) => [...store.keys()][i] ?? null,
      getItem: (k: string) => store.get(k) ?? null,
      setItem: () => {},
      clear: () => {},
      removeItem: () => {},
    } as unknown as Storage;
    const backup = makeBackup(upgraded, memoryStore);
    expect(Object.keys(backup.drafts).sort()).toEqual(
      [
        "explain:1",
        "flashcards:" + byId(1)!.id,
        "practice:lesson:" + byId(2)!.id,
        "practice:solved:" + byId(2)!.id,
        "rounds:" + byId(25)!.id,
      ].sort(),
    );
    const restored = readBackup(JSON.parse(JSON.stringify(backup)));
    expect(restored.progress).toEqual(upgraded);
    expect(() => validate({ ...upgraded, moduleProjects: ["nope"] })).toThrow();
    expect(() =>
      validate({ ...upgraded, masteryGates: ["gate-m99"] }),
    ).toThrow();
    expect(() =>
      validate({ ...upgraded, portfolio: ["portfolio:z0"] }),
    ).toThrow();
    expect(() => validate({ ...upgraded, practice: [1] })).toThrow();
    expect(() => validate({ ...upgraded, done: ["unknown-lesson"] })).toThrow();
  });
});

describe("pages and flows", () => {
  test("guided lesson renders outline, practice rubric and records completion", () => {
    seed();
    const guided = byId("m04-l17")!;
    window.history.replaceState({}, "", "/#lesson/" + lessonRoute(guided.id));
    const { container } = render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: guided.name }),
    ).toBeTruthy();
    expect(container.textContent).toContain("Case study");
    expect(container.textContent).toContain("Evidence practice");
    expect(container.textContent).toContain("Debugging challenge");
    expect(container.querySelector(".traceSvg")).toBeTruthy();
    expect(container.querySelector("svg.lessonAnimationSvg")).toBeNull();
    expect(container.querySelector(".lessonMotionFull")).toBeNull();
    expect(container.querySelector(".desktopTabs")).toBeNull();
    expect(container.querySelector(".guidedBench")).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
    expect(container.querySelector(".guidedPractice")).toBeTruthy();
    expect(screen.getByLabelText("Practice code")).toBeTruthy();
    expect(screen.queryByText("Check your understanding")).toBeNull();
    expect(screen.getByText("Guided practice · evidence")).toBeTruthy();

    // The workspace can also include interactive experiment controls.
    const boxes = Array.from(container.querySelectorAll<HTMLInputElement>(".guidedPractice .guidedRubric input[type=checkbox]"));
    expect(boxes).toHaveLength(guided.practice.acceptanceCriteria.length);
    const complete = screen.getByRole("button", {
      name: /Mark practice complete/,
    }) as HTMLButtonElement;
    expect(complete.disabled).toBe(true);
    for (const box of boxes) fireEvent.click(box);
    expect(complete.disabled).toBe(false);
    fireEvent.click(complete);
    expect(saved().practice).toContain(guided.id);
    expect(container.textContent).toContain("Practice complete");

    fireEvent.click(screen.getByRole("button", { name: /Mark complete/ }));
    expect(saved().done).toContain(guided.id);
    expect(saved().done).not.toContain(guided.legacyId);
  });

  test("legacy lessons keep rich interactive content and old numeric links resolve", () => {
    seed();
    window.history.replaceState({}, "", "/#lesson/16");
    const view = render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Flexbox" }),
    ).toBeTruthy();
    expect(view.container.querySelector("svg.lessonAnimationSvg")).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
    expect(screen.getByLabelText("Practice code")).toBeTruthy();
    expect(screen.getByText("Check your understanding")).toBeTruthy();
    expect(view.container.querySelector(".guidedPractice")).toBeNull();
    view.unmount();

    window.history.replaceState({}, "", "/#lesson/m02-l01");
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Variables & constants" }),
    ).toBeTruthy();
    expect(screen.getByText("Step-by-step explanation")).toBeTruthy();
  });

  test("module m01 stores lab, project and mastery gate completion", () => {
    seed();
    window.history.replaceState({}, "", "/#path/m01");
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Start Here" }),
    ).toBeTruthy();
    expect(document.querySelectorAll(".stageLessonRow")).toHaveLength(11);
    const lab = screen.getByLabelText(
      "Mark device lab complete: First Expo app",
    ) as HTMLInputElement;
    fireEvent.click(lab);
    expect(saved().labs).toContain("m01-lab01");
    const project = screen.getByLabelText(
      "Mark module project complete: Developer setup repository",
    ) as HTMLInputElement;
    fireEvent.click(project);
    expect(saved().moduleProjects).toContain("m01-project");
    const gate = screen.getByLabelText(
      "Mark mastery gate passed: gate-m01",
    ) as HTMLInputElement;
    fireEvent.click(gate);
    expect(saved().masteryGates).toContain("gate-m01");
  });

  test("m12 capstone and independent portfolio checklists store progress", () => {
    seed();
    window.history.replaceState({}, "", "/#path/m12");
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Capstone Project" }),
    ).toBeTruthy();
    expect(
      screen.getByText("Professional Task Manager Android app"),
    ).toBeTruthy();
    expect(document.querySelectorAll(".v7CheckRow input")).toHaveLength(24);
    expect(document.querySelectorAll(".v7PortfolioItem input")).toHaveLength(
      portfolioItems.length,
    );
    const check = screen.getByLabelText(
      "Three screens exist",
    ) as HTMLInputElement;
    fireEvent.click(check);
    expect(saved().capstone).toEqual(["check-01"]);
    const deliverable = screen.getByLabelText(
      "Original problem statement",
    ) as HTMLInputElement;
    fireEvent.click(deliverable);
    expect(saved().portfolio).toEqual(["portfolio:d0"]);
    expect(portfolioItemComplete(saved(), "portfolio:d0")).toBe(true);
  });

  test("projects page, module project pages and portfolio page are wired", () => {
    seed();
    window.history.replaceState({}, "", "/#projects");
    const first = render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Projects" }),
    ).toBeTruthy();
    expect(
      first.container.querySelectorAll('a[href^="#projects/m"]').length,
    ).toBeGreaterThanOrEqual(28);
    expect(first.container.textContent).toContain("Guided legacy builds");
    expect(first.container.querySelectorAll(".projectGrid > a").length).toBe(6);
    first.unmount();

    window.history.replaceState({}, "", "/#projects/m01");
    const second = render(<App />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Developer setup repository",
      }),
    ).toBeTruthy();
    const brief = screen.getByLabelText(
      "Mark module project complete: Developer setup repository",
    ) as HTMLInputElement;
    fireEvent.click(brief);
    expect(saved().moduleProjects).toContain("m01-project");
    second.unmount();

    window.history.replaceState({}, "", "/#projects/portfolio-independent");
    const third = render(<App />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Learner-selected Android app",
      }),
    ).toBeTruthy();
    const checklist = screen.getAllByRole("checkbox");
    expect(checklist).toHaveLength(portfolioItems.length);
    fireEvent.click(checklist[0]);
    expect(saved().portfolio.length).toBe(1);
    expect(third.container.textContent).toContain(
      "Independent portfolio project",
    );
  });

  test("legacy module slugs still open the mapped module detail", () => {
    seed();
    window.history.replaceState({}, "", "/#path/capstone");
    const view = render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Capstone Project" }),
    ).toBeTruthy();
    view.unmount();
    cleanup();
    window.history.replaceState({}, "", "/#path/start");
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Start Here" }),
    ).toBeTruthy();
    expect(stageById("react-native")?.id).toBe("m05");
  });

  test("search indexes lessons, modules, labs, projects, gates and checks", () => {
    expect(find("Terminal and developer workflow")[0]?.url).toBe(
      "lesson/m01-l01",
    );
    expect(find("Virtualized list performance")[0]?.url).toBe("lesson/m05-l22");
    expect(
      find("JavaScript expense tracker").some((r) => r.url === "projects/m02"),
    ).toBe(true);
    expect(find("First Expo app").some((r) => r.url === "path/m01")).toBe(true);
    expect(
      find("Mastery gate gate-m12").some((r) => r.url === "path/m12"),
    ).toBe(true);
    expect(
      find("Standalone APK generated").some((r) => r.url === "path/m12"),
    ).toBe(true);
  });
});
