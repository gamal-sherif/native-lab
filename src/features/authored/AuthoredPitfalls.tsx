import { useState } from "react";
import type { AuthoredLesson, Pitfall } from "../../content/authored/types";
import {
  AuthoredTranslation,
  CodeSampleView,
  En,
  OutputBox,
} from "./AuthoredBlocks";

function PitfallCard({ item, index }: { item: Pitfall; index: number }) {
  const [mode, setMode] = useState<"break" | "fix">("break");
  return (
    <article
      className="panel padded stack authoredPitfall"
      aria-label={`Pitfall ${index + 1}: ${item.title.en}`}
    >
      <div className="flex wrap">
        <span className="authoredIndex" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="grow">
          <En text={item.title.en} />
        </h3>
      </div>

      <div className="flex wrap authoredBreakFix" role="group" aria-label="Break it or fix it">
        <button
          type="button"
          className={mode === "break" ? "selected" : "sub"}
          aria-pressed={mode === "break"}
          onClick={() => setMode("break")}
        >
          Break it
        </button>
        <button
          type="button"
          className={mode === "fix" ? "selected" : "sub"}
          aria-pressed={mode === "fix"}
          onClick={() => setMode("fix")}
        >
          Fix it
        </button>
      </div>

      {mode === "break" ? (
        <div className="stack authoredPitfallPane">
          <small className="danger">BROKEN APPROACH</small>
          <CodeSampleView sample={item.wrong} tone="bad" />
          {item.error && (
            <OutputBox label="Observed failure / error" text={item.error} tone="bad" />
          )}
          <p>
            <strong>Why it fails: </strong>
            <En text={item.why.en} />
          </p>
        </div>
      ) : (
        <div className="stack authoredPitfallPane">
          <small className="success">FIXED APPROACH</small>
          <CodeSampleView sample={item.fix} tone="good" />
          <p>
            <strong>Why this fixes it: </strong>
            <En text={item.fixExplanation.en} />
          </p>
        </div>
      )}

      <AuthoredTranslation label={`pitfall ${index + 1}`}>
        <div className="stack">
          <strong>{item.title.ar}</strong>
          <p>
            <strong>لماذا يفشل: </strong>
            {item.why.ar}
          </p>
          {item.error && (
            <p dir="ltr">
              <code>{item.error}</code>
            </p>
          )}
          <p>
            <strong>الإصلاح: </strong>
            {item.fixExplanation.ar}
          </p>
        </div>
      </AuthoredTranslation>
    </article>
  );
}

export function AuthoredPitfalls({ authored }: { authored: AuthoredLesson }) {
  return (
    <div className="stack authoredPitfalls">
      <section className="panel padded stack">
        <div className="eyebrow">Pitfalls · topic-specific mistakes</div>
        <p>
          <En text={authored.pitfalls.intro.en} />
        </p>
      </section>
      {authored.pitfalls.items.map((item, index) => (
        <PitfallCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}
