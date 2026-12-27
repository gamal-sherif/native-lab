import {
  Award,
  Briefcase,
  CircleHelp,
  Code2,
  FolderKanban,
  ShieldCheck,
  Smartphone,
  Trophy,
} from "lucide-react";

const TYPE_ITEMS = [
  { label: "Module", swatch: "module" },
  { label: "Lesson", swatch: "lesson" },
  { label: "Quiz", icon: CircleHelp },
  { label: "Practice", icon: Code2 },
  { label: "Device lab", icon: Smartphone },
  { label: "Project", icon: FolderKanban },
  { label: "Gate", icon: ShieldCheck },
  { label: "Capstone", icon: Trophy },
  { label: "Portfolio", icon: Briefcase },
  { label: "Certificate", icon: Award },
] as const;

export function RoadmapLegend() {
  return (
    <div className="rm-legend" role="group" aria-label="Roadmap legend">
      <div className="rm-legend-group">
        <span className="rm-legend-title">Map key</span>
        {TYPE_ITEMS.map((item) => (
          <span className="rm-legend-item" key={item.label}>
            {"swatch" in item ? (
              <i
                className={`rm-swatch rm-swatch--${item.swatch}`}
                aria-hidden="true"
              />
            ) : (
              <item.icon size={13} aria-hidden="true" />
            )}
            {item.label}
          </span>
        ))}
      </div>
      <div className="rm-legend-group">
        <span className="rm-legend-title">Progress</span>
        <span className="rm-legend-item">
          <i
            className="rm-swatch rm-swatch--complete"
            aria-hidden="true"
          />
          Complete
        </span>
        <span className="rm-legend-item">
          <i
            className="rm-swatch rm-swatch--current"
            aria-hidden="true"
          />
          Current
        </span>
        <span className="rm-legend-item">
          <i
            className="rm-swatch rm-swatch--partial"
            aria-hidden="true"
          >
            <b />
            <b />
            <b />
          </i>
          In progress
        </span>
        <span className="rm-legend-item">
          <i
            className="rm-swatch rm-swatch--upcoming"
            aria-hidden="true"
          />
          Upcoming
        </span>
      </div>
    </div>
  );
}
