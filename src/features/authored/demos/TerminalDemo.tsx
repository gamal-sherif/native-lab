import { useContext } from "react";
import { TerminalContext } from "../../../app/TerminalChoice";
import { profile, type TerminalId } from "../../../engines/terminals";
import { useRef, useState, type FormEvent } from "react";
import { RotateCcw, Terminal } from "lucide-react";
import { DemoShell, MissionList } from "./DemoShell";

type DirEntry = { name: string; kind: "dir" | "file" };
type Line = {
  id: number;
  input?: string;
  command?: string;
  output: string;
  code?: number;
  failed?: boolean;
};

const HOME_DISPLAY = "C:\\Users\\you";
const startEntries: Record<string, DirEntry[]> = {
  "": [{ name: "native-lab-projects", kind: "dir" }],
  "native-lab-projects": [],
};
/** Map Command Prompt input onto the simulator's internal operations. */
const CMD_RULES: [RegExp, string][] = [
  [/^echo %errorlevel%$/i, "$LASTEXITCODE"],
  [/^cd$/i, "get-location"],
  [/^cd\.\.$/i, "set-location .."],
  [/^(?:cd|chdir)(?: \/d)? (.+)$/i, "set-location $1"],
  [/^dir \/a(.*)$/i, "get-childitem -Force$1"],
  [/^dir(.*)$/i, "get-childitem$1"],
  [/^(?:mkdir|md) (.+)$/i, "new-item -ItemType Directory -Path $1"],
  [/^type nul ?> ?(.+)$/i, "new-item -ItemType File -Path $1"],
  [/^type (.+)$/i, "get-content $1"],
  [/^echo ["']?(.*?)["']? *> *(.+)$/i, 'set-content -Path $2 -Value "$1"'],
  [/^rmdir \/s \/q (.+)$/i, "remove-item -Recurse -Force $1"],
  [/^del (.+)$/i, "remove-item $1"],
];
function normalize(command: string, terminal: TerminalId) {
  const text = command.trim().replace(/%USERPROFILE%/gi, "~");
  if (terminal !== "cmd") {
    if (text === "echo $?" || text === "$LASTEXITCODE") return "$LASTEXITCODE";
    if (text === "$?") return "last-status";
    if (/^pwd$/i.test(text)) return "get-location";
    if (/^cd$/i.test(text)) return "set-location ~";
    if (/^ls(\s|$)/i.test(text))
      return text.replace(/^ls(?: -[al]+)?/i, "get-childitem");
    if (/^mkdir -p /i.test(text))
      return text.replace(
        /^mkdir -p /i,
        "new-item -ItemType Directory -Force -Path ",
      );
    if (/^touch /i.test(text))
      return text.replace(/^touch /i, "new-item -ItemType File -Path ");
    if (/^cat /i.test(text)) return text.replace(/^cat /i, "get-content ");
    if (/^rm /i.test(text)) return text.replace(/^rm /i, "remove-item ");
    if (/^(get|set|new|remove)-/i.test(text)) return text;
  }
  return fromCmd(text);
}
function fromCmd(command: string) {
  const text = command.trim().replace(/%USERPROFILE%/gi, "~");
  if (/^(get|set|new|remove)-|^\$/i.test(text)) return "unsupported";
  const rule = CMD_RULES.find(([pattern]) => pattern.test(text));
  return rule ? text.replace(rule[0], rule[1]) : text;
}

const startContents: Record<string, string> = {};
const valueOptions = new Set(["-itemtype", "-name", "-path", "-value"]);

function resolvePath(
  cwd: string,
  raw: string,
  entries: Record<string, DirEntry[]>,
  linux: boolean,
): string | null {
  let target = raw
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\//g, "\\");
  const home = HOME_DISPLAY.toLowerCase();
  const lower = target.toLowerCase();
  if (lower === "~" || lower === "$home" || lower === "%userprofile%") {
    return "";
  }
  let absolute = false;
  if (target.startsWith("~\\")) {
    target = target.slice(2);
    absolute = true;
  } else if (lower.startsWith("$home\\")) {
    target = target.slice(6);
    absolute = true;
  } else if (lower === home) return "";
  else if (lower.startsWith(home + "\\")) {
    target = target.slice(HOME_DISPLAY.length + 1);
    absolute = true;
  } else if (/^[a-z]:\\/i.test(target)) return null;
  const parts = cwd && !absolute ? cwd.split("/") : [];
  for (const part of target.split("\\")) {
    if (!part || part === ".") continue;
    if (Object.hasOwn(Object.prototype, part)) return null;
    if (part === "..") parts.pop();
    else {
      const match = (entries[parts.join("/")] ?? []).find((e) =>
        linux ? e.name === part : e.name.toLowerCase() === part.toLowerCase(),
      );
      parts.push(match?.name ?? part);
    }
  }
  return parts.join("/");
}

function parentOf(rel: string) {
  const index = rel.lastIndexOf("/");
  return index < 0 ? "" : rel.slice(0, index);
}

function leafOf(rel: string) {
  const index = rel.lastIndexOf("/");
  return index < 0 ? rel : rel.slice(index + 1);
}

function tokenize(command: string) {
  return (command.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) ?? []).map((part) =>
    part.replace(/^["']|["']$/g, ""),
  );
}

function optionValue(args: string[], ...names: string[]) {
  for (let i = 0; i < args.length; i++) {
    const lower = args[i].toLowerCase();
    for (const name of names) {
      const key = name.toLowerCase();
      if (lower === key && args[i + 1] !== undefined) return args[i + 1];
      if (lower.startsWith(key + ":")) return args[i].slice(key.length + 1);
    }
  }
  return undefined;
}

function hasFlag(args: string[], name: string) {
  return args.some((arg) => arg.toLowerCase() === name.toLowerCase());
}

function positionalArgs(args: string[]) {
  const out: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const low = args[i].toLowerCase();
    if (low.startsWith("-")) {
      if (valueOptions.has(low)) i++;
      continue;
    }
    if (i > 0 && valueOptions.has(args[i - 1].toLowerCase())) continue;
    out.push(args[i]);
  }
  return out;
}

function isDirectory(entries: Record<string, DirEntry[]>, rel: string) {
  if (rel === "") return true;
  const parent = parentOf(rel);
  const name = leafOf(rel);
  return (entries[parent] ?? []).some(
    (entry) => entry.name === name && entry.kind === "dir",
  );
}

function entryKind(
  entries: Record<string, DirEntry[]>,
  rel: string,
): "dir" | "file" | null {
  if (rel === "") return "dir";
  const parent = parentOf(rel);
  const name = leafOf(rel);
  return (
    (entries[parent] ?? []).find((entry) => entry.name === name)?.kind ?? null
  );
}

function ensureDir(
  entries: Record<string, DirEntry[]>,
  rel: string,
): Record<string, DirEntry[]> {
  if (!rel || entries[rel]) return entries;
  const parent = parentOf(rel);
  const name = leafOf(rel);
  let next = ensureDir(entries, parent);
  const siblings = next[parent] ?? [];
  if (!siblings.some((entry) => entry.name === name && entry.kind === "dir")) {
    next = {
      ...next,
      [parent]: [...siblings, { name, kind: "dir" }],
    };
  }
  if (!next[rel]) next = { ...next, [rel]: [] };
  return next;
}

function childList(entries: Record<string, DirEntry[]>, rel: string) {
  return [...(entries[rel] ?? [])].sort((a, b) => a.name.localeCompare(b.name));
}

export function TerminalDemo() {
  const id = useContext(TerminalContext);
  const shell = profile(id);
  const fullPath = shell.display;
  const translate = (text: string) => normalize(text, id);
  const resolveRel = (
    cwd: string,
    path: string,
    entries: Record<string, DirEntry[]>,
  ) =>
    resolvePath(
      cwd,
      path === shell.home || path.startsWith(shell.home + shell.sep)
        ? "~" + path.slice(shell.home.length)
        : path,
      entries,
      id === "linux",
    );
  const intro =
    shell.name +
    " simulator ready. Try " +
    shell.location +
    " and " +
    shell.list +
    ". Type help for all commands.";

  const [entries, setEntries] = useState<Record<string, DirEntry[]>>(() =>
    JSON.parse(JSON.stringify(startEntries)),
  );
  const [contents, setContents] = useState<Record<string, string>>({
    ...startContents,
  });
  const [cwd, setCwd] = useState("");
  const [input, setInput] = useState("");
  const [lastSuccess, setLastSuccess] = useState(true);
  const [lastNativeCode, setLastNativeCode] = useState(0);
  const [lines, setLines] = useState<Line[]>([
    {
      id: 0,
      output: intro,
    },
  ]);
  const historyRef = useRef<string[]>([]);
  const nextId = useRef(1);
  const [executed, setExecuted] = useState<string[]>([]);

  function run(raw: string) {
    const original = raw.trim();
    if (!original) return;
    historyRef.current = [...historyRef.current, original];
    setExecuted(historyRef.current);
    const command = original;

    if (/^(cls|clear)$/i.test(command)) {
      setLines([]);
      setInput("");
      return;
    }

    const internal = translate(command);
    const parts = tokenize(internal);
    const program = (parts[0] ?? "").toLowerCase();
    const args = parts.slice(1);
    let output = "";
    let failed = false;
    let nativeCode: number | undefined;
    let nextCwd = cwd;
    let nextEntries = entries;
    let nextContents = contents;
    let nextSuccess = true;

    const fail = (message: string) => {
      output = message;
      failed = true;
      nextSuccess = false;
    };

    if (program === "help" || program === "get-help") {
      output =
        shell.help +
        "\n" +
        shell.status +
        "\nnode --version · node file.js · git --version · npm --version\n" +
        (shell.unix ? "clear" : "cls");
    } else if (internal === "last-status") {
      output = String(lastSuccess);
    } else if (internal === "$LASTEXITCODE") {
      output =
        id === "powershell" ? String(lastNativeCode) : lastSuccess ? "0" : "1";
    } else if (program === "get-location") {
      output = fullPath(cwd);
    } else if (program === "get-childitem") {
      const pathArg = optionValue(args, "-Path") ?? positionalArgs(args)[0];
      const target = pathArg ? resolveRel(cwd, pathArg, nextEntries) : cwd;
      if (target === null || !isDirectory(nextEntries, target)) {
        fail(
          `${shell.list.split(" ")[0]}: Cannot find path '${pathArg ? fullPath(pathArg) : fullPath(cwd)}' because it does not exist.`,
        );
      } else {
        const list = childList(nextEntries, target);
        output = shell.unix
          ? list.map((entry) => entry.name).join("  ") || "(empty folder)"
          : list.length
            ? [
                "",
                `    Directory: ${fullPath(target)}`,
                "",
                "Mode   Name",
                "----   ----",
                ...list.map(
                  (entry) =>
                    `${entry.kind === "dir" ? "d----" : "-a---"}  ${entry.name}`,
                ),
              ].join("\n")
            : `\n    Directory: ${fullPath(target)}\n\n(empty folder)`;
      }
    } else if (program === "set-location" || program === "cd") {
      const targetRaw = args[0] ?? "~";
      const target = resolveRel(cwd, targetRaw, nextEntries);
      if (target === null || !isDirectory(nextEntries, target)) {
        fail(
          `cd: Cannot find path '${target === null ? targetRaw : fullPath(target)}' because it does not exist.`,
        );
      } else {
        nextCwd = target;
      }
    } else if (program === "new-item") {
      const force = hasFlag(args, "-Force");
      const itemType = (optionValue(args, "-ItemType") ?? "File").toLowerCase();
      const nameArg = optionValue(args, "-Name");
      const pathArg = optionValue(args, "-Path") ?? positionalArgs(args)[0];
      let target: string | null = null;
      if (nameArg) {
        const base = pathArg ? resolveRel(cwd, pathArg, nextEntries) : cwd;
        if (base !== null) target = base ? `${base}/${nameArg}` : nameArg;
      } else if (pathArg) {
        target = resolveRel(cwd, pathArg, nextEntries);
      }
      if (
        !target ||
        target.split("/").some((part) => Object.hasOwn(Object.prototype, part))
      ) {
        fail("mkdir: A path is required. Example: mkdir mobile-lab");
      } else if (entryKind(nextEntries, target)) {
        if (itemType === "file" && entryKind(nextEntries, target) === "file") {
          if (/^type nul/i.test(original) || force)
            nextContents = { ...nextContents, [target]: "" };
          else if (!/^touch /i.test(original)) fail("File already exists.");
        } else if (!force) {
          fail(
            `mkdir: An item with the specified name ${fullPath(target)} already exists.`,
          );
        }
      } else {
        const parent = parentOf(target);
        if (parent && !isDirectory(nextEntries, parent)) {
          if (force || itemType === "directory") {
            nextEntries = ensureDir(nextEntries, parent);
          } else {
            fail(
              `mkdir: Could not find a part of the path '${fullPath(target)}'.`,
            );
          }
        }
        if (!failed) {
          const kind = itemType === "directory" ? "dir" : "file";
          const siblings = nextEntries[parent] ?? [];
          nextEntries = {
            ...nextEntries,
            [parent]: [...siblings, { name: leafOf(target), kind }],
          };
          if (kind === "dir" && !nextEntries[target]) {
            nextEntries = { ...nextEntries, [target]: [] };
          }
          if (kind === "file" && nextContents[target] === undefined) {
            nextContents = { ...nextContents, [target]: "" };
          }
          output = `mkdir: created ${kind === "dir" ? "directory" : "file"} ${fullPath(target)}`;
        }
      }
    } else if (program === "set-content") {
      const targetRaw = optionValue(args, "-Path") ?? positionalArgs(args)[0];
      const value =
        optionValue(args, "-Value") ?? positionalArgs(args).slice(1).join(" ");
      const target = targetRaw ? resolveRel(cwd, targetRaw, nextEntries) : null;
      if (!target) {
        fail("echo >: A valid -Path is required.");
      } else if (
        entryKind(nextEntries, target) === "dir" ||
        (parentOf(target) && !isDirectory(nextEntries, parentOf(target)))
      ) {
        fail(`echo >: Could not write to '${fullPath(target)}'.`);
      } else {
        if (!entryKind(nextEntries, target)) {
          const parent = parentOf(target);
          nextEntries = {
            ...nextEntries,
            [parent]: [
              ...(nextEntries[parent] ?? []),
              { name: leafOf(target), kind: "file" },
            ],
          };
        }
        nextContents = { ...nextContents, [target]: value };
      }
    } else if (program === "get-content") {
      const targetRaw = optionValue(args, "-Path") ?? positionalArgs(args)[0];
      const target = targetRaw ? resolveRel(cwd, targetRaw, nextEntries) : null;
      if (target === null || entryKind(nextEntries, target) !== "file") {
        fail(
          `${shell.read}: Cannot find path '${targetRaw ? targetRaw : ""}' because it does not exist.`,
        );
      } else {
        output = nextContents[target] || "(empty file)";
      }
    } else if (program === "remove-item") {
      const targetRaw = optionValue(args, "-Path") ?? positionalArgs(args)[0];
      const target = targetRaw ? resolveRel(cwd, targetRaw, nextEntries) : null;
      const kind = target ? entryKind(nextEntries, target) : null;
      if (!target || !kind) {
        fail(
          `${shell.remove}: Cannot find path '${targetRaw ? targetRaw : ""}' because it does not exist.`,
        );
      } else {
        const parent = parentOf(target);
        const remaining = { ...nextEntries };
        for (const key of Object.keys(remaining)) {
          if (key === target || key.startsWith(target + "/"))
            delete remaining[key];
        }
        remaining[parent] = (remaining[parent] ?? []).filter(
          (entry) => entry.name !== leafOf(target),
        );
        nextEntries = remaining;
        const remainingContents = { ...nextContents };
        for (const key of Object.keys(remainingContents)) {
          if (key === target || key.startsWith(target + "/")) {
            delete remainingContents[key];
          }
        }
        nextContents = remainingContents;
      }
    } else if (program === "node") {
      nativeCode = 0;
      if (args.includes("--version") || args.includes("-v")) {
        output = "v24.11.0";
      } else {
        const fileArg = positionalArgs(args)[0];
        const target = fileArg ? resolveRel(cwd, fileArg, nextEntries) : null;
        if (!target || entryKind(nextEntries, target) !== "file") {
          nativeCode = 1;
          nextSuccess = false;
          output = `node:internal/modules/cjs/loader:1404\n  throw err;\n  ^\n\nError: Cannot find module '${target ? fullPath(target) : (fileArg ?? "")}'\n    at Module._resolveFilename (node:internal/modules/cjs/loader:1404:15)`;
        } else {
          output = `(simulated) Node ran ${fullPath(target)}`;
        }
      }
    } else if (program === "git") {
      nativeCode = 0;
      if (args[0] === "--version") {
        output = shell.unix
          ? "git version 2.47.1"
          : "git version 2.47.1.windows.1";
      } else {
        output = `(simulated) git ${args.join(" ")}`;
      }
    } else if (program === "npm") {
      nativeCode = 0;
      if (args.includes("--version") || args.includes("-v")) {
        output = "11.6.0";
      } else {
        output = `(simulated) npm ${args.join(" ")}`;
      }
    } else if (program === "get-history") {
      output = historyRef.current.length
        ? historyRef.current
            .map((item, index) => `${index + 1}: ${item}`)
            .join("\n")
        : "No history available.";
    } else {
      fail(
        shell.unix
          ? original.split(" ")[0] + ": command not found"
          : `${parts[0]}: The term '${parts[0]}' is not recognized as an internal or external command, operable program or batch file.`,
      );
    }

    if (failed) nextSuccess = false;
    if (nativeCode !== undefined) {
      nextSuccess = nativeCode === 0 && !failed;
    }

    if (nextEntries !== entries) setEntries(nextEntries);
    if (nextContents !== contents) setContents(nextContents);
    if (nextCwd !== cwd) setCwd(nextCwd);
    if (internal !== "$LASTEXITCODE") setLastSuccess(nextSuccess);
    if (nativeCode !== undefined) setLastNativeCode(nativeCode);
    setLines((prev) => [
      ...prev,
      {
        id: nextId.current++,
        input: `${fullPath(cwd)}${shell.prompt} ${original}`,
        command: internal,
        output,
        code: nativeCode,
        failed,
      },
    ]);
    setInput("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    run(input);
  }

  function reset() {
    setEntries(JSON.parse(JSON.stringify(startEntries)));
    setContents({ ...startContents });
    setCwd("");
    setInput("");
    setLastSuccess(true);
    setLastNativeCode(0);
    historyRef.current = [];
    setExecuted([]);
    setLines([
      {
        id: 0,
        output: intro,
      },
    ]);
  }

  const missions = [
    {
      label: "Ask where you are with " + shell.location,
      done: executed
        .map(translate)
        .some((command) => /^get-location\b/i.test(command.trim())),
    },
    {
      label: "Create a folder with mkdir",
      done: lines.some(
        (line) =>
          !!line.command &&
          /^new-item\b.*-itemtype\s+directory/i.test(line.command) &&
          !line.failed,
      ),
    },
    {
      label: "Enter a folder with cd",
      done:
        executed
          .map(translate)
          .some((command) => /^set-location\s+/i.test(command.trim())) &&
        cwd !== "",
    },
    {
      label: "Trigger a failure and read its message",
      done: lines.some((line) => !!line.failed && !!line.input),
    },
    {
      label: "Check the result with " + shell.status,
      done: executed
        .map(translate)
        .some((command) => command.trim() === "$LASTEXITCODE"),
    },
  ];

  const quickCommands = [
    shell.location,
    shell.list,
    "cd native-lab-projects",
    "mkdir mobile-lab",
    "cd mobile-lab",
    "cd missing-folder",
    "node missing-file.js",
    shell.status,
  ];

  return (
    <DemoShell
      kind="terminal"
      title={shell.name + " simulator"}
      subtitle={
        shell.label +
        " · Practice paths and commands here. Check the exit code after running Node with " +
        shell.status +
        "."
      }
    >
      <div className="authoredTerminal">
        <div className="authoredTerminalBar">
          <Terminal size={15} aria-hidden="true" />
          <span>
            {shell.name} — {fullPath(cwd)}
          </span>
          <button type="button" className="sub" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> Reset terminal
          </button>
        </div>
        <div
          className="authoredTerminalOut"
          role="log"
          aria-label="Terminal output"
        >
          {lines.map((line) => (
            <div className="authoredTerminalLine" key={line.id}>
              {line.input && (
                <div className="authoredTerminalCmd">{line.input}</div>
              )}
              {line.output && <pre>{line.output}</pre>}
              {line.code !== undefined ? (
                <span className={line.code === 0 ? "ok" : "error"}>
                  exit code {line.code}
                </span>
              ) : line.failed ? (
                <span className="error">
                  {id === "cmd" ? "ERRORLEVEL 1" : "Command failed"}
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <form className="authoredTerminalInput" onSubmit={submit}>
          <span aria-hidden="true">
            {fullPath(cwd)}
            {shell.prompt}
          </span>
          <input
            aria-label="Terminal command input"
            value={input}
            placeholder={"Type a " + shell.name + " command…"}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => setInput(event.target.value)}
          />
          <button className="primary" type="submit">
            Run
          </button>
        </form>
        <div className="authoredChips" aria-label="Quick commands">
          {quickCommands.map((command) => (
            <button
              type="button"
              className="sub"
              key={command}
              onClick={() => run(command)}
            >
              {command}
            </button>
          ))}
        </div>
        <div className="authoredFs" aria-label="Fake file system">
          <span>Folder at {fullPath(cwd)}</span>
          <div className="authoredChips">
            {childList(entries, cwd).length ? (
              childList(entries, cwd).map((entry) => (
                <span className="tag" key={entry.name}>
                  {entry.kind === "dir" ? "📁" : "📄"} {entry.name}
                </span>
              ))
            ) : (
              <small>(empty)</small>
            )}
          </div>
        </div>
      </div>
      <MissionList items={missions} />
    </DemoShell>
  );
}
