import { useEffect, useRef, useState } from "react";
import { Check, Play, RotateCcw, Sparkles } from "lucide-react";
import { byId, type Lesson } from "../content/catalog";
import { legacyCodePracticeFor } from "../content/v7/content";
import { InlineCode } from "../components/InlineCode";
import { CodeEditor } from "../components/CodeEditor";
import { formatCode } from "../engines/codeIntel";
import {
  reviewSolvedSubmission,
} from "../content/practiceReview";
import { Code } from "../simulations/Labs";
import { additionalPracticeChecks } from "../content/practiceChecks";
import type { GradeResult } from "../engines/grading";
import { Timeline } from "../components/Timeline";

export function CodePractice({
  ar = false,
  id,
  lesson,
  solved: savedProgress = false,
  onSolved,
}: {
  ar?: boolean;
  id?: string | number;
  lesson?: Lesson;
  solved?: boolean;
  onSolved?: () => void;
}) {
  const resolved = lesson ?? byId(id);
  const task = resolved ? legacyCodePracticeFor(resolved) : undefined;
  const lessonKey = resolved?.id ?? String(id);
  const [showTranslation, setShowTranslation] = useState(false);
  const draftKey = "practice:lesson:" + lessonKey;
  const solvedKey = "practice:solved:" + lessonKey;
  const [text, setText] = useState(() => {
    if (!task) return "";
    try {
      return localStorage.getItem(draftKey) ?? task.starter;
    } catch {
      return task.starter;
    }
  });
  const [busy, setBusy] = useState(false);
  const [latest, setLatest] = useState(false);
  const [message, setMessage] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [grade, setGrade] = useState<GradeResult>();
  const [executed, setExecuted] = useState("");
  const [formatting, setFormatting] = useState(false);
  const [solved, setSolved] = useState(() => {
    if (savedProgress) return true;
    try {
      return localStorage.getItem(solvedKey) === "true";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (savedProgress) setSolved(true);
  }, [savedProgress]);
  const worker = useRef<Worker | null>(null);
  const timer = useRef(0);
  useEffect(
    () => () => {
      worker.current?.terminate();
      clearTimeout(timer.current);
    },
    [],
  );
  if (!task) return null;
  const review = solved ? reviewSolvedSubmission(task, text) : null;
  async function formatDraft() {
    if (formatting || busy) return;
    setFormatting(true);
    try {
      const next = await formatCode(text);
      setText(next);
      setMessage("Code formatted.");
      setLogs([]);
      try {
        localStorage.setItem(draftKey, next);
      } catch {}
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not format code.",
      );
    } finally {
      setFormatting(false);
    }
  }
  function run() {
    worker.current?.terminate();
    clearTimeout(timer.current);
    setBusy(true);
    setLatest(false);
    setGrade(undefined);
    setMessage("");
    setLogs([]);
    const submitted = text;
    setExecuted(submitted);
    try {
      localStorage.setItem(draftKey, submitted);
    } catch {}
    const w = (worker.current = new Worker(
      new URL("../engines/runner.worker.ts", import.meta.url),
      { type: "module" },
    ));
    const end = () => {
      w.terminate();
      clearTimeout(timer.current);
      setBusy(false);
    };
    w.onmessage = (e) => {
      end();
      if (e.data.error) {
        setMessage(String(e.data.error));
        return;
      }
      const result = e.data.grade as GradeResult | undefined;
      if (!result) { setMessage("No grader result received."); return; }
      setGrade(result);
      setLogs(result.logs);
      if (result.ok) {
        setSolved(true);
        setLatest(true);
        setMessage(reviewSolvedSubmission(task!, submitted).message);
        try {
          localStorage.setItem(solvedKey, "true");
        } catch {}
        onSolved?.();
      } else {
        setMessage(
          ar
            ? "الناتج لا يطابق الأمثلة. راجع كل حالة ثم أعد المحاولة."
            : "One or more checks failed. Inspect the expected and actual values.",
        );
      }
    };
    w.onerror = () => {
      end();
      setMessage("The preview could not start. Try again.");
    };
    w.postMessage({ source: submitted, grade: { task, additional: resolved ? additionalPracticeChecks(resolved) : [] } });
    timer.current = window.setTimeout(() => {
      end();
      setMessage("Run stopped. Check loops and recursion.");
    }, 8000);
  }
  return (
    <section
      className="panel padded stack codePractice"
      lang={ar ? "ar" : "en"}
      aria-label="Code practice"
    >
      <div className="flex wrap">
        <div className="grow">
          <h3>{ar ? "تطبيق برمجي" : "Code practice"}</h3>
          <small>
            {ar
              ? "عدّل الدالة ثم اختبر الناتج على مجموعة المدخلات."
              : "Edit the function and check it against the test cases."}
          </small>
        </div>
        {solved && (
          <small className="success">{ar ? "سبق الحل" : "Solved"}</small>
        )}
      </div>
      <p>
        <span dir={ar ? "rtl" : "ltr"}>
          <InlineCode
            text={ar && task.arabicPrompt ? task.arabicPrompt : task.prompt}
          />
        </span>
      </p>
      {!ar && task.arabicPrompt && (
        <div className="translationControl">
          <button
            className="translateBtn"
            type="button"
            aria-expanded={showTranslation}
            aria-label="Translate code practice prompt"
            onClick={() => setShowTranslation((x) => !x)}
          >
            {showTranslation ? "Hide translation" : "Translate"}
          </button>
          {showTranslation && (
            <p
              lang="ar"
              dir="rtl"
              className="ar detailArabic codePracticeArabic"
            >
              {task.arabicPrompt}
            </p>
          )}
        </div>
      )}
      <label>
        <span>{ar ? "شيفرتك" : "Your code"}</span>
        <CodeEditor
          label="Practice code"
          value={text}
          onFormat={formatDraft}
          onChange={(next) => {
            setText(next);
            setGrade(undefined); setLatest(false);
            setMessage("");
            setLogs([]);
            try {
              localStorage.setItem(draftKey, next);
            } catch {}
          }}
        />
      </label>
      <div className="flex wrap">
        <button className="primary" type="button" disabled={busy} onClick={run}>
          <Play />
          {ar
            ? busy
              ? "جارٍ التشغيل"
              : "شغّل واختبر"
            : busy
              ? "Running…"
              : "Run & check"}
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
          type="button"
          onClick={() => {
            setText(task.starter);
            setGrade(undefined); setLatest(false);
            setMessage("");
            setLogs([]);
            try {
              localStorage.setItem(draftKey, task.starter);
            } catch {}
          }}
        >
          <RotateCcw /> {ar ? "استعادة البداية" : "Reset starter"}
        </button>
      </div>
      {message && (
        <p role="status" className={latest ? "success" : "practiceMessage"}>
          {ar && latest ? "نجحت كل حالات الاختبار" : message}
          {latest && (
            <>
              {" "}
              <Check aria-hidden="true" className="inlineIcon" />
            </>
          )}
        </p>
      )}
      {grade && <section className="gradeReport stack" aria-label="Test results">
        <strong>{grade.checks.filter(c=>c.ok).length} / {grade.checks.length} {ar?"مجموعات ناجحة":"test groups passed"}</strong>
        {grade.checks.map((c,i)=><details key={i} open={!c.ok}>
          <summary className={c.ok?"success":"danger"}>{c.ok?"✓":"×"} {ar?(i===0?"الحالات الأساسية":"حالات إضافية"):c.name}</summary>
          <dl dir="ltr"><dt>{ar?"المتوقع":"Expected"}</dt><dd><code>{c.expected}</code></dd><dt>{ar?"الناتج":"Actual"}</dt><dd><code>{c.actual??c.detail??"No value"}</code></dd></dl>
        </details>)}
        {grade.events.length>0&&<details><summary>{ar?"تتبّع تنفيذ الشيفرة":"Replay your code execution"}</summary>
          <Timeline key={executed} title="Actual execution" frames={grade.events} snapshots={grade.frames} source={executed}/>
        </details>}
      </section>}
      {logs.length > 0 && (
        <small>
          Console:{" "}
          <code className="inlineCode">{String(logs[logs.length - 1])}</code>
        </small>
      )}
      {review?.alreadyBetter && !message && (
        <div className="practiceAlreadyBetter" role="status">
          <Check aria-hidden="true" />
          <div>
            <strong>You already wrote the better version.</strong>
            <small>No changes needed — your answer is kept as-is.</small>
          </div>
        </div>
      )}
      <details>
        <summary>{ar ? "عرض الحل" : "Show solution"}</summary>
        <div className="stack">
          <Code code={task.solution} />
        </div>
      </details>
      {solved && task.better && review?.showBetter && (
        <section className="practiceBetter" aria-label="Better approach">
          <div className="flex wrap">
            <h4>Better version</h4>
            <small className="success">Cleaner typed version</small>
          </div>
          <p>
            <strong>Why it is better:</strong>{" "}
            <InlineCode
              text={task.why ?? "This version is cleaner and easier to reuse."}
            />
          </p>
          <Code code={task.better} />
        </section>
      )}
      <small>
        {ar
          ? "تُحفظ المسودات محليًا وتعمل الشيفرة داخل بيئة معزولة."
          : "Drafts are saved locally. The checker compares trusted return values in the isolated worker. Answers and tests remain local and are inspectable."}
      </small>
    </section>
  );
}
