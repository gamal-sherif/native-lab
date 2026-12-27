import { lessonRoute } from "../../content/v7/catalog";
import { lessonCode } from "../../content/catalog";
import {
  byId,
  capstone,
  capstoneChecks,
  capstoneIds,
  gateForModule,
  modules,
  phases,
  portfolio,
  portfolioItems,
  stageById,
  type Module,
} from "../../content/catalog";
import {
  courseSummary,
  gateComplete,
  labComplete,
  lessonComplete,
  lessonPracticeComplete,
  moduleProgress,
  nextModule,
  nextModuleStep,
  portfolioItemComplete,
  projectComplete,
  quizPassed,
} from "../../content/v7/requirements";
import type { Progress } from "../../storage/progress";

export type RoadmapStatus = "complete" | "current" | "upcoming";

export type RoadmapNodeKind =
  | "module"
  | "lesson"
  | "quiz"
  | "practice"
  | "lab"
  | "project"
  | "gate"
  | "capstone"
  | "check"
  | "exam"
  | "portfolio"
  | "certificate";

export type LessonMarks = {
  lesson: boolean;
  quiz: boolean;
  practice: boolean;
};

export type RoadmapNodeModel = {
  id: string;
  kind: RoadmapNodeKind;
  stageId: string;
  label: string;
  code?: string;
  meta?: string;
  percent?: number;
  badge?: string;
  href: string;
  status: RoadmapStatus;
  partial: boolean;
  marks?: LessonMarks;
  ariaLabel: string;
};

export type RoadmapModuleModel = {
  id: string;
  stageId: string;
  number: number;
  title: string;
  node: RoadmapNodeModel;
  assessments: RoadmapNodeModel[];
  branches: RoadmapNodeModel[];
};

export type RoadmapPhaseModel = {
  id: string;
  number: number;
  title: string;
  summary: string;
  percent: number;
  modulesDone: number;
  modulesCount: number;
  modules: RoadmapModuleModel[];
};

export type RoadmapCta = {
  href: string;
  label: string;
  targetLabel: string;
  targetKind: RoadmapNodeKind | "review";
};

export type RoadmapModel = {
  phases: RoadmapPhaseModel[];
  focusNodeId: string | null;
  currentModuleId: string | null;
  currentTopicId: string | null;
  cta: RoadmapCta;
  stats: {
    lessonsDone: number;
    lessonsTotal: number;
    requiredLessonsDone: number;
    requiredLessonsTotal: number;
    modulesDone: number;
    modulesTotal: number;
    labsDone: number;
    labsTotal: number;
    projectsDone: number;
    projectsTotal: number;
    gatesDone: number;
    gatesTotal: number;
    capstoneDone: number;
    capstoneTotal: number;
    portfolioDone: number;
    portfolioTotal: number;
    allDone: boolean;
  };
};

function plural(count: number, one: string, many = one + "s") {
  return count + " " + (count === 1 ? one : many);
}

function moduleMeta(mod: Module) {
  if (mod.id === "m12") {
    return capstoneIds.length + " checks · portfolio";
  }
  return (
    plural(mod.lessonCount, "lesson") +
    (mod.labCount ? " · " + plural(mod.labCount, "lab") : "")
  );
}

function statusLabel(status: RoadmapStatus) {
  if (status === "complete") return "complete";
  if (status === "current") return "current";
  return "upcoming";
}

