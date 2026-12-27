import {
  legacyById,
  legacyLessons,
  projects as legacyGuidedProjects,
  type LegacyLesson,
} from "../legacyCatalog";

import { curriculumSource } from "./source";
import type {
  V7Assessment,
  V7CapstoneCheck,
  V7DeviceLab,
  V7Lesson,
  V7MasteryGate,
  V7Module,
  V7ModuleProject,
  V7Phase,
  V7PortfolioProject,
  V7Resource,
  V7Tier,
} from "./types";

export type { V7Assessment, V7Practice, V7Resources, V7Tier } from "./types";

export type LessonOrigin = "existing" | "proposed";

export type Lesson = {
  id: string;
  legacyId?: number;
  index: number;
  number: number;
  title: string;
  name: string;
  group: string;
  g: number;
  moduleId: string;
  moduleTitle: string;
  moduleOrder: number;
  phaseId: string;
  phaseTitle: string;
  phaseOrder: number;
  order: number;
  origin: LessonOrigin;
  /** True when the lesson has no legacy authored text/quiz/code task. */
  guided: boolean;
  tier: V7Tier;
  required: boolean;
  topicGroup: string;
  time: number;
  estimatedMinutes: number;
  estimatedPracticeMinutes: number;
  intro: string;
  explain: string;
  task: string;
  hint: string;
  answer: string;
  url: string;
  tags: string;
  subtopics: string[];
  objectives: string[];
  learningObjectives: string[];
  prerequisites: string[];
  pre: string[];
  practice: V7Lesson["practice"];
  assessment: V7Assessment;
  resources: {
    officialDocs: V7Resource[];
    recommendedReading: V7Resource[];
    references: V7Resource[];
  };
  masteryChecklist: string[];
  commonMistakes: string[];
  interviewQuestions: string[];
  reviewScheduleDays: number[];
  roadmap?: V7Lesson["roadmap"];
};

export type DeviceLab = {
  id: string;
  moduleId: string;
  stage: string;
  title: string;
  objective: string;
  goal: string;
  summary: string;
  estimatedMinutes: number;
  time: string;
  deliverables: string[];
  acceptanceCriteria: string[];
  prerequisites: string[];
  required: boolean;
  tier: V7Tier;
  origin?: string;
  executionEnvironment?: string;
  /** Legacy-compatible aliases consumed by the LabCard layout. */
  steps: string[];
  observe: string[];
  online: boolean;
  troubleshooting: { problem: string; fix: string }[];
};

export type ModuleProject = {
  id: string;
  moduleId: string;
  stage: string;
  title: string;
  estimatedMinutes: number;
  time: string;
  prerequisites: string[];
  deliverables: string[];
  acceptanceCriteria: string[];
  required: boolean;
  tier: V7Tier;
};

export type MasteryGate = {
  id: string;
  moduleId: string;
  afterModuleId: string;
  prerequisites: string[];
  criteria: string[];
  estimatedMinutes: number;
};

export type CapstoneCheck = {
  id: string;
  title: string;
  label: string;
  detail: string;
  required: boolean;
  origin?: string;
  prerequisites: string[];
};

export type PortfolioProject = {
  id: string;
  title: string;
  estimatedMinutes: number;
  tier: V7Tier;
  required: boolean;
  prerequisites: string[];
  deliverables: string[];
  acceptanceCriteria: string[];
  domainSuggestions: string[];
};

export type Capstone = {
  id: string;
  title: string;
  estimatedMinutes: number;
  time: string;
  checks: CapstoneCheck[];
  /** Legacy name used by the capstone checklist UI. */
  checklist: CapstoneCheck[];
  milestones: string[];
  milestonePlan: { title: string; estimatedMinutes: number }[];
  required: boolean;
  prerequisites: string[];
  tier: V7Tier;
  portfolio: PortfolioProject;
};

export type Module = {
  id: string;
  order: number;
  number: number;
  g: number;
  phaseId: string;
  phaseTitle: string;
  phaseOrder: number;
  title: string;
  short: string;
  intro: string;
  description: string;
  prerequisites: string[];
  lessonCount: number;
  labCount: number;
  estimatedMinutes: number;
  estimatedPracticeMinutes: number;
  required: boolean;
  embeddedPracticeCheckpoints: string[];
  lessons: Lesson[];
  deviceLabs: DeviceLab[];
  moduleProject?: ModuleProject;
  gate?: MasteryGate;
  outcomes: string[];
  /** Legacy-compatible fields used in page copy and links. */
  outcomesAll: string[];
};

