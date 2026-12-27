import { isTerminal } from "../engines/terminals";
import { validateLearning, type LearningState } from "../engines/learningState";
import { validateWorkspace, WORKSPACE_KEY } from "../engines/workspaceFiles";
import { useState, useEffect } from "react";
import {
  byId,
  projects,
  stepIds,
  labIds,
  capstoneIds,
  projectIds,
  gateIds,
  portfolioItemIds,
  legacyIdMap,
} from "../content/catalog";
import { repairs } from "../content/diagnostics";

export const key = "native2:progress";

export type ExamRecord = {
  attempts: number;
  best: number;
  passed: boolean;
  lastScore: number;
  lastAt: string;
  passedAt?: string;
};

export type CertificateSummary = {
  quizzes: number;
  checkpoints: number;
  repairs: number;
  labs: number;
  capstone: number;
  practice?: number;
  v7?: number;
  lessons?: number;
  lessonsTotal?: number;
  moduleProjects?: number;
  projectsTotal?: number;
  masteryGates?: number;
  gatesTotal?: number;
  portfolio?: number;
  portfolioTotal?: number;
  labsTotal?: number;
  capstoneTotal?: number;
};

export type CertificateRecord = {
  id: string;
  name: string;
  issuedAt: string;
  examScore: number;
  summary: CertificateSummary;
};

export type QuizAttempt = { correct: number; wrong: number; last: boolean };

export type Progress = {
  version: 3;
  done: string[];
  completed: string[];
  saved: string[];
  notes: Record<string, string>;
  last: string;
  steps: Record<number, number>;
  passed: string[];
  dates: string[];
  attempts?: Record<string, QuizAttempt>;
  name: string;
  labs: string[];
  capstone: string[];
  checkpoints: string[];
  repairs: string[];
  practice: string[];
  moduleProjects: string[];
  masteryGates: string[];
  portfolio: string[];
  exam: ExamRecord;
  certificate?: CertificateRecord;
  learning?: LearningState;
};

export const emptyExam: ExamRecord = {
  attempts: 0,
  best: 0,
  passed: false,
  lastScore: 0,
  lastAt: "",
};

const LEGACY_LAB_MAP: Record<string, string> = {
  "start.hello-phone": "m01-lab01",
  "todo.device": "m05-lab01",
  "login.device": "m05-lab02",
  "notes.device": "m05-lab03",
  "movies.device": "m06-lab01",
  "weather.device": "m08-lab01",
  "chat.device": "m08-lab02",
};

const LEGACY_CAPSTONE_MAP: Record<string, string> = {
  "capstone.screens": "check-01",
  "capstone.navigation": "check-02",
  "capstone.forms": "check-03",
  "capstone.list": "check-04",
  "capstone.persist": "check-05",
  "capstone.states": "check-06",
  "capstone.a11y": "check-07",
  "capstone.device": "check-08",
  "capstone.code": "check-09",
};

function emptyProgress(): Progress {
  return {
    version: 3,
    done: [],
    completed: [],
    saved: [],
    notes: {},
    last: "",
    steps: {},
    passed: [],
    dates: [],
    attempts: {},
    name: "",
    labs: [],
    capstone: [],
    checkpoints: [],
    repairs: [],
    practice: [],
    moduleProjects: [],
    masteryGates: [],
    portfolio: [],
    exam: { ...emptyExam },
  };
}

function legacyLessonId(value: unknown): string | undefined {
  const numeric = typeof value === "string" ? Number(value) : value;
  if (typeof numeric !== "number" || !Number.isFinite(numeric))
    return undefined;
  return legacyIdMap.get(numeric);
}

function remapLegacyIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const mapped: string[] = [];
  for (const item of value) {
    const id =
      typeof item === "number"
        ? legacyIdMap.get(item)
        : typeof item === "string"
          ? (byId(item)?.id ?? legacyLessonId(item))
          : undefined;
    if (id) mapped.push(id);
  }
  return [...new Set(mapped)];
}

