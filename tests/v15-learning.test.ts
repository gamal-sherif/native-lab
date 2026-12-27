import { expect, test, describe } from "vitest";
import { byId, lessons, lessonRoute } from "../src/content/catalog";
import { lessonTitle } from "../src/locales/ui";
import {
  validate,
  migrate,
  readBackup,
  type Progress,
} from "../src/storage/progress";
import {
  addDays,
  dateKey,
  emptyLearning,
  defaultPreferences,
  validateLearning,
  touchLesson,
  type StudyPreferences,
} from "../src/engines/learningState";
import {
  masterySummary,
  lessonMastery,
  nextAdaptiveQuestion,
  recordRevision,
  makeStudyPlan,
  buildRevisionBank,
  planHref,
} from "../src/engines/learning";
import { buildExamBank } from "../src/engines/exam";
import {
  bilingualQuestion,
  interviewPrompts,
} from "../src/features/learningContent";
import { find } from "../src/engines/search";

const today = "2026-12-26";
const first = lessons[0];
const js = byId(1)!;
const p = (changes: Partial<Progress> = {}): Progress =>
  validate({ ...migrate(() => null), name: "Native Lab test", ...changes });
const bank = buildExamBank(() => 0.4);

describe("V14 personalized mastery and adaptive recall", () => {
  test("old progress records remain valid without new learning state", () => {
    expect(p().learning).toBeUndefined();
    expect(readBackup(p()).progress.learning).toBeUndefined();
  });
  test("all 255 lessons map to required or optional learning evidence", () => {
    const s = masterySummary(p(), today);
    expect(s.rows).toHaveLength(255);
    expect(s.byModule).toHaveLength(14);
    expect(s.rows.every((r) => r.score === 0 && !r.due && !r.started)).toBe(
      true,
    );
    expect(s.byModule.reduce((sum, r) => sum + r.total, 0)).toBe(240);
  });
  test("viewing a lesson records engagement without earning quiz or mastery points", () => {
    const state = p({ learning: touchLesson(undefined, first.id, today) });
    const row = lessonMastery(state, first, today);
    expect(row.started).toBe(true);
    expect(row.score).toBe(0);
    expect(row.due).toBe(false);
  });
  test("completion, quiz and practice have independent evidence weights", () => {
    const state = p({ done: [js.id], passed: [js.id], practice: [js.id] });
    const r = lessonMastery(state, js, today);
    expect(r.score).toBe(80);
    expect(r.due).toBe(true);
    expect(r.status).not.toBe("retained");
    expect(lessonMastery(p({ practice: [js.id] }), js, today).score).toBe(35);
    expect(
      lessonMastery(
        p({ attempts: { [js.id]: { correct: 1, wrong: 1, last: false } } }),
        js,
        today,
      ).score,
    ).toBe(8);
  });
  test("spaced recall extends on success and resets after a miss, without altering course progress", () => {
    const q = bank.find((q) => q.refId === js.id)!;
    const old = p({ done: [js.id], passed: [js.id], practice: [js.id] });
    let state = recordRevision(undefined, q, true, today);
    expect(state.revisions[js.id].streak).toBe(1);
    expect(state.revisions[js.id].due > today).toBe(true);
    const due = state.revisions[js.id].due;
    state = recordRevision(state, q, true, due);
    expect(state.revisions[js.id].streak).toBe(2);
    expect(state.revisions[js.id].due > due).toBe(true);
    const before = lessonMastery({ ...old, learning: state }, js, due);
    expect(before.status).toBe("retained");
    state = recordRevision(state, q, false, due);
    expect(state.revisions[js.id]).toMatchObject({
      streak: 0,
      correct: 2,
      wrong: 1,
      due,
      last: false,
    });
    const after = lessonMastery({ ...old, learning: state }, js, due);
    expect(after.status).toBe("revisit");
    expect(after.score).toBeLessThan(before.score);
    expect(old.done).toEqual([js.id]);
    expect(old.passed).toEqual([js.id]);
    expect(validateLearning(state)).toEqual(state);
  });
  test("legacy mistakes and due recall are prioritized", () => {
    const state = p({
      attempts: { [js.id]: { correct: 0, wrong: 2, last: false } },
    });
    const q = nextAdaptiveQuestion(state, { today, rng: () => 0.5 });
    expect(q?.question.refId).toBe(js.id);
    expect(q?.reason).toBe("missed");
    expect(q?.requested).toBe("recall");
  });
  test("adaptation increases challenge style after success, falls back deterministically, and excludes used questions", () => {
    const varied = lessons.find(
      (l) =>
        bank
          .filter((q) => q.refId === l.id)
          .some((q) => q.source === "legacy-drill") &&
        bank
          .filter((q) => q.refId === l.id)
          .some((q) => q.source === "legacy-quiz"),
    )!;
    const q = nextAdaptiveQuestion(p(), {
      lessonId: varied.id,
      today,
      rng: () => 0.2,
    })!;
    expect(q.requested).toBe("recall");
    expect(q.question.options).toContain(q.question.correct);
    const state = p({
      learning: recordRevision(undefined, q.question, true, today),
    });
    const advanced = nextAdaptiveQuestion(state, {
      lessonId: varied.id,
      today,
      used: [q.question.id],
      rng: () => 0.3,
    })!;
    expect(advanced.requested).toBe("apply");
    expect(advanced.question.id).not.toBe(q.question.id);
    expect(advanced.question.refId).toBe(varied.id);
    expect(advanced.difficulty).toBe("apply");
    const caseLesson = lessons.find(
      (l) => buildRevisionBank().filter((x) => x.refId === l.id).length === 1,
    )!;
    const one = nextAdaptiveQuestion(p(), { lessonId: caseLesson.id, today })!;
    expect(
      nextAdaptiveQuestion(p(), {
        lessonId: caseLesson.id,
        today,
        used: [one.question.id],
      }),
    ).toBeUndefined();
  });
  test("expanded labs have independent recall, prediction and debugging styles from verified model data", () => {
    const revision = buildRevisionBank();
    const expanded = bank.filter((q) => q.source === "case");
    expect(expanded).toHaveLength(113);
    for (const item of expanded) {
      const model = revision.filter((q) => q.refId === item.refId);
      expect(
        model.some((q) => q.id.startsWith("model-rule:")),
        item.refId,
      ).toBe(true);
      expect(
        model.some((q) => q.id.startsWith("model-output:")),
        item.refId,
      ).toBe(true);
      expect(
        model.every(
          (q) =>
            q.options.includes(q.correct) &&
            new Set(q.options).size === q.options.length,
        ),
        item.refId,
      ).toBe(true);
    }
  });
  test("module-scoped revision never leaks to another module", () => {
    for (const id of ["m01", "m02", "m03", "m15"]) {
      const result = nextAdaptiveQuestion(p(), {
        moduleId: id,
        today,
        rng: () => 0.5,
      });
      expect(result?.question.moduleId).toBe(id);
    }
  });
  test("new learners get a syllabus-eligible topic", () => {
    expect(
      nextAdaptiveQuestion(p(), { today, rng: () => 0.5 })?.question.refId,
    ).toBe(first.id);
  });
  test("each lesson has at least one interview reference and a revision question", () => {
    const refs = new Set(bank.map((q) => q.refId));
    for (const lesson of lessons) {
      expect(refs.has(lesson.id), lesson.title).toBe(true);
      expect(
        interviewPrompts(lesson, "en")[0]?.reference.length,
        lesson.title,
      ).toBeGreaterThan(0);
      expect(
        interviewPrompts(lesson, "ar")[0]?.question.length,
        lesson.title,
      ).toBeGreaterThan(0);
    }
  });
});

