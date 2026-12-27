import { useEffect, useState } from "react";
import { Check, Wrench } from "lucide-react";
import type { Lesson } from "../content/catalog";
import { detailFor, legacyAnswersFor } from "../content/v7/content";
import { glossaryForLesson } from "../content/glossary";
import { InlineCode } from "../components/InlineCode";

export function PredictFirst({ lesson }: { lesson: Lesson }) {
  const options = legacyAnswersFor(lesson);
  const legacyId = lesson.legacyId;
  const [pick, setPick] = useState("");
  if (!options?.length || legacyId === undefined) return null;
  const offset = legacyId % options.length;
  const ordered = [...options.slice(offset), ...options.slice(0, offset)];
  const correct = pick === options[0];
  return (
    <section
      className="panel padded stack predictBox"
      aria-label="Predict first"
    >
      <div className="flex wrap">
        <div className="grow">
          <div className="eyebrow">
            <Check /> Predict first
          </div>
          <small>
            Pick an answer to check it instantly and strengthen recall before
            reading the explanation below.
          </small>
        </div>
        {pick && (
          <small className={correct ? "success" : "practiceMessage"}>
            {correct ? "Correct" : "Not quite"}
          </small>
        )}
      </div>
      <p className="predictQuestion">
        <InlineCode text={lesson.task} />
      </p>
      <div className="flex wrap">
        {ordered.map((option) => {
          const chosen = pick === option;
          const right = option === options[0];
          return (
            <button
              key={option}
              type="button"
              className={
                (chosen ? "selected answer" : "sub answer") +
                (chosen ? (right ? " answerCorrect" : " answerWrong") : "")
              }
              aria-pressed={chosen}
              onClick={() => setPick(option)}
            >
              <InlineCode text={option} />
            </button>
          );
        })}
      </div>
      {pick && (
        <div className="flex wrap">
          <button className="sub" type="button" onClick={() => setPick("")}>
            Try again
          </button>
        </div>
      )}
      {pick && (
        <p role="status" className={correct ? "success" : "practiceMessage"}>
          {correct ? "Correct prediction. " : "Not quite. "}
          <InlineCode text={lesson.answer} />
        </p>
      )}
    </section>
  );
}

export function DebugToggle({ lesson }: { lesson: Lesson }) {
  const detail = detailFor(lesson);
  const [mode, setMode] = useState<"break" | "fix" | null>(null);
  if (!detail?.mistakes.length) return null;
  const item = detail.mistakes[0];
  return (
    <section
      className="panel padded stack debugBox"
      aria-label="Break it or fix it"
    >
      <div>
        <h3>Break it / Fix it</h3>
        <small>Toggle a common mistake and its correction.</small>
      </div>
      <div className="flex wrap">
        <button
          className={mode === "break" ? "selected" : "sub"}
          type="button"
          onClick={() => setMode("break")}
        >
          <Wrench /> Break it
        </button>
        <button
          className={mode === "fix" ? "selected" : "sub"}
          type="button"
          onClick={() => setMode("fix")}
        >
          <Check /> Fix it
        </button>
      </div>
      {mode && (
        <div className="mistakeCard" role="status">
          <small className={mode === "break" ? "danger" : "success"}>
            {mode === "break" ? "BROKEN APPROACH" : "FIX"}
          </small>
          <strong>
            <InlineCode text={mode === "break" ? item.mistake : item.fix} />
          </strong>
          <p>
            {mode === "break"
              ? "This common approach causes the bug or confusion for beginners."
              : "Apply this correction instead and compare the result."}
          </p>
        </div>
      )}
      <a className="link" href="#toolkit/repair">
        Practice repairs in Repair Lab
      </a>
    </section>
  );
}