function remapLegacyRecord<T>(
  value: unknown,
  mapper: (key: string) => string | undefined,
): Record<string, T> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(value as Record<string, T>)) {
    const mapped = mapper(k);
    if (mapped) out[mapped] = v;
  }
  return out;
}

function normalizeExam(raw: unknown): ExamRecord {
  if (!raw || typeof raw !== "object") return { ...emptyExam };
  const r = raw as Partial<ExamRecord>;
  return {
    attempts: Number.isFinite(r.attempts) ? Number(r.attempts) : 0,
    best: Number.isFinite(r.best) ? Number(r.best) : 0,
    passed: Boolean(r.passed),
    lastScore: Number.isFinite(r.lastScore) ? Number(r.lastScore) : 0,
    lastAt: typeof r.lastAt === "string" ? r.lastAt : "",
    ...(typeof r.passedAt === "string" && r.passedAt
      ? { passedAt: r.passedAt }
      : {}),
  };
}

/** Upgrade a v2 (legacy numeric-id) progress record to v3 string ids. */
export function upgradeV2(raw: any): Progress {
  const base = emptyProgress();
  const mapLab = (id: unknown) =>
    typeof id === "string"
      ? (LEGACY_LAB_MAP[id] ?? (labIds.includes(id) ? id : undefined))
      : undefined;
  const mapCheck = (id: unknown) =>
    typeof id === "string"
      ? (LEGACY_CAPSTONE_MAP[id] ?? (capstoneIds.includes(id) ? id : undefined))
      : undefined;
  const legacyNotes = remapLegacyRecord<string>(raw?.notes, (k) =>
    legacyLessonId(k),
  );
  const legacyAttempts = remapLegacyRecord<QuizAttempt>(raw?.attempts, (k) =>
    legacyLessonId(k),
  );
  return {
    ...base,
    name: typeof raw?.name === "string" ? raw.name.trim() : "",
    done: remapLegacyIds(raw?.done),
    completed: Array.isArray(raw?.completed)
      ? ([
          ...new Set(
            (raw.completed as unknown[]).filter(
              (s): s is string => typeof s === "string",
            ),
          ),
        ] as string[])
      : [],
    saved: remapLegacyIds(raw?.saved),
    notes: legacyNotes,
    last: legacyLessonId(raw?.last) ?? "",
    steps:
      raw?.steps && typeof raw.steps === "object" && !Array.isArray(raw.steps)
        ? (raw.steps as Record<number, number>)
        : {},
    passed: remapLegacyIds(raw?.passed),
    dates: Array.isArray(raw?.dates)
      ? ([
          ...new Set(
            (raw.dates as unknown[]).filter(
              (s): s is string => typeof s === "string",
            ),
          ),
        ] as string[])
      : [],
    attempts: legacyAttempts,
    labs: Array.isArray(raw?.labs)
      ? [...new Set(raw.labs.map(mapLab).filter(Boolean) as string[])]
      : [],
    capstone: Array.isArray(raw?.capstone)
      ? [...new Set(raw.capstone.map(mapCheck).filter(Boolean) as string[])]
      : [],
    checkpoints: Array.isArray(raw?.checkpoints)
      ? (raw.checkpoints as unknown[]).filter(
          (s): s is string => typeof s === "string",
        )
      : [],
    repairs: Array.isArray(raw?.repairs)
      ? (raw.repairs as unknown[]).filter(
          (s): s is string => typeof s === "string",
        )
      : [],
    practice: remapLegacyIds(raw?.practice),
    moduleProjects: Array.isArray(raw?.moduleProjects)
      ? ([
          ...new Set(
            (raw.moduleProjects as unknown[]).filter(
              (s): s is string => typeof s === "string",
            ),
          ),
        ] as string[])
      : [],
    masteryGates: Array.isArray(raw?.masteryGates)
      ? ([
          ...new Set(
            (raw.masteryGates as unknown[]).filter(
              (s): s is string => typeof s === "string",
            ),
          ),
        ] as string[])
      : [],
    portfolio: Array.isArray(raw?.portfolio)
      ? ([
          ...new Set(
            (raw.portfolio as unknown[]).filter(
              (s): s is string => typeof s === "string",
            ),
          ),
        ] as string[])
      : [],
    exam: normalizeExam(raw?.exam),
    ...(raw?.certificate ? { certificate: raw.certificate } : {}),
  };
}