export type Phase = {
  id: string;
  order: number;
  number: number;
  title: string;
  description: string;
  summary: string;
  moduleIds: string[];
  /** Legacy alias for moduleIds. */
  stageIds: string[];
  modules: Module[];
};

export type Stage = Module;

const source = curriculumSource;
const rawModules = [...source.modules].sort((a, b) => a.order - b.order);
const rawPhases = [...source.phases].sort((a, b) => a.order - b.order);

const legacyByName = new Map(
  legacyLessons.map((lesson) => [lesson.name, lesson]),
);
const legacyToV7 = new Map<number, string>();
const v7ToLegacy = new Map<string, number>();

function formatMinutes(minutes: number) {
  const m = Math.max(0, Math.round(minutes || 0));
  if (m < 60) return m + " min";
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? h + "h " + rest + "m" : h + "h";
}

function fallbackIntro(lesson: V7Lesson) {
  const first = lesson.learningObjectives?.[0] || lesson.title;
  return first.endsWith(".") ? first : first + ".";
}

function fallbackExplain(lesson: V7Lesson, moduleTitle: string) {
  const topics = (lesson.subtopics ?? []).filter(Boolean);
  const focus = topics.length ? topics.join(", ") : lesson.title;
  return (
    "This guided lesson covers " +
    focus +
    " inside " +
    moduleTitle +
    ". Work through the practice task, check each acceptance criterion and collect evidence before marking it complete."
  );
}

function normalizeLesson(
  raw: V7Lesson,
  mod: V7Module,
  phase: V7Phase,
  moduleOrder: number,
  moduleIndex: number,
  index: number,
): Lesson {
  const legacy: LegacyLesson | undefined =
    raw.origin === "existing" ? legacyByName.get(raw.title) : undefined;
  if (raw.origin === "existing" && !legacy) {
    throw new Error("Missing legacy lesson content for " + raw.title);
  }
  const subtopics = raw.subtopics ?? [];
  const objectives = raw.learningObjectives ?? [];
  const officialDocs = raw.resources?.officialDocs ?? [];
  const recommendedReading = raw.resources?.recommendedReading ?? [];
  const references = raw.resources?.references ?? [];
  const practice = raw.practice ?? {
    id: raw.id + "-practice",
    task: "Apply " + raw.title,
    acceptanceCriteria: [],
  };
  const assessment: V7Assessment = raw.assessmentV7 ?? {
    mode: "manual-or-device",
    task: practice.task,
    rubric: practice.acceptanceCriteria.map((criterion) => ({
      criterion,
      required: true,
    })),
    evidence: [],
    passRule: "All required rubric criteria pass.",
  };
  const masteryChecklist = raw.masteryChecklist ?? [];
  const commonMistakes = raw.commonMistakes ?? [];
  const firstTopic = subtopics[0] ?? raw.title;
  const intro = legacy?.intro ?? fallbackIntro(raw);
  const explain = legacy?.explain ?? fallbackExplain(raw, mod.title);
  const task = legacy?.task ?? practice.task;
  const hint =
    legacy?.hint ??
    masteryChecklist[0] ??
    "Review the acceptance criteria and the official resources before practicing.";
  const answer =
    legacy?.answer ??
    assessment.passRule ??
    masteryChecklist[0] ??
    "Complete the practice rubric and evidence checklist.";
  const url =
    legacy?.url ?? officialDocs[0]?.url ?? recommendedReading[0]?.url ?? "";
  const tags = [
    legacy?.tags ?? "",
    raw.title,
    mod.title,
    raw.topicGroup ?? "",
    ...subtopics,
    ...objectives,
    raw.tier,
    raw.origin === "existing" ? "interactive lesson" : "guided lesson",
  ]
    .filter(Boolean)
    .join(" ");
  const lesson: Lesson = {
    id: raw.id,
    legacyId: legacy?.id,
    index,
    number: index + 1,
    title: raw.title,
    name: raw.title,
    group: mod.title,
    g: moduleIndex,
    moduleId: mod.id,
    moduleTitle: mod.title,
    moduleOrder,
    phaseId: phase.id,
    phaseTitle: phase.title,
    phaseOrder: phase.order,
    order: raw.roadmap?.order ?? index + 1,
    origin: raw.origin,
    guided: !legacy,
    tier: raw.tier,
    required: raw.required !== false,
    topicGroup: raw.topicGroup ?? firstTopic,
    time: raw.estimatedMinutes,
    estimatedMinutes: raw.estimatedMinutes,
    estimatedPracticeMinutes: raw.estimatedPracticeMinutes ?? 0,
    intro,
    explain,
    task,
    hint,
    answer,
    url,
    tags,
    subtopics,
    objectives,
    learningObjectives: objectives,
    prerequisites: raw.prerequisites ?? [],
    pre: raw.prerequisites ?? [],
    practice,
    assessment,
    resources: { officialDocs, recommendedReading, references },
    masteryChecklist,
    commonMistakes,
    interviewQuestions: raw.interviewQuestions ?? [],
    reviewScheduleDays: raw.reviewScheduleDays ?? [1, 7, 21],
    roadmap: raw.roadmap,
  };
  if (legacy) {
    legacyToV7.set(legacy.id, raw.id);
    v7ToLegacy.set(raw.id, legacy.id);
  }
  return lesson;
}

