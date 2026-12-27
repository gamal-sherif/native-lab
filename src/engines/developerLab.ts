import { profile, type TerminalId } from "./terminals";
import type { ExtraCheck } from "./grading";
import type { PracticeTask } from "../content/practice";

type FileMap = Record<string, string>;
type Commit = {
  id: string;
  message: string;
  parents: string[];
  files: FileMap;
};
export type TerminalState = {
  cwd: string;
  dirs: string[];
  files: FileMap;
  staged: FileMap | null;
  branch: string;
  branches: Record<string, string>;
  commits: Commit[];
  merge?: { head: string; conflicts: string[] };
};
const initialFiles = {
  "README.md": "# Demo app\n",
  "src/app.ts": "export const title = 'Demo';\n",
};
export function terminalStart(): TerminalState {
  return {
    cwd: "",
    dirs: ["", "src"],
    files: { ...initialFiles },
    staged: null,
    branch: "main",
    branches: { main: "c001" },
    commits: [
      {
        id: "c001",
        message: "Initial commit",
        parents: [],
        files: { ...initialFiles },
      },
    ],
  };
}
function equal(a: FileMap, b: FileMap) {
  return (
    JSON.stringify(Object.entries(a).sort()) ===
    JSON.stringify(Object.entries(b).sort())
  );
}
function head(s: TerminalState) {
  return s.commits.find((c) => c.id === s.branches[s.branch])!;
}
function changed(a: FileMap, b: FileMap) {
  return [...new Set([...Object.keys(a), ...Object.keys(b)])]
    .filter((k) => a[k] !== b[k])
    .sort();
}
function pathOf(s: TerminalState, raw: string) {
  const parts = raw.startsWith("/") ? [] : s.cwd.split("/").filter(Boolean);
  for (const p of raw.split("/")) {
    if (!p || p === ".") continue;
    if (p === "..") {
      parts.pop();
      continue;
    }
    if (
      !/^[A-Za-z0-9_.-]{1,60}$/.test(p) ||
      ["__proto__", "constructor", "prototype"].includes(p)
    )
      throw Error("Invalid path.");
    parts.push(p);
  }
  return parts.join("/");
}
const parent = (path: string) => path.split("/").slice(0, -1).join("/");
const descendants = (files: FileMap, path: string) =>
  Object.keys(files).filter((k) => k === path || k.startsWith(path + "/"));
