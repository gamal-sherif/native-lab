import { useState } from "react";
import { caseStudies } from "../content/cases";
import { labData } from "../content/labData";
import { Plate } from "../components/illustrations/Plate";
export function CaseLab({
  ar = false,
  id,
  passed,
  attempt,
  pass,
}: {
  ar?: boolean;
  id: string;
  passed: boolean;
  attempt?: (ok: boolean) => void;
  pass: () => void;
}) {
  const item = caseStudies[id];
  const b = labData[id];
  const [pick, set] = useState("");
  const [reverse] = useState(() => Math.random() < 0.5);
  const correct = pick === item.fix;
  const stage = correct ? 2 : pick ? 1 : 0;
  return (
    <div
      className="stack caseLab"
      dir={ar ? "rtl" : "ltr"}
      lang={ar ? "ar" : "en"}
    >
      <div className="flex">
        <strong className="grow">
          {ar ? "تحدّي التشخيص" : "Debugging challenge"}
        </strong>
        {passed && (
          <small className="success">{ar ? "اجتزت الاختبار" : "Passed"}</small>
        )}
      </div>
      <svg
        viewBox="0 0 420 112"
        role="img"
        aria-label={
          ["Find the problem", "Try another fix", "Verify your fix"][stage]
        }
      >
        <rect width="420" height="112" rx="15" fill="#131934" />
        <Plate w={420} h={112} tone="#977bff" />
        <path
          d="M72 45H348"
          strokeDasharray="3 5"
          stroke="#a398ff"
          strokeWidth="2"
        />
        <path
          className="casePath"
          pathLength="2"
          d="M72 45H348"
          stroke="#77e5c6"
          strokeWidth="3"
          strokeDasharray="2"
          strokeDashoffset={2 - stage}
        />
        {(ar ? ["لاحظ", "شخّص", "تحقّق"] : ["Observe", "Diagnose", "Verify"]).map(
          (label, i) => (
            <g key={label} transform={`translate(${72 + 138 * i},45)`}>
              <circle
                r="22"
                fill="#151d39"
                stroke={i <= stage ? "#77e5c6" : "#9485d2"}
                strokeWidth="2"
              />
              <path
                d={
                  [
                    "M-12 0Q0 -16 12 0Q0 16 -12 0ZM-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
                    "M-10 -9H10V7H-10ZM-6 -4L-2 0L-6 4M1 4H6",
                    "M-9 0L-3 6L10 -7",
                  ][i]
                }
                stroke={i <= stage ? "#77e5c6" : "#cdc7ff"}
                strokeWidth="2"
                fill="none"
                strokeLinejoin="round"
              />
              <text
                y="43"
                textAnchor="middle"
                fill="#e7eeff"
                fontWeight="600"
                fontSize="14"
              >
                {label}
              </text>
            </g>
          ),
        )}
        <circle
          className="caseDot"
          cx={72 + stage * 138}
          cy="18"
          r="3"
          fill="#ffc58c"
        />
      </svg>
      <h3>{ar ? b.issue : item.issue}</h3>
      <small>
        {ar ? "أي تعديل تختار أولًا؟" : "Which change would you make first?"}
      </small>
      {(reverse ? [item.fix, item.trap] : [item.trap, item.fix]).map(
        (option, i) => (
          <button
            type="button"
            key={option}
            className={
              "sub answer " +
              (pick === option
                ? correct
                  ? "answerCorrect"
                  : "answerWrong"
                : "")
            }
            aria-pressed={pick === option}
            onClick={() => {
              if (pick === option) return;
              set(option);
              attempt?.(option === item.fix);
              if (option === item.fix) pass();
            }}
          >
            {i ? "B" : "A"}.{" "}
            {ar ? (option === item.fix ? b.fix : b.trap) : option}
          </button>
        ),
      )}
      {pick && (
        <div
          className={"authoredFeedback " + (correct ? "correct" : "wrong")}
          role="status"
        >
          <strong>
            {ar
              ? correct
                ? "تحقّق من التغيير"
                : "حاول مجددًا"
              : correct
                ? "Verify the change"
                : "Try again"}
          </strong>
          <p>
            {ar
              ? correct
                ? b.verify
                : item.ar
              : correct
                ? item.check
                : item.check.split(". ")[0] + "."}
          </p>
          <details>
            <summary lang="ar" dir="rtl">
              شرح بالعربية
            </summary>
            <p lang="ar" dir="rtl">
              {item.ar}
            </p>
          </details>
          <button type="button" className="link" onClick={() => set("")}>
            {ar ? "ابدأ من جديد" : "Reset challenge"}
          </button>
        </div>
      )}
    </div>
  );
}
