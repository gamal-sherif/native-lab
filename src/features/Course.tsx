import { TerminalContext } from "../app/TerminalChoice";
import { Language } from "../locales/Translation";
import { tr } from "../locales/ui";
import { lessonRoute } from "../content/v7/catalog";
import { lessonCode } from "../content/catalog";
import {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Clock3,
  Flag,
  Gauge,
  GraduationCap,
  Play,
  Printer,
  RotateCcw,
  Smartphone,
} from "lucide-react";
import {
  byId,
  capstone,
  capstoneChecks,
  capstoneIds,
  coursePhases,
  deviceLabs,
  formatMinutes,
  labIds,
  lessons,
  masteryGates,
  moduleProjects,
  modules,
  portfolio,
  portfolioItems,
  projectIds,
  requiredLessons,
  stageById,
  gateIds,
  type DeviceLab,
  type Stage,
} from "../content/catalog";
import {
  courseSummary,
  gateComplete,
  labComplete,
  lessonComplete,
  lessonPracticeComplete,
  moduleProgress,
  nextModuleStep,
  portfolioItemComplete,
  projectComplete,
  quizPassed,
} from "../content/v7/requirements";
import { InlineCode } from "../components/InlineCode";
import { LessonIllustration } from "../components/illustrations/LessonIllustration";
import { authoredLessonFor } from "../content/authored/registry";
import interCertificateFont from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?inline";
import plexArabicCertificateFont from "@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-600-normal.woff2?inline";

const CERT_FONT_STACK =
  "'Inter Variable', 'IBM Plex Sans Arabic', Arial, sans-serif";
const CERT_FONT_FACES =
  '@font-face{font-family:"Inter Variable";font-style:normal;font-weight:100 900;src:url("' +
  interCertificateFont +
  '") format("woff2");}' +
  '@font-face{font-family:"IBM Plex Sans Arabic";font-style:normal;font-weight:600;src:url("' +
  plexArabicCertificateFont +
  '") format("woff2");}';
import {
  certificateCriteria,
  formatCertificateDate,
  makeCertificate,
  normaliseLearnerName,
  validLearnerName,
} from "../engines/certificate";
import {
  EXAM_MINUTES,
  EXAM_PASS_PERCENT,
  EXAM_SIZE,
  examCoverage,
  examSourceLabel,
  formatExamTime,
  makeExam,
  scoreExam,
  type ExamQuestion,
  type ExamResult,
} from "../engines/exam";
import type { CertificateRecord, Progress } from "../storage/progress";

export type ProgressPatch = Partial<Progress>;

