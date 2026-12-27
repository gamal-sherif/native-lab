import { test, expect } from "vitest";
import { course } from "../src/content/course";
import { projects, lessons, legacyLessonsList, stepIds } from "../src/content/catalog";
import { flows } from "../src/content/builds";
import { sourceFor } from "../src/content/snippets";
import { createRunner } from "../src/engines/runtime";
import { gaps } from "../src/features/Projects";
import { projectFiles } from "../src/content/projectFiles";
import { choices } from "../src/content/activities";
test("catalogue totals", () => {
  expect(lessons.length).toBe(255);
  expect(legacyLessonsList.length).toBe(100);
  expect(course.reduce((a, r) => a + r.cases.length - 1, 0)).toBe(608);
  expect(stepIds.length).toBe(25);
});
for (const row of course)
  test(row.name + " prediction keys", async () => {
    const cases = row.cases;
    const vm = await createRunner(
      "const compute = " +
        row.expression +
        ";\nconsole.log(JSON.stringify([" +
        cases.map((c) => c.input).join(",") +
        "].map(x=>compute(x))))",
    );
    const outputs = JSON.parse(vm.initial.logs[0]);
    vm.dispose();
    cases.forEach((c, i) => {
      expect(JSON.stringify(outputs[i])).toBe(c.output);
      expect(new Set(choices(row, i)).size).toBe(3);
    });
  });
projects.forEach((pr, p) => {
  test("modular files " + pr.name, () => {
    const files = projectFiles(p);
    expect(files[0].path).toBe("App.tsx");
    expect(files[1].path).toMatch(/^screens\//);
    expect(files.length).toBeGreaterThan(2);
    for (const f of files) expect(f.code.length).toBeGreaterThan(20);
  });
  pr.steps.forEach((s, n) =>
    test(s.id + " guided and gap", async () => {
      const source = sourceFor(p, n);
      expect(source.includes(gaps[p][n])).toBe(true);
      expect(flows[p][n].split("|")).toHaveLength(3);
      const vm = await createRunner(source);
      expect(vm.initial.root).toBeTruthy();
      expect(vm.initial.events.some((x) => x.startsWith("L"))).toBe(true);
      vm.dispose();
    }),
  );
});
test("line replay follows the executed branch", async () => {
  const vm = await createRunner(
    "const n=1;\nif(n){\nconsole.log(1)\n}else{\nconsole.log(2)\n}",
  );
  const lines = vm.initial.events.join();
  expect(lines).toContain("L3 ·");
  expect(lines).not.toContain("L5 ·");
  vm.dispose();
});
test("login, sign out and reset", async () => {
  const app = await createRunner(sourceFor(2, 3));
  app.refresh({ h: 0, v: "Alex" });
  app.refresh({ h: 1, v: "2468" });
  expect(JSON.stringify(app.refresh({ h: 2 }).root)).toContain("Welcome Alex");
  expect(JSON.stringify(app.refresh({ h: 0 }).root)).not.toContain("Alex");
  app.dispose();
});
test("edit and remove a note", async () => {
  const app = await createRunner(sourceFor(3, 3));
  app.refresh({ h: 0, v: "Book" });
  app.refresh({ h: 1 });
  app.refresh({ h: 3 });
  app.refresh({ h: 0, v: "Revised" });
  expect(JSON.stringify(app.refresh({ h: 1 }).root)).toContain("Revised");
  expect(JSON.stringify(app.refresh({ h: 4 }).root)).not.toContain("Revised");
  app.dispose();
});
test("filter and inspect saved movie", async () => {
  const app = await createRunner(sourceFor(4, 3));
  app.refresh({ h: 3 });
  expect(JSON.stringify(app.refresh({ h: 1 }).root)).not.toContain("Last Tram");
  expect(JSON.stringify(app.refresh({ h: 2 }).root)).toContain("island");
  app.dispose();
});
test("chat sends, replies and clears", async () => {
  const app = await createRunner(sourceFor(5, 3));
  app.refresh({ h: 0, v: "My question" });
  const content = JSON.stringify(app.refresh({ h: 1 }).root);
  expect(content).toContain("My question");
  expect(content).toContain("try a component");
  expect(JSON.stringify(app.refresh({ h: 2 }).root)).not.toContain(
    "My question",
  );
  app.dispose();
});
