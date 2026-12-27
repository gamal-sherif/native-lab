import { criteriaAr } from "../content/criteriaAr";
import { labData } from "../content/labData";
import { useState } from "react";
import { Check, ClipboardCheck } from "lucide-react";
import { InlineCode } from "../components/InlineCode";
import type { Lesson } from "../content/catalog";

export function GuidedPractice({
  ar = false,
  lesson,
  solved,
  onSolved,
}: {
  ar?: boolean;
  lesson: Lesson;
  solved: boolean;
  onSolved: () => void;
}) {
  const criteria = lesson.practice.acceptanceCriteria.length
    ? lesson.practice.acceptanceCriteria
    : lesson.assessment.rubric.map((item) => item.criterion);
  const [checked, setChecked] = useState<boolean[]>(() =>
    criteria.map((_, index) => solved && index >= 0),
  );
  const [message, setMessage] = useState("");
  const allChecked =
    criteria.length === 0 || criteria.every((_, index) => checked[index]);
  const evidence = lesson.assessment.evidence;
  if (ar) {
    const b = labData[lesson.id];
    return (
      <section
        dir="rtl"
        lang="ar"
        className="panel padded stack guidedPractice labSection"
      >
        <div className="eyebrow">التحقق العملي · {b.ar}</div>
        <h3>{b.fix}</h3>
        <p>{b.verify}</p>
        <strong>معايير القبول</strong>
        {criteria.map((item, i) => {
          const key = item
            .replace(lesson.practice.task, "TASK")
            .replace(lesson.title, "TITLE");
          const label = (criteriaAr[key] ?? key)
            .replace("TASK", b.fix)
            .replace("TITLE", b.ar);
          return (
            <label className="guidedCriterion" key={i}>
              <input
                type="checkbox"
                checked={solved || !!checked[i]}
                disabled={solved}
                onChange={(e) => {
                  const flag = e.target.checked;
                  setChecked((prev) =>
                    prev.map((v, j) => (i === j ? flag : v)),
                  );
                }}
              />
              <span>{label}</span>
            </label>
          );
        })}
        <p>
          احتفظ بالشيفرة ونتيجة التشغيل أو لقطة للشاشة مع خطوات إعادة التجربة.
          نجاح الاختبار البرمجي وحده لا يثبت سلوك التطبيق على الجهاز.
        </p>
        <details>
          <summary>نص المهمة الأصلية ومتطلبات الإثبات بالإنجليزية</summary>
          <div dir="ltr" lang="en">
            <p>{lesson.practice.task}</p>
            <ul>
              {[...criteria, ...evidence].map((v, i) => (
                <li key={i}>{v}</li>
              ))}
            </ul>
          </div>
        </details>
        {solved ? (
          <strong className="success">اكتمل التطبيق العملي</strong>
        ) : (
          <button className="primary" disabled={!allChecked} onClick={onSolved}>
            تأكيد إتمام التطبيق
          </button>
        )}
      </section>
    );
  }

  if (solved) {
    return (
      <section
        className="panel padded stack guidedPractice solved"
        aria-label="Guided practice"
      >
        <div className="flex wrap">
          <div className="grow">
            <div className="eyebrow">
              <ClipboardCheck size={16} /> Guided practice · evidence
            </div>
            <h3>{lesson.practice.task}</h3>
          </div>
          <small className="success">
            <Check size={14} /> Practice complete
          </small>
        </div>
        <p>
          Evidence recorded for <InlineCode text={lesson.name} />. Revisit the
          rubric on this page whenever you want to practise again.
        </p>
        <ul className="plainList">
          {criteria.map((criterion, index) => (
            <li key={index}>
              <Check aria-hidden="true" />
              <span>
                <InlineCode text={criterion} />
              </span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      className="panel padded stack guidedPractice"
      aria-label="Guided practice"
    >
      <div className="flex wrap">
        <div className="grow">
          <div className="eyebrow">
            <ClipboardCheck size={16} /> Guided practice · evidence
          </div>
          <h3>Practice task</h3>
        </div>
        <small>
          {lesson.assessment.mode === "manual-or-device"
            ? "Manual or device evidence"
            : "Automated or manual evidence"}
        </small>
      </div>
      <p>
        <InlineCode text={lesson.practice.task} />
      </p>
      <div className="stack guidedRubric">
        <strong>Acceptance criteria</strong>
        {criteria.map((criterion, index) => (
          <label className="guidedCriterion" key={index}>
            <input
              type="checkbox"
              checked={!!checked[index]}
              onChange={(e) =>
                setChecked((prev) =>
                  prev.map((value, i) =>
                    i === index ? e.target.checked : value,
                  ),
                )
              }
            />
            <span>
              <InlineCode text={criterion} />
            </span>
          </label>
        ))}
      </div>
      {evidence.length > 0 && (
        <div className="stack">
          <strong>Evidence to collect</strong>
          <ul className="plainList">
            {evidence.map((item, index) => (
              <li key={index}>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {lesson.assessment.passRule && (
        <small>Pass rule: {lesson.assessment.passRule}</small>
      )}
      {lesson.assessment.reviewPrompt && (
        <details>
          <summary>Retrieval practice prompt</summary>
          <p>{lesson.assessment.reviewPrompt}</p>
        </details>
      )}
      <div className="flex wrap">
        <button
          type="button"
          className="primary"
          disabled={!allChecked}
          onClick={() => {
            onSolved();
            setMessage("Practice marked complete.");
          }}
        >
          <Check size={15} /> Mark practice complete
        </button>
        {!allChecked && (
          <small>
            Tick every acceptance criterion to confirm you have the evidence.
          </small>
        )}
      </div>
      {message && (
        <small role="status" className="success">
          {message}
        </small>
      )}
      <small>
        Confirm these items after checking the real project. This record is
        separate from the browser exercise.
      </small>
    </section>
  );
}