function addDirs(s: TerminalState) {
  for (const path of Object.keys(s.files)) {
    let dir = parent(path);
    while (dir) {
      if (!s.dirs.includes(dir)) s.dirs.push(dir);
      dir = parent(dir);
    }
  }
}
function commit(s: TerminalState, message: string) {
  const id = "c" + String(s.commits.length + 1).padStart(3, "0");
  const files = { ...s.staged! };
  s.commits.push({
    id,
    message,
    files,
    parents: [s.branches[s.branch], ...(s.merge ? [s.merge.head] : [])],
  });
  s.branches[s.branch] = id;
  s.staged = null;
  s.merge = undefined;
  return "[" + s.branch + " " + id + "] " + message;
}
function ancestors(s: TerminalState, id: string) {
  const found = new Map<string, number>(),
    queue: [[string, number]] | [string, number][] = [[id, 0]];
  while (queue.length) {
    const [next, d] = queue.shift()!;
    if (found.has(next)) continue;
    found.set(next, d);
    for (const p of s.commits.find((c) => c.id === next)?.parents ?? [])
      queue.push([p, d + 1]);
  }
  return found;
}
function branchName(name: string) {
  if (
    typeof name !== "string" ||
    !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,39}$/.test(name) ||
    ["constructor", "prototype", "__proto__"].includes(name)
  )
    throw Error("Invalid branch name.");
  return name;
}
export function executeTerminal(
  raw: TerminalState,
  line: string,
  terminal: TerminalId = "cmd",
): { state: TerminalState; output: string } {
  const s: TerminalState = JSON.parse(JSON.stringify(raw));
  const output = (text: string) => ({ state: s, output: text });
  try {
    if (line.length > 500) throw Error("Command is too long.");
    const shell = profile(terminal);
    const path = (value: string) => {
      const rel = value.replaceAll("\\", "/");
      const home = shell.home.replaceAll("\\", "/");
      const normalized =
        rel.startsWith(home + "/") || rel === home
          ? rel.slice(home.length) || "/"
          : rel.replace(/^(?:~|\$HOME|%USERPROFILE%)(?=\/|$)/i, "/");
      const requested = pathOf(s, normalized);
      if (shell.unix) return requested;
      let current = "";
      for (const part of requested.split("/")) {
        const full = current ? current + "/" + part : part;
        current =
          [...s.dirs, ...Object.keys(s.files)].find(
            (p) => p.toLowerCase() === full.toLowerCase(),
          ) ?? full;
      }
      return current;
    };
    // Parse only the small teaching vocabulary. Commands never reach a host shell.
    const args = (line.trim().match(/"[^"]*"|'[^']*'|>|[^\s>]+/g) ?? []).map(
      (x) => x.replace(/^(['"])(.*)\1$/, "$2"),
    );
    let [cmd, ...a] = args;
    if (!cmd) return output("");
    cmd = cmd.toLowerCase();
    if (cmd === "help")
      return output(
        shell.name +
          "\n" +
          shell.help +
          "\n" +
          shell.status +
          '\n\ngit status · git diff · git add .|file · git commit -m "message"\ngit branch [name] · git switch [-c] name · git log · git merge branch · git restore file',
      );
    const aliases: Record<string, string> = {
      dir: "ls",
      md: "mkdir",
      type: "cat",
      del: "rm",
      "get-location": "pwd",
      "get-childitem": "ls",
      "set-location": "cd",
      "get-content": "cat",
      "remove-item": "rm",
    };
    if (Object.hasOwn(aliases, cmd)) cmd = aliases[cmd];
    if (cmd === "new-item") {
      const kind = a.findIndex((arg) => arg.toLowerCase() === "-itemtype");
      if (kind < 0 || !/^(file|directory)$/i.test(a[kind + 1] ?? ""))
        throw Error("Use New-Item -ItemType File -Path name.");
      cmd = a[kind + 1].toLowerCase() === "directory" ? "mkdir" : "create";
      a.splice(kind, 2);
    }
    if (cmd === "set-content") {
      const opt = (name: string) => {
        const i = a.findIndex((v) => v.toLowerCase() === name);
        return i < 0 ? undefined : a[i + 1];
      };
      const target = opt("-path"),
        value = opt("-value");
      if (!target || value === undefined)
        throw Error('Use Set-Content -Path file -Value "text".');
      cmd = "echo";
      a = [value, ">", target];
    }
    if (["ls", "cd", "mkdir", "cat", "rm", "create"].includes(cmd))
      a = a.filter((arg) => !/^-(path|force)$/i.test(arg));
    if (cmd === "ls" && /^(\/a|-a|-la|-al)$/i.test(a[0])) a.shift();
    if (cmd === "cd" && a[0]?.toLowerCase() === "/d") a.shift();
    if (
      cmd === "cat" &&
      /^nul$/i.test(a[0]) &&
      a[1] === ">" &&
      a.length === 3
    ) {
      cmd = "truncate";
      a = a.slice(2);
    }
    if (cmd === "pwd" || (cmd === "cd" && !a.length && !shell.unix))
      return output(shell.display(s.cwd));
    if (cmd === "ls") {
      const dir = path(a[0] ?? ".");
      if (!s.dirs.includes(dir)) throw Error("Directory not found.");
      return output(
        [
          ...new Set([
            ...s.dirs
              .filter((x) => x && parent(x) === dir)
              .map((x) => x.split("/").at(-1) + "/"),
            ...Object.keys(s.files)
              .filter((x) => parent(x) === dir)
              .map((x) => x.split("/").at(-1)!),
          ]),
        ]
          .sort()
          .join("  ") || "(empty)",
      );
    }
    if (cmd === "cd") {
      const dir = path(a[0] ?? "/");
      if (!s.dirs.includes(dir)) throw Error("Directory not found.");
      s.cwd = dir;
      return output(shell.display(dir));
    }
    if (cmd === "mkdir") {
      if (a[0] === "-p") a.shift();
      const p = path(a[0] ?? "");
      if (
        !a.length ||
        !p ||
        p
          .split("/")
          .some((_, i, parts) =>
            Object.hasOwn(s.files, parts.slice(0, i + 1).join("/")),
          )
      )
        throw Error("Invalid directory or parent.");
      const parts = p.split("/");
      for (let i = 1; i <= parts.length; i++) {
        const folder = parts.slice(0, i).join("/");
        if (!s.dirs.includes(folder)) s.dirs.push(folder);
      }
      return output("Created " + shell.display(p));
    }
    if (["touch", "create", "truncate", "echo"].includes(cmd)) {
      const dest = cmd !== "echo" ? a[0] : a[a.indexOf(">") + 1];
      if (
        !dest ||
        (cmd === "echo" &&
          (a.indexOf(">") < 1 || a.indexOf(">") !== a.length - 2))
      )
        throw Error("Try " + shell.write("Hello", "note.txt"));
      const p = path(dest);
      if (!p || !s.dirs.includes(parent(p)) || s.dirs.includes(p))
        throw Error("Invalid file or parent.");
      if (Object.keys(s.files).length >= 40 && !Object.hasOwn(s.files, p))
        throw Error("Sandbox file limit reached.");
      if (cmd === "echo")
        s.files[p] = a.slice(0, a.indexOf(">")).join(" ") + "\n";
      else if (cmd === "truncate") s.files[p] = "";
      else if (cmd === "create" && Object.hasOwn(s.files, p))
        throw Error("File already exists.");
      else if (!Object.hasOwn(s.files, p)) s.files[p] = "";
      return output("Wrote " + shell.display(p));
    }
    if (cmd === "cat" || cmd === "rm") {
      const p = path(a[0] ?? "");
      if (!Object.hasOwn(s.files, p)) throw Error("File not found.");
      const text = s.files[p];
      if (cmd === "rm") {
        delete s.files[p];
        return output("Removed " + shell.display(p));
      }
      return output(text || "(empty file)");
    }
    if (cmd === "node" && a[0]) {
      if (["--version", "-v"].includes(a[0]))
        return output("v24.24.0 (simulation)");
      if (!Object.hasOwn(s.files, path(a[0])))
        throw Error("Cannot find module " + a[0]);
      throw Error("This sandbox does not execute scripts. Use the Playground.");
    }
    if (cmd !== "git") throw Error("Unknown sandbox command. Type help.");
    const [sub, ...v] = a;
    const h = head(s),
      index = s.staged ?? h.files;
    if (sub === "status")
      return output(
        [
          "On branch " + s.branch,
          ...(s.merge
            ? [
                "Merge in progress: " +
                  (s.merge.conflicts.join(", ") || "ready to commit"),
              ]
            : []),
          "Staged: " + (changed(h.files, index).join(", ") || "(none)"),
          "Unstaged: " + (changed(index, s.files).join(", ") || "(none)"),
        ].join("\n"),
      );
    if (sub === "diff")
      return output(
        changed(index, s.files)
          .map(
            (k) =>
              "--- " +
              k +
              "\n- " +
              (index[k] ?? "(absent)") +
              "\n+ " +
              (s.files[k] ?? "(deleted)"),
          )
          .join("\n") || "No unstaged changes.",
      );
    if (sub === "add") {
      const p = path(v[0] ?? ".");
      const all = new Set([
        ...descendants(s.files, p),
        ...descendants(index, p),
      ]);
      if (!p) {
        for (const k of [...Object.keys(s.files), ...Object.keys(index)])
          all.add(k);
      }
      if (!all.size) throw Error("No matching files.");
      const staged = { ...index };
      for (const k of all) {
        if (Object.hasOwn(s.files, k)) staged[k] = s.files[k];
        else delete staged[k];
      }
      s.staged = staged;
      if (s.merge)
        s.merge.conflicts = s.merge.conflicts.filter(
          (k) => !all.has(k) || s.files[k]?.includes("<<<<<<<"),
        );
      return output("Staged " + all.size + " file(s).");
    }
    if (sub === "commit") {
      if (v[0] !== "-m" || !v[1]?.trim())
        throw Error('Use git commit -m "message".');
      if (s.merge?.conflicts.length)
        throw Error("Resolve and stage merge conflicts first.");
      if (!s.staged || (!s.merge && equal(s.staged, h.files)))
        throw Error("Nothing staged to commit.");
      if (s.commits.length >= 80)
        throw Error("Sandbox commit limit reached. Reset to continue.");
      return output(commit(s, v[1]));
    }
    if (sub === "branch") {
      if (!v[0])
        return output(
          Object.keys(s.branches)
            .map((k) => (k === s.branch ? "* " : "  ") + k)
            .join("\n"),
        );
      const name = branchName(v[0]);
      if (
        Object.hasOwn(s.branches, name) ||
        Object.keys(s.branches).length >= 20
      )
        throw Error("Branch exists or limit reached.");
      s.branches[name] = h.id;
      return output("Created branch " + name);
    }
    if (sub === "switch" || sub === "checkout") {
      if (s.merge || !equal(index, h.files) || !equal(s.files, h.files))
        throw Error("Commit or restore changes before switching.");
      const name = branchName(v[0] === "-c" ? v[1] : v[0]);
      if (v[0] === "-c") {
        if (
          Object.hasOwn(s.branches, name) ||
          Object.keys(s.branches).length >= 20
        )
          throw Error("Branch exists or limit reached.");
        s.branches[name] = h.id;
      }
      if (!Object.hasOwn(s.branches, name)) throw Error("Branch not found.");
      s.branch = name;
      s.files = { ...head(s).files };
      s.staged = null;
      addDirs(s);
      return output("Switched to " + name);
    }
    if (sub === "log") {
      const ids = ancestors(s, h.id);
      return output(
        s.commits
          .filter((c) => ids.has(c.id))
          .reverse()
          .map((c) => c.id + " " + c.message)
          .join("\n"),
      );
    }
    if (sub === "restore") {
      const p = path(v[0] ?? "");
      if (!Object.hasOwn(index, p) && !Object.hasOwn(s.files, p))
        throw Error("File not found.");
      if (s.merge) throw Error("Resolve merge via echo or rm and git add.");
      if (Object.hasOwn(index, p)) s.files[p] = index[p];
      else delete s.files[p];
      return output("Restored " + p);
    }
    if (sub === "merge") {
      const target = v[0];
      if (!Object.hasOwn(s.branches, target)) throw Error("Branch not found.");
      if (s.merge || !equal(index, h.files) || !equal(s.files, h.files))
        throw Error("Commit or restore changes before merging.");
      const theirs = s.commits.find((c) => c.id === s.branches[target])!,
        oursAnc = ancestors(s, h.id),
        theirAnc = ancestors(s, theirs.id);
      if (oursAnc.has(theirs.id)) return output("Already up to date.");
      if (theirAnc.has(h.id)) {
        s.branches[s.branch] = theirs.id;
        s.files = { ...theirs.files };
        addDirs(s);
        return output("Fast-forward to " + theirs.id);
      }
      const baseId = [...oursAnc.keys()]
        .filter((k) => theirAnc.has(k))
        .sort(
          (a, b) =>
            oursAnc.get(a)! +
            theirAnc.get(a)! -
            (oursAnc.get(b)! + theirAnc.get(b)!),
        )[0];
      const base = s.commits.find((c) => c.id === baseId)!.files,
        files: FileMap = {},
        conflicts: string[] = [];
      for (const k of new Set([
        ...Object.keys(base),
        ...Object.keys(h.files),
        ...Object.keys(theirs.files),
      ])) {
        const b = base[k],
          o = h.files[k],
          t = theirs.files[k];
        let val = o === t ? o : o === b ? t : t === b ? o : undefined;
        if (o !== t && o !== b && t !== b) {
          conflicts.push(k);
          val =
            "<<<<<<< HEAD\n" +
            (o ?? "") +
            "=======\n" +
            (t ?? "") +
            ">>>>>>> " +
            target +
            "\n";
        }
        if (val !== undefined) files[k] = val;
      }
      s.files = files;
      addDirs(s);
      s.merge = { head: theirs.id, conflicts };
      s.staged = { ...files };
      if (conflicts.length)
        return output(
          "CONFLICT: " +
            conflicts.join(", ") +
            '\nEdit the files, git add them, then git commit -m "Resolve merge".',
        );
      if (s.commits.length >= 80) throw Error("Sandbox commit limit reached.");
      return output(commit(s, "Merge " + target));
    }
    throw Error("Unknown Git command. Type help.");
  } catch (e) {
    return {
      state: raw,
      output: "Error: " + (e instanceof Error ? e.message : String(e)),
    };
  }
}

export type HttpMethod = "GET" | "POST" | "DELETE";
export type HttpTask = { id: number; title: string };
export type HttpResponse = {
  status: number;
  label: string;
  body: unknown;
  latency: number;
  tasks: HttpTask[];
};
export const sampleHttpTasks: HttpTask[] = [
  { id: 1, title: "Learn HTTP" },
  { id: 2, title: "Build client" },
];
export function simulateRequest(
  tasks: HttpTask[],
  method: HttpMethod,
  path: string,
  body: string,
  authorized: boolean,
  offline: boolean,
  latency: number,
): HttpResponse {
  const respond = (
    status: number,
    label: string,
    data: unknown,
    next = tasks,
  ): HttpResponse => ({ status, label, body: data, latency, tasks: next });
  if (offline) return respond(0, "Network unavailable", null);
  if (latency > 3000) return respond(0, "Client timeout", null);
  if (!authorized)
    return respond(401, "Unauthorized", { error: "Missing token" });
  if (path === "/tasks" && method === "GET") return respond(200, "OK", tasks);
  if (path === "/tasks" && method === "POST") {
    let value: unknown;
    try {
      value = JSON.parse(body);
    } catch {
      return respond(400, "Bad Request", { error: "Invalid JSON" });
    }
    const title = (value as { title?: unknown })?.title;
    if (typeof title !== "string" || !title.trim() || title.length > 100)
      return respond(422, "Unprocessable Entity", {
        error: "title must be 1–100 characters",
      });
    if (tasks.length >= 40)
      return respond(429, "Too Many Requests", { error: "Sandbox limit" });
    const task = {
      id: Math.max(0, ...tasks.map((t) => t.id)) + 1,
      title: title.trim(),
    };
    return respond(201, "Created", task, [...tasks, task]);
  }
  const match = /^\/tasks\/(\d+)$/.exec(path);
  if (match) {
    const id = Number(match[1]),
      task = tasks.find((t) => t.id === id);
    if (!task) return respond(404, "Not Found", { error: "Task not found" });
    if (method === "GET") return respond(200, "OK", task);
    if (method === "DELETE")
      return respond(
        204,
        "No Content",
        null,
        tasks.filter((t) => t.id !== id),
      );
  }
  if (path === "/tasks" || match)
    return respond(405, "Method Not Allowed", {
      error: "Method not supported",
    });
  return respond(404, "Not Found", { error: "Route not found" });
}

export type DbRow = { id: number; title: string; done: number };
export type DatabaseState = {
  rows: DbRow[];
  snapshot: DbRow[] | null;
  nextId: number;
  snapshotId: number | null;
};
export function databaseStart(): DatabaseState {
  return {
    rows: [
      { id: 1, title: "Learn SQL", done: 0 },
      { id: 2, title: "Create table", done: 1 },
    ],
    snapshot: null,
    nextId: 3,
    snapshotId: null,
  };
}
export function executeSql(
  state: DatabaseState,
  sql: string,
): { state: DatabaseState; rows?: DbRow[]; message: string } {
  const q = sql.trim().replace(/;$/, "").trim();
  const bad = (message: string) => ({ state, message: "Error: " + message });
  if (q.length > 300) return bad("Statement too long.");
  if (/^BEGIN$/i.test(q))
    return state.snapshot
      ? bad("Transaction already open.")
      : {
          state: {
            ...state,
            snapshot: state.rows.map((r) => ({ ...r })),
            snapshotId: state.nextId,
          },
          message: "Transaction started.",
        };
  if (/^COMMIT$/i.test(q))
    return !state.snapshot
      ? bad("No transaction.")
      : {
          state: { ...state, snapshot: null, snapshotId: null },
          message: "Committed.",
        };
  if (/^ROLLBACK$/i.test(q))
    return !state.snapshot
      ? bad("No transaction.")
      : {
          state: {
            rows: state.snapshot,
            snapshot: null,
            nextId: state.snapshotId!,
            snapshotId: null,
          },
          message: "Rolled back.",
        };
  let m = /^SELECT \* FROM tasks(?: WHERE (id|done)\s*=\s*(\d+))?$/i.exec(q);
  if (m) {
    const key = m[1]?.toLowerCase() as "id" | "done" | undefined;
    const rows = key
      ? state.rows.filter((r) => r[key] === Number(m![2]))
      : state.rows;
    return { state, rows, message: rows.length + " row(s)." };
  }
  m = /^INSERT INTO tasks\s*\(title\)\s*VALUES\s*\('((?:[^']|'')*)'\)$/i.exec(
    q,
  );
  if (m) {
    const title = m[1].replace(/''/g, "'").trim();
    if (!title || title.length > 100 || state.rows.length >= 40)
      return bad("Invalid title or row limit.");
    return {
      state: {
        ...state,
        nextId: state.nextId + 1,
        rows: [...state.rows, { id: state.nextId, title, done: 0 }],
      },
      message: "1 row inserted.",
    };
  }
  m = /^UPDATE tasks SET done\s*=\s*([01]) WHERE id\s*=\s*(\d+)$/i.exec(q);
  if (m) {
    const id = Number(m[2]),
      count = state.rows.filter((r) => r.id === id).length;
    return {
      state: {
        ...state,
        rows: state.rows.map((r) =>
          r.id === id ? { ...r, done: Number(m![1]) } : r,
        ),
      },
      message: count + " row(s) updated.",
    };
  }
  m = /^DELETE FROM tasks WHERE id\s*=\s*(\d+)$/i.exec(q);
  if (m) {
    const rows = state.rows.filter((r) => r.id !== Number(m![1]));
    return {
      state: { ...state, rows },
      message: state.rows.length - rows.length + " row(s) deleted.",
    };
  }
  return bad("Use the supported SQL subset shown in the lab.");
}
export const architectureNodes = [
  "UI",
  "Domain",
  "Repository",
  "API",
  "Database",
] as const;
export type ArchitectureNode = (typeof architectureNodes)[number];
export type ArchitectureEdge = { from: ArchitectureNode; to: ArchitectureNode };
const allowedEdges = [
  "UI>Domain",
  "Domain>Repository",
  "Repository>API",
  "Repository>Database",
];
export function validateArchitecture(edges: ArchitectureEdge[]) {
  const problems: string[] = [];
  const actual = new Set(edges.map((e) => e.from + ">" + e.to));
  for (const e of edges)
    if (!allowedEdges.includes(e.from + ">" + e.to))
      problems.push(
        e.from +
          " → " +
          e.to +
          ": violates this lab's layered dependency rules.",
      );
  for (const path of allowedEdges)
    if (!actual.has(path))
      problems.push("Missing " + path.replace(">", " → ") + ".");
  const visiting = new Set<ArchitectureNode>(),
    visited = new Set<ArchitectureNode>();
  let cycle = false;
  function visit(n: ArchitectureNode) {
    if (visiting.has(n)) {
      cycle = true;
      return;
    }
    if (visited.has(n)) return;
    visiting.add(n);
    for (const e of edges.filter((e) => e.from === n)) visit(e.to);
    visiting.delete(n);
    visited.add(n);
  }
  architectureNodes.forEach(visit);
  if (cycle) problems.push("Circular dependency detected.");
  return problems;
}
export type BugExercise = {
  id: string;
  title: string;
  prompt: string;
  task: PracticeTask;
  extra: ExtraCheck[];
};
const bug = (
  id: string,
  title: string,
  prompt: string,
  starter: string,
  solution: string,
  cases: [string, string, string][],
): BugExercise => {
  const [first, ...rest] = cases;
  return {
    id,
    title,
    prompt,
    task: {
      prompt,
      starter,
      solution,
      test: "console.log(JSON.stringify(" + first[1] + "));",
      expected: first[2],
    },
    extra: rest.map(([name, expression, expected]) => ({
      name,
      test: "console.log(JSON.stringify(" + expression + "));",
      expected,
    })),
  };
};
export const bugs = [
  bug(
    "null",
    "Null response",
    "Handle null or missing names. Return 'Guest' for absent values.",
    "function displayName(user){ return user.name.trim(); }",
    'function displayName(user){ return user?.name?.trim() || "Guest"; }',
    [
      ["Null", "displayName(null)", '"Guest"'],
      ["Name", 'displayName({name:" Ada "})', '"Ada"'],
      ["Missing", "displayName({})", '"Guest"'],
    ],
  ),
  bug(
    "mutation",
    "Mutated state",
    "Return a new array when adding a task, preserving the original.",
    "function addTask(tasks, task){ tasks.push(task); return tasks; }",
    "function addTask(tasks, task){ return [...tasks,task]; }",
    [
      [
        "Original unchanged",
        '(()=>{const a=["A"];const b=addTask(a,"B");return [a,b,a===b]})()',
        '[["A"],["A","B"],false]',
      ],
      ["Empty", 'addTask([],"X")', '["X"]'],
    ],
  ),
  bug(
    "stale",
    "Stale network response",
    "Only accept a response with the latest request ID.",
    "function accept(latest,reply,old){ return reply.data; }",
    "function accept(latest,reply,old){ return reply.id===latest ? reply.data : old; }",
    [
      ["Stale", 'accept(2,{id:1,data:"old"},"new")', '"new"'],
      ["Latest", 'accept(2,{id:2,data:"fresh"},"old")', '"fresh"'],
    ],
  ),
  bug(
    "numeric",
    "String sorting",
    "Sort numeric prices ascending without changing the input.",
    "function sortPrices(prices){ return prices.sort(); }",
    "function sortPrices(prices){ return [...prices].sort((a,b)=>a-b); }",
    [
      ["Numeric", "sortPrices([10,2,1])", "[1,2,10]"],
      ["Original", "(()=>{const a=[2,1];sortPrices(a);return a})()", "[2,1]"],
    ],
  ),
  bug(
    "retry",
    "Retry policy",
    "Retry only network errors (0), 429 and 5xx, with at most two retries.",
    "function retry(status,attempt){ return status!==200; }",
    "function retry(status,attempt){ return attempt<2 && (status===0||status===429||(status>=500&&status<=599)); }",
    [
      ["Client error", "retry(404,0)", "false"],
      ["Transient", "retry(503,1)", "true"],
      ["Bound", "retry(429,2)", "false"],
      ["Offline", "retry(0,0)", "true"],
    ],
  ),
];
export async function gradeBug(exercise: BugExercise, source: string) {
  const { gradePractice } = await import("./grading");
  return gradePractice(source, exercise.task, exercise.extra);
}
