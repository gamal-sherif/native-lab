import { lessonRoute } from "./catalog";
import {
  capstoneChecks,
  portfolioItems,
  requiredLessons,
  optionalLessons,
  type Lesson,
  type Module,
  type DeviceLab,
  type ModuleProject,
  type MasteryGate,
} from "./catalog";

/** Structural progress fields shared by Progress v3 and backup validation. */
export type ProgressState = {
  done: string[];
  passed: string[];
  practice: string[];
  labs?: string[];
  capstone?: string[];
  moduleProjects?: string[];
  masteryGates?: string[];
  portfolio?: string[];
};

/**
 * A lesson is complete when explicitly marked done, or (for legacy lessons)
 * when both its quiz and code practice were completed before migration.
 */
export function lessonComplete(p: ProgressState, lesson: Lesson): boolean {
  if (p.done.includes(lesson.id)) return true;
  return (
    !lesson.guided &&
    p.passed.includes(lesson.id) &&
    p.practice.includes(lesson.id)
  );
}

export function lessonPracticeComplete(
  p: ProgressState,
  lesson: Lesson,
): boolean {
  return p.practice.includes(lesson.id);
}

export function quizPassed(p: ProgressState, lesson: Lesson): boolean {
  return p.passed.includes(lesson.id);
}

export function labComplete(p: ProgressState, lab: DeviceLab): boolean {
  return (p.labs ?? []).includes(lab.id);
}

export function projectComplete(
  p: ProgressState,
  project: ModuleProject,
): boolean {
  return (p.moduleProjects ?? []).includes(project.id);
}

export function gateComplete(p: ProgressState, gate: MasteryGate): boolean {
  return (p.masteryGates ?? []).includes(gate.id);
}

export function capstoneComplete(p: ProgressState, checkId: string): boolean {
  return (p.capstone ?? []).includes(checkId);
}

export function portfolioItemComplete(
  p: ProgressState,
  itemId: string,
): boolean {
  return (p.portfolio ?? []).includes(itemId);
}

export type ModuleProgress = {
  lessonTotal: number;
  requiredLessonTotal: number;
  lessonsDone: number;
  requiredLessonsDone: number;
  requiredPracticeDone: number;
  optionalDone: number;
  labsTotal: number;
  requiredLabTotal: number;
  labsDone: number;
  requiredLabsDone: number;
  projectDone: boolean;
  gateDone: boolean;
  capstoneNeeded: boolean;
  capstoneDone: number;
  capstoneTotal: number;
  portfolioDone: number;
  portfolioTotal: number;
  done: number;
  total: number;
  percent: number;
  complete: boolean;
};

export function moduleProgress(p: ProgressState, mod: Module): ModuleProgress {
  const required = mod.lessons.filter((lesson) => lesson.required);
  const optional = mod.lessons.filter((lesson) => !lesson.required);
  const lessonsDone = mod.lessons.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  const requiredLessonsDone = required.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  const requiredPracticeDone = required.filter((lesson) =>
    lessonPracticeComplete(p, lesson),
  ).length;
  const optionalDone = optional.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  const requiredLabs = mod.deviceLabs.filter((lab) => lab.required);
  const labsDone = mod.deviceLabs.filter((lab) => labComplete(p, lab)).length;
  const requiredLabsDone = requiredLabs.filter((lab) =>
    labComplete(p, lab),
  ).length;
  const projectDone = mod.moduleProject
    ? projectComplete(p, mod.moduleProject)
    : false;
  const gateDone = mod.gate ? gateComplete(p, mod.gate) : false;
  const capstoneNeeded = mod.id === "m12";
  const capstoneDone = capstoneNeeded
    ? capstoneChecks.filter((check) => capstoneComplete(p, check.id)).length
    : 0;
  const capstoneTotal = capstoneNeeded ? capstoneChecks.length : 0;
  const portfolioDone = capstoneNeeded
    ? portfolioItems.filter((item) => portfolioItemComplete(p, item.id)).length
    : 0;
  const portfolioTotal = capstoneNeeded ? portfolioItems.length : 0;

  const total =
    required.length +
    requiredLabs.length +
    (mod.moduleProject ? 1 : 0) +
    (mod.gate ? 1 : 0) +
    capstoneTotal +
    portfolioTotal;
  const done =
    required.filter((l) => lessonComplete(p, l) && lessonPracticeComplete(p, l))
      .length +
    requiredLabsDone +
    (mod.moduleProject && projectDone ? 1 : 0) +
    (mod.gate && gateDone ? 1 : 0) +
    capstoneDone +
    portfolioDone;
  return {
    lessonTotal: mod.lessons.length,
    requiredLessonTotal: required.length,
    lessonsDone,
    requiredLessonsDone,
    requiredPracticeDone,
    optionalDone,
    labsTotal: mod.deviceLabs.length,
    requiredLabTotal: requiredLabs.length,
    labsDone,
    requiredLabsDone,
    projectDone,
    gateDone,
    capstoneNeeded,
    capstoneDone,
    capstoneTotal,
    portfolioDone,
    portfolioTotal,
    done,
    total,
    percent: total ? Math.round((100 * done) / total) : 0,
    complete: total > 0 && done === total,
  };
}

