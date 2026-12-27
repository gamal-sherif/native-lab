import { TerminalContext } from "../app/TerminalChoice";
import { useContext, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Gauge,
  GraduationCap,
  Brain,
  NotebookPen,
  RotateCcw,
} from "lucide-react";
import { byId, lessons, lessonRoute, modules } from "../content/catalog";
import { InlineCode } from "../components/InlineCode";
import {
  masterySummary,
  nextAdaptiveQuestion,
  recordRevision,
  makeStudyPlan,
  planHref,
  type Mastery,
  type AdaptiveQuestion,
} from "../engines/learning";
import {
  dateKey,
  addDays,
  emptyLearning,
  defaultPreferences,
  type LearningState,
  type StudyPreferences,
  type PlanKind,
} from "../engines/learningState";
import type { Progress } from "../storage/progress";
import { tr, lessonTitle, moduleTitle } from "../locales/ui";
import { bilingualQuestion, interviewPrompts } from "./learningContent";
import "./learning.css";

type Change = (fn: (learning: LearningState) => LearningState) => void;
type Props = {
  progress: Progress;
  change: Change;
  page?: string;
  lessonId?: string;
  language: string;
};
const labelStatus = (language: string, status: Mastery["status"]) => {
  const labels = {
    unstarted: ["Not started", "لم يبدأ"],
    developing: ["Developing", "قيد التطوير"],
    retained: ["Retained", "مسترجعة بنجاح"],
    revisit: ["Revisit", "تحتاج مراجعة"],
  };
  return tr(language, ...(labels[status] as [string, string]));
};
const reasonLabel = (language: string, reason: Mastery["reason"]) => {
  const labels = {
    new: ["Next learning topic", "موضوع التعلم التالي"],
    missed: ["Last answer missed", "الإجابة الأخيرة غير صحيحة"],
    scheduled: ["Spaced review due", "حان موعد المراجعة المتباعدة"],
    practice: ["Practice gap", "فجوة في التطبيق"],
    recall: ["Recall evidence missing", "لم تُختبر القدرة على الاسترجاع"],
    ready: ["Continue strengthening recall", "استمر في تقوية الاسترجاع"],
  };
  return tr(language, ...(labels[reason] as [string, string]));
};
const kindLabel = (language: string, kind: PlanKind) => {
  const labels = {
    study: ["Study", "دراسة"],
    practice: ["Practice", "تطبيق"],
    revision: ["Revision", "مراجعة"],
    interview: ["Interview", "مقابلة"],
  };
  return tr(language, ...(labels[kind] as [string, string]));
};

export function LearningHub({
  progress,
  change,
  page,
  lessonId,
  language,
}: Props) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const summary = useMemo(() => masterySummary(progress), [progress]);
  const active = ["revision", "interview", "plan"].includes(page ?? "")
    ? page
    : "mastery";
  const learning = progress.learning ?? emptyLearning();
  const nav = [
    ["mastery", t("Skill mastery", "إتقان المهارات"), Gauge],
    ["revision", t("Adaptive revision", "المراجعة التكيفية"), Brain],
    ["interview", t("Interview prep", "التدرب على المقابلات"), GraduationCap],
    ["plan", t("Study planner", "خطة الدراسة"), CalendarDays],
  ] as const;
  return (
    <section
      className="learningHub stack"
      lang={language}
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <div className="learningHero panel">
        <div className="learningHeroContent">
          <h1>{t("Your learning studio", "استوديو تعلمك")}</h1>
          <p>
            {t(
              "Focus on the skills that need attention. Build a revision habit and plan your next study sessions.",
              "ركّز على المهارات التي تحتاج إلى تدريب، ونظّم المراجعة وجلسات الدراسة المقبلة.",
            )}
          </p>
          <a className="primary" href="#learning/revision">
            <Brain size={18} aria-hidden="true" />
            {t("Start adaptive revision", "ابدأ المراجعة التكيفية")}
          </a>
        </div>
        <div className="learningHeroMetrics">
          <div>
            <strong>{summary.due.length}</strong>
            <span>{t("Due for revision", "حان موعد مراجعتها")}</span>
          </div>
          <div>
            <strong>{summary.retained}</strong>
            <span>{t("Retained skills", "مهارات مسترجعة")}</span>
          </div>
          <div>
            <strong>
              {summary.started}
              <small>/255</small>
            </strong>
            <span>{t("Topics attempted", "موضوعات بدأت دراستها")}</span>
          </div>
        </div>
      </div>
      <nav
        className="learningNav"
        aria-label={t("Learning tools", "أدوات التعلم")}
      >
        {nav.map(([key, title, Icon]) => (
          <a
            key={key}
            href={key === "mastery" ? "#learning" : "#learning/" + key}
            aria-current={active === key ? "page" : undefined}
            className={active === key ? "active" : ""}
          >
            <Icon size={19} aria-hidden="true" />
            <span>{title}</span>
          </a>
        ))}
      </nav>
      {active === "revision" ? (
        <RevisionPanel
          key={lessonId ?? "adaptive"}
          progress={progress}
          change={change}
          language={language}
          lessonId={lessonId}
        />
      ) : active === "interview" ? (
        <InterviewPanel
          key={language + ":" + (lessonId ?? "interview")}
          progress={progress}
          change={change}
          language={language}
          lessonId={lessonId}
        />
      ) : active === "plan" ? (
        <PlanPanel progress={progress} change={change} language={language} />
      ) : (
        <MasteryPanel
          summary={summary}
          language={language}
          reviewed={Object.keys(learning.revisions).length}
        />
      )}
    </section>
  );
}

