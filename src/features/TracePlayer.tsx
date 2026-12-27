import {Timeline} from "../components/Timeline";
import type {TraceFrame} from "../engines/runtime";
import { useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { TraceSvg } from "./TraceSvg";
import { labData } from "../content/labData";
import { lessonPaths } from "../content/lessonPaths";
import { caseStudies } from "../content/cases";
import "./trace.css";
export function TracePlayer({ id, ar = false }: { id: string; ar?: boolean }) {
  const lab = labData[id],
    path = lessonPaths[id];
  const [step, setStep] = useState(0),
    [index, select] = useState(0),
    [running, play] = useState(false),
    [speed, setSpeed] = useState(1),
    [zoom, enlarge] = useState(false);
  const [visible, show] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const [model,setModel]=useState<{source:string;events:string[];frames:TraceFrame[]}>();
  const [modelError,setModelError]=useState("");
  const [draft, edit] = useState(""),
    [custom, setCustom] = useState<string[]>(),
    [error, fail] = useState(""),
    [busy, setBusy] = useState(false);
  const worker = useRef<Worker | null>(null),
    timeout = useRef(0);
  const tr = (en: string, arabic: string) => (ar ? arabic : en);
  const example =
    custom ??
    (lab
      ? [JSON.stringify(lab.inputs[index]), lab.before[index], lab.after[index]]
      : path);
  const difference = example[1] !== example[2];
  const caption = lab
    ? [
        lab[ar ? "ruleAr" : "rule"],
        ar ? lab.trap : caseStudies[id].trap,
        ar ? lab.fix : caseStudies[id].fix,
        difference
          ? ar
            ? lab.verify
            : caseStudies[id].check
          : tr(
              "Both versions agree here. Select a different input to expose the bug.",
              "تطابق الناتجان هنا. اختر مدخلًا آخر يكشف الخطأ.",
            ),
      ]
    : [...path.slice(0, 3), path[3] + " · " + path[4]];
  const value = lab
    ? [example[0], example[1], example[2], example[1] + " → " + example[2]][
        step
      ]
    : path[step];
  function go(n: number) {
    play(false);
    setStep(Math.max(0, Math.min(3, n)));
  }
  function stop() {
    worker.current?.terminate();
    worker.current = null;
    clearTimeout(timeout.current);
    setBusy(false);
  }
  useEffect(
    () => () => {
      worker.current?.terminate();
      clearTimeout(timeout.current);
    },
    [],
  );
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") return;
    const watcher = new IntersectionObserver((entries) =>
      show(entries[0].isIntersecting),
    );
    watcher.observe(ref.current);
    const pause = () => {
      if (document.hidden) play(false);
    };
    document.addEventListener("visibilitychange", pause);
    return () => {
      watcher.disconnect();
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);
  useEffect(() => {
    if (!running || !visible) return;
    const timer = window.setTimeout(() => {
      if (step === 3) play(false);
      else setStep(step + 1);
    }, 2000 / speed);
    return () => clearTimeout(timer);
  }, [running, step, speed, visible]);
  function runModel(){
    if(!lab)return;
    stop();go(0);setModel(undefined);setModelError("");setBusy(true);
    const source="const x = JSON.parse("+JSON.stringify(example[0])+");\nfunction original(x){\n return "+lab.wrong+";\n}\nfunction corrected(x){\n return "+lab.right+";\n}\nconst before=original(x);\nconst after=corrected(x);\nconsole.log(JSON.stringify({before,after}));";
    const w=(worker.current=new Worker(new URL("../engines/runner.worker.ts",import.meta.url),{type:"module"}));
    const failRun=(message:string)=>{if(worker.current===w){stop();setModelError(message)}};
    w.onmessage=e=>{if(worker.current!==w)return;if(e.data.error)return failRun(String(e.data.error));stop();setModel({source,events:e.data.events??[],frames:e.data.frames??[]});};
    w.onerror=()=>failRun(tr("Execution worker could not start.","تعذر بدء عامل التنفيذ."));
    timeout.current=window.setTimeout(()=>failRun(tr("Execution timed out.","انتهت مهلة التنفيذ.")),8000);
    w.postMessage({source});
  }
  function run() {
    stop();
    fail("");
    setModel(undefined);setModelError("");
    go(0);
    try {
      const raw = JSON.stringify(JSON.parse(draft));
      if (raw.length > 900) throw Error();
      const w = (worker.current = new Worker(
        new URL("../engines/runner.worker.ts", import.meta.url),
        { type: "module" },
      ));
      setBusy(true);
      const invalid = () => {
        stop();
        fail(
          tr(
            "Use the same input shape as the example.",
            "استخدم نفس بنية المدخل في المثال.",
          ),
        );
      };
      w.onmessage = (e) => {
        if (worker.current !== w) return;
        if (e.data.error) return invalid();
        try {
          const values = JSON.parse(e.data.logs.at(-1));
          if (
            !Array.isArray(values) ||
            values.some((v) => typeof v !== "string")
          )
            return invalid();
          setCustom([raw, ...values]);
          stop();
        } catch {
          invalid();
        }
      };
      w.onerror = invalid;
      timeout.current = window.setTimeout(invalid, 8000);
      w.postMessage({
        source:
          "const x=JSON.parse(" +
          JSON.stringify(raw) +
          ");console.log(JSON.stringify([JSON.stringify(" +
          lab.wrong +
          "),JSON.stringify(" +
          lab.right +
          ")]));",
      });
    } catch {
      fail(
        tr(
          "Enter valid JSON matching the example.",
          "أدخل بيانات JSON صالحة تطابق المثال.",
        ),
      );
    }
  }
  return (
    <section
      className="tracePlayer"
      ref={ref}
      aria-label="Execution trace"
      dir={ar ? "rtl" : "ltr"}
      lang={ar ? "ar" : "en"}
    >
      <div className="traceHeader">
        <strong>{tr("Execution trace", "تتبّع التنفيذ")}</strong>
        <small>
          {tr("Step", "خطوة")} {step + 1} / 4
        </small>
      </div>
      {lab && (
        <div className="traceSamples">
          {lab.inputs.map((x, i) => (
            <button
              key={i}
              className="sub"
              type="button"
              title={JSON.stringify(x)}
              aria-pressed={!custom && i === index}
              onClick={() => {
                stop();
                setModel(undefined);setModelError("");
                fail("");
                select(i);
                edit(JSON.stringify(x));
                setCustom(undefined);
                go(0);
              }}
            >
              {tr("Case", "مثال")} {i + 1}
            </button>
          ))}
        </div>
      )}
      <div className="traceFrame" dir="ltr" data-zoom={zoom}>
        <TraceSvg id={id} sample={index} step={step} custom={custom} ar={ar} />
      </div>
      <div className="traceControl" dir="ltr">
        <button aria-label="Restart trace" onClick={() => go(0)}>
          <RotateCcw />
        </button>
        <button
          aria-label="Previous trace step"
          disabled={step === 0}
          onClick={() => go(step - 1)}
        >
          <SkipBack />
        </button>
        <button
          className="tracePlay"
          aria-label={running ? "Pause trace" : "Play trace"}
          onClick={() => {
            if (!running && step === 3) setStep(0);
            play(!running);
          }}
        >
          {running ? <Pause /> : <Play />}
        </button>
        <button
          aria-label="Next trace step"
          disabled={step === 3}
          onClick={() => go(step + 1)}
        >
          <SkipForward />
        </button>
        <select
          aria-label="Trace speed"
          value={speed}
          onChange={(e) => setSpeed(+e.target.value)}
        >
          {[0.5, 1, 1.5, 2].map((v) => (
            <option key={v} value={v}>
              {v}×
            </option>
          ))}
        </select>
        <button
          aria-label="Zoom trace"
          aria-pressed={zoom}
          onClick={() => enlarge(!zoom)}
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
      </div>
      <input
        type="range"
        min="0"
        max="3"
        value={step}
        dir="ltr"
        aria-label="Trace step"
        onChange={(e) => go(+e.target.value)}
      />
      <div className="traceCaption" aria-live={running ? "off" : "polite"}>
        <code dir="ltr">{value}</code>
        <p>{caption[step]}</p>
      </div>
      {lab && (
        <details>
          <summary>{tr("Try your own input", "جرّب مدخلًا من اختيارك")}</summary>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run();
            }}
          >
            <label>
              {tr("JSON input", "مدخل JSON")}
              <textarea
                dir="ltr"
                rows={2}
                maxLength={900}
                placeholder={JSON.stringify(lab.inputs[index])}
                value={draft}
                onChange={(e) => {
                  edit(e.target.value);
                  fail("");
                }}
              />
            </label>
            <button
              type="submit"
              className="primary"
              disabled={busy || !draft.trim()}
            >
              {busy ? "…" : tr("Compare results", "قارن النتائج")}
            </button>
            {error && <p role="alert">{error}</p>}
            {custom && (
              <p dir="ltr">
                <code>
                  {custom[1]} → {custom[2]}
                </code>
              </p>
            )}
          </form>
        </details>
      )}
      {lab&&<div className="traceActual stack">
          <button className="sub" disabled={busy} onClick={runModel}>{busy?"…":tr("Run model & inspect values","نفّذ النموذج وافحص القيم")}</button>
          {modelError&&<small role="alert">{modelError}</small>}
          {model&&model.events.length>0&&<Timeline key={model.source} title={tr("Executed model","النموذج المنفّذ")} frames={model.events} snapshots={model.frames} source={model.source}/>}
        </div>}
      <details>
        <summary>{tr("Step transcript", "نص الخطوات")}</summary>
        <ol>
          {caption.map((s, i) => (
            <li key={i} aria-current={step === i ? "step" : undefined}>
              {s}
              {lab && i < 3 && <code dir="ltr">{example[i]}</code>}
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
