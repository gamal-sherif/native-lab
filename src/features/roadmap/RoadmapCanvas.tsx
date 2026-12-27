import type { RefObject } from "react";
import type { RoadmapLayout } from "./layout";
import { RoadmapEdges } from "./RoadmapEdges";
import { RoadmapLegend } from "./RoadmapLegend";
import { RoadmapNode } from "./RoadmapNode";

export function RoadmapCanvas({
  layout,
  focusNodeId,
  canvasRef,
}: {
  layout: RoadmapLayout;
  focusNodeId: string | null;
  canvasRef: RefObject<HTMLDivElement | null>;
}) {
  const showUnits = layout.width >= 760;

  return (
    <section className="rm-map" aria-label="React Native roadmap map">
      <RoadmapLegend />
      <div
        className="rm-canvas"
        ref={canvasRef}
        data-breakpoint={layout.breakpoint}
        style={{ height: layout.height }}
      >
        <RoadmapEdges layout={layout} />
        {layout.phases.map((phase) => (
          <div
            key={phase.id}
            className={
              "rm-phase" + (phase.current ? " has-current" : "")
            }
            data-phase-id={phase.id}
            style={{
              left: phase.x,
              top: phase.y,
              width: phase.width,
              height: phase.height,
            }}
          >
            <span className="rm-phase-index" aria-hidden="true">
              {String(phase.number).padStart(2, "0")}
            </span>
            <h2
              className="rm-phase-title"
              aria-label={`Phase ${phase.number}: ${phase.title}`}
            >
              {phase.title}
            </h2>
            {layout.showPhaseSummary && (
              <p className="rm-phase-summary">{phase.summary}</p>
            )}
            <span className="rm-phase-progress">
              <strong>{phase.percent}%</strong>
              {" · "}
              {phase.modulesDone}/{phase.modulesCount}
              {showUnits ? " modules" : ""}
            </span>
          </div>
        ))}
        {layout.nodes.map((positioned) => (
          <RoadmapNode
            key={positioned.node.id}
            positioned={positioned}
            focused={positioned.node.id === focusNodeId}
          />
        ))}
      </div>
    </section>
  );
}
