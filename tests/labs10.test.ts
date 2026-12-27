import { test, expect } from "vitest";
import { labData } from "../src/content/labData";
import { labTasks } from "../src/content/labTasks";
import { caseStudies } from "../src/content/cases";
import { createRunner } from "../src/engines/runtime";
import { taskPassed } from "../src/content/practice";
test("every debugging case has a bilingual lab", () => {
  expect(Object.keys(labData).sort()).toEqual(Object.keys(caseStudies).sort());
  expect(Object.keys(labData)).toHaveLength(113);
});
for (const [id, lab] of Object.entries(labData)) {
  test(
    "lab " + id + " compares both paths in the isolated worker",
    async () => {
      for (const s of [
        lab.ar,
        lab.issue,
        lab.fix,
        lab.trap,
        lab.verify,
        lab.ruleAr,
      ])
        expect(s).toMatch(/[ء-ي]/);
      expect(lab.inputs.length).toBeGreaterThanOrEqual(2);
      expect(lab.after).not.toEqual(lab.before);
      const t = labTasks[id];
      for (const ok of [false, true]) {
        const r = await createRunner(
          (ok ? t.solution : t.starter) + "\n" + t.test,
        );
        try {
          expect(taskPassed(t, r.initial.logs.map(String))).toBe(ok);
          expect(r.initial.logs.at(-1)).toBe(
            "[" + (ok ? lab.after : lab.before).join(",") + "]",
          );
        } finally {
          r.dispose();
        }
      }
    },
  );
}

import {
  lessonRoute,
  lessonFromRoute,
  modules,
  lessons,
  lessonCode,
} from "../src/content/catalog";
test("public IDs match study order for all 255 lessons without changing stored keys", () => {
  const flattened = modules.flatMap((m) => m.lessons);
  expect(flattened.map((l) => l.id)).toEqual(lessons.map((l) => l.id));
  const codes = new Set();
  modules.forEach((m, mi) =>
    m.lessons.forEach((l, i) => {
      const part = String(mi + 1).padStart(2, "0"),
        chapter = String(i + 1).padStart(2, "0");
      const route = "m" + part + "-l" + chapter;
      expect(lessonRoute(l.id)).toBe(route);
      expect(lessonFromRoute(route)?.id).toBe(l.id);
      expect(lessonCode(l)).toBe("P" + part + " · L" + chapter);
      codes.add(route);
    }),
  );
  expect(codes.size).toBe(255);
  expect(lessonFromRoute("m02-l02")?.id).toBe("m02-v3-01");
  expect(lessonFromRoute("m02-l03")?.id).toBe("m02-v3-02");
});

import { nativePatterns } from "../src/content/nativePatterns";
import { criteriaAr } from "../src/content/criteriaAr";
import { lessonPaths } from "../src/content/lessonPaths";
test("every applied lab has translated assessment criteria and an implementation example", () => {
  for (const l of lessons.filter((l) => labData[l.id])) {
    expect(nativePatterns[l.id].length).toBeGreaterThan(18);
    for (const item of l.practice.acceptanceCriteria) {
      const key = item
        .replace(l.practice.task, "TASK")
        .replace(l.title, "TITLE");
      expect(criteriaAr[key], l.id + key).toBeTruthy();
    }
  }
  expect(Object.keys(lessonPaths)).toHaveLength(42);
  for (const l of lessons.filter((l) => l.guided && !labData[l.id]))
    expect(lessonPaths[l.id]).toHaveLength(5);
});
