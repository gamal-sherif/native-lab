import { describe, expect, test } from "vitest";
import {
  studioProjects,
  studioFiles,
  checkStudio,
  expoSource,
  storeZip,
  readStudioFiles,
  studioKey,
} from "../src/engines/projectStudio";
import {
  terminalStart,
  executeTerminal,
  simulateRequest,
  sampleHttpTasks,
  databaseStart,
  executeSql,
  validateArchitecture,
  bugs,
  gradeBug,
} from "../src/engines/developerLab";
import { readBackup, migrate } from "../src/storage/progress";
import { checkWorkspaceTypes } from "../src/engines/typecheck";

describe("project studio", () => {
  test.each(studioProjects)(
    "$title reference passes every real execution test, starter does not",
    async (p) => {
      const solved = await checkStudio(p, studioFiles(p, true));
      expect(solved.flat().filter((c) => !c.ok)).toEqual([]);
      expect(checkWorkspaceTypes(studioFiles(p, true))).toEqual([]);
      const starter = await checkStudio(p, studioFiles(p));
      expect(starter.flat().some((c) => !c.ok)).toBe(true);
    },
    20000,
  );
  test("workspace imports and backup validation", () => {
    const p = studioProjects[0];
    const files = studioFiles(p);
    expect(readStudioFiles(p.id, files)).toEqual(files);
    expect(() => readStudioFiles(p.id, { "App.tsx": "" })).toThrow();
    const backup = {
      format: "native-lab-workspace",
      version: 1,
      progress: migrate(() => null),
      drafts: { [studioKey(p.id)]: JSON.stringify(files) },
    };
    expect(readBackup(backup).drafts).toEqual(backup.drafts);
    expect(() =>
      readBackup({ ...backup, drafts: { [studioKey(p.id)]: "{}" } }),
    ).toThrow();
  });
  test("Expo source includes actual edited source and ZIP headers", () => {
    const p = studioProjects[0],
      f = studioFiles(p, true),
      src = expoSource(p, f),
      zip = storeZip(src);
    expect(src["logic/apply.ts"]).toBe(f["logic/apply.ts"]);
    expect(JSON.parse(src["package.json"]).dependencies.expo).toBe("~54.0.0");
    const view = new DataView(zip.buffer);
    expect(view.getUint32(0, true)).toBe(0x04034b50);
    expect(view.getUint32(zip.length - 22, true)).toBe(0x06054b50);
    expect(view.getUint16(zip.length - 12, true)).toBe(Object.keys(src).length);
  });
});
describe("developer simulator", () => {
  test("terminal models working tree, staging, commits and fast-forward merges", () => {
    let s = terminalStart();
    const run = (line: string) => {
      const r = executeTerminal(s, line);
      expect(r.output).not.toMatch(/^Error:/);
      s = r.state;
      return r.output;
    };
    run("git switch -c feature");
    run('echo "new title" > README.md');
    expect(run("git status")).toContain("Unstaged: README.md");
    expect(executeTerminal(s, "git switch main").state).toBe(s);
    run("git add README.md");
    expect(run("git status")).toContain("Staged: README.md");
    run('git commit -m "Edit"');
    run("git switch main");
    expect(s.files["README.md"]).toContain("Demo app");
    expect(run("git merge feature")).toContain("Fast-forward");
    expect(s.files["README.md"]).toBe("new title\n");
  });
  test("divergent git merge detects conflicting changes, requires resolution", () => {
    let s = terminalStart();
    const run = (line: string) => {
      const r = executeTerminal(s, line);
      expect(r.output).not.toMatch(/^Error:/);
      s = r.state;
      return r.output;
    };
    run("git switch -c feature");
    run('echo "feature" > README.md');
    run("git add .");
    run('git commit -m "feature"');
    run("git switch main");
    run('echo "main" > README.md');
    run("git add .");
    run('git commit -m "main"');
    expect(run("git merge feature")).toContain("CONFLICT");
    expect(s.files["README.md"]).toContain("<<<<<<<");
    expect(executeTerminal(s, 'git commit -m "not resolved"').output).toMatch(
      /^Error:/,
    );
    run('echo "resolved" > README.md');
    run("git add README.md");
    run('git commit -m "resolved"');
    expect(s.commits.at(-1)?.parents).toHaveLength(2);
    expect(s.merge).toBeUndefined();
  });
  test("filesystem cannot escape sandbox and rejects unsafe names", () => {
    const s = terminalStart();
    expect(executeTerminal(s, "cd ../../..").state.cwd).toBe("");
    expect(executeTerminal(s, "touch __proto__").state).toBe(s);
    expect(executeTerminal(s, "curl https://example.org").state).toBe(s);
    let next = executeTerminal(s, "mkdir docs").state;
    next = executeTerminal(next, "cd docs").state;
    next = executeTerminal(next, 'echo "hello world" > notes.md').state;
    expect(executeTerminal(next, "cat notes.md").output).toBe("hello world\n");
  });
  test("HTTP models success, validation, auth, network and deletion", () => {
    const request = (
      method: "GET" | "POST" | "DELETE",
      path: string,
      body = "",
      auth = true,
      offline = false,
      latency = 200,
      tasks = sampleHttpTasks,
    ) => simulateRequest(tasks, method, path, body, auth, offline, latency);
    expect(request("GET", "/tasks").status).toBe(200);
    expect(request("GET", "/tasks", "", false).status).toBe(401);
    expect(request("POST", "/tasks", "oops").status).toBe(400);
    expect(request("POST", "/tasks", '{"title":""}').status).toBe(422);
    const created = request("POST", "/tasks", '{"title":"Test"}');
    expect(created.status).toBe(201);
    expect(created.tasks).toHaveLength(3);
    expect(
      request("DELETE", "/tasks/3", "", true, false, 200, created.tasks).tasks,
    ).toHaveLength(2);
    expect(request("GET", "/tasks", "", true, true).status).toBe(0);
    expect(request("GET", "/tasks", "", true, false, 5000).label).toBe(
      "Client timeout",
    );
    expect(request("GET", "/tasks/999").status).toBe(404);
  });
  test("SQL inserts, updates, filters, deletes and rolls back", () => {
    let s = databaseStart();
    const run = (q: string) => {
      const r = executeSql(s, q);
      expect(r.message).not.toMatch(/^Error:/);
      s = r.state;
      return r;
    };
    run("BEGIN");
    run("INSERT INTO tasks (title) VALUES ('O''Brien');");
    expect(s.rows.at(-1)?.title).toBe("O'Brien");
    run("UPDATE tasks SET done = 1 WHERE id = 1;");
    expect(run("SELECT * FROM tasks WHERE done = 1;").rows).toHaveLength(2);
    run("DELETE FROM tasks WHERE id = 2;");
    expect(s.rows).toHaveLength(2);
    run("ROLLBACK");
    expect(s).toEqual(databaseStart());
    run("BEGIN");
    run("DELETE FROM tasks WHERE id = 2");
    run("COMMIT");
    expect(s.rows).toHaveLength(1);
    expect(executeSql(s, "DROP TABLE tasks;").state).toBe(s);
  });
  test("architecture validator detects missing edges, cross layer rules and cycles", () => {
    expect(
      validateArchitecture([{ from: "UI", to: "API" }]).length,
    ).toBeGreaterThan(0);
    expect(
      validateArchitecture([
        { from: "UI", to: "Domain" },
        { from: "Domain", to: "Repository" },
        { from: "Repository", to: "API" },
        { from: "Repository", to: "Database" },
      ]),
    ).toEqual([]);
    expect(
      validateArchitecture([
        { from: "UI", to: "Domain" },
        { from: "Domain", to: "UI" },
      ]),
    ).toContain("Circular dependency detected.");
  });
  test.each(bugs)(
    "$title buggy code fails and fixed code passes",
    async (b) => {
      expect((await gradeBug(b, b.task.starter)).ok).toBe(false);
      expect((await gradeBug(b, b.task.solution)).ok).toBe(true);
    },
  );
});