export type CourseSummary = {
  lessonsTotal: number;
  lessonsDone: number;
  requiredLessonsTotal: number;
  requiredLessonsDone: number;
  optionalLessonsTotal: number;
  optionalLessonsDone: number;
  practiceDone: number;
  requiredPracticeDone: number;
  quizzesPassed: number;
  legacyPracticeDone: number;
  modulesTotal: number;
  modulesDone: number;
  labsTotal: number;
  labsDone: number;
  projectsTotal: number;
  projectsDone: number;
  gatesTotal: number;
  gatesDone: number;
  capstoneTotal: number;
  capstoneDone: number;
  portfolioTotal: number;
  portfolioDone: number;
  percent: number;
  complete: boolean;
  started: boolean;
};

export function courseSummary(
  p: ProgressState,
  modules: Module[],
  options: {
    labs: DeviceLab[];
    projects: ModuleProject[];
    gates: MasteryGate[];
    checkIds: string[];
    stepsTotal?: number;
  },
): CourseSummary {
  const lessonsDone = modules.reduce(
    (sum, mod) =>
      sum + mod.lessons.filter((lesson) => lessonComplete(p, lesson)).length,
    0,
  );
  const requiredLessonsDone = requiredLessons.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  const optionalLessonsDone = optionalLessons.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  const practiceDone = p.practice.length;
  const requiredPracticeDone = requiredLessons.filter((lesson) =>
    lessonPracticeComplete(p, lesson),
  ).length;
  const quizzesPassed = p.passed.length;
  const labsDone = options.labs.filter((lab) => labComplete(p, lab)).length;
  const projectsDone = options.projects.filter((project) =>
    projectComplete(p, project),
  ).length;
  const gatesDone = options.gates.filter((gate) =>
    gateComplete(p, gate),
  ).length;
  const capstoneDone = options.checkIds.filter((id) =>
    capstoneComplete(p, id),
  ).length;
  const portfolioDone = portfolioItems.filter((item) =>
    portfolioItemComplete(p, item.id),
  ).length;
  const modulesDone = modules.filter(
    (mod) => moduleProgress(p, mod).complete,
  ).length;
  // Overall percentage is based on required certificate units.
  const requiredLessonsTotal = requiredLessons.length;
  const total =
    requiredLessonsTotal +
    requiredLessonsTotal +
    options.labs.filter((lab) => lab.required).length +
    options.projects.filter((project) => project.required).length +
    options.gates.length +
    options.checkIds.length +
    portfolioItems.length;
  const done =
    requiredLessonsDone +
    requiredPracticeDone +
    options.labs.filter((lab) => lab.required && labComplete(p, lab)).length +
    options.projects.filter(
      (project) => project.required && projectComplete(p, project),
    ).length +
    gatesDone +
    capstoneDone +
    portfolioDone;
  const started =
    lessonsDone > 0 ||
    practiceDone > 0 ||
    quizzesPassed > 0 ||
    labsDone > 0 ||
    projectsDone > 0 ||
    gatesDone > 0 ||
    capstoneDone > 0 ||
    portfolioDone > 0;
  return {
    lessonsTotal: modules.reduce((sum, mod) => sum + mod.lessons.length, 0),
    lessonsDone,
    requiredLessonsTotal,
    requiredLessonsDone,
    optionalLessonsTotal: optionalLessons.length,
    optionalLessonsDone,
    practiceDone,
    requiredPracticeDone,
    quizzesPassed,
    legacyPracticeDone: p.practice.filter((id) =>
      requiredLessons.some((lesson) => lesson.id === id),
    ).length,
    modulesTotal: modules.length,
    modulesDone,
    labsTotal: options.labs.length,
    labsDone,
    projectsTotal: options.projects.length,
    projectsDone,
    gatesTotal: options.gates.length,
    gatesDone,
    capstoneTotal: options.checkIds.length,
    capstoneDone,
    portfolioTotal: portfolioItems.length,
    portfolioDone,
    percent: total ? Math.round((100 * done) / total) : 0,
    complete: total > 0 && done === total,
    started,
  };
}

