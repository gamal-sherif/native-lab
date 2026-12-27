import { TerminalChoice, TerminalContext } from "./TerminalChoice";
import { isTerminal, type TerminalId } from "../engines/terminals";
import {
  ProjectStudio,
  DeveloperLab,
  Workspace,
  Anatomy,
  Playground,
  LearningHub,
  Challenges,
  Toolkit,
  Roadmap,
  Library,
  Profile,
  Project,
  ModuleProjectPage,
  PortfolioPage,
  ProjectsHome,
  SearchDialog,
  Api,
  StudyPath,
  ExamPage,
  CertificatePage,
} from "./deferredRoutes";
import { RouteBoundary, RouteLoading } from "./RouteBoundary";
import {
  touchLesson,
  emptyLearning,
  type LearningState,
} from "../engines/learningState";
import { navAr, tr, lessonTitle, type UiLanguage } from "../locales/ui";
import { lessonRoute, lessonFromRoute } from "../content/v7/catalog";
import { Summit } from "../components/Summit";
import {
  Clock3,
  ArrowRight,
  BookOpen,
  Layers,
  Smartphone,
  FolderCode,
  Search,
  Sun,
  Moon,
} from "lucide-react";

import { Banner } from "../components/Scenes";
import { InlineCode } from "../components/InlineCode";
import { OfflineStatus } from "../components/OfflineStatus";
import { PwaUpdateBanner } from "../components/PwaUpdateBanner";
import { recommendations } from "../engines/recommendations";

import { Onboarding } from "../features/Onboarding";
import { currentStage, stageSummary } from "../engines/stageProgress";
import { Language } from "../locales/Translation";
import { Backup, useProgress } from "../storage/progress";
import { daily, dayKey } from "../content/activities";
import {
  byId,
  lessons,
  projects,
  modules,
  deviceLabs,
  moduleProjects,
  masteryGates,
  capstoneIds,
  portfolio,
  stageById,
} from "../content/catalog";
import {
  courseSummary,
  labComplete,
  lessonPracticeComplete,
  nextLesson,
  nextModuleStep,
  projectComplete,
  quizPassed,
} from "../content/v7/requirements";
import { useState, useEffect, useRef, Suspense } from "react";
import "@fontsource-variable/inter";
import "@fontsource/vt323/400.css";
import "@fontsource/geist-pixel/400.css";
import "@fontsource/silkscreen/400.css";
import "@fontsource/silkscreen/700.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "./style.css";
import "./studio.css";
import "./visual.css";
import "./course.css";
import "./motion.css";
import "./roadmap.css";
import "./authored.css";
import "./ui.css";
import "./lesson.css";
import "./workspace.css";
import "./release15.css";
import { Pixel } from "../components/Art";
import { PixelGlyph } from "../components/PixelUIIcons";
import {
  change,
  icons,
  legacyPages,
  pages,
  Sidebar,
  storageFailed,
  useStored,
} from "./shell";
// Interface typography is intentionally fixed to Inter for readability.
// Pixel fonts remain bundled for the logo and small decorative accents only.
const UI_FONTS = [["inter", "Inter Variable"]] as const;
const READING_FONTS = [
  ["inter", "Inter Variable"],
  ["plex", "IBM Plex Sans Arabic"],
] as const;
const CODE_FONTS = [["jetbrains", "JetBrains Mono"]] as const;
const FONT_SIZE_OPTIONS = [
  ["compact", "Compact"],
  ["standard", "Standard"],
  ["large", "Large"],
  ["xlarge", "Extra large"],
] as const;

function tierLabel(lesson: (typeof lessons)[number]) {
  if (lesson.tier === "advanced") return "Advanced";
  if (lesson.tier === "professional") return "Professional";
  return "Core";
}

