import { test, expect } from "vitest";
import {
  lessons,
  legacyLessonsList,
  projects,
  prerequisites,
  stepIds,
  byId,
} from "../src/content/catalog";
import { answers, traces, daily, isCorrect } from "../src/content/activities";
import { find } from "../src/engines/search";
import { validate, migrate } from "../src/storage/progress";
import { arabic } from "../src/locales/Translation";
import { createRunner } from "../src/engines/runtime";
import { todo, weather } from "../src/content/snippets";
for (const [q, url] of Object.entries({
  "Save tasks": "projects/0/4",
  onChangeText: "lesson/m05-l02",
  AsyncStorage: "lesson/m09-l01",
  "How do I center a view?": "lesson/m06-l02",
  "How do I round corners?": "lesson/m06-l05",
  "How do I make a login screen?": "path/m05",
  useState: "lesson/m04-l05",
  map: "lesson/m02-l29",
  setCount: "lesson/m04-l05",
  "Create a button": "lesson/m05-l03",
  "ازاي أعمل زرار": "lesson/m05-l03",
  "API request": "api",
  "How do I save tasks on my device?": "projects/0/4",
  justifyContent: "lesson/m06-l02",
}))
  test("search " + q, () => expect(find(q)[0]?.url ?? "").toBe(url));
test("legacy progress and backup round trip", () => {
  const d: Record<string, unknown> = {
    progress: [1, 16, 104, 113],
    saved: [14],
    notes: { 14: "test" },
    steps: { 0: 4 },
    last: 16,
  };
  const p = validate(migrate((k) => d[k]));
  expect(p.done).toEqual([byId(1)!.id, byId(16)!.id]);
  expect(p.completed).toEqual(["todo.persist", "weather.retry"]);
  expect(p.notes[byId(14)!.id]).toBe("test");
  expect(validate(JSON.parse(JSON.stringify(p)))).toEqual(p);
  expect(() => validate({ ...p, done: [999] })).toThrow();
});
test("all lesson relations and translations", () => {
  expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
  expect(new Set(stepIds).size).toBe(stepIds.length);
  for (const l of legacyLessonsList) {
    const legacyId = l.legacyId!;
    for (const k of ["intro", "task", "explain", "answer", "hint"])
      expect(arabic["lesson." + legacyId + "." + k]).toBeTruthy();
    expect(traces[legacyId].length).toBeGreaterThan(2);
    expect(
      answers[legacyId].filter((a) => isCorrect(legacyId, a)),
    ).toHaveLength(1);
  }
  for (const l of lessons) {
    expect(Array.isArray(prerequisites[l.id])).toBe(true);
    for (const id of prerequisites[l.id]) {
      expect(byId(id) || id.startsWith("m")).toBeTruthy();
    }
  }
  for (const p of projects)
    for (const s of p.steps) {
      expect(arabic[s.id + ".desc"]).toBeTruthy();
      for (const id of s.lessons) expect(byId(id)).toBeTruthy();
    }
  expect(byId(daily())).toBeTruthy();
});
test("Todo interactive add and toggle", async () => {
  const r = await createRunner(todo(4));
  r.refresh({ h: 0, v: "Check this" });
  const rows = r.refresh({ h: 1 });
  expect(JSON.stringify(rows)).toContain("Check this");
  expect(JSON.stringify(r.refresh({ h: 5 }))).toContain("✓");
  r.dispose();
});
test("Weather retry", async () => {
  const r = await createRunner(weather(3));
  r.refresh({ h: 1 });
  expect(JSON.stringify(r.refresh({ h: 2 }))).toContain("Retry");
  expect(JSON.stringify(r.refresh({ h: 2 }))).toContain("25");
  r.dispose();
});
