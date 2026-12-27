import { useMemo } from "react";
import { TerminalContext } from "../app/TerminalChoice";
import { profile } from "../engines/terminals";
import { lessonForShell } from "../content/authored/shellExamples";
import { LiveScenarios } from "./LiveScenarios";
import { TracePlayer } from "./TracePlayer";
import { LabChapter } from "./LabChapter";
import { labData } from "../content/labData";
import { lessonCode } from "../content/catalog";
import { lessonRoute } from "../content/v7/catalog";
import { Drill } from "./Experiments";
import { Scene } from "../components/Scenes";
import { Timeline } from "../components/Timeline";
import {
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
  ReactNode,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  Maximize,
  Minimize,
  Check,
  ExternalLink,
  List,
  BookOpen,
  Wrench,
  Sparkles,
  Play,
  CheckCircle2,
} from "lucide-react";
import {
  lessons,
  Lesson,
  projects,
  byId,
  prerequisites,
} from "../content/catalog";
import { traces, isCorrect } from "../content/activities";
import { Translation, Language } from "../locales/Translation";
import { lessonTitle, tr } from "../locales/ui";
import { InlineCode } from "../components/InlineCode";
import { Demo, Code } from "../simulations/Labs";
import { Editor } from "../components/Editor";
import { LessonDetail } from "./LessonDetail";
import { GuidedPractice } from "./GuidedPractice";
import { LessonAnimation } from "./LessonAnimation";
import {
  legacyAnswersFor,
  legacyMotionFor,
  legacyStarterFor,
} from "../content/v7/content";
import {
  DebugToggle,
  ExplainBack,
  LessonFlashcards,
  LessonGlossary,
  PredictFirst,
} from "./LessonTools";
import { CodePractice } from "./PracticeTask";
import { authoredLessonFor } from "../content/authored/registry";
import { AuthoredOverview } from "./authored/AuthoredOverview";
import { AuthoredConcept } from "./authored/AuthoredConcept";
import { AuthoredWalkthrough } from "./authored/AuthoredWalkthrough";
import { AuthoredPitfalls } from "./authored/AuthoredPitfalls";
import { AuthoredPractice } from "./authored/AuthoredPractice";
import { CaseLab } from "./CaseLab";
import { AuthoredReview } from "./authored/AuthoredReview";
import { DemoHost } from "./authored/demos/DemoHost";

function tierLabel(lesson: Lesson) {
  if (lesson.tier === "advanced") return "Advanced";
  if (lesson.tier === "professional") return "Professional";
  return "Core";
}

export function Trace({ id }: { id: number }) {
  return <Timeline frames={traces[id]} title="Step through an example" />;
}

export function Exercise({
  lesson,
  pass,
  passed,
  attempt,
}: {
  lesson: Lesson;
  pass: () => void;
  passed: boolean;
  attempt?: (ok: boolean) => void;
}) {
  const [choice, C] = useState(""),
    [result, R] = useState("");
  const opts = legacyAnswersFor(lesson);
  const legacyId = lesson.legacyId;
  const offset =
    legacyId !== undefined && opts?.length ? legacyId % opts.length : 0;
  if (!opts?.length || legacyId === undefined) return null;
  function check(answer: string) {
    C(answer);
    const ok = isCorrect(legacyId!, answer);
    attempt?.(ok);
    if (ok) {
      pass();
      R("Correct!");
    } else {
      const mistake = lesson.commonMistakes[0];
      R(
        "Try again. " +
          (mistake
            ? `Common mistake: ${mistake}`
            : "Use the hint or experiment with the example."),
      );
    }
  }
  return (
    <section className="panel stack padded">
      <div className="flex">
        <h3 className="grow">Check your understanding</h3>
        {passed && <small className="success">Passed</small>}
      </div>
      <Translation k={"lesson." + legacyId + ".task"}>
        {lesson.task}
      </Translation>
      <small>Click an answer to check it instantly.</small>
      {[...opts.slice(offset), ...opts.slice(0, offset)].map((o) => {
        const chosen = choice === o;
        const right = isCorrect(legacyId, o);
        return (
          <button
            aria-pressed={chosen}
            className={
              (chosen ? "selected answer" : "sub answer") +
              (chosen ? (right ? " answerCorrect" : " answerWrong") : "")
            }
            key={o}
            onClick={() => check(o)}
          >
            <InlineCode text={o} />
          </button>
        );
      })}
      <div role="status">
        <InlineCode text={result} />
        {result === "Correct!" && (
          <Translation k={"lesson." + legacyId + ".answer"}>
            {lesson.answer}
          </Translation>
        )}
      </div>
      {(["hint", "answer"] as const).map((k) => (
        <details key={k}>
          <summary>{k === "hint" ? "Hint" : "Show solution"}</summary>
          <Translation k={"lesson." + legacyId + "." + k}>
            {lesson[k]}
          </Translation>
        </details>
      ))}
    </section>
  );
}