export function migrate(read: (key: string) => any): Progress {
  const raw: number[] = read("progress") || [];
  const oldSteps = [
    "todo.capture",
    "todo.add",
    "todo.toggle",
    "todo.filter",
    "todo.persist",
  ];
  const oldWeather = [
    "weather.card",
    "weather.search",
    "weather.request",
    "weather.retry",
  ];
  const base = emptyProgress();
  return {
    ...base,
    done: [...new Set(raw.map(legacyLessonId).filter(Boolean) as string[])],
    completed: raw
      .map((i) => (i >= 110 ? oldWeather[i - 110] : oldSteps[i - 100]))
      .filter(Boolean),
    saved: [
      ...new Set(
        (read("saved") || []).map(legacyLessonId).filter(Boolean) as string[],
      ),
    ],
    last: legacyLessonId(read("last") || 0) ?? "",
    notes: remapLegacyRecord<string>(read("notes") || {}, (k) =>
      legacyLessonId(k),
    ),
    steps: read("steps") || {},
    passed: [],
    dates: [],
    name: "",
    labs: [],
    capstone: [],
    checkpoints: [],
    repairs: [],
    practice: [],
    moduleProjects: [],
    masteryGates: [],
    portfolio: [],
    exam: { ...emptyExam },
  };
}

function stringList(
  value: unknown,
  valid: string[],
  label: string,
  optional = true,
): string[] {
  if (value === undefined && optional) return [];
  if (!Array.isArray(value) || !value.every((x) => typeof x === "string"))
    throw Error("Invalid " + label + " in backup.");
  const allowed = new Set(valid);
  const unknown = value.find((x) => !allowed.has(x));
  if (unknown !== undefined) throw Error("Unknown " + label + ": " + unknown);
  return [...new Set(value)];
}

