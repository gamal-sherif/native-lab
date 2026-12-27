import { useContext } from "react";
import { TerminalContext } from "../app/TerminalChoice";
import { profile } from "../engines/terminals";
import { useState, useRef, useEffect } from "react";
import {
  Terminal,
  Network,
  Database,
  Boxes,
  Bug,
  RotateCcw,
  Play,
  GitBranch,
} from "lucide-react";
import {
  terminalStart,
  executeTerminal,
  sampleHttpTasks,
  simulateRequest,
  databaseStart,
  executeSql,
  architectureNodes,
  validateArchitecture,
  bugs,
  type ArchitectureEdge,
  type ArchitectureNode,
  type HttpMethod,
  type HttpResponse,
  type DbRow,
} from "../engines/developerLab";
import type { GradeResult } from "../engines/grading";
import { tr } from "../locales/ui";
import "./developer.css";
type T = (en: string, ar: string) => string;
const tabs = [
  { id: "terminal", en: "Terminal & Git", ar: "الطرفية و Git", icon: Terminal },
  { id: "network", en: "HTTP", ar: "الشبكات", icon: Network },
  { id: "database", en: "SQL", ar: "قواعد البيانات", icon: Database },
  { id: "architecture", en: "Architecture", ar: "المعمارية", icon: Boxes },
  { id: "debug", en: "Debugging", ar: "تصحيح الأخطاء", icon: Bug },
];
export function DeveloperLab({
  tab,
  language = "en",
}: {
  tab?: string;
  language?: string;
}) {
  const selected = tabs.some((x) => x.id === tab) ? tab : "terminal";
  const t: T = (en, ar) => tr(language, en, ar);
  return (
    <div className="stack devLab">
      <section className="panel padded devHero">
        <div>
          <h1>{t("Developer lab", "مختبر المطور")}</h1>
          <p>
            {t(
              "Practice daily engineering workflows in safe, local simulations. No real terminal, server or database is accessed.",
              "تدرّب على مهام التطوير اليومية في محاكاة محلية وآمنة. لا يتم الوصول إلى طرفية أو خادم أو قاعدة بيانات حقيقية.",
            )}
          </p>
        </div>
        <Terminal size={42} />
      </section>
      <nav
        className="devTabs"
        aria-label={t("Developer lab tools", "أدوات مختبر المطور")}
      >
        {tabs.map(({ id, en, ar, icon: Icon }) => (
          <a
            key={id}
            href={"#developer-lab/" + id}
            aria-current={selected === id ? "page" : undefined}
          >
            <Icon size={17} />
            {t(en, ar)}
          </a>
        ))}
      </nav>
      {/* Mount the active simulation only. */}
      {selected === "terminal" ? (
        <TerminalLab t={t} />
      ) : selected === "network" ? (
        <NetworkLab t={t} />
      ) : selected === "database" ? (
        <DatabaseLab t={t} />
      ) : selected === "architecture" ? (
        <ArchitectureLab t={t} />
      ) : (
        <DebugLab t={t} />
      )}
    </div>
  );
}
function TerminalLab({ t }: { t: T }) {
  const shell = profile(useContext(TerminalContext));
  const [state, setState] = useState(terminalStart),
    [line, setLine] = useState(""),
    [log, setLog] = useState(
      "Native Lab sandbox\nType help for commands. Start with git status.",
    ),
    [history, setHistory] = useState<string[]>([]);
  const status = useRef(0);
  const cursor = useRef(0);
  const ref = useRef<HTMLPreElement>(null);
  const run = (command: string) => {
    if (!command.trim()) return;
    const report = command.trim().toLowerCase() === shell.status.toLowerCase();
    const result = report
      ? { state, output: String(status.current) }
      : executeTerminal(state, command, shell.id);
    if (
      !report &&
      (shell.id !== "powershell" || /^(node|git)\b/i.test(command.trim()))
    )
      status.current = result.output.startsWith("Error:") ? 1 : 0;
    setState(result.state);
    setLog((old) =>
      (
        old +
        "\n\n" +
        state.branch +
        " " +
        shell.display(state.cwd) +
        shell.prompt +
        " " +
        command +
        "\n" +
        result.output
      ).slice(-18000),
    );
    setHistory((old) => {
      const next = [...old, command].slice(-50);
      cursor.current = next.length;
      return next;
    });
    setLine("");
  };
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [log]);
  return (
    <div className="devSplit">
      <section className="panel padded stack">
        <div className="flex wrap">
          <h2 className="grow">{t("Terminal session", "جلسة الطرفية")}</h2>
          <button
            className="sub"
            onClick={() => {
              if (window.confirm(t("Reset sandbox?", "إعادة تعيين المحاكي؟"))) {
                setState(terminalStart());
                status.current = 0;
                setLog("Sandbox reset. Type help.");
                setHistory([]);
                cursor.current = 0;
                setLine("");
              }
            }}
          >
            <RotateCcw size={15} />
            {t("Reset", "إعادة تعيين")}
          </button>
        </div>
        <p>
          <strong dir="ltr">{shell.label}</strong> ·{" "}
          {t(
            "Simulated files only. Change your terminal in Settings.",
            "ملفات افتراضية فقط. غيّر الطرفية من الإعدادات.",
          )}
        </p>
        <div className="devTerminal" dir="ltr">
          <pre
            ref={ref}
            role="log"
            aria-label={t("Terminal output", "مخرجات الطرفية")}
            tabIndex={0}
          >
            {log}
          </pre>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(line);
            }}
          >
            <span>{shell.prompt}</span>
            <input
              aria-label={t("Terminal command", "أمر الطرفية")}
              value={line}
              maxLength={500}
              spellCheck={false}
              autoComplete="off"
              onChange={(e) => setLine(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp") {
                  e.preventDefault();
                  cursor.current = Math.max(0, cursor.current - 1);
                  setLine(history[cursor.current] ?? "");
                }
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  cursor.current = Math.min(history.length, cursor.current + 1);
                  setLine(history[cursor.current] ?? "");
                }
              }}
            />
            <button className="primary">{t("Run", "تشغيل")}</button>
          </form>
        </div>
        <div className="flex wrap">
          {[
            shell.location,
            shell.list,
            shell.read + " README.md",
            "git status",
            "git log",
            "git branch",
            "help",
          ].map((command) => (
            <button className="sub" key={command} onClick={() => run(command)}>
              <code>{command}</code>
            </button>
          ))}
        </div>
      </section>
      <aside className="stack">
        <section className="panel padded stack">
          <h3>
            <GitBranch size={17} /> {t("Repository", "المستودع")}
          </h3>
          <strong dir="ltr">
            {state.branch} · {state.branches[state.branch]}
          </strong>
          <div className="devOverflow">
            <table className="devTable">
              <thead>
                <tr>
                  <th>{t("Branch", "الفرع")}</th>
                  <th>HEAD</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(state.branches).map(([name, id]) => (
                  <tr key={name}>
                    <td>
                      {name === state.branch ? "● " : ""}
                      {name}
                    </td>
                    <td>{id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>{t("Working files", "ملفات العمل")}</h3>
          {Object.keys(state.files)
            .sort()
            .map((file) => (
              <code key={file} dir="ltr">
                {file}
              </code>
            ))}
          {state.merge && (
            <p className="devWarn">
              {t(
                "Merge in progress. Resolve conflicting files and stage them.",
                "الدمج جارٍ. حل التعارضات وأضف الملفات.",
              )}
            </p>
          )}
        </section>
        <section className="panel padded stack">
          <h3>{t("Practice workflow", "تمرين عملي")}</h3>
          <p>
            {t(
              "Create a feature branch, change a file, stage and commit it, then merge back to main. Commands run only inside this virtual repository.",
              "أنشئ فرعًا، عدّل ملفًا، أضفه وسجّل التغيير ثم ادمجه في main.",
            )}
          </p>
          <pre dir="ltr">
            {"git switch -c feature\n" +
              shell.write("New title", "README.md") +
              '\ngit add README.md\ngit commit -m "Update title"\ngit switch main\ngit merge feature'}
          </pre>
        </section>
      </aside>
    </div>
  );
}
function NetworkLab({ t }: { t: T }) {
  const [tasks, setTasks] = useState(sampleHttpTasks),
    [method, setMethod] = useState<HttpMethod>("GET"),
    [path, setPath] = useState("/tasks"),
    [body, setBody] = useState('{"title":"New task"}'),
    [token, setToken] = useState(true),
    [offline, setOffline] = useState(false),
    [latency, setLatency] = useState(200),
    [response, setResponse] = useState<HttpResponse>(),
    [log, setLog] = useState<
      { method: string; path: string; response: HttpResponse }[]
    >([]);
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const send = () => {
    if (pending) return;
    setPending(true);
    const result = simulateRequest(
      tasks,
      method,
      path,
      body,
      token,
      offline,
      latency,
    );
    timer.current = setTimeout(
      () => {
        setPending(false);
        setResponse(result);
        setTasks(result.tasks);
        setLog((old) =>
          [{ method, path, response: result }, ...old].slice(0, 15),
        );
      },
      Math.min(latency, 3000),
    );
  };
  return (
    <div className="devSplit">
      <section className="panel padded stack">
        <h2>{t("HTTP request simulator", "محاكي طلبات HTTP")}</h2>
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <div className="flex wrap">
            <label>
              {t("Method", "الطريقة")}
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as HttpMethod)}
              >
                <option>GET</option>
                <option>POST</option>
                <option>DELETE</option>
              </select>
            </label>
            <label className="grow">
              {t("Route", "المسار")}
              <input
                dir="ltr"
                value={path}
                onChange={(e) => setPath(e.target.value)}
                maxLength={120}
              />
            </label>
          </div>
          {method === "POST" && (
            <label>
              {t("JSON body", "محتوى JSON")}
              <textarea
                dir="ltr"
                rows={4}
                maxLength={1000}
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </label>
          )}
          <div className="flex wrap">
            <label className="scenarioChip">
              <span>
                <input
                  type="checkbox"
                  checked={token}
                  onChange={(e) => setToken(e.target.checked)}
                />{" "}
                {t("Authorization token", "رمز التفويض")}
              </span>
            </label>
            <label className="scenarioChip">
              <span>
                <input
                  type="checkbox"
                  checked={offline}
                  onChange={(e) => setOffline(e.target.checked)}
                />{" "}
                {t("Offline", "دون اتصال")}
              </span>
            </label>
          </div>
          <label>
            {t("Simulated latency", "زمن الاستجابة المحاكى")}: {latency} ms
            <input
              type="range"
              min={0}
              max={5000}
              step={100}
              value={latency}
              onChange={(e) => setLatency(Number(e.target.value))}
            />
          </label>
          <div className="flex wrap">
            <button className="primary" disabled={pending}>
              <Play size={16} />
              {pending
                ? t("Sending…", "جارٍ الإرسال…")
                : t("Send request", "إرسال الطلب")}
            </button>
            <button
              type="button"
              className="sub"
              disabled={!pending}
              onClick={() => {
                clearTimeout(timer.current);
                setPending(false);
                setResponse({
                  status: 0,
                  label: "Canceled by client",
                  latency: 0,
                  body: null,
                  tasks,
                });
              }}
            >
              {t("Cancel", "إلغاء")}
            </button>
            <button
              type="button"
              className="sub"
              onClick={() => {
                clearTimeout(timer.current);
                setPending(false);
                setTasks(sampleHttpTasks);
                setResponse(undefined);
                setLog([]);
              }}
            >
              {t("Reset server", "إعادة تعيين الخادم")}
            </button>
          </div>
        </form>
        <section aria-live="polite" className="stack">
          <h3>{t("Response", "الاستجابة")}</h3>
          {response ? (
            <>
              <strong
                className={
                  response.status >= 200 && response.status < 300
                    ? "devGood"
                    : "devWarn"
                }
              >
                {response.status === 0 ? "—" : response.status} {response.label}{" "}
                · {response.latency} ms
              </strong>
              <pre dir="ltr">{JSON.stringify(response.body, null, 2)}</pre>
            </>
          ) : (
            <p>
              {t(
                "Send a request to inspect its response.",
                "أرسل طلبًا لفحص الاستجابة.",
              )}
            </p>
          )}
        </section>
      </section>
      <aside className="stack">
        <section className="panel padded stack">
          <h3>{t("Request history", "سجل الطلبات")}</h3>
          {log.length ? (
            log.map((x, i) => (
              <div className="devCheck" key={i}>
                <strong dir="ltr">
                  {x.method} {x.path}
                </strong>
                <small>
                  {x.response.status || "—"} {x.response.label} ·{" "}
                  {x.response.latency} ms
                </small>
              </div>
            ))
          ) : (
            <small>{t("No requests yet.", "لا توجد طلبات بعد.")}</small>
          )}
        </section>
        <section className="panel padded stack">
          <h3>{t("API contract", "عقد API")}</h3>
          <code>GET /tasks</code>
          <code>POST /tasks {"{title}"}</code>
          <code>GET /tasks/1</code>
          <code>DELETE /tasks/1</code>
          <small>
            {t(
              "Try disabling auth, using invalid JSON, or setting latency above 3000 ms. This is a deterministic simulation, not a network call.",
              "جرّب تعطيل التفويض أو JSON غير صحيح أو زمن استجابة فوق ٣٠٠٠ ms.",
            )}
          </small>
          <h3>{t("Server data", "بيانات الخادم")}</h3>
          {tasks.map((task) => (
            <small key={task.id}>
              {task.id} · {task.title}
            </small>
          ))}
        </section>
      </aside>
    </div>
  );
}
function DatabaseLab({ t }: { t: T }) {
  const [db, setDb] = useState(databaseStart),
    [sql, setSql] = useState("SELECT * FROM tasks;"),
    [result, setResult] = useState<DbRow[] | undefined>(),
    [message, setMessage] = useState(""),
    [log, setLog] = useState<string[]>([]);
  const run = (q: string) => {
    const response = executeSql(db, q);
    setDb(response.state);
    setResult(response.rows);
    setMessage(response.message);
    setLog((old) => [q + " → " + response.message, ...old].slice(0, 12));
  };
  return (
    <div className="devSplit">
      <section className="panel padded stack">
        <h2>{t("SQL workspace", "مساحة عمل SQL")}</h2>
        <div className="flex wrap">
          <strong className={db.snapshot ? "devWarn" : "devGood"}>
            {db.snapshot
              ? t("Transaction open", "معاملة مفتوحة")
              : t("Auto-commit mode", "وضع الحفظ التلقائي")}
          </strong>
          <button
            className="sub"
            onClick={() => {
              setDb(databaseStart());
              setResult(undefined);
              setLog([]);
              setMessage("");
            }}
          >
            {t("Reset data", "إعادة تعيين البيانات")}
          </button>
        </div>
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            run(sql);
          }}
        >
          <label>
            {t("SQL statement", "أمر SQL")}
            <textarea
              dir="ltr"
              rows={4}
              maxLength={300}
              value={sql}
              onChange={(e) => setSql(e.target.value)}
            />
          </label>
          <button className="primary">
            {t("Execute statement", "تنفيذ الأمر")}
          </button>
        </form>
        <div className="flex wrap">
          {["BEGIN", "COMMIT", "ROLLBACK", "SELECT * FROM tasks;"].map((q) => (
            <button key={q} className="sub" onClick={() => run(q)}>
              {q}
            </button>
          ))}
        </div>
        {message && <p role="status">{message}</p>}
        <h3>
          {result
            ? t("Query results", "نتائج الاستعلام")
            : t("Current table", "الجدول الحالي")}
        </h3>
        <div className="devOverflow">
          <table className="devTable" dir="ltr">
            <thead>
              <tr>
                <th>id</th>
                <th>title</th>
                <th>done</th>
              </tr>
            </thead>
            <tbody>
              {(result ?? db.rows).map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.title}</td>
                  <td>{r.done}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!(result ?? db.rows).length && (
            <p>{t("No rows.", "لا توجد صفوف.")}</p>
          )}
        </div>
      </section>
      <aside className="stack">
        <section className="panel padded stack">
          <h3>{t("Supported SQL subset", "أوامر SQL المدعومة")}</h3>
          {[
            "SELECT * FROM tasks WHERE done = 0;",
            "INSERT INTO tasks (title) VALUES ('Test app');",
            "UPDATE tasks SET done = 1 WHERE id = 1;",
            "DELETE FROM tasks WHERE id = 2;",
          ].map((q) => (
            <button
              className="sub typeIssue"
              dir="ltr"
              key={q}
              onClick={() => setSql(q)}
            >
              <code>{q}</code>
            </button>
          ))}
          <p>
            {t(
              "Try BEGIN, insert a row, then ROLLBACK. This is an in-memory learning model, not a production SQL engine.",
              "جرّب BEGIN ثم إضافة سجل ثم ROLLBACK. هذا نموذج تعليمي في الذاكرة وليس محرك SQL فعليًا.",
            )}
          </p>
        </section>
        <section className="panel padded stack">
          <h3>{t("Statement history", "سجل الأوامر")}</h3>
          {log.map((item, i) => (
            <code className="devCheck" key={i}>
              {item}
            </code>
          ))}
        </section>
      </aside>
    </div>
  );
}
const positions: Record<ArchitectureNode, [number, number]> = {
  UI: [90, 48],
  Domain: [290, 48],
  Repository: [290, 150],
  API: [90, 252],
  Database: [490, 252],
};
function ArchitectureLab({ t }: { t: T }) {
  const [edges, setEdges] = useState<ArchitectureEdge[]>([
      { from: "UI", to: "API" },
    ]),
    [from, setFrom] = useState<ArchitectureNode>("UI"),
    [to, setTo] = useState<ArchitectureNode>("Domain");
  const problems = validateArchitecture(edges);
  return (
    <div className="devSplit">
      <section className="panel padded stack devArchitecture">
        <h2>{t("Dependency design", "تصميم الاعتماديات")}</h2>
        <svg
          viewBox="0 0 580 302"
          role="img"
          aria-label={t(
            "Layered dependency graph; connections are listed below.",
            "رسم الاعتماديات؛ الاتصالات مدرجة أدناه.",
          )}
        >
          <defs>
            <marker
              id="dev-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path
                d="M0 0 L6 3 L0 6 Z"
                fill="currentColor"
                style={{ animation: "none" }}
              />
            </marker>
          </defs>
          {edges.map(({ from, to }) => {
            const [x, y] = positions[from],
              [a, b] = positions[to];
            const distance = Math.hypot(a - x, b - y) || 1;
            const ux = (a - x) / distance,
              uy = (b - y) / distance;
            const border = Math.min(65 / Math.abs(ux), 23 / Math.abs(uy));
            return (
              <path
                key={from + to}
                d={`M ${x + ux * (border + 2)} ${y + uy * (border + 2)} L ${a - ux * (border + 7)} ${b - uy * (border + 7)}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                markerEnd="url(#dev-arrow)"
              />
            );
          })}
          {architectureNodes.map((n) => {
            const [x, y] = positions[n];
            return (
              <g key={n}>
                <rect
                  x={x - 65}
                  y={y - 23}
                  width={130}
                  height={46}
                  rx={11}
                  fill="var(--bg)"
                  stroke="var(--border)"
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y={y + 5}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="600"
                  fill="currentColor"
                >
                  {n}
                </text>
              </g>
            );
          })}
        </svg>
        <form
          className="flex wrap"
          onSubmit={(e) => {
            e.preventDefault();
            if (
              from !== to &&
              !edges.some((edge) => edge.from === from && edge.to === to)
            )
              setEdges((old) => [...old, { from, to }]);
          }}
        >
          <label>
            {t("From", "من")}
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value as ArchitectureNode)}
            >
              {architectureNodes.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            {t("To", "إلى")}
            <select
              value={to}
              onChange={(e) => setTo(e.target.value as ArchitectureNode)}
            >
              {architectureNodes.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <button
            className="primary"
            disabled={
              from === to || edges.some((e) => e.from === from && e.to === to)
            }
          >
            {t("Connect", "ربط")}
          </button>
          <button
            type="button"
            className="sub"
            onClick={() => setEdges([{ from: "UI", to: "API" }])}
          >
            {t("Reset", "إعادة تعيين")}
          </button>
        </form>
        {edges.map((e, i) => (
          <div className="flex wrap devCheck" key={e.from + e.to}>
            <code className="grow" dir="ltr">
              {e.from} → {e.to}
            </code>
            <button
              className="sub"
              onClick={() => setEdges((old) => old.filter((_, j) => j !== i))}
            >
              {t("Remove", "إزالة")}
            </button>
          </div>
        ))}
      </section>
      <aside className="panel padded stack">
        <h3>{t("Architecture review", "مراجعة المعمارية")}</h3>
        <p>
          {t(
            "For this simplified layered design, UI calls Domain, Domain calls Repository, and Repository can reach API and Database. Remove direct UI-to-infrastructure dependencies and cycles.",
            "في هذا النموذج المبسط: UI تتصل بـ Domain ثم Repository، ومنه إلى API وDatabase. أزل الاعتماديات المباشرة والدورات.",
          )}
        </p>
        <div aria-live="polite">
          {problems.length ? (
            problems.map((p) => (
              <p className="devCheck devWarn" key={p}>
                {p}
              </p>
            ))
          ) : (
            <strong className="devGood">
              ✓{" "}
              {t(
                "All dependency rules satisfied",
                "تم استيفاء كل قواعد الاعتماديات",
              )}
            </strong>
          )}
        </div>
      </aside>
    </div>
  );
}
function DebugLab({ t }: { t: T }) {
  const [selected, setSelected] = useState(bugs[0].id);
  const exercise = bugs.find((b) => b.id === selected)!;
  return (
    <div className="stack">
      <section className="panel padded stack">
        <h2>{t("Bug fixing drills", "تمارين تصحيح الأخطاء")}</h2>
        <div className="devTabs">
          {bugs.map((b) => (
            <button
              className={b.id === selected ? "primary" : "sub"}
              aria-pressed={b.id === selected}
              onClick={() => setSelected(b.id)}
              key={b.id}
            >
              {b.title}
            </button>
          ))}
        </div>
      </section>
      <BugWorkspace key={exercise.id} exercise={exercise} t={t} />
    </div>
  );
}
function BugWorkspace({
  exercise,
  t,
}: {
  exercise: (typeof bugs)[number];
  t: T;
}) {
  const key = "lab-draft:debug-" + exercise.id;
  const [source, setSource] = useState(() => {
      try {
        return localStorage.getItem(key) ?? exercise.task.starter;
      } catch {
        return exercise.task.starter;
      }
    }),
    [result, setResult] = useState<GradeResult>(),
    [busy, setBusy] = useState(false),
    [hint, setHint] = useState(false),
    [message, setMessage] = useState("");
  const token = useRef(0),
    worker = useRef<Worker | null>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function stop() {
    token.current++;
    worker.current?.terminate();
    worker.current = null;
    clearTimeout(timer.current);
  }
  useEffect(
    () => () => {
      stop();
    },
    [],
  );
  function change(value: string) {
    stop();
    setSource(value);
    setResult(undefined);
    setBusy(false);
    try {
      localStorage.setItem(key, value);
    } catch {
      setMessage(t("Storage unavailable.", "التخزين غير متاح."));
    }
  }
  function run() {
    stop();
    const id = token.current;
    setBusy(true);
    setResult(undefined);
    setMessage("");
    const finish = (report?: GradeResult, error?: string) => {
      if (token.current !== id) return;
      stop();
      setBusy(false);
      setResult(report);
      if (error) setMessage(error);
    };
    try {
      const w = new Worker(
        new URL("../engines/runner.worker.ts", import.meta.url),
        { type: "module" },
      );
      worker.current = w;
      w.onmessage = (e) =>
        finish(
          e.data.grade,
          e.data.error ??
            (!e.data.grade ? "No grade result received." : undefined),
        );
      w.onerror = () =>
        finish(undefined, t("Grader unavailable.", "مدقق الكود غير متاح."));
      timer.current = setTimeout(
        () => finish(undefined, t("Grading timed out.", "انتهت مهلة الفحص.")),
        20000,
      );
      w.postMessage({
        source,
        grade: { task: exercise.task, additional: exercise.extra },
      });
    } catch (e) {
      finish(undefined, String(e));
    }
  }
  return (
    <div className="devSplit">
      <section className="panel padded stack">
        <h3>{exercise.title}</h3>
        <p>{exercise.prompt}</p>
        <label>
          {t("Editable code", "الكود القابل للتعديل")}
          <textarea
            dir="ltr"
            spellCheck={false}
            rows={10}
            maxLength={30000}
            value={source}
            onChange={(e) => change(e.target.value)}
            style={{ fontFamily: "monospace", fontSize: "0.9rem" }}
          />
        </label>
        <div className="flex wrap">
          <button className="primary" disabled={busy} onClick={run}>
            {busy
              ? t("Running…", "جارٍ التشغيل…")
              : t("Run tests", "شغّل الاختبارات")}
          </button>
          <button
            className="sub"
            onClick={() => {
              if (window.confirm(t("Reset code?", "إعادة تعيين الكود؟")))
                change(exercise.task.starter);
            }}
          >
            {t("Reset code", "إعادة تعيين الكود")}
          </button>
          <button
            className="sub"
            aria-expanded={hint}
            onClick={() => setHint(!hint)}
          >
            {t("Reference fix", "الحل المرجعي")}
          </button>
        </div>
        {message && <p role="status">{message}</p>}
        {hint && <pre dir="ltr">{exercise.task.solution}</pre>}
      </section>
      <section className="panel padded stack">
        <h3>{t("Test report", "تقرير الاختبارات")}</h3>
        <div aria-live="polite">
          {result ? (
            <>
              <strong className={result.ok ? "devGood" : "devWarn"}>
                {result.ok
                  ? t("All tests passed", "نجحت جميع الاختبارات")
                  : t("Some tests failed", "فشلت بعض الاختبارات")}
              </strong>
              {result.checks.map((c) => (
                <div className="devCheck" key={c.name}>
                  <strong>
                    {c.ok ? "✓" : "×"} {c.name}
                  </strong>
                  <code dir="ltr">
                    {c.detail ??
                      (c.ok
                        ? c.actual
                        : "Expected " +
                          c.expected +
                          "; received " +
                          (c.actual ?? "no result"))}
                  </code>
                </div>
              ))}
            </>
          ) : (
            <p>
              {t(
                "Fix the buggy function and run the tests. The code executes in the same isolated engine as lessons.",
                "أصلح الدالة ثم شغّل الاختبارات. ينفّذ الكود في نفس المحرك المعزول المستخدم في الدروس.",
              )}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
