import { Language } from "../locales/Translation";
import { lessonTitle, moduleTitle, tr } from "../locales/ui";
import { labData } from "../content/labData";
import { lessonRoute } from "../content/v7/catalog";
import { lessonCode } from "../content/catalog";
import { useRef, useEffect, useMemo, useState, useContext } from "react";
import { Check } from "lucide-react";
import { lessons, modules, phases } from "../content/catalog";
import {
  lessonComplete,
  lessonPracticeComplete,
  quizPassed,
} from "../content/v7/requirements";
import { Scene } from "../components/Scenes";
import { PixelGlyph } from "../components/PixelUIIcons";
import { icons } from "../app/shell";
import { InlineCode } from "../components/InlineCode";
import { authoredLessonFor } from "../content/authored/registry";

function Cover({ lesson }: { lesson: (typeof lessons)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, display] = useState(typeof IntersectionObserver === "undefined");
  useEffect(() => {
    if (show || !ref.current) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          display(true);
          watcher.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [show]);
  return (
    <div ref={ref} className="libraryArt">
      {show && <Scene lesson={lesson} p={lesson.g} />}
    </div>
  );
}
type LibraryView = "cards" | "list";
type LibraryStatus =
  "all" | "not-started" | "in-progress" | "completed" | "bookmarked";

export function Library({
  done,
  saved,
  passed,
  practice,
  onToggleSave,
  initialView = "cards",
}: {
  done: string[];
  saved: string[];
  passed: string[];
  practice: string[];
  onToggleSave: (id: string) => void;
  initialView?: LibraryView;
}) {
  const language = useContext(Language);
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [view, setView] = useState<LibraryView>(initialView);
  const [phaseId, setPhaseId] = useState("all");
  const [moduleId, setModuleId] = useState("all");
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState<LibraryStatus>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("path");
  const state = { done, passed, practice };

  const moduleOptions = useMemo(
    () => modules.filter((mod) => phaseId === "all" || mod.phaseId === phaseId),
    [phaseId],
  );

  const items = useMemo(() => {
    const filtered = lessons.filter((lesson) => {
      if (
        query.trim() &&
        ![
          lesson.name,
          lessonRoute(lesson.id),
          labData[lesson.id]?.ar ?? "",
          lessonTitle("ar", lesson),
          lesson.moduleTitle,
          ...lesson.subtopics,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase())
      )
        return false;
      if (phaseId !== "all" && lesson.phaseId !== phaseId) return false;
      if (moduleId !== "all" && lesson.moduleId !== moduleId) return false;
      if (kind === "guided" && !lesson.guided) return false;
      if (kind === "interactive" && lesson.guided) return false;
      if (kind === "required" && !lesson.required) return false;
      const complete = lessonComplete(state, lesson);
      const started =
        complete ||
        quizPassed(state, lesson) ||
        lessonPracticeComplete(state, lesson) ||
        done.includes(lesson.id);
      if (status === "not-started") return !started;
      if (status === "in-progress") return started && !complete;
      if (status === "completed") return complete;
      if (status === "bookmarked") return saved.includes(lesson.id);
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sort === "name")
        return lessonTitle(language, a).localeCompare(
          lessonTitle(language, b),
          language,
        );
      if (sort === "time") return a.time - b.time;
      return a.index - b.index;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    query,
    done,
    moduleId,
    passed,
    phaseId,
    practice,
    saved,
    sort,
    status,
    kind,
    language,
  ]);

  function clearFilters() {
    setQuery("");
    setPhaseId("all");
    setModuleId("all");
    setKind("all");
    setStatus("all");
  }

  return (
    <div className="stack libraryPage">
      <section className="panel padded stack libraryToolbar">
        <div className="flex wrap libraryToolbarTop">
          <div className="grow">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t("Search library", "ابحث في المكتبة")}
              placeholder={t(
                "Find a lesson or topic…",
                "ابحث عن درس أو موضوع…",
              )}
            />
          </div>
          <div
            className="segments libraryViewToggle"
            aria-label={t("Library view", "عرض المكتبة")}
          >
            {(["cards", "list"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={view === mode}
                onClick={() => setView(mode)}
              >
                {mode === "cards" ? t("Cards", "بطاقات") : t("List", "قائمة")}
              </button>
            ))}
          </div>
        </div>
        <div
          className="flex wrap libraryFilters"
          role="group"
          aria-label={t("Filter by phase", "تصفية حسب المرحلة")}
        >
          {[{ id: "all", title: "All" }, ...phases].map((phase) => (
            <button
              key={phase.id}
              type="button"
              className={phaseId === phase.id ? "selected" : "sub"}
              aria-pressed={phaseId === phase.id}
              onClick={() => {
                setPhaseId(phase.id);
                setModuleId("all");
              }}
            >
              {language === "ar"
                ? ((
                    {
                      all: "الكل",
                      learn: "تعلم",
                      build: "ابنِ",
                      ship: "انشر",
                    } as Record<string, string>
                  )[phase.id] ?? phase.title)
                : phase.title}
            </button>
          ))}
        </div>
        <div className="flex wrap libraryFilterRow">
          <label>
            {t("Module", "الوحدة")}
            <select
              aria-label={t("Filter by module", "تصفية حسب الوحدة")}
              value={moduleId}
              onChange={(e) => setModuleId(e.target.value)}
            >
              <option value="all">{t("All modules", "كل الوحدات")}</option>
              {moduleOptions.map((mod) => (
                <option key={mod.id} value={mod.id}>
                  {mod.order}. {moduleTitle(language, mod.id, mod.title)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Lesson type", "نوع الدرس")}
            <select
              aria-label={t("Filter by lesson type", "تصفية حسب نوع الدرس")}
              value={kind}
              onChange={(e) => setKind(e.target.value)}
            >
              <option value="all">
                {t("All lesson types", "كل أنواع الدروس")}
              </option>
              <option value="interactive">
                {t("Interactive lessons", "دروس تفاعلية")}
              </option>
              <option value="guided">
                {t("Guided labs", "مختبرات موجهة")}
              </option>
              <option value="required">
                {t("Required only", "الإلزامية فقط")}
              </option>
            </select>
          </label>
          <label>
            {t("Status", "الحالة")}
            <select
              aria-label="Lesson status"
              value={status}
              onChange={(e) => setStatus(e.target.value as LibraryStatus)}
            >
              <option value="all">{t("All lessons", "كل الدروس")}</option>
              <option value="not-started">{t("Not started", "لم يبدأ")}</option>
              <option value="in-progress">
                {t("In progress", "قيد التقدم")}
              </option>
              <option value="completed">{t("Completed", "مكتمل")}</option>
              <option value="bookmarked">{t("Bookmarked", "المحفوظة")}</option>
            </select>
          </label>
          <label>
            {t("Sort by", "الترتيب حسب")}
            <select
              aria-label={t("Sort lessons", "ترتيب الدروس")}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="path">{t("Path order", "ترتيب المسار")}</option>
              <option value="name">{t("Name A–Z", "حسب الاسم")}</option>
              <option value="time">{t("Shortest first", "الأقصر أولًا")}</option>
            </select>
          </label>
          <small className="libraryCount" role="status">
            {t("Showing", "عرض")} {items.length} {t("of", "من")}{" "}
            {lessons.length} {t("lessons", "درسًا")}
          </small>
        </div>
      </section>

      {items.length === 0 ? (
        <div className="panel padded stack libraryEmpty">
          <strong>
            {t("No lessons match these filters.", "لا توجد دروس مطابقة.")}
          </strong>
          <small>
            {t(
              "Try another module, lesson type, status or sort option.",
              "جرّب وحدة أو نوع درس أو حالة أو ترتيبًا مختلفًا.",
            )}
          </small>
          <button type="button" className="sub" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : view === "cards" ? (
        <div className="cards libraryGrid">
          {items.map((lesson) => {
            const complete = lessonComplete(state, lesson);
            const bookmarked = saved.includes(lesson.id);
            const quizDone = quizPassed(state, lesson);
            const practiced = lessonPracticeComplete(state, lesson);
            const started = complete || quizDone || practiced;
            return (
              <article
                className={"panel libraryCard" + (complete ? " complete" : "")}
                key={lesson.id}
              >
                <div className="libraryCardTop">
                  <small>
                    {moduleTitle(language, lesson.moduleId, lesson.moduleTitle)}
                    {lesson.required ? "" : " · optional advanced"}
                  </small>
                  <span
                    className={"libraryStatus" + (complete ? " complete" : "")}
                  >
                    {complete ? (
                      <>
                        <Check size={13} aria-hidden="true" /> Completed
                      </>
                    ) : started ? (
                      "In progress"
                    ) : (
                      "Not started"
                    )}
                  </span>
                  <button
                    type="button"
                    className={
                      "icon libraryBookmark" + (bookmarked ? " purple" : "")
                    }
                    aria-label={
                      bookmarked ? "Remove bookmark" : "Bookmark lesson"
                    }
                    aria-pressed={bookmarked}
                    onClick={() => onToggleSave(lesson.id)}
                  >
                    <PixelGlyph
                      name={bookmarked ? "bookmarkFilled" : "bookmark"}
                      size={18}
                    />
                  </button>
                </div>
                <a
                  href={"#lesson/" + lessonRoute(lesson.id)}
                  className="libraryCardMain"
                >
                  <Cover lesson={lesson} />
                  <div className="libraryCardBody">
                    <strong>
                      <span
                        className="lessonCode"
                        data-code={lessonCode(lesson)}
                      />
                      <InlineCode text={lessonTitle(language, lesson)} />
                    </strong>
                    <div className="libraryCardMeta">
                      <span>
                        <PixelGlyph name="clock" size={14} />
                        {lesson.time} min
                      </span>
                      <span>
                        {authoredLessonFor(lesson.id)
                          ? "Authored lesson"
                          : lesson.guided
                            ? "Case study"
                            : "Interactive"}
                      </span>
                      {quizDone && (
                        <span className="success">
                          <Check size={13} aria-hidden="true" /> Quiz passed
                        </span>
                      )}
                      {practiced && (
                        <span className="success">
                          <Check size={13} aria-hidden="true" /> Practice
                          complete
                        </span>
                      )}
                    </div>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="panel rows libraryList">
          {items.map((lesson) => {
            const complete = lessonComplete(state, lesson);
            const bookmarked = saved.includes(lesson.id);
            return (
              <div className="lessonRow" key={lesson.id}>
                <a href={"#lesson/" + lessonRoute(lesson.id)}>
                  <div className={"glyph g" + (lesson.g % 6)}>
                    {complete ? (
                      <PixelGlyph name="check" size={21} />
                    ) : (
                      <PixelGlyph
                        name={icons[lesson.g % icons.length] ?? "js"}
                        size={21}
                      />
                    )}
                  </div>
                  <div className="grow">
                    <strong>
                      <span
                        className="lessonCode"
                        data-code={lessonCode(lesson)}
                      />
                      <InlineCode text={lessonTitle(language, lesson)} />
                    </strong>
                    <small>
                      {moduleTitle(
                        language,
                        lesson.moduleId,
                        lesson.moduleTitle,
                      )}
                      {authoredLessonFor(lesson.id)
                        ? " · Authored lesson"
                        : lesson.guided
                          ? " · Case study"
                          : " · Interactive"}
                      {passed.includes(lesson.id) ? " · Quiz passed" : ""}
                      {practice.includes(lesson.id)
                        ? " · Practice complete"
                        : ""}
                    </small>
                  </div>
                  <span className="duration">
                    <PixelGlyph name="clock" size={15} />
                    {lesson.time} min
                  </span>
                </a>
                <button
                  type="button"
                  className={
                    "icon libraryBookmark" + (bookmarked ? " purple" : "")
                  }
                  aria-label={
                    bookmarked ? "Remove bookmark" : "Bookmark lesson"
                  }
                  aria-pressed={bookmarked}
                  onClick={() => onToggleSave(lesson.id)}
                >
                  <PixelGlyph
                    name={bookmarked ? "bookmarkFilled" : "bookmark"}
                    size={18}
                  />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