describe("V14 offline study plan and migration", () => {
  for (const minutes of [15, 25, 45, 60, 90] as const)
    for (const days of [3, 5, 7] as const)
      for (const goal of ["balanced", "revision", "interview"] as const) {
        test("budget " + minutes + " × " + days + " " + goal, () => {
          const state = p({
            done: [js.id],
            passed: [js.id],
            learning: touchLesson(undefined, js.id, today),
          });
          const preferences: StudyPreferences = { minutes, days, goal };
          const plan = makeStudyPlan(state, preferences, today);
          const daily = new Map<string, number>();
          for (const item of plan.items) {
            daily.set(item.date, (daily.get(item.date) ?? 0) + item.minutes);
            expect(byId(item.lessonId)).toBeDefined();
            expect(item.date >= today && item.date <= addDays(today, 6)).toBe(
              true,
            );
            expect(planHref(item)).toContain(lessonRoute(item.lessonId));
          }
          expect(daily.size).toBeLessThanOrEqual(days);
          expect([...daily.values()].every((n) => n <= minutes)).toBe(true);
          expect(plan.items.length).toBeGreaterThan(0);
          expect(
            validateLearning({ ...emptyLearning(), preferences, plan }).plan,
          ).toEqual(plan);
        });
      }
  test("empty learning state is deterministic and plans use local calendar dates", () => {
    expect(emptyLearning().preferences).toEqual(defaultPreferences);
    expect(dateKey(new Date(2026, 11, 26, 23, 55))).toBe(today);
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
  test("a completed plan and an interview rating round-trip in backup validation", () => {
    const plan = makeStudyPlan(p(), defaultPreferences, today);
    plan.completed = [plan.items[0].id];
    const state = {
      ...emptyLearning(),
      plan,
      interviews: {
        [first.id]: {
          draft: "My response",
          rating: 2 as const,
          date: today,
          prompt: 0,
        },
      },
    };
    const record = p({ learning: state });
    const backup = readBackup({
      format: "native-lab-workspace",
      version: 1,
      progress: record,
      drafts: { "native1:labLanguage": "ar", "native1:language": '"ar"' },
    });
    expect(backup.progress.learning).toEqual(state);
    expect(backup.drafts["native1:labLanguage"]).toBe("ar");
  });
  test("reject unknown lesson ids, invalid dates, duplicate or over-budget plan items", () => {
    expect(() =>
      validateLearning({ ...emptyLearning(), touched: { fake: today } }),
    ).toThrow();
    expect(() =>
      validateLearning({
        ...emptyLearning(),
        touched: { [js.id]: "2026-02-30" },
      }),
    ).toThrow();
    const plan = makeStudyPlan(p(), defaultPreferences, today);
    expect(() =>
      validateLearning({
        ...emptyLearning(),
        plan: { ...plan, items: [...plan.items, plan.items[0]] },
      }),
    ).toThrow();
    expect(() =>
      validateLearning({
        ...emptyLearning(),
        plan: { ...plan, completed: ["unknown"] },
      }),
    ).toThrow();
    expect(() =>
      validateLearning({
        ...emptyLearning(),
        plan: { ...plan, items: [{ ...plan.items[0], minutes: 90 }] },
      }),
    ).toThrow();
  });
});

describe("V15 bilingual content and navigation", () => {
  test("all 255 canonical lesson titles are localized and searchable", () => {
    expect(
      lessons.every(
        (l) =>
          /[\u0600-\u06ff]/.test(lessonTitle("ar", l)) ||
          lessonTitle("ar", l) !== l.name ||
          ["map & filter"].includes(l.name),
      ),
    ).toBe(true);
    const q = find("الطرفية");
    expect(q.some((r) => r.url === "lesson/" + lessonRoute(first.id))).toBe(
      true,
    );
  });
  test("localized authored questions preserve exact answer values", () => {
    const q = bank.find((b) => b.source === "review")!;
    const localized = bilingualQuestion(q, "ar");
    expect(localized.translated).toBe(true);
    expect(localized.options.map((o) => o.value)).toEqual(q.options);
    expect(localized.options.find((o) => o.value === q.correct)?.text).toBe(
      localized.correct,
    );
  });
});