export function validate(input: any): Progress {
  let p = input;
  if (p?.version === 2) p = upgradeV2(p);
  if (!p || typeof p !== "object" || p.version !== 3)
    throw Error("Choose a valid Native Lab backup.");
  if (
    !Array.isArray(p.done) ||
    !p.done.every((id: unknown) => typeof id === "string" && byId(id))
  )
    throw Error("Invalid completed lessons in backup.");
  if (
    !Array.isArray(p.passed) ||
    !p.passed.every((id: unknown) => typeof id === "string" && byId(id))
  )
    throw Error("Invalid quiz passes in backup.");
  if (
    !Array.isArray(p.saved) ||
    !p.saved.every((id: unknown) => typeof id === "string" && byId(id))
  )
    throw Error("Invalid bookmarks in backup.");
  const done = [...new Set<string>(p.done)];
  const passed = [...new Set<string>(p.passed)];
  const saved = [...new Set<string>(p.saved)];
  if (
    !Array.isArray(p.practice) ||
    !p.practice.every((id: unknown) => typeof id === "string" && byId(id))
  )
    throw Error("Invalid code practice in backup.");
  const practicedLessons: string[] = [...new Set<string>(p.practice)];
  if (
    !Array.isArray(p.completed) ||
    !p.completed.every((s: unknown) => stepIds.includes(s as string))
  )
    throw Error("Invalid project checkpoints in backup.");
  if (
    !Array.isArray(p.dates) ||
    !p.dates.every(
      (d: unknown) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d),
    )
  )
    throw Error("Invalid activity dates in backup.");
  if (!(p.last === "" || (typeof p.last === "string" && byId(p.last))))
    throw Error("Invalid last lesson in backup.");
  if (!p.notes || typeof p.notes !== "object" || Array.isArray(p.notes))
    throw Error("Invalid notes in backup.");
  for (const [id, note] of Object.entries(p.notes)) {
    if (!byId(id) || typeof note !== "string")
      throw Error("Invalid notes in backup.");
  }
  if (!p.steps || typeof p.steps !== "object" || Array.isArray(p.steps))
    throw Error("Invalid project steps in backup.");
  for (const [project, step] of Object.entries(p.steps)) {
    if (
      !Number.isInteger(Number(project)) ||
      !Number.isInteger(step) ||
      !projects[Number(project)]?.steps[Number(step)]
    )
      throw Error("Invalid project steps in backup.");
  }
  const name = p.name === undefined ? "" : p.name.trim();
  if (typeof name !== "string" || name.length > 80)
    throw Error("Invalid learner name in backup.");
  const labs = stringList(p.labs, labIds, "device labs");
  const capstone = stringList(p.capstone, capstoneIds, "capstone checks");
  const checkpoints = stringList(p.checkpoints, stepIds, "project checkpoints");
  const repairIds = repairs.map((r) => r.id);
  const solvedRepairs = stringList(p.repairs, repairIds, "repair exercises");
  const moduleProjects = stringList(
    p.moduleProjects,
    projectIds,
    "module projects",
  );
  const masteryGates = stringList(p.masteryGates, gateIds, "mastery gates");
  const portfolio = stringList(
    p.portfolio,
    portfolioItemIds,
    "portfolio checklist",
  );
  const rawExam = p.exam ?? emptyExam;
  if (
    !rawExam ||
    typeof rawExam !== "object" ||
    !Number.isSafeInteger(rawExam.attempts) ||
    rawExam.attempts < 0 ||
    typeof rawExam.best !== "number" ||
    !Number.isFinite(rawExam.best) ||
    rawExam.best < 0 ||
    rawExam.best > 100 ||
    typeof rawExam.passed !== "boolean" ||
    typeof rawExam.lastScore !== "number" ||
    !Number.isFinite(rawExam.lastScore) ||
    rawExam.lastScore < 0 ||
    rawExam.lastScore > 100 ||
    typeof rawExam.lastAt !== "string" ||
    (rawExam.passedAt !== undefined && typeof rawExam.passedAt !== "string")
  )
    throw Error("Invalid exam record in backup.");
  const rawCertificate = p.certificate;
  let certificate: CertificateRecord | undefined;
  if (rawCertificate !== undefined) {
    const c = rawCertificate;
    const s = c?.summary;
    const isCount = (n: unknown) =>
      Number.isSafeInteger(n) && (n as number) >= 0;
    if (
      !c ||
      typeof c !== "object" ||
      typeof c.id !== "string" ||
      !c.id ||
      typeof c.name !== "string" ||
      !c.name.trim() ||
      typeof c.issuedAt !== "string" ||
      typeof c.examScore !== "number" ||
      !Number.isFinite(c.examScore) ||
      !s ||
      typeof s !== "object" ||
      ![s.quizzes, s.checkpoints, s.repairs, s.labs, s.capstone].every(
        isCount,
      ) ||
      !(s.practice === undefined || isCount(s.practice)) ||
      ![
        s.v7,
        s.lessons,
        s.lessonsTotal,
        s.moduleProjects,
        s.projectsTotal,
        s.masteryGates,
        s.gatesTotal,
        s.portfolio,
        s.portfolioTotal,
        s.labsTotal,
        s.capstoneTotal,
      ].every((value) => value === undefined || isCount(value))
    )
      throw Error("Invalid certificate record in backup.");
    certificate = {
      id: c.id,
      name: c.name,
      issuedAt: c.issuedAt,
      examScore: c.examScore,
      summary: {
        quizzes: s.quizzes,
        checkpoints: s.checkpoints,
        repairs: s.repairs,
        labs: s.labs,
        capstone: s.capstone,
        practice: s.practice ?? 0,
        ...(s.v7 !== undefined ? { v7: s.v7 } : {}),
        ...(s.lessons !== undefined ? { lessons: s.lessons } : {}),
        ...(s.lessonsTotal !== undefined
          ? { lessonsTotal: s.lessonsTotal }
          : {}),
        ...(s.moduleProjects !== undefined
          ? { moduleProjects: s.moduleProjects }
          : {}),
        ...(s.projectsTotal !== undefined
          ? { projectsTotal: s.projectsTotal }
          : {}),
        ...(s.masteryGates !== undefined
          ? { masteryGates: s.masteryGates }
          : {}),
        ...(s.gatesTotal !== undefined ? { gatesTotal: s.gatesTotal } : {}),
        ...(s.portfolio !== undefined ? { portfolio: s.portfolio } : {}),
        ...(s.portfolioTotal !== undefined
          ? { portfolioTotal: s.portfolioTotal }
          : {}),
        ...(s.labsTotal !== undefined ? { labsTotal: s.labsTotal } : {}),
        ...(s.capstoneTotal !== undefined
          ? { capstoneTotal: s.capstoneTotal }
          : {}),
      },
    };
  }
  return {
    version: 3,
    done,
    completed: [...new Set<string>(p.completed as string[])],
    saved,
    notes: p.notes as Record<string, string>,
    last: p.last as string,
    steps: p.steps as Record<number, number>,
    passed,
    dates: [...new Set<string>(p.dates as string[])],
    attempts: Object.fromEntries(
      Object.entries((p.attempts || {}) as Record<string, QuizAttempt>).filter(
        ([id, a]) =>
          Boolean(byId(id)) &&
          a &&
          Number.isSafeInteger((a as QuizAttempt).correct) &&
          (a as QuizAttempt).correct >= 0 &&
          Number.isSafeInteger((a as QuizAttempt).wrong) &&
          (a as QuizAttempt).wrong >= 0 &&
          typeof (a as QuizAttempt).last === "boolean",
      ),
    ),
    name,
    labs,
    capstone,
    checkpoints,
    repairs: solvedRepairs,
    practice: practicedLessons,
    moduleProjects,
    masteryGates,
    portfolio,
    exam: {
      attempts: rawExam.attempts,
      best: rawExam.best,
      passed: rawExam.passed,
      lastScore: rawExam.lastScore,
      lastAt: rawExam.lastAt,
      ...(rawExam.passedAt ? { passedAt: rawExam.passedAt } : {}),
    },
    ...(certificate ? { certificate } : {}),
    ...(p.learning !== undefined
      ? { learning: validateLearning(p.learning) }
      : {}),
  };
}

