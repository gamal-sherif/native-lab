import type { TerminalId } from "./terminals";
import { labData } from "../content/labData";
import { deeperLabs } from "../content/deeperLabs";
import {
  byId,
  lessons,
  modules,
  prerequisites,
  lessonRoute,
  type Lesson,
} from "../content/catalog";
import {
  lessonComplete,
  quizPassed,
  lessonPracticeComplete,
} from "../content/v7/requirements";
import type { Progress } from "../storage/progress";
import { buildExamBank, type ExamQuestion } from "./exam";
import {
  addDays,
  dateKey,
  emptyLearning,
  type LearningState,
  type StudyPreferences,
  type StudyPlan,
  type PlanItem,
  type PlanKind,
} from "./learningState";

export type Mastery = {
  lesson: Lesson;
  score: number;
  started: boolean;
  due: boolean;
  dueDate?: string;
  status: "unstarted" | "developing" | "retained" | "revisit";
  reason: "new" | "missed" | "scheduled" | "practice" | "recall" | "ready";
};

/** An evidence-based learning estimate, not a grade or certificate. Review history can decline after a miss. */
export function lessonMastery(
  p: Progress,
  lesson: Lesson,
  today = dateKey(),
): Mastery {
  const id = lesson.id;
  const revision = p.learning?.revisions[id];
  const attempt = p.attempts?.[id];
  const done = lessonComplete(p, lesson);
  const passed = quizPassed(p, lesson);
  const practice = lessonPracticeComplete(p, lesson);
  const started =
    done ||
    passed ||
    practice ||
    Boolean(attempt && attempt.correct + attempt.wrong) ||
    !!revision ||
    !!p.learning?.touched[id] ||
    p.last === id;
  const quiz =
    attempt && attempt.correct + attempt.wrong > 0
      ? Math.round(
          30 *
            (attempt.correct / (attempt.correct + attempt.wrong)) *
            (attempt.last ? 1 : 0.5),
        )
      : passed
        ? 30
        : 0;
  const recall = revision
    ? Math.min(20, (revision.last ? 8 : 0) + revision.streak * 4)
    : 0;
  const score = (done ? 15 : 0) + quiz + (practice ? 35 : 0) + recall;
  const missed = revision ? !revision.last : attempt?.last === false;
  const touched = p.learning?.touched[id];
  const dueDate =
    revision?.due ??
    (started && (passed || done || attempt)
      ? missed
        ? today
        : touched
          ? addDays(touched, 1)
          : today
      : undefined);
  const due = !!dueDate && dueDate <= today;
  return {
    lesson,
    score,
    started,
    due,
    dueDate,
    status: !started
      ? "unstarted"
      : missed || due
        ? "revisit"
        : score >= 80 && revision?.last
          ? "retained"
          : "developing",
    reason: missed
      ? "missed"
      : due
        ? "scheduled"
        : !started
          ? "new"
          : !practice
            ? "practice"
            : !revision
              ? "recall"
              : "ready",
  };
}

export function masterySummary(p: Progress, today = dateKey()) {
  const rows = lessons.map((l) => lessonMastery(p, l, today));
  const byModule = modules
    .filter((m) => m.lessons.length)
    .map((m) => {
      const all = rows.filter(
        (row) => row.lesson.moduleId === m.id && row.lesson.required,
      );
      const total = all.length;
      const started = all.filter((x) => x.started).length;
      return {
        module: m,
        score: total
          ? Math.round(all.reduce((n, r) => n + r.score, 0) / total)
          : 0,
        total,
        started,
        retained: all.filter((x) => x.status === "retained").length,
        due: all.filter((x) => x.due).length,
        needsWork: all.filter((x) => x.status === "revisit").length,
      };
    });
  const due = rows
    .filter((x) => x.due)
    .sort(
      (a, b) =>
        Number(b.reason === "missed") - Number(a.reason === "missed") ||
        a.score - b.score ||
        (a.dueDate ?? "").localeCompare(b.dueDate ?? "") ||
        a.lesson.index - b.lesson.index,
    );
  const weak = rows
    .filter((r) => r.started && !r.due && r.score < 65)
    .sort((a, b) => a.score - b.score || a.lesson.index - b.lesson.index);
  return {
    rows,
    byModule,
    due,
    weak,
    retained: rows.filter((x) => x.status === "retained").length,
    started: rows.filter((r) => r.started).length,
  };
}

export function recordRevision(
  state: LearningState | undefined,
  question: ExamQuestion,
  correct: boolean,
  today = dateKey(),
): LearningState {
  const lesson = byId(question.refId);
  if (!lesson) return state ?? emptyLearning();
  const base = state ?? emptyLearning();
  const prev = base.revisions[lesson.id];
  const streak = correct ? Math.min(100000, (prev?.streak ?? 0) + 1) : 0;
  const intervals = lesson.reviewScheduleDays
    .filter((n) => Number.isInteger(n) && n > 0 && n <= 365)
    .sort((a, b) => a - b);
  const schedule = intervals.length ? intervals : [1, 3, 7, 14, 30];
  const days = correct
    ? schedule[Math.min(streak - 1, schedule.length - 1)]
    : 0;
  return {
    ...base,
    revisions: {
      ...base.revisions,
      [lesson.id]: {
        correct: Math.min(100000, (prev?.correct ?? 0) + Number(correct)),
        wrong: Math.min(100000, (prev?.wrong ?? 0) + Number(!correct)),
        streak,
        last: correct,
        reviewedAt: today,
        due: addDays(today, days),
        question: question.id,
      },
    },
  };
}