function MasteryPanel({
  summary,
  language,
  reviewed,
}: {
  summary: ReturnType<typeof masterySummary>;
  language: string;
  reviewed: number;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [module, M] = useState("");
  const [filter, F] = useState("all");
  const filtered = summary.rows.filter(
    (r) =>
      (!module || r.lesson.moduleId === module) &&
      (filter === "all" ||
        (filter === "due" && r.due) ||
        (filter === "started" && r.started) ||
        (filter === "retained" && r.status === "retained")),
  );
  const top = summary.due.slice(0, 5);
  const weak = summary.weak.slice(0, 5);
  return (
    <>
      <div className="learningColumns">
        <section className="panel learningPanel stack">
          <div className="learningHead">
            <h2>{t("Skill map", "خارطة المهارات")}</h2>
            <small>
              {reviewed} {t("reviewed topics", "موضوعات تمت مراجعتها")}
            </small>
          </div>
          <p className="learningMuted">
            {t(
              "Evidence estimate: lesson completion 15%, quiz performance 30%, practice 35%, spaced recall 20%. Missed reviews can lower the estimate. This does not change your certificate.",
              "تقدير قائم على الأدلة: إكمال الدرس ١٥٪، الاختبار ٣٠٪، التطبيق ٣٥٪، والاسترجاع المتباعد ٢٠٪. قد تخفض الإجابة الخاطئة التقدير دون تأثير على الشهادة.",
            )}
          </p>
          <div className="skillMap">
            {summary.byModule.map((r) => (
              <button
                type="button"
                key={r.module.id}
                className={
                  "skillRow" + (module === r.module.id ? " active" : "")
                }
                onClick={() => M(module === r.module.id ? "" : r.module.id)}
                aria-pressed={module === r.module.id}
              >
                <span>
                  {moduleTitle(language, r.module.id, r.module.title)}
                </span>
                <span className="skillMeter" aria-hidden="true">
                  <i style={{ width: r.score + "%" }} />
                </span>
                <strong>{r.score}%</strong>
                <small>
                  {r.started}/{r.total} · {r.due} {t("due", "للمراجعة")}
                </small>
              </button>
            ))}
          </div>
        </section>
        <div className="stack">
          <section className="panel learningPanel stack">
            <h2>{t("Review queue", "قائمة المراجعة")}</h2>
            {top.length ? (
              top.map((r) => (
                <ReviewCard key={r.lesson.id} row={r} language={language} />
              ))
            ) : (
              <p className="learningMuted">
                {t(
                  "No scheduled reviews are due. Finish a lesson quiz or start revision to create your schedule.",
                  "لا توجد مراجعات مستحقة. أنهِ اختبار درس أو ابدأ المراجعة لإنشاء الجدول.",
                )}
              </p>
            )}
            <a className="sub" href="#learning/revision">
              {t("Open revision", "افتح المراجعة")}{" "}
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </section>
          <section className="panel learningPanel stack">
            <h2>{t("Close skill gaps", "سد فجوات المهارات")}</h2>
            {weak.length ? (
              weak.map((r) => (
                <ReviewCard key={r.lesson.id} row={r} language={language} />
              ))
            ) : (
              <p className="learningMuted">
                {t(
                  "Learning recommendations appear as you solve lessons and quizzes.",
                  "تظهر التوصيات عند حل الدروس والاختبارات.",
                )}
              </p>
            )}
            <a className="sub" href="#learning/plan">
              <CalendarDays size={16} />
              {t("Plan study time", "خطط وقت الدراسة")}
            </a>
          </section>
        </div>
      </div>
      <section className="panel learningPanel stack">
        <div className="learningHead">
          <h2>{t("Lesson evidence", "أدلة الدروس")}</h2>
          <span>
            {filtered.length} {t("topics", "موضوعًا")}
          </span>
        </div>
        <div className="learningFilters">
          <label>
            {t("Module", "الوحدة")}
            <select value={module} onChange={(e) => M(e.target.value)}>
              <option value="">{t("All modules", "كل الوحدات")}</option>
              {summary.byModule.map((r) => (
                <option key={r.module.id} value={r.module.id}>
                  {moduleTitle(language, r.module.id, r.module.title)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Status", "الحالة")}
            <select value={filter} onChange={(e) => F(e.target.value)}>
              <option value="all">{t("All topics", "كل الموضوعات")}</option>
              <option value="due">
                {t("Due for revision", "حان موعد المراجعة")}
              </option>
              <option value="started">{t("Attempted", "تمت المحاولة")}</option>
              <option value="retained">
                {t("Retained", "تم الاسترجاع بنجاح")}
              </option>
            </select>
          </label>
        </div>
        {filtered.length ? (
          <EvidenceRows
            key={module + ":" + filter}
            rows={filtered}
            language={language}
          />
        ) : (
          <p>{t("No matching lessons.", "لا توجد دروس مطابقة.")}</p>
        )}
      </section>
    </>
  );
}
function EvidenceRows({
  rows,
  language,
}: {
  rows: Mastery[];
  language: string;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [limit, L] = useState(15);
  return (
    <>
      <div className="learningEvidenceList">
        {rows.slice(0, limit).map((r) => (
          <div key={r.lesson.id} className="evidenceRow">
            <a href={"#lesson/" + lessonRoute(r.lesson.id)}>
              <strong>{lessonTitle(language, r.lesson)}</strong>
              <small>
                {moduleTitle(language, r.lesson.moduleId, r.lesson.moduleTitle)}
              </small>
            </a>
            <div>
              <strong>{r.score}%</strong>
              <small>{labelStatus(language, r.status)}</small>
            </div>
            <a
              className="sub"
              href={"#learning/revision/" + lessonRoute(r.lesson.id)}
            >
              {t("Revise", "راجع")}
            </a>
          </div>
        ))}
      </div>
      {rows.length > limit && (
        <button className="sub" onClick={() => L((x) => x + 15)}>
          {t("Show more", "عرض المزيد")}
        </button>
      )}
    </>
  );
}
function ReviewCard({ row, language }: { row: Mastery; language: string }) {
  return (
    <a
      className="learningReview"
      href={"#learning/revision/" + lessonRoute(row.lesson.id)}
    >
      <div>
        <strong>{lessonTitle(language, row.lesson)}</strong>
        <small>{reasonLabel(language, row.reason)}</small>
      </div>
      <span>{row.score}%</span>
      <ChevronRight size={16} aria-hidden="true" />
    </a>
  );
}

function RevisionPanel({
  progress,
  change,
  language,
  lessonId,
}: {
  progress: Progress;
  change: Change;
  language: string;
  lessonId?: string;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const terminal = useContext(TerminalContext);
  const [scope, S] = useState(lessonId ? (byId(lessonId)?.moduleId ?? "") : "");
  const [focused, Focus] = useState(lessonId ?? "");
  const [current, C] = useState<AdaptiveQuestion>();
  const [selected, Select] = useState("");
  const [answered, A] = useState(false);
  const [used, U] = useState<string[]>([]);
  const [correct, Right] = useState(0);
  const [finished, Finish] = useState(false);
  const submitted = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const max = 5;
  function reset() {
    const q = nextAdaptiveQuestion(progress, {
      terminal,
      moduleId: scope || undefined,
      lessonId: focused || undefined,
    });
    C(q);
    Select("");
    A(false);
    U([]);
    Right(0);
    Finish(!q);
    submitted.current = false;
  }
  const question = current?.question;
  function submit() {
    if (!question || !selected || answered || submitted.current) return;
    submitted.current = true;
    const ok = selected === question.correct;
    change((state) => recordRevision(state, question, ok));
    U((list) => [...list, question.id]);
    Right((n) => n + Number(ok));
    A(true);
  }
  function advance() {
    if (!answered || used.length >= max) {
      Finish(true);
      return;
    }
    const options = {
      moduleId: scope || undefined,
      lessonId: focused || undefined,
      used,
    };
    const q = nextAdaptiveQuestion(progress, { ...options, terminal });
    if (!q) {
      Finish(true);
      return;
    }
    C(q);
    Select("");
    A(false);
    submitted.current = false;
    requestAnimationFrame(() => heading.current?.focus());
  }
  const qView = question && bilingualQuestion(question, language);
  const levels = {
    recall: t("Recall", "استرجاع"),
    apply: t("Apply", "تطبيق"),
    debug: t("Debug", "تصحيح خطأ"),
  };
  return (
    <section className="panel learningPanel stack">
      <div className="learningHead">
        <h2>{t("Adaptive revision", "المراجعة التكيفية")}</h2>
        <small>{t("Up to 5 questions", "حتى ٥ أسئلة")}</small>
      </div>
      <p className="learningMuted">
        {t(
          "Practice is selected from your due topics and missed answers. Success moves the next review later and favors applied or debugging questions when the bank has them. A wrong answer schedules another review today.",
          "تُختار الأسئلة حسب المهارات المستحقة والأخطاء السابقة. النجاح يؤجل المراجعة ويشجع أسئلة التطبيق والتصحيح عند توفرها، والخطأ يعيد جدولة المراجعة لليوم.",
        )}
      </p>
      <div className="learningFilters">
        <label>
          {t("Focus", "التركيز")}
          <select
            value={scope}
            disabled={!!current && !finished}
            onChange={(e) => {
              S(e.target.value);
              Focus("");
            }}
          >
            <option value="">
              {t("Recommended topics", "الموضوعات الموصى بها")}
            </option>
            {modules
              .filter((m) => m.lessons.length)
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {moduleTitle(language, m.id, m.title)}
                </option>
              ))}
          </select>
        </label>
        {focused && (
          <button
            className="sub"
            disabled={!!current && !finished}
            onClick={() => Focus("")}
          >
            {t("Clear lesson focus", "إلغاء التركيز على الدرس")}
          </button>
        )}
      </div>
      {focused && byId(focused) && (
        <small>
          {t("Selected lesson", "الدرس المحدد")}:{" "}
          {lessonTitle(language, byId(focused)!)}
        </small>
      )}
      {!current && !finished ? (
        <button className="primary" onClick={reset}>
          <Brain size={18} />
          {t("Begin session", "ابدأ الجلسة")}
        </button>
      ) : finished ? (
        <div className="learningResult" role="status">
          <CheckCircle2 size={32} />
          <h3>
            {used.length
              ? t("Session complete", "اكتملت الجلسة")
              : t("No additional questions", "لا توجد أسئلة إضافية")}
          </h3>
          <strong>
            {correct}/{used.length} {t("correct", "صحيحة")}
          </strong>
          <p>
            {t(
              "Your review dates and mastery evidence have been saved locally.",
              "حُفظت تواريخ المراجعة وأدلة الإتقان محليًا.",
            )}
          </p>
          <button className="primary" onClick={reset}>
            <RotateCcw size={17} />
            {t("New session", "جلسة جديدة")}
          </button>
        </div>
      ) : (
        question &&
        qView &&
        current && (
          <>
            <div className="revisionProgress">
              <span>
                {t("Question", "سؤال")}{" "}
                {Math.min(max, used.length + Number(!answered))}/{max}
              </span>
              <span>
                {levels[current.difficulty]} ·{" "}
                {reasonLabel(language, current.reason)}
              </span>
              <progress
                aria-label={t("Session progress", "تقدم الجلسة")}
                value={used.length}
                max={max}
              />
            </div>
            {byId(question.refId) && (
              <a
                className="learningTopic"
                href={"#lesson/" + lessonRoute(question.refId) + "/review"}
              >
                {lessonTitle(language, byId(question.refId)!)}
              </a>
            )}
            {current.requested !== current.difficulty && (
              <small>
                {t(
                  "Using the closest question style available for this topic.",
                  "نستخدم أقرب نمط سؤال متاح لهذا الموضوع.",
                )}
              </small>
            )}
            {language === "ar" && !qView.translated && (
              <small>
                {t(
                  "Some technical options remain in English.",
                  "بعض الخيارات التقنية تبقى بالإنجليزية.",
                )}
              </small>
            )}
            <h3
              ref={heading}
              tabIndex={-1}
              lang={qView.promptLang}
              dir={qView.promptLang === "ar" ? "rtl" : "ltr"}
              className="revisionQuestion"
            >
              <InlineCode text={qView.prompt} />
            </h3>
            {"code" in qView && qView.code && (
              <pre dir="ltr">
                <code>{qView.code}</code>
              </pre>
            )}
            <fieldset className="revisionChoices" disabled={answered}>
              <legend className="srOnly">
                {t("Select an answer", "اختر إجابة")}
              </legend>
              {qView.options.map((o, index) => (
                <label
                  className={
                    "revisionChoice" +
                    (selected === o.value ? " selected" : "") +
                    (answered && o.value === question.correct
                      ? " good"
                      : answered && selected === o.value
                        ? " bad"
                        : "")
                  }
                  key={o.value}
                >
                  <input
                    type="radio"
                    name="revision-answer"
                    value={o.value}
                    checked={selected === o.value}
                    onChange={() => Select(o.value)}
                  />
                  <span className="answerIndex" aria-hidden="true">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span
                    dir="auto"
                    lang={language === "ar" && o.text !== o.value ? "ar" : "en"}
                  >
                    <InlineCode text={o.text} />
                  </span>
                </label>
              ))}
            </fieldset>
            {!answered ? (
              <button className="primary" disabled={!selected} onClick={submit}>
                {t("Check answer", "تحقق من الإجابة")}
              </button>
            ) : (
              <div className="stack" role="status">
                <div
                  className={
                    "revisionFeedback " +
                    (selected === question.correct ? "good" : "bad")
                  }
                >
                  <strong>
                    {selected === question.correct
                      ? t("Correct", "إجابة صحيحة")
                      : t("Not quite", "إجابة غير صحيحة")}
                  </strong>
                  {selected !== question.correct && (
                    <p>
                      {t("Correct answer", "الإجابة الصحيحة")}:{" "}
                      <bdi>{qView.correct}</bdi>
                    </p>
                  )}
                  <p dir="auto">
                    <InlineCode text={qView.explanation} />
                  </p>
                  <small>
                    {t("Next review", "المراجعة القادمة")}:{" "}
                    {progress.learning?.revisions[question.refId]?.due ??
                      dateKey()}
                  </small>
                </div>
                <button className="primary" onClick={advance}>
                  {used.length >= max
                    ? t("Finish session", "إنهاء الجلسة")
                    : t("Next question", "السؤال التالي")}
                </button>
              </div>
            )}
          </>
        )
      )}
    </section>
  );
}

function InterviewPanel({
  progress,
  change,
  language,
  lessonId,
}: {
  progress: Progress;
  change: Change;
  language: string;
  lessonId?: string;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const initial =
    byId(lessonId) ??
    masterySummary(progress).due[0]?.lesson ??
    lessons.find((l) => progress.passed.includes(l.id)) ??
    lessons[0];
  const [module, M] = useState(initial.moduleId);
  const [lesson, L] = useState(initial.id);
  const active = byId(lesson)!;
  const saved = progress.learning?.interviews[active.id];
  const terminal = useContext(TerminalContext);
  const prompts = interviewPrompts(active, language, terminal);
  const [prompt, P] = useState(
    Math.min(saved?.prompt ?? 0, prompts.length - 1),
  );
  const [draft, D] = useState(saved?.draft ?? "");
  const [revealed, R] = useState(false);
  const [status, Status] = useState("");
  const [rating, Rating] = useState<1 | 2 | 3 | undefined>(saved?.rating);
  const item = prompts[Math.min(prompt, prompts.length - 1)];
  function select(id: string) {
    const history = progress.learning?.interviews[id];
    L(id);
    P(
      Math.min(
        history?.prompt ?? 0,
        interviewPrompts(byId(id)!, language, terminal).length - 1,
      ),
    );
    D(history?.draft ?? "");
    R(false);
    Rating(history?.rating);
    Status("");
  }
  function save() {
    if (!rating || !draft.trim() || !revealed) return;
    change((state) => ({
      ...state,
      interviews: {
        ...state.interviews,
        [active.id]: { draft: draft.trim(), rating, date: dateKey(), prompt },
      },
    }));
    Status(
      t("Interview self-assessment saved.", "حُفظ التقييم الذاتي للمقابلة."),
    );
  }
  return (
    <section className="panel learningPanel stack">
      <div className="learningHead">
        <h2>{t("Interview preparation", "التدرب على المقابلات")}</h2>
        <small>
          {Object.keys(progress.learning?.interviews ?? {}).length}{" "}
          {t("topics rehearsed", "موضوعات تم التدرب عليها")}
        </small>
      </div>
      <p className="learningMuted">
        {t(
          "Answer aloud or write an answer before revealing the course reference. Assess the explanation and evidence yourself; this is not an automated interview score.",
          "أجب بصوت مسموع أو اكتب إجابة قبل كشف مرجع الدرس. قيّم الشرح والدليل بنفسك؛ ليس هذا تقييم مقابلة آليًا.",
        )}
      </p>
      <div className="learningFilters">
        <label>
          {t("Module", "الوحدة")}
          <select
            value={module}
            onChange={(e) => {
              M(e.target.value);
              select(lessons.find((l) => l.moduleId === e.target.value)!.id);
            }}
          >
            {modules
              .filter((m) => m.lessons.length)
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {moduleTitle(language, m.id, m.title)}
                </option>
              ))}
          </select>
        </label>
        <label>
          {t("Topic", "الموضوع")}
          <select value={lesson} onChange={(e) => select(e.target.value)}>
            {lessons
              .filter((l) => l.moduleId === module)
              .map((l) => (
                <option key={l.id} value={l.id}>
                  {lessonTitle(language, l)}
                </option>
              ))}
          </select>
        </label>
        {prompts.length > 1 && (
          <label>
            {t("Prompt", "السؤال")}
            <select
              value={prompt}
              onChange={(e) => {
                P(Number(e.target.value));
                D("");
                R(false);
                Rating(undefined);
                Status("");
              }}
            >
              {prompts.map((_, i) => (
                <option key={i} value={i}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="interviewPrompt">
        <GraduationCap size={24} aria-hidden="true" />
        <h3 lang={item.language} dir="auto">
          {item.question}
        </h3>
      </div>
      <label className="stack" htmlFor="interview-draft">
        {t("Your response", "إجابتك")}
        <textarea
          id="interview-draft"
          rows={7}
          maxLength={4000}
          dir="auto"
          value={draft}
          onChange={(e) => {
            D(e.target.value);
            Status("");
          }}
          placeholder={t(
            "Explain the idea, give a concrete example, and describe how to verify it…",
            "اشرح الفكرة وقدّم مثالًا ملموسًا وطريقة التحقق…",
          )}
        />
      </label>
      <button
        className="sub"
        aria-expanded={revealed}
        onClick={() => R(!revealed)}
      >
        {revealed
          ? t("Hide reference", "إخفاء المرجع")
          : t("Reveal answer / reference", "اكشف الإجابة أو المرجع")}
      </button>
      {revealed && (
        <section className="interviewReference stack">
          <strong>
            {item.exact
              ? t("Reference answer", "الإجابة المرجعية")
              : t("Lesson reference points", "نقاط مرجعية من الدرس")}
          </strong>
          <ul>
            {item.reference.map((x, i) => (
              <li key={i} dir="auto">
                <InlineCode text={x} />
              </li>
            ))}
          </ul>
          {item.followUp && (
            <div>
              <strong>{t("Follow-up practice", "تطبيق إضافي")}</strong>
              <p dir="auto">{item.followUp}</p>
            </div>
          )}
          <fieldset className="interviewRatings">
            <legend>
              {t("How confident is your explanation?", "ما درجة ثقتك في شرحك؟")}
            </legend>
            {([1, 2, 3] as const).map((value, i) => (
              <label
                key={value}
                className={"ratingCell" + (rating === value ? " selected" : "")}
              >
                <input
                  type="radio"
                  name="interview-rating"
                  checked={rating === value}
                  onChange={() => {
                    Rating(value);
                    Status("");
                  }}
                />
                {
                  [
                    t("Needs review", "يحتاج مراجعة"),
                    t("Mostly clear", "واضح غالبًا"),
                    t("Confident + example", "واثق مع مثال"),
                  ][i]
                }
              </label>
            ))}
          </fieldset>
          <button
            className="primary"
            disabled={!rating || !draft.trim()}
            onClick={save}
          >
            <NotebookPen size={17} />
            {t("Save self-assessment", "احفظ التقييم الذاتي")}
          </button>
        </section>
      )}
      {status && (
        <p role="status" className="success">
          {status}
        </p>
      )}
      <a href={"#lesson/" + lessonRoute(active.id) + "/review"} className="sub">
        {t("Review the full lesson", "راجع الدرس بالكامل")}
      </a>
    </section>
  );
}

function PlanPanel({
  progress,
  change,
  language,
}: {
  progress: Progress;
  change: Change;
  language: string;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [preferences, P] = useState<StudyPreferences>(
    progress.learning?.preferences ?? defaultPreferences,
  );
  const plan = progress.learning?.plan;
  const [status, S] = useState("");
  const total = plan?.items.reduce((n, i) => n + i.minutes, 0) ?? 0;
  const done =
    plan?.items
      .filter((i) => plan.completed.includes(i.id))
      .reduce((n, i) => n + i.minutes, 0) ?? 0;
  function generate() {
    if (
      plan &&
      plan.completed.length &&
      !window.confirm(
        t(
          "Replace the current study plan? Completed session checks from that plan will be replaced; course progress is preserved.",
          "استبدال الخطة الحالية؟ تُستبدل علامات جلسات الخطة، مع الحفاظ على تقدم الدورة.",
        ),
      )
    )
      return;
    const next = makeStudyPlan(progress, preferences);
    change((state) => ({ ...state, preferences, plan: next }));
    S(
      t(
        "New study plan saved on this device.",
        "حُفظت خطة الدراسة الجديدة على هذا الجهاز.",
      ),
    );
  }
  function toggle(id: string) {
    change((state) =>
      !state.plan || !state.plan.items.some((i) => i.id === id)
        ? state
        : {
            ...state,
            plan: {
              ...state.plan,
              completed: state.plan.completed.includes(id)
                ? state.plan.completed.filter((x) => x !== id)
                : [...state.plan.completed, id],
            },
          },
    );
  }
  const nextDates = plan
    ? Array.from({ length: 7 }, (_, i) => addDays(plan.start, i))
    : [];
  const plannedByDate = new Map(
    nextDates.map((d) => [d, plan?.items.filter((i) => i.date === d) ?? []]),
  );
  const exportText = plan ? JSON.stringify(plan, null, 2) : "";
  return (
    <section className="panel learningPanel stack">
      <div className="learningHead">
        <h2>{t("Offline study planner", "خطة دراسة دون اتصال")}</h2>
        <small>{t("7-day schedule", "جدول ٧ أيام")}</small>
      </div>
      <p className="learningMuted">
        {t(
          "Each item is a time-boxed session, not an estimate of when you will finish the lesson. Future topics depend on syllabus prerequisites. Checking an item records your own study session; it does not mark a lesson, quiz or project passed.",
          "كل عنصر جلسة محددة بالوقت، وليس وعدًا بإنهاء الدرس خلالها. الموضوعات اللاحقة تتبع متطلبات المنهج. إكمال الجلسة تسجيل شخصي ولا يعني اجتياز درس أو اختبار أو مشروع.",
        )}
      </p>
      <div className="learningFilters">
        <label>
          {t("Minutes per day", "دقائق يوميًا")}
          <select
            value={preferences.minutes}
            onChange={(e) =>
              P((p) => ({
                ...p,
                minutes: Number(e.target.value) as StudyPreferences["minutes"],
              }))
            }
          >
            {[15, 25, 45, 60, 90].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Days per week", "أيام أسبوعيًا")}
          <select
            value={preferences.days}
            onChange={(e) =>
              P((p) => ({
                ...p,
                days: Number(e.target.value) as StudyPreferences["days"],
              }))
            }
          >
            {[3, 5, 7].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Goal", "الهدف")}
          <select
            value={preferences.goal}
            onChange={(e) =>
              P((p) => ({
                ...p,
                goal: e.target.value as StudyPreferences["goal"],
              }))
            }
          >
            <option value="balanced">{t("Balanced", "متوازن")}</option>
            <option value="revision">
              {t("Strengthen recall", "تقوية الاسترجاع")}
            </option>
            <option value="interview">
              {t("Prepare for interviews", "الاستعداد للمقابلات")}
            </option>
          </select>
        </label>
      </div>
      <div className="flex wrap">
        <button className="primary" onClick={generate}>
          <CalendarDays size={18} />
          {plan
            ? t("Regenerate plan", "إعادة إنشاء الخطة")
            : t("Generate weekly plan", "أنشئ خطة أسبوعية")}
        </button>
        {plan && (
          <a
            className="sub"
            download="native-lab-study-plan.json"
            href={
              "data:application/json;charset=utf-8," +
              encodeURIComponent(exportText)
            }
          >
            {t("Export plan", "تصدير الخطة")}
          </a>
        )}
      </div>
      {status && (
        <p role="status" className="success">
          {status}
        </p>
      )}
      {plan && (
        <>
          <div className="planSummary">
            <div>
              <Clock3 aria-hidden="true" size={20} />
              <strong>
                {done}/{total} {t("minutes", "دقيقة")}
              </strong>
              <small>
                {t("Self-reported completed time", "الوقت المكتمل حسب تقييمك")}
              </small>
            </div>
            <progress
              max={Math.max(total, 1)}
              value={done}
              aria-label={t("Weekly plan progress", "تقدم الخطة الأسبوعية")}
            />
          </div>
          {!plan.items.length && (
            <p>
              {t(
                "No additional sessions are available yet.",
                "لا توجد جلسات إضافية متاحة.",
              )}
            </p>
          )}
          <div className="weeklyPlan">
            {nextDates.map((d) => {
              const items = plannedByDate.get(d) ?? [],
                mins = items.reduce((n, i) => n + i.minutes, 0);
              return (
                <section
                  className={"planDay" + (d === dateKey() ? " today" : "")}
                  key={d}
                >
                  <div className="learningHead">
                    <h3>
                      {new Intl.DateTimeFormat(
                        language === "ar" ? "ar-EG" : "en",
                        { weekday: "long", month: "short", day: "numeric" },
                      ).format(new Date(d + "T12:00:00"))}
                    </h3>
                    <span>
                      {mins} {t("min", "د")}
                    </span>
                  </div>
                  {items.length ? (
                    items.map((item) => (
                      <div
                        className={
                          "planItem" +
                          (plan.completed.includes(item.id) ? " checked" : "")
                        }
                        key={item.id}
                      >
                        <label>
                          <input
                            type="checkbox"
                            checked={plan.completed.includes(item.id)}
                            onChange={() => toggle(item.id)}
                          />
                          <span className="srOnly">
                            {t("Mark session complete", "علّم الجلسة كمكتملة")}:{" "}
                            {kindLabel(language, item.kind)} ·{" "}
                            {lessonTitle(language, byId(item.lessonId)!)}
                          </span>
                        </label>
                        <div>
                          <small>
                            {kindLabel(language, item.kind)} · {item.minutes}{" "}
                            {t("min", "د")}
                          </small>
                          <a href={planHref(item)}>
                            {lessonTitle(language, byId(item.lessonId)!)}{" "}
                            <ChevronRight size={14} />
                          </a>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p>{t("Rest or catch up", "راحة أو تعويض")}</p>
                  )}
                </section>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
