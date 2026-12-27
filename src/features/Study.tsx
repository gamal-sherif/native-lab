import { recommendations } from "../engines/recommendations";
import { lessonRoute } from "../content/v7/catalog";
import { Plate } from "../components/illustrations/Plate";
import { useEffect, useState, useContext } from "react";
import {
  BookOpen,
  Check,
  ChevronRight,
  FileCode2,
  FolderTree,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { projects, byId, modules, lessons } from "../content/catalog";
import { repairs, diagnostics, repairProgram } from "../content/diagnostics";
import { projectFiles } from "../content/projectFiles";
import { Code } from "../simulations/Labs";
import { InlineCode } from "../components/InlineCode";
import { CodeEditor } from "../components/CodeEditor";
import { formatCode } from "../engines/codeIntel";
import { Language } from "../locales/Translation";
import type { Progress } from "../storage/progress";

export function Architecture({
  p,
  selected = 0,
}: {
  p: number;
  selected?: number;
}) {
  const files = projectFiles(p),
    h = 170 + (files.length - 2) * 50;
  return (
    <svg
      viewBox={"0 0 580 " + h}
      role="img"
      aria-label={"File architecture for " + projects[p].name}
      className="architectureSvg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="580" height={h} rx="16" fill="#10182e" />
      <Plate w={580} h={h} tone="#8e83fb" />
      <path d="M290 68 V94" stroke="#89d8fa" strokeWidth="2" />
      <rect
        x="190"
        y="18"
        width="200"
        height="50"
        rx="9"
        fill={selected === 0 ? "#654ad7" : "#293354"}
      />
      <text x="290" y="49" textAnchor="middle" fill="#fff" fontSize="14">
        App.tsx
      </text>
      <rect
        x="140"
        y="94"
        width="300"
        height="50"
        rx="9"
        fill={selected === 1 ? "#654ad7" : "#293354"}
      />
      <text x="290" y="124" textAnchor="middle" fill="#fff" fontSize="14">
        {files[1].path}
      </text>
      {files.slice(2).map((f, i) => (
        <g key={f.path}>
          <path
            d={"M290 144 V" + (170 + i * 50 + 20) + " H310"}
            stroke="#89d8fa"
            strokeWidth="2"
            fill="none"
          />
          <rect
            x="310"
            y={170 + i * 50}
            width="254"
            height="38"
            rx="8"
            fill={selected === i + 2 ? "#654ad7" : "#1f2c48"}
          />
          <text x="322" y={194 + i * 50} fill="#fff" fontSize="13">
            {f.path}
          </text>
        </g>
      ))}
      <text x="20" y={h - 15} fontSize="11" fill="#b8b2d7">
        Entry → screen → supporting modules
      </text>
    </svg>
  );
}
const comparisons = [
  [
    "Single-file starter",
    "Multi-file example",
    "Learn the entire flow in one place",
    "Separate screen logic and reusable modules",
  ],
  [
    "Local state",
    "Persistent storage",
    "Immediate component updates",
    "Survives native app restarts when implemented",
  ],
  [
    "Mock service",
    "Real service",
    "Deterministic offline learning",
    "Needs real networking, security and error handling",
  ],
];
export function ProjectStudy({
  p: initial,
  embedded = false,
}: {
  p: number;
  embedded?: boolean;
}) {
  const [p, P] = useState(initial),
    [i, I] = useState(0),
    [compare, C] = useState(0),
    [answer, A] = useState("");
  const files = projectFiles(p),
    f = files[i] || files[0],
    c = comparisons[compare];
  return (
    <div className="stack">
      {!embedded && (
        <div className="flex wrap">
          {projects.map((pr, j) => (
            <button
              key={pr.id}
              className={p === j ? "selected" : "sub"}
              onClick={() => {
                P(j);
                I(0);
                A("");
              }}
            >
              {pr.name}
            </button>
          ))}
        </div>
      )}
      <div className="panel padded stack">
        <div className="flex">
          <FolderTree />
          <h2>Project architecture · {projects[p].name}</h2>
        </div>
        <Architecture p={p} selected={i} />
        <small>
          Explore the final build as real separate source files, rather than
          editing a wireframe.
        </small>
        <div className="fileStudy">
          <div className="fileList">
            {files.map((file, j) => (
              <button
                className={i === j ? "selected" : "sub"}
                key={file.path}
                onClick={() => I(j)}
              >
                <FileCode2 />
                <span>{file.path}</span>
              </button>
            ))}
          </div>
          <div className="stack">
            <strong>{f.path}</strong>
            <p>{f.role}</p>
            <Code code={f.code} />
            <a
              className="sub"
              download={f.path.split("/").pop()}
              href={
                "data:text/plain;charset=utf-8," + encodeURIComponent(f.code)
              }
            >
              Download file
            </a>
          </div>
        </div>
        <small>
          Keep these relative paths in your Expo project. The browser's
          single-file editor remains a simulated preview; the source archive
          contains all modular files together.
        </small>
      </div>
      <div className="panel padded stack">
        <h3>Compare approaches</h3>
        <label>
          Comparison
          <select value={compare} onChange={(e) => C(+e.target.value)}>
            {comparisons.map((x, j) => (
              <option key={j} value={j}>
                {x[0]} vs {x[1]}
              </option>
            ))}
          </select>
        </label>
        <div className="cards pair">
          <div className="contrast">
            <strong>{c[0]}</strong>
            <p>{c[2]}</p>
          </div>
          <div className="contrast">
            <strong>{c[1]}</strong>
            <p>{c[3]}</p>
          </div>
        </div>
        <h3>Architecture checkpoint</h3>
        <p>
          Which file connects the app entry point to the screen and its
          supporting logic?
        </p>
        {files.map((x, j) => (
          <button
            key={x.path}
            className={answer === x.path ? "selected" : "sub"}
            onClick={() => A(x.path)}
          >
            {x.path}
            {answer === x.path && j === 1 && <Check />}
          </button>
        ))}
        {answer && (
          <p role="status">
            {answer === files[1].path
              ? "Correct. The screen brings state, actions and modules together."
              : "Try tracing the arrows from App.tsx to its dependencies."}
          </p>
        )}
      </div>
    </div>
  );
}

export function ErrorLibrary({ id }: { id?: string }) {
  const [q, Q] = useState(""),
    [cat, C] = useState("All");
  const lang = useContext(Language),
    cats = ["All", ...new Set(diagnostics.map((x) => x.category))];
  const list = diagnostics.filter(
    (x) =>
      (cat === "All" || cat === x.category) &&
      [x.title, x.tags, x.why, x.ar]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <div className="stack">
      <input
        aria-label="Find an error"
        placeholder="Search symptoms, errors or fixes"
        value={q}
        onChange={(e) => Q(e.target.value)}
      />
      <div className="flex wrap">
        {cats.map((c) => (
          <button
            key={c}
            className={cat === c ? "selected" : "sub"}
            onClick={() => C(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <small>{list.length} troubleshooting entries</small>
      {list.map((d) => (
        <details
          className="panel padded diagnostic"
          key={d.id}
          open={id === d.id ? true : undefined}
        >
          <summary>
            <strong>{d.title}</strong> <small>{d.category}</small>
          </summary>
          <div className="stack">
            <p>
              <InlineCode text={d.why} />
            </p>
            {lang === "ar" && (
              <p dir="rtl" lang="ar">
                {d.ar}
              </p>
            )}
            <div className="cards pair">
              <div className="stack">
                <small className="danger">Before</small>
                <Code code={d.bad} />
              </div>
              <div className="stack">
                <small className="success">After</small>
                <Code code={d.good} />
              </div>
            </div>
            <p>
              <strong>Verify:</strong> <InlineCode text={d.verify} />
            </p>
            <div className="flex wrap">
              <a className="link" href={"#lesson/" + lessonRoute(d.lesson)}>
                {byId(d.lesson)?.name}
              </a>
              {d.repair && (
                <a className="sub" href={"#toolkit/repair/" + d.repair}>
                  Practice this fix <ChevronRight />
                </a>
              )}
            </div>
          </div>
        </details>
      ))}
      {!list.length && (
        <p>No matches. Try “undefined”, “network” or “storage”.</p>
      )}
    </div>
  );
}

function RepairTask({
  r,
  onSolved,
}: {
  r: (typeof repairs)[number];
  onSolved?: (id: string) => void;
}) {
  const key = "repair:draft:" + r.id;
  const [text, T] = useState(() => {
      try {
        return localStorage.getItem(key) ?? r.broken;
      } catch {
        return r.broken;
      }
    }),
    [result, R] = useState<{ actual?: unknown; error?: string; ok: boolean }[]>(
      [],
    ),
    [error, E] = useState(""),
    [busy, B] = useState(false),
    [formatting, Fmt] = useState(false);
  const [solved, S] = useState(() => {
    try {
      return localStorage.getItem("repair:solved:" + r.id) === "true";
    } catch {
      return false;
    }
  });
  const lang = useContext(Language);
  useEffect(() => {
    try {
      localStorage.setItem(key, text);
    } catch {}
  }, [key, text]);
  const worker = useState<{ worker?: Worker; timer?: number }>(() => ({}))[0];
  useEffect(
    () => () => {
      worker.worker?.terminate();
      clearTimeout(worker.timer);
    },
    [worker],
  );
  async function formatDraft() {
    if (formatting || busy) return;
    Fmt(true);
    try {
      T(await formatCode(text));
      R([]);
      E("");
    } catch (formatError) {
      E(
        formatError instanceof Error
          ? formatError.message
          : "Could not format code.",
      );
    } finally {
      Fmt(false);
    }
  }
  function run() {
    worker.worker?.terminate();
    clearTimeout(worker.timer);
    R([]);
    E("");
    B(true);
    const w = (worker.worker = new Worker(
      new URL("../engines/runner.worker.ts", import.meta.url),
      { type: "module" },
    ));
    const end = () => {
      w.terminate();
      clearTimeout(worker.timer);
      B(false);
    };
    w.onmessage = (e) => {
      end();
      if (e.data.error) {
        E(e.data.error);
        return;
      }
      try {
        const rows = e.data.logs
          .slice(-r.cases.length)
          .map((s: string) => JSON.parse(s));
        if (
          rows.length !== r.cases.length ||
          rows.some((x: any) => typeof x.ok !== "boolean")
        )
          throw Error();
        R(rows);
        if (rows.every((x: any) => x.ok)) {
          S(true);
          try {
            localStorage.setItem("repair:solved:" + r.id, "true");
          } catch {}
          onSolved?.(r.id);
        }
      } catch {
        E("Return a value from solve(x). Keep the test output unchanged.");
      }
    };
    w.onerror = () => {
      end();
      E("Preview failed. Try again.");
    };
    worker.timer = window.setTimeout(() => {
      end();
      E("Run stopped. Check loops and recursion.");
    }, 8000);
    w.postMessage({ source: repairProgram(r, text) });
  }
  return (
    <div className="panel padded stack repair">
      <div className="flex">
        <h2 className="grow">{r.title}</h2>
        {solved && <small className="success">Passed previously</small>}
      </div>
      <p>{r.challenge}</p>
      {lang === "ar" && (
        <p dir="rtl" lang="ar">
          {r.ar}
        </p>
      )}
      <CodeEditor
        label="Repair code"
        value={text}
        onFormat={formatDraft}
        onChange={(next) => {
          T(next);
          R([]);
          E("");
        }}
      />
      <div className="flex wrap">
        <button className="primary" disabled={busy} onClick={run}>
          <Play />
          {busy ? "Running…" : "Run tests"}
        </button>
        <button
          className="sub"
          type="button"
          title="Format code (Shift+Alt+F)"
          aria-label="Format code"
          disabled={formatting || busy}
          onClick={formatDraft}
        >
          <Sparkles />
          {formatting ? "Formatting…" : "Format code"}
        </button>
        <button
          className="sub"
          disabled={busy}
          onClick={() => {
            T(r.broken);
            R([]);
            E("");
          }}
        >
          <RotateCcw />
          Reset
        </button>
        <small>
          {result.length > 0
            ? result.filter((x) => x.ok).length +
              " / " +
              r.cases.length +
              " tests pass"
            : r.cases.length + " tests ready"}
        </small>
      </div>
      {error && (
        <p role="alert" className="danger">
          {error}
        </p>
      )}
      <div className="testResults">
        {r.cases.map((c, i) => (
          <div key={i} className="testRow">
            <span
              className={result[i]?.ok ? "success" : result[i] ? "danger" : ""}
            >
              {result[i] ? (result[i].ok ? "PASS" : "FAIL") : "CASE " + (i + 1)}
            </span>
            <code>{JSON.stringify(c.input)}</code>
            <small>
              Expected:{" "}
              <code className="inlineCode">{JSON.stringify(c.output)}</code>
            </small>
            {result[i] && (
              <small>
                Actual:{" "}
                <code className="inlineCode">
                  {result[i].error ??
                    JSON.stringify(result[i].actual) ??
                    "undefined"}
                </code>
              </small>
            )}
          </div>
        ))}
      </div>
      <details>
        <summary>Hint</summary>
        <p>
          <InlineCode text={r.why} />
        </p>
      </details>
      <details>
        <summary>Worked solution</summary>
        <Code code={r.fixed} />
      </details>
      <a className="link" href={"#lesson/" + lessonRoute(r.lesson)}>
        Review {byId(r.lesson)?.name}
      </a>
      <small>
        Tests are instructional, not a secure exam; cases check values and
        whether the input was preserved.
      </small>
    </div>
  );
}
export function RepairLab({
  id,
  onSolved,
}: {
  id?: string;
  onSolved?: (id: string) => void;
}) {
  const [i, I] = useState(
    Math.max(
      0,
      repairs.findIndex((r) => r.id === id),
    ),
  );
  return (
    <div className="stack">
      <div className="flex wrap">
        {repairs.map((r, j) => (
          <button
            className={i === j ? "selected" : "sub"}
            key={r.id}
            onClick={() => I(j)}
          >
            {r.title}
          </button>
        ))}
      </div>
      <RepairTask key={i} r={repairs[i]} onSolved={onSolved} />
    </div>
  );
}
export { recommendations } from "../engines/recommendations";

export function Review({
  p,
  compact = false,
}: {
  p: Progress;
  compact?: boolean;
}) {
  const { missed, next, verified } = recommendations(p);
  const count = (key: string) => {
    try {
      return localStorage.getItem(key) === "true";
    } catch {
      return false;
    }
  };
  const passedChecks = projects
      .flatMap((pr) => pr.steps)
      .filter((s) => count("assessment:passed:" + s.id)).length,
    repairCount = repairs.filter((r) => count("repair:solved:" + r.id)).length;
  return (
    <section className="panel padded stack">
      <div className="flex">
        <BookOpen />
        <h2 className="grow">Learning review</h2>
        <small>
          {verified}/{lessons.length} interactive lesson quizzes passed
        </small>
      </div>
      <div className="reviewMetrics">
        <div>
          <strong>{p.done.length}</strong>
          <small>Lessons marked complete</small>
        </div>
        <div>
          <strong>{missed.length}</strong>
          <small>Latest attempt incorrect</small>
        </div>
        <div>
          <strong>{verified}</strong>
          <small>Verified quiz passes</small>
        </div>
      </div>
      {missed.length > 0 ? (
        <>
          <h3>Revisit mistakes</h3>
          {missed.slice(0, compact ? 3 : 20).map((l) => (
            <a
              className="reviewRow"
              href={"#lesson/" + lessonRoute(l.id)}
              key={l.id}
            >
              <span>
                <InlineCode text={l.name} />
              </span>
              <small>{p.attempts?.[l.id]?.wrong} incorrect attempts</small>
              <ChevronRight />
            </a>
          ))}
        </>
      ) : (
        <p>
          No recent incorrect answers recorded. Practice a quiz to get
          personalized review suggestions.
        </p>
      )}
      {!compact && (
        <>
          <h3>Quiz coverage by module (interactive lessons)</h3>
          {modules.map((mod) => {
            const items = mod.lessons;
            if (!items.length) return null;
            const n = items.filter((l) => p.passed.includes(l.id)).length;
            return (
              <div key={mod.id} className="stack">
                <div className="flex">
                  <strong className="grow">{mod.title}</strong>
                  <small>
                    {n}/{items.length}
                  </small>
                </div>
                <div className="progress">
                  <div style={{ width: (100 * n) / items.length + "%" }} />
                </div>
              </div>
            );
          })}
        </>
      )}
      <h3>Ready to learn</h3>
      {next.map((l) => (
        <a
          key={l.id}
          className="reviewRow"
          href={"#lesson/" + lessonRoute(l.id)}
        >
          <InlineCode text={l.name} />
          <ChevronRight />
        </a>
      ))}
      <div className="flex wrap">
        <a className="sub" href="#challenges">
          Practice & review
        </a>
        <a className="sub" href="#toolkit/repair">
          Fix code
        </a>
      </div>
      <p>
        {passedChecks}/25 project checkpoints passed in the simulator ·{" "}
        {repairCount}/{repairs.length} repair drills passed previously.
      </p>
      <small>
        Coverage reflects quiz results, not professional mastery.
        Recommendations use recorded errors and lesson prerequisites.
      </small>
    </section>
  );
}