function eligible(p: Progress, l: Lesson) {
  return (
    l.required &&
    (prerequisites[l.id] ?? []).every((id) => {
      const pre = byId(id);
      return !pre || lessonComplete(p, pre);
    })
  );
}

export type Difficulty = "recall" | "apply" | "debug";
export type AdaptiveQuestion = {
  question: ExamQuestion;
  difficulty: Difficulty;
  requested: Difficulty;
  reason: Mastery["reason"];
};
const levelOf = (q: ExamQuestion): Difficulty =>
  q.id.startsWith("model-output:")
    ? "apply"
    : q.source === "case"
      ? "debug"
      : q.source === "legacy-drill"
        ? "apply"
        : "recall";
const order: Difficulty[] = ["recall", "apply", "debug"];
const cachedBank = new Map<TerminalId, ExamQuestion[]>();
/** Reuse the already verified model inputs and outputs; these are revision-only questions.
 * The final assessment bank and certificate requirements remain unchanged. */
export function buildRevisionBank(
  terminal: TerminalId = "cmd",
): ExamQuestion[] {
  const questions = buildExamBank(() => 0.5, terminal).filter(
    (q) => !!byId(q.refId),
  );
  for (const lesson of lessons) {
    const d = labData[lesson.id];
    const deep = deeperLabs[lesson.id];
    if (!d || !deep) continue;
    const meta = {
      lessonId: lesson.legacyId ?? 0,
      topic: lesson.moduleTitle,
      moduleId: lesson.moduleId,
      moduleTitle: lesson.moduleTitle,
      phaseId: lesson.phaseId,
      phaseTitle: lesson.phaseTitle,
      refId: lesson.id,
      source: "review" as const,
    };
    if (d.right !== d.wrong)
      questions.push({
        ...meta,
        id: "model-rule:" + lesson.id,
        prompt: "Which expression implements this rule? " + d.rule,
        options: [d.right, d.wrong],
        correct: d.right,
        explanation: deep.concept,
      });
    for (const [i, input] of d.inputs.entries()) {
      const correct = d.after[i];
      if (typeof correct !== "string") continue;
      const options = [
        ...new Set(
          [correct, d.before[i], ...d.after, ...d.before].filter(
            (value): value is string => typeof value === "string",
          ),
        ),
      ].slice(0, 4);
      if (options.length < 2) continue;
      questions.push({
        ...meta,
        id: "model-output:" + lesson.id + ":" + i,
        prompt:
          "Using the corrected lesson model, what is the result for x = " +
          JSON.stringify(input) +
          "? Rule: " +
          d.rule,
        options,
        correct,
        explanation: deep.concept + " Expected model output: " + correct,
      });
    }
  }
  return questions;
}
function bank(terminal: TerminalId = "cmd") {
  const cached = cachedBank.get(terminal);
  if (cached) return cached;
  const questions = buildRevisionBank(terminal);
  cachedBank.set(terminal, questions);
  return questions;
}

/** Finite, local question bank. Pick evidence gaps first, then a course-eligible lesson.
 * Source types approximate challenge style; single-question lessons fall back transparently. */
export function nextAdaptiveQuestion(
  p: Progress,
  options: {
    moduleId?: string;
    lessonId?: string;
    terminal?: TerminalId;
    used?: string[];
    today?: string;
    rng?: () => number;
  } = {},
): AdaptiveQuestion | undefined {
  const today = options.today ?? dateKey();
  const used = new Set(options.used ?? []);
  const all = bank(options.terminal).filter(
    (q) =>
      !used.has(q.id) &&
      (!options.moduleId || q.moduleId === options.moduleId) &&
      (!options.lessonId || q.refId === options.lessonId),
  );
  const candidates = new Map<string, ExamQuestion[]>();
  for (const question of all) {
    if (!candidates.has(question.refId)) candidates.set(question.refId, []);
    candidates.get(question.refId)!.push(question);
  }
  const seenLessons = new Set(
    bank(options.terminal)
      .filter((q) => used.has(q.id))
      .map((q) => q.refId),
  );
  const { rows } = masterySummary(p, today);
  const filtered = rows.filter(
    (m) =>
      candidates.has(m.lesson.id) &&
      (options.lessonId ||
        options.moduleId ||
        m.started ||
        eligible(p, m.lesson)),
  );
  const ranked = filtered.sort(
    (a, b) =>
      Number(seenLessons.has(a.lesson.id)) -
        Number(seenLessons.has(b.lesson.id)) ||
      Number(b.due) - Number(a.due) ||
      Number(b.started) - Number(a.started) ||
      (a.started && b.started ? a.score - b.score : 0) ||
      a.lesson.index - b.lesson.index,
  );
  const focus = ranked[0];
  if (!focus) return;
  const r = p.learning?.revisions[focus.lesson.id];
  const requested: Difficulty =
    r && !r.last
      ? "recall"
      : r && r.streak >= 2
        ? "debug"
        : r?.last || focus.score >= 45
          ? "apply"
          : "recall";
  const questions = candidates.get(focus.lesson.id)!;
  const fresh = questions.filter((q) => q.id !== r?.question);
  const sorted = (fresh.length ? fresh : questions)
    .slice()
    .sort(
      (a, b) =>
        Math.abs(order.indexOf(levelOf(a)) - order.indexOf(requested)) -
          Math.abs(order.indexOf(levelOf(b)) - order.indexOf(requested)) ||
        a.id.localeCompare(b.id),
    );
  const topDistance = Math.abs(
    order.indexOf(levelOf(sorted[0])) - order.indexOf(requested),
  );
  const best = sorted.filter(
    (q) =>
      Math.abs(order.indexOf(levelOf(q)) - order.indexOf(requested)) ===
      topDistance,
  );
  const rng = options.rng ?? Math.random;
  const picked =
    best[
      Math.min(best.length - 1, Math.max(0, Math.floor(rng() * best.length)))
    ];
  const choices = [...picked.options];
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.max(0, Math.floor(rng() * (i + 1))));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return {
    question: { ...picked, options: choices },
    difficulty: levelOf(picked),
    requested,
    reason: focus.reason,
  };
}

