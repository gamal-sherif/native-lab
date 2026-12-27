import { Language } from "../locales/Translation";
import { useState, useContext, type ReactNode } from "react";
import {
  Check,
  ChevronDown,
  ExternalLink,
  Sparkles,
  Target,
} from "lucide-react";
import { Code } from "../simulations/Labs";
import { Translation } from "../locales/Translation";
import { CopyButton } from "../components/CopyButton";
import { InlineCode } from "../components/InlineCode";
import type { Lesson } from "../content/catalog";
import {
  detailFor,
  legacyArabicFor,
  legacyMistakeExamplesFor,
  legacyStarterFor,
} from "../content/v7/content";

export type LessonDetailSection =
  "concept" | "goal" | "steps" | "mistakes" | "recap";

function MistakeCode({ lesson, index }: { lesson: Lesson; index: number }) {
  const example = legacyMistakeExamplesFor(lesson)?.[index];
  const [open, setOpen] = useState(false);
  if (!example) return null;
  const panelId = `mistake-code-${lesson.id}-${index}`;
  return (
    <div className="mistakeCode">
      <button
        type="button"
        className="mistakeRevealBtn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide code example" : "Reveal code example"}
        <ChevronDown
          className={open ? "revealChevron open" : "revealChevron"}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        className={open ? "mistakeReveal open" : "mistakeReveal"}
        aria-hidden={!open}
      >
        <div className="mistakeRevealInner">
          <div className="mistakeCodePair">
            <div className="mistakeSnippet mistakeBad">
              <div className="mistakeSnippetHeader">
                <small>Broken example</small>
                <CopyButton text={example.bad} compact />
              </div>
              <pre>
                <code>{example.bad}</code>
              </pre>
            </div>
            <div className="mistakeSnippet mistakeGood">
              <div className="mistakeSnippetHeader">
                <small>Fixed example</small>
                <CopyButton text={example.good} compact />
              </div>
              <pre>
                <code>{example.good}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TranslateBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const language = useContext(Language);
  const [manual, setOpen] = useState<boolean | null>(null);
  const open = manual ?? language === "ar";
  return (
    <div className="translationControl">
      <button
        className="translateBtn"
        type="button"
        aria-expanded={open}
        aria-label={"Translate " + label}
        onClick={() => setOpen(!open)}
      >
        {language === "ar"
          ? open
            ? "إخفاء الترجمة"
            : "عرض الترجمة"
          : open
            ? "Hide translation"
            : "Translate"}
      </button>
      {open && (
        <div lang="ar" dir="rtl" className="ar detailArabic">
          {children}
        </div>
      )}
    </div>
  );
}