export function buildRoadmapModel(p: Progress, focus?: string): RoadmapModel {
  const summary = courseSummary(p, modules, {
    labs: modules.flatMap((mod) => mod.deviceLabs),
    projects: modules
      .map((mod) => mod.moduleProject)
      .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    gates: modules
      .map((mod) => mod.gate)
      .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    checkIds: capstoneIds,
  });
  const currentMod = nextModule(p, modules);
  const recentStep = nextModuleStep(p, currentMod);
  const allModulesComplete = modules.every(
    (mod) => moduleProgress(p, mod).complete,
  );
  let currentTopicId: string | null = null;
  if (recentStep) {
    if (recentStep.kind === "capstone") currentTopicId = "capstone";
    else if (recentStep.kind === "portfolio") currentTopicId = portfolio.id;
    else currentTopicId = recentStep.id;
  } else if (allModulesComplete && !p.certificate) {
    currentTopicId = "certificate";
  }
  const currentModuleId = recentStep
    ? currentMod.id
    : allModulesComplete && !p.certificate
      ? "m12"
      : null;

  const roadmapPhases: RoadmapPhaseModel[] = phases.map((phase) => {
    const phaseModules: RoadmapModuleModel[] = phase.modules.map((mod) => {
      const info = moduleProgress(p, mod);
      const moduleStatus: RoadmapStatus = info.complete
        ? "complete"
        : currentModuleId === mod.id
          ? "current"
          : "upcoming";
      const moduleHref = "#path/" + mod.id;
      const moduleNode: RoadmapNodeModel = {
        id: mod.id,
        kind: "module",
        stageId: mod.id,
        label: mod.title,
        meta: moduleMeta(mod),
        percent: info.percent,
        badge: String(mod.number).padStart(2, "0"),
        href: moduleHref,
        status: moduleStatus,
        partial: false,
        ariaLabel:
          "Module " +
          mod.number +
          ": " +
          mod.title +
          ". " +
          info.percent +
          "% complete, " +
          statusLabel(moduleStatus) +
          ". Open module guide.",
      };

      const assessments: RoadmapNodeModel[] = [];
      if (mod.lessons.length > 0) {
        const quizLessons = mod.lessons;
        if (quizLessons.length > 0) {
          const quizDone = quizLessons.filter((lesson) =>
            p.passed.includes(lesson.id),
          ).length;
          const nextQuiz =
            quizLessons.find((lesson) => !p.passed.includes(lesson.id)) ??
            quizLessons[0];
          assessments.push({
            id: "quiz:" + mod.id,
            kind: "quiz",
            stageId: mod.id,
            label: "Quiz",
            meta: quizDone + "/" + quizLessons.length,
            href: "#lesson/" + lessonRoute(nextQuiz.id),
            status: quizDone === quizLessons.length ? "complete" : "upcoming",
            partial: quizDone > 0 && quizDone < quizLessons.length,
            ariaLabel:
              "Quiz for " +
              mod.title +
              ": " +
              quizDone +
              " of " +
              quizLessons.length +
              " passed.",
          });
        }
        const targetLessons = mod.lessons.filter((lesson) => lesson.required);
        const total = targetLessons.length || mod.lessons.length;
        const practiceDone = (
          targetLessons.length ? targetLessons : mod.lessons
        ).filter((lesson) => lessonPracticeComplete(p, lesson)).length;
        const nextPractice =
          (targetLessons.length ? targetLessons : mod.lessons).find(
            (lesson) => !lessonPracticeComplete(p, lesson),
          ) ?? mod.lessons[0];
        assessments.push({
          id: "practice:" + mod.id,
          kind: "practice",
          stageId: mod.id,
          label: "Practice",
          meta: practiceDone + "/" + total,
          href: "#lesson/" + lessonRoute(nextPractice.id) + "/practice",
          status: practiceDone === total ? "complete" : "upcoming",
          partial: practiceDone > 0 && practiceDone < total,
          ariaLabel:
            "Practice for " +
            mod.title +
            ": " +
            practiceDone +
            " of " +
            total +
            " complete.",
        });
      }

      const branches: RoadmapNodeModel[] = [];

      mod.lessons.forEach((lesson) => {
        const complete = lessonComplete(p, lesson);
        const practiced = lessonPracticeComplete(p, lesson);

        const quiz = quizPassed(p, lesson);
        const isCurrent = currentTopicId === lesson.id;
        const status: RoadmapStatus = isCurrent
          ? "current"
          : complete
            ? "complete"
            : "upcoming";
        const anyProgress =
          complete || practiced || quiz || p.done.includes(lesson.id);
        const marks: LessonMarks = {
          lesson: complete || p.done.includes(lesson.id),
          quiz,
          practice: practiced,
        };
        branches.push({
          id: lesson.id,
          kind: "lesson",
          stageId: mod.id,
          label: lesson.name,
          code: lessonCode(lesson),
          href: "#lesson/" + lessonRoute(lesson.id),
          status,
          partial: !complete && anyProgress,
          marks,
          ariaLabel:
            "Lesson: " +
            lesson.name +
            ". " +
            statusLabel(status) +
            ", " +
            lesson.tier +
            (lesson.guided ? " guided lab" : " interactive") +
            ".",
        });
      });

      mod.deviceLabs.forEach((lab) => {
        const complete = labComplete(p, lab);
        const isCurrent = currentTopicId === lab.id;
        const status: RoadmapStatus = isCurrent
          ? "current"
          : complete
            ? "complete"
            : "upcoming";
        branches.push({
          id: lab.id,
          kind: "lab",
          stageId: mod.id,
          label: lab.title,
          href: moduleHref,
          status,
          partial: false,
          ariaLabel:
            "Device lab: " + lab.title + " — " + statusLabel(status) + ".",
        });
      });

      if (mod.id === "m12") {
        const capstoneDone = capstoneChecks.filter((check) =>
          (p.capstone ?? []).includes(check.id),
        ).length;
        const capstoneComplete = capstoneDone === capstoneChecks.length;
        const capstoneStatus: RoadmapStatus =
          currentTopicId === "capstone"
            ? "current"
            : capstoneComplete
              ? "complete"
              : "upcoming";
        branches.push({
          id: "capstone",
          kind: "capstone",
          stageId: mod.id,
          label: capstone.title,
          meta: capstoneDone + "/" + capstoneChecks.length,
          href: moduleHref,
          status: capstoneStatus,
          partial: capstoneDone > 0 && !capstoneComplete,
          ariaLabel:
            "Capstone: " +
            capstone.title +
            ". " +
            capstoneDone +
            " of " +
            capstoneChecks.length +
            " checks complete.",
        });
        const portfolioDone = portfolioItems.filter((item) =>
          portfolioItemComplete(p, item.id),
        ).length;
        const portfolioComplete = portfolioDone === portfolioItems.length;
        const portfolioStatus: RoadmapStatus =
          currentTopicId === portfolio.id
            ? "current"
            : portfolioComplete
              ? "complete"
              : "upcoming";
        branches.push({
          id: portfolio.id,
          kind: "portfolio",
          stageId: mod.id,
          label: portfolio.title,
          meta: portfolioDone + "/" + portfolioItems.length,
          href: "#projects/" + portfolio.id,
          status: portfolioStatus,
          partial: portfolioDone > 0 && !portfolioComplete,
          ariaLabel:
            "Independent portfolio project: " +
            portfolio.title +
            ". " +
            portfolioDone +
            " of " +
            portfolioItems.length +
            " checks complete.",
        });
      }

      if (mod.moduleProject) {
        const project = mod.moduleProject;
        const complete = projectComplete(p, project);
        const isCurrent = currentTopicId === project.id;
        const status: RoadmapStatus = isCurrent
          ? "current"
          : complete
            ? "complete"
            : "upcoming";
        branches.push({
          id: project.id,
          kind: "project",
          stageId: mod.id,
          label: project.title,
          href: "#projects/" + mod.id,
          status,
          partial: false,
          ariaLabel:
            "Module project: " +
            project.title +
            " — " +
            statusLabel(status) +
            ".",
        });
      }

      const gate = gateForModule(mod.id);
      if (gate) {
        const complete = gateComplete(p, gate);
        const isCurrent = currentTopicId === gate.id;
        const status: RoadmapStatus = isCurrent
          ? "current"
          : complete
            ? "complete"
            : "upcoming";
        branches.push({
          id: gate.id,
          kind: "gate",
          stageId: mod.id,
          label: "Mastery gate",
          meta: mod.id.replace(/^m/, "P"),
          href: moduleHref,
          status,
          partial: false,
          ariaLabel:
            "Mastery gate for " + mod.title + " — " + statusLabel(status) + ".",
        });
      }

      if (mod.id === "m12") {
        const issued = Boolean(p.certificate);
        const certStatus: RoadmapStatus =
          currentTopicId === "certificate"
            ? "current"
            : issued
              ? "complete"
              : "upcoming";
        branches.push({
          id: "certificate",
          kind: "certificate",
          stageId: mod.id,
          label: "Certificate",
          meta: issued ? "issued" : "not issued",
          href: "#certificate",
          status: certStatus,
          partial: false,
          ariaLabel:
            "Certificate — " + (issued ? "issued" : "not issued yet") + ".",
        });
      }

      return {
        id: mod.id,
        stageId: mod.id,
        number: mod.number,
        title: mod.title,
        node: moduleNode,
        assessments,
        branches,
      };
    });
    const percent = phaseModules.length
      ? Math.round(
          phaseModules.reduce(
            (sum, item) => sum + (item.node.percent ?? 0),
            0,
          ) / phaseModules.length,
        )
      : 0;
    return {
      id: phase.id,
      number: phase.number,
      title: phase.title,
      summary: phase.description,
      percent,
      modulesDone: phaseModules.filter(
        (item) => item.node.status === "complete",
      ).length,
      modulesCount: phaseModules.length,
      modules: phaseModules,
    };
  });

  const allNodes = flattenPhases(roadmapPhases);
  const nodeIds = new Set(allNodes.map((node) => node.id));
  let focusNodeId: string | null = null;
  if (focus) {
    if (nodeIds.has(focus)) focusNodeId = focus;
    else {
      const lesson = byId(focus);
      if (lesson && nodeIds.has(lesson.id)) focusNodeId = lesson.id;
      else {
        const mod = stageById(focus);
        if (mod && nodeIds.has(mod.id)) focusNodeId = mod.id;
      }
    }
  }
  const currentTopicNode = currentTopicId
    ? (allNodes.find((node) => node.id === currentTopicId) ?? null)
    : null;
  const started = summary.started;
  const cta: RoadmapCta = currentTopicNode
    ? {
        href:
          recentStep?.kind === "lesson"
            ? recentStep.href
            : currentTopicNode.href,
        label: started ? "Continue learning" : "Start learning",
        targetLabel: currentTopicNode.label,
        targetKind: currentTopicNode.kind,
      }
    : {
        href: "#library",
        label: "Review lessons",
        targetLabel: "Lesson library",
        targetKind: "review",
      };

  return {
    phases: roadmapPhases,
    focusNodeId,
    currentModuleId,
    currentTopicId,
    cta,
    stats: {
      lessonsDone: summary.lessonsDone,
      lessonsTotal: summary.lessonsTotal,
      requiredLessonsDone: summary.requiredLessonsDone,
      requiredLessonsTotal: summary.requiredLessonsTotal,
      modulesDone: summary.modulesDone,
      modulesTotal: summary.modulesTotal,
      labsDone: summary.labsDone,
      labsTotal: summary.labsTotal,
      projectsDone: summary.projectsDone,
      projectsTotal: summary.projectsTotal,
      gatesDone: summary.gatesDone,
      gatesTotal: summary.gatesTotal,
      capstoneDone: summary.capstoneDone,
      capstoneTotal: summary.capstoneTotal,
      portfolioDone: summary.portfolioDone,
      portfolioTotal: summary.portfolioTotal,
      allDone: allModulesComplete && Boolean(p.certificate),
    },
  };
}

function flattenPhases(roadmapPhases: RoadmapPhaseModel[]) {
  return roadmapPhases.flatMap((phase) =>
    phase.modules.flatMap((item) => [
      item.node,
      ...item.assessments,
      ...item.branches,
    ]),
  );
}

export function flattenRoadmapNodes(model: RoadmapModel): RoadmapNodeModel[] {
  return flattenPhases(model.phases);
}