/** Next required lesson in roadmap order that is not complete yet. */
export function nextLesson(
  p: ProgressState,
  modules: Module[],
): Lesson | undefined {
  const ordered = modules.flatMap((mod) => mod.lessons);
  return (
    ordered.find((lesson) => lesson.required && !lessonComplete(p, lesson)) ??
    ordered.find((lesson) => !lessonComplete(p, lesson))
  );
}

/** First learning item still open inside a module (lesson, lab, project, gate, capstone, portfolio). */
export function nextModuleStep(
  p: ProgressState,
  mod: Module,
): {
  kind: "lesson" | "lab" | "project" | "gate" | "capstone" | "portfolio";
  id: string;
  label: string;
  href: string;
} | null {
  const lesson = mod.lessons.find(
    (item) => item.required && !lessonComplete(p, item),
  );
  if (lesson) {
    return {
      kind: "lesson",
      id: lesson.id,
      label: lesson.name,
      href: "#lesson/" + lessonRoute(lesson.id),
    };
  }
  const practice = mod.lessons.find(
    (item) => item.required && !lessonPracticeComplete(p, item),
  );
  if (practice)
    return {
      kind: "lesson",
      id: practice.id,
      label: "Practice · " + practice.name,
      href: "#lesson/" + lessonRoute(practice.id) + "/practice",
    };
  const lab = mod.deviceLabs.find(
    (item) => item.required && !labComplete(p, item),
  );
  if (lab) {
    return {
      kind: "lab",
      id: lab.id,
      label: lab.title,
      href: "#path/" + mod.id,
    };
  }
  if (mod.moduleProject && !projectComplete(p, mod.moduleProject)) {
    return {
      kind: "project",
      id: mod.moduleProject.id,
      label: mod.moduleProject.title,
      href: "#projects/" + mod.id,
    };
  }
  if (mod.id === "m12") {
    const check = capstoneChecks.find((item) => !capstoneComplete(p, item.id));
    if (check) {
      return {
        kind: "capstone",
        id: check.id,
        label: check.title,
        href: "#path/m12",
      };
    }
    const portfolioItem = portfolioItems.find(
      (item) => !portfolioItemComplete(p, item.id),
    );
    if (portfolioItem) {
      return {
        kind: "portfolio",
        id: portfolioItem.id,
        label: portfolioItem.label,
        href: "#projects/portfolio-independent",
      };
    }
  }
  if (mod.gate && !gateComplete(p, mod.gate)) {
    return {
      kind: "gate",
      id: mod.gate.id,
      label: "Mastery gate: " + mod.title,
      href: "#path/" + mod.id,
    };
  }
  return null;
}

export function nextModule(p: ProgressState, modules: Module[]): Module {
  return (
    modules.find((mod) => !moduleProgress(p, mod).complete) ??
    modules[modules.length - 1]!
  );
}
