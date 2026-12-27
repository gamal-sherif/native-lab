import { lessonRoute } from "../content/v7/catalog";
import { Walkthrough } from "./Walkthrough";
import { newGaps } from "../content/builds";
import { useState } from "react";
import { Check, Circle, ExternalLink } from "lucide-react";
import { Translation } from "../locales/Translation";
import { byId, projects } from "../content/catalog";
import { sourceFor } from "../content/snippets";
import { Editor } from "../components/Editor";
export const gaps = [
  [
    "onChangeText={setTitle}",
    "nextId.current++",
    "!t.done",
    "setEdit(item.id)",
    "JSON.stringify(tasks)",
  ],
  [
    "temp={25}",
    "query.trim().toLowerCase()",
    "setBusy(true)",
    "setOffline(false)",
  ],
  ...newGaps,
];
export function Project({
  p,
  n,
  done,
  mark,
  checkpoint,
}: {
  p: number;
  n: number;
  done: string[];
  mark: (id: string) => void;
  checkpoint?: (id: string) => void;
}) {
  const [mode, M] = useState(() => {
    try {
      return localStorage.getItem("projectMode") || "Guided";
    } catch {
      return "Guided";
    }
  });
  const pr = projects[p],
    s = pr.steps[n],
    source = sourceFor(p, n),
    gap = gaps[p][n];
  const skeleton = source.replace(gap, "___");
  function check(value: string) {
    if (value.includes("___")) return "Replace ___ and check again.";
    const compact = (v: string) => v.replace(/\s/g, "");
    return compact(value).includes(compact(gap))
      ? "Matches the guided expression. Run the checkpoint too."
      : "Different from the guided expression. Test your result below or compare it with Guided.";
  }
  return (
    <div className="stack">
      <Translation k={pr.id}>{pr.desc}</Translation>
      <div className="segments">
        {["Guided", "Practice", "Challenge"].map((m) => (
          <button
            key={m}
            aria-pressed={mode === m}
            onClick={() => {
              M(m);
              try {
                localStorage.setItem("projectMode", m);
              } catch {}
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <Walkthrough key={s.id} p={p} n={n} />
      <div className="flex wrap">
        {pr.steps.map((step, i) => (
          <a
            key={step.id}
            className={n === i ? "selected" : "sub"}
            href={"#projects/" + p + "/" + i}
          >
            {done.includes(step.id) ? <Check /> : <Circle />}
            {step.name}
          </a>
        ))}
      </div>

      {mode !== "Challenge" && (
        <>
          <small>Related lessons</small>
          <div className="flex wrap">
            {s.lessons.map((id) => (
              <a
                key={id}
                className="link"
                href={`#lesson/${lessonRoute(id)}/${p}/${n}`}
              >
                {byId(id)?.name}
              </a>
            ))}
          </div>
        </>
      )}
      <div className="panel padded">
        <h3>Checkpoint</h3>
        <Translation k={s.id + ".test"}>{s.test}</Translation>
      </div>
      {mode === "Practice" && (
        <p>
          Replace the ___ in the starter. Check the missing expression, then run
          the example.
        </p>
      )}
      {mode === "Challenge" && (
        <p>
          Build this step from the requirements and verify the checkpoint. You
          can paste your previous work here.
        </p>
      )}
      <Editor
        key={mode + s.id}
        initial={
          mode === "Guided" ? source : mode === "Practice" ? skeleton : ""
        }
        name={mode + s.id}
        blank={mode !== "Guided"}
        check={mode === "Practice" ? check : undefined}
        assessment={{ p, n }}
        onAssessmentPassed={() => checkpoint?.(s.id)}
      />
      <Translation k="snack">
        Copy the code into App.tsx in Expo Snack. Replace the starter code, then
        run it on your device or in the preview.
      </Translation>
      <a
        className="link"
        href="https://snack.expo.dev/"
        target="_blank"
        rel="noreferrer"
      >
        Open Expo Snack <ExternalLink />
      </a>
      <div className="flex wrap">
        <button className="primary" onClick={() => mark(s.id)}>
          <Check />
          {done.includes(s.id) ? "Completed · Undo" : "Mark step complete"}
        </button>
        {n + 1 < pr.steps.length && (
          <a className="sub" href={`#projects/${p}/${n + 1}`}>
            Next step
          </a>
        )}
      </div>
    </div>
  );
}
