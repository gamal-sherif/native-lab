import { lessonRoute } from "../content/v7/catalog";
import { useState } from "react";
import {
  Award,
  Check,
  ChevronRight,
  Circle,
  Clock3,
  FolderKanban,
  Play,
} from "lucide-react";
import {
  modules,
  moduleProjects,
  phases,
  portfolio,
  portfolioItems,
  projects,
  stageById,
  type Module,
  type ModuleProject,
} from "../content/catalog";
import {
  labComplete,
  lessonComplete,
  portfolioItemComplete,
  projectComplete,
} from "../content/v7/requirements";
import { InlineCode } from "../components/InlineCode";
import type { Progress } from "../storage/progress";
import type { ProgressPatch } from "./Course";
import { PortfolioChecklist } from "./Course";
import { Scene } from "../components/Scenes";
import { Translation } from "../locales/Translation";
import { formatMinutes } from "../content/catalog";

function toggleId(list: string[] | undefined, id: string) {
  const current = list ?? [];
  return current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
}

export function ProjectsHome({
  p,
  update,
  completed,
}: {
  p: Progress;
  update: (patch: ProgressPatch) => void;
  completed: string[];
}) {
  const [query, setQuery] = useState("");
  const [phaseFilter, setPhaseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const doneProjects = moduleProjects.filter((project) =>
    projectComplete(p, project),
  ).length;
  const donePortfolio = portfolioItems.filter((item) =>
    portfolioItemComplete(p, item.id),
  ).length;
  const rows = modules.flatMap((mod) =>
    mod.moduleProject ? [{ mod, project: mod.moduleProject }] : [],
  );
  const filtered = rows.filter(({ mod, project }) => {
    if (phaseFilter !== "all" && mod.phaseId !== phaseFilter) return false;
    const done = projectComplete(p, project);
    if (statusFilter === "done" && !done) return false;
    if (statusFilter === "open" && done) return false;
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return [
      project.title,
      mod.title,
      mod.phaseTitle,
      ...project.deliverables,
      ...project.acceptanceCriteria,
    ]
      .join(" ")
      .toLowerCase()
      .includes(needle);
  });
  const nextRow = rows.find(({ project }) => !projectComplete(p, project));
  const nextHref = nextRow
    ? "#projects/" + nextRow.mod.id
    : donePortfolio < portfolioItems.length
      ? "#projects/" + portfolio.id
      : "#certificate";
  const nextLabel = nextRow
    ? "Continue: " + nextRow.project.title
    : donePortfolio < portfolioItems.length
      ? "Continue: " + portfolio.title
      : "Review certificate checklist";
  return (
    <div className="stack projectsHome">
      <h1>Projects</h1>
      <section className="panel padded flex wrap">
        <div className="grow">
          <h2>Project studio</h2>
          <p>
            Build six guided applications with editable files, milestones and
            Expo source export.
          </p>
        </div>
        <a className="primary" href="#project-studio">
          Open project studio
        </a>
      </section>
      <section className="panel padded stack">
        <div className="flex wrap">
          <div className="grow">
            <div className="eyebrow">
              <FolderKanban size={16} /> module projects
            </div>
            <h2>Build one project per module</h2>
            <p>
              Each module ends with a required project built from its lessons
              and labs. Finish all {moduleProjects.length} module projects, the
              capstone and the independent portfolio project to satisfy the
              certificate requirements.
            </p>
          </div>
          <a className="primary" href={nextHref}>
            <Play size={15} aria-hidden="true" /> {nextLabel}
          </a>
        </div>
        <div
          className="v7ProjectMetrics"
          role="list"
          aria-label="Project progress"
        >
          <span role="listitem">
            <strong>
              {doneProjects}/{moduleProjects.length}
            </strong>
            <small>module projects</small>
          </span>
          <span role="listitem">
            <strong>
              {donePortfolio}/{portfolioItems.length}
            </strong>
            <small>portfolio checks</small>
          </span>
          <span role="listitem">
            <strong>{moduleProjects.length - doneProjects}</strong>
            <small>projects open</small>
          </span>
          <a role="listitem" className="sub" href="#path">
            Study path modules
          </a>
          <a role="listitem" className="sub" href="#certificate">
            Certificate checklist
          </a>
        </div>
      </section>

      <section className="panel padded stack v7ProjectToolbar">
        <div className="flex wrap v7ProjectFilterRow">
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects, deliverables or criteria"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <label>
            Status
            <select
              aria-label="Project status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All projects</option>
              <option value="open">Open / in progress</option>
              <option value="done">Complete</option>
            </select>
          </label>
          <small className="libraryCount" role="status">
            Showing {filtered.length} of {rows.length} module projects
          </small>
        </div>
        <div
          className="flex wrap libraryFilters"
          role="group"
          aria-label="Filter projects by phase"
        >
          {[{ id: "all", title: "All" }, ...phases].map((phase) => (
            <button
              key={phase.id}
              type="button"
              className={phaseFilter === phase.id ? "selected" : "sub"}
              aria-pressed={phaseFilter === phase.id}
              onClick={() => setPhaseFilter(phase.id)}
            >
              {phase.title}
            </button>
          ))}
        </div>
      </section>

      <section className="stack">
        <div className="sectionHead">
          <h2>Module projects</h2>
          <small>
            Open a project for deliverables, evidence and acceptance criteria
          </small>
        </div>
        {filtered.length === 0 ? (
          <div className="panel padded stack libraryEmpty">
            <strong>No module projects match these filters.</strong>
            <small>Try another phase, status or search term.</small>
            <button
              type="button"
              className="sub"
              onClick={() => {
                setPhaseFilter("all");
                setStatusFilter("all");
                setQuery("");
              }}
            >
              Clear project filters
            </button>
          </div>
        ) : (
          <div className="stageGrid">
            {filtered.map(({ mod, project }) => {
              const done = projectComplete(p, project);
              return (
                <article
                  className={
                    "panel padded stack stageCard" + (done ? " complete" : "")
                  }
                  key={project.id}
                >
                  <div className="stageCardTop">
                    <span className="stageNumber" aria-hidden="true">
                      {mod.number}
                    </span>
                    <div className="grow stageCardTitleWrap">
                      <small className="stageShort">
                        {mod.title} · {project.time} · {project.tier}
                      </small>
                      <h3>
                        <a href={"#projects/" + mod.id}>{project.title}</a>
                      </h3>
                    </div>
                    <small className={"stageState" + (done ? " complete" : "")}>
                      {done ? "Complete" : "Open"}
                    </small>
                  </div>
                  <p className="stageIntro">
                    {project.deliverables.join(" · ")}
                  </p>
                  <small className="v7ProjectCounts">
                    {project.deliverables.length} deliverables ·{" "}
                    {project.acceptanceCriteria.length} acceptance criteria ·{" "}
                    {project.prerequisites.length} prerequisites
                  </small>
                  <div className="flex wrap">
                    <a className="sub" href={"#projects/" + mod.id}>
                      Open project brief <ChevronRight size={14} />
                    </a>
                    <a className="link" href={"#path/" + mod.id}>
                      Module guide
                    </a>
                    <label className="checkRow v7InlineCheck">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() =>
                          update({
                            moduleProjects: toggleId(
                              p.moduleProjects,
                              project.id,
                            ),
                          })
                        }
                        aria-label={
                          "Mark module project complete: " + project.title
                        }
                      />
                      <span>Complete</span>
                    </label>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="stack">
        <div className="sectionHead">
          <h2>Independent portfolio project</h2>
          <small>Required for the certificate</small>
        </div>
        <article className="panel padded stack stageCard">
          <div className="stageCardTop">
            <span className="stageNumber" aria-hidden="true">
              <Award size={16} />
            </span>
            <div className="grow stageCardTitleWrap">
              <small className="stageShort">
                {portfolio.tier} · {formatMinutes(portfolio.estimatedMinutes)}
              </small>
              <h3>
                <a href={"#projects/" + portfolio.id}>{portfolio.title}</a>
              </h3>
            </div>
            <small
              className={
                "stageState" +
                (donePortfolio === portfolioItems.length ? " complete" : "")
              }
            >
              {donePortfolio}/{portfolioItems.length} checks
            </small>
          </div>
          <p className="stageIntro">
            Choose a domain different from task management, build an original
            Android app and provide deliverables and evidence.
          </p>
          <div className="flex wrap">
            <a className="sub" href={"#projects/" + portfolio.id}>
              Open portfolio brief <ChevronRight size={14} />
            </a>
            <a className="link" href="#path/m12">
              Capstone module
            </a>
          </div>
        </article>
      </section>

      <section className="stack">
        <div className="sectionHead">
          <h2>Guided legacy builds</h2>
          <small>
            Supplemental step-by-step simulator projects (not required by the
            certificate)
          </small>
        </div>
        <div className="projectGrid">
          {projects.map((pr, i) => (
            <a className="panel padded stack" key={i} href={"#projects/" + i}>
              <Scene p={i} />
              <h2>{pr.name}</h2>
              <Translation k={pr.id}>{pr.desc}</Translation>
              <small>
                {pr.steps.filter((step) => completed.includes(step.id)).length}{" "}
                of {pr.steps.length} steps complete
              </small>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ModuleProjectPage({
  project,
  module,
  p,
  update,
}: {
  project: ModuleProject;
  module: Module;
  p: Progress;
  update: (patch: ProgressPatch) => void;
}) {
  const done = projectComplete(p, project);
  const index = modules.findIndex((item) => item.id === module.id);
  const next = modules[index + 1];
  const evidenceKey = "project-evidence:" + project.id;
  const evidenceItems = [
    ...project.deliverables.map((label, i) => ({
      id: "d" + i,
      label,
      group: "Deliverable",
    })),
    ...project.acceptanceCriteria.map((label, i) => ({
      id: "a" + i,
      label,
      group: "Acceptance criterion",
    })),
  ];
  const [evidence, setEvidence] = useState<string[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(evidenceKey) || "[]");
      return Array.isArray(raw)
        ? raw.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  });
  function toggleEvidence(id: string) {
    setEvidence((prev) => {
      const nextEvidence = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(evidenceKey, JSON.stringify(nextEvidence));
      } catch {}
      return nextEvidence;
    });
  }
  const evidenceChecked = evidenceItems.filter((item) =>
    evidence.includes(item.id),
  ).length;
  const lessonsDone = module.lessons.filter((lesson) =>
    lessonComplete(p, lesson),
  ).length;
  const labsDone = module.deviceLabs.filter((lab) =>
    labComplete(p, lab),
  ).length;
  return (
    <div className="stack v7ProjectPage">
      <a className="link" href="#projects">
        ← All projects
      </a>
      <section className="panel padded stack">
        <div className="flex wrap">
          <div className="grow">
            <div className="eyebrow">
              <FolderKanban size={16} /> Module project ·{" "}
              {module.id.replace(/^m/, "P")} · {module.phaseTitle}
            </div>
            <h1>{project.title}</h1>
            <small>
              {project.time} · {project.tier} ·{" "}
              {project.required ? "Required" : "Optional"} · module{" "}
              {module.number} of {modules.length}
            </small>
          </div>
          {done && (
            <small className="success">
              <Check size={14} /> Project complete
            </small>
          )}
        </div>
        <p>
          Build this project after the{" "}
          <a className="link" href={"#path/" + module.id}>
            {module.title}
          </a>{" "}
          lessons and device labs. Use the deliverables and acceptance criteria
          below as your definition of done; collect evidence in the checklist so
          you can defend each decision at the mastery gate.
        </p>
        {project.prerequisites.length > 0 && (
          <div className="flex wrap v7Prereqs">
            <small>Builds on</small>
            {project.prerequisites.map((id) => {
              const pre = stageById(id);
              return (
                <a
                  key={id}
                  className="link"
                  href={pre ? "#path/" + id : "#lesson/" + lessonRoute(id)}
                >
                  {pre?.title ?? id}
                </a>
              );
            })}
          </div>
        )}
      </section>

      <section className="panel padded stack v7BuildContext">
        <div className="flex wrap">
          <div className="grow">
            <h3>Build context · {module.title}</h3>
            <small>
              Finish these lessons and labs first; each item links to its lesson
              or module page.
            </small>
          </div>
          <a className="sub" href={"#path/" + module.id}>
            Open module guide
          </a>
          <a className="sub" href={"#roadmap/" + module.id}>
            Roadmap node
          </a>
        </div>
        <div className="v7ContextGrid">
          <div className="v7ContextBlock">
            <strong>
              Lessons · {lessonsDone}/{module.lessons.length} complete
            </strong>
            <div className="v7ContextList">
              {module.lessons.map((lesson) => {
                const complete = lessonComplete(p, lesson);
                return (
                  <a
                    key={lesson.id}
                    className={
                      complete ? "v7ContextItem done" : "v7ContextItem"
                    }
                    href={"#lesson/" + lessonRoute(lesson.id)}
                  >
                    {complete ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <Circle size={13} aria-hidden="true" />
                    )}
                    <span>
                      <InlineCode text={lesson.name} />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
          <div className="v7ContextBlock">
            <strong>
              Device labs · {labsDone}/{module.deviceLabs.length} complete
            </strong>
            {module.deviceLabs.length ? (
              <div className="v7ContextList">
                {module.deviceLabs.map((lab) => {
                  const complete = labComplete(p, lab);
                  return (
                    <a
                      key={lab.id}
                      className={
                        complete ? "v7ContextItem done" : "v7ContextItem"
                      }
                      href={"#path/" + module.id}
                    >
                      {complete ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Circle size={13} aria-hidden="true" />
                      )}
                      <span>{lab.title}</span>
                    </a>
                  );
                })}
              </div>
            ) : (
              <small>This module has no device labs.</small>
            )}
          </div>
        </div>
      </section>

      <section className="panel padded stack v7EvidencePanel">
        <div className="flex wrap">
          <div className="grow">
            <h3>Evidence checklist</h3>
            <small>
              Tick each deliverable and acceptance criterion as you collect
              evidence. Ticks are saved locally in this browser and included in
              workspace backups.
            </small>
          </div>
          <small className="v7EvidenceCount">
            {evidenceChecked}/{evidenceItems.length} checked
          </small>
        </div>
        <div className="v7EvidenceGrid">
          {evidenceItems.map((item) => {
            const checked = evidence.includes(item.id);
            return (
              <label
                className="checkRow v7EvidenceItem"
                key={item.id}
                data-checked={checked ? "true" : undefined}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleEvidence(item.id)}
                  aria-label={item.label}
                />
                <span className="grow">
                  <strong>
                    <InlineCode text={item.label} />
                  </strong>
                  <small>{item.group}</small>
                </span>
              </label>
            );
          })}
        </div>
        <label className="checkRow v7ProjectDoneRow">
          <input
            type="checkbox"
            checked={done}
            onChange={() =>
              update({ moduleProjects: toggleId(p.moduleProjects, project.id) })
            }
            aria-label={"Mark module project complete: " + project.title}
          />
          <span>
            Mark complete after collecting every deliverable and verifying every
            acceptance criterion.
          </span>
        </label>
        <div className="flex wrap">
          <a className="sub" href={"#path/" + module.id}>
            Open module guide
          </a>
          {next && (
            <a className="sub" href={"#projects/" + next.id}>
              {next.moduleProject
                ? "Next project: " + next.moduleProject.title
                : "Next module: " + next.title}
            </a>
          )}
          <a className="sub" href={"#roadmap/" + module.id}>
            Roadmap node
          </a>
        </div>
      </section>
    </div>
  );
}

export function PortfolioPage({
  p,
  update,
}: {
  p: Progress;
  update: (patch: ProgressPatch) => void;
}) {
  const donePortfolio = portfolioItems.filter((item) =>
    portfolioItemComplete(p, item.id),
  ).length;
  return (
    <div className="stack v7ProjectPage">
      <a className="link" href="#projects">
        ← All projects
      </a>
      <section className="panel padded stack">
        <div className="flex wrap">
          <div className="grow">
            <div className="eyebrow">
              <Award size={16} /> Independent portfolio project ·{" "}
              {portfolio.tier}
            </div>
            <h1>{portfolio.title}</h1>
            <small>
              <Clock3 size={14} /> {formatMinutes(portfolio.estimatedMinutes)} ·{" "}
              {portfolio.required ? "Required" : "Optional"} · {donePortfolio}/
              {portfolioItems.length} checks complete
            </small>
          </div>
          <a className="sub" href="#path/m12">
            Capstone module
          </a>
        </div>
        <p>
          After the capstone, choose an original Android app in a different
          domain and build it without following a step-by-step tutorial. The
          certificate requires every deliverable and criterion below.
        </p>
        <div className="flex wrap">
          <span className="grow">Portfolio checklist progress</span>
          <strong>
            {donePortfolio}/{portfolioItems.length}
          </strong>
        </div>
        <div className="progress">
          <div
            style={{
              width: (100 * donePortfolio) / portfolioItems.length + "%",
            }}
          />
        </div>
      </section>
      <section className="panel padded stack">
        <PortfolioChecklist p={p} update={update} />
        <div className="flex wrap">
          <a className="sub" href="#path/m12">
            Back to capstone
          </a>
          <a className="sub" href="#certificate">
            Certificate checklist
          </a>
          <a className="sub" href="#roadmap/portfolio-independent">
            Roadmap node
          </a>
        </div>
      </section>
    </div>
  );
}
