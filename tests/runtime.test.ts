import { test, expect } from "vitest";
import { createRunner } from "../src/engines/runtime";
import { starters } from "../src/content/examples";
import { todo, weather } from "../src/content/snippets";
for (const [id, source] of Object.entries(starters))
  test("lesson " + id, async () => {
    const r = await createRunner(source);
    expect(r.initial.root || r.initial.logs.length).toBeTruthy();
    r.dispose();
  });
for (const [name, make, n] of [
  ["todo", todo, 5],
  ["weather", weather, 4],
] as const)
  for (let i = 0; i < n; i++)
    test(name + i, async () => {
      const r = await createRunner(make(i));
      expect(r.initial.root).toBeTruthy();
      r.dispose();
    });
test("state update", async () => {
  const r = await createRunner(starters[10]);
  expect(JSON.stringify(r.refresh({ h: 0 }))).toContain("[1]");
  r.dispose();
});
test("loop timeout", async () => {
  await expect(createRunner("while(true){}")).rejects.toThrow();
});