export function useProgress() {
  const [error, problem] = useState("");
  const [p, set] = useState<Progress>(() => {
    try {
      const raw = localStorage.getItem(key);
      return validate(
        raw
          ? JSON.parse(raw)
          : migrate((k) =>
              JSON.parse(localStorage.getItem("native1:" + k) || "null"),
            ),
      );
    } catch {
      problem("Could not read saved progress. Import a backup to restore it.");
      return emptyProgress();
    }
  });
  useEffect(() => {
    if (error) return;
    try {
      localStorage.setItem(key, JSON.stringify(p));
    } catch {
      problem("Changes are temporary. Export a backup before leaving.");
    }
  }, [p, error]);
  return {
    p,
    set,
    error,
    restore: (data: Progress) => {
      set(validate(data));
      problem("");
    },
  };
}

type WorkspaceBackup = {
  format: "native-lab-workspace";
  version: 1;
  progress: Progress;
  drafts: Record<string, string>;
};

const lessonEntry = (k: string) =>
  /^(?:explain|android-try|flashcards):([a-z0-9-]+)$/.exec(k);

function validCardSchedule(raw: string) {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return false;
    return Object.entries(parsed).every(([card, value]) => {
      if (!/^[0-3]$/.test(card) || !value || typeof value !== "object")
        return false;
      const r = value as { box?: unknown; due?: unknown; reviews?: unknown };
      return (
        typeof r.box === "number" &&
        Number.isInteger(r.box) &&
        r.box >= 0 &&
        r.box <= 4 &&
        typeof r.due === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(r.due) &&
        typeof r.reviews === "number" &&
        Number.isInteger(r.reviews) &&
        r.reviews >= 0
      );
    });
  } catch {
    return false;
  }
}

