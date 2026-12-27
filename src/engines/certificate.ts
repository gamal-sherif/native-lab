import {
  capstone,
  capstoneIds,
  gateIds,
  labIds,
  moduleProjects,
  portfolioItems,
  projectIds,
  requiredLessons,
  optionalLessons,
  stepIds,
  lessons,
} from "../content/catalog";
import { lessonComplete, lessonPracticeComplete } from "../content/v7/requirements";
import { repairs } from "../content/diagnostics";
import type { CertificateRecord, Progress } from "../storage/progress";

export type CertificateCriterion = {
  id: string;
  label: string;
  detail: string;
  done: number;
  total: number;
  met: boolean;
  href: string;
  selfReported?: boolean;
  /** Advanced full-completion row: shown but not required to issue. */
  fullCompletion?: boolean;
};

function storedFlag(key: string) {
  try {
    return (
      typeof localStorage !== "undefined" &&
      localStorage.getItem(key) === "true"
    );
  } catch {
    return false;
  }
}

export function passedCheckpointIds(p: Progress) {
  const found = new Set(p.checkpoints ?? []);
  for (const id of stepIds)
    if (storedFlag("assessment:passed:" + id)) found.add(id);
  return stepIds.filter((id) => found.has(id));
}

export function solvedRepairIds(p: Progress) {
  const found = new Set(p.repairs ?? []);
  for (const r of repairs)
    if (storedFlag("repair:solved:" + r.id)) found.add(r.id);
  return repairs.filter((r) => found.has(r.id)).map((r) => r.id);
}

/** Practice completed ids (lesson ids) including legacy per-lesson localStorage flags. */
export function solvedPracticeIds(p: Progress) {
  const found = new Set(p.practice ?? []);
  for (const lesson of lessons)
    if (storedFlag("practice:solved:" + lesson.id)) found.add(lesson.id);
  return lessons.filter((lesson) => found.has(lesson.id)).map((l) => l.id);
}

/** certificate criteria plus the advanced full-completion row. */
export function certificateCriteria(p: Progress): CertificateCriterion[] {
  const registered = lessons;
  const required = requiredLessons;
  const optional = optionalLessons;
  const requiredDone = required.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  const practiceDone = required.filter((lesson) =>
    lessonPracticeComplete(p, lesson),
  ).length;
  const labsDone = labIds.filter((id) => (p.labs ?? []).includes(id)).length;
  const projectsDone = projectIds.filter((id) =>
    (p.moduleProjects ?? []).includes(id),
  ).length;
  const gatesDone = gateIds.filter((id) =>
    (p.masteryGates ?? []).includes(id),
  ).length;
  const capstoneDone = capstoneIds.filter((id) =>
    (p.capstone ?? []).includes(id),
  ).length;
  const portfolioDone = portfolioItems.filter((item) =>
    (p.portfolio ?? []).includes(item.id),
  ).length;
  const optionalDone = optional.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  void registered;
  return [
    {
      id: "lessons",
      label: "Required lessons",
      detail: `${requiredDone} of ${required.length} required lessons complete`,
      done: requiredDone,
      total: required.length,
      met: requiredDone === required.length,
      href: "#path",
    },
    {
      id: "practice",
      label: "Required practice",
      detail: `${practiceDone} of ${required.length} required lesson practices complete`,
      done: practiceDone,
      total: required.length,
      met: practiceDone === required.length,
      href: "#path",
      selfReported: true,
    },
    {
      id: "labs",
      label: "Android device labs",
      detail: `${labsDone} of ${labIds.length} device labs checked on Android`,
      done: labsDone,
      total: labIds.length,
      met: labsDone === labIds.length,
      href: "#path",
      selfReported: true,
    },
    {
      id: "projects",
      label: "Module projects",
      detail: `${projectsDone} of ${moduleProjects.length} module projects completed`,
      done: projectsDone,
      total: moduleProjects.length,
      met: projectsDone === moduleProjects.length,
      href: "#projects",
      selfReported: true,
    },
    {
      id: "gates",
      label: "Mastery gates",
      detail: `${gatesDone} of ${gateIds.length} mastery gates passed`,
      done: gatesDone,
      total: gateIds.length,
      met: gatesDone === gateIds.length,
      href: "#path",
      selfReported: true,
    },
    {
      id: "capstone",
      label: "Capstone checks",
      detail: `${capstoneDone} of ${capstoneIds.length} ${capstone.title} checks confirmed`,
      done: capstoneDone,
      total: capstoneIds.length,
      met: capstoneDone === capstoneIds.length,
      href: "#path/m12",
      selfReported: true,
    },
    {
      id: "portfolio",
      label: "Independent portfolio project",
      detail: `${portfolioDone} of ${portfolioItems.length} portfolio deliverables and criteria checked`,
      done: portfolioDone,
      total: portfolioItems.length,
      met: portfolioDone === portfolioItems.length,
      href: "#projects/portfolio-independent",
      selfReported: true,
    },
    {
      id: "advanced",
      label: "Advanced lessons (full completion)",
      detail: `${optionalDone} of ${optional.length} optional advanced lessons complete`,
      done: optionalDone,
      total: optional.length,
      met: optionalDone === optional.length,
      href: "#library",
      fullCompletion: true,
    },
  ];
}

