import { useState } from "react";
import { course } from "../content/course";
import { choices } from "../content/activities";
import { Code } from "../simulations/Labs";
import { ArrowRight } from "lucide-react";
import { InlineCode } from "../components/InlineCode";
function Values({ value }: { value: string }) {
  const data = JSON.parse(value);
  const values = Array.isArray(data)
    ? data.length
      ? data
      : ["∅"]
    : typeof data === "object" && data !== null
      ? Object.keys(data).length
        ? Object.entries(data).map(([k, v]) => k + " = " + JSON.stringify(v))
        : ["{}"]
      : [value];
  return (
    <div className="values">
      {values.map((item: unknown, i: number) => (
        <code key={i}>{String(item)}</code>
      ))}
    </div>
  );
}
export function Drill({
  id,
  attempt,
}: {
  id: number;
  attempt?: (ok: boolean) => void;
}) {
  const row = course.find((r) => r.id === id)!;
  const [index, setIndex] = useState(1),
    [pick, choose] = useState(""),
    key = "rounds:" + id;
  const [done, save] = useState<number[]>(() => {
    try {
      const a = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(a) ? a : [];
    } catch {
      return [];
    }
  });
  const { input, output } = row.cases[index],
    correct = pick === output;
  const options = choices(row, index),
    m = (id + index) % options.length;
  function go(i: number) {
    setIndex(i);
    choose("");
  }
  return (
    <div className="stack">
      <div className="panel padded stack">
        <div className="flex wrap">
          <strong className="grow">Predict the output</strong>
          <small>{done.length} / 8 solved</small>
        </div>
        <div className="rounds">
          {row.cases.slice(1).map((_, j) => (
            <button
              aria-label={"Case " + (j + 1)}
              className={
                index === j + 1
                  ? "selected"
                  : done.includes(j + 1)
                    ? "sub success"
                    : "sub"
              }
              key={j}
              onClick={() => go(j + 1)}
            >
              {j + 1}
            </button>
          ))}
        </div>
        <div className="pipeline" key={index}>
          <small>INPUT · x</small>
          <Values value={input} />
          <span>↓</span>
          <code>{row.expression}</code>
          <span>↓</span>
          {correct ? <Values value={output} /> : <strong>?</strong>}
        </div>
        <div className="flex wrap">
          {[...options.slice(m), ...options.slice(0, m)].map((o) => (
            <button
              key={o}
              className={o === pick ? "selected" : "sub"}
              onClick={() => {
                choose(o);
                attempt?.(o === output);
                if (o === output && !done.includes(index)) {
                  const a = [...done, index];
                  save(a);
                  try {
                    localStorage.setItem(key, JSON.stringify(a));
                  } catch {}
                }
              }}
            >
              <InlineCode text={String(o)} />
            </button>
          ))}
        </div>
        {pick && (
          <div role="status">
            {correct ? "Correct. " : "Try again. "}
            <InlineCode text={row.explain} />
          </div>
        )}
        {correct && (
          <button
            className="primary"
            onClick={() =>
              go(
                Array.from({ length: 8 }, (_, i) => i + 1).find(
                  (i) => !done.includes(i),
                ) || (index % 8) + 1,
              )
            }
          >
            {done.length === 8 ? "Review" : "Next case"}
            <ArrowRight />
          </button>
        )}
      </div>
      <Code
        code={row.starter.replace(
          " = " + row.cases[0].input + ";",
          " = " + input + ";",
        )}
      />
    </div>
  );
}
