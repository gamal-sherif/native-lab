import { lessonRoute } from "../content/v7/catalog";
import { Anatomy } from "./Anatomy";
import { ErrorLibrary, RepairLab, ProjectStudy, Review } from "./Study";
import {
  byId,
  capstoneChecks,
  deviceLabs,
  lessons,
  masteryGates,
  moduleProjects,
  modules,
  portfolioItems,
  prerequisites,
  projects,
  stageById,
} from "../content/catalog";
import { daily, dayKey } from "../content/activities";
import {
  capstoneComplete,
  gateComplete,
  labComplete,
  lessonComplete,
  moduleProgress,
  nextModule,
  nextModuleStep,
  portfolioItemComplete,
  projectComplete,
} from "../content/v7/requirements";
import { Exercise } from "./Lesson";
import { GuidedPractice } from "./GuidedPractice";
import { InlineCode } from "../components/InlineCode";
import { authoredLessonFor } from "../content/authored/registry";
import type { Progress } from "../storage/progress";
import type { ReactNode } from "react";
import {
  Award,
  Check,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Flag,
  FolderKanban,
  Route,
  ShieldCheck,
  Smartphone,
  Target,
} from "lucide-react";

export function Graph({ id }: { id: string | number }) {
  const l = byId(id) ?? lessons[0];
  const related = lessons.filter((x) =>
    (prerequisites[x.id] ?? []).includes(l.id),
  );
  const node = (lessonId: string) => (
    <a
      key={lessonId}
      className="sub"
      href={"#roadmap/" + lessonRoute(lessonId)}
    >
      {byId(lessonId)?.name}
    </a>
  );
  return (
    <section className="panel padded stack">
      <div className="flex wrap">
        <h2 className="grow">Concept map</h2>
        <select
          aria-label="Concept"
          value={l.id}
          onChange={(e) => (location.hash = "roadmap/" + e.target.value)}
        >
          {lessons.map((lesson) => (
            <option key={lesson.id} value={lesson.id}>
              {lesson.moduleId} · {lesson.name}
            </option>
          ))}
        </select>
      </div>
      <div className="network">
        <div>
          <small>Builds on</small>
          {(prerequisites[l.id] ?? []).map(node)}
          {!prerequisites[l.id]?.length && "Start here"}
        </div>
        <div>
          <a href={"#lesson/" + lessonRoute(l.id)} className="primary">
            {l.name}
          </a>
        </div>
        <div>
          <small>Leads to</small>
          {related.slice(0, 8).map((lesson) => node(lesson.id))}
          {!related.length && (
            <a className="sub" href="#projects">
              Build a project
            </a>
          )}
        </div>
      </div>
      <p>{l.intro}</p>
    </section>
  );
}

export function Toolkit({
  tab,
  p,
  markRepair,
}: {
  tab?: string;
  p?: string;
  markRepair?: (id: string) => void;
}) {
  if (tab === "design")
    return (
      <div className="stack">
        <a className="link" href="#anatomy">
          ← Component anatomy
        </a>
        <ProjectStudy p={projects[Number(p)] ? Number(p) : 0} />
      </div>
    );
  if (tab === "errors")
    return (
      <div className="stack">
        <a className="link" href="#anatomy">
          ← Component anatomy
        </a>
        <ErrorLibrary id={p} />
      </div>
    );
  if (tab === "repair")
    return (
      <div className="stack">
        <a className="link" href="#anatomy">
          ← Component anatomy
        </a>
        <RepairLab id={p} onSolved={markRepair} />
      </div>
    );
  return <Anatomy id={p} />;
}