function normalizeLab(raw: V7DeviceLab, moduleId: string): DeviceLab {
  const objective =
    raw.objective ?? "Apply " + raw.title + " on a physical Android device.";
  const acceptance = raw.acceptanceCriteria ?? [];
  return {
    id: raw.id,
    moduleId,
    stage: moduleId,
    title: raw.title,
    objective,
    goal: objective,
    summary: objective,
    estimatedMinutes: raw.estimatedMinutes ?? 60,
    time: formatMinutes(raw.estimatedMinutes ?? 60),
    deliverables: raw.deliverables ?? [],
    acceptanceCriteria: acceptance,
    prerequisites: raw.prerequisites ?? [],
    required: raw.required !== false,
    tier: raw.tier ?? "core",
    origin: raw.origin,
    executionEnvironment: raw.executionEnvironment,
    steps: acceptance,
    observe: raw.deliverables ?? [],
    online: true,
    troubleshooting: [],
  };
}

function normalizeProject(
  raw: V7ModuleProject,
  moduleId: string,
): ModuleProject {
  return {
    id: raw.id,
    moduleId,
    stage: moduleId,
    title: raw.title,
    estimatedMinutes: raw.estimatedMinutes ?? 120,
    time: formatMinutes(raw.estimatedMinutes ?? 120),
    prerequisites: raw.prerequisites ?? [],
    deliverables: raw.deliverables ?? [],
    acceptanceCriteria: raw.acceptanceCriteria ?? [],
    required: raw.required !== false,
    tier: raw.tier ?? "core",
  };
}

function normalizeGate(raw: V7MasteryGate): MasteryGate {
  return {
    id: raw.id,
    moduleId: raw.afterModuleId,
    afterModuleId: raw.afterModuleId,
    prerequisites: raw.prerequisites ?? [],
    criteria: raw.criteria ?? [],
    estimatedMinutes: raw.estimatedMinutes ?? 30,
  };
}

function buildPortfolio(raw: V7PortfolioProject | undefined): PortfolioProject {
  return {
    id: raw?.id ?? "portfolio-independent",
    title: raw?.title ?? "Independent portfolio project",
    estimatedMinutes: raw?.estimatedMinutes ?? 1800,
    tier: raw?.tier ?? "professional",
    required: raw?.required !== false,
    prerequisites: raw?.prerequisites ?? ["capstone"],
    deliverables: raw?.deliverables ?? [],
    acceptanceCriteria: raw?.acceptanceCriteria ?? [],
    domainSuggestions: raw?.domainSuggestions ?? [],
  };
}

const gatesByModule = new Map(
  source.masteryGates.map((gate) => [gate.afterModuleId, normalizeGate(gate)]),
);
const labsByModule = new Map<string, DeviceLab[]>();
const projectsByModule = new Map<string, ModuleProject>();
const lessonsByModule = new Map<string, Lesson[]>();

