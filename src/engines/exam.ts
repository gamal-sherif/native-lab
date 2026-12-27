import type { TerminalId } from "./terminals";
import { lessonForShell } from "../content/authored/shellExamples";
import { deeperLabs } from "../content/deeperLabs";
import { caseStudies } from "../content/cases";
import { authoredLessonFor } from "../content/authored/registry";
import { answers, choices } from "../content/activities";
import { course } from "../content/course";
import {
  byId,
  lessons,
  modules,
  phases,
  type Lesson,
} from "../content/catalog";
import { groups as legacyGroups } from "../content/legacyCatalog";

export type ExamSource = "legacy-quiz" | "legacy-drill" | "case" | "review";

export type ExamQuestion = {
  terminal?: TerminalId;
  id: string;
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
  /** Legacy lesson id (1-100) for legacy content; 0 for exam-only questions. */
  lessonId: number;
  topic: string;
  /** curriculum metadata used for module/phase breakdowns and review links. */
  moduleId: string;
  moduleTitle: string;
  phaseId: string;
  phaseTitle: string;
  /** lesson/roadmap id used by "Review lesson" links. */
  refId: string;
  source: ExamSource;
};

export type ExamGroupResult = {
  id: string;
  title: string;
  correct: number;
  total: number;
  percent: number;
};

export type ExamResult = {
  correct: number;
  wrong: number;
  total: number;
  percent: number;
  passed: boolean;
  answers: Record<string, string>;
  phases: ExamGroupResult[];
  modules: ExamGroupResult[];
};

export type ExamCoverage = {
  total: number;
  quizzes: number;
  drills: number;
  cases: number;
  reviews: number;
  lessons: number;
  modules: number;
  phases: number;
};

export const EXAM_SIZE = 40;
export const EXAM_MINUTES = 45;
export const EXAM_PASS_PERCENT = 80;

export const EXAM_SOURCE_LABELS: Record<string, string> = {
  "legacy-quiz": "Legacy quiz",
  "legacy-drill": "Prediction drill",
  case: "Debugging case",
  review: "Lesson review",
};

export function examSourceLabel(source: string | undefined) {
  return (source && EXAM_SOURCE_LABELS[source]) || "Exam question";
}

function shuffle<T>(items: T[], rng: () => number) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

type QuestionMeta = Omit<
  ExamQuestion,
  "id" | "prompt" | "options" | "correct" | "explanation"
>;

function makeQuestion(
  id: string,
  prompt: string,
  rawOptions: string[],
  correct: string,
  explanation: string,
  meta: QuestionMeta,
  rng: () => number,
): ExamQuestion | null {
  const options = [
    ...new Set(
      rawOptions.filter((x) => typeof x === "string" && x.trim().length > 0),
    ),
  ];
  if (options.length < 2 || !options.includes(correct)) return null;
  return {
    id,
    prompt,
    options: shuffle(options, rng),
    correct,
    explanation,
    ...meta,
  };
}

function lessonMeta(
  lesson: Lesson,
  source: ExamSource,
  refId = lesson.id,
): QuestionMeta {
  return {
    lessonId: lesson.legacyId ?? 0,
    topic: lesson.moduleTitle,
    moduleId: lesson.moduleId,
    moduleTitle: lesson.moduleTitle,
    phaseId: lesson.phaseId,
    phaseTitle: lesson.phaseTitle,
    refId,
    source,
  };
}

/** Adds one more plausible output when the drill has only three choices. */
function fourth(options: string[], outputs: string[]) {
  const extra = outputs.find((value) => !options.includes(value));
  return options.length < 4 && extra !== undefined
    ? [...options, extra]
    : options;
}

