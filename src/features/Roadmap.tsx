import { useEffect, useMemo } from "react";
import { Map, Play } from "lucide-react";
import { InlineCode } from "../components/InlineCode";
import type { Progress } from "../storage/progress";
import { RoadmapCanvas } from "./roadmap/RoadmapCanvas";
import { layoutRoadmap } from "./roadmap/layout";
import { buildRoadmapModel } from "./roadmap/model";
import { useElementWidth } from "./roadmap/useElementWidth";

export function Roadmap({ p, focus }: { p: Progress; focus?: string }) {
  const model = useMemo(
    () => buildRoadmapModel(p, focus),
    [p, focus],
  );
  const [canvasRef, width] = useElementWidth<HTMLDivElement>(1080);
  const layout = useMemo(
    () => layoutRoadmap(model, width),
    [model, width],
  );
  const jumpToCurrent = () => {
    const find = (id: string | null) =>
      id
        ? canvasRef.current?.querySelector<HTMLElement>(`[data-node-id="${id}"]`)
        : null;
    (find(model.currentTopicId) ?? find(model.currentModuleId))?.scrollIntoView?.({
      block: "center",
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!model.focusNodeId) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const target = canvas.querySelector<HTMLElement>(
      `[data-node-id="${model.focusNodeId}"]`,
    );
    target?.scrollIntoView?.({ block: "center", inline: "nearest" });
  }, [
    canvasRef,
    layout.breakpoint,
    layout.height,
    model.focusNodeId,
  ]);

  const { cta, stats } = model;

  return (
    <div className="stack rm-page">
      <div className="rm-header">
        <div className="rm-header-copy">
          <div className="eyebrow">
            <Map size={16} aria-hidden="true" /> Roadmap · Knowledge map
          </div>
          <h1>React Native Roadmap</h1>
          <p>
            Your path from the first Expo app to the certificate. Every part
            and its lessons are listed below.
          </p>
        </div>
        <div className="rm-header-side">
          <p className="rm-stats">
            <span>
              <strong>{stats.lessonsDone}</strong> of {stats.lessonsTotal}{" "}
              lessons complete
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong>{stats.modulesDone}</strong> of {stats.modulesTotal}{" "}
              modules complete
            </span>
          </p>
          <p className="rm-stats rm-statsSub">
            <span>
              labs <strong>{stats.labsDone}/{stats.labsTotal}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              projects <strong>{stats.projectsDone}/{stats.projectsTotal}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              gates <strong>{stats.gatesDone}/{stats.gatesTotal}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              capstone <strong>{stats.capstoneDone}/{stats.capstoneTotal}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              portfolio <strong>{stats.portfolioDone}/{stats.portfolioTotal}</strong>
            </span>
          </p>
          <div className="flex wrap rm-actions">
            <a className="primary rm-cta" href={cta.href}>
              <Play size={15} aria-hidden="true" />
              {cta.label}
            </a>
            <button type="button" className="sub" onClick={jumpToCurrent}>
              Jump to where I am
            </button>
          </div>
          <p className="rm-next">
            {cta.targetKind === "review"
              ? "Course complete — "
              : "Next up: "}
            <a href={cta.href}>
              <InlineCode text={cta.targetLabel} />
            </a>
          </p>
        </div>
      </div>

      <RoadmapCanvas
        layout={layout}
        focusNodeId={model.focusNodeId}
        canvasRef={canvasRef}
      />
    </div>
  );
}