function ResourcesBlock({ lesson }: { lesson: Lesson }) {
  const docs = lesson.resources.officialDocs;
  const reading = lesson.resources.recommendedReading;
  const references = lesson.resources.references;
  const all = [...docs, ...reading, ...references];
  if (!all.length) return null;
  return (
    <div className="overviewExample guidedResources">
      <div className="overviewExampleHead">
        <div className="overviewExampleTitle">
          <span className="overviewStep overviewStepCode" aria-hidden="true">
            03
          </span>
          <h3>Official references</h3>
        </div>
        <small>Links open online · not live-verified</small>
      </div>
      <ul className="plainList guidedResourceList">
        {all.slice(0, 6).map((resource, index) => (
          <li key={resource.url + ":" + index}>
            <Check aria-hidden="true" />
            <span>
              <a
                className="link"
                href={resource.url}
                target="_blank"
                rel="noreferrer"
              >
                {resource.scope || resource.url} <ExternalLink size={13} />
              </a>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ConceptSection({ lesson }: { lesson: Lesson }) {
  const legacyId = lesson.legacyId;
  const arabic = legacyArabicFor(lesson);
  const starter = legacyStarterFor(lesson);
  return (
    <section
      className={"lessonOverview" + (lesson.guided ? " guidedOverview" : "")}
      aria-label="Concept overview and example code"
    >
      <div className="overviewHead">
        <div className="overviewHeadMain">
          <span className="overviewIcon" aria-hidden="true">
            <Sparkles />
          </span>
          <div>
            <div className="eyebrow overviewEyebrow">
              Concept overview{lesson.guided ? " · guided lesson" : ""}
            </div>
            <strong>
              {lesson.guided
                ? "Try the debugging challenge, then record your practice evidence."
                : "Read the idea. Then follow it in code."}
            </strong>
          </div>
        </div>
        <div className="overviewBadges">
          <span className="overviewBadge">{lesson.group}</span>
          <span className="overviewBadge">{lesson.tier}</span>
          <span className="overviewBadge overviewBadgeTime">
            {lesson.time} min
          </span>
        </div>
      </div>
      <div className="overviewCopy">
        <div className="overviewBlock overviewBlockIdea">
          <span className="overviewLabel">
            <span className="overviewStep" aria-hidden="true">
              01
            </span>
            <span>The idea</span>
          </span>
          {legacyId !== undefined ? (
            <Translation k={"lesson." + legacyId + ".intro"}>
              {lesson.intro}
            </Translation>
          ) : (
            <div className="explanation">
              <InlineCode text={lesson.intro} />
            </div>
          )}
        </div>
        <div className="overviewBlock overviewBlockHow">
          <span className="overviewLabel">
            <span className="overviewStep" aria-hidden="true">
              02
            </span>
            <span>How it works</span>
          </span>
          {legacyId !== undefined ? (
            <Translation k={"lesson." + legacyId + ".explain"}>
              {lesson.explain}
            </Translation>
          ) : (
            <div className="explanation">
              <InlineCode text={lesson.explain} />
            </div>
          )}
        </div>
      </div>
      {lesson.guided && (
        <div className="guidedOutlineBlocks">
          <div className="guidedOutlineBlock">
            <h3>Subtopics</h3>
            <div className="lessonMetaRow">
              {lesson.subtopics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
          <div className="guidedOutlineBlock">
            <h3>Learning objectives</h3>
            <ul className="plainList">
              {lesson.objectives.map((objective, index) => (
                <li key={index}>
                  <Check aria-hidden="true" />
                  <span>
                    <InlineCode text={objective} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="guidedOutlineBlock">
            <h3>Practice mode</h3>
            <p>
              {lesson.assessment.mode === "manual-or-device"
                ? "Manual or device evidence. Complete the task and record what you observed."
                : "Automated or manual evidence. Use a runner where you have one, or record manual evidence."}
            </p>
            <small>
              Runner status:{" "}
              {lesson.assessment.runnerStatus || "specification-only"}. This
              guided lesson does not ship a hidden test runner; use the rubric
              and evidence list.
            </small>
          </div>
        </div>
      )}
      {starter !== undefined ? (
        <div className="overviewExample">
          <div className="overviewExampleHead">
            <div className="overviewExampleTitle">
              <span
                className="overviewStep overviewStepCode"
                aria-hidden="true"
              >
                03
              </span>
              <h3>Example code</h3>
            </div>
            <div className="overviewActions">
              <a
                className="sub overviewAction"
                download={`lesson-${String(legacyId).padStart(3, "0")}.tsx`}
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(starter)
                }
              >
                Download .tsx
              </a>
              <a
                className="sub overviewAction"
                target="_blank"
                rel="noreferrer"
                href="https://snack.expo.dev/"
              >
                Open Expo Snack
              </a>
            </div>
          </div>
          <Code code={starter} />
        </div>
      ) : (
        <ResourcesBlock lesson={lesson} />
      )}
      {arabic && legacyId !== undefined && (
        <TranslateBlock label="concept overview">
          <strong>{arabic.goal}</strong>
          <p>{arabic.why}</p>
        </TranslateBlock>
      )}
    </section>
  );
}

function GoalSection({ lesson }: { lesson: Lesson }) {
  const detail = detailFor(lesson);
  const arabic = legacyArabicFor(lesson);
  return (
    <div className="panel padded stack detailGoal">
      <div className="eyebrow">
        <Target /> Lesson goal
      </div>
      <strong>
        <InlineCode text={detail.goal} />
      </strong>
      <p>
        <InlineCode text={detail.why} />
      </p>
      <div className="lessonMetaRow">
        <span>{lesson.moduleTitle}</span>
        <span>{lesson.tier}</span>
        {lesson.required ? (
          <span>Required</span>
        ) : (
          <span>Optional advanced</span>
        )}
        <span>{lesson.time} min</span>
        {lesson.estimatedPracticeMinutes > 0 && (
          <span>{lesson.estimatedPracticeMinutes} min practice</span>
        )}
      </div>
      {arabic && (
        <TranslateBlock label="lesson goal">
          <strong>{arabic.goal}</strong>
          <p>{arabic.why}</p>
        </TranslateBlock>
      )}
    </div>
  );
}

function StepsSection({ lesson }: { lesson: Lesson }) {
  const detail = detailFor(lesson);
  const arabic = legacyArabicFor(lesson);
  return (
    <div className="panel padded stack">
      <h3>
        {lesson.guided ? "Guided walkthrough" : "Step-by-step explanation"}
      </h3>
      <ol className="lessonSteps">
        {detail.steps.map((step, i) => (
          <li key={i}>
            <InlineCode text={step} />
          </li>
        ))}
      </ol>
      {arabic && (
        <TranslateBlock label="step-by-step explanation">
          <ol className="lessonSteps">
            {arabic.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </TranslateBlock>
      )}
    </div>
  );
}

function MistakesSection({ lesson }: { lesson: Lesson }) {
  const detail = detailFor(lesson);
  const arabic = legacyArabicFor(lesson);
  return (
    <div className="panel padded stack">
      <h3>Common mistakes</h3>
      <div className="mistakeGrid">
        {detail.mistakes.map((item, i) => (
          <div className="mistakeCard" key={i}>
            <small className="danger">Mistake</small>
            <strong>
              <InlineCode text={item.mistake} />
            </strong>
            <p>
              <InlineCode text={item.fix} />
            </p>
            <MistakeCode lesson={lesson} index={i} />
          </div>
        ))}
      </div>
      {arabic && (
        <TranslateBlock label="common mistakes">
          <div className="mistakeGrid">
            {arabic.mistakes.map((item, i) => (
              <div className="mistakeCard" key={i}>
                <small className="danger">Mistake</small>
                <strong>{item.mistake}</strong>
                <p>{item.fix}</p>
              </div>
            ))}
          </div>
        </TranslateBlock>
      )}
    </div>
  );
}

function RecapSection({ lesson }: { lesson: Lesson }) {
  const detail = detailFor(lesson);
  const arabic = legacyArabicFor(lesson);
  return (
    <div className="panel padded stack">
      <h3>Quick recap</h3>
      <ul className="plainList">
        {detail.recap.map((item, i) => (
          <li key={i}>
            <Check />
            <span>
              <InlineCode text={item} />
            </span>
          </li>
        ))}
      </ul>
      {lesson.guided && (
        <small>
          Guided outline generated from the curriculum. Complete the practice
          rubric and collect your evidence to finish this lesson.
        </small>
      )}
      {arabic && (
        <TranslateBlock label="quick recap">
          <ul className="plainList">
            {arabic.recap.map((item, i) => (
              <li key={i}>
                <Check />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </TranslateBlock>
      )}
    </div>
  );
}

export function LessonDetail({
  lesson,
  section,
}: {
  lesson: Lesson;
  section?: LessonDetailSection;
}) {
  const resolved = lesson;
  const sections: Record<LessonDetailSection, ReactNode> = {
    concept: <ConceptSection lesson={resolved} />,
    goal: <GoalSection lesson={resolved} />,
    steps: <StepsSection lesson={resolved} />,
    mistakes: <MistakesSection lesson={resolved} />,
    recap: <RecapSection lesson={resolved} />,
  };
  if (section) {
    return (
      <div className="lessonDetail stack" data-section={section}>
        {sections[section]}
      </div>
    );
  }
  return (
    <section className="lessonDetail stack" aria-label="Detailed explanation">
      {sections.concept}
      {sections.goal}
      {sections.steps}
      {sections.mistakes}
      {sections.recap}
    </section>
  );
}