function App() {
  const [hash, H] = useState(location.hash),
    [small, F] = useState(false),
    [open, O] = useState(false),
    [dialog, D] = useState(""),
    [q, Q] = useState(""),
    [warning, W] = useState(false);
  const [theme, T] = useStored("theme", "dark");
  const [isMobile, setMobile] = useState(
    () =>
      typeof matchMedia !== "undefined" &&
      matchMedia("(max-width: 820px)").matches,
  );
  const [savedTerminal,setTerminal]=useStored<TerminalId>("terminal","cmd");
  const [storedLanguage, setLanguage] = useStored<UiLanguage>("language", "en");
  const language = storedLanguage === "ar" ? "ar" : "en";
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [uiFont, setUiFont] = useStored("uiFont", "inter");
  const [bodyFont, setBodyFont] = useStored("bodyFont", "inter");
  const [monoFont, setMonoFont] = useStored("monoFont", "jetbrains");
  const [uiSize, setUiSize] = useStored("uiSize", "standard");
  const [readingSize, setReadingSize] = useStored("readingSize", "standard");
  const [codeSize, setCodeSize] = useStored("codeSize", "standard");
  type SizeId = (typeof FONT_SIZE_OPTIONS)[number][0];
  const validSize = (value: string): SizeId =>
    FONT_SIZE_OPTIONS.some(([id]) => id === value)
      ? (value as SizeId)
      : "standard";
  const sizeLabel = (id: SizeId) =>
    FONT_SIZE_OPTIONS.find(([value]) => value === id)?.[1] ?? "Standard";
  const activeUiFont = UI_FONTS.some(([id]) => id === uiFont)
    ? (uiFont as (typeof UI_FONTS)[number][0])
    : "inter";
  const activeBodyFont = READING_FONTS.some(([id]) => id === bodyFont)
    ? (bodyFont as (typeof READING_FONTS)[number][0])
    : "inter";
  const activeMonoFont = CODE_FONTS.some(([id]) => id === monoFont)
    ? (monoFont as (typeof CODE_FONTS)[number][0])
    : "jetbrains";
  const activeUiSize = validSize(uiSize);
  const activeReadingSize = validSize(readingSize);
  const activeCodeSize = validSize(codeSize);
  const uiFontLabel =
    UI_FONTS.find(([id]) => id === activeUiFont)?.[1] ?? "Inter Variable";
  const bodyFontLabel =
    READING_FONTS.find(([id]) => id === activeBodyFont)?.[1] ??
    "Inter Variable";
  const monoFontLabel =
    CODE_FONTS.find(([id]) => id === activeMonoFont)?.[1] ?? "JetBrains Mono";
  const uiSizeLabel = sizeLabel(activeUiSize);
  const readingSizeLabel = sizeLabel(activeReadingSize);
  const codeSizeLabel = sizeLabel(activeCodeSize);
  const { p: state, set: setProgress, error, restore } = useProgress();
  const { done, saved, notes, steps, passed, completed } = state;
  const update = (patch: Partial<typeof state>) =>
    setProgress((prev) => ({ ...prev, ...patch }));
  const updateLearning = (fn: (previous: LearningState) => LearningState) =>
    setProgress((prev) => ({
      ...prev,
      learning: fn(prev.learning ?? emptyLearning()),
    }));
  const markCheckpoint = (id: string) =>
    setProgress((prev) => ({
      ...prev,
      checkpoints: prev.checkpoints.includes(id)
        ? prev.checkpoints
        : [...prev.checkpoints, id],
    }));
  const markRepair = (id: string) =>
    setProgress((prev) => ({
      ...prev,
      repairs: prev.repairs.includes(id) ? prev.repairs : [...prev.repairs, id],
    }));
  const recordExam = (r: { percent: number; passed: boolean }) =>
    setProgress((prev) => {
      const old = prev.exam;
      const now = new Date().toISOString();
      return {
        ...prev,
        exam: {
          attempts: old.attempts + 1,
          best: Math.max(old.best, r.percent),
          passed: old.passed || r.passed,
          lastScore: r.percent,
          lastAt: now,
          ...(old.passedAt
            ? { passedAt: old.passedAt }
            : r.passed
              ? { passedAt: now }
              : {}),
        },
      };
    });
  const dailyLesson = byId(daily()) ?? lessons[0];
  const pass = (id: string) =>
    setProgress((prev) => ({
      ...prev,
      passed: [...new Set([...prev.passed, id])],
      learning: touchLesson(prev.learning, id),
      dates:
        id === dailyLesson.id
          ? [...new Set([...prev.dates, dayKey()])]
          : prev.dates,
    }));
  const solvePractice = (id: string) =>
    setProgress((prev) =>
      prev.practice.includes(id)
        ? prev
        : {
            ...prev,
            practice: [...prev.practice, id],
            learning: touchLesson(prev.learning, id),
          },
    );
  const [rawPage, id, p, n] = hash.slice(1).split("/");
  const legacyToolkit =
    rawPage === "toolkit" && ["errors", "repair", "design"].includes(id);
  const page =
    rawPage === "builder" || (rawPage === "toolkit" && !legacyToolkit)
      ? "anatomy"
      : rawPage === "visual"
        ? "library"
        : rawPage;
  const allPages = [...pages, ...legacyPages];
  const attempt = (id: string, ok: boolean) =>
    setProgress((prev) => {
      const old = prev.attempts?.[id] || { correct: 0, wrong: 0, last: false };
      return {
        ...prev,
        learning: touchLesson(prev.learning, id),
        attempts: {
          ...prev.attempts,
          [id]: {
            correct: old.correct + (ok ? 1 : 0),
            wrong: old.wrong + (ok ? 0 : 1),
            last: ok,
          },
        },
      };
    });
  const routeModule = stageById(id);
  const lesson = page === "lesson" ? lessonFromRoute(id) : null;
  const isProjects = page === "projects";
  const moduleProjectRoute =
    isProjects && routeModule?.moduleProject ? routeModule : null;
  const portfolioRoute = isProjects && id === portfolio.id;
  const project =
    isProjects &&
    !moduleProjectRoute &&
    !portfolioRoute &&
    id !== undefined &&
    projects[+id]
      ? projects[+id]
      : null;
  const section = lesson
    ? "library"
    : allPages.find((x) => x[0] === page)?.[0] || "overview";
  const active = allPages.find((x) => x[0] === section)!;
  const activeLabel =
    language === "ar" ? (navAr[section] ?? active[1]) : active[1];
  const currentModule = currentStage(state);
  const moduleIndex = modules.findIndex(
    (stage) => stage.id === currentModule.id,
  );
  const summary = courseSummary(state, modules, {
    labs: deviceLabs,
    projects: moduleProjects,
    gates: masteryGates,
    checkIds: capstoneIds,
  });
  const stageInfo = stageSummary(state, currentModule);

  const percent = summary.percent;
  const moduleNextStep = nextModuleStep(state, currentModule);
  const next =
    (moduleNextStep?.kind === "lesson" ? byId(moduleNextStep.id) : undefined) ??
    nextLesson(state, modules) ??
    lessons[0];
  const nextHref =
    moduleNextStep?.kind === "lesson"
      ? moduleNextStep.href
      : "#lesson/" + lessonRoute(next.id);
  const resumePractice = nextHref.endsWith("/practice");
  const savedLessons = lessons.filter((item) => saved.includes(item.id));
  const notedLessons = lessons.filter((item) => notes[item.id]?.trim());
  const reviewData = recommendations(state);
  const missedItems = reviewData.missed;
  const nextStarted =
    resumePractice ||
    state.last === next.id ||
    lessonPracticeComplete(state, next) ||
    quizPassed(state, next);
  const nextStatus = summary.complete
    ? "Review"
    : lessonPracticeComplete(state, next)
      ? "Practice done"
      : quizPassed(state, next)
        ? "Quiz passed"
        : nextStarted
          ? "In progress"
          : "Not started";
  const practiceTarget =
    lessons.find(
      (item) =>
        !lessonPracticeComplete(state, item) &&
        (state.done.includes(item.id) ||
          state.passed.includes(item.id) ||
          state.last === item.id),
    ) ?? (!lessonPracticeComplete(state, next) ? next : undefined);
  const openLab = currentModule.deviceLabs.find(
    (lab) => !labComplete(state, lab),
  );
  const openProject =
    currentModule.moduleProject &&
    !projectComplete(state, currentModule.moduleProject)
      ? currentModule.moduleProject
      : undefined;
  const gapAction = openLab
    ? {
        kicker: "Continue module lab",
        title: openLab.title,
        detail: `${currentModule.title} · device lab`,
        href: "#path/" + currentModule.id,
        status: "Lab open",
      }
    : openProject
      ? {
          kicker: "Continue module project",
          title: openProject.title,
          detail: `${currentModule.title} · project evidence`,
          href: "#projects/" + currentModule.id,
          status: "Project open",
        }
      : moduleNextStep
        ? {
            kicker: "Next module milestone",
            title: moduleNextStep.label,
            detail: currentModule.title,
            href: moduleNextStep.href,
            status: "Module step",
          }
        : {
            kicker: "Labs and projects",
            title: "All module requirements complete",
            detail: currentModule.title,
            href: "#projects",
            status: "Complete",
          };
  const todayItems = [
    {
      id: "continue",
      icon: "play",
      kicker: summary.complete
        ? "Review current lesson"
        : nextStarted
          ? "Continue current lesson"
          : "Start current lesson",
      title: next.name,
      detail: `${next.moduleTitle} · ${next.time} min`,
      href: nextHref,
      status: nextStatus,
      tone: "primary",
    },
    {
      id: "review",
      icon: "replay",
      kicker: "Review due concepts",
      title: missedItems.length
        ? missedItems[0].name
        : "No weak spots recorded yet",
      detail: missedItems.length
        ? `${missedItems.length} lesson${missedItems.length === 1 ? "" : "s"} with a recent incorrect quiz answer`
        : "Take a quiz in Practice & review to surface suggestions",
      href: missedItems.length
        ? "#lesson/" + lessonRoute(missedItems[0].id)
        : "#challenges",
      status: missedItems.length
        ? `${missedItems.length} to review`
        : "All clear",
      tone: "default",
    },
    {
      id: "practice",
      icon: "check",
      kicker: "Complete unfinished practice",
      title: practiceTarget ? practiceTarget.name : "Practice is up to date",
      detail: practiceTarget
        ? `${practiceTarget.moduleTitle} · practice task and rubric`
        : "Every started lesson has practice recorded",
      href: practiceTarget
        ? "#lesson/" + lessonRoute(practiceTarget.id) + "/practice"
        : "#challenges",
      status: practiceTarget ? "Practice open" : "Complete",
      tone: "default",
    },
    {
      id: "lab",
      icon: openProject && !openLab ? "folder" : "clipboard",
      kicker: gapAction.kicker,
      title: gapAction.title,
      detail: gapAction.detail,
      href: gapAction.href,
      status: gapAction.status,
      tone: "default",
    },
  ];
  const progressStats = [
    {
      id: "lessons",
      label: "Lessons",
      done: summary.lessonsDone,
      total: summary.lessonsTotal,
      href: "#path",
      icon: "library",
    },
    {
      id: "modules",
      label: "Modules",
      done: summary.modulesDone,
      total: summary.modulesTotal,
      href: "#path",
      icon: "path",
    },
    {
      id: "labs",
      label: "Device labs",
      done: summary.labsDone,
      total: summary.labsTotal,
      href: "#path",
      icon: "flask",
    },
    {
      id: "projects",
      label: "Module projects",
      done: summary.projectsDone,
      total: summary.projectsTotal,
      href: "#projects",
      icon: "folder",
    },
  ];
  const quickLinks = [
    {
      name: "Saved lessons",
      hint: `${savedLessons.length} bookmarked`,
      href: "#saved",
      glyph: "bookmark",
    },
    {
      name: "Bookmarks & notes",
      hint: `${savedLessons.length} bookmarks · ${notedLessons.length} notes`,
      href: "#saved",
      glyph: "copy",
    },
    {
      name: "Review",
      hint: missedItems.length
        ? `${missedItems.length} concept${missedItems.length === 1 ? "" : "s"} to revisit`
        : "Practice & review",
      href: "#challenges",
      glyph: "replay",
    },
    {
      name: "Certificate",
      hint: state.certificate
        ? "Issued"
        : `${summary.percent}% course progress`,
      href: "#certificate",
      glyph: "certificate",
    },
  ];
  const modal = useRef<HTMLDialogElement>(null);
  const dialogTrigger = useRef<HTMLElement | null>(null);
  const navTrigger = useRef<HTMLButtonElement>(null);
  const show = (v: string) => {
    dialogTrigger.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    Q("");
    D(v);
    O(false);
  };
  useEffect(() => {
    const move = () => {
      H(location.hash);
      D("");
      O(false);
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        document.getElementById("main-content")?.focus({ preventScroll: true }),
      );
    };
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show("Search");
      }
      if (e.key === "Escape") {
        O((wasOpen) => {
          if (wasOpen) requestAnimationFrame(() => navTrigger.current?.focus());
          return false;
        });
      }
    };
    const fail = () => W(true);
    if (storageFailed()) fail();
    window.addEventListener("hashchange", move);
    window.addEventListener("keydown", key);
    window.addEventListener("store-error", fail);
    return () => {
      window.removeEventListener("hashchange", move);
      window.removeEventListener("keydown", key);
      window.removeEventListener("store-error", fail);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    return () => {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    };
  }, [language]);
  useEffect(() => {
    if (open)
      document
        .querySelector<HTMLElement>(
          "#primary-navigation nav a[aria-current=page]",
        )
        ?.focus();
  }, [open]);
  useEffect(() => {
    if (typeof matchMedia === "undefined") return;
    const query = matchMedia("(max-width: 820px)");
    const sync = () => {
      setMobile(query.matches);
      if (!query.matches) O(false);
    };
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    document.documentElement.dataset.uiFont = activeUiFont;
  }, [activeUiFont]);
  useEffect(() => {
    document.documentElement.dataset.bodyFont = activeBodyFont;
  }, [activeBodyFont]);
  useEffect(() => {
    document.documentElement.dataset.monoFont = activeMonoFont;
  }, [activeMonoFont]);
  useEffect(() => {
    if (uiFont !== activeUiFont) setUiFont(activeUiFont);
    if (bodyFont !== activeBodyFont) setBodyFont(activeBodyFont);
    if (monoFont !== activeMonoFont) setMonoFont(activeMonoFont);
  }, [
    uiFont,
    bodyFont,
    monoFont,
    activeUiFont,
    activeBodyFont,
    activeMonoFont,
    setUiFont,
    setBodyFont,
    setMonoFont,
  ]);
  useEffect(() => {
    document.documentElement.dataset.uiSize = activeUiSize;
  }, [activeUiSize]);
  useEffect(() => {
    document.documentElement.dataset.readingSize = activeReadingSize;
  }, [activeReadingSize]);
  useEffect(() => {
    document.documentElement.dataset.codeSize = activeCodeSize;
  }, [activeCodeSize]);
  useEffect(() => {
    if (dialog) {
      modal.current?.showModal?.();
      (
        modal.current?.querySelector<HTMLElement>("input:not([type=file])") ??
        modal.current?.querySelector<HTMLElement>("button")
      )?.focus();
    } else if (modal.current?.open) {
      modal.current.close?.();
      dialogTrigger.current?.focus();
    }
  }, [dialog]);
  const routeProjectTitle = moduleProjectRoute?.moduleProject?.title
    ? moduleProjectRoute.moduleProject.title
    : portfolioRoute
      ? portfolio.title
      : project?.name;
  useEffect(() => {
    document.title =
      (lesson
        ? lessonTitle(language, lesson)
        : routeProjectTitle || activeLabel) + " · Native Lab";
    if (lesson) {
      const slug = lessonRoute(lesson.id);
      if (id !== slug)
        history.replaceState(
          history.state,
          "",
          hash.replace("#lesson/" + id, "#lesson/" + slug),
        );
      setProgress((prev) => ({
        ...prev,
        last: lesson.id,
        learning: touchLesson(prev.learning, lesson.id),
      }));
    }
    if (project && project.steps[+p]) update({ steps: { ...steps, [id]: +p } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash]);
  useEffect(() => {
    document.title =
      (lesson
        ? lessonTitle(language, lesson)
        : routeProjectTitle || activeLabel) + " · Native Lab";
  }, [language, lesson, routeProjectTitle, activeLabel]);
  function save(i: string) {
    return (
      <button
        className={"icon " + (saved.includes(i) ? "purple" : "")}
        aria-label={
          saved.includes(i)
            ? t("Remove bookmark", "إزالة العلامة")
            : t("Bookmark lesson", "حفظ الدرس")
        }
        aria-pressed={saved.includes(i)}
        onClick={() => update({ saved: change(saved, i) })}
      >
        <PixelGlyph
          name={saved.includes(i) ? "bookmarkFilled" : "bookmark"}
          size={19}
        />
      </button>
    );
  }
  function list(items: typeof lessons) {
    return (
      <div className="panel rows">
        {items.map((item) => (
          <div className="lessonRow" key={item.id}>
            <a href={"#lesson/" + lessonRoute(item.id)}>
              <div className={"glyph g" + (item.g % 6)}>
                {done.includes(item.id) ? (
                  <PixelGlyph name="check" size={21} />
                ) : (
                  <PixelGlyph
                    name={icons[item.g % icons.length] ?? "js"}
                    size={21}
                  />
                )}
              </div>
              <div className="grow">
                <strong>
                  <InlineCode text={lessonTitle(language, item)} />
                </strong>
                <small>
                  {item.group} · {item.guided ? "Guided" : "Interactive"}
                </small>
              </div>
              <span className="duration">
                <PixelGlyph name="clock" size={15} />
                {item.time} min
              </span>
            </a>
            {save(item.id)}
          </div>
        ))}
      </div>
    );
  }
  const toggle = () => T(theme === "dark" ? "light" : "dark");
  const noted = lessons.filter((item) => notes[item.id]?.trim());
  return (
    <Language.Provider value={language}>
      <TerminalContext.Provider value={isTerminal(savedTerminal)?savedTerminal:"cmd"}>
      {!state.name ? (
        <Onboarding
          setTerminal={setTerminal}
          onDone={(name) => update({ name })}
          language={language}
          setLanguage={setLanguage}
        />
      ) : (
        <div
          className={
            "shell " + (small ? "compact " : "") + (open ? "opened" : "")
          }
        >
          <button
            className="skipLink"
            type="button"
            onClick={() => document.getElementById("main-content")?.focus()}
          >
            {t("Skip to content", "انتقل إلى المحتوى")}
          </button>
          {open && (
            <button
              className="shade"
              aria-label={t("Close navigation", "إغلاق التنقل")}
              onClick={() => {
                O(false);
                navTrigger.current?.focus();
              }}
            />
          )}
          <Sidebar
            section={section}
            language={language}
            savedCount={saved.length}
            hasCertificate={!!state.certificate}
            onNavigate={() => O(false)}
            onAssistant={() => show("Native Assistant")}
            onSettings={() => show("Settings")}
          />
          <div className="workspace" inert={open}>
            <header>
              <button
                aria-label={t("Toggle navigation", "تبديل التنقل")}
                ref={navTrigger}
                aria-controls="primary-navigation"
                aria-expanded={isMobile ? open : !small}
                className="icon navtoggle"
                onClick={() => (isMobile ? O(!open) : F(!small))}
              >
                <PixelGlyph name="panel" size={19} />
                <PixelGlyph name="menu" size={19} />
              </button>
              <span className="sep" />
              <a href={"#" + section} className="crumb">
                {activeLabel}
              </a>
              {(lesson || project || moduleProjectRoute || portfolioRoute) && (
                <span className="subcrumb">
                  <PixelGlyph name="chevron" size={16} />
                  {lesson ? lessonTitle(language, lesson) : routeProjectTitle}
                </span>
              )}
              <div className="grow" />
              <button
                className="search"
                aria-label={t("Search", "بحث")}
                onClick={() => show("Search")}
              >
                <Search />
                <span>{t("Search Native Lab", "ابحث في Native Lab")}</span>
                <kbd>{/Mac/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd>
              </button>
              <button
                className="icon"
                onClick={toggle}
                aria-label={t("Switch theme", "تبديل المظهر")}
              >
                {theme === "dark" ? <Sun /> : <Moon />}
              </button>
              <button
                className="avatar"
                aria-label={t("Learning profile", "الملف التعليمي")}
                onClick={() => show("Profile")}
              >
                <Pixel type={0} />
              </button>
            </header>
            <main key={hash} id="main-content" tabIndex={-1}>
              <RouteBoundary key={hash} language={language}>
                <Suspense fallback={<RouteLoading language={language} />}>
                  {error && <p role="alert">{error}</p>}
                  {warning && (
                    <p>
                      Browser storage unavailable. Changes will only last for
                      this session.
                    </p>
                  )}
                  {section === "overview" ? (
                    <div className="overviewDashboard stack">
                      <section className="overviewWelcome">
                        <div>
                          <small className="track">
                            React Native with Expo
                          </small>
                          <h1>
                            {t("Welcome back,", "مرحبًا بعودتك،")}{" "}
                            {state.name.trim().split(/\s+/)[0]}.
                          </h1>
                        </div>
                        <div className="courseMeter">
                          <div
                            className="overviewRing"
                            role="img"
                            aria-label={percent + "% of the course complete"}
                            style={
                              {
                                "--value": percent * 3.6 + "deg",
                              } as React.CSSProperties
                            }
                          >
                            <div>
                              <strong>{percent}%</strong>
                            </div>
                          </div>
                          <div>
                            <strong>
                              {t("Course progress", "تقدم الدورة")}
                            </strong>
                            <small>
                              {summary.requiredLessonsDone} of{" "}
                              {summary.requiredLessonsTotal} required lessons
                            </small>
                          </div>
                        </div>
                      </section>
                      <section
                        className="overviewContinue journey"
                        id="overview-continue"
                      >
                        <Summit />
                        <div className="journeyCopy">
                          <div className="overviewHeroMeta">
                            <a href={"#path/" + currentModule.id}>
                              {currentModule.title}
                            </a>
                            <span> / </span>
                            <a href={"#roadmap/" + currentModule.id}>
                              Module {moduleIndex + 1} of {modules.length}
                            </a>
                          </div>
                          <h2>{next.name}</h2>
                          <div className="readingTime">
                            <Clock3 /> {next.time} min <span>·</span>{" "}
                            {tierLabel(next)} <span>·</span> {nextStatus}
                          </div>
                          <div className="flex wrap">
                            <a
                              className="primary overviewWelcomeCta"
                              href={nextHref}
                            >
                              {resumePractice
                                ? "Resume practice"
                                : summary.complete
                                  ? "Review lesson"
                                  : nextStarted
                                    ? "Resume lesson"
                                    : "Start lesson"}{" "}
                              <ArrowRight />
                            </a>
                            <a className="pathLink" href="#path">
                              View study path
                            </a>
                          </div>
                        </div>
                      </section>
                      <section
                        className="overviewStats"
                        aria-label="Course progress"
                      >
                        {progressStats.map((stat, i) => {
                          const StatIcon = [
                            BookOpen,
                            Layers,
                            Smartphone,
                            FolderCode,
                          ][i];
                          const pct = stat.total
                            ? Math.round((stat.done / stat.total) * 100)
                            : 0;
                          return (
                            <a
                              className="panel overviewStat"
                              href={stat.href}
                              key={stat.id}
                              data-stat={stat.id}
                            >
                              <span
                                className="overviewStatIcon"
                                aria-hidden="true"
                              >
                                <StatIcon />
                              </span>
                              <span className="overviewStatBody">
                                <span className="overviewStatLabel">
                                  {stat.label}
                                </span>
                                <strong>
                                  {stat.done}
                                  <small> / {stat.total}</small>
                                </strong>
                                <span className="progress" aria-hidden="true">
                                  <span style={{ width: pct + "%" }} />
                                </span>
                              </span>
                            </a>
                          );
                        })}
                      </section>

                      <a
                        className="overviewLearningLink panel"
                        href="#learning"
                      >
                        <div>
                          <strong>
                            {t("Learning studio", "استوديو التعلم")}
                          </strong>
                          <small>
                            {t(
                              "Skill mastery, adaptive revision, interview practice and weekly plans",
                              "إتقان المهارات، والمراجعة التكيفية، والتدرب على المقابلات، والخطط الأسبوعية",
                            )}
                          </small>
                        </div>
                        <ArrowRight size={20} aria-hidden="true" />
                      </a>
                      <div className="overviewGrid">
                        <div className="stack overviewMain">
                          <section className="panel padded stack overviewToday">
                            <div className="sectionHead">
                              <h2>{t("Today's Learning", "تعلم اليوم")}</h2>
                              <small>
                                {t(
                                  "Based on your saved progress",
                                  "حسب تقدمك المحفوظ",
                                )}
                              </small>
                            </div>
                            <div className="todayList">
                              {todayItems.map((item) => (
                                <a
                                  className={"todayItem todayItem-" + item.tone}
                                  href={item.href}
                                  key={item.id}
                                  data-today={item.id}
                                >
                                  <span
                                    className="todayIcon"
                                    aria-hidden="true"
                                  >
                                    <PixelGlyph name={item.icon} size={17} />
                                  </span>
                                  <span className="todayCopy">
                                    <small>{item.kicker}</small>
                                    <strong>
                                      <InlineCode text={item.title} />
                                    </strong>
                                    <span>{item.detail}</span>
                                  </span>
                                  <span className="todayState">
                                    {item.status}
                                  </span>
                                  <PixelGlyph name="chevron" size={15} />
                                </a>
                              ))}
                            </div>
                          </section>
                        </div>

                        <aside className="stack overviewRail">
                          <section className="panel padded stack overviewCourseLinks">
                            <div className="sectionHead">
                              <h2>Current module</h2>
                              <small>
                                Module {moduleIndex + 1} of {modules.length}
                              </small>
                            </div>
                            <div className="overviewPlaceCard">
                              <strong>{currentModule.title}</strong>
                              <small>
                                {stageInfo.percent}% of this module complete
                              </small>
                              <div className="progress">
                                <div
                                  style={{ width: stageInfo.percent + "%" }}
                                />
                              </div>
                            </div>
                            <div className="overviewLinkGrid">
                              <a
                                className="overviewLinkCard"
                                href={"#path/" + currentModule.id}
                              >
                                <PixelGlyph name="path" size={16} />
                                <span>
                                  <strong>Module syllabus</strong>
                                  <small>
                                    Lessons, labs, project and mastery gate
                                  </small>
                                </span>
                                <PixelGlyph name="chevron" size={14} />
                              </a>
                              <a
                                className="overviewLinkCard"
                                href={"#roadmap/" + currentModule.id}
                              >
                                <PixelGlyph name="roadmap" size={16} />
                                <span>
                                  <strong>Roadmap node</strong>
                                  <small>
                                    See this module on the knowledge map
                                  </small>
                                </span>
                                <PixelGlyph name="chevron" size={14} />
                              </a>
                              {currentModule.moduleProject && (
                                <a
                                  className="overviewLinkCard"
                                  href={"#projects/" + currentModule.id}
                                >
                                  <PixelGlyph name="folder" size={16} />
                                  <span>
                                    <strong>Module project</strong>
                                    <small>
                                      {currentModule.moduleProject.title} ·{" "}
                                      {summary.projectsDone}/
                                      {summary.projectsTotal} projects done
                                    </small>
                                  </span>
                                  <PixelGlyph name="chevron" size={14} />
                                </a>
                              )}
                              {currentModule.gate && (
                                <a
                                  className="overviewLinkCard"
                                  href={"#path/" + currentModule.id}
                                >
                                  <PixelGlyph name="award" size={16} />
                                  <span>
                                    <strong>Mastery gate</strong>
                                    <small>
                                      {currentModule.gate.criteria.length}{" "}
                                      criteria · {summary.gatesDone}/
                                      {summary.gatesTotal} gates met
                                    </small>
                                  </span>
                                  <PixelGlyph name="chevron" size={14} />
                                </a>
                              )}
                            </div>
                          </section>

                          <section className="panel padded stack overviewQuick">
                            <div className="sectionHead">
                              <h2>Quick access</h2>
                              <small>Saved work and next steps</small>
                            </div>
                            <div className="overviewQuickGrid">
                              {quickLinks.map((item) => (
                                <a
                                  className="overviewQuickCard"
                                  href={item.href}
                                  key={item.name}
                                >
                                  <span className="overviewQuickIcon">
                                    <PixelGlyph name={item.glyph} size={17} />
                                  </span>
                                  <span className="grow">
                                    <strong>{item.name}</strong>
                                    <small>{item.hint}</small>
                                  </span>
                                  <PixelGlyph name="chevron" size={15} />
                                </a>
                              ))}
                            </div>
                          </section>
                        </aside>
                      </div>
                    </div>
                  ) : lesson ? (
                    <Workspace
                      key={hash}
                      lesson={lesson}
                      bookmark={save(lesson.id)}
                      note={notes[lesson.id] || ""}
                      write={(text) =>
                        update({ notes: { ...notes, [lesson.id]: text } })
                      }
                      complete={done.includes(lesson.id)}
                      mark={() =>
                        setProgress((prev) => ({
                          ...prev,
                          done: change(prev.done, lesson.id),
                          learning: touchLesson(prev.learning, lesson.id),
                        }))
                      }
                      pass={() => pass(lesson.id)}
                      attempt={(ok) => attempt(lesson.id, ok)}
                      passed={passed.includes(lesson.id)}
                      origin={projects[+p]?.steps[+n] ? "/" + p + "/" + n : ""}
                      practiceSolved={state.practice.includes(lesson.id)}
                      solvePractice={() => solvePractice(lesson.id)}
                    />
                  ) : (
                    <div className="stack">
                      {![
                        "path",
                        "exam",
                        "certificate",
                        "roadmap",
                        "projects",
                        "project-studio",
                        "developer-lab",
                        "learning",
                      ].includes(section) && <h1>{activeLabel}</h1>}
                      {!project &&
                        !moduleProjectRoute &&
                        !portfolioRoute &&
                        ![
                          "path",
                          "exam",
                          "certificate",
                          "toolkit",
                          "anatomy",
                          "roadmap",
                          "projects",
                          "playground",
                          "project-studio",
                          "developer-lab",
                          "learning",
                        ].includes(section) &&
                        section !== "library" && <Banner section={section} />}
                      {section === "project-studio" ? (
                        <ProjectStudio id={id} language={language} />
                      ) : section === "developer-lab" ? (
                        <DeveloperLab tab={id} language={language} />
                      ) : section === "learning" ? (
                        <LearningHub
                          key={id + ":" + p}
                          progress={state}
                          change={updateLearning}
                          page={id}
                          lessonId={p ? lessonFromRoute(p)?.id : undefined}
                          language={language}
                        />
                      ) : section === "path" ? (
                        <StudyPath stageId={id} p={state} update={update} />
                      ) : section === "exam" ? (
                        <ExamPage p={state} recordExam={recordExam} />
                      ) : section === "certificate" ? (
                        <CertificatePage
                          p={state}
                          update={update}
                          openSettings={() => show("Settings")}
                        />
                      ) : section === "anatomy" ? (
                        <Anatomy id={id} />
                      ) : section === "toolkit" ? (
                        <Toolkit tab={id} p={p} markRepair={markRepair} />
                      ) : section === "challenges" ? (
                        <Challenges
                          p={state}
                          pass={pass}
                          attempt={attempt}
                          solvePractice={solvePractice}
                        />
                      ) : section === "library" ? (
                        <Library
                          done={done}
                          saved={saved}
                          passed={passed}
                          practice={state.practice}
                          onToggleSave={(lessonId) =>
                            update({ saved: change(saved, lessonId) })
                          }
                        />
                      ) : section === "roadmap" ? (
                        <Roadmap
                          p={state}
                          focus={lessonFromRoute(id)?.id ?? id}
                        />
                      ) : section === "api" ? (
                        <Api />
                      ) : section === "playground" ? (
                        <Playground />
                      ) : section === "projects" ? (
                        moduleProjectRoute?.moduleProject ? (
                          <ModuleProjectPage
                            project={moduleProjectRoute.moduleProject}
                            module={moduleProjectRoute}
                            p={state}
                            update={update}
                          />
                        ) : portfolioRoute ? (
                          <PortfolioPage p={state} update={update} />
                        ) : project ? (
                          <Project
                            p={+id}
                            n={project.steps[+p] ? +p : steps[+id] || 0}
                            done={completed}
                            mark={(k) =>
                              update({
                                completed: completed.includes(k)
                                  ? completed.filter((i) => i !== k)
                                  : [...completed, k],
                              })
                            }
                            checkpoint={markCheckpoint}
                          />
                        ) : (
                          <ProjectsHome
                            p={state}
                            update={update}
                            completed={completed}
                          />
                        )
                      ) : (
                        <>
                          <h2>Bookmarks</h2>
                          {saved.length ? (
                            list(
                              lessons.filter((item) => saved.includes(item.id)),
                            )
                          ) : (
                            <div className="panel padded">
                              Use the bookmark icon to save a lesson.{" "}
                              <a className="link" href="#library">
                                Browse library
                              </a>
                            </div>
                          )}
                          <h2>Notes</h2>
                          {noted.length ? (
                            noted.map((item) => (
                              <a
                                href={"#lesson/" + lessonRoute(item.id)}
                                key={item.id}
                                className="panel padded"
                              >
                                <strong>
                                  <InlineCode
                                    text={lessonTitle(language, item)}
                                  />
                                </strong>
                                <p dir="auto">{notes[item.id]}</p>
                              </a>
                            ))
                          ) : (
                            <small>Your lesson notes will appear here.</small>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </Suspense>
              </RouteBoundary>
            </main>
          </div>
          <dialog
            aria-labelledby="native-dialog-heading"
            ref={modal}
            onCancel={() => D("")}
            onClick={(e) => {
              if (e.target === modal.current) D("");
            }}
          >
            <div className="stack padded">
              <div className="flex">
                <h2 id="native-dialog-heading" className="grow">
                  {dialog === "Settings"
                    ? t("Settings", "الإعدادات")
                    : dialog === "Profile"
                      ? t("Profile", "الملف الشخصي")
                      : dialog === "Search"
                        ? t("Search", "بحث")
                        : t("Native Assistant", "المساعد التعليمي")}
                </h2>
                <button
                  aria-label={t("Close", "إغلاق")}
                  className="icon"
                  onClick={() => D("")}
                >
                  <PixelGlyph name="close" size={19} />
                </button>
              </div>
              {dialog === "Settings" && (
                <div className="settingsArt">
                  <Summit />
                </div>
              )}
              {dialog === "Settings" ? (
                <>
                  <label className="stack" htmlFor="interface-language">
                    {t("Interface language", "لغة الواجهة")}
                    <select
                      id="interface-language"
                      value={language}
                      onChange={(e) =>
                        setLanguage(e.target.value as UiLanguage)
                      }
                    >
                      <option value="en">English</option>
                      <option value="ar">العربية</option>
                    </select>
                  </label>
                  <TerminalChoice change={setTerminal} ar={language==="ar"} />
                  <button className="sub" onClick={toggle}>
                    {theme === "dark"
                      ? t("Switch to light mode", "التبديل إلى المظهر الفاتح")
                      : t("Switch to dark mode", "التبديل إلى المظهر الداكن")}
                  </button>
                  <div className="fontSettings">
                    <div className="fontSettingsHead">
                      <span className="fontSettingsGlyph" aria-hidden="true">
                        Aa
                      </span>
                      <div className="grow">
                        <div className="eyebrow">Typography</div>
                        <strong>Fonts &amp; text size</strong>
                        <small>
                          Interface and headings stay on Inter for readability,
                          code stays on JetBrains Mono, and Arabic uses IBM Plex
                          Sans Arabic. Adjust each reading size below; changes
                          apply instantly and are saved in workspace backups.
                        </small>
                      </div>
                      <button
                        type="button"
                        className="sub fontResetBtn"
                        onClick={() => {
                          setUiFont("inter");
                          setBodyFont("inter");
                          setMonoFont("jetbrains");
                          setUiSize("standard");
                          setReadingSize("standard");
                          setCodeSize("standard");
                        }}
                      >
                        Reset defaults
                      </button>
                    </div>
                    <div className="fontGrid">
                      <label className="fontField">
                        <span className="fontFieldLabel">
                          Interface &amp; headings
                        </span>
                        <div className="fontFieldRow">
                          <select
                            aria-label="Interface font"
                            value={activeUiFont}
                            onChange={(e) => setUiFont(e.target.value)}
                          >
                            {UI_FONTS.map(([id, label]) => (
                              <option key={id} value={id}>
                                {label}
                              </option>
                            ))}
                          </select>
                          <select
                            aria-label="Interface size"
                            className="fontSizeSelect"
                            value={activeUiSize}
                            onChange={(e) => setUiSize(e.target.value)}
                          >
                            {FONT_SIZE_OPTIONS.map(([id, label]) => (
                              <option key={id} value={id}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <small className="fontSample" data-sample="ui">
                          Interface type sample
                        </small>
                      </label>
                      <label className="fontField">
                        <span className="fontFieldLabel">
                          Reading &amp; explanations
                        </span>
                        <div className="fontFieldRow">
                          <select
                            aria-label="Reading font"
                            value={activeBodyFont}
                            onChange={(e) => setBodyFont(e.target.value)}
                          >
                            {READING_FONTS.map(([id, label]) => (
                              <option key={id} value={id}>
                                {label}
                              </option>
                            ))}
                          </select>
                          <select
                            aria-label="Reading size"
                            className="fontSizeSelect"
                            value={activeReadingSize}
                            onChange={(e) => setReadingSize(e.target.value)}
                          >
                            {FONT_SIZE_OPTIONS.map(([id, label]) => (
                              <option key={id} value={id}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <small className="fontSample" data-sample="body">
                          Readable paragraph sample
                        </small>
                      </label>
                      <label className="fontField">
                        <span className="fontFieldLabel">
                          Code &amp; editor
                        </span>
                        <div className="fontFieldRow">
                          <select
                            aria-label="Code font"
                            value={activeMonoFont}
                            onChange={(e) => setMonoFont(e.target.value)}
                          >
                            {CODE_FONTS.map(([id, label]) => (
                              <option key={id} value={id}>
                                {label}
                              </option>
                            ))}
                          </select>
                          <select
                            aria-label="Code size"
                            className="fontSizeSelect"
                            value={activeCodeSize}
                            onChange={(e) => setCodeSize(e.target.value)}
                          >
                            {FONT_SIZE_OPTIONS.map(([id, label]) => (
                              <option key={id} value={id}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <small className="fontSample" data-sample="mono">
                          const answer = 42;
                        </small>
                      </label>
                    </div>
                    <div className="fontPreview" aria-label="Font preview">
                      <div className="fontPreviewHead">
                        <span className="fontPreviewTitle">Live preview</span>
                        <span className="fontPreviewMeta">
                          {uiFontLabel} · {uiSizeLabel} · {bodyFontLabel} ·{" "}
                          {readingSizeLabel} · {monoFontLabel} · {codeSizeLabel}
                        </span>
                      </div>
                      <strong>
                        Build faster with pixel-perfect typography.
                      </strong>
                      <p>
                        This is how reading text and long explanations look. The
                        quick brown fox jumps over the lazy dog while you learn
                        React Native.
                      </p>
                      <pre>
                        <code>const answer = 42;</code>
                      </pre>
                    </div>
                  </div>
                  <OfflineStatus />
                  <Backup value={state} restore={restore} />
                  <small>
                    Progress, drafts and practice history are stored in this
                    browser. Export a workspace backup before clearing data.
                    Cached lessons can work offline after a successful online
                    load; the device must have storage available.
                  </small>
                </>
              ) : dialog === "Profile" ? (
                <RouteBoundary language={language}>
                  <Suspense fallback={<RouteLoading language={language} />}>
                    <Profile p={state} update={update} close={() => D("")} />
                  </Suspense>
                </RouteBoundary>
              ) : dialog ? (
                <RouteBoundary key={dialog} language={language}>
                  <Suspense fallback={<RouteLoading language={language} />}>
                    <SearchDialog
                      assistant={dialog === "Native Assistant"}
                      query={q}
                      onQuery={Q}
                      close={() => D("")}
                      language={language}
                    />
                  </Suspense>
                </RouteBoundary>
              ) : null}
            </div>
          </dialog>
        </div>
      )}
      <PwaUpdateBanner />
    </TerminalContext.Provider></Language.Provider>
  );
}
export { App };