let lessonIndex = 0;
const modules: Module[] = [];
const lessons: Lesson[] = [];

for (const [moduleIndex, rawModule] of rawModules.entries()) {
  const phase =
    rawPhases.find((item) => item.id === rawModule.phaseId) ?? rawPhases[0];
  const rawLessons = [...rawModule.lessons].sort(
    (a, b) => (a.roadmap?.order ?? 0) - (b.roadmap?.order ?? 0),
  );
  const moduleLessons: Lesson[] = rawLessons.map((rawLesson) => {
    const lesson = normalizeLesson(
      rawLesson,
      rawModule,
      phase,
      rawModule.order,
      moduleIndex,
      lessonIndex,
    );
    lessonIndex += 1;
    return lesson;
  });
  const moduleLabs = (rawModule.deviceLabs ?? []).map((lab) =>
    normalizeLab(lab, rawModule.id),
  );
  const project = rawModule.moduleProject
    ? normalizeProject(rawModule.moduleProject, rawModule.id)
    : undefined;
  const gate = gatesByModule.get(rawModule.id);
  const milestones =
    rawModule.id === "m12"
      ? [
          ...(source.capstone.milestones ?? []),
          ...(source.capstone.independentPortfolioProject?.deliverables ?? []),
        ]
      : [];
  const outcomes = milestones.length
    ? milestones
    : (rawModule.embeddedPracticeCheckpoints ?? []).slice(0, 4);
  const projectOutcomes = project?.acceptanceCriteria.slice(0, 3) ?? [];
  const intro =
    rawModule.id === "m12"
      ? (phase.description ? phase.description + ". " : "") +
        rawModule.title +
        " is the final module: complete the capstone app, independent portfolio project and mastery gate."
      : (phase.description ? phase.description + ". " : "") +
        rawModule.title +
        " includes " +
        rawLessons.length +
        (rawLessons.length === 1 ? " lesson" : " lessons") +
        (moduleLabs.length
          ? ", " +
            moduleLabs.length +
            " device " +
            (moduleLabs.length === 1 ? "lab" : "labs")
          : "") +
        (project ? " and a module project." : ".");
  const mod: Module = {
    id: rawModule.id,
    order: rawModule.order,
    number: rawModule.order,
    g: moduleIndex,
    phaseId: phase.id,
    phaseTitle: phase.title,
    phaseOrder: phase.order,
    title: rawModule.title,
    short: rawModule.title,
    intro,
    description: intro,
    prerequisites: rawModule.prerequisites ?? [],
    lessonCount: moduleLessons.length,
    labCount: moduleLabs.length,
    estimatedMinutes: rawModule.estimatedMinutes ?? 0,
    estimatedPracticeMinutes: moduleLessons.reduce(
      (sum, lesson) => sum + lesson.estimatedPracticeMinutes,
      0,
    ),
    required: rawModule.required !== false,
    embeddedPracticeCheckpoints: rawModule.embeddedPracticeCheckpoints ?? [],
    lessons: moduleLessons,
    deviceLabs: moduleLabs,
    moduleProject: project,
    gate,
    outcomes: outcomes.length ? outcomes : projectOutcomes,
    outcomesAll: [...outcomes, ...projectOutcomes, ...(gate?.criteria ?? [])],
  };
  modules.push(mod);
  lessonsByModule.set(mod.id, moduleLessons);
  labsByModule.set(mod.id, moduleLabs);
  if (project) projectsByModule.set(mod.id, project);
  lessons.push(...moduleLessons);
}

const moduleById = new Map(modules.map((mod) => [mod.id, mod]));
const phases: Phase[] = rawPhases.map((phase, index) => {
  const phaseModules = modules
    .filter((mod) => mod.phaseId === phase.id)
    .sort((a, b) => a.order - b.order);
  return {
    id: phase.id,
    order: phase.order,
    number: index + 1,
    title: phase.title,
    description: phase.description,
    summary: phase.description,
    moduleIds: phase.moduleIds,
    stageIds: phase.moduleIds,
    modules: phaseModules,
  };
});
const phaseById = new Map(phases.map((phase) => [phase.id, phase]));
const moduleAlias: Record<string, string> = {
  start: "m01",
  javascript: "m02",
  typescript: "m03",
  react: "m04",
  "react-native": "m05",
  styling: "m06",
  navigation: "m07",
  networking: "m08",
  storage: "m13",
  device: "m09",
  animations: "m14",
  architecture: "m15",
  testing: "m10",
  build: "m11",
  deployment: "m11",
  capstone: "m12",
};

