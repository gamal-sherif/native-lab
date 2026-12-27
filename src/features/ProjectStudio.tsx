import { useEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  CheckCircle2,
  ChevronRight,
  Code2,
  FileCode2,
  FolderOpen,
  RotateCcw,
} from "lucide-react";
import { Editor } from "../components/Editor";
import {
  studioProjects,
  studioFiles,
  studioKey,
  readStudioFiles,
  loadStudio,
  expoSource,
  storeZip,
  type StudioProject,
  type StudioCheck,
} from "../engines/projectStudio";
import {
  type WorkspaceFiles,
  validWorkspacePath,
} from "../engines/workspaceFiles";
import type { TypeIssue } from "../engines/typecheck";
import { tr } from "../locales/ui";
import "./developer.css";

export function ProjectStudio({
  id,
  language = "en",
}: {
  id?: string;
  language?: string;
}) {
  const project = studioProjects.find((p) => p.id === id);
  const t = (en: string, ar: string) => tr(language, en, ar);
  if (project)
    return (
      <StudioWorkspace key={project.id} project={project} language={language} />
    );
  return (
    <div className="stack devLab">
      <section className="panel padded devHero">
        <div>
          <h1>{t("Project studio", "استوديو المشاريع")}</h1>
          <p>
            {t(
              "Six guided React Native applications. Write the logic, run real code, validate milestones and take your Expo project with you.",
              "ستة تطبيقات React Native موجهة. اكتب المنطق، شغّل الكود، تحقق من المراحل وصدّر مشروع Expo.",
            )}
          </p>
        </div>
        <Code2 size={48} aria-hidden="true" />
      </section>
      <div className="devCards">
        {studioProjects.map((p, i) => (
          <a
            className="panel padded devCard"
            key={p.id}
            href={"#project-studio/" + p.id}
          >
            <div className="devProjectMark">
              <span>{["✓", "$", "✎", "◐", "⌕", "?"][i]}</span>
              <small>{t("3 milestones", "٣ مراحل")}</small>
            </div>
            <h2>{t(p.title, p.ar)}</h2>
            <p>{p.summary}</p>
            <span className="devCardLink">
              {t("Open workspace", "افتح مساحة العمل")}{" "}
              <ChevronRight size={16} />
            </span>
          </a>
        ))}
      </div>
      <p className="muted">
        {t(
          "Your source is saved locally and included in workspace backups. These optional practice projects do not change course certificate requirements.",
          "يُحفظ الكود محلياً وفي النسخ الاحتياطية. لا تغير هذه المشاريع الاختيارية متطلبات الشهادة.",
        )}
      </p>
    </div>
  );
}
function StudioWorkspace({
  project,
  language,
}: {
  project: StudioProject;
  language: string;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [files, setFiles] = useState<WorkspaceFiles>(() =>
    loadStudio(project, localStorage),
  );
  const [active, setActive] = useState("logic/apply.ts"),
    [path, setPath] = useState("");
  const [checks, setChecks] = useState<StudioCheck[][]>(),
    [issues, setIssues] = useState<TypeIssue[]>(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  const [reveal, setReveal] = useState(false);
  const generation = useRef(0),
    worker = useRef<Worker | null>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function stop() {
    generation.current++;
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
  useEffect(() => {
    try {
      localStorage.setItem(studioKey(project.id), JSON.stringify(files));
    } catch {
      setMessage(
        tr(
          language,
          "Storage unavailable. Export your source to keep it.",
          "التخزين غير متاح. صدّر الكود للاحتفاظ به.",
        ),
      );
    }
  }, [files, project.id, language]);
  function update(next: WorkspaceFiles) {
    try {
      readStudioFiles(project.id, next);
      stop();
      setFiles(next);
      setChecks(undefined);
      setIssues(undefined);
      setBusy(false);
      setMessage("");
    } catch (e) {
      setMessage(String(e));
    }
  }
  function validate() {
    stop();
    const token = generation.current;
    setBusy(true);
    setMessage("");
    setIssues(undefined);
    setChecks(undefined);
    const fail = (message: string) => {
      if (generation.current !== token) return;
      stop();
      setBusy(false);
      setMessage(message);
    };
    function typeCheck() {
      if (generation.current !== token) return;
      try {
        const w = new Worker(
          new URL("../engines/typecheck.worker.ts", import.meta.url),
          { type: "module" },
        );
        worker.current = w;
        w.onmessage = (e) => {
          if (generation.current !== token) return;
          if (e.data.error) {
            fail(e.data.error);
            return;
          }
          stop();
          setBusy(false);
          setIssues(e.data.issues ?? []);
        };
        w.onerror = () =>
          fail(t("Type checker unavailable.", "مدقق الأنواع غير متاح."));
        timer.current = setTimeout(
          () => fail(t("Type checking timed out.", "انتهت مهلة فحص الأنواع.")),
          20000,
        );
        w.postMessage({ files });
      } catch (e) {
        fail(String(e));
      }
    }
    try {
      const w = new Worker(
        new URL("../engines/runner.worker.ts", import.meta.url),
        { type: "module" },
      );
      worker.current = w;
      w.onmessage = (e) => {
        if (generation.current !== token) return;
        if (e.data.error || !Array.isArray(e.data.studio)) {
          fail(e.data.error ?? "No project validation result.");
          return;
        }
        w.terminate();
        worker.current = null;
        clearTimeout(timer.current);
        setChecks(e.data.studio);
        typeCheck();
      };
      w.onerror = () =>
        fail(t("Project grader could not start.", "تعذر بدء مدقق المشروع."));
      timer.current = setTimeout(
        () => fail(t("Project validation timed out.", "انتهت مهلة التحقق.")),
        20000,
      );
      w.postMessage({ studio: { id: project.id, files } });
    } catch (e) {
      fail(String(e));
    }
  }
  function download() {
    try {
      const zip = storeZip(expoSource(project, files));
      const url = URL.createObjectURL(
        new Blob([zip], { type: "application/zip" }),
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = "native-lab-" + project.id + "-expo.zip";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage(
        t(
          "Expo source exported. Run npm install and npm start in the extracted folder.",
          "تم تصدير مشروع Expo. ثبّت الاعتماديات وشغّل المشروع بعد فك الضغط.",
        ),
      );
    } catch (e) {
      setMessage(String(e));
    }
  }
  const passed =
    checks?.filter((group) => group.every((x) => x.ok)).length ?? 0;
  return (
    <div className="stack devLab">
      <a href="#project-studio" className="quiet">
        {t("← All studio projects", "كل مشاريع الاستوديو")}
      </a>
      <section className="panel padded devHero">
        <div>
          <h1>{t(project.title, project.ar)}</h1>
          <p>{project.summary}</p>
        </div>
        <div className="devScore">
          <strong>{passed}/3</strong>
          <small>{t("Milestones verified", "المراحل المجتازة")}</small>
          <progress
            max={3}
            value={passed}
            aria-label={t("Milestones verified", "المراحل المجتازة")}
          />
        </div>
      </section>
      <div className="devMilestones" aria-live="polite">
        {project.milestones.map((m, i) => (
          <section
            className="panel padded stack"
            key={m.title}
            data-complete={checks?.[i]?.every((c) => c.ok)}
          >
            <div className="flex wrap">
              <span className="devStep">{i + 1}</span>
              <h3>{m.title}</h3>
              {checks?.[i]?.every((c) => c.ok) && (
                <CheckCircle2 className="devGood" aria-label="Passed" />
              )}
            </div>
            <p>{m.requirement}</p>
            {checks?.[i] && (
              <details>
                <summary>
                  {checks[i].filter((c) => c.ok).length}/{checks[i].length}{" "}
                  {t("checks passed", "اختبارات ناجحة")}
                </summary>
                {checks[i].map((c) => (
                  <div className="devCheck" key={c.name}>
                    <strong className={c.ok ? "devGood" : "devWarn"}>
                      {c.ok ? "✓" : "×"} {c.name}
                    </strong>
                    {!c.ok && (
                      <>
                        <code>
                          {t("Expected", "المتوقع")}: {c.expected}
                        </code>
                        <code>
                          {t("Received", "النتيجة")}: {c.actual}
                        </code>
                      </>
                    )}
                  </div>
                ))}
              </details>
            )}
          </section>
        ))}
      </div>
      <div className="panel padded flex wrap devToolbar">
        <button className="primary" disabled={busy} onClick={validate}>
          <CheckCircle2 size={17} />
          {busy
            ? t("Validating…", "جارٍ التحقق…")
            : t("Validate project", "تحقق من المشروع")}
        </button>
        <button className="sub" onClick={download}>
          <ArrowDownToLine size={17} />
          {t("Export Expo ZIP", "تصدير Expo ZIP")}
        </button>
        <button
          className="sub"
          onClick={() => setReveal(!reveal)}
          aria-expanded={reveal}
        >
          {t("Reference solution", "الحل المرجعي")}
        </button>
        <button
          className="sub"
          onClick={() => {
            if (
              window.confirm(
                t(
                  "Reset this project's files?",
                  "إعادة تعيين ملفات هذا المشروع؟",
                ),
              )
            ) {
              update(studioFiles(project));
              setActive("logic/apply.ts");
            }
          }}
        >
          <RotateCcw size={16} />
          {t("Reset", "إعادة تعيين")}
        </button>
      </div>
      {message && (
        <p className="panel padded" role="status">
          {message}
        </p>
      )}
      {issues && (
        <section className="panel padded stack" aria-live="polite">
          <strong className={issues.length ? "devWarn" : "devGood"}>
            {issues.length
              ? t("TypeScript issues: ", "مشكلات TypeScript: ") + issues.length
              : t(
                  "TypeScript passed in the browser preview",
                  "TypeScript: لا توجد مشكلات في تعريفات المحاكي",
                )}
          </strong>
          {issues.map((d, i) => (
            <code className="devCheck" key={i}>
              {d.file}:{d.line}:{d.column} — {d.message}
            </code>
          ))}
        </section>
      )}
      {reveal && (
        <section className="panel padded stack">
          <h3>{t("Reference implementation", "التنفيذ المرجعي")}</h3>
          <p>
            {t(
              "Compare with your code. This does not change your file or mark a milestone as passed.",
              "قارن بالكود الخاص بك. لا يغير هذا ملفك أو يسجل نجاح المرحلة.",
            )}
          </p>
          <pre dir="ltr">{studioFiles(project, true)["logic/apply.ts"]}</pre>
        </section>
      )}
      <div className="playgroundGrid">
        <aside className="panel padded stack filePanel">
          <div className="flex">
            <FolderOpen size={18} />
            <strong>{t("Project files", "ملفات المشروع")}</strong>
          </div>
          {Object.keys(files).map((name) => (
            <div
              className={"fileRow" + (name === active ? " active" : "")}
              key={name}
            >
              <button
                aria-pressed={name === active}
                onClick={() => setActive(name)}
                title={name}
              >
                <FileCode2 size={15} />
                <span dir="ltr">{name}</span>
              </button>
              {!["App.tsx", "logic/apply.ts"].includes(name) && (
                <button
                  aria-label={t("Delete ", "حذف ") + name}
                  onClick={() => {
                    if (window.confirm(t("Delete file?", "حذف الملف؟"))) {
                      const next = { ...files };
                      delete next[name];
                      update(next);
                      if (active === name) setActive("App.tsx");
                    }
                  }}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              const name = path.trim();
              if (
                !validWorkspacePath(name) ||
                Object.hasOwn(files, name) ||
                Object.keys(files).length >= 16
              ) {
                setMessage(
                  t(
                    "Enter a unique relative JS/TS path (max 16 files).",
                    "أدخل مسار JS/TS نسبيًا وفريدًا (١٦ ملفًا كحد أقصى).",
                  ),
                );
                return;
              }
              update({ ...files, [name]: "// Add code here\n" });
              setActive(name);
              setPath("");
            }}
          >
            <label>
              {t("New file", "ملف جديد")}
              <input
                dir="ltr"
                placeholder="components/Row.tsx"
                value={path}
                onChange={(e) => setPath(e.target.value)}
              />
            </label>
            <button className="sub">{t("Add file", "أضف ملفًا")}</button>
          </form>
          <small>
            {t(
              "Edit logic/apply.ts first. Preview App.tsx to see it working. Tests check logic and immutability; device behavior needs Expo testing.",
              "ابدأ بتحرير logic/apply.ts. عاين App.tsx لترى النتيجة. الاختبارات تتحقق من المنطق وعدم تعديل المدخلات.",
            )}
          </small>
        </aside>
        <div className="playgroundMain" dir="ltr">
          <Editor
            key={project.id}
            name={"studio-" + project.id}
            initial={studioFiles(project)["App.tsx"]}
            blank
            workspace={{
              files,
              active,
              onChange: (value) => update({ ...files, [active]: value }),
              onReset: () => {
                if (window.confirm(t("Reset this file?", "إعادة تعيين الملف؟")))
                  update({
                    ...files,
                    [active]: studioFiles(project)[active] ?? "",
                  });
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
