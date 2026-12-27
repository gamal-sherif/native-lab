import { expect, test } from "vitest";
import { build } from "esbuild";
function resolvePath(importer: string, path: string) {
  const parts = importer.split("/").slice(0, -1);
  for (const part of path.split("/")) {
    if (part === "..") parts.pop();
    else if (part !== ".") parts.push(part);
  }
  return parts.join("/");
}
import { projects, byId } from "../src/content/catalog";
import { sourceFor } from "../src/content/snippets";
import { projectFiles } from "../src/content/projectFiles";
import {
  repairs,
  repairProgram,
  diagnostics,
} from "../src/content/diagnostics";
import { references } from "../src/content/reference";
import { createRunner } from "../src/engines/runtime";
import { assessProject, scenarios } from "../src/engines/assessment";
import { find } from "../src/engines/search";
import {
  makeBackup,
  readBackup,
  restoreDrafts,
  migrate,
} from "../src/storage/progress";
import { recommendations } from "../src/features/Study";
test("component reference and diagnostics linked", () => {
  expect(references).toHaveLength(18);
  expect(diagnostics).toHaveLength(21);
  for (const r of references) {
    expect(byId(r.lesson)).toBeTruthy();
    expect(r.props.length).toBeGreaterThanOrEqual(2);
  }
  for (const d of diagnostics) {
    expect(byId(d.lesson)).toBeTruthy();
    if (d.repair) expect(repairs.some((r) => r.id === d.repair)).toBeTruthy();
  }
  expect(find("KeyboardAvoidingView")[0].url).toBe(
    "anatomy/keyboardavoidingview",
  );
  expect(find("Cannot read properties of undefined")[0].url).toBe(
    "toolkit/errors/undefined",
  );
  expect(find("Hermes")[0]?.url).toBe("lesson/m14-l15");
  expect(find("تخزين القيم").length).toBeGreaterThan(0);
});
for (const r of repairs)
  test("repair " + r.id, async () => {
    const broken = await createRunner(repairProgram(r, r.broken));
    expect(
      broken.initial.logs.map((s) => JSON.parse(s)).some((x) => !x.ok),
    ).toBe(true);
    broken.dispose();
    const fixed = await createRunner(repairProgram(r, r.fixed));
    expect(
      fixed.initial.logs.map((s) => JSON.parse(s)).every((x) => x.ok),
    ).toBe(true);
    expect(fixed.initial.logs.length).toBe(r.cases.length);
    fixed.dispose();
  });
for (const [p, pr] of projects.entries()) {
  for (const [n, s] of pr.steps.entries())
    test("checkpoint " + s.id, async () => {
      const rows = await assessProject(p, n, sourceFor(p, n));
      expect(rows.length).toBe(scenarios[p][n].length);
      expect(rows.filter((r) => !r.ok)).toEqual([]);
    });
  test("bundle modular source: " + pr.name, async () => {
    const files = projectFiles(p),
      lookup = new Map(files.map((f) => ["/" + f.path, f.code]));
    const result = await build({
      entryPoints: ["/App.tsx"],
      bundle: true,
      write: false,
      format: "esm",
      jsx: "transform",
      external: [
        "react",
        "react-native",
        "@react-native-async-storage/async-storage",
      ],
      plugins: [
        {
          name: "virtual-project",
          setup(b) {
            b.onResolve({ filter: /^(\/|\.)/ }, (a) => {
              const path = a.path.startsWith("/")
                ? a.path
                : resolvePath(a.importer, a.path);
              const file = [path, path + ".ts", path + ".tsx"].find((k) =>
                lookup.has(k),
              );
              return file
                ? { path: file, namespace: "study" }
                : { errors: [{ text: "Missing " + path }] };
            });
            b.onLoad({ filter: /.*/, namespace: "study" }, (a) => ({
              contents: lookup.get(a.path)!,
              loader: a.path.endsWith(".tsx") ? "tsx" : "ts",
            }));
          },
        },
      ],
    });
    const runner = await createRunner(result.outputFiles[0].text);
    expect(runner.initial.root).toBeTruthy();
    runner.dispose();
  });
}
test("debugger captures variables, source line, stack and native metadata", async () => {
  const r = await createRunner(
    'import React from "react";\nimport {View,Text} from "react-native";\nexport default function App(){\n const value=42;\n return <View><Text>{value}</Text></View>;\n}',
  );
  expect(
    r.initial.frames.some((f) => f.line === 5 && f.variables.value === "42"),
  ).toBe(true);
  expect(r.initial.frames.some((f) => f.stack.length > 0)).toBe(true);
  expect(r.initial.root?.line).toBe(5);
  expect(r.initial.root?.component).toBe("View");
  r.dispose();
});
test("runtime failure retains the trace", async () => {
  try {
    await createRunner("const a=undefined;\nconsole.log(a.name)");
    throw Error("Expected failure");
  } catch (e) {
    expect(
      (e as any).frames.some((f: any) => f.message.startsWith("Error")),
    ).toBe(true);
  }
});
function memory(): Storage {
  const m = new Map<string, string>();
  return {
    get length() {
      return m.size;
    },
    clear: () => m.clear(),
    key: (i) => [...m.keys()][i] ?? null,
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => {
      m.set(k, v);
    },
    removeItem: (k) => {
      m.delete(k);
    },
  };
}
test("workspace backups include drafts, attempts and practice; old format works", () => {
  const store = memory(),
    p = migrate(() => null);
  const attemptLesson = byId(1)!.id;
  p.attempts = { [attemptLesson]: { correct: 1, wrong: 2, last: false } };
  store.setItem("lab-draft:Guidedtodo.capture", "some code");
  store.setItem("rounds:25", "[1,2]");
  store.setItem("repair:solved:missing", "true");
  store.setItem("assessment:passed:todo.capture", "true");
  store.setItem("other", "not included");
  const data = readBackup(JSON.parse(JSON.stringify(makeBackup(p, store))));
  expect(Object.keys(data.drafts)).toHaveLength(4);
  expect(data.progress.attempts?.[attemptLesson].wrong).toBe(2);
  const restored = memory();
  restoreDrafts(data, restored);
  expect(restored.getItem("rounds:25")).toBe("[1,2]");
  expect(restored.getItem("other")).toBeNull();
  expect(readBackup(p).drafts).toEqual({});
  expect(() => readBackup({ ...data, drafts: { unknown: "bad" } })).toThrow();
  expect(recommendations(p).missed[0].id).toBe(attemptLesson);
});
