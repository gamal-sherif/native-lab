import type { RoadmapConnector, RoadmapLayout } from "./layout";

function edgeClass(edge: RoadmapConnector) {
  return [
    "rm-edge",
    `rm-edge--${edge.kind}`,
    `is-${edge.status}`,
    edge.partial ? "is-partial" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function RoadmapEdges({ layout }: { layout: RoadmapLayout }) {
  return (
    <svg
      className="rm-edges"
      width={layout.width}
      height={layout.height}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="rm-edges-lines">
        {layout.connectors.map((edge) => (
          <path
            key={edge.id}
            d={edge.d}
            className={edgeClass(edge)}
            data-edge-id={edge.id}
            data-edge-kind={edge.kind}
          />
        ))}
      </g>
      <g className="rm-edges-dots">
        {layout.junctions.map((junction) => (
          <circle
            key={junction.id}
            cx={junction.x}
            cy={junction.y}
            r={2.4}
            className={[
              "rm-dot",
              `is-${junction.status}`,
              junction.partial ? "is-partial" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          />
        ))}
      </g>
    </svg>
  );
}
