import { useEffect, useRef, useState, useContext } from "react";
import { Language } from "../locales/Translation";
import { tr } from "../locales/ui";
import {
  FileCode2,
  FolderOpen,
  Plus,
  Trash2,
  CheckCircle2,
  Download,
  Upload,
} from "lucide-react";
import { Editor } from "../components/Editor";
import {
  loadWorkspace,
  validateWorkspace,
  validWorkspacePath,
  workspaceStarter,
  WORKSPACE_KEY,
  WORKSPACE_ENTRY,
  type WorkspaceFiles,
} from "../engines/workspaceFiles";
import type { TypeIssue } from "../engines/typecheck";
import "./playground.css";

export function Playground() {
  const language = useContext(Language);
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [files, setFiles] = useState<WorkspaceFiles>(() =>
    loadWorkspace(localStorage),
  );
  const [active, setActive] = useState(WORKSPACE_ENTRY);
  const [path, setPath] = useState("");
  const [message, setMessage] = useState("");
  const [diagnostics, setDiagnostics] = useState<TypeIssue[]>();
  const [checking, setChecking] = useState(false);
  const [version, setVersion] = useState("");
  const ref = useRef<Worker | null>(null);
  const timer = useRef(0),
    importRef = useRef<HTMLInputElement>(null);
  const checked = useRef<WorkspaceFiles | undefined>(undefined);
  useEffect(() => {
    try {
      localStorage.setItem(WORKSPACE_KEY, JSON.stringify(files));
    } catch {
      setMessage(
        "Browser storage is unavailable. Export your files to keep them.",
      );
    }
  }, [files]);
  useEffect(
    () => () => {
      ref.current?.terminate();
      clearTimeout(timer.current);
    },
    [],
  );
  function change(next: WorkspaceFiles) {
    ref.current?.terminate();
    ref.current = null;
    clearTimeout(timer.current);
    setChecking(false);
    setDiagnostics(undefined);
    setMessage("");
    setFiles(next);
  }
  function createFile() {
    const target = path.trim();
    if (
      !validWorkspacePath(target) ||
      Object.hasOwn(files, target) ||
      Object.keys(files).length >= 16
    ) {
      setMessage("Enter a new relative JS/TS path (up to 16 files).");
      return;
    }
    change({ ...files, [target]: "// Add your code here\n" });
    setActive(target);
    setPath("");
  }
  function check() {
    ref.current?.terminate();
    clearTimeout(timer.current);
    setChecking(true);
    setDiagnostics(undefined);
    setMessage("");
    checked.current = { ...files };
    const w = (ref.current = new Worker(
      new URL("../engines/typecheck.worker.ts", import.meta.url),
      { type: "module" },
    ));
    function end() {
      if (ref.current === w) {
        ref.current = null;
        w.terminate();
        clearTimeout(timer.current);
        setChecking(false);
      }
    }
    w.onmessage = (e) => {
      if (ref.current !== w) return;
      end();
      if (e.data.error) setMessage(e.data.error);
      else {
        setDiagnostics(e.data.issues);
        setVersion(e.data.version);
      }
    };
    w.onerror = () => {
      end();
      setMessage("The TypeScript checker could not start.");
    };
    timer.current = window.setTimeout(() => {
      end();
      setMessage("Type checking timed out.");
    }, 20000);
    w.postMessage({ files: checked.current });
  }
  async function importFiles(file: File) {
    try {
      if (file.size > 220000) throw Error("Workspace file is too large.");
      const next = validateWorkspace(JSON.parse(await file.text()));
      if (window.confirm("Replace your current playground files?")) {
        change(next);
        setActive(WORKSPACE_ENTRY);
      }
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : "Could not import workspace.",
      );
    }
    if (importRef.current) importRef.current.value = "";
  }
  const total = Object.values(files).reduce((n, text) => n + text.length, 0);
  return (
    <div className="playground stack">
      <section className="panel playgroundHero">
        <div>
          <div className="eyebrow">
            {t("LOCAL WORKSPACE", "مساحة العمل المحلية")}
          </div>
          <h2>{t("Build across files", "طوّر عبر عدة ملفات")}</h2>
          <p>
            {t(
              "Edit a small React Native project, inspect real execution and run the TypeScript compiler against the workspace.",
              "حرّر مشروع React Native صغيرًا وافحص التنفيذ الفعلي وشغّل مترجم TypeScript.",
            )}
          </p>
        </div>
        <div className="playgroundStats">
          <strong>{Object.keys(files).length} files</strong>
          <small>{total.toLocaleString()} characters</small>
          <small>Entry · App.tsx</small>
        </div>
      </section>
      <div className="playgroundGrid">
        <aside className="panel padded stack filePanel">
          <div className="flex">
            <FolderOpen size={19} />
            <strong>{t("Explorer", "المستكشف")}</strong>
          </div>
          {Object.keys(files)
            .sort((a, b) =>
              a === WORKSPACE_ENTRY
                ? -1
                : b === WORKSPACE_ENTRY
                  ? 1
                  : a.localeCompare(b),
            )
            .map((name) => (
              <div
                key={name}
                className={"fileRow" + (active === name ? " active" : "")}
              >
                <button
                  title={name}
                  aria-pressed={active === name}
                  onClick={() => setActive(name)}
                >
                  <FileCode2 size={16} />
                  <span>{name}</span>
                  {diagnostics?.some((d) => d.file === name) && (
                    <i className="danger">!</i>
                  )}
                </button>
                {name !== WORKSPACE_ENTRY && (
                  <button
                    type="button"
                    aria-label={"Delete " + name}
                    onClick={() => {
                      if (!window.confirm("Delete " + name + "?")) return;
                      const next = { ...files };
                      delete next[name];
                      change(next);
                      if (active === name) setActive(WORKSPACE_ENTRY);
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            ))}
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              createFile();
            }}
          >
            <label htmlFor="new-workspace-path">New file</label>
            <input
              id="new-workspace-path"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              placeholder="utils/format.ts"
            />
            <button className="sub" type="submit">
              <Plus size={16} /> {t("Add file", "أضف ملفًا")}
            </button>
          </form>
          <div className="fileActions stack">
            <button className="primary" onClick={check} disabled={checking}>
              {checking ? "Checking…" : "Check types"}
            </button>
            <a
              className="sub"
              download="native-lab-workspace.json"
              href={
                "data:application/json;charset=utf-8," +
                encodeURIComponent(JSON.stringify(files, null, 2))
              }
            >
              <Download size={16} />{" "}
              {t("Export workspace", "تصدير مساحة العمل")}
            </a>
            <button className="sub" onClick={() => importRef.current?.click()}>
              <Upload size={16} />{" "}
              {t("Import workspace", "استيراد مساحة العمل")}
            </button>
            <input
              type="file"
              accept=".json,application/json"
              hidden
              ref={importRef}
              onChange={(e) => {
                if (e.target.files?.[0]) void importFiles(e.target.files[0]);
              }}
            />
            <button
              className="sub"
              onClick={() => {
                if (
                  window.confirm("Reset all playground files to the starter?")
                ) {
                  change({ ...workspaceStarter });
                  setActive(WORKSPACE_ENTRY);
                }
              }}
            >
              {t("Reset workspace", "إعادة تعيين مساحة العمل")}
            </button>
          </div>
          <small>
            {t(
              "Files are saved to this browser and included in workspace backups. Use relative imports. External packages are limited to the teaching preview.",
              "تُحفظ الملفات في المتصفح وتُضمّن في النسخ الاحتياطية. استخدم استيرادات نسبية. الحزم الخارجية محدودة بالمعاينة التعليمية.",
            )}
          </small>
        </aside>
        <div className="stack playgroundMain">
          {message && (
            <div role="status" className="panel padded danger">
              {message}
            </div>
          )}
          {diagnostics && (
            <section
              className="panel padded stack typeReport"
              aria-label={t("TypeScript diagnostics", "تشخيصات TypeScript")}
            >
              <div className="flex">
                <strong className={diagnostics.length ? "danger" : "success"}>
                  {diagnostics.length ? (
                    diagnostics.length + " type errors"
                  ) : (
                    <>
                      <CheckCircle2 size={17} />{" "}
                      {t("No type errors", "لا توجد أخطاء أنواع")}
                    </>
                  )}
                </strong>
                <small>TypeScript {version}</small>
              </div>
              {diagnostics.map((d, i) => (
                <button
                  className="sub typeIssue"
                  key={i}
                  onClick={() => {
                    if (files[d.file] !== undefined) setActive(d.file);
                  }}
                >
                  <code>
                    {d.file || "Workspace"}:{d.line}:{d.column} · TS{d.code}
                  </code>
                  <span>{d.message}</span>
                </button>
              ))}
              <small>
                Real TypeScript checking with standard ES2022 libraries and the
                preview's supported React Native declarations. A native project
                needs its own package types and build.
              </small>
            </section>
          )}
          <Editor
            initial={workspaceStarter[WORKSPACE_ENTRY]}
            name="playground"
            blank
            workspace={{
              files,
              active,
              onChange: (value) => {
                try {
                  change(validateWorkspace({ ...files, [active]: value }));
                } catch (e) {
                  setMessage(String(e));
                }
              },
              onReset: () => {
                if (window.confirm("Reset " + active + "?"))
                  change({
                    ...files,
                    [active]: workspaceStarter[active] ?? "",
                  });
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
