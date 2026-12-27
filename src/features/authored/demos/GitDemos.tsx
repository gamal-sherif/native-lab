import { Plate } from "../../../components/illustrations/Plate";
import { useRef, useState, type FormEvent } from "react";
import { GitBranch, RotateCcw } from "lucide-react";
import { DemoShell, MissionList } from "./DemoShell";

type GitFile = {
  name: string;
  status: "untracked" | "modified" | "staged" | "committed";
};
type Commit = { hash: string; message: string };
type RepoLine = { id: number; command: string; output: string; code: number };

const HASHES = ["7c1e9ab", "4af20d1", "9b3ce72", "c41a8e2", "e92d7f0"];

function initialFiles(): GitFile[] {
  return [
    { name: "README.md", status: "untracked" },
    { name: "App.tsx", status: "untracked" },
  ];
}

export function GitDemo() {
  const [files, setFiles] = useState<GitFile[]>(initialFiles);
  const [initialized, setInitialized] = useState(false);
  const [config, setConfig] = useState({ name: "", email: "" });
  const [commits, setCommits] = useState<Commit[]>([]);
  const [remote, setRemote] = useState("");
  const [remoteCommits, setRemoteCommits] = useState(0);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<RepoLine[]>([
    {
      id: 0,
      command: "",
      output:
        "Simulated Git repository. Try the quick commands below or type git help. Nothing leaves this browser.",
      code: 0,
    },
  ]);
  const nextLine = useRef(1);
  const hashIndex = useRef(0);
  const [did, setDid] = useState<string[]>([]);

  function mark(tag: string) {
    setDid((prev) => [...new Set([...prev, tag])]);
  }

  function pushLine(command: string, output: string, code = 0) {
    setLines((prev) => [
      ...prev,
      { id: nextLine.current++, command, output, code },
    ]);
  }

  function statusText(
    currentFiles: GitFile[],
    currentCommits: Commit[],
  ): string {
    const staged = currentFiles.filter((file) => file.status === "staged");
    const modified = currentFiles.filter((file) => file.status === "modified");
    const untracked = currentFiles.filter(
      (file) => file.status === "untracked",
    );
    const rows = ["On branch main"];
    rows.push(
      currentCommits.length
        ? "Your branch is up to date with 'origin/main'."
        : "No commits yet",
    );
    if (staged.length) {
      rows.push("", "Changes to be committed:");
      staged.forEach((file) =>
        rows.push(
          `  ${file.status === "staged" && !currentCommits.length ? "new file" : "modified"}:   ${file.name}`,
        ),
      );
    }
    if (modified.length) {
      rows.push("", "Changes not staged for commit:");
      modified.forEach((file) => rows.push(`  modified:   ${file.name}`));
    }
    if (untracked.length) {
      rows.push("", "Untracked files:");
      untracked.forEach((file) => rows.push(`  ${file.name}`));
    }
    if (!staged.length && !modified.length && !untracked.length) {
      rows.push("", "nothing to commit, working tree clean");
    } else {
      rows.push(
        "",
        'no changes added to commit (use "git add" and/or "git commit -a")',
      );
    }
    return rows.join("\n");
  }

  function run(raw: string) {
    const command = raw.trim();
    if (!command) return;
    setInput("");
    if (command === "clear") {
      setLines([]);
      return;
    }
    const parts = (command.match(/(?:[^\s"]+|"[^"]*")+/g) ?? []).map((part) =>
      part.replace(/^"|"$/g, ""),
    );

    if (parts[0] !== "git") {
      pushLine(command, `zsh: command not found: ${parts[0]}`, 127);
      return;
    }

    const sub = parts[1];
    if (sub === "help") {
      pushLine(
        command,
        'Supported: git config user.name/email, git init, git status, git add <file|.>, git commit -m "msg", git log --oneline, git remote add origin <url>, git push -u origin main',
      );
      return;
    }
    if (sub === "config") {
      const key = parts[2];
      const value = parts.slice(3).join(" ");
      if (key === "user.name" && value) {
        setConfig((prev) => ({ ...prev, name: value }));
        pushLine(command, `user.name set to ${value}`);
      } else if (key === "user.email" && value) {
        setConfig((prev) => ({ ...prev, email: value }));
        pushLine(command, `user.email set to ${value}`);
      } else {
        pushLine(command, 'usage: git config user.name "Your Name"', 129);
      }
      return;
    }
    if (sub === "init") {
      if (initialized) {
        pushLine(
          command,
          "Reinitialized existing Git repository in /home/you/recipe-app/.git/",
        );
      } else {
        setInitialized(true);
        mark("init");
        pushLine(
          command,
          "Initialized empty Git repository in /home/you/recipe-app/.git/\nDefault branch: main",
        );
      }
      return;
    }
    if (!initialized) {
      pushLine(
        command,
        "fatal: not a git repository (or any of the parent directories): .git",
        128,
      );
      return;
    }
    if (sub === "status") {
      mark("status");
      pushLine(command, statusText(files, commits));
      return;
    }
    if (sub === "add") {
      const target = parts[2];
      if (!target) {
        pushLine(command, "Nothing specified, nothing added.", 1);
        return;
      }
      if (target === "." || target === "-A" || target === "--all") {
        setFiles((prev) =>
          prev.map((file) =>
            file.status === "untracked" || file.status === "modified"
              ? { ...file, status: "staged" }
              : file,
          ),
        );
        mark("add");
        pushLine(command, "");
      } else {
        const exists = files.some((file) => file.name === target);
        if (!exists) {
          pushLine(
            command,
            `fatal: pathspec '${target}' did not match any files`,
            128,
          );
          return;
        }
        setFiles((prev) =>
          prev.map((file) =>
            file.name === target &&
            (file.status === "untracked" || file.status === "modified")
              ? { ...file, status: "staged" }
              : file,
          ),
        );
        mark("add");
        pushLine(command, "");
      }
      return;
    }
    if (sub === "commit") {
      const messageIndex = parts.indexOf("-m");
      const message = messageIndex >= 0 ? parts[messageIndex + 1] : "";
      if (!message) {
        pushLine(command, "error: switch `m` requires a value", 129);
        return;
      }
      if (!config.name || !config.email) {
        pushLine(
          command,
          'Author identity unknown\n\n*** Please tell me who you are.\n\nRun:\n  git config user.name "Your Name"\n  git config user.email "you@example.com"',
          128,
        );
        return;
      }
      const staged = files.filter((file) => file.status === "staged");
      if (!staged.length) {
        pushLine(
          command,
          "On branch main\nChanges not staged for commit / nothing to commit (stage files with git add first)",
          1,
        );
        return;
      }
      const hash = HASHES[hashIndex.current % HASHES.length];
      hashIndex.current += 1;
      setCommits((prev) => [...prev, { hash, message }]);
      setFiles((prev) =>
        prev.map((file) =>
          file.status === "staged" ? { ...file, status: "committed" } : file,
        ),
      );
      mark("commit");
      pushLine(
        command,
        `[main ${hash}] ${message}\n ${staged.length} file${staged.length === 1 ? "" : "s"} changed`,
      );
      return;
    }
    if (sub === "log") {
      if (!commits.length) {
        pushLine(
          command,
          "fatal: your current branch 'main' does not have any commits yet",
          128,
        );
        return;
      }
      pushLine(
        command,
        [...commits]
          .reverse()
          .map((commit) => `${commit.hash} ${commit.message}`)
          .join("\n"),
      );
      return;
    }
    if (sub === "remote") {
      if (parts[2] !== "add" || parts[3] !== "origin" || !parts[4]) {
        pushLine(command, "usage: git remote add origin <url>", 129);
        return;
      }
      if (remote) {
        pushLine(command, "error: remote origin already exists.", 3);
        return;
      }
      setRemote(parts[4]);
      mark("remote");
      pushLine(command, `origin added: ${parts[4]}`);
      return;
    }
    if (sub === "push") {
      if (!remote) {
        pushLine(command, "fatal: No configured push destination.", 128);
        return;
      }
      if (!commits.length) {
        pushLine(command, "error: src refspec main does not match any", 1);
        return;
      }
      if (remoteCommits === commits.length) {
        pushLine(command, "Everything up-to-date");
        return;
      }
      setRemoteCommits(commits.length);
      mark("push");
      pushLine(
        command,
        `Enumerating objects: ${commits.length * 3}, done.\nTo ${remote}\n * [new branch]      main -> main\nbranch 'main' set up to track 'origin/main'.`,
      );
      return;
    }
    pushLine(command, `git: '${sub}' is not a git command. See 'git help'.`, 1);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    run(input);
  }
  function reset() {
    setFiles(initialFiles());
    setInitialized(false);
    setConfig({ name: "", email: "" });
    setCommits([]);
    setRemote("");
    setRemoteCommits(0);
    setLines([
      { id: 0, command: "", output: "Simulated repository reset.", code: 0 },
    ]);
    setDid([]);
    hashIndex.current = 0;
  }
  function stage(name: string) {
    run("git add " + name);
  }

  const working = files.filter(
    (file) => file.status === "untracked" || file.status === "modified",
  );
  const staged = files.filter((file) => file.status === "staged");
  const pushed = commits.length > 0 && remoteCommits === commits.length;

  return (
    <DemoShell
      kind="git"
      title="Git workflow simulator"
      subtitle="Watch files move from your working directory to the staging area, into commits and out to a remote. Type real Git commands below."
    >
      <div className="authoredGitBoard">
        <div className="authoredGitColumn">
          <small>Working directory</small>
          {working.length ? (
            working.map((file) => (
              <div className="authoredGitFile" key={file.name}>
                <span>{file.name}</span>
                <small>{file.status}</small>
                <button
                  type="button"
                  className="sub"
                  aria-label={"Stage " + file.name}
                  onClick={() => stage(file.name)}
                >
                  + Stage
                </button>
              </div>
            ))
          ) : (
            <small className="authoredMuted">
              {initialized ? "No unstaged changes" : "Not a repository yet"}
            </small>
          )}
        </div>
        <div className="authoredGitColumn">
          <small>Staging area</small>
          {staged.length ? (
            staged.map((file) => (
              <div className="authoredGitFile" key={file.name}>
                <span>{file.name}</span>
                <small>staged</small>
              </div>
            ))
          ) : (
            <small className="authoredMuted">Nothing staged</small>
          )}
        </div>
        <div className="authoredGitColumn">
          <small>Repository · main</small>
          {commits.length ? (
            commits.map((commit) => (
              <div className="authoredGitFile" key={commit.hash}>
                <code>{commit.hash}</code>
                <span>{commit.message}</span>
              </div>
            ))
          ) : (
            <small className="authoredMuted">No commits yet</small>
          )}
          <small className={pushed ? "success" : "authoredMuted"}>
            {remote
              ? pushed
                ? "origin/main is up to date"
                : `${commits.length - remoteCommits} commit(s) ahead of origin`
              : "No remote configured"}
          </small>
        </div>
      </div>

      <div
        className="authoredTerminalOut"
        role="log"
        aria-label="Git simulator output"
      >
        {lines.map((line) => (
          <div className="authoredTerminalLine" key={line.id}>
            {line.command && (
              <div className="authoredTerminalCmd">PS&gt; {line.command}</div>
            )}
            {line.output && <pre>{line.output}</pre>}
            {line.command && (
              <span className={line.code === 0 ? "ok" : "error"}>
                exit code {line.code}
              </span>
            )}
          </div>
        ))}
      </div>
      <form className="authoredTerminalInput" onSubmit={submit}>
        <span aria-hidden="true">PS&gt;</span>
        <input
          aria-label="Git command input"
          value={input}
          placeholder="git status"
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => setInput(event.target.value)}
        />
        <button className="primary" type="submit">
          Run
        </button>
      </form>
      <div className="authoredChips" aria-label="Quick Git commands">
        {[
          'git config user.name "Alex Hassan"',
          'git config user.email "alex@example.com"',
          "git init",
          "git status",
          "git add .",
          'git commit -m "Add recipe app"',
          "git log --oneline",
          "git remote add origin https://github.com/you/recipe-app.git",
          "git push -u origin main",
        ].map((command) => (
          <button
            type="button"
            className="sub"
            key={command}
            onClick={() => run(command)}
          >
            {command}
          </button>
        ))}
        <button type="button" className="sub" onClick={reset}>
          <RotateCcw size={13} aria-hidden="true" /> Reset repo
        </button>
      </div>

      <MissionList
        items={[
          {
            label: "Configure user.name and user.email",
            done: !!config.name && !!config.email,
          },
          { label: "Initialize the repository", done: initialized },
          { label: "Stage the files with git add", done: did.includes("add") },
          { label: "Commit the staged snapshot", done: did.includes("commit") },
          { label: "Add the origin remote", done: !!remote },
          { label: "Push main to origin", done: pushed },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Branch + pull request graph                                         */
/* ------------------------------------------------------------------ */
export function BranchPrDemo() {
  const [branch, setBranch] = useState(false);
  const [branchCommits, setBranchCommits] = useState<number>(0);
  const [prOpen, setPrOpen] = useState(false);
  const [merged, setMerged] = useState(false);
  const [did, setDid] = useState<string[]>([]);

  function mark(tag: string) {
    setDid((prev) => [...new Set([...prev, tag])]);
  }
  function reset() {
    setBranch(false);
    setBranchCommits(0);
    setPrOpen(false);
    setMerged(false);
    setDid([]);
  }

  const mainNodes = merged ? ["A", "B", "M"] : ["A", "B"];
  const prStatus = merged
    ? "Merged"
    : prOpen
      ? "Open · awaiting review & checks"
      : branch
        ? "Not opened"
        : "No feature branch";

  return (
    <DemoShell
      kind="branchPr"
      title="Branch & pull request simulator"
      subtitle="Move a feature from branch to review to merged main and watch how the commit graph changes."
    >
      <div className="authoredPrCard">
        <div className="flex wrap">
          <GitBranch size={16} aria-hidden="true" />
          <strong className="grow">PR #12 · Add recipe list</strong>
          <span className={"tag " + (merged ? "ok" : prOpen ? "warn" : "")}>
            {prStatus}
          </span>
        </div>
        <small>
          Feature branch: <code>feature/recipe-list</code> → base:{" "}
          <code>main</code>
        </small>
      </div>

      <svg
        className="authoredGraph"
        viewBox="0 0 520 150"
        role="img"
        aria-label="Git commit graph"
      >
        <title>Git commit graph</title>
        <rect width="520" height="150" rx="10" fill="#151d35" />
        <Plate w={520} h={150} tone="#9283fd" />
        <line
          x1="40"
          y1="50"
          x2={merged ? 470 : 340}
          y2="50"
          stroke="#a3a4b6"
          strokeWidth="3"
        />
        {branch && (
          <>
            <line
              x1="160"
              y1="50"
              x2="230"
              y2="110"
              stroke="#ad99ff"
              strokeWidth="3"
            />
            <line
              x1="230"
              y1="110"
              x2={branchCommits > 1 ? 330 : 230}
              y2="110"
              stroke="#ad99ff"
              strokeWidth="3"
            />
            {merged && (
              <line
                x1={branchCommits > 1 ? 330 : 230}
                y1="110"
                x2="470"
                y2="50"
                stroke="#34b692"
                strokeWidth="3"
              />
            )}
          </>
        )}
        {mainNodes.map((node, index) => (
          <g key={node}>
            <circle
              cx={[80, 160, 470][index]}
              cy="50"
              r="14"
              fill="#12141f"
              stroke={node === "M" ? "#34b692" : "#a3a4b6"}
              strokeWidth="3"
            />
            <text
              x={[80, 160, 470][index]}
              y="55"
              textAnchor="middle"
              fill="#f3f3fa"
              fontSize="12"
              fontFamily="monospace"
            >
              {node}
            </text>
            <text
              x={[80, 160, 470][index]}
              y="26"
              textAnchor="middle"
              fill="#a3a4b6"
              fontSize="10"
              fontFamily="monospace"
            >
              {node === "A"
                ? "init"
                : node === "B"
                  ? "recipe list"
                  : "merge PR #12"}
            </text>
          </g>
        ))}
        {branch &&
          Array.from({ length: branchCommits }, (_, index) => (
            <g key={index}>
              <circle
                cx={230 + index * 100}
                cy="110"
                r="13"
                fill="#12141f"
                stroke="#ad99ff"
                strokeWidth="3"
              />
              <text
                x={230 + index * 100}
                y="115"
                textAnchor="middle"
                fill="#f3f3fa"
                fontSize="12"
                fontFamily="monospace"
              >
                {index === 0 ? "C" : "D"}
              </text>
              <text
                x={230 + index * 100}
                y="138"
                textAnchor="middle"
                fill="#ad99ff"
                fontSize="10"
                fontFamily="monospace"
              >
                feature commit {index + 1}
              </text>
            </g>
          ))}
      </svg>

      <div className="flex wrap">
        <button
          type="button"
          className="sub"
          disabled={branch}
          onClick={() => {
            setBranch(true);
            mark("branch");
          }}
        >
          1. Create feature branch
        </button>
        <button
          type="button"
          className="sub"
          disabled={!branch || branchCommits >= 2 || merged}
          onClick={() => {
            setBranchCommits((count) => count + 1);
            mark("commit");
          }}
        >
          2. Commit on branch
        </button>
        <button
          type="button"
          className="sub"
          disabled={!branch || branchCommits < 1 || prOpen || merged}
          onClick={() => {
            setPrOpen(true);
            mark("pr");
          }}
        >
          3. Open pull request
        </button>
        <button
          type="button"
          className="primary"
          disabled={!prOpen || merged}
          onClick={() => {
            setMerged(true);
            setPrOpen(false);
            mark("merge");
          }}
        >
          4. Merge pull request
        </button>
        <button type="button" className="sub" onClick={reset}>
          <RotateCcw size={13} aria-hidden="true" /> Reset
        </button>
      </div>
      <div className="authoredChips">
        <span className="tag">main: {merged ? "A → B → M" : "A → B"}</span>
        <span className="tag">
          feature/recipe-list:{" "}
          {branch
            ? branchCommits
              ? "C" + (branchCommits > 1 ? " → D" : "")
              : "at B"
            : "not created"}
        </span>
      </div>
      <MissionList
        items={[
          { label: "Create the feature branch", done: did.includes("branch") },
          {
            label: "Commit focused work on the branch",
            done: did.includes("commit"),
          },
          { label: "Open the pull request", done: did.includes("pr") },
          { label: "Merge the PR into main", done: merged },
        ]}
      />
    </DemoShell>
  );
}
