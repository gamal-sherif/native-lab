import { expect, test } from "vitest";
import { lessons } from "../src/content/catalog";
import { caseStudies } from "../src/content/cases";
import { authoredLessonFor } from "../src/content/authored/registry";
import { extraPractice } from "../src/content/extraPractice";
import { taskPassed } from "../src/content/practice";
import { createRunner } from "../src/engines/runtime";
import { moduleProgress, nextModuleStep } from "../src/content/v7/requirements";
import { modules } from "../src/content/catalog";
test("each formerly outlined lesson has a unique issue and bilingual feedback", () => {
  const ids = lessons
    .filter((l) => l.guided && !authoredLessonFor(l.id))
    .map((l) => l.id);
  expect(new Set(Object.keys(caseStudies))).toEqual(new Set(ids));
  expect(new Set(Object.values(caseStudies).map((c) => c.issue)).size).toBe(
    113,
  );
  for (const item of Object.values(caseStudies)) {
    expect(item.ar).toMatch(/[ء-ي]/);
    expect(item.trap).not.toBe(item.fix);
    expect(item.check.length).toBeGreaterThan(45);
  }
});
test("a read module still points to missing practice", () => {
  const mod = modules[0];
  const p = {
    done: mod.lessons.map((l) => l.id),
    practice: [] as string[],
    passed: [],
  };
  expect(moduleProgress(p, mod).done).toBe(0);
  expect(nextModuleStep(p, mod)?.href).toMatch(/\/practice$/);
});
test("JS and TS exercises cover the complete authored sequence", () =>
  expect(Object.keys(extraPractice).sort()).toEqual(
    lessons
      .filter((l) => /^m0[23]/.test(l.id) && authoredLessonFor(l.id))
      .map((l) => l.id)
      .sort(),
  ));
for (const [id, task] of Object.entries(extraPractice)) {
  test(id + " distinguishes starter from a valid solution", async () => {
    for (const valid of [true, false]) {
      const run = await createRunner(
        (valid ? task.solution : task.starter) + "\n" + task.test,
      );
      try {
        expect(
          taskPassed(task, run.initial.logs.map(String)),
          JSON.stringify(run.initial.logs),
        ).toBe(valid);
      } finally {
        run.dispose();
      }
    }
  });
}
