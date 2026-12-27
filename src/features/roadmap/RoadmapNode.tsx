import {
  Award,
  Briefcase,
  CheckCircle2,
  Circle,
  CircleHelp,
  Code2,
  FolderKanban,
  GraduationCap,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Square,
  SquareCheck,
  Trophy,
} from "lucide-react";
import { InlineCode } from "../../components/InlineCode";
import type { PositionedNode } from "./layout";
import type {
  LessonMarks,
  RoadmapNodeModel,
} from "./model";

function NodeGlyph({ node }: { node: RoadmapNodeModel }) {
  const icon = { size: 16, strokeWidth: 1.9 };
  switch (node.kind) {
    case "lesson":
      if (node.status === "complete") return <CheckCircle2 {...icon} />;
      if (node.status === "current") return <PlayCircle {...icon} />;
      return <Circle {...icon} />;
    case "quiz":
      return <CircleHelp {...icon} />;
    case "practice":
      return <Code2 {...icon} />;
    case "lab":
      return <Smartphone {...icon} />;
    case "check":
      return node.status === "complete" ? (
        <SquareCheck {...icon} />
      ) : (
        <Square {...icon} />
      );
    case "exam":
      return <GraduationCap {...icon} />;
    case "project":
      return <FolderKanban {...icon} />;
    case "gate":
      return <ShieldCheck {...icon} />;
    case "capstone":
      return <Trophy {...icon} />;
    case "portfolio":
      return <Briefcase {...icon} />;
    case "certificate":
      return <Award {...icon} />;
    default:
      return null;
  }
}

function ProgressPips({ marks }: { marks: LessonMarks }) {
  const items: Array<[keyof LessonMarks, string]> = [
    ["lesson", "Lesson read"],
    ["quiz", "Quiz passed"],
    ["practice", "Practice solved"],
  ];
  return (
    <span className="rm-pips" aria-hidden="true">
      {items.map(([key, label]) => (
        <i
          key={key}
          className={marks[key] ? "on" : undefined}
          title={label}
        />
      ))}
    </span>
  );
}

export function RoadmapNode({
  positioned,
  focused,
}: {
  positioned: PositionedNode;
  focused: boolean;
}) {
  const { node, x, y, width, height } = positioned;
  const marks = node.marks;
  const markCount = marks
    ? Number(marks.lesson) + Number(marks.quiz) + Number(marks.practice)
    : 0;
  const showPips =
    node.kind === "lesson" && markCount > 0 && markCount < 3;

  const className = [
    "rm-node",
    `rm-node--${node.kind}`,
    `is-${node.status}`,
    node.partial ? "is-partial" : "",
    focused ? "is-focused" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={className}
      href={node.href}
      style={{ left: x, top: y, width, height }}
      data-node-id={node.id}
      data-node-kind={node.kind}
      data-status={node.status}
      data-partial={node.partial ? "true" : undefined}
      data-focused={focused ? "true" : undefined}
      aria-label={node.ariaLabel}
    >
      {node.kind === "module" ? (
        <>
          <span className="rm-module-badge" aria-hidden="true">
            {node.badge}
          </span>
          <span className="rm-node-copy">
            <span className="rm-node-label">
              {node.code ? <span className="lessonCode" data-code={node.code} /> : null}
              <InlineCode text={node.label} />
            </span>
            <span className="rm-node-sub">
              {node.meta && (
                <span className="rm-node-meta">{node.meta}</span>
              )}
              <span className="rm-module-percent">
                {node.percent ?? 0}%
              </span>
            </span>
          </span>
        </>
      ) : (
        <>
          <span className="rm-node-icon" aria-hidden="true">
            <NodeGlyph node={node} />
          </span>
          <span className="rm-node-label">
            {node.code ? <span className="lessonCode" data-code={node.code} /> : null}
            <InlineCode text={node.label} />
          </span>
          {showPips && marks && <ProgressPips marks={marks} />}
          {node.meta && <span className="rm-node-meta">{node.meta}</span>}
        </>
      )}
    </a>
  );
}