function resolveModuleId(id?: string | null) {
  if (!id) return undefined;
  if (moduleById.has(id)) return id;
  return moduleAlias[id];
}

export function stageById(id?: string | null) {
  const resolved = resolveModuleId(id);
  return resolved ? moduleById.get(resolved) : undefined;
}

export function moduleByIdSafe(id?: string | null) {
  return stageById(id);
}

export function phaseForModule(moduleId: string) {
  const mod = moduleById.get(moduleId);
  return mod ? phaseById.get(mod.phaseId) : undefined;
}

export function lessonsForStage(stage: Module | string) {
  const id =
    typeof stage === "string" ? (resolveModuleId(stage) ?? stage) : stage.id;
  return lessonsByModule.get(id) ?? [];
}

export function lessonsForModule(moduleId: string) {
  return lessonsByModule.get(resolveModuleId(moduleId) ?? moduleId) ?? [];
}

export function labsForStage(stageId: string) {
  return labsByModule.get(resolveModuleId(stageId) ?? stageId) ?? [];
}

export function labsForModule(moduleId: string) {
  return labsForStage(moduleId);
}

export function projectForModule(moduleId: string) {
  return projectsByModule.get(resolveModuleId(moduleId) ?? moduleId);
}

export function gateForModule(moduleId: string) {
  return gatesByModule.get(resolveModuleId(moduleId) ?? moduleId);
}

const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const lessonByLegacyId = new Map<number, Lesson>();
const lessonsByLegacy = new Map<number, Lesson>();
for (const lesson of lessons) {
  if (lesson.legacyId !== undefined) {
    lessonByLegacyId.set(lesson.legacyId, lesson);
    lessonsByLegacy.set(lesson.legacyId, lesson);
  }
}

/** Resolve a lesson id, a legacy numeric id, or a string numeric alias. */
export function byId(
  id: string | number | undefined | null,
): Lesson | undefined {
  if (id === undefined || id === null) return undefined;
  if (typeof id === "number") return lessonByLegacyId.get(id);
  const direct = lessonById.get(id);
  if (direct) return direct;
  if (/^\d+$/.test(id)) return lessonByLegacyId.get(Number(id));
  return undefined;
}

export function lessonByIdOrNull(id?: string | null) {
  return byId(id ?? undefined) ?? null;
}

export function legacyIdFor(lesson: Lesson) {
  return lesson.legacyId;
}

export function resolveLessonAlias(id?: string | null) {
  return byId(id ?? undefined)?.id;
}

export function legacyLessonFor(lesson: Lesson): LegacyLesson | undefined {
  return lesson.legacyId ? legacyById(lesson.legacyId) : undefined;
}

export function legacyForLessonId(id: string | number | undefined | null) {
  const lesson = byId(id);
  return lesson?.legacyId ? legacyById(lesson.legacyId) : undefined;
}

export const prerequisites: Record<string, string[]> = Object.fromEntries(
  lessons.map((lesson) => [lesson.id, lesson.prerequisites]),
);

const deviceLabs: DeviceLab[] = modules.flatMap((mod) => mod.deviceLabs);
const labById = new Map(deviceLabs.map((lab) => [lab.id, lab]));
const moduleProjects: ModuleProject[] = modules
  .map((mod) => mod.moduleProject)
  .filter((item): item is ModuleProject => Boolean(item));
const projectById = new Map(
  moduleProjects.map((project) => [project.id, project]),
);
const masteryGates: MasteryGate[] = modules
  .map((mod) => mod.gate)
  .filter((item): item is MasteryGate => Boolean(item));
const gateById = new Map(masteryGates.map((gate) => [gate.id, gate]));