export function planHref(item: PlanItem) {
  if (item.kind === "revision")
    return "#learning/revision/" + lessonRoute(item.lessonId);
  if (item.kind === "interview")
    return "#learning/interview/" + lessonRoute(item.lessonId);
  return (
    "#lesson/" +
    lessonRoute(item.lessonId) +
    (item.kind === "practice" ? "/practice" : "")
  );
}

/** Allocate time-boxed sessions, not promises that the whole lesson will be finished.
 * Future study sessions proceed through the syllabus and retain prerequisite links. */
export function makeStudyPlan(
  p: Progress,
  preferences: StudyPreferences,
  today = dateKey(),
): StudyPlan {
  const { due, weak, rows } = masterySummary(p, today);
  const items: PlanItem[] = [];
  const used = new Set<string>();
  const required = rows.filter((x) => x.lesson.required);
  const upcoming = required
    .filter((x) => !lessonComplete(p, x.lesson))
    .map((x) => x.lesson);
  const practice = required
    .filter((x) => x.started && !lessonPracticeComplete(p, x.lesson))
    .map((x) => x.lesson);
  const review = [...due, ...weak, ...required.filter((x) => x.started)].map(
    (x) => x.lesson,
  );
  const interview = required
    .filter((x) => x.started)
    .sort(
      (a, b) =>
        (p.learning?.interviews[a.lesson.id]?.date ?? "").localeCompare(
          p.learning?.interviews[b.lesson.id]?.date ?? "",
        ) || a.score - b.score,
    )
    .map((x) => x.lesson);
  const distinct = (list: Lesson[], kind: PlanKind) =>
    list.find((l) => !used.has(kind + ":" + l.id));
  const slots =
    preferences.days === 3
      ? [0, 2, 4]
      : preferences.days === 5
        ? [0, 1, 2, 3, 4]
        : [0, 1, 2, 3, 4, 5, 6];
  for (const offset of slots) {
    const date = addDays(today, offset);
    let left = preferences.minutes;
    const priorities: PlanKind[] =
      preferences.goal === "interview"
        ? ["interview", "revision", "study", "practice"]
        : preferences.goal === "revision"
          ? ["revision", "practice", "study", "interview"]
          : ["revision", "study", "practice", "interview"];
    // Reserve a study slot when possible; a new learner gets the first required lesson.
    const candidates: Record<PlanKind, Lesson[]> = {
      revision: review,
      study: upcoming,
      practice,
      interview,
    };
    for (const kind of priorities) {
      if (left < 5) break;
      const lesson = distinct(candidates[kind], kind);
      if (!lesson) continue;
      const desired =
        kind === "revision"
          ? 10
          : kind === "interview"
            ? 15
            : kind === "practice"
              ? Math.min(25, Math.max(10, lesson.estimatedPracticeMinutes))
              : Math.min(30, Math.max(10, lesson.estimatedMinutes));
      const minutes = Math.min(left, desired);
      used.add(kind + ":" + lesson.id);
      items.push({
        id: date + ":" + items.length,
        date,
        lessonId: lesson.id,
        kind,
        minutes,
      });
      left -= minutes;
    }
    if (left >= 5) {
      const fallback =
        distinct(upcoming, "study") ?? distinct(review, "revision");
      if (fallback) {
        const kind =
          upcoming.includes(fallback) && !used.has("study:" + fallback.id)
            ? "study"
            : "revision";
        used.add(kind + ":" + fallback.id);
        items.push({
          id: date + ":" + items.length,
          date,
          lessonId: fallback.id,
          kind,
          minutes: Math.min(left, 30),
        });
      }
    }
  }
  return {
    start: today,
    preferences: { ...preferences },
    items,
    completed: [],
  };
}
