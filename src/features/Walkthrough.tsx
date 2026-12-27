import { Translation } from "../locales/Translation";
import { useState } from "react";
import { Scene } from "../components/Scenes";
import { flows } from "../content/builds";
import { projects } from "../content/catalog";
import { ProjectStudy } from "./Study";
import { ChevronRight } from "lucide-react";
export function Walkthrough({ p, n }: { p: number; n: number }) {
  const [i, select] = useState(0);
  const parts = flows[p][n].split("|");
  const step = projects[p].steps[n];
  return (
    <>
      <section className="panel walkthrough">
        <Scene p={p} step={n} phase={i} />
        <div className="stack padded">
          <small>
            STEP {n + 1} / {projects[p].steps.length} · SCREEN PLAN
          </small>
          <h2>{step.name}</h2>
          <div className="pathsteps">
            {parts.map((s, j) => (
              <button
                key={j}
                className={i === j ? "selected" : "sub"}
                onClick={() => select(j)}
              >
                {s}
                {j < 2 && <ChevronRight />}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {i === 0 ? (
              <Translation k={step.id + ".desc"}>{step.desc}</Translation>
            ) : i === 1 ? (
              <p>
                Follow <strong>{parts[1]}</strong> in the code. Look for the
                change from {parts[0]} to {parts[2]}.
              </p>
            ) : (
              <Translation k={step.id + ".test"}>{step.test}</Translation>
            )}
          </div>
          <button className="link" onClick={() => select((i + 1) % 3)}>
            {["Follow the action", "See the result", "Start over"][i]} →
          </button>
        </div>
      </section>
      <details className="panel padded">
        <summary>Explore the project files</summary>
        <div className="stack">
          <ProjectStudy embedded p={p} />
        </div>
      </details>
    </>
  );
}