const contentTabs = [
  { id: "overview", label: "Overview", Icon: BookOpen },
  { id: "concept", label: "Concept", Icon: Sparkles },
  { id: "walkthrough", label: "Walkthrough", Icon: List },
  { id: "pitfalls", label: "Pitfalls", Icon: Wrench },
  { id: "practice", label: "Practice", Icon: Play },
  { id: "review", label: "Review", Icon: CheckCircle2 },
] as const;

type ContentTab = (typeof contentTabs)[number]["id"];

export function Workspace({
  lesson: l,
  note,
  write,
  complete,
  mark,
  pass,
  passed,
  attempt,
  bookmark,
  origin,
  practiceSolved,
  solvePractice,
}: {
  lesson: Lesson;
  note: string;
  write: (s: string) => void;
  complete: boolean;
  mark: () => void;
  pass: () => void;
  passed: boolean;
  attempt?: (ok: boolean) => void;
  bookmark: ReactNode;
  origin: string;
  practiceSolved: boolean;
  solvePractice: () => void;
}) {
  const [tab, T] = useState("Learn"),
    [tool, U] = useState("Preview"),
    [full, F] = useState(false),
    [menu, M] = useState(false),
    [ratio, S] = useState(50),
    [contentTab, setContentTab] = useState<ContentTab>("overview"),
    [labProgress, setLabProgress] = useState<{
      done: number;
      total: number;
    } | null>(null);
  const ref = useRef<HTMLDivElement>(null),
    idx = lessons.indexOf(l);
  const [p, n] = origin.slice(1).split("/").map(Number);
  const terminal=useContext(TerminalContext);
  const authored=useMemo(()=>lessonForShell(authoredLessonFor(l.id),terminal),[l.id,terminal]);
  const lab = labData[l.id];
  const language = useContext(Language);
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [initialArabic] = useState(() => {
    try {
      return localStorage.getItem("native1:labLanguage") === "ar";
    } catch {
      return false;
    }
  });
  const [arabic, lang] = useState<boolean | null>(null);
  const ar = !!lab && (arabic ?? (language === "ar" || initialArabic));
  const uiAr = ar || language === "ar";
  function switchLanguage(on: boolean) {
    lang(on);
    try {
      localStorage.setItem("native1:labLanguage", on ? "ar" : "en");
    } catch {}
  }
  const legacyId = l.legacyId;
  const starter = legacyStarterFor(l);
  const motion = legacyMotionFor(l);
  useEffect(() => {
    setTab("Learn");
    U("Preview");
    setContentTab(
      location.hash.endsWith("/practice")
        ? "practice"
        : location.hash.endsWith("/review")
          ? "review"
          : "overview",
    );
    M(false);
  }, [l.id]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("authored-lab:" + l.id);
      const parsed = raw ? JSON.parse(raw) : null;
      if (
        parsed &&
        Number.isInteger(parsed.done) &&
        Number.isInteger(parsed.total) &&
        parsed.total > 0
      ) {
        setLabProgress({ done: parsed.done, total: parsed.total });
      } else {
        setLabProgress(null);
      }
    } catch {
      setLabProgress(null);
    }
  }, [l.id]);
  const reportLabProgress = useCallback(
    (progress: { done: number; total: number }) => {
      try {
        const best = JSON.parse(
          localStorage.getItem("authored-lab:" + l.id) ?? "null",
        );
        if (
          best?.total === progress.total &&
          Number.isInteger(best.done) &&
          best.done <= best.total &&
          best.done >= progress.done
        ) {
          setLabProgress(best);
          return;
        }
      } catch {}
      setLabProgress(progress);
      try {
        localStorage.setItem("authored-lab:" + l.id, JSON.stringify(progress));
      } catch {}
    },
    [l.id],
  );
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        F(false);
        M(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  function moveContentTab(e: ReactKeyboardEvent<HTMLDivElement>) {
    const current = contentTabs.findIndex((item) => item.id === contentTab);
    let next: number;
    if (e.key === "ArrowRight")
      next =
        (current + (language === "ar" ? -1 : 1) + contentTabs.length) %
        contentTabs.length;
    else if (e.key === "ArrowLeft")
      next =
        (current + (language === "ar" ? 1 : -1) + contentTabs.length) %
        contentTabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = contentTabs.length - 1;
    else return;
    e.preventDefault();
    const nextTab = contentTabs[next].id;
    setContentTab(nextTab);
    const focusTab = () =>
      document.getElementById("lesson-content-tab-" + nextTab)?.focus();
    if (typeof requestAnimationFrame === "function")
      requestAnimationFrame(focusTab);
    else focusTab();
  }
  const tabs = ["Learn", "Code", "Preview", "Steps"];
  const link = (id: string | number) => "#lesson/" + lessonRoute(id) + origin;
  const buttons = (
    items: string[],
    selected: string,
    click: (s: string) => void,
  ) => (
    <div className="segments">
      {items.map((t) => (
        <button aria-pressed={selected === t} key={t} onClick={() => click(t)}>
          {uiAr
            ? ((
                {
                  Learn: "تعلّم",
                  Interactive: "تفاعلي",
                  Challenge: "تحدٍّ",
                  Code: "الكود",
                  Preview: "معاينة",
                  Steps: "الخطوات",
                } as Record<string, string>
              )[t] ?? t)
            : t}
        </button>
      ))}
    </div>
  );
  const setTab = (t: string) => {
    T(t);
    if (t !== "Learn") U(t);
  };
  return (
    <div className={"studio stack " + (full ? "expanded" : "")}>
      {projects[p]?.steps[n] && (
        <a className="link" href={"#projects" + origin}>
          Back to {projects[p].name} · {projects[p].steps[n].name}
        </a>
      )}
      <div className="flex">
        <button
          className="icon"
          title={t("Lesson navigator", "التنقل بين الدروس")}
          aria-expanded={menu}
          onClick={() => M(!menu)}
        >
          <List />
        </button>
        <div className="grow">
          <small>
            {lessonCode(l)} · {l.group} · {l.time} min
          </small>
          <h1 dir="auto">
            <InlineCode text={lessonTitle(uiAr ? "ar" : "en", l)} />
          </h1>
          <div className="lessonMetaRow">
            <span>
              {l.required ? t("Required", "إلزامي") : t("Optional", "اختياري")}
            </span>
            <span>{tierLabel(l)}</span>
            {authored?.moduleId==="m01" && <span dir="ltr">{profile(terminal).name}</span>}
            <span>
              {authored
                ? "Authored lesson"
                : l.guided
                  ? ar
                    ? "مختبر تطبيقي"
                    : "Case study · Evidence practice"
                  : "Coding lab"}
            </span>
          </div>
          {lab && (
            <div
              className="labLang"
              aria-label={t("Lesson language", "لغة الدرس")}
            >
              <button
                className="sub"
                aria-pressed={!ar}
                onClick={() => switchLanguage(false)}
              >
                English
              </button>
              <button
                lang="ar"
                className="sub"
                aria-pressed={ar}
                onClick={() => switchLanguage(true)}
              >
                العربية
              </button>
            </div>
          )}
        </div>
        {bookmark}
        <button
          className="icon"
          title={
            full
              ? t("Exit fullscreen", "إنهاء ملء الشاشة")
              : t("Fullscreen", "ملء الشاشة")
          }
          onClick={() => F(!full)}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </div>
      {menu && (
        <div className="shelf panel">
          <div className="bar">
            <strong>{t("Lessons", "الدروس")}</strong>
            <button onClick={() => M(false)}>{t("Close", "إغلاق")}</button>
          </div>
          {lessons.map((o) => (
            <a
              className={o === l ? "selected" : "sub"}
              key={o.id}
              href={link(o.id)}
              onClick={() => M(false)}
            >
              {lessonCode(o)} · {lessonTitle(language, o)}
            </a>
          ))}
        </div>
      )}
      <div className="mobileTabs">
        {buttons(
          authored
            ? ["Learn", "Interactive"]
            : l.guided
              ? ["Learn", "Challenge"]
              : tabs,
          tab,
          setTab,
        )}
      </div>
      <div
        className="split"
        ref={ref}
        style={{
          gridTemplateColumns: `minmax(0,${ratio}fr) 22px minmax(0,${100 - ratio}fr)`,
        }}
      >
        <div
          className={
            "stack lessonLearn " + (tab !== "Learn" ? "mobileHide" : "")
          }
        >
          <div
            className="lessonContentTabs"
            role="tablist"
            aria-label={t("Lesson content", "محتوى الدرس")}
            onKeyDown={moveContentTab}
          >
            {contentTabs.map(({ id: key, label, Icon }) => {
              const selected = contentTab === key;
              return (
                <button
                  key={key}
                  id={"lesson-content-tab-" + key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={"lesson-content-panel-" + key}
                  tabIndex={selected ? 0 : -1}
                  className={"lessonContentTab" + (selected ? " selected" : "")}
                  onClick={() => setContentTab(key)}
                >
                  <Icon aria-hidden="true" />
                  <span>
                    {uiAr
                      ? {
                          overview: "نظرة عامة",
                          concept: "المفهوم",
                          walkthrough: "الخطوات",
                          pitfalls: "الأخطاء",
                          practice: "التطبيق",
                          review: "المراجعة",
                        }[key]
                      : label}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="lesson-content-panel-overview"
            role="tabpanel"
            aria-labelledby="lesson-content-tab-overview"
            hidden={contentTab !== "overview"}
            className="lessonTabPanel stack"
          >
            {lab ? (
              <LabChapter section="overview" lesson={l} ar={ar} />
            ) : authored ? (
              <AuthoredOverview lesson={l} authored={authored} />
            ) : (
              <>
                <div className="lessonArt">
                  <Scene p={l.g} lesson={l} />
                </div>
                <LessonDetail lesson={l} section="goal" />
                <LessonDetail lesson={l} section="recap" />
              </>
            )}
          </div>

          <div
            id="lesson-content-panel-concept"
            role="tabpanel"
            aria-labelledby="lesson-content-tab-concept"
            hidden={contentTab !== "concept"}
            className="lessonTabPanel stack"
          >
            {lab ? (
              <LabChapter section="concept" lesson={l} ar={ar} />
            ) : authored ? (
              <AuthoredConcept authored={authored} />
            ) : (
              <>
                <PredictFirst lesson={l} />
                <LessonDetail lesson={l} section="concept" />
              </>
            )}
          </div>

          <div
            id="lesson-content-panel-walkthrough"
            role="tabpanel"
            aria-labelledby="lesson-content-tab-walkthrough"
            hidden={contentTab !== "walkthrough"}
            className="lessonTabPanel stack"
          >
            {lab ? (
              <LabChapter section="walkthrough" lesson={l} ar={ar} />
            ) : authored ? (
              <AuthoredWalkthrough authored={authored} />
            ) : (
              <LessonDetail lesson={l} section="steps" />
            )}
          </div>

          <div
            id="lesson-content-panel-pitfalls"
            role="tabpanel"
            aria-labelledby="lesson-content-tab-pitfalls"
            hidden={contentTab !== "pitfalls"}
            className="lessonTabPanel stack"
          >
            {lab ? (
              <LabChapter section="pitfalls" lesson={l} ar={ar} />
            ) : authored ? (
              <AuthoredPitfalls authored={authored} />
            ) : (
              <>
                <LessonDetail lesson={l} section="mistakes" />
                <DebugToggle lesson={l} />
              </>
            )}
          </div>

          <div
            id="lesson-content-panel-practice"
            role="tabpanel"
            aria-labelledby="lesson-content-tab-practice"
            hidden={contentTab !== "practice"}
            className="lessonTabPanel stack"
          >
            {authored ? (
              <AuthoredPractice
                key={"authored-practice-" + l.id}
                lesson={l}
                authored={authored}
                solved={practiceSolved}
                onSolved={solvePractice}
                labProgress={labProgress}
              />
            ) : (
              <>
                {lab && (
                  <>
                    <LabChapter section="practice" lesson={l} ar={ar} />
                    <CodePractice lesson={l} ar={ar} />
                  </>
                )}
                {l.guided ? (
                  <GuidedPractice
                    ar={ar}
                    lesson={l}
                    solved={practiceSolved}
                    onSolved={solvePractice}
                  />
                ) : (
                  <Exercise
                    key={"exercise-" + l.id}
                    lesson={l}
                    pass={pass}
                    passed={passed}
                    attempt={attempt}
                  />
                )}
                {!lab && (
                  <CodePractice
                    key={"practice-" + l.id}
                    lesson={l}
                    solved={practiceSolved}
                    onSolved={solvePractice}
                  />
                )}
                {lab ? (
                  <details className="panel padded">
                    <summary>
                      {ar ? "تمرين الشرح بالإنجليزية" : "Explain it back"}
                    </summary>
                    <ExplainBack lesson={l} />
                  </details>
                ) : (
                  <ExplainBack key={"explain-" + l.id} lesson={l} />
                )}
              </>
            )}
          </div>

          <div
            id="lesson-content-panel-review"
            role="tabpanel"
            aria-labelledby="lesson-content-tab-review"
            hidden={contentTab !== "review"}
            className="lessonTabPanel stack"
          >
            {lab ? (
              <>
                <LabChapter section="review" lesson={l} ar={ar} />
                <LessonGlossary lesson={l} />
              </>
            ) : authored ? (
              <AuthoredReview
                passed={passed}
                pass={pass}
                attempt={attempt}
                key={"authored-review-" + l.id}
                lesson={l}
                authored={authored}
              />
            ) : (
              <>
                <LessonGlossary key={"glossary-" + l.id} lesson={l} />
                <LessonFlashcards key={"flashcards-" + l.id} lesson={l} />
              </>
            )}
            <label>
              {ar ? "ملاحظاتي" : "My notes"}
              <textarea
                placeholder={ar ? "دوّن ملاحظاتك" : "Write a note..."}
                dir="auto"
                value={note}
                onChange={(e) => write(e.target.value)}
              />
            </label>
          </div>

          <div className="lessonLearnFooter stack">
            <div className="flex wrap">
              {prerequisites[l.id]?.length > 0 && <small>Builds on</small>}
              {(prerequisites[l.id] ?? []).map((id) => (
                <a className="link" href={link(id)} key={id}>
                  {byId(id)?.name ?? id}
                </a>
              ))}
            </div>
            <div className="flex wrap">
              {l.url && (
                <a
                  className="link"
                  target="_blank"
                  rel="noreferrer"
                  href={l.url}
                >
                  Documentation <ExternalLink />
                </a>
              )}
              <a className="link" href={"#roadmap/" + lessonRoute(l.id)}>
                Roadmap node
              </a>
              <a className="link" href={"#path/" + l.moduleId}>
                Module: {l.moduleTitle}
              </a>
              {legacyId !== undefined &&
                projects.map((pr, i) => {
                  const j = pr.steps.findIndex((s) =>
                    s.lessons.includes(legacyId),
                  );
                  return j < 0 ? null : (
                    <a className="link" key={i} href={`#projects/${i}/${j}`}>
                      {pr.name}
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize workspace"
          aria-valuemin={30}
          aria-valuemax={65}
          aria-valuenow={ratio}
          className="handle"
          tabIndex={0}
          onKeyDown={(e) =>
            S(
              Math.max(
                30,
                Math.min(
                  65,
                  ratio +
                    (language === "ar" ? -1 : 1) *
                      (e.key === "ArrowRight"
                        ? 2
                        : e.key === "ArrowLeft"
                          ? -2
                          : 0),
                ),
              ),
            )
          }
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              const box = ref.current!.getBoundingClientRect();
              S(
                Math.min(
                  65,
                  Math.max(
                    30,
                    Math.round(
                      ((language === "ar"
                        ? box.right - e.clientX
                        : e.clientX - box.left) *
                        100) /
                        box.width,
                    ),
                  ),
                ),
              );
            }
          }}
        />
        <div className={"stack bench " + (tab === "Learn" ? "mobileHide" : "")}>
          {authored ? (
            <>
              <DemoHost kind={authored.demo} onProgress={reportLabProgress} />
              <TracePlayer id={l.id} />
            </>
          ) : l.guided ? (
            <>
              <LiveScenarios id={l.id} ar={ar} />
              <TracePlayer id={l.id} ar={ar} />
              <section className="panel padded stack guidedBench">
                <CaseLab
                  ar={ar}
                  key={l.id}
                  id={l.id}
                  passed={passed}
                  pass={pass}
                  attempt={attempt}
                />
                <div className="flex wrap">
                  <button
                    type="button"
                    className="primary"
                    onClick={() => {
                      setTab("Learn");
                      setContentTab("practice");
                    }}
                  >
                    <Play size={15} />{" "}
                    {ar ? "انتقل إلى التطبيق" : "Open practice"}
                  </button>
                  <a className="sub" href={"#path/" + l.moduleId}>
                    {ar ? "نظرة على الوحدة" : "Module overview"}
                  </a>
                </div>
              </section>
            </>
          ) : (
            <>
              <div className="desktopTabs">
                {buttons(tabs.slice(1), tool, setTab)}
              </div>
              <div hidden={tool !== "Preview"}>
                {legacyId !== undefined && legacyId >= 25 ? (
                  <Drill id={legacyId} attempt={attempt} />
                ) : legacyId !== undefined && legacyId <= 20 ? (
                  <Demo id={legacyId} />
                ) : (
                  <>
                    <Trace id={legacyId ?? 0} />
                    <Code code={starter ?? ""} />
                  </>
                )}
                <small>Web simulation · Use Code to edit the starter.</small>
              </div>
              {tool === "Code" && (
                <Editor
                  name={"lesson" + (legacyId ?? l.id)}
                  initial={starter ?? ""}
                />
              )}
              {tool === "Steps" && <Trace id={legacyId ?? 0} />}
            </>
          )}
        </div>
      </div>
      {motion && legacyId !== undefined && (
        <section
          className={
            "panel lessonMotionWrap lessonMotionFull " +
            (tab !== "Learn" ? "mobileHide" : "")
          }
          aria-label="Animated visual explanation"
        >
          <LessonAnimation id={legacyId} spec={motion} />
        </section>
      )}
      <div className="flex wrap">
        <a className="sub" href={"#learning/revision/" + lessonRoute(l.id)}>
          {t("Revise this lesson", "راجع هذا الدرس")}
        </a>
        {idx > 0 && (
          <a className="sub" href={link(lessons[idx - 1].id)}>
            {uiAr ? "السابق" : "Previous"}
          </a>
        )}
        <button className="primary" onClick={mark}>
          <Check />
          {uiAr
            ? complete
              ? "تراجع عن الإكمال"
              : "إكمال الدرس"
            : complete
              ? "Completed · Undo"
              : "Mark complete"}
        </button>
        <a
          className="sub"
          href={
            idx + 1 < lessons.length ? link(lessons[idx + 1].id) : "#projects"
          }
        >
          {uiAr
            ? idx + 1 < lessons.length
              ? "الدرس التالي"
              : "المشاريع"
            : idx + 1 < lessons.length
              ? "Next lesson"
              : "Projects"}
        </a>
      </div>
    </div>
  );
}