export function ExplainBack({ lesson }: { lesson: Lesson }) {
  const detail = detailFor(lesson);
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
  if (!detail) return null;
  return (
    <section
      className="panel padded stack explainBox"
      aria-label="Explain it back"
    >
      <div>
        <h3>Explain it back</h3>
        <small>
          Write the idea in your own words, then compare with the model answer.
        </small>
      </div>
      <textarea
        aria-label="Explain it back answer"
        placeholder={`Why does ${lesson.name} work the way it does?`}
        maxLength={20000}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="flex wrap">
        <button
          className="sub"
          type="button"
          onClick={() => setShow((x) => !x)}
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
        <div className="modelAnswer" role="status">
          <strong>
            <InlineCode text={detail.goal} />
          </strong>
          <p>
            <InlineCode text={detail.why} />
          </p>
        </div>
      )}
    </section>
  );
}

type CardReview = { box: number; due: string; reviews: number };
type CardSchedule = Record<string, CardReview>;
type ReviewGrade = "again" | "good" | "easy";

const GOOD_DAYS = [1, 3, 7, 14, 30];
const EASY_DAYS = [3, 7, 14, 30, 60];

function dayKey(offsetDays = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function readSchedule(storageKey: string): CardSchedule {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return {};
    const out: CardSchedule = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (!/^\d+$/.test(k) || !v || typeof v !== "object") continue;
      const r = v as Partial<CardReview>;
      if (
        typeof r.box === "number" &&
        Number.isInteger(r.box) &&
        r.box >= 0 &&
        r.box <= 4 &&
        typeof r.due === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(r.due) &&
        typeof r.reviews === "number" &&
        Number.isInteger(r.reviews) &&
        r.reviews >= 0
      )
        out[k] = { box: r.box, due: r.due, reviews: r.reviews };
    }
    return out;
  } catch {
    return {};
  }
}

function reviewLabel(review: CardReview | undefined) {
  if (!review) return "New";
  const today = dayKey();
  if (review.due <= today) return "Due today";
  const days = Math.round(
    (Date.parse(review.due) - Date.parse(today)) / 86400000,
  );
  return days <= 1 ? "Due tomorrow" : `Due in ${days} days`;
}

function nextReview(
  prev: CardReview | undefined,
  grade: ReviewGrade,
): CardReview {
  const box = prev?.box ?? 0;
  const reviews = (prev?.reviews ?? 0) + 1;
  if (grade === "again") return { box: 0, due: dayKey(0), reviews };
  const nextBox = Math.min(4, box + (grade === "easy" ? 2 : 1));
  const days =
    grade === "easy" ? EASY_DAYS[nextBox - 1] : GOOD_DAYS[nextBox - 1];
  return { box: nextBox, due: dayKey(days), reviews };
}

function intervalPreview(prev: CardReview | undefined, grade: ReviewGrade) {
  if (grade === "again") return "today";
  const box = prev?.box ?? 0;
  const nextBox = Math.min(4, box + (grade === "easy" ? 2 : 1));
  const days =
    grade === "easy" ? EASY_DAYS[nextBox - 1] : GOOD_DAYS[nextBox - 1];
  return days === 1 ? "1 day" : `${days} days`;
}

