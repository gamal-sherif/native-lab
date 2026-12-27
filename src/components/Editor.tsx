import type { WorkspaceFiles } from "../engines/workspaceFiles";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  ReactNode,
  CSSProperties,
} from "react";
import { Play, RotateCcw, Sparkles } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { InlineCode } from "./InlineCode";
import { CodeEditor } from "./CodeEditor";
import { formatCode } from "../engines/codeIntel";
import { Timeline } from "./Timeline";
import { refSlug } from "../content/reference";
import type { AssessmentResult } from "../engines/assessment";
import { projects } from "../content/catalog";
import type { ViewNode, TraceFrame } from "../engines/runtime";
type Packet = {
  events?: string[];
  frames?: TraceFrame[];
  root?: ViewNode;
  logs?: string[];
  error?: string;
};
const safeStyles = new Set(
  "backgroundColor color width height margin marginTop padding paddingTop gap borderRadius borderWidth borderColor fontSize fontWeight textAlign alignItems justifyContent flexDirection flexWrap".split(
    " ",
  ),
);
function renderNode(
  node: unknown,
  send: (h: number, v?: string | boolean) => void,
  path = "0",
  depth = 0,
): ReactNode {
  if (depth > 22 || node == null || typeof node === "boolean") return null;
  if (typeof node === "number" || typeof node === "string") return String(node);
  if (Array.isArray(node))
    return node.map((x, i) => renderNode(x, send, path + "." + i, depth + 1));
  const { t, s, label, v, placeholder, max, h, c, disabled } = node as ViewNode;
  const style: CSSProperties = Object.fromEntries(
    Object.entries(s || {}).filter(
      ([k, v]) =>
        safeStyles.has(k) &&
        ((typeof v === "number" && Math.abs(v) < 1500) ||
          (typeof v === "string" && /^[\w%# .-]{1,40}$/.test(v))),
    ),
  );
  // Convert React Native axis shortcuts to browser styles for the preview.
  for (const [source, target] of [
    ["marginVertical", "marginBlock"],
    ["marginHorizontal", "marginInline"],
    ["paddingVertical", "paddingBlock"],
    ["paddingHorizontal", "paddingInline"],
  ] as const) {
    const value = (s as Record<string, unknown> | undefined)?.[source];
    if (typeof value === "number" && Math.abs(value) < 1500)
      style[target] = value;
  }
  if (style.borderWidth != null) style.borderStyle = "solid";
  const children = renderNode(c, send, path + ".c", depth + 1);
  if (t === "Button" || t === "Pressable")
    return (
      <button
        key={path}
        data-node={path}
        className={
          t === "Pressable" && !style.backgroundColor
            ? "previewPressable"
            : "primary"
        }
        style={style}
        disabled={disabled || h == null}
        onClick={() => h != null && send(h)}
      >
        {t === "Button" ? String(label) : children}
      </button>
    );
  if (t === "TextInput")
    return (
      <Field
        key={path}
        path={path}
        style={style}
        v={String(v ?? "")}
        placeholder={String(placeholder || "")}
        max={max}
        disabled={disabled}
        send={(v) => h != null && send(h, v)}
      />
    );
  if (t === "Switch")
    return (
      <button
        key={path}
        data-node={path}
        role="switch"
        aria-label={(node as ViewNode).alt || "Preview switch"}
        aria-checked={Boolean(v)}
        disabled={disabled || h == null}
        className="sub"
        style={style}
        onClick={() => h != null && send(h, !v)}
      >
        {v ? "On" : "Off"}
      </button>
    );
  if (t === "Image")
    return (
      <div
        key={path}
        data-node={path}
        role="img"
        aria-label={(node as ViewNode).alt || "Simulated image"}
        className="previewImage"
        style={style}
      >
        Image placeholder
      </div>
    );
  if (t === "ActivityIndicator")
    return (
      <div key={path} role="status" data-node={path} style={style}>
        Loading…
      </div>
    );
  if (t === "Text")
    return (
      <span key={path} data-node={path} style={style}>
        {children}
      </span>
    );
  return (
    <div
      key={path}
      data-node={path}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        ...(t === "ScrollView" ? { overflowY: "auto", maxHeight: 470 } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
function Field({
  path,
  style,
  v,
  send,
  placeholder,
  max,
  disabled,
}: {
  path: string;
  style: CSSProperties;
  v: string;
  send: (s: string) => void;
  placeholder: string;
  max?: number;
  disabled?: boolean;
}) {
  const [value, set] = useState(v);
  useEffect(() => set(v), [v]);
  return (
    <input
      data-node={path}
      style={style}
      aria-label={placeholder || "Preview input"}
      placeholder={placeholder}
      value={value}
      maxLength={max}
      disabled={disabled}
      onChange={(e) => {
        set(e.target.value);
        send(e.target.value);
      }}
    />
  );
}
function tree(
  node: unknown,
  path = "0",
  depth = 0,
): { path: string; depth: number; node: ViewNode }[] {
  if (depth > 22 || !node || typeof node !== "object") return [];
  if (Array.isArray(node))
    return node.flatMap((n, i) => tree(n, path + "." + i, depth));
  const n = node as ViewNode;
  if (!n.t) return [];
  return [{ path, depth, node: n }, ...tree(n.c, path + ".c", depth + 1)].slice(
    0,
    120,
  );
}
export function Editor({
  initial,
  name,
  blank,
  check,
  assessment,
  onAssessmentPassed,
  workspace,
}: {
  initial: string;
  name: string;
  blank?: boolean;
  check?: (code: string) => string;
  assessment?: { p: number; n: number };
  onAssessmentPassed?: () => void;
  workspace?: {
    files: WorkspaceFiles;
    active: string;
    onChange: (value: string) => void;
    onReset: () => void;
  };
}) {
  const key = "lab-draft:" + name;
  const [draft, setDraft] = useState(() => {
    try {
      return localStorage.getItem(key) ?? initial;
    } catch {
      return initial;
    }
  });
  const text = workspace?.files[workspace.active] ?? draft;
  const T = workspace?.onChange ?? setDraft;
  const files = workspace?.files;
  const [executedFiles, setExecutedFiles] = useState<WorkspaceFiles>();
  const [device, setDevice] = useState("360");
  const [inspect, I] = useState(false),
    [selected, S] = useState("0");
  const [executed, executedText] = useState("");
  const [packet, P] = useState<Packet>({}),
    [busy, B] = useState(false),
    [revision, R] = useState(0),
    [msg, M] = useState(""),
    [auto, A] = useState(!blank),
    [formatting, setFormatting] = useState(false);
  const worker = useRef<Worker | null>(null);
  const testWorker = useRef<Worker | null>(null),
    testTimer = useRef(0);
  const [testBusy, TB] = useState(false),
    [testResults, TR] = useState<AssessmentResult[]>([]),
    [testError, TE] = useState("");
  function testDraft() {
    if (!assessment) return;
    testWorker.current?.terminate();
    clearTimeout(testTimer.current);
    TB(true);
    TR([]);
    TE("");
    const w = (testWorker.current = new Worker(
      new URL("../engines/runner.worker.ts", import.meta.url),
      { type: "module" },
    ));
    const end = () => {
      w.terminate();
      clearTimeout(testTimer.current);
      TB(false);
    };
    w.onmessage = (e) => {
      end();
      if (e.data.error) {
        TE(e.data.error);
        return;
      }
      const rows = e.data.assessment as AssessmentResult[];
      TR(rows);
      if (rows.length && rows.every((r) => r.ok)) {
        try {
          localStorage.setItem(
            "assessment:passed:" +
              projects[assessment.p].steps[assessment.n].id,
            "true",
          );
        } catch {}
        onAssessmentPassed?.();
      }
    };
    w.onerror = () => {
      end();
      TE("Tests could not start.");
    };
    testTimer.current = window.setTimeout(() => {
      end();
      TE("Test run timed out. Check loops and recursion.");
    }, 10000);
    w.postMessage({ assessment, source: text });
  }
  async function formatDraft() {
    if (formatting) return;
    setFormatting(true);
    M("");
    try {
      const next = await formatCode(text);
      T(next);
      TR([]);
      TE("");
      M("Formatted code.");
    } catch (error) {
      M(error instanceof Error ? error.message : "Could not format code.");
    } finally {
      setFormatting(false);
    }
  }
  const watchdog = useRef(0);
  const start = useCallback(() => {
    executedText(text);
    setExecutedFiles(files ? { ...files } : undefined);
    worker.current?.terminate();
    B(true);
    P({});
    const w = (worker.current = new Worker(
      new URL("../engines/runner.worker.ts", import.meta.url),
      { type: "module" },
    ));
    function stop() {
      clearTimeout(watchdog.current);
      B(false);
    }
    const limit = () => {
      clearTimeout(watchdog.current);
      watchdog.current = window.setTimeout(() => {
        w.terminate();
        P({ error: "Run stopped. Try a smaller example." });
        B(false);
      }, 8000);
    };
    w.onmessage = (e) => {
      stop();
      P(e.data);
    };
    w.onerror = () => {
      stop();
      P({
        error:
          "The browser could not start the preview. Try again or open Expo Snack.",
      });
    };
    w.postMessage({ source: files?.["App.tsx"] ?? text, files });
    limit();
    R((x) => x + 1);
  }, [text, files]);
  useEffect(
    () => () => {
      worker.current?.terminate();
      testWorker.current?.terminate();
      clearTimeout(testTimer.current);
      clearTimeout(watchdog.current);
    },
    [],
  );
  useEffect(() => {
    try {
      if (!files) localStorage.setItem(key, text);
    } catch {}
    if (!auto) return;
    const id = setTimeout(start, 480);
    return () => clearTimeout(id);
  }, [text, auto, key, start, files]);
  const send = (h: number, v?: string | boolean) => {
    if (!Number.isInteger(h)) return;
    worker.current?.postMessage({ h, v });
    clearTimeout(watchdog.current);
    watchdog.current = window.setTimeout(() => {
      worker.current?.terminate();
      P({ error: "Preview timed out." });
    }, 4000);
  };
  const nodes = tree(packet.root),
    active = nodes.find((n) => n.path === selected) || nodes[0],
    executedLine = active?.node.line
      ? ((active.node.file && executedFiles
          ? (executedFiles[active.node.file] ?? "")
          : executed
        ).split("\n")[active.node.line - 1] ?? "")
      : "",
    logText = Array.isArray(packet.logs)
      ? packet.logs.map(String).join("\n")
      : "";
  return (
    <div className="panel editor">
      <div className="bar">
        <strong>{workspace?.active ?? "Code editor"}</strong>
        <div className="flex">
          <button
            type="button"
            title="Format code (Shift+Alt+F)"
            aria-label="Format code"
            disabled={formatting || testBusy}
            onClick={formatDraft}
          >
            <Sparkles />
            {formatting ? "Formatting…" : "Format"}
          </button>
          <CopyButton text={text} iconOnly title="Copy code" />
          <button
            title="Reset code"
            onClick={() => {
              if (workspace) {
                workspace.onReset();
                return;
              }
              if (
                text === initial ||
                window.confirm("Reset this draft to the starter?")
              ) {
                T(initial);
                TR([]);
                TE("");
                M("");
                A(true);
              }
            }}
          >
            <RotateCcw />
          </button>
        </div>
      </div>
      <CodeEditor
        label="Edit code"
        value={text}
        disabled={testBusy}
        onFormat={formatDraft}
        onChange={(next) => {
          T(next);
          M("");
          TR([]);
          TE("");
        }}
      />
      <div className="flex wrap tools">
        <button className="primary" onClick={start}>
          <Play />
          Run
        </button>
        {name.includes(".") && text.trim() && (
          <a
            className="sub"
            download="App.tsx"
            href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
          >
            Export App.tsx
          </a>
        )}
        <label className="inline">
          <input
            type="checkbox"
            checked={auto}
            onChange={(e) => A(e.target.checked)}
          />
          Live
        </label>
        {check && (
          <button className="sub" onClick={() => M(check(text))}>
            Check blank
          </button>
        )}
        {assessment && (
          <button className="sub" disabled={testBusy} onClick={testDraft}>
            {testBusy ? "Testing…" : "Run checkpoint tests"}
          </button>
        )}
        <small role="status">
          <InlineCode text={msg} />
        </small>
      </div>
      {assessment && (testResults.length > 0 || testError) && (
        <section className="tools stack">
          <strong>Checkpoint results</strong>
          {testError && (
            <p className="danger">
              <InlineCode text={testError} />
            </p>
          )}
          {testResults.map((r, i) => (
            <div key={i} className="testRow">
              <strong className={r.ok ? "success" : "danger"}>
                {r.ok ? "PASS" : "FAIL"}
              </strong>
              <span>
                <InlineCode text={r.name} />
              </span>
              <small>
                <InlineCode text={r.detail} />
              </small>
            </div>
          ))}
          <small>
            Tests use the current draft and known sample controls in a fresh
            mock preview; native behavior and production services still need
            device testing.
          </small>
        </section>
      )}
      <div className={"output" + (inspect ? " inspecting" : "")} key={revision}>
        {busy ? (
          "Running…"
        ) : packet.error ? (
          <>
            <p className="danger">
              <InlineCode text={packet.error} />
            </p>
            <a className="link" href="#toolkit/errors">
              Debugging guide
            </a>
          </>
        ) : (
          <>
            {packet.root && (
              <>
                <div className="flex wrap">
                  <button
                    className={inspect ? "selected" : "sub"}
                    aria-pressed={inspect}
                    onClick={() => I(!inspect)}
                  >
                    {inspect ? "Exit inspector" : "Inspect components"}
                  </button>
                  {workspace && (
                    <label className="inline">
                      Device width{" "}
                      <select
                        aria-label="Preview device width"
                        value={device}
                        onChange={(e) => setDevice(e.target.value)}
                      >
                        <option value="320">320 · compact</option>
                        <option value="360">360 · phone</option>
                        <option value="412">412 · large</option>
                        <option value="720">720 · tablet</option>
                      </select>
                    </label>
                  )}
                  <small>
                    {inspect
                      ? "Select a rendered element or its tree entry. Preview actions are paused."
                      : "Interactive preview"}
                  </small>
                </div>
                <div
                  className={
                    (name.includes(".") || workspace ? "previewDevice " : "") +
                    (inspect ? "inspectPreview" : "")
                  }
                  style={
                    workspace
                      ? {
                          width: device + "px",
                          maxWidth: "100%",
                          marginInline: "auto",
                        }
                      : undefined
                  }
                  onClickCapture={(e) => {
                    if (inspect) {
                      e.preventDefault();
                      e.stopPropagation();
                      const path = (e.target as Element)
                        .closest("[data-node]")
                        ?.getAttribute("data-node");
                      if (path) S(path);
                    }
                  }}
                  onKeyDownCapture={(e) => {
                    if (inspect && ["Enter", " "].includes(e.key)) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                >
                  {renderNode(packet.root, inspect ? () => {} : send)}
                </div>
                {inspect && active && (
                  <div className="inspectorGrid">
                    <div className="stack">
                      <strong>Rendered tree</strong>
                      {nodes.map((n) => (
                        <button
                          key={n.path}
                          className={
                            active.path === n.path ? "selected" : "sub"
                          }
                          style={{ marginLeft: Math.min(n.depth, 5) * 7 }}
                          onClick={() => S(n.path)}
                        >
                          {n.node.component || n.node.t}
                        </button>
                      ))}
                    </div>
                    <div className="stack">
                      <h3>{active.node.component || active.node.t}</h3>
                      <small>
                        {active.node.file ? active.node.file + " · " : ""}Source
                        line {active.node.line || "not available"}
                      </small>
                      {active.node.line && (
                        <div className="copyableBlock mini">
                          <div className="copyableBlockBar">
                            <span>Executed line</span>
                            <CopyButton text={executedLine} compact />
                          </div>
                          <pre>{executedLine}</pre>
                        </div>
                      )}
                      {Object.entries(active.node.props || {}).map(([k, v]) => (
                        <div className="propRead" key={k}>
                          <code>{k}</code>
                          <span>{v}</span>
                        </div>
                      ))}
                      <a
                        className="link"
                        href={
                          "#anatomy/" +
                          refSlug(active.node.component || active.node.t)
                        }
                      >
                        Component reference
                      </a>
                    </div>
                  </div>
                )}
              </>
            )}
            {logText && (
              <div className="copyableBlock mini">
                <div className="copyableBlockBar">
                  <span>Console output</span>
                  <CopyButton text={logText} compact />
                </div>
                <pre>{logText}</pre>
              </div>
            )}
            {!packet.root && !packet.logs?.length && (
              <small>Run a component or use console.log to see output.</small>
            )}
          </>
        )}
      </div>
      {Array.isArray(packet.events) && packet.events.length > 0 && (
        <details className="tools">
          <summary>Visual debugger · {packet.events.length} events</summary>
          <Timeline
            key={revision}
            frames={packet.events.map(String)}
            source={executed}
            files={executedFiles}
            snapshots={packet.frames}
            title="Replay execution"
          />
        </details>
      )}
      <small className="tools">
        Web preview · Supported React Native components. Timers run in sequence,
        fetch returns sample data and storage resets on Run.{" "}
        {workspace
          ? "Use workspace validation to check TypeScript."
          : "Runtime execution strips TypeScript annotations."}
      </small>
    </div>
  );
}