export function NameEditor({
  name,
  locked,
  onSave,
}: {
  name: string;
  locked?: boolean;
  onSave: (name: string) => void;
  /** Kept for API compatibility; names are now saved explicitly after Edit. */
  autoSave?: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const lastSaved = useRef(name);
  useEffect(() => {
    if (name !== lastSaved.current) {
      lastSaved.current = name;
      if (!editing) setValue(name);
    }
  }, [name, editing]);
  useEffect(() => {
    if (!locked) return;
    setEditing(false);
    setValue(name);
    setMessage("");
    setError("");
  }, [locked, name]);
  useEffect(() => {
    if (!editing) return;
    const input = inputRef.current;
    if (input) {
      input.focus();
      input.select();
      input.scrollIntoView?.({ block: "nearest" });
    }
  }, [editing]);
  const clean = normaliseLearnerName(value);
  const valid = validLearnerName(value);
  const dirty = clean !== name;
  const displayName = name.trim() || "Your name";
  function startEditing() {
    if (locked) return;
    setValue(name);
    setMessage("");
    setError("");
    setEditing(true);
  }
  function cancelEditing() {
    setValue(name);
    setMessage("");
    setError("");
    setEditing(false);
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (locked) return;
    if (!valid) {
      setError("Enter the name that should appear on your certificate.");
      return;
    }
    if (!dirty) {
      setEditing(false);
      setMessage("No changes to save.");
      return;
    }
    onSave(clean);
    lastSaved.current = clean;
    setValue(clean);
    setMessage("Saved on this device.");
    setError("");
    setEditing(false);
  }
  if (!editing) {
    return (
      <div className="stack nameEditor nameEditorView">
        <div className="namePreviewWrap">
          <small>
            {locked ? "Certificate name · locked" : "Certificate name"}
          </small>
          <div className="certName namePreview" dir="auto">
            {displayName}
          </div>
        </div>
        <div className="flex wrap nameEditorActions nameEditorViewActions">
          {!locked && (
            <button
              type="button"
              className="sub nameEditBtn"
              onClick={startEditing}
            >
              Edit name
            </button>
          )}
          <small role="status" className={message ? "success" : undefined}>
            {locked
              ? "This name is frozen on the issued certificate."
              : message ||
                "This exact name appears on your completion certificate."}
          </small>
        </div>
      </div>
    );
  }
  return (
    <form
      className="stack nameEditor nameEditorEditing"
      onSubmit={submit}
      noValidate
    >
      <div className="namePreviewWrap">
        <small>Certificate name preview</small>
        <div className="certName namePreview" dir="auto">
          {clean || "Your name"}
        </div>
      </div>
      <label>
        Name on certificate
        <input
          ref={inputRef}
          aria-label="Name for certificate"
          value={value}
          maxLength={80}
          autoComplete="name"
          spellCheck={false}
          placeholder="Type your full name"
          onChange={(e) => {
            setValue(e.target.value);
            setMessage("");
            setError("");
          }}
        />
      </label>
      <div className="flex wrap nameEditorActions">
        <button className="primary" type="submit" disabled={!valid || !dirty}>
          Save name
        </button>
        <button className="sub" type="button" onClick={cancelEditing}>
          Cancel
        </button>
        <small role="status" className={error ? "danger" : undefined}>
          {error ||
            (dirty
              ? "Unsaved changes — press Enter or Save name."
              : "No changes yet.")}
        </small>
      </div>
      <small>
        Spaces are trimmed when saving. You can edit this until you issue the
        certificate.
      </small>
    </form>
  );
}

export { Onboarding } from "./Onboarding";
export { currentStage, stageSummary } from "../engines/stageProgress";
import { currentStage } from "../engines/stageProgress";

function toggleId(list: string[] | undefined, id: string) {
  const current = list ?? [];
  return current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
}

function LabCard({
  lab,
  done,
  toggle,
}: {
  lab: DeviceLab;
  done: boolean;
  toggle: () => void;
}) {
  return (
    <article
      className={
        "panel padded stack labCard v7LabCard" + (done ? " complete" : "")
      }
    >
      <div className="flex wrap">
        <span className="v7CardIcon" aria-hidden="true">
          <Smartphone size={18} />
        </span>
        <div className="grow">
          <small>
            {lab.moduleId} · {lab.tier} ·{" "}
            {lab.required ? "Required" : "Optional"} · {lab.time}
          </small>
          <h3>{lab.title}</h3>
        </div>
        {done && (
          <small className="success">
            <Check size={14} aria-hidden="true" /> Complete
          </small>
        )}
      </div>
      <p>{lab.objective}</p>
      {lab.deliverables.length > 0 && (
        <div className="stack v7LabList">
          <small>Deliverables</small>
          <ul className="plainList">
            {lab.deliverables.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {lab.acceptanceCriteria.length > 0 && (
        <div className="stack v7LabList">
          <small>Acceptance criteria</small>
          <ul className="plainList">
            {lab.acceptanceCriteria.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>
                  <InlineCode text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <label className="checkRow">
        <input
          type="checkbox"
          checked={done}
          onChange={toggle}
          aria-label={"Mark device lab complete: " + lab.title}
        />
        <span>
          I completed this lab on a real Android device and recorded the
          required evidence.
        </span>
      </label>
    </article>
  );
}

export function PortfolioChecklist({
  p,
  update,
}: {
  p: Progress;
  update: (patch: ProgressPatch) => void;
}) {
  const doneCount = portfolioItems.filter((item) =>
    portfolioItemComplete(p, item.id),
  ).length;
  return (
    <div className="stack v7Portfolio">
      <div className="flex wrap">
        <div className="grow">
          <small>
            Independent portfolio project ·{" "}
            {formatMinutes(portfolio.estimatedMinutes)} · {portfolio.tier}
          </small>
          <h3>{portfolio.title}</h3>
        </div>
        <small className={doneCount === portfolioItems.length ? "success" : ""}>
          {doneCount}/{portfolioItems.length} checked
        </small>
      </div>
      <p>
        Choose a domain different from task management, build an original
        Android app and collect the deliverables and evidence below.
      </p>
      {portfolio.domainSuggestions.length > 0 && (
        <small>Domain ideas: {portfolio.domainSuggestions.join(" · ")}</small>
      )}
      <div className="v7PortfolioGrid">
        {portfolioItems.map((item) => {
          const done = portfolioItemComplete(p, item.id);
          return (
            <label className="checkRow v7PortfolioItem" key={item.id}>
              <input
                type="checkbox"
                checked={done}
                onChange={() =>
                  update({ portfolio: toggleId(p.portfolio, item.id) })
                }
                aria-label={item.label}
              />
              <span className="grow">
                <strong>{item.label}</strong>
                <small>
                  {item.group === "deliverable"
                    ? "Deliverable"
                    : "Acceptance criterion"}
                </small>
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function CapstoneWorkbench({
  p,
  update,
}: {
  p: Progress;
  update: (patch: ProgressPatch) => void;
}) {
  const doneCount = capstoneIds.filter((id) =>
    (p.capstone ?? []).includes(id),
  ).length;
  return (
    <section className="panel padded stack v7Capstone">
      <div className="flex wrap">
        <div className="grow">
          <div className="eyebrow">
            <Award size={16} /> Capstone project
          </div>
          <h2>{capstone.title}</h2>
          <small>
            {formatMinutes(capstone.estimatedMinutes)} · {capstone.tier} ·{" "}
            {capstone.checks.length} checks · includes the independent portfolio
            project
          </small>
        </div>
        <a className="sub" href="#projects/portfolio-independent">
          Open portfolio project
        </a>
      </div>
      <p>
        Build the Professional Task Manager Android app from your module
        projects and labs, then complete an independent portfolio app in a
        different domain. Check each requirement after you verify it.
      </p>
      <div className="v7MilestoneGrid">
        {capstone.milestones.map((milestone, index) => (
          <div className="v7Milestone" key={milestone}>
            <strong>
              {index + 1}. {milestone}
            </strong>
            <small>
              {capstone.milestonePlan[index]
                ? formatMinutes(capstone.milestonePlan[index].estimatedMinutes)
                : ""}
            </small>
          </div>
        ))}
      </div>
      <h3>
        Capstone checklist · {doneCount}/{capstoneIds.length}
      </h3>
      <div className="v7CapstoneList">
        {capstoneChecks.map((check) => {
          const done = (p.capstone ?? []).includes(check.id);
          return (
            <label className="checkRow v7CheckRow" key={check.id}>
              <input
                type="checkbox"
                checked={done}
                onChange={() =>
                  update({ capstone: toggleId(p.capstone, check.id) })
                }
                aria-label={check.title}
              />
              <span className="grow">
                <strong>{check.title}</strong>
                <small>
                  {check.id} · {check.required ? "Required" : "Optional"}
                </small>
              </span>
            </label>
          );
        })}
      </div>
      <PortfolioChecklist p={p} update={update} />
    </section>
  );
}

function StageDetail({
  stage,
  p,
  update,
}: {
  stage: Stage;
  p: Progress;
  update: (patch: ProgressPatch) => void;
}) {
  const info = moduleProgress(p, stage);
  const moduleLessons = stage.lessons;
  const labs = stage.deviceLabs;
  const index = modules.findIndex((item) => item.id === stage.id);
  const next = modules[index + 1];
  const project = stage.moduleProject;
  const gate = stage.gate;
  const prereqNames = stage.prerequisites.map((id) => ({
    id,
    name: stageById(id)?.title ?? byId(id)?.name ?? id,
  }));
  const nextStep = nextModuleStep(p, stage);
  return (
    <div className="stack stageDetail v7ModuleDetail">
      <a className="link" href="#path">
        ← All modules
      </a>
      <section className="panel padded stack">
        <div className="flex wrap">
          <div className="grow">
            <small>
              Module {stage.number} of {modules.length} · {stage.phaseTitle} ·{" "}
              {info.complete ? "Complete" : info.percent + "% complete"}
            </small>
            <h1>{stage.title}</h1>
          </div>
          {info.complete && <small className="success">Module complete</small>}
        </div>
        <p>
          <InlineCode text={stage.intro} />
        </p>
        <div className="progress">
          <div style={{ width: info.percent + "%" }} />
        </div>
        <div className="lessonMetaRow">
          <span>{formatMinutes(stage.estimatedMinutes)}</span>
          {moduleLessons.length > 0 && (
            <span>{moduleLessons.length} lessons</span>
          )}
          {labs.length > 0 && <span>{labs.length} device labs</span>}
          {project && <span>Module project</span>}
          {gate && <span>Mastery gate</span>}
        </div>
        {prereqNames.length > 0 && (
          <div className="flex wrap v7Prereqs">
            <small>Builds on</small>
            {prereqNames.map((item) => (
              <a
                key={item.id}
                className="link"
                href={
                  stageById(item.id)
                    ? "#path/" + item.id
                    : "#lesson/" + lessonRoute(item.id)
                }
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
        {stage.outcomesAll.length > 0 && (
          <>
            <h3>What you build and prove</h3>
            <ul className="plainList v7OutcomeList">
              {stage.outcomesAll.slice(0, 8).map((outcome, i) => (
                <li key={i}>
                  <Check size={14} aria-hidden="true" />
                  <span>
                    <InlineCode text={outcome} />
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        {nextStep && (
          <div className="flex wrap">
            <a className="primary" href={nextStep.href}>
              Continue: {nextStep.label} <ChevronRight size={15} />
            </a>
          </div>
        )}
      </section>
      {moduleLessons.length > 0 && (
        <section className="panel padded stack">
          <div className="flex wrap">
            <h3 className="grow">Lessons in roadmap order</h3>
            <small>
              {info.requiredLessonsDone}/{info.requiredLessonTotal} required
              lessons · {info.requiredPracticeDone}/{info.requiredLessonTotal}{" "}
              practice complete
            </small>
          </div>
          <div className="stageLessonList">
            {moduleLessons.map((lesson) => {
              const done = lessonComplete(p, lesson);
              const practiced = lessonPracticeComplete(p, lesson);
              const quiz = quizPassed(p, lesson);
              const partial = !done && (practiced || quiz);
              return (
                <a
                  key={lesson.id}
                  href={"#lesson/" + lessonRoute(lesson.id)}
                  className={"stageLessonRow" + (done ? " complete" : "")}
                >
                  <span
                    className={
                      done ? "success" : partial ? "stepDot partial" : "stepDot"
                    }
                  >
                    {done ? <Check /> : <Circle />}
                  </span>
                  <span className="grow">
                    <strong>
                      <span
                        className="lessonCode"
                        data-code={lessonCode(lesson)}
                      />
                      <InlineCode text={lesson.name} />
                    </strong>
                    <small>
                      {lesson.order}. {lesson.time} min ·{" "}
                      {authoredLessonFor(lesson.id)
                        ? "Authored lesson"
                        : lesson.guided
                          ? "Case study"
                          : "Interactive lesson"}{" "}
                      · {lesson.required ? lesson.tier : "optional advanced"} ·{" "}
                      {(quiz ? "quiz passed" : "quiz open") +
                        " · " +
                        (practiced ? "practice complete" : "practice open")}
                    </small>
                  </span>
                  <ChevronRight />
                </a>
              );
            })}
          </div>
          <small>
            Use the lesson checks to measure recall. Record project evidence
            separately after testing your work.
          </small>
        </section>
      )}
      {labs.length > 0 && (
        <div className="stack">
          <h2>Android device labs</h2>
          <small>
            Run each deliverable on a real Android phone (Expo Go or a
            development build) and tick the self-check after recording evidence.
          </small>
          {labs.map((lab) => (
            <LabCard
              key={lab.id}
              lab={lab}
              done={labComplete(p, lab)}
              toggle={() => update({ labs: toggleId(p.labs, lab.id) })}
            />
          ))}
        </div>
      )}
      {project && (
        <section className="panel padded stack v7ProjectCard">
          <div className="flex wrap">
            <div className="grow">
              <small>
                Module project · {project.time} · {project.tier} · required
              </small>
              <h3>{project.title}</h3>
            </div>
            {projectComplete(p, project) && (
              <small className="success">
                <Check size={14} aria-hidden="true" /> Complete
              </small>
            )}
          </div>
          {project.deliverables.length > 0 && (
            <>
              <h4>Deliverables</h4>
              <ul className="plainList">
                {project.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {project.acceptanceCriteria.length > 0 && (
            <>
              <h4>Acceptance criteria</h4>
              <ul className="plainList">
                {project.acceptanceCriteria.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>
                      <InlineCode text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <label className="checkRow">
            <input
              type="checkbox"
              checked={projectComplete(p, project)}
              onChange={() =>
                update({
                  moduleProjects: toggleId(p.moduleProjects, project.id),
                })
              }
              aria-label={"Mark module project complete: " + project.title}
            />
            <span>
              Mark this module project complete after verifying every acceptance
              criterion.
            </span>
          </label>
        </section>
      )}
      {stage.id === "m12" && <CapstoneWorkbench p={p} update={update} />}
      {gate && (
        <section className="panel padded stack v7GateCard">
          <div className="flex wrap">
            <div className="grow">
              <small>Mastery gate · {gate.estimatedMinutes} min</small>
              <h3>Mastery gate: {stage.title}</h3>
            </div>
            {gateComplete(p, gate) && (
              <small className="success">
                <Check size={14} aria-hidden="true" /> Passed
              </small>
            )}
          </div>
          <ul className="plainList">
            {gate.criteria.map((criterion) => (
              <li key={criterion}>
                <Check size={14} aria-hidden="true" />
                <span>{criterion}</span>
              </li>
            ))}
          </ul>
          <label className="checkRow">
            <input
              type="checkbox"
              checked={gateComplete(p, gate)}
              onChange={() =>
                update({ masteryGates: toggleId(p.masteryGates, gate.id) })
              }
              aria-label={"Mark mastery gate passed: " + gate.id}
            />
            <span>
              I passed this gate: the project was accepted, I explained my
              decisions without notes and completed a small independent change.
            </span>
          </label>
        </section>
      )}
      <div className="flex wrap">
        {next ? (
          <a className="primary" href={"#path/" + next.id}>
            Next module: {next.title} <ChevronRight />
          </a>
        ) : (
          <a className="primary" href="#certificate">
            Review certificate checklist <ChevronRight />
          </a>
        )}
        <a className="sub" href={"#roadmap/" + stage.id}>
          Open on Roadmap
        </a>
        <a className="sub" href="#projects">
          Module projects
        </a>
      </div>
    </div>
  );
}

const studyLoop: [string, string][] = [
  [
    "Learn every lesson in order",
    "Work through interactive lessons with quizzes and code practice, fully authored lessons with six tabs and labs, and debugging cases with evidence rubrics and official references.",
  ],
  [
    "Build with labs and module projects",
    "Complete each Android device lab and module project, recording the evidence listed in its acceptance criteria.",
  ],
  [
    "Prove mastery at the gates",
    "Pass each mastery gate by explaining decisions and completing a small independent change, then finish the capstone and portfolio project.",
  ],
  [
    "Certify and back up",
    "Meet every certificate requirement, issue your certificate, and export a workspace backup from Settings.",
  ],
];

export function StudyPath({
  stageId,
  p,
  update,
}: {
  stageId?: string;
  p: Progress;
  update: (patch: ProgressPatch) => void;
}) {
  const selected = stageById(stageId);
  if (selected) return <StageDetail stage={selected} p={p} update={update} />;
  const next = currentStage(p);
  const complete = modules.filter(
    (mod) => moduleProgress(p, mod).complete,
  ).length;
  const summary = courseSummary(p, modules, {
    labs: deviceLabs,
    projects: moduleProjects,
    gates: masteryGates,
    checkIds: capstoneIds,
  });
  const totalLessons = lessons.length;
  const totalMinutes = modules.reduce(
    (sum, mod) => sum + mod.estimatedMinutes,
    0,
  );
  const nextStep = nextModuleStep(p, next);
  return (
    <div className="stack studyPath">
      <section className="panel padded stack pathHero">
        <div className="flex wrap pathHeroTop">
          <div className="grow stack pathHeroCopy">
            <div className="eyebrow">
              <GraduationCap /> Study path · curriculum
            </div>
            <h1>From first line of code to your own Android app</h1>
            <p>
              The complete blueprint: three phases, fifteen modules and all{" "}
              {totalLessons} lessons in roadmap order. Read what each module
              teaches, open its lesson sequence, device labs, module project and
              mastery gate, then track progress on the Roadmap.
            </p>
            <div className="flex wrap">
              <a className="primary" href={"#path/" + next.id}>
                {complete === 0 ? "Start with" : "Continue with"} {next.title}{" "}
                <ChevronRight size={15} aria-hidden="true" />
              </a>
              {nextStep && (
                <a className="sub" href={nextStep.href}>
                  Next up: {nextStep.label}
                </a>
              )}
              <a className="sub" href="#roadmap">
                Open Roadmap
              </a>
              <a className="sub" href="#certificate">
                <GraduationCap size={15} aria-hidden="true" /> Certificate
              </a>
            </div>
          </div>
          <aside className="pathPlanCard" aria-label="Course blueprint">
            <small>Course blueprint</small>
            <div className="pathPlanGrid">
              <div>
                <strong>{coursePhases.length}</strong>
                <small>phases</small>
              </div>
              <div>
                <strong>{modules.length}</strong>
                <small>modules</small>
              </div>
              <div>
                <strong>{totalLessons}</strong>
                <small>lessons in order</small>
              </div>
              <div>
                <strong>{Math.round(totalMinutes / 60)}h</strong>
                <small>estimated time</small>
              </div>
            </div>
            <small className="pathPlanFlow">
              {coursePhases.map((phase) => phase.title).join(" → ")}
            </small>
            <small>
              {summary.requiredLessonsTotal} required lessons ·{" "}
              {summary.optionalLessonsTotal} optional advanced ·{" "}
              {deviceLabs.length} labs · {moduleProjects.length} projects
            </small>
          </aside>
        </div>
      </section>

      {coursePhases.map((phase, phaseIndex) => (
        <section
          className="stack pathPhase"
          key={phase.id}
          aria-labelledby={"path-phase-" + phase.id}
        >
          <div className="pathPhaseHead">
            <span className="pathPhaseIndex" aria-hidden="true">
              {String(phaseIndex + 1).padStart(2, "0")}
            </span>
            <div className="pathPhaseCopy">
              <h2 id={"path-phase-" + phase.id}>{phase.title}</h2>
              <small>{phase.description}</small>
            </div>
            <a
              className="link pathPhaseRoadmap"
              href={"#roadmap/" + phase.moduleIds[0]}
            >
              View phase on roadmap →
            </a>
          </div>
          <div className="stageGrid">
            {phase.moduleIds.map((id) => {
              const stage = stageById(id);
              if (!stage) return null;
              const info = moduleProgress(p, stage);
              const stageLessons = stage.lessons;
              const isCurrent = stage.id === next.id && !info.complete;
              return (
                <article
                  className={
                    "panel padded stack stageCard" +
                    (info.complete ? " complete" : "") +
                    (isCurrent ? " current" : "")
                  }
                  key={stage.id}
                  onClick={(e) => {
                    if (
                      (e.target as Element).closest(
                        "a, button, summary, details",
                      )
                    )
                      return;
                    window.location.hash = "#path/" + stage.id;
                  }}
                >
                  <div className="stageCardTop">
                    <div className="stageCardLead">
                      <span className="stageNumber" aria-hidden="true">
                        {stage.number}
                      </span>
                      <div className="grow stageCardTitleWrap">
                        <div className="stageCardKicker">
                          <small className="stageShort">
                            {stage.phaseTitle} · module {stage.number} of{" "}
                            {modules.length}
                          </small>
                          <small
                            className={
                              "stageState" +
                              (info.complete
                                ? " complete"
                                : isCurrent
                                  ? " current"
                                  : "")
                            }
                          >
                            {info.complete
                              ? "Complete"
                              : isCurrent
                                ? "Current"
                                : info.done > 0
                                  ? "In progress"
                                  : "Not started"}
                          </small>
                        </div>
                        <h3>
                          <a
                            href={"#path/" + stage.id}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {stage.title}
                          </a>
                        </h3>
                      </div>
                    </div>
                    {stageLessons[0] && (
                      <div className="stageCardThumb" aria-hidden="true">
                        <LessonIllustration
                          lesson={stageLessons[0]}
                          decorative
                        />
                      </div>
                    )}
                  </div>
                  <p className="stageIntro">
                    <InlineCode text={stage.intro} />
                  </p>
                  <ul className="stageOutcomeList">
                    {stage.outcomesAll.slice(0, 3).map((outcome) => (
                      <li key={outcome}>
                        <Check size={14} aria-hidden="true" />
                        <span>
                          <InlineCode text={outcome} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {stageLessons.length > 0 ? (
                    <details
                      className="stageLessonDetails"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <summary>
                        <span>Lesson sequence</span>
                        <small>
                          {stageLessons.length} lessons ·{" "}
                          {formatMinutes(stage.estimatedMinutes)}
                        </small>
                      </summary>
                      <ol className="stageLessonSequence">
                        {stageLessons.map((lesson) => {
                          const done = lessonComplete(p, lesson);
                          const practiced = lessonPracticeComplete(p, lesson);
                          const quiz = quizPassed(p, lesson);
                          const partial = !done && (practiced || quiz);
                          return (
                            <li key={lesson.id}>
                              <a href={"#lesson/" + lessonRoute(lesson.id)}>
                                <span
                                  className={
                                    "stageLessonDot" +
                                    (done ? " met" : partial ? " partial" : "")
                                  }
                                  aria-hidden="true"
                                />
                                <span className="grow">
                                  <strong>
                                    <span
                                      className="lessonCode"
                                      data-code={lessonCode(lesson)}
                                    />
                                    <InlineCode text={lesson.name} />
                                  </strong>
                                  <small>
                                    {lesson.time} min ·{" "}
                                    {authoredLessonFor(lesson.id)
                                      ? "authored · practice " +
                                        (practiced ? "complete" : "open")
                                      : lesson.guided
                                        ? "guided · practice " +
                                          (practiced ? "complete" : "open")
                                        : "interactive · quiz " +
                                          (quiz ? "passed" : "open") +
                                          " · practice " +
                                          (practiced ? "complete" : "open")}
                                  </small>
                                </span>
                              </a>
                            </li>
                          );
                        })}
                      </ol>
                    </details>
                  ) : (
                    <div className="stageIncludesList">
                      <small>Includes</small>
                      <span>
                        {capstone.title} · independent portfolio · mastery gate
                      </span>
                    </div>
                  )}
                  <div className="stageCardFoot">
                    <div className="stageCardMeta">
                      <span>
                        <Clock3 size={14} aria-hidden="true" />
                        {formatMinutes(stage.estimatedMinutes)}
                      </span>
                      {stageLessons.length > 0 && (
                        <span>
                          <Check size={14} aria-hidden="true" />
                          {stageLessons.length} lessons
                        </span>
                      )}
                      {stage.deviceLabs.length > 0 && (
                        <span>
                          <Smartphone size={14} aria-hidden="true" />
                          {stage.deviceLabs.length} device{" "}
                          {stage.deviceLabs.length === 1 ? "lab" : "labs"}
                        </span>
                      )}
                      {stage.moduleProject && (
                        <span>
                          <ClipboardCheck size={14} aria-hidden="true" />
                          Module project
                        </span>
                      )}
                      {stage.id === "m12" && (
                        <span>
                          <Award size={14} aria-hidden="true" />
                          {capstoneIds.length} capstone checks
                        </span>
                      )}
                    </div>
                    <div className="stageCardActions">
                      <a
                        className="sub stageOpenStage"
                        href={"#path/" + stage.id}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Open module
                        <ChevronRight size={15} aria-hidden="true" />
                      </a>
                      <a
                        className="link stageRoadmapLink"
                        href={"#roadmap/" + stage.id}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Roadmap node
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section className="panel padded stack pathLoop">
        <div className="sectionHead">
          <h2>How the course works</h2>
          <small>Four moves repeat across the curriculum</small>
        </div>
        <div className="pathLoopGrid">
          {studyLoop.map(([title, text], i) => (
            <div className="pathLoopStep" key={title}>
              <span className="pathLoopNumber" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <small>
          {deviceLabs.length} Android device labs · {moduleProjects.length}{" "}
          module projects · {masteryGates.length} mastery gates ·{" "}
          {portfolioItems.length} portfolio checks in the certificate criteria.
        </small>
      </section>
    </div>
  );
}

type ActiveExam = {
  paper: ExamQuestion[];
  given: Record<string, string>;
  index: number;
  startedAt: number;
  flagged: string[];
};
const activeExamKey = "lab-exam:active";
function loadActiveExam(): ActiveExam | null {
  try {
    const raw = localStorage.getItem(activeExamKey);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (
      !data ||
      !Array.isArray(data.paper) ||
      data.paper.length !== EXAM_SIZE ||
      !data.paper.every(
        (q: ExamQuestion) =>
          q &&
          typeof q.id === "string" &&
          typeof q.prompt === "string" &&
          Array.isArray(q.options) &&
          typeof q.correct === "string" &&
          q.options.includes(q.correct),
      ) ||
      !data.given ||
      Array.isArray(data.given) ||
      typeof data.given !== "object" ||
      !Object.values(data.given).every((x) => typeof x === "string") ||
      !Number.isInteger(data.index) ||
      data.index < 0 ||
      data.index >= data.paper.length ||
      typeof data.startedAt !== "number" ||
      !Number.isFinite(data.startedAt) ||
      (data.flagged !== undefined &&
        (!Array.isArray(data.flagged) ||
          !data.flagged.every((x: unknown) => typeof x === "string")))
    ) {
      localStorage.removeItem(activeExamKey);
      return null;
    }
    const left =
      EXAM_MINUTES * 60 - Math.floor((Date.now() - data.startedAt) / 1000);
    if (left <= 0) {
      localStorage.removeItem(activeExamKey);
      return null;
    }
    const ids = new Set(data.paper.map((q: ExamQuestion) => q.id));
    return {
      paper: data.paper,
      given: data.given,
      index: data.index,
      startedAt: data.startedAt,
      flagged: Array.isArray(data.flagged)
        ? data.flagged.filter((id: string) => ids.has(id))
        : [],
    };
  } catch {
    return null;
  }
}

export function ExamPage({
  p,
  recordExam,
}: {
  p: Progress;
  recordExam: (result: { percent: number; passed: boolean }) => void;
}) {
  const language = useContext(Language);
  const t = (en: string, ar: string) => tr(language, en, ar);
  const terminal = useContext(TerminalContext);
  const [initial] = useState(() => loadActiveExam());
  const [phase, setPhase] = useState<"intro" | "running" | "review">(
    initial ? "running" : "intro",
  );
  const [paper, setPaper] = useState<ExamQuestion[]>(initial?.paper ?? []);
  const [given, setGiven] = useState<Record<string, string>>(
    initial?.given ?? {},
  );
  const [index, setIndex] = useState(initial?.index ?? 0);
  const [startedAt, setStartedAt] = useState(initial?.startedAt ?? 0);
  const [flagged, setFlagged] = useState<string[]>(initial?.flagged ?? []);
  const [remaining, setRemaining] = useState(() =>
    initial
      ? Math.max(
          0,
          EXAM_MINUTES * 60 -
            Math.floor((Date.now() - initial.startedAt) / 1000),
        )
      : EXAM_MINUTES * 60,
  );
  const [result, setResult] = useState<ExamResult | null>(null);
  const submitted = useRef(false);
  const finish = useCallback(
    (finalGiven: Record<string, string> = given) => {
      if (submitted.current || !paper.length) return;
      submitted.current = true;
      const res = scoreExam(paper, finalGiven);
      setResult(res);
      setPhase("review");
      setRemaining(0);
      try {
        localStorage.removeItem(activeExamKey);
      } catch {}
      recordExam({ percent: res.percent, passed: res.passed });
    },
    [given, paper, recordExam],
  );
  const finishRef = useRef(finish);
  finishRef.current = finish;
  useEffect(() => {
    if (phase !== "running") return;
    const tick = () => {
      const left = Math.max(
        0,
        EXAM_MINUTES * 60 - Math.floor((Date.now() - startedAt) / 1000),
      );
      setRemaining(left);
      if (left <= 0) finishRef.current();
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [phase, startedAt]);
  useEffect(() => {
    if (phase !== "running" || !paper.length) return;
    try {
      localStorage.setItem(
        activeExamKey,
        JSON.stringify({ paper, given, index, startedAt, flagged }),
      );
    } catch {}
  }, [phase, paper, given, index, startedAt, flagged]);
  useEffect(() => {
    if (phase !== "running") return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);
  function begin() {
    submitted.current = false;
    try {
      localStorage.removeItem(activeExamKey);
    } catch {}
    setPaper(makeExam(Math.random, terminal));
    setGiven({});
    setIndex(0);
    setFlagged([]);
    setStartedAt(Date.now());
    setRemaining(EXAM_MINUTES * 60);
    setResult(null);
    setPhase("running");
  }
  function submitNow() {
    if (phase !== "running") return;
    const unanswered = paper.length - Object.keys(given).length;
    if (
      unanswered > 0 &&
      !window.confirm(
        `You still have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Submit anyway?`,
      )
    )
      return;
    finish();
  }
  function toggleFlag(id: string) {
    setFlagged((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }
  if (phase === "intro") {
    const coverage = examCoverage();
    return (
      <div className="stack examPage">
        <section className="panel padded stack examIntro">
          <div className="eyebrow">
            <ClipboardCheck /> Final exam · Optional supplemental
          </div>
          <h1>
            {t(
              "Zero-to-Hero final exam",
              "الاختبار النهائي من الصفر إلى الاحتراف",
            )}
          </h1>
          <p>
            Answer {EXAM_SIZE} questions drawn from the legacy lesson quizzes,
            prediction drills, applied reviews and debugging cases. You have{" "}
            {EXAM_MINUTES} minutes and need {EXAM_PASS_PERCENT}% or higher to
            pass. Each retake uses a fresh randomized paper.
          </p>
          <div className="reviewMetrics">
            <div>
              <strong>{p.exam?.attempts ?? 0}</strong>
              <small>{t("Attempts", "المحاولات")}</small>
            </div>
            <div>
              <strong>{p.exam?.best ?? 0}%</strong>
              <small>{t("Best score", "أفضل نتيجة")}</small>
            </div>
            <div>
              <strong>
                {p.exam?.passed
                  ? t("Passed", "ناجح")
                  : t("Not passed", "لم ينجح")}
              </strong>
              <small>{t("Status", "الحالة")}</small>
            </div>
          </div>
          <div className="flex wrap">
            <button className="primary" onClick={begin}>
              <Play />{" "}
              {p.exam?.attempts
                ? t("Retake exam", "إعادة الاختبار")
                : t("Start exam", "ابدأ الاختبار")}
            </button>
            <a className="sub" href="#path/capstone">
              {t("Capstone guide", "دليل المشروع الختامي")}
            </a>
            <a className="sub" href="#certificate">
              {t("Certificate checklist", "قائمة متطلبات الشهادة")}
            </a>
          </div>
          <div className="examOptionalNote">
            <strong>
              {t("Optional supplemental practice.", "تمرين إضافي اختياري.")}
            </strong>{" "}
            The certificate is earned through required lessons, practice
            evidence, device labs, module projects, mastery gates, the capstone
            and the independent portfolio. The final exam is an extra cumulative
            check and does not gate the certificate.
          </div>
          <small>
            Automated, self-paced and offline. The exam is not proctored; your
            attempt history is stored in this browser.
          </small>
        </section>
        <section
          className="panel padded stack examBlueprint"
          aria-label={t("Exam blueprint", "مخطط الاختبار")}
        >
          <div className="flex wrap">
            <div className="grow">
              <div className="eyebrow">
                <Gauge size={16} aria-hidden="true" /> Exam blueprint ·
                curriculum-based
              </div>
              <h2>
                {t(
                  "What the " + EXAM_SIZE + " questions cover",
                  "ما تغطيه أسئلة الاختبار وعددها " + EXAM_SIZE,
                )}
              </h2>
              <small>
                Every paper samples round-robin across mapped topics and
                modules, so one attempt touches the whole curriculum.
              </small>
            </div>
            <small className="examPoolCount">
              {coverage.total} questions in the bank
            </small>
          </div>
          <div
            className="examBlueprintGrid"
            role="list"
            aria-label={t("Question bank coverage", "تغطية بنك الأسئلة")}
          >
            <span role="listitem">
              <strong>{coverage.quizzes}</strong>
              <small>{t("Core quizzes", "الاختبارات الأساسية")}</small>
            </span>
            <span role="listitem">
              <strong>{coverage.drills}</strong>
              <small>{t("Prediction drills", "تمارين التوقع")}</small>
            </span>
            <span role="listitem">
              <strong>{coverage.reviews}</strong>
              <small>
                {t("Applied review questions", "أسئلة المراجعة التطبيقية")}
              </small>
            </span>
            <span role="listitem">
              <strong>{coverage.cases}</strong>
              <small>{t("Debugging cases", "حالات تصحيح الأخطاء")}</small>
            </span>
          </div>
          <div className="flex wrap examBlueprintFoot">
            <small>
              {coverage.lessons} lessons · {coverage.modules} modules ·{" "}
              {coverage.phases} phases mapped
            </small>
            <small>
              Flag questions for review while you attempt the paper; results
              break down by phase and module.
            </small>
          </div>
        </section>
      </div>
    );
  }
  if (phase === "running") {
    const q = paper[index];
    const answered = Object.keys(given).length;
    if (!q)
      return (
        <div className="panel padded stack">
          <p>Preparing questions…</p>
        </div>
      );
    const isFlagged = flagged.includes(q.id);
    return (
      <div className="stack examPage">
        <section className="panel padded stack examShell">
          <div className="flex wrap">
            <strong className="grow">
              {t("Final exam", "الاختبار النهائي")}
            </strong>
            <span
              className="examTimer"
              role="timer"
              aria-label={t("Time remaining", "الوقت المتبقي")}
            >
              <Clock3 /> {formatExamTime(remaining)}
            </span>
            <small>
              {answered}/{paper.length} answered
              {flagged.length ? ` · ${flagged.length} flagged` : ""}
            </small>
          </div>
          <div className="progress">
            <div style={{ width: (100 * answered) / paper.length + "%" }} />
          </div>
          <div
            className="examGrid"
            aria-label={t("Question navigator", "التنقل بين الأسئلة")}
          >
            {paper.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={t("Question ", "السؤال ") + (i + 1)}
                aria-current={i === index ? "true" : undefined}
                title={
                  "Question " +
                  (i + 1) +
                  (flagged.includes(item.id) ? " · flagged for review" : "") +
                  (given[item.id] ? " · answered" : "")
                }
                className={
                  (i === index
                    ? "selected"
                    : given[item.id]
                      ? "sub answered"
                      : "sub") + (flagged.includes(item.id) ? " flagged" : "")
                }
                onClick={() => setIndex(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="examQuestion">
            <div className="flex wrap examQuestionMeta">
              <small>
                Question {index + 1} of {paper.length} — {q.topic}
              </small>
              <span className="tag examSourceTag">
                {examSourceLabel(q.source)}
              </span>
              {q.moduleId && q.moduleTitle && (
                <a className="tag examModuleTag" href={"#path/" + q.moduleId}>
                  {q.moduleTitle}
                </a>
              )}
              <button
                type="button"
                className={"sub examFlagButton" + (isFlagged ? " flagged" : "")}
                aria-pressed={isFlagged}
                onClick={() => toggleFlag(q.id)}
              >
                <Flag size={14} aria-hidden="true" />{" "}
                {isFlagged ? "Flagged for review" : "Flag for review"}
              </button>
            </div>
            <h2>
              <span className="examPrompt">
                <InlineCode text={q.prompt} />
              </span>
            </h2>
            <div className="stack examOptions">
              {q.options.map((option, i) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={given[q.id] === option}
                  className={
                    given[q.id] === option ? "selected answer" : "sub answer"
                  }
                  onClick={() => setGiven({ ...given, [q.id]: option })}
                >
                  {String.fromCharCode(65 + i)}. <InlineCode text={option} />
                </button>
              ))}
            </div>
          </div>
          <div className="flex wrap">
            <button
              className="sub"
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft /> {t("Previous", "السابق")}
            </button>
            <button
              className="sub"
              type="button"
              disabled={index === paper.length - 1}
              onClick={() => setIndex((i) => Math.min(paper.length - 1, i + 1))}
            >
              {t("Next", "التالي")} <ArrowRight />
            </button>
            <button className="primary" type="button" onClick={submitNow}>
              {t("Submit exam", "إرسال الاختبار")}
            </button>
          </div>
          <small>
            Progress is saved on this device. If you leave or refresh, reopen
            Final exam to resume the same paper; the timer keeps counting in
            real time. Flagged questions stay marked across resumes.
          </small>
        </section>
      </div>
    );
  }
  const res = result!;
  const flaggedSet = new Set(flagged);
  const weakModules = res.modules.filter(
    (mod) => mod.percent < EXAM_PASS_PERCENT,
  );
  return (
    <div className="stack examPage">
      <section
        className={
          "panel padded stack examResult " + (res.passed ? "passed" : "failed")
        }
      >
        <div className="eyebrow">
          <ClipboardCheck /> Final exam result · Optional supplemental
        </div>
        <h1>
          {res.passed
            ? t("You passed the final exam", "لقد اجتزت الاختبار النهائي")
            : t("Not passed yet", "لم تجتز الاختبار بعد")}
        </h1>
        <div className="reviewMetrics">
          <div>
            <strong>{res.percent}%</strong>
            <small>{t("Score", "النتيجة")}</small>
          </div>
          <div>
            <strong>{res.correct}</strong>
            <small>{t("Correct", "صحيح")}</small>
          </div>
          <div>
            <strong>{res.wrong}</strong>
            <small>{t("Incorrect", "خطأ")}</small>
          </div>
        </div>
        <p>
          {res.passed
            ? `You scored ${res.percent}%, above the ${EXAM_PASS_PERCENT}% pass mark. This optional exam result is saved with your attempt history; the certificate checklist tracks the required coursework separately.`
            : `The pass mark is ${EXAM_PASS_PERCENT}%. Review the explanations and weak modules below, revisit the linked lessons and retake with a fresh paper. The final exam is optional supplemental practice and does not block your certificate.`}
        </p>
        {flaggedSet.size > 0 && (
          <small className="examResultFlags">
            <Flag size={13} aria-hidden="true" /> You flagged {flaggedSet.size}{" "}
            question{flaggedSet.size === 1 ? "" : "s"} for review.
          </small>
        )}
        <div className="flex wrap">
          <button className="primary" type="button" onClick={begin}>
            <RotateCcw /> {t("Retake exam", "إعادة الاختبار")}
          </button>
          <a className="sub" href="#certificate">
            {t("Certificate checklist", "قائمة متطلبات الشهادة")}
          </a>
          <a className="sub" href="#path/capstone">
            {t("Capstone guide", "دليل المشروع الختامي")}
          </a>
        </div>
      </section>
      <section
        className="panel padded stack examBreakdown"
        aria-label={t("Exam result breakdown", "تفاصيل نتيجة الاختبار")}
      >
        <div className="flex wrap">
          <div className="grow">
            <h3>{t("Result by phase", "النتيجة حسب المرحلة")}</h3>
            <small>How this paper scored across the phases.</small>
          </div>
          <a className="sub" href="#roadmap">
            {t("Open roadmap", "افتح خارطة الطريق")}
          </a>
        </div>
        {res.phases.length > 0 ? (
          <div className="examPhaseGrid">
            {res.phases.map((phase) => (
              <article className="examPhaseCard" key={phase.id}>
                <div className="flex wrap">
                  <strong className="grow">{phase.title}</strong>
                  <small>
                    {phase.correct}/{phase.total} · {phase.percent}%
                  </small>
                </div>
                <div className="progress">
                  <div style={{ width: phase.percent + "%" }} />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <small>
            Phase mapping is added on new papers. Retake the exam for a phase
            breakdown.
          </small>
        )}
        <h3>Result by module</h3>
        {res.modules.length > 0 ? (
          <div className="examModuleList">
            {res.modules.map((mod) => (
              <div className="examModuleRow" key={mod.id}>
                <a className="link" href={"#path/" + mod.id}>
                  {mod.title}
                </a>
                <div className="progress">
                  <div style={{ width: mod.percent + "%" }} />
                </div>
                <small>
                  {mod.correct}/{mod.total} · {mod.percent}%
                </small>
              </div>
            ))}
          </div>
        ) : (
          <small>
            Module mapping is added on new papers. Retake the exam for a module
            breakdown.
          </small>
        )}
        {weakModules.length > 0 && (
          <div className="flex wrap examWeakModules">
            <small>Revisit next:</small>
            {weakModules.map((mod) => (
              <a className="sub" key={mod.id} href={"#path/" + mod.id}>
                {mod.title}
              </a>
            ))}
          </div>
        )}
      </section>
      <section className="panel padded stack">
        <h3>Review your answers</h3>
        {paper.map((q, i) => {
          const chosen = given[q.id];
          const ok = chosen === q.correct;
          const wasFlagged = flaggedSet.has(q.id);
          return (
            <article
              className={"examReviewItem " + (ok ? "ok" : "wrong")}
              key={q.id}
              data-flagged={wasFlagged ? "true" : undefined}
            >
              <div className="flex wrap">
                <strong className="grow">
                  {i + 1}.{" "}
                  <span className="examPrompt">
                    <InlineCode text={q.prompt} />
                  </span>
                </strong>
                <small className={ok ? "success" : "danger"}>
                  {ok ? "Correct" : "Incorrect"}
                </small>
              </div>
              <div className="flex wrap examReviewMeta">
                <span className="tag">{examSourceLabel(q.source)}</span>
                {q.moduleTitle && (
                  <span className="tag">
                    {q.phaseTitle ? q.phaseTitle + " · " : ""}
                    {q.moduleTitle}
                  </span>
                )}
                {wasFlagged && (
                  <span className="tag examFlagTag">
                    <Flag size={12} aria-hidden="true" /> Flagged
                  </span>
                )}
                {q.phaseId && q.moduleId && (
                  <a className="link" href={"#path/" + q.moduleId}>
                    Module guide
                  </a>
                )}
                {(q.refId || q.lessonId) && (
                  <a
                    className="link"
                    href={"#lesson/" + lessonRoute(q.refId || q.lessonId)}
                  >
                    Review lesson
                  </a>
                )}
              </div>
              <small>
                Your answer: <InlineCode text={chosen ?? "No answer"} /> ·
                Correct answer: <InlineCode text={q.correct} />
              </small>
              <p>
                <InlineCode text={q.explanation} />
              </p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
function xml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function certificateIsV7(cert: CertificateRecord) {
  const s = cert.summary;
  return (
    s.v7 === 1 || s.lessons !== undefined || s.moduleProjects !== undefined
  );
}

function certificateTiles(cert: CertificateRecord): [string, string][] {
  const s = cert.summary;
  if (certificateIsV7(cert)) {
    const lessonsTotal = s.lessonsTotal ?? requiredLessons.length;
    return [
      ["Required lessons", `${s.lessons ?? 0}/${lessonsTotal}`],
      ["Required practice", `${s.practice ?? 0}/${lessonsTotal}`],
      ["Device labs", `${s.labs}/${s.labsTotal ?? labIds.length}`],
      [
        "Projects + gates",
        `${s.moduleProjects ?? 0}/${s.projectsTotal ?? projectIds.length} · ${s.masteryGates ?? 0}/${s.gatesTotal ?? gateIds.length}`,
      ],
      [
        "Capstone + portfolio",
        `${s.capstone}/${s.capstoneTotal ?? capstoneIds.length} · ${s.portfolio ?? 0}/${s.portfolioTotal ?? portfolioItems.length}`,
      ],
    ];
  }
  return [
    ["Lesson quizzes", `${s.quizzes}/100`],
    ["Code practice", `${s.practice ?? 0}/100`],
    ["Project checkpoints", `${s.checkpoints}/25`],
    ["Repair exercises", `${s.repairs}/12`],
    ["Final exam", `${cert.examScore}%`],
  ];
}

export function certificateSvg(cert: CertificateRecord) {
  const nameIsRtl = /[\u0600-\u06ff]/.test(cert.name);
  const tiles = certificateTiles(cert);
  const rows = tiles
    .map(([label, value], i) => {
      const valueSize = value.length > 9 ? 16 : 22;
      return `<g transform="translate(${145 + i * 170} 520)"><rect width="150" height="64" rx="10" fill="#fff" stroke="#e2dbf2"/><text x="75" y="29" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="${valueSize}" font-weight="700" fill="#3d2a8f">${xml(value)}</text><text x="75" y="49" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="9.5" fill="#6b6782">${xml(label)}</text></g>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="792" viewBox="0 0 1120 792" role="img" aria-label="Native Lab Certificate of Completion">
  <defs><style><![CDATA[${CERT_FONT_FACES}]]></style></defs>
  <rect width="1120" height="792" fill="#fffdf8"/>
  <defs><linearGradient id="frame" x2="1" y2="1"><stop stop-color="#694bd7"/><stop offset=".5" stop-color="#b897ed"/><stop offset="1" stop-color="#227d85"/></linearGradient></defs>
  <rect x="28" y="28" width="1064" height="736" rx="18" fill="#fffdf8" stroke="url(#frame)" stroke-width="4"/>
  <rect x="44" y="44" width="1032" height="704" rx="12" fill="none" stroke="#c4b4f4"/>
  <path stroke="#947adf" stroke-width="3" fill="none" d="M72 128V72h56m864 0h56v56M72 664v56h56m864 0h56v-56"/>
  <text x="560" y="106" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="16" font-weight="700" letter-spacing="5" fill="#5b3bc4">NATIVE LAB · REACT NATIVE · ANDROID</text>
  <text x="560" y="188" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="58" font-weight="700" fill="#241c4f">Certificate of Completion</text>
  <text x="560" y="242" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="18" fill="#625d79">This certifies that</text>
  <text x="560" y="330" text-anchor="middle" direction="${nameIsRtl ? "rtl" : "ltr"}" unicode-bidi="plaintext" font-family="${CERT_FONT_STACK}" font-size="${Math.min(
    62,
    Math.floor(
      950 /
        Math.max(
          1,
          Array.from(cert.name).reduce(
            (n, c) => n + (/[MW@]/.test(c) ? 1 : 0.74),
            0,
          ),
        ),
    ),
  )}" font-weight="700" fill="#5b3bc4">${xml(cert.name)}</text>
  <line x1="260" y1="354" x2="860" y2="354" stroke="#cfc4eb"/>
  <text x="560" y="388" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="17" fill="#625d79">has completed the self-paced course</text>
  <text x="560" y="450" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="27" font-weight="700" fill="#241c4f">React Native Developer — Android</text>
  <text x="560" y="482" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="13" fill="#625d79">Learn · Build · Ship · Guided and interactive lessons · Self-paced · Completed offline</text>
  ${rows}
  <line x1="100" y1="620" x2="1020" y2="620" stroke="#e2dbf2"/>
  <text x="100" y="652" font-family="${CERT_FONT_STACK}" font-size="15" font-weight="700" fill="#443e63">Issued ${xml(formatCertificateDate(cert.issuedAt))}</text>
  <text x="1020" y="652" text-anchor="end" font-family="${CERT_FONT_STACK}" font-size="15" font-weight="700" fill="#443e63">Credential ID · ${xml(cert.id)}</text>
  <text x="560" y="690" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="11" fill="#7a7590">Locally generated record combining automated quiz and code checks with learner-confirmed labs, projects, gates, capstone and portfolio evidence.</text>
  <text x="560" y="710" text-anchor="middle" font-family="${CERT_FONT_STACK}" font-size="11" fill="#7a7590">Course completion certificate — not an accredited professional certification and not independently verified or proctored.</text>
</svg>`;
}

export function CertificateSheet({ cert }: { cert: CertificateRecord }) {
  const tiles = certificateTiles(cert);
  return (
    <article
      className="certificateSheet"
      aria-label="Certificate of Completion"
    >
      <div className="certFrame">
        <div className="certBrand">NATIVE LAB · REACT NATIVE · ANDROID</div>
        <h1>Certificate of Completion</h1>
        <p className="certLead">This certifies that</p>
        <div className="certName" dir="auto">
          {cert.name}
        </div>
        <p className="certLead">has completed the self-paced course</p>
        <h2>React Native Developer — Android</h2>
        <p className="certTrack">
          Learn · Build · Ship · Guided and interactive lessons · Self-paced ·
          Completed offline
        </p>
        <div className="certStats">
          {tiles.map(([label, value]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="certFoot">
          <span>Issued {formatCertificateDate(cert.issuedAt)}</span>
          <span>Credential ID · {cert.id}</span>
        </div>
        <p className="certFine">
          Locally generated record combining automated quiz and code checks with
          learner-confirmed labs, projects, gates, capstone and portfolio
          evidence. Course completion certificate — not an accredited
          professional certification and not independently verified.
        </p>
      </div>
    </article>
  );
}

export function CertificatePage({
  p,
  update,
  openSettings,
}: {
  p: Progress;
  update: (patch: ProgressPatch) => void;
  openSettings?: () => void;
}) {
  const criteria = certificateCriteria(p);
  const required = criteria.filter((criterion) => !criterion.fullCompletion);
  const fullCompletion = criteria.find((criterion) => criterion.fullCompletion);
  const ready = required.every((criterion) => criterion.met);
  const cert = p.certificate;
  const [message, setMessage] = useState("");
  const done = required.reduce((sum, criterion) => sum + criterion.done, 0);
  const total = required.reduce((sum, criterion) => sum + criterion.total, 0);
  function issue() {
    try {
      const record = makeCertificate(p, p.name);
      update({ certificate: record });
      setMessage("Certificate issued and saved locally.");
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : "Could not issue certificate.",
      );
    }
  }
  if (cert) {
    return (
      <div className="stack certificatePage">
        <section className="panel padded stack noPrint">
          <div className="flex wrap">
            <div className="grow">
              <div className="eyebrow">
                <GraduationCap /> Certificate issued
              </div>
              <h2>Your certificate is ready</h2>
              <small>
                Issued {formatCertificateDate(cert.issuedAt)} · Credential ID{" "}
                {cert.id}
              </small>
            </div>
            <button
              className="primary"
              type="button"
              onClick={() => window.print()}
            >
              <Printer /> Print / Save as PDF
            </button>
            <button
              className="sub"
              type="button"
              onClick={() => {
                const url = URL.createObjectURL(
                  new Blob([certificateSvg(cert)], {
                    type: "image/svg+xml",
                  }),
                );
                const link = document.createElement("a");
                link.href = url;
                link.download = "native-lab-certificate-" + cert.id + ".svg";
                link.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
              }}
            >
              Download SVG
            </button>
          </div>
          <p>
            Use your browser's print dialog and choose Save as PDF to keep an
            offline copy. Also export a workspace backup from Settings so you
            can restore your record later.
          </p>
          <div className="flex wrap">
            <button className="sub" type="button" onClick={openSettings}>
              Open Settings
            </button>
            <a className="sub" href="#path">
              Back to study path
            </a>
          </div>
          <small role="status">{message}</small>
        </section>
        <CertificateSheet cert={cert} />
      </div>
    );
  }
  return (
    <div className="stack certificatePage">
      <section className="panel padded stack">
        <div className="eyebrow">
          <GraduationCap /> Certificate checklist
        </div>
        <h1>Earn your Certificate of Completion</h1>
        <p>
          Complete the certificate requirements below: every required lesson and
          practice, all Android device labs, module projects, mastery gates and
          capstone checks, plus the independent portfolio project. Optional
          advanced lessons count toward full completion but are not required.
        </p>
        <div className="flex wrap">
          <span className="grow">Required checklist progress</span>
          <strong>
            {done}/{total}
          </strong>
        </div>
        <div className="progress">
          <div style={{ width: total ? (100 * done) / total + "%" : "0%" }} />
        </div>
        <NameEditor
          name={p.name}
          autoSave
          onSave={(name) => update({ name })}
        />
        <div className="criteriaList">
          {required.map((criterion) => (
            <div
              className={"criterion " + (criterion.met ? "met" : "")}
              key={criterion.id}
            >
              <span className={criterion.met ? "success" : "stepDot"}>
                {criterion.met ? <Check /> : <Circle />}
              </span>
              <div className="grow">
                <strong>
                  {criterion.label}
                  {criterion.selfReported && <small> · self-checked</small>}
                </strong>
                <small>
                  <InlineCode text={criterion.detail} />
                </small>
              </div>
              <strong>
                {criterion.done}/{criterion.total}
              </strong>
              {!criterion.met && (
                <a className="link" href={criterion.href}>
                  Open <ChevronRight />
                </a>
              )}
            </div>
          ))}
        </div>
        {fullCompletion && (
          <>
            <h3>Full completion · optional advanced lessons</h3>
            <div className="criteriaList">
              <div
                className={
                  "criterion optionalCriterion " +
                  (fullCompletion.met ? "met" : "")
                }
              >
                <span className={fullCompletion.met ? "success" : "stepDot"}>
                  {fullCompletion.met ? <Check /> : <Circle />}
                </span>
                <div className="grow">
                  <strong>{fullCompletion.label}</strong>
                  <small>
                    <InlineCode text={fullCompletion.detail} />
                  </small>
                </div>
                <strong>
                  {fullCompletion.done}/{fullCompletion.total}
                </strong>
                {!fullCompletion.met && (
                  <a className="link" href={fullCompletion.href}>
                    Open <ChevronRight />
                  </a>
                )}
              </div>
            </div>
          </>
        )}
        <button
          className="primary"
          type="button"
          disabled={!ready || !validLearnerName(p.name)}
          onClick={issue}
        >
          <Award /> Issue certificate
        </button>
        {!ready && (
          <small>
            The Issue button unlocks when every required certificate criterion
            is met. Device labs, practices, module projects, gates, capstone
            checks and portfolio evidence are learner-confirmed self-checks;
            quizzes and code practice are verified locally.
          </small>
        )}
        {!validLearnerName(p.name) && !ready && (
          <small className="danger">
            Enter the name for your certificate above.
          </small>
        )}
        {message && <small role="status">{message}</small>}
        <small>
          Your certificate is generated on this device using your name and
          assessment record. It is a course completion certificate, not an
          accredited professional certification, and is not proctored or
          independently verified.
        </small>
      </section>
    </div>
  );
}

export function certificatePreviewName(p: Progress) {
  return normaliseLearnerName(p.name);
}