const checks: CapstoneCheck[] = source.capstone.checks.map(
  (check: V7CapstoneCheck) => ({
    id: check.id,
    title: check.title,
    label: check.title,
    detail:
      check.detail ?? "Verify this requirement on your capstone Android app.",
    required: check.required !== false,
    origin: check.origin,
    prerequisites: check.prerequisites ?? [],
  }),
);
const portfolio = buildPortfolio(source.capstone.independentPortfolioProject);
const capstone: Capstone = {
  id: source.capstone.id,
  title: source.capstone.title,
  estimatedMinutes: source.capstone.estimatedMinutes,
  time: formatMinutes(source.capstone.estimatedMinutes),
  checks,
  checklist: checks,
  milestones: source.capstone.milestones ?? [],
  milestonePlan: source.capstone.milestonePlan ?? [],
  required: source.capstone.required !== false,
  prerequisites: source.capstone.prerequisites ?? [],
  tier: source.capstone.tier ?? "professional",
  portfolio,
};

export type PortfolioItem = {
  id: string;
  label: string;
  group: "deliverable" | "criterion";
};
export const portfolioItems: PortfolioItem[] = [
  ...portfolio.deliverables.map((label, index) => ({
    id: "portfolio:d" + index,
    label,
    group: "deliverable" as const,
  })),
  ...portfolio.acceptanceCriteria.map((label, index) => ({
    id: "portfolio:a" + index,
    label,
    group: "criterion" as const,
  })),
];
export const portfolioItemIds = portfolioItems.map((item) => item.id);

export const legacySlugAlias = moduleAlias;
export const phasesList = phases;
export const modulesList = modules;
export { phases, modules, lessons, deviceLabs, moduleProjects, masteryGates };
export const stages = modules;
export const coursePhases = phases;
export { capstone, portfolio };
export const capstoneChecks = checks;
export const capstoneIds = checks.map((check) => check.id);
export const labIds = deviceLabs.map((lab) => lab.id);
export const projectIds = moduleProjects.map((project) => project.id);
export const gateIds = masteryGates.map((gate) => gate.id);
export const lessonIds = lessons.map((lesson) => lesson.id);
export const legacyIdMap = legacyToV7;
export const v7ToLegacyMap = v7ToLegacy;
export {
  phaseById,
  moduleById,
  labById,
  projectById,
  gateById,
  lessonById,
  lessonByLegacyId,
};
export const projects = legacyGuidedProjects;

export const requiredLessons = lessons.filter((lesson) => lesson.required);
export const optionalLessons = lessons.filter((lesson) => !lesson.required);
export const legacyLessonsList = lessons.filter((lesson) => !lesson.guided);
export const guidedLessons = lessons.filter((lesson) => lesson.guided);
export const categoryLabels = phases.map((phase) => phase.title);
export const certificateSpec = source.certificate;
export const pathways = source.pathways;
export const applicationReadinessMilestone =
  source.applicationReadinessMilestone;
export const learningExperienceV7 = source.learningExperienceV7;
export const curriculumMeta = {
  schemaVersion: source.schemaVersion,
  id: source.id,
  title: source.title,
  level: source.level,
  language: source.language,
  platform: source.platform,
  stack: source.stack,
  notes: source.notes,
  summary: source.summary,
  certificate: source.certificate,
  pathways: source.pathways,
  roadmap: source.roadmap,
  migration: source.migration,
};
export const roadmapGraph = source.roadmap;
export { formatMinutes };

// Public numbering follows the syllabus. Progress, notes, and curriculum references
// retain their immutable content IDs even when a lesson moves to a new module.
const displayIds = new Map<string, string>();
const routes = new Map<string, Lesson>();
const pad = (n: number) => String(n).padStart(2, "0");
modules.forEach((mod, m) =>
  mod.lessons.forEach((lesson, i) => {
    const route = "m" + pad(m + 1) + "-l" + pad(i + 1);
    displayIds.set(lesson.id, route);
    routes.set(route, lesson);
  }),
);
export function lessonRoute(id: string | number) {
  const lesson = byId(id);
  return lesson ? displayIds.get(lesson.id)! : String(id);
}
export function lessonFromRoute(route: string) {
  // Non-ambiguous historical links resolve once. A clean URL always takes precedence.
  return routes.get(route) ?? byId(route);
}
export function lessonCode(lesson: Lesson) {
  return lessonRoute(lesson.id).replace("m", "P").replace("-l", " · L");
}