export function buildExamBank(
  rng: () => number = Math.random,
  terminal: TerminalId = "cmd",
) {
  const bank: ExamQuestion[] = [];
  for (const lesson of lessons) {
    if (lesson.legacyId === undefined) continue;
    const legacyId = lesson.legacyId;
    const opts = answers[legacyId];
    if (!opts || !opts.length) continue;
    const q = makeQuestion(
      "lesson:" + legacyId,
      lesson.task,
      opts,
      opts[0],
      lesson.answer,
      lessonMeta(lesson, "legacy-quiz", lesson.id),
      rng,
    );
    if (q) bank.push(q);
  }

  for (const row of course) {
    const mapped = byId(row.id);
    row.cases.slice(1).forEach((test, i) => {
      const index = i + 1;
      const opts = choices(row, index);
      if (!opts.length || opts[0] !== row.cases[index].output) return;
      const meta: QuestionMeta = mapped
        ? lessonMeta(mapped, "legacy-drill", mapped.id)
        : {
            lessonId: row.id,
            topic: legacyGroups[row.g],
            moduleId: "",
            moduleTitle: "",
            phaseId: "",
            phaseTitle: "",
            refId: "",
            source: "legacy-drill",
          };
      const q = makeQuestion(
        "drill:" + row.id + ":" + index,
        "What does " + row.expression + " return for x = " + test.input + "?",
        fourth(
          opts,
          row.cases.map((c) => c.output),
        ),
        test.output,
        row.explain,
        meta,
        rng,
      );
      if (q) bank.push(q);
    });
  }

  for (const l of lessons) {
    const item = caseStudies[l.id];
    if (item) {
      const q = makeQuestion(
        "case:" + l.id,
        item.issue + " Which change would you make first?",
        [item.fix, item.trap, ...(deeperLabs[l.id]?.distractors ?? [])],
        item.fix,
        item.check,
        lessonMeta(l, "case"),
        rng,
      );
      if (q) bank.push(q);
    }
    const authored = lessonForShell(authoredLessonFor(l.id), terminal);
    authored?.review.quiz.forEach((question, index) => {
      const options = question.options.filter((o) => o.correct);
      if (options.length !== 1) return;
      const correct = options[0];
      const q = makeQuestion(
        "review:" + l.id + ":" + index,
        question.prompt.en + (question.code ? "\n" + question.code.code : ""),
        question.options.map((o) => o.text.en),
        correct.text.en,
        correct.feedback.en,
        { ...lessonMeta(l, "review"), terminal },
        rng,
      );
      if (q) bank.push(q);
    });
  }
  return bank;
}
let coverage: ExamCoverage | undefined;
export function examCoverage(): ExamCoverage {
  if (coverage) return coverage;
  const bank = buildExamBank(() => 0.5);
  const count = (source: ExamSource) =>
    bank.filter((q) => q.source === source).length;
  return (coverage = {
    total: bank.length,
    quizzes: count("legacy-quiz"),
    drills: count("legacy-drill"),
    cases: count("case"),
    reviews: count("review"),
    lessons: new Set(bank.map((q) => q.refId)).size,
    modules: new Set(bank.map((q) => q.moduleId)).size,
    phases: new Set(bank.map((q) => q.phaseId)).size,
  });
}
export function makeExam(
  rng: () => number = Math.random,
  terminal: TerminalId = "cmd",
) {
  const pool = shuffle(buildExamBank(rng, terminal), rng);
  const buckets = new Map<string, ExamQuestion[]>();
  for (const q of pool) {
    const bucket = buckets.get(q.topic) ?? [];
    bucket.push(q);
    buckets.set(q.topic, bucket);
  }
  // Round-robin across topics so every paper covers the whole course instead of
  // clustering on one group by chance.
  const topics = shuffle([...buckets.keys()], rng);
  const chosen: ExamQuestion[] = [];
  while (chosen.length < EXAM_SIZE) {
    let added = false;
    for (const topic of topics) {
      const bucket = buckets.get(topic);
      const q = bucket?.pop();
      if (!q) continue;
      chosen.push(q);
      added = true;
      if (chosen.length === EXAM_SIZE) break;
    }
    if (!added) break;
  }
  return shuffle(chosen, rng);
}

function groupExamResult(
  paper: ExamQuestion[],
  given: Record<string, string | undefined>,
  key: "phaseId" | "moduleId",
  order: { id: string; title: string }[],
): ExamGroupResult[] {
  const groups = new Map<
    string,
    { id: string; title: string; correct: number; total: number }
  >();
  for (const q of paper) {
    const id = q[key];
    if (!id) continue;
    const title = key === "phaseId" ? q.phaseTitle || id : q.moduleTitle || id;
    const group = groups.get(id) ?? { id, title, correct: 0, total: 0 };
    group.total += 1;
    if (given[q.id] === q.correct) group.correct += 1;
    groups.set(id, group);
  }
  const ordered = order
    .filter((item) => groups.has(item.id))
    .map((item) => groups.get(item.id)!);
  for (const group of groups.values()) {
    if (!order.some((item) => item.id === group.id)) ordered.push(group);
  }
  return ordered.map((group) => ({
    ...group,
    percent: group.total ? Math.round((100 * group.correct) / group.total) : 0,
  }));
}

export function scoreExam(
  paper: ExamQuestion[],
  given: Record<string, string | undefined>,
): ExamResult {
  let correct = 0;
  for (const q of paper) if (given[q.id] === q.correct) correct++;
  const total = paper.length;
  const percent = total ? Math.round((100 * correct) / total) : 0;
  const safeAnswers: Record<string, string> = {};
  for (const q of paper)
    if (given[q.id] !== undefined) safeAnswers[q.id] = given[q.id]!;
  return {
    correct,
    wrong: total - correct,
    total,
    percent,
    passed: percent >= EXAM_PASS_PERCENT,
    answers: safeAnswers,
    phases: groupExamResult(paper, given, "phaseId", phases),
    modules: groupExamResult(paper, given, "moduleId", modules),
  };
}

export function formatExamTime(totalSeconds: number) {
  const s = Math.max(0, Math.round(totalSeconds));
  return (
    String(Math.floor(s / 60)).padStart(2, "0") +
    ":" +
    String(s % 60).padStart(2, "0")
  );
}
