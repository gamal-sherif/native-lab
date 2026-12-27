import type { Lesson } from "../../content/catalog";
import type { AuthoredLesson } from "../../content/authored/types";
import { AuthoredCover } from "./AuthoredCover";
import { AuthoredTranslation, BulletList, En } from "./AuthoredBlocks";
import { CONTENT_BASELINE } from "../../content/authored/baseline";

export function AuthoredOverview({
  lesson,
  authored,
}: {
  lesson: Lesson;
  authored: AuthoredLesson;
}) {
  const o = authored.overview;
  return (
    <div className="stack authoredOverview">
      <AuthoredCover kind={authored.cover} title={lesson.name} />

      <section className="panel padded stack authoredHero">
        <div className="eyebrow">Lesson overview · authored lesson</div>
        <h2>Why this matters</h2>
        <p className="authoredHook">
          <En text={o.hook.en} />
        </p>
        <div className="authoredWhy">
          <strong>Why it matters</strong>
          <p>
            <En text={o.why.en} />
          </p>
        </div>
        <div className="flex wrap">
          <span className="tag">{lesson.moduleTitle}</span>
          <span className="tag">{lesson.tier} tier</span>
          <span className="tag">{lesson.time} min reading</span>
          <span className="tag">Interactive lab + practice + quiz</span>
        </div>
      </section>

      <section className="panel padded stack">
        <h2>Real-world use cases</h2>
        <div className="authoredUseCases">
          {o.useCases.map((useCase, index) => (
            <article className="authoredUseCase" key={index}>
              <span className="authoredIndex" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>
                <En text={useCase.title.en} />
              </strong>
              <p>
                <En text={useCase.detail.en} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="authoredTwoCol">
        <section className="panel padded stack">
          <h2>What you should already know</h2>
          <BulletList items={o.prerequisites} />
        </section>
        <section className="panel padded stack">
          <h2>What you will be able to do</h2>
          <BulletList items={o.objectives} />
        </section>
      </div>

      <section className="panel padded stack">
        <h2>Expected learning outcomes</h2>
        <BulletList items={o.outcomes} />
      </section>

      <aside
        className="authoredBaseline"
        aria-label="Version baseline for this lesson"
      >
        <div className="flex wrap">
          <strong className="grow">Version baseline</strong>
          <small>Checked {CONTENT_BASELINE.verifiedOn}</small>
        </div>
        <p>{CONTENT_BASELINE.summary}</p>
        <div className="flex wrap">
          <span className="tag">{CONTENT_BASELINE.node}</span>
          <span className="tag">{CONTENT_BASELINE.expo}</span>
          <span className="tag">{CONTENT_BASELINE.reactNative}</span>
          <span className="tag">{CONTENT_BASELINE.jdk}</span>
        </div>
        <small className="authoredBaselineCmd">
          Verify locally: <code>{CONTENT_BASELINE.verifyCommands.join(" · ")}</code>
        </small>
      </aside>

      <AuthoredTranslation label="lesson overview">
        <div className="stack">
          <p>{o.hook.ar}</p>
          <p>
            <strong>لماذا يهم؟ </strong>
            {o.why.ar}
          </p>
          <h4>حالات الاستخدام الواقعية</h4>
          <ul>
            {o.useCases.map((useCase, index) => (
              <li key={index}>
                <strong>{useCase.title.ar}:</strong> {useCase.detail.ar}
              </li>
            ))}
          </ul>
          <h4>المتطلبات السابقة</h4>
          <ul>
            {o.prerequisites.map((item, index) => (
              <li key={index}>{item.ar}</li>
            ))}
          </ul>
          <h4>الأهداف</h4>
          <ul>
            {o.objectives.map((item, index) => (
              <li key={index}>{item.ar}</li>
            ))}
          </ul>
          <h4>النتائج المتوقعة</h4>
          <ul>
            {o.outcomes.map((item, index) => (
              <li key={index}>{item.ar}</li>
            ))}
          </ul>
        </div>
      </AuthoredTranslation>
    </div>
  );
}
