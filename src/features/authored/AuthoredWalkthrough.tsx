import type { AuthoredLesson } from "../../content/authored/types";
import {
  AuthoredTranslation,
  CodeSampleView,
  En,
  ExpectedBox,
} from "./AuthoredBlocks";

export function AuthoredWalkthrough({
  authored,
}: {
  authored: AuthoredLesson;
}) {
  const w = authored.walkthrough;
  return (
    <div className="stack authoredWalkthrough">
      <section className="panel padded stack">
        <div className="eyebrow">Walkthrough · follow step by step</div>
        <p>
          <En text={w.intro.en} />
        </p>
      </section>

      <ol className="authoredSteps">
        {w.steps.map((step, index) => (
          <li key={step.id}>
            <section
              className="panel padded stack authoredStep"
              aria-label={`Step ${index + 1}: ${step.title.en}`}
            >
              <div className="flex wrap">
                <span className="authoredStepNumber" aria-hidden="true">
                  {index + 1}
                </span>
                <div className="grow stack authoredStepHead">
                  <h3>
                    <En text={step.title.en} />
                  </h3>
                  <small>
                    <En text={step.goal.en} />
                  </small>
                </div>
              </div>
              {step.explanation.map((paragraph, i) => (
                <p key={i}>
                  <En text={paragraph.en} />
                </p>
              ))}
              {step.code?.map((sample, i) => (
                <CodeSampleView key={i} sample={sample} />
              ))}
              <div className="authoredExpectedGrid">
                <ExpectedBox
                  title="Expected result"
                  text={step.expected.en}
                />
                <ExpectedBox title="Verify" text={step.verify.en} />
              </div>
              {step.troubleshoot && step.troubleshoot.length > 0 && (
                <details className="authoredDetails">
                  <summary>Troubleshooting this step</summary>
                  <div className="stack">
                    {step.troubleshoot.map((item, i) => (
                      <div className="authoredTrouble" key={i}>
                        <strong>
                          <En text={item.problem.en} />
                        </strong>
                        <p>
                          <En text={item.fix.en} />
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              )}
              <AuthoredTranslation label={`walkthrough step ${index + 1}`}>
                <div className="stack">
                  <strong>{step.title.ar}</strong>
                  <p>{step.goal.ar}</p>
                  {step.explanation.map((paragraph, i) => (
                    <p key={i}>{paragraph.ar}</p>
                  ))}
                  <p>
                    <strong>النتيجة المتوقعة: </strong>
                    {step.expected.ar}
                  </p>
                  <p>
                    <strong>التحقق: </strong>
                    {step.verify.ar}
                  </p>
                  {step.troubleshoot?.map((item, i) => (
                    <p key={i}>
                      <strong>{item.problem.ar}: </strong>
                      {item.fix.ar}
                    </p>
                  ))}
                </div>
              </AuthoredTranslation>
            </section>
          </li>
        ))}
      </ol>

      <section className="panel padded stack authoredFinalResult">
        <div className="eyebrow">Final result</div>
        <p>
          <En text={w.finalResult.en} />
        </p>
        <AuthoredTranslation label="final result">
          <p>{w.finalResult.ar}</p>
        </AuthoredTranslation>
      </section>
    </div>
  );
}