export function Challenges({
  p,
  pass,
  attempt,
  solvePractice,
}: {
  p: Progress;
  pass: (id: string) => void;
  attempt?: (id: string, ok: boolean) => void;
  solvePractice?: (id: string) => void;
}) {
  const legacyId = daily();
  const lesson = byId(legacyId) ?? lessons[0];
  const today = p.dates.includes(dayKey());
  const todayKey = dayKey();
  const dayNumber = Math.floor(
    Date.UTC(
      Number(todayKey.slice(0, 4)),
      Number(todayKey.slice(5, 7)) - 1,
      Number(todayKey.slice(8, 10)),
    ) / 86400000,
  );
  const guidedLessons = lessons.filter((item) => item.guided);
  const guided =
    guidedLessons[dayNumber % Math.max(1, guidedLessons.length)] ?? lessons[0];
  const guidedSolved = p.practice.includes(guided.id);
  const guidedCriteria = guided.practice.acceptanceCriteria.length
    ? guided.practice.acceptanceCriteria
    : guided.assessment.rubric.map((item) => item.criterion);

  const focusModule = nextModule(p, modules);
  const focusStep = nextModuleStep(p, focusModule);
  const focusProgress = moduleProgress(p, focusModule);
  const stepKind: Record<string, string> = {
    lesson: "Lesson",
    lab: "Device lab",
    project: "Module project",
    gate: "Mastery gate",
    capstone: "Capstone check",
    portfolio: "Portfolio check",
  };

  const nextLessonItem =
    lessons.find((item) => item.required && !lessonComplete(p, item)) ??
    lessons.find((item) => !lessonComplete(p, item));
  const nextLabItem =
    deviceLabs.find((item) => item.required && !labComplete(p, item)) ??
    deviceLabs.find((item) => !labComplete(p, item));
  const nextProjectItem =
    moduleProjects.find((item) => item.required && !projectComplete(p, item)) ??
    moduleProjects.find((item) => !projectComplete(p, item));
  const nextGateItem = masteryGates.find((gate) => !gateComplete(p, gate));

  const cards: {
    label: string;
    icon: ReactNode;
    title: string;
    detail: string;
    href: string;
    action: string;
    done: boolean;
  }[] = [
    {
      label: "Next lesson",
      icon: <Route size={15} aria-hidden="true" />,
      title: nextLessonItem?.name ?? "All 255 lessons complete",
      detail: nextLessonItem
        ? nextLessonItem.moduleTitle +
          " · " +
          (authoredLessonFor(nextLessonItem.id)
            ? "Authored lesson"
            : nextLessonItem.guided
              ? "Guided lesson"
              : "Interactive lesson") +
          " · " +
          nextLessonItem.time +
          " min"
        : "Every lesson in the curriculum is complete.",
      href: nextLessonItem
        ? "#lesson/" + lessonRoute(nextLessonItem.id)
        : "#library",
      action: nextLessonItem ? "Open lesson" : "Browse library",
      done: !nextLessonItem,
    },
    {
      label: "Next device lab",
      icon: <Smartphone size={15} aria-hidden="true" />,
      title: nextLabItem?.title ?? "All device labs complete",
      detail: nextLabItem
        ? (stageById(nextLabItem.moduleId)?.title ?? nextLabItem.moduleId) +
          " · " +
          nextLabItem.time +
          " · physical Android device"
        : "Every device lab has been recorded on a device.",
      href: nextLabItem ? "#path/" + nextLabItem.moduleId : "#path",
      action: nextLabItem ? "Open module guide" : "Open study path",
      done: !nextLabItem,
    },
    {
      label: "Next module project",
      icon: <FolderKanban size={15} aria-hidden="true" />,
      title: nextProjectItem?.title ?? "All module projects complete",
      detail: nextProjectItem
        ? nextProjectItem.deliverables.length +
          " deliverables · " +
          nextProjectItem.acceptanceCriteria.length +
          " acceptance criteria · " +
          nextProjectItem.time
        : "Every module project is marked complete.",
      href: nextProjectItem
        ? "#projects/" + nextProjectItem.moduleId
        : "#projects",
      action: nextProjectItem ? "Open project brief" : "Open projects",
      done: !nextProjectItem,
    },
    {
      label: "Next mastery gate",
      icon: <ShieldCheck size={15} aria-hidden="true" />,
      title: nextGateItem
        ? "Mastery gate · " +
          (stageById(nextGateItem.moduleId)?.title ?? nextGateItem.id)
        : "All mastery gates passed",
      detail: nextGateItem
        ? nextGateItem.criteria.length +
          " criteria · " +
          nextGateItem.estimatedMinutes +
          " min · defend your evidence"
        : "Every module gate has been signed off.",
      href: nextGateItem ? "#path/" + nextGateItem.moduleId : "#path",
      action: nextGateItem ? "Open mastery gate" : "Open study path",
      done: !nextGateItem,
    },
  ];

  const awards: [string, boolean][] = [
    ["First correct answer", !!p.passed.length],
    ["Five exercises", p.passed.length >= 5],
    ["Three daily challenges", p.dates.length >= 3],
    [
      "Guided project complete",
      projects.some((pr) => pr.steps.every((s) => p.completed.includes(s.id))),
    ],
    ["Module project complete", p.moduleProjects.length > 0],
    ["Mastery gate passed", p.masteryGates.length > 0],
    ["lesson complete", lessons.some((item) => lessonComplete(p, item))],
    ["Five guided practice tasks", p.practice.length >= 5],
    ["Device lab complete", deviceLabs.some((item) => labComplete(p, item))],
    ["module complete", modules.some((mod) => moduleProgress(p, mod).complete)],
    [
      "Capstone check recorded",
      capstoneChecks.some((check) => capstoneComplete(p, check.id)),
    ],
    [
      "Portfolio evidence recorded",
      portfolioItems.some((item) => portfolioItemComplete(p, item.id)),
    ],
    ["Final exam passed", !!p.exam?.passed],
  ];

  return (
    <div className="stack challengesPage">
      <section className="panel padded stack challengeDaily">
        <div className="flex wrap">
          <div className="grow stack">
            <div className="eyebrow">
              <Target size={16} aria-hidden="true" /> Daily challenge ·
              interactive quiz
            </div>
            <h2>Daily challenge — {lesson.name}</h2>
            <small>
              {today ? "Completed today" : "A new exercise each day"} ·{" "}
              {p.passed.length} quiz passes recorded
            </small>
          </div>
          <a className="sub" href={"#lesson/" + lessonRoute(lesson.id)}>
            Open daily lesson
          </a>
        </div>
        <Exercise
          lesson={lesson}
          pass={() => pass(lesson.id)}
          passed={today}
          attempt={(ok) => attempt?.(lesson.id, ok)}
        />
      </section>

      <Review p={p} />
      <a className="link" href={"#lesson/" + lessonRoute(lesson.id)}>
        Review this lesson
      </a>

      <section
        className="panel padded stack challengeNext"
        aria-label="Next challenges"
      >
        <div className="flex wrap">
          <div className="grow stack">
            <div className="eyebrow">
              <Compass size={16} aria-hidden="true" /> Next challenge ·{" "}
              {focusModule.phaseTitle} phase
            </div>
            <h2>{focusStep ? focusStep.label : "All module steps complete"}</h2>
            <small>
              {focusStep
                ? (stepKind[focusStep.kind] ?? focusStep.kind) +
                  " · " +
                  focusModule.title +
                  " · " +
                  focusProgress.percent +
                  "% of this module complete"
                : "Modules, lessons, labs, projects, gates, capstone and portfolio checks are done. Finish with the optional final exam or review your certificate."}
            </small>
          </div>
          <a className="primary" href={focusStep?.href ?? "#exam"}>
            <Flag size={15} aria-hidden="true" />{" "}
            {focusStep ? "Continue challenge" : "Open final exam"}
          </a>
        </div>
        <div className="progress">
          <div style={{ width: focusProgress.percent + "%" }} />
        </div>
        <small className="challengeMeta">
          Module {focusModule.number} of {modules.length} · {focusProgress.done}
          /{focusProgress.total} required steps complete
        </small>
        <div className="challengeGrid">
          {cards.map((card) => (
            <article
              className={
                "panel padded stack challengeCard" + (card.done ? " done" : "")
              }
              key={card.label}
            >
              <div className="eyebrow">
                {card.icon} {card.label}
              </div>
              <strong>{card.title}</strong>
              <small>{card.detail}</small>
              <a className="link" href={card.href}>
                {card.action} <ChevronRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        className="panel padded stack challengeGuided"
        aria-label="Daily guided practice challenge"
      >
        <div className="flex wrap">
          <div className="grow stack">
            <div className="eyebrow">
              <ClipboardCheck size={16} aria-hidden="true" /> Daily guided
              practice
            </div>
            <h2>Guided practice — {guided.name}</h2>
            <small>
              {guided.moduleTitle} · {guided.tier} tier · {guided.time} min ·{" "}
              {guidedSolved
                ? "Practice evidence recorded"
                : "Tick every acceptance criterion to record evidence"}
            </small>
          </div>
          <a className="sub" href={"#lesson/" + lessonRoute(guided.id)}>
            Open guided lesson <ChevronRight size={14} aria-hidden="true" />
          </a>
        </div>
        <p>
          <InlineCode text={guided.practice.task} />
        </p>
        <div className="challengeGuidedMeta">
          <span>{guidedCriteria.length} acceptance criteria</span>
          <span>{guided.assessment.evidence.length} evidence items</span>
          <span>{guided.interviewQuestions.length} interview prompts</span>
        </div>
        <GuidedPractice
          lesson={guided}
          solved={guidedSolved}
          onSolved={() => solvePractice?.(guided.id)}
        />
      </section>

      <section className="stack challengeAwards">
        <div>
          <h2>Achievements</h2>
          <small>
            Legacy milestones and curriculum awards update automatically from
            local progress.
          </small>
        </div>
        <div className="cards pair">
          {awards.map(([name, won]) => (
            <div className="panel flex padded" key={name}>
              <Award className={won ? "purple" : ""} />
              <strong className="grow">{name}</strong>
              <small>{won ? "Earned" : "Locked"}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="stack challengeQuizLinks">
        <div>
          <h2>Interactive lesson quizzes</h2>
          <small>
            Legacy interactive lessons keep their original quizzes; guided
            lessons use the daily guided practice above.
          </small>
        </div>
        <div className="flex wrap">
          {lessons
            .filter((lesson) => !lesson.guided)
            .map((lesson) => (
              <a
                className="sub"
                key={lesson.id}
                href={"#lesson/" + lessonRoute(lesson.id)}
              >
                {p.passed.includes(lesson.id) && <Check />}
                {lesson.name}
              </a>
            ))}
        </div>
      </section>
    </div>
  );
}