export function LessonFlashcards({
  ar = false,
  lesson,
  cards: customCards,
}: {
  lesson: Lesson;
  ar?: boolean;
  cards?: { q: string; a: string }[];
}) {
  const detail = detailFor(lesson);
  const storageKey = "flashcards:" + lesson.id;
  const [open, setOpen] = useState<number | null>(null);
  const [schedule, setSchedule] = useState<CardSchedule>(() =>
    readSchedule(storageKey),
  );
  useEffect(() => {
    if (Object.keys(schedule).length === 0) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(schedule));
    } catch {}
  }, [storageKey, schedule]);
  if (!detail) return null;
  const mistake = detail.mistakes[0];
  const cards = customCards ?? [
    {
      q: `What is the key idea of ${lesson.name}?`,
      a: `${detail.goal} ${detail.why}`,
    },
    {
      q: "Which common mistake should you avoid here?",
      a: mistake ? `${mistake.mistake} → ${mistake.fix}` : detail.recap[0],
    },
    {
      q: "Recall one rule from this lesson.",
      a: detail.recap.join(" · "),
    },
  ];
  const today = dayKey();
  const due = cards.filter((_, i) => {
    const review = schedule[i];
    return !review || review.due <= today;
  }).length;
  function rate(i: number, grade: ReviewGrade) {
    setSchedule((prev) => ({ ...prev, [i]: nextReview(prev[i], grade) }));
    setOpen(null);
  }
  return (
    <section
      className="panel padded stack flashcardBox"
      aria-label="Lesson flashcards"
    >
      <div>
        <h3>
          {ar ? "بطاقات المراجعة المتباعدة" : "Flashcards · spaced recall"}
        </h3>
        <small>
          {ar
            ? `مستحق اليوم ${due} من ${cards.length}. اعرض الإجابة وقيّم تذكّرك.`
            : `${due} of ${cards.length} due today. Reveal an answer, then rate how well you remembered it.`}
        </small>
      </div>
      <div className="cards flashcardGrid">
        {cards.map((card, i) => (
          <div
            key={i}
            className={
              "flashcard sub stack" + (open === i ? " flashcardOpen" : "")
            }
          >
            <button
              type="button"
              className="flashcardFront"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <small>
                {ar ? "بطاقة" : "Card"} {i + 1}{" "}
                {!ar && " · " + reviewLabel(schedule[i])}
              </small>
              <strong>
                <InlineCode text={card.q} />
              </strong>
              {open === i ? (
                <span className="flashcardAnswer">
                  <InlineCode text={card.a} />
                </span>
              ) : (
                <span className="link">
                  {ar ? "عرض الإجابة" : "Reveal answer"}
                </span>
              )}
            </button>
            {open === i && (
              <div className="flashcardRatings">
                <small>{ar ? "قيّم تذكّرك" : "Rate your recall"}</small>
                <div className="flex wrap">
                  <button
                    type="button"
                    className="sub"
                    onClick={() => rate(i, "again")}
                  >
                    {ar ? "مجدّدًا" : "Again"} ·{" "}
                    {intervalPreview(schedule[i], "again")}
                  </button>
                  <button
                    type="button"
                    className="sub"
                    onClick={() => rate(i, "good")}
                  >
                    {ar ? "جيد" : "Good"} ·{" "}
                    {intervalPreview(schedule[i], "good")}
                  </button>
                  <button
                    type="button"
                    className="sub"
                    onClick={() => rate(i, "easy")}
                  >
                    {ar ? "سهل" : "Easy"} ·{" "}
                    {intervalPreview(schedule[i], "easy")}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function LessonGlossary({ lesson }: { lesson: Lesson }) {
  const entries = glossaryForLesson(lesson);
  const [open, setOpen] = useState<string | null>(null);
  if (!entries.length) return null;
  const active = entries.find((entry) => entry.term === open);
  return (
    <section
      className="panel padded stack glossaryBox"
      aria-label="Key terms glossary"
    >
      <div>
        <h3>Key terms · tap to open</h3>
        <small>Short definitions for the vocabulary used in this lesson.</small>
      </div>
      <div className="glossaryChips">
        {entries.map((entry) => (
          <button
            key={entry.term}
            type="button"
            className={
              open === entry.term ? "glossaryChip selected" : "glossaryChip"
            }
            aria-expanded={open === entry.term}
            onClick={() => setOpen(open === entry.term ? null : entry.term)}
          >
            <InlineCode text={entry.term} />
          </button>
        ))}
      </div>
      {active && (
        <div className="glossaryPopover" role="status">
          <strong>
            <InlineCode text={active.term} />
          </strong>
          <p>
            <InlineCode text={active.definition} />
          </p>
        </div>
      )}
    </section>
  );
}
