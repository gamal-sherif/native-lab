import { CodePractice } from "../PracticeTask";
import { useEffect, useState } from "react";
import type { Lesson } from "../../content/catalog";
import type { AuthoredLesson } from "../../content/authored/types";
import { GuidedPractice } from "../GuidedPractice";
import {
  AuthoredTranslation,
  CodeSampleView,
  En,
  ExpectedBox,
  HintList,
} from "./AuthoredBlocks";

function AuthoredExplainBack({
  lesson,
  authored,
}: {
  lesson: Lesson;
  authored: AuthoredLesson;
}) {
  const key = "explain:" + lesson.id;
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem(key) ?? "";
    } catch {
      return "";
    }
  });
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(key, text);
    } catch {}
  }, [key, text]);
  return (
    <section
      className="panel padded stack explainBox"
      aria-label="Explain it back"
    >
      <div>
        <h3>Explain it back</h3>
        <small>
          Explain the core idea in your own words, then compare with the model
          answer. Writing it yourself is what turns reading into recall.
        </small>
      </div>
      <textarea
        aria-label="Explain it back answer"
        placeholder={`Why does ${lesson.name} work the way it does?`}
        maxLength={20000}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="flex wrap">
        <button
          type="button"
          className="sub"
          onClick={() => setShow((value) => !value)}
        >
          {show ? "Hide model answer" : "Show model answer"}
        </button>
        <small>
          {text.trim()
            ? `${text.trim().split(/\s+/).length} words`
            : "No answer written yet"}
        </small>
      </div>
      {show && (
        <div className="modelAnswer stack" role="status">
          <strong>
            <En text={authored.overview.why.en} />
          </strong>
          <p>
            <En text={authored.review.summary[0].en} />
          </p>
          <AuthoredTranslation label="model answer">
            <div className="stack">
              <strong>{authored.overview.why.ar}</strong>
              <p>{authored.review.summary[0].ar}</p>
            </div>
          </AuthoredTranslation>
        </div>
      )}
    </section>
  );
}

export function AuthoredPractice({
  lesson,
  authored,
  solved,
  onSolved,
  labProgress,
}: {
  lesson: Lesson;
  authored: AuthoredLesson;
  solved: boolean;
  onSolved: () => void;
  labProgress?: { done: number; total: number } | null;
}) {
  const practice = authored.practice;
  const kindLabel: Record<string, string> = {
    manual: "Manual / device verification",
    code: "Code or configuration",
    command: "Terminal commands",
    document: "Written evidence",
    simulator: "Guided simulator practice",
  };
  return (
    <div className="stack authoredPractice">
      <section className="panel padded stack">
        <div className="eyebrow">Practice · build real evidence</div>
        <p>
          <En text={practice.intro.en} />
        </p>
      </section>

      <CodePractice lesson={lesson} />
      {labProgress && labProgress.total > 0 && (
        <section
          className="panel padded stack authoredLabProgress"
          aria-label="Interactive lab progress"
        >
          <div className="flex wrap">
            <strong className="grow">
              Interactive lab missions · best run
            </strong>
            <small
              className={labProgress.done >= labProgress.total ? "success" : ""}
            >
              {labProgress.done}/{labProgress.total} completed
              {labProgress.done >= labProgress.total ? " · Lab complete" : ""}
            </small>
          </div>
          <div className="progress">
            <div
              style={{
                width:
                  (100 * labProgress.done) / Math.max(1, labProgress.total) +
                  "%",
              }}
            />
          </div>
          <small>
            Mission progress is saved locally and included in workspace backups.
            It is formative practice evidence: still verify real commands on
            your machine and record real artifacts for the rubric below.
          </small>
        </section>
      )}

      {practice.tasks.map((task, index) => (
        <article
          className="panel padded stack authoredTask"
          key={task.id}
          aria-label={`Practice task ${index + 1}: ${task.title.en}`}
        >
          <div className="flex wrap">
            <span className="authoredStepNumber" aria-hidden="true">
              {index + 1}
            </span>
            <div className="grow stack authoredStepHead">
              <h3>
                <En text={task.title.en} />
              </h3>
              <small>{kindLabel[task.kind] ?? task.kind}</small>
            </div>
          </div>
          <ol className="authoredInstructionList">
            {task.instructions.map((instruction, i) => (
              <li key={i}>
                <En text={instruction.en} />
              </li>
            ))}
          </ol>
          {task.steps && task.steps.length > 0 && (
            <ul className="plainList authoredList">
              {task.steps.map((step, i) => (
                <li key={i}>
                  <span aria-hidden="true">•</span>
                  <span>
                    <En text={step.en} />
                  </span>
                </li>
              ))}
            </ul>
          )}
          {task.starter && <CodeSampleView sample={task.starter} />}
          <HintList hints={task.hints} />
          <details className="authoredDetails">
            <summary>Show reference solution</summary>
            <CodeSampleView sample={task.solution} />
          </details>
          <div className="authoredExpectedGrid">
            <ExpectedBox
              title="Expected behavior / result"
              text={task.expected.en}
            />
            <ExpectedBox title="How to verify" text={task.verify.en} />
          </div>
          <AuthoredTranslation label={`practice task ${index + 1}`}>
            <div className="stack">
              <strong>{task.title.ar}</strong>
              <ol>
                {task.instructions.map((instruction, i) => (
                  <li key={i}>{instruction.ar}</li>
                ))}
              </ol>
              {task.steps && (
                <ul>
                  {task.steps.map((step, i) => (
                    <li key={i}>{step.ar}</li>
                  ))}
                </ul>
              )}
              <h4>تلميحات تدريجية</h4>
              <ul>
                {task.hints.map((hint, i) => (
                  <li key={i}>{hint.ar}</li>
                ))}
              </ul>
              <p>
                <strong>النتيجة المتوقعة: </strong>
                {task.expected.ar}
              </p>
              <p>
                <strong>التحقق: </strong>
                {task.verify.ar}
              </p>
            </div>
          </AuthoredTranslation>
        </article>
      ))}

      <AuthoredExplainBack lesson={lesson} authored={authored} />

      <section className="panel padded stack authoredRubric">
        <div className="eyebrow">evidence rubric</div>
        <p>
          <En text={practice.rubricIntro.en} />
        </p>
        <p lang="ar" dir="rtl">
          {practice.rubricIntro.ar}
        </p>
        <GuidedPractice lesson={lesson} solved={solved} onSolved={onSolved} />
      </section>
    </div>
  );
}
