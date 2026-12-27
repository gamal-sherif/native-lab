import { useState } from "react";
import type { AuthoredLesson, ConceptCheck } from "../../content/authored/types";
import {
  ArabicTable,
  AuthoredTable,
  AuthoredTranslation,
  BulletList,
  CodeSampleView,
  En,
} from "./AuthoredBlocks";

function ConceptCheckCard({ check }: { check: ConceptCheck }) {
  const [picked, setPicked] = useState<number | null>(null);
  const selected = picked === null ? null : check.options[picked];
  return (
    <section
      className="panel padded stack authoredCheck"
      aria-label="Concept check"
    >
      <div className="flex wrap">
        <div className="grow">
          <div className="eyebrow">Quick concept check</div>
          <strong>
            <En text={check.prompt.en} />
          </strong>
        </div>
        {selected && (
          <small className={selected.correct ? "success" : "danger"}>
            {selected.correct ? "Correct" : "Not quite"}
          </small>
        )}
      </div>
      {check.code && <CodeSampleView sample={check.code} />}
      <div className="stack authoredCheckOptions">
        {check.options.map((option, index) => {
          const chosen = picked === index;
          const state = chosen
            ? option.correct
              ? " selected answer answerCorrect"
              : " selected answer answerWrong"
            : " sub answer";
          return (
            <button
              key={index}
              type="button"
              className={state.trim()}
              aria-pressed={chosen}
              onClick={() => setPicked(index)}
            >
              <En text={option.text.en} />
            </button>
          );
        })}
      </div>
      {selected && (
        <p role="status" className={selected.correct ? "success" : "practiceMessage"}>
          <En text={selected.feedback.en} />
        </p>
      )}
      {picked !== null && (
        <div className="flex wrap">
          <button
            type="button"
            className="sub"
            onClick={() => setPicked(null)}
          >
            Try again
          </button>
        </div>
      )}
    </section>
  );
}

export function AuthoredConcept({ authored }: { authored: AuthoredLesson }) {
  const concept = authored.concept;
  return (
    <div className="stack authoredConcept">
      <section className="panel padded stack">
        <div className="eyebrow">Concept · how and why it works</div>
        <p>
          <En text={concept.intro.en} />
        </p>
      </section>

      {concept.sections.map((section, index) => (
        <section
          className="panel padded stack authoredSection"
          key={section.id}
          aria-label={section.heading.en}
        >
          <div className="flex wrap">
            <span className="authoredIndex" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="grow">
              <En text={section.heading.en} />
            </h3>
          </div>
          {section.body.map((paragraph, i) => (
            <p key={i}>
              <En text={paragraph.en} />
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <BulletList items={section.bullets} />
          )}
          {section.terms && section.terms.length > 0 && (
            <div className="authoredTerms">
              {section.terms.map((term) => (
                <div className="authoredTerm" key={term.term}>
                  <code className="inlineCode">{term.term}</code>
                  <p>
                    <En text={term.definition.en} />
                  </p>
                </div>
              ))}
            </div>
          )}
          {section.table && <AuthoredTable table={section.table} />}
          {section.code?.map((sample, i) => (
            <CodeSampleView key={i} sample={sample} />
          ))}
          {section.callout && (
            <aside
              className={
                "authoredCallout" +
                (section.callout.tone ? " " + section.callout.tone : "")
              }
            >
              <strong>
                <En text={section.callout.title.en} />
              </strong>
              <p>
                <En text={section.callout.body.en} />
              </p>
            </aside>
          )}
          <AuthoredTranslation label={"concept section: " + section.heading.en}>
            <div className="stack">
              <h4>{section.heading.ar}</h4>
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph.ar}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((item, i) => (
                    <li key={i}>{item.ar}</li>
                  ))}
                </ul>
              )}
              {section.terms && (
                <dl className="authoredArabicTerms">
                  {section.terms.map((term) => (
                    <div key={term.term}>
                      <dt>{term.term}</dt>
                      <dd>{term.definition.ar}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {section.table && <ArabicTable table={section.table} />}
              {section.callout && (
                <p>
                  <strong>{section.callout.title.ar}: </strong>
                  {section.callout.body.ar}
                </p>
              )}
            </div>
          </AuthoredTranslation>
        </section>
      ))}

      <section className="panel padded stack authoredMentalModel">
        <div className="eyebrow">Mental model</div>
        <h3>
          <En text={concept.mentalModel.title.en} />
        </h3>
        <p>
          <En text={concept.mentalModel.body.en} />
        </p>
        <AuthoredTranslation label="mental model">
          <div className="stack">
            <strong>{concept.mentalModel.title.ar}</strong>
            <p>{concept.mentalModel.body.ar}</p>
          </div>
        </AuthoredTranslation>
      </section>

      <ConceptCheckCard check={concept.check} />
    </div>
  );
}