const allowed = (k: string) => {
  const entry = lessonEntry(k);
  if (entry) return Boolean(byId(entry[1]));
  return /^(authored-lab:[a-z0-9-]+|project-evidence:[a-z0-9-]+|lab-draft:[a-zA-Z0-9_.:-]+|rounds:[a-z0-9-]+|repair:(?:draft|solved):[a-z0-9-]+|assessment:passed:[a-z0-9.]+|practice:(?:lesson|solved):[a-z0-9-]+|native1:(?:theme|terminal|language|labLanguage|uiFont|bodyFont|monoFont|uiSize|readingSize|codeSize)|projectMode)$/.test(
    k,
  );
};

export function makeBackup(
  progress: Progress,
  store: Storage,
): WorkspaceBackup {
  const drafts: Record<string, string> = {};
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k && allowed(k)) {
      const value = store.getItem(k);
      if (value !== null) drafts[k] = value;
    }
  }
  return {
    format: "native-lab-workspace",
    version: 1,
    progress: validate(progress),
    drafts,
  };
}

export function readBackup(raw: any): WorkspaceBackup {
  if (raw?.format !== "native-lab-workspace")
    return {
      format: "native-lab-workspace",
      version: 1,
      progress: validate(raw),
      drafts: {},
    };
  if (
    raw.version !== 1 ||
    !raw.drafts ||
    Array.isArray(raw.drafts) ||
    typeof raw.drafts !== "object"
  )
    throw Error("Invalid workspace backup");
  const drafts: Record<string, string> = {};
  let size = 0;
  for (const [k, v] of Object.entries(raw.drafts)) {
    if (!allowed(k) || typeof v !== "string" || v.length > 300000)
      throw Error("Invalid backup entry");
    size += v.length;
    if (size > 5500000) throw Error("Backup too large");
    if (k === WORKSPACE_KEY) validateWorkspace(JSON.parse(v));
    if (k.startsWith("lab-draft:studio-")) {
      const files = validateWorkspace(JSON.parse(v));
      if (
        !["tasks", "expenses", "notes", "habits", "catalog", "quiz"].includes(
          k.slice("lab-draft:studio-".length),
        ) ||
        !Object.hasOwn(files, "logic/apply.ts")
      )
        throw Error("Invalid studio draft");
    }
    if (k.startsWith("authored-lab:")) {
      const parsed = JSON.parse(v);
      if (
        !parsed ||
        typeof parsed !== "object" ||
        Array.isArray(parsed) ||
        !Number.isInteger(parsed.done) ||
        !Number.isInteger(parsed.total) ||
        parsed.done < 0 ||
        parsed.total <= 0 ||
        parsed.done > parsed.total
      )
        throw Error("Invalid authored lab progress");
    }
    if (k.startsWith("project-evidence:")) {
      const parsed = JSON.parse(v);
      if (
        !Array.isArray(parsed) ||
        parsed.some((item) => typeof item !== "string")
      )
        throw Error("Invalid project evidence");
    }
    if (k.startsWith("rounds:")) {
      const a = JSON.parse(v);
      if (
        !Array.isArray(a) ||
        a.some((x) => !Number.isInteger(x) || x < 1 || x > 8)
      )
        throw Error("Invalid practice history");
    }
    if (k === "native1:terminal" && !isTerminal(JSON.parse(v))) throw Error("Invalid terminal preference");
    if (k === "native1:theme" && !["dark", "light"].includes(JSON.parse(v)))
      throw Error("Invalid theme");
    if (k === "native1:labLanguage" && !["en", "ar"].includes(v))
      throw Error("Invalid lesson language");
    if (k === "native1:language" && !["en", "ar"].includes(JSON.parse(v)))
      throw Error("Invalid language");
    if (
      k === "native1:uiFont" &&
      !["vt323", "geist", "silkscreen", "inter", "mono"].includes(JSON.parse(v))
    )
      throw Error("Invalid interface font");
    if (k === "native1:bodyFont" && !["inter", "plex"].includes(JSON.parse(v)))
      throw Error("Invalid reading font");
    if (k === "native1:monoFont" && JSON.parse(v) !== "jetbrains")
      throw Error("Invalid code font");
    const validSizes = ["compact", "standard", "large", "xlarge"];
    if (
      ["native1:uiSize", "native1:readingSize", "native1:codeSize"].includes(
        k,
      ) &&
      !validSizes.includes(JSON.parse(v))
    )
      throw Error("Invalid font size");
    if (
      (k.startsWith("repair:solved:") ||
        k.startsWith("assessment:passed:") ||
        k.startsWith("practice:solved:")) &&
      v !== "true"
    )
      throw Error("Invalid repair history");
    if (k.startsWith("android-try:") && v !== "true" && v !== "false")
      throw Error("Invalid Android self-check");
    if (k.startsWith("explain:") && v.length > 20000)
      throw Error("Invalid explanation draft");
    if (k.startsWith("flashcards:") && !validCardSchedule(v))
      throw Error("Invalid flashcard schedule");
    drafts[k] = v;
  }
  return {
    format: "native-lab-workspace",
    version: 1,
    progress: validate(raw.progress),
    drafts,
  };
}