export function certificateReady(p: Progress) {
  return certificateCriteria(p)
    .filter((criterion) => !criterion.fullCompletion)
    .every((criterion) => criterion.met);
}

export function normaliseLearnerName(raw: string) {
  return raw.trim().replace(/\s+/g, " ").slice(0, 80);
}

export function validLearnerName(raw: string) {
  const name = normaliseLearnerName(raw);
  return name.length > 0 && name.length <= 80;
}

export function newCredentialId(date = new Date(), rng = Math.random) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++)
    code += alphabet[Math.floor(rng() * alphabet.length)];
  return "NL-" + date.getUTCFullYear() + "-" + code;
}

export function makeCertificate(
  p: Progress,
  rawName: string,
  date = new Date(),
  rng = Math.random,
): CertificateRecord {
  if (!certificateReady(p))
    throw Error("Complete every certificate requirement first.");
  const name = normaliseLearnerName(rawName);
  if (!validLearnerName(name))
    throw Error("Enter the name that should appear on the certificate.");
  const criteria = certificateCriteria(p).filter((c) => !c.fullCompletion);
  const byIdCriteria = new Map(criteria.map((c) => [c.id, c]));
  const checkpoints = passedCheckpointIds(p);
  const solved = solvedRepairIds(p);
  return {
    id: newCredentialId(date, rng),
    name,
    issuedAt: date.toISOString(),
    examScore: p.exam.best,
    summary: {
      // Legacy-compatible base fields remain present for backups and previews.
      quizzes: lessons.filter(
        (lesson) => !lesson.guided && p.passed.includes(lesson.id),
      ).length,
      checkpoints: checkpoints.length,
      repairs: solved.length,
      labs: byIdCriteria.get("labs")?.done ?? 0,
      capstone: byIdCriteria.get("capstone")?.done ?? 0,
      practice: byIdCriteria.get("practice")?.done ?? 0,
      v7: 1,
      lessons: byIdCriteria.get("lessons")?.done ?? 0,
      lessonsTotal: byIdCriteria.get("lessons")?.total ?? requiredLessons.length,
      moduleProjects: byIdCriteria.get("projects")?.done ?? 0,
      projectsTotal: byIdCriteria.get("projects")?.total ?? projectIds.length,
      masteryGates: byIdCriteria.get("gates")?.done ?? 0,
      gatesTotal: byIdCriteria.get("gates")?.total ?? gateIds.length,
      portfolio: byIdCriteria.get("portfolio")?.done ?? 0,
      portfolioTotal: byIdCriteria.get("portfolio")?.total ?? portfolioItems.length,
      labsTotal: labIds.length,
      capstoneTotal: capstoneIds.length,
    },
  };
}

export function formatCertificateDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
