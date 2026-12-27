import { byId } from "../content/catalog";

export type Goal = "balanced" | "revision" | "interview";
export type PlanKind = "study" | "practice" | "revision" | "interview";
export type Revision = {
  correct: number;
  wrong: number;
  streak: number;
  last: boolean;
  reviewedAt: string;
  due: string;
  question: string;
};
export type Interview = {
  draft: string;
  rating: 1 | 2 | 3;
  date: string;
  prompt: number;
};
export type StudyPreferences = {
  minutes: 15 | 25 | 45 | 60 | 90;
  days: 3 | 5 | 7;
  goal: Goal;
};
export type PlanItem = {
  id: string;
  lessonId: string;
  kind: PlanKind;
  date: string;
  minutes: number;
};
export type StudyPlan = {
  start: string;
  preferences: StudyPreferences;
  items: PlanItem[];
  completed: string[];
};
export type LearningState = {
  preferences: StudyPreferences;
  revisions: Record<string, Revision>;
  interviews: Record<string, Interview>;
  touched: Record<string, string>;
  plan?: StudyPlan;
};

export const defaultPreferences: StudyPreferences = {
  minutes: 25,
  days: 5,
  goal: "balanced",
};

export function emptyLearning(): LearningState {
  return {
    preferences: { ...defaultPreferences },
    revisions: {},
    interviews: {},
    touched: {},
  };
}

export function dateKey(date = new Date()): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export function validDay(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const parsed = new Date(value + "T12:00:00");
  return Number.isFinite(parsed.getTime()) && dateKey(parsed) === value;
}

export function addDays(day: string, amount: number): string {
  const d = new Date(day + "T12:00:00");
  d.setDate(d.getDate() + amount);
  return dateKey(d);
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function validLesson(value: unknown): value is string {
  return typeof value === "string" && byId(value)?.id === value;
}
function count(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value >= 0 &&
    value <= 100000
  );
}

function validatePreferences(value: unknown): StudyPreferences {
  if (
    !record(value) ||
    ![15, 25, 45, 60, 90].includes(value.minutes as number) ||
    ![3, 5, 7].includes(value.days as number) ||
    !["balanced", "revision", "interview"].includes(value.goal as string)
  ) {
    throw Error("Invalid study preferences");
  }
  return {
    minutes: value.minutes,
    days: value.days,
    goal: value.goal,
  } as StudyPreferences;
}

/** Bound all new persisted data to canonical storage lesson IDs. Old v3 backups have no learning state. */
export function validateLearning(value: unknown): LearningState {
  if (!record(value)) throw Error("Invalid learning state");
  const preferences = validatePreferences(value.preferences);
  const revisions: LearningState["revisions"] = {};
  const interviews: LearningState["interviews"] = {};
  const touched: LearningState["touched"] = {};
  for (const key of ["revisions", "interviews", "touched"] as const) {
    const map = value[key];
    if (!record(map) || Object.keys(map).length > 255)
      throw Error("Invalid learning records");
    for (const [id, item] of Object.entries(map)) {
      if (!validLesson(id)) throw Error("Invalid learning lesson ID");
      if (key === "touched") {
        if (!validDay(item)) throw Error("Invalid learning date");
        touched[id] = item;
      } else if (key === "revisions") {
        if (
          !record(item) ||
          !count(item.correct) ||
          !count(item.wrong) ||
          !count(item.streak) ||
          item.streak > item.correct ||
          typeof item.last !== "boolean" ||
          !validDay(item.reviewedAt) ||
          !validDay(item.due) ||
          item.due < item.reviewedAt ||
          typeof item.question !== "string" ||
          item.question.length > 128 ||
          item.correct + item.wrong <= 0 ||
          !item.question.length ||
          (item.last ? item.streak === 0 : item.streak !== 0)
        ) {
          throw Error("Invalid revision history");
        }
        revisions[id] = {
          correct: item.correct,
          wrong: item.wrong,
          streak: item.streak,
          last: item.last,
          reviewedAt: item.reviewedAt,
          due: item.due,
          question: item.question,
        };
      } else {
        if (
          !record(item) ||
          typeof item.draft !== "string" ||
          item.draft.length > 4000 ||
          ![1, 2, 3].includes(item.rating as number) ||
          !validDay(item.date) ||
          !count(item.prompt) ||
          item.prompt > 32
        ) {
          throw Error("Invalid interview record");
        }
        interviews[id] = {
          draft: item.draft,
          rating: item.rating,
          date: item.date,
          prompt: item.prompt,
        } as Interview;
      }
    }
  }
  const result: LearningState = { preferences, revisions, interviews, touched };
  if (value.plan !== undefined) {
    const p = value.plan;
    if (
      !record(p) ||
      !validDay(p.start) ||
      !Array.isArray(p.items) ||
      p.items.length > 49 ||
      !Array.isArray(p.completed)
    )
      throw Error("Invalid study plan");
    const pref = validatePreferences(p.preferences);
    const ids = new Set<string>();
    const times = new Map<string, number>();
    const items: PlanItem[] = p.items.map((item: unknown) => {
      if (
        !record(item) ||
        typeof item.id !== "string" ||
        !/^\d{4}-\d{2}-\d{2}:\d{1,2}$/.test(item.id) ||
        ids.has(item.id) ||
        !validLesson(item.lessonId) ||
        !["study", "practice", "revision", "interview"].includes(
          item.kind as string,
        ) ||
        !validDay(item.date) ||
        item.date < p.start! ||
        item.date > addDays(p.start as string, 6) ||
        !count(item.minutes) ||
        item.minutes < 5 ||
        item.minutes > pref.minutes ||
        !item.id.startsWith(item.date + ":")
      )
        throw Error("Invalid plan item");
      ids.add(item.id);
      times.set(item.date, (times.get(item.date) ?? 0) + item.minutes);
      return {
        id: item.id,
        lessonId: item.lessonId,
        kind: item.kind,
        date: item.date,
        minutes: item.minutes,
      } as PlanItem;
    });
    if (
      times.size > pref.days ||
      [...times.values()].some((n) => n > pref.minutes) ||
      p.completed.length > items.length ||
      p.completed.some(
        (id: unknown) => typeof id !== "string" || !ids.has(id),
      ) ||
      new Set(p.completed).size !== p.completed.length
    ) {
      throw Error("Invalid plan completion or time budget");
    }
    result.plan = {
      start: p.start,
      preferences: pref,
      items,
      completed: [...p.completed],
    };
  }
  return result;
}

export function touchLesson(
  state: LearningState | undefined,
  id: string,
  today = dateKey(),
): LearningState {
  const learning = state ?? emptyLearning();
  return { ...learning, touched: { ...learning.touched, [id]: today } };
}