export function restoreDrafts(data: WorkspaceBackup, store: Storage) {
  const previous: Record<string, string | null> = {};
  const written: string[] = [];
  try {
    for (const [k, v] of Object.entries(data.drafts)) {
      previous[k] = store.getItem(k);
      store.setItem(k, v);
      written.push(k);
    }
    store.setItem(key, JSON.stringify(data.progress));
  } catch (e) {
    for (const k of written.reverse()) {
      const old = previous[k];
      if (old === null) store.removeItem(k);
      else store.setItem(k, old);
    }
    throw e;
  }
}

export function Backup({
  value,
  restore,
}: {
  value: Progress;
  restore: (p: Progress) => void;
}) {
  const [msg, M] = useState(""),
    [pending, P] = useState<WorkspaceBackup>();
  return (
    <div className="stack">
      <button
        className="sub"
        onClick={() => {
          const a = document.createElement("a");
          let data: WorkspaceBackup;
          try {
            data = makeBackup(value, localStorage);
            M("");
          } catch {
            data = {
              format: "native-lab-workspace",
              version: 1,
              progress: value,
              drafts: {},
            };
            M(
              "Storage is unavailable. Export includes progress and notes only.",
            );
          }
          a.href = URL.createObjectURL(
            new Blob([JSON.stringify(data, null, 2)], {
              type: "application/json",
            }),
          );
          a.download = "native-lab-workspace.json";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        }}
      >
        Export full workspace backup
      </button>
      <label>
        Import backup
        <input
          type="file"
          accept=".json"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            P(undefined);
            M("");
            if (f)
              try {
                if (f.size > 6000000) throw Error();
                P(readBackup(JSON.parse(await f.text())));
              } catch {
                M("Invalid backup. No changes made.");
              }
          }}
        />
      </label>
      {pending && (
        <>
          <span>
            Replace local progress and restore included drafts, settings and
            practice history ({pending.progress.done.length} lessons,{" "}
            {Object.keys(pending.drafts).length} local entries)?
          </span>
          <div className="flex">
            <button
              className="primary"
              onClick={() => {
                try {
                  restoreDrafts(pending, localStorage);
                  restore(pending.progress);
                  P(undefined);
                  M(
                    "Backup restored. Reload the page to apply restored preferences.",
                  );
                } catch {
                  M(
                    "Could not restore local entries. Free browser storage and try again.",
                  );
                }
              }}
            >
              Restore
            </button>
            <button className="sub" onClick={() => P(undefined)}>
              Cancel
            </button>
          </div>
        </>
      )}
      <small role="status">{msg}</small>
    </div>
  );
}
