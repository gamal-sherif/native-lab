import { useState } from "react";
import type { Lesson } from "../../content/catalog";
import type { AuthoredLesson } from "../../content/authored/types";
import { LessonFlashcards } from "../LessonTools";
import {
  AuthoredTranslation,
  BulletList,
  CodeSampleView,
  En,
} from "./AuthoredBlocks";

function AuthoredTerms({ authored }: { authored: AuthoredLesson }) {
  const terms = authored.concept.sections.flatMap(
    (section) => section.terms ?? [],
  );
  const unique = terms.filter(
    (term, index) =>
      terms.findIndex((item) => item.term === term.term) === index,
  );
  const [open, setOpen] = useState<string | null>(null);
  if (!unique.length) return null;
  const active = unique.find((term) => term.term === open);
  return (
    <section
      className="panel padded stack glossaryBox"
      aria-label="Key terms glossary"
    >
      <div>
        <h3>Key terms · tap to open</h3>
        <small>
          Vocabulary used in this lesson, collected from the concept sections.
        </small>
      </div>
      <div className="glossaryChips">
        {unique.map((term) => (
          <button
            key={term.term}
            type="button"
            className={
              open === term.term ? "glossaryChip selected" : "glossaryChip"
            }
            aria-expanded={open === term.term}
            onClick={() => setOpen(open === term.term ? null : term.term)}
          >
            <code className="inlineCode">{term.term}</code>
          </button>
        ))}
      </div>
      {active && (
        <div className="glossaryPopover" role="status">
          <strong>
            <code className="inlineCode">{active.term}</code>
          </strong>
          <p>
            <En text={active.definition.en} />
          </p>
          <hr className="authoredDivider" />
          <p lang="ar" dir="rtl">
            {active.definition.ar}
          </p>
        </div>
      )}
    </section>
  );
}

export function AuthoredReview({
  pass,
  passed,
  attempt,
  lesson,
  authored,
}: {
  pass: () => void;
  passed: boolean;
  attempt?: (ok: boolean) => void;
  lesson: Lesson;
  authored: AuthoredLesson;
}) {
  const review = authored.review;
  const [picked, setPicked] = useState<Record<string, number>>({});

  const cards = [
    {
      q: review.quiz[0]?.prompt.en ?? "What is the key idea of this lesson?",
      a: review.summary[0]?.en ?? "",
    },
    {
      q: "Which common mistake should you avoid here?",
      a: authored.pitfalls.items[0]
        ? authored.pitfalls.items[0].title.en +
          " — " +
          authored.pitfalls.items[0].fixExplanation.en
        : review.summary[1]?.en,
    },
    {
      q: "Explain one interview answer from memory.",
      a: review.interview[0]
        ? review.interview[0].question.en +
          " → " +
          review.interview[0].answer.en
        : review.summary[2]?.en,
    },
    {
      q: "Summarize the lesson in one sentence.",
      a: review.summary[review.summary.length - 1]?.en ?? "",
    },
  ];

  return (
    <div className="stack authoredReview">
      <section
        className="panel padded stack authoredQuiz"
        aria-label="Lesson quiz"
      >
        <div className="eyebrow">
          Knowledge check · {review.quiz.length} questions
        </div>
        <h3>Check what you learned</h3>
        {passed && <small className="success">Passed</small>}
        <small>
          Pick an answer to see instant feedback for every option. Try again
          resets the question.
        </small>
        {review.quiz.map((question, qIndex) => {
          const pick = picked[question.id];
          const selected = pick === undefined ? null : question.options[pick];
          return (
            <article
              className="authoredQuizQuestion"
              key={question.id}
              aria-label={`Quiz question ${qIndex + 1}`}
            >
              <div className="flex wrap">
                <strong className="grow">
                  {qIndex + 1}. <En text={question.prompt.en} />
                </strong>
                <small className="tag">
                  {question.kind === "output-prediction"
                    ? "Output prediction"
                    : question.kind === "code-reading"
                      ? "Code reading"
                      : "Multiple choice"}
                </small>
              </div>
              {question.code && <CodeSampleView sample={question.code} />}
              <div className="stack authoredQuizOptions">
                {question.options.map((option, optionIndex) => {
                  const chosen = pick === optionIndex;
                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      aria-pressed={chosen}
                      className={
                        chosen
                          ? "selected answer" +
                            (option.correct ? " answerCorrect" : " answerWrong")
                          : "sub answer"
                      }
                      onClick={() => {
                        if (chosen) return;
                        const updated = {
                          ...picked,
                          [question.id]: optionIndex,
                        };
                        setPicked(updated);
                        attempt?.(!!option.correct);
                        if (
                          review.quiz.every(
                            (q) => q.options[updated[q.id]]?.correct,
                          )
                        )
                          pass();
                      }}
                    >
                      {String.fromCharCode(65 + optionIndex)}.{" "}
                      <En text={option.text.en} />
                    </button>
                  );
                })}
              </div>
              {selected && (
                <div
                  role="status"
                  className={
                    "authoredFeedback " +
                    (selected.correct ? "correct" : "wrong")
                  }
                >
                  <strong>
                    {selected.correct ? "Correct." : "Not quite."}
                  </strong>{" "}
                  <En text={selected.feedback.en} />
                </div>
              )}
              {selected && (
                <div className="flex wrap">
                  <button
                    type="button"
                    className="sub"
                    onClick={() =>
                      setPicked((prev) => {
                        const next = { ...prev };
                        delete next[question.id];
                        return next;
                      })
                    }
                  >
                    Try again
                  </button>
                </div>
              )}
              <AuthoredTranslation label={`quiz question ${qIndex + 1}`}>
                <div className="stack">
                  <strong>{question.prompt.ar}</strong>
                  <ol>
                    {question.options.map((option, optionIndex) => (
                      <li key={optionIndex}>
                        {option.text.ar}{" "}
                        {pick === optionIndex && (
                          <em>
                            ({option.correct ? "صحيحة" : "خاطئة"}:{" "}
                            {option.feedback.ar})
                          </em>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </AuthoredTranslation>
            </article>
          );
        })}
      </section>

      <section
        className="panel padded stack authoredInterview"
        aria-label="Interview questions"
      >
        <div className="eyebrow">
          Interview questions with suggested answers
        </div>
        <h3>Practice explaining it out loud</h3>
        {review.interview.map((item, index) => (
          <details className="authoredDetails" key={index}>
            <summary>
              <En text={item.question.en} />
            </summary>
            <div className="stack">
              <p>
                <strong>Suggested answer: </strong>
                <En text={item.answer.en} />
              </p>
              {item.followUp && (
                <p>
                  <strong>Follow-up: </strong>
                  <En text={item.followUp.en} />
                </p>
              )}
              <AuthoredTranslation label={`interview answer ${index + 1}`}>
                <div className="stack">
                  <strong>{item.question.ar}</strong>
                  <p>{item.answer.ar}</p>
                  {item.followUp && <p>{item.followUp.ar}</p>}
                </div>
              </AuthoredTranslation>
            </div>
          </details>
        ))}
      </section>

      <div className="authoredTwoCol">
        <section className="panel padded stack">
          <h2>Lesson summary</h2>
          <BulletList items={review.summary} />
        </section>
        <section className="panel padded stack">
          <h2>Mastery checklist</h2>
          <BulletList items={review.mastery} />
          <small>
            Tick the evidence rubric on the Practice tab when you can
            demonstrate every item with real artifacts.
          </small>
        </section>
      </div>

      <AuthoredTerms authored={authored} />

      <LessonFlashcards lesson={lesson} cards={cards} />
    </div>
  );
}
