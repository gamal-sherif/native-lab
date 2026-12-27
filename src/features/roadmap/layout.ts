import type {
  RoadmapModel,
  RoadmapNodeKind,
  RoadmapNodeModel,
  RoadmapStatus,
} from "./model";

export type LayoutBreakpoint = "wide" | "narrow";

export type NodeColumn = "center" | "left" | "right" | "branch";

export type ConnectorKind =
  | "spine"
  | "spine-progress"
  | "branch"
  | "assessment"
  | "bridge";

export type PositionedNode = {
  node: RoadmapNodeModel;
  x: number;
  y: number;
  width: number;
  height: number;
  column: NodeColumn;
};

export type RoadmapConnector = {
  id: string;
  d: string;
  kind: ConnectorKind;
  status: RoadmapStatus;
  partial: boolean;
  targets: string[];
};

export type RoadmapJunction = {
  id: string;
  x: number;
  y: number;
  status: RoadmapStatus;
  partial: boolean;
};

export type PositionedPhase = {
  id: string;
  number: number;
  title: string;
  summary: string;
  percent: number;
  modulesDone: number;
  modulesCount: number;
  current: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type RoadmapLayout = {
  width: number;
  height: number;
  breakpoint: LayoutBreakpoint;
  showPhaseSummary: boolean;
  spineX: number;
  phases: PositionedPhase[];
  nodes: PositionedNode[];
  connectors: RoadmapConnector[];
  junctions: RoadmapJunction[];
};

export const WIDE_MIN_WIDTH = 640;

const PAD_WIDE = 16;
const PAD_NARROW = 14;
const TOP_PAD = 18;
const BOTTOM_PAD = 28;
const PHASE_HEADER_H = 44;
const PHASE_HEADER_GAP = 12;
const PHASE_GAP_WIDE = 26;
const PHASE_GAP_NARROW = 22;

const MODULE_W_WIDE = 320;
const MODULE_H_WIDE = 64;
const MODULE_H_NARROW = 72;
const SPINE_GAP_WIDE = 36;
const LANE_NODE_MAX = 360;
const ASSESS_W_MAX = 196;
const ASSESS_W_MIN = 134;
const ASSESS_GAP_WIDE = 10;
const ASSESS_H = 44;
const ROW_GAP_WIDE = 8;
const ROW_GAP_NARROW = 8;
const MODULE_TO_BRANCH_GAP_WIDE = 18;
const MODULE_TO_CHILD_GAP_NARROW = 12;
const MODULE_BOTTOM_GAP_WIDE = 26;
const MODULE_BOTTOM_GAP_NARROW = 24;

const SPINE_X_NARROW = 18;
const COLUMN_X_NARROW = 40;
const COLUMN_MAX_NARROW = 420;
const NARROW_PAIR_MIN_COLUMN = 300;
const NARROW_PAIR_GAP = 8;

const BRANCH_HEIGHTS: Partial<Record<RoadmapNodeKind, number>> = {
  lesson: 46,
  lab: 50,
  check: 46,
  exam: 46,
  certificate: 46,
  project: 46,
  portfolio: 46,
  gate: 46,
  capstone: 46,
};

function branchHeight(kind: RoadmapNodeKind) {
  if (kind === "quiz" || kind === "practice") return ASSESS_H;
  if (kind === "module") return MODULE_H_WIDE;
  return BRANCH_HEIGHTS[kind] ?? 46;
}

function connector(
  id: string,
  d: string,
  kind: ConnectorKind,
  status: RoadmapStatus,
  partial: boolean,
  targets: string[],
): RoadmapConnector {
  return { id, d, kind, status, partial, targets };
}

function junctionFor(
  id: string,
  x: number,
  y: number,
  nodes: RoadmapNodeModel[],
): RoadmapJunction {
  const status: RoadmapStatus = nodes.some(
    (node) => node.status === "current",
  )
    ? "current"
    : nodes.length > 0 && nodes.every((node) => node.status === "complete")
      ? "complete"
      : "upcoming";
  return {
    id,
    x,
    y,
    status,
    partial: status === "upcoming" && nodes.some((node) => node.partial),
  };
}

function phaseShell(
  phase: RoadmapModel["phases"][number],
  x: number,
  y: number,
  width: number,
): PositionedPhase {
  return {
    id: phase.id,
    number: phase.number,
    title: phase.title,
    summary: phase.summary,
    percent: phase.percent,
    modulesDone: phase.modulesDone,
    modulesCount: phase.modulesCount,
    current: phase.modules.some(
      (mod) => mod.node.status === "current",
    ),
    x,
    y,
    width,
    height: PHASE_HEADER_H,
  };
}

function layoutWide(model: RoadmapModel, rawWidth: number): RoadmapLayout {
  const width = Math.max(WIDE_MIN_WIDTH, Math.round(rawWidth));
  const padX = PAD_WIDE;
  const cx = Math.floor(width / 2);
  const laneWidth = cx - SPINE_GAP_WIDE - padX;
  const laneNodeWidth = Math.min(LANE_NODE_MAX, laneWidth);
  const assessWidth = Math.min(
    ASSESS_W_MAX,
    Math.max(
      ASSESS_W_MIN,
      cx - padX - MODULE_W_WIDE / 2 - ASSESS_GAP_WIDE,
    ),
  );
  const leftNodeX = cx - SPINE_GAP_WIDE - laneNodeWidth;
  const rightNodeX = cx + SPINE_GAP_WIDE;
  const moduleX = cx - MODULE_W_WIDE / 2;

  const phases: PositionedPhase[] = [];
  const nodes: PositionedNode[] = [];
  const connectors: RoadmapConnector[] = [];
  const junctions: RoadmapJunction[] = [];
  let cursorY = TOP_PAD;

  model.phases.forEach((phase, phaseIndex) => {
    if (phaseIndex > 0) cursorY += PHASE_GAP_WIDE;
    const headerY = cursorY;
    phases.push(
      phaseShell(
        phase,
        padX,
        headerY,
        width - padX * 2,
      ),
    );
    cursorY = headerY + PHASE_HEADER_H + PHASE_HEADER_GAP;

    let firstModuleTop = 0;
    let phaseBottom = 0;
    let currentModuleCenterY: number | null = null;
    let allModulesComplete = true;

    phase.modules.forEach((mod, moduleIndex) => {
      const moduleY = cursorY;
      const moduleCenterY = moduleY + MODULE_H_WIDE / 2;
      if (moduleIndex === 0) firstModuleTop = moduleY;
      if (mod.node.status === "current") {
        currentModuleCenterY = moduleCenterY;
      }
      if (mod.node.status !== "complete") allModulesComplete = false;

      nodes.push({
        node: mod.node,
        x: moduleX,
        y: moduleY,
        width: MODULE_W_WIDE,
        height: MODULE_H_WIDE,
        column: "center",
      });

      mod.assessments.forEach((assessment, index) => {
        const onLeft = index === 0;
        const x = onLeft
          ? moduleX - ASSESS_GAP_WIDE - assessWidth
          : moduleX + MODULE_W_WIDE + ASSESS_GAP_WIDE;
        const y = moduleCenterY - ASSESS_H / 2;
        nodes.push({
          node: assessment,
          x,
          y,
          width: assessWidth,
          height: ASSESS_H,
          column: onLeft ? "left" : "right",
        });
        const d = onLeft
          ? `M ${moduleX} ${moduleCenterY} H ${x + assessWidth}`
          : `M ${moduleX + MODULE_W_WIDE} ${moduleCenterY} H ${x}`;
        connectors.push(
          connector(
            `assessment:${assessment.id}`,
            d,
            "assessment",
            assessment.status,
            assessment.partial,
            [assessment.id],
          ),
        );
      });

      cursorY = moduleY + MODULE_H_WIDE;

      if (mod.branches.length > 0) {
        cursorY += MODULE_TO_BRANCH_GAP_WIDE;
        const rowCount = Math.ceil(mod.branches.length / 2);
        for (let row = 0; row < rowCount; row++) {
          const left = mod.branches[row * 2];
          const right = mod.branches[row * 2 + 1];
          const leftHeight = left ? branchHeight(left.kind) : 0;
          const rightHeight = right ? branchHeight(right.kind) : 0;
          const rowHeight = Math.max(leftHeight, rightHeight);
          const rowCenterY = cursorY + rowHeight / 2;
          const rowNodes: RoadmapNodeModel[] = [];

          if (left) {
            rowNodes.push(left);
            nodes.push({
              node: left,
              x: leftNodeX,
              y: rowCenterY - leftHeight / 2,
              width: laneNodeWidth,
              height: leftHeight,
              column: "left",
            });
            connectors.push(
              connector(
                `branch:${left.id}`,
                `M ${cx} ${rowCenterY} H ${leftNodeX + laneNodeWidth}`,
                "branch",
                left.status,
                left.partial,
                [left.id],
              ),
            );
          }

          if (right) {
            rowNodes.push(right);
            nodes.push({
              node: right,
              x: rightNodeX,
              y: rowCenterY - rightHeight / 2,
              width: laneNodeWidth,
              height: rightHeight,
              column: "right",
            });
            connectors.push(
              connector(
                `branch:${right.id}`,
                `M ${cx} ${rowCenterY} H ${rightNodeX}`,
                "branch",
                right.status,
                right.partial,
                [right.id],
              ),
            );
          }

          junctions.push(
            junctionFor(
              `junction:${mod.id}:${row}`,
              cx,
              rowCenterY,
              rowNodes,
            ),
          );
          cursorY += rowHeight + (row < rowCount - 1 ? ROW_GAP_WIDE : 0);
        }
      }

      phaseBottom = cursorY;
      if (moduleIndex < phase.modules.length - 1) {
        cursorY += MODULE_BOTTOM_GAP_WIDE;
      }
    });

    connectors.push(
      connector(
        `spine:${phase.id}`,
        `M ${cx} ${firstModuleTop} V ${phaseBottom}`,
        "spine",
        "upcoming",
        false,
        [],
      ),
    );
    if (allModulesComplete) {
      connectors.push(
        connector(
          `spine-progress:${phase.id}`,
          `M ${cx} ${firstModuleTop} V ${phaseBottom}`,
          "spine-progress",
          "complete",
          false,
          [],
        ),
      );
    } else if (currentModuleCenterY !== null) {
      connectors.push(
        connector(
          `spine-progress:${phase.id}`,
          `M ${cx} ${firstModuleTop} V ${currentModuleCenterY}`,
          "spine-progress",
          "complete",
          false,
          [],
        ),
      );
    }

    cursorY = phaseBottom;
  });

  return {
    width,
    height: cursorY + BOTTOM_PAD,
    breakpoint: "wide",
    showPhaseSummary: width >= 900,
    spineX: cx,
    phases,
    nodes,
    connectors,
    junctions,
  };
}

function layoutNarrow(model: RoadmapModel, rawWidth: number): RoadmapLayout {
  const width = Math.max(240, Math.round(rawWidth));
  const padX = PAD_NARROW;
  const spineX = SPINE_X_NARROW;
  const columnX = COLUMN_X_NARROW;
  const columnWidth = Math.min(
    width - columnX - padX,
    COLUMN_MAX_NARROW,
  );
  const pairAssessments = columnWidth >= NARROW_PAIR_MIN_COLUMN;
  const pairWidth = Math.floor(
    (columnWidth - NARROW_PAIR_GAP) / 2,
  );

  const phases: PositionedPhase[] = [];
  const nodes: PositionedNode[] = [];
  const connectors: RoadmapConnector[] = [];
  const junctions: RoadmapJunction[] = [];
  let cursorY = TOP_PAD;

  model.phases.forEach((phase, phaseIndex) => {
    if (phaseIndex > 0) cursorY += PHASE_GAP_NARROW;
    const headerY = cursorY;
    phases.push(
      phaseShell(phase, padX, headerY, width - padX * 2),
    );
    cursorY = headerY + PHASE_HEADER_H + PHASE_HEADER_GAP;

    let firstModuleTop = 0;
    let lastModuleBottom = 0;
    let currentModuleCenterY: number | null = null;
    let allModulesComplete = true;

    phase.modules.forEach((mod, moduleIndex) => {
      const moduleY = cursorY;
      const moduleCenterY = moduleY + MODULE_H_NARROW / 2;
      if (moduleIndex === 0) firstModuleTop = moduleY;
      if (mod.node.status === "current") {
        currentModuleCenterY = moduleCenterY;
      }
      if (mod.node.status !== "complete") allModulesComplete = false;

      nodes.push({
        node: mod.node,
        x: columnX,
        y: moduleY,
        width: columnWidth,
        height: MODULE_H_NARROW,
        column: "branch",
      });
      connectors.push(
        connector(
          `module:${mod.id}`,
          `M ${spineX} ${moduleCenterY} H ${columnX}`,
          "branch",
          mod.node.status,
          mod.node.partial,
          [mod.node.id],
        ),
      );
      junctions.push(
        junctionFor(
          `junction:${mod.id}:module`,
          spineX,
          moduleCenterY,
          [mod.node],
        ),
      );

      cursorY = moduleY + MODULE_H_NARROW;
      const hasChildren =
        mod.assessments.length > 0 || mod.branches.length > 0;
      if (hasChildren) cursorY += MODULE_TO_CHILD_GAP_NARROW;

      if (mod.assessments.length > 0) {
        if (pairAssessments && mod.assessments.length === 2) {
          const [first, second] = mod.assessments;
          const y = cursorY;
          const centerY = y + ASSESS_H / 2;
          const firstX = columnX;
          const secondX = columnX + pairWidth + NARROW_PAIR_GAP;
          const secondWidth =
            columnWidth - pairWidth - NARROW_PAIR_GAP;
          nodes.push({
            node: first,
            x: firstX,
            y,
            width: pairWidth,
            height: ASSESS_H,
            column: "left",
          });
          nodes.push({
            node: second,
            x: secondX,
            y,
            width: secondWidth,
            height: ASSESS_H,
            column: "right",
          });
          connectors.push(
            connector(
              `assessment:${first.id}`,
              `M ${spineX} ${centerY} H ${firstX}`,
              "assessment",
              first.status,
              first.partial,
              [first.id],
            ),
          );
          connectors.push(
            connector(
              `bridge:${mod.id}`,
              `M ${firstX + pairWidth} ${centerY} H ${secondX}`,
              "bridge",
              second.status,
              second.partial,
              [second.id],
            ),
          );
          junctions.push(
            junctionFor(
              `junction:${mod.id}:assess`,
              spineX,
              centerY,
              [first, second],
            ),
          );
          cursorY += ASSESS_H;
        } else {
          mod.assessments.forEach((assessment, index) => {
            const centerY = cursorY + ASSESS_H / 2;
            nodes.push({
              node: assessment,
              x: columnX,
              y: cursorY,
              width: columnWidth,
              height: ASSESS_H,
              column: "branch",
            });
            connectors.push(
              connector(
                `assessment:${assessment.id}`,
                `M ${spineX} ${centerY} H ${columnX}`,
                "assessment",
                assessment.status,
                assessment.partial,
                [assessment.id],
              ),
            );
            junctions.push(
              junctionFor(
                `junction:${mod.id}:assess:${index}`,
                spineX,
                centerY,
                [assessment],
              ),
            );
            cursorY += ASSESS_H;
            if (index < mod.assessments.length - 1) {
              cursorY += ROW_GAP_NARROW;
            }
          });
        }
        if (mod.branches.length > 0) cursorY += ROW_GAP_NARROW;
      }

      mod.branches.forEach((branch, index) => {
        const height = branchHeight(branch.kind);
        const centerY = cursorY + height / 2;
        nodes.push({
          node: branch,
          x: columnX,
          y: cursorY,
          width: columnWidth,
          height,
          column: "branch",
        });
        connectors.push(
          connector(
            `branch:${branch.id}`,
            `M ${spineX} ${centerY} H ${columnX}`,
            "branch",
            branch.status,
            branch.partial,
            [branch.id],
          ),
        );
        junctions.push(
          junctionFor(
            `junction:${mod.id}:branch:${index}`,
            spineX,
            centerY,
            [branch],
          ),
        );
        cursorY += height;
        if (index < mod.branches.length - 1) {
          cursorY += ROW_GAP_NARROW;
        }
      });

      lastModuleBottom = cursorY;
      if (moduleIndex < phase.modules.length - 1) {
        cursorY += MODULE_BOTTOM_GAP_NARROW;
      }
    });

    connectors.push(
      connector(
        `spine:${phase.id}`,
        `M ${spineX} ${firstModuleTop} V ${lastModuleBottom}`,
        "spine",
        "upcoming",
        false,
        [],
      ),
    );
    if (allModulesComplete) {
      connectors.push(
        connector(
          `spine-progress:${phase.id}`,
          `M ${spineX} ${firstModuleTop} V ${lastModuleBottom}`,
          "spine-progress",
          "complete",
          false,
          [],
        ),
      );
    } else if (currentModuleCenterY !== null) {
      connectors.push(
        connector(
          `spine-progress:${phase.id}`,
          `M ${spineX} ${firstModuleTop} V ${currentModuleCenterY}`,
          "spine-progress",
          "complete",
          false,
          [],
        ),
      );
    }

    cursorY = lastModuleBottom;
  });

  return {
    width,
    height: cursorY + BOTTOM_PAD,
    breakpoint: "narrow",
    showPhaseSummary: false,
    spineX,
    phases,
    nodes,
    connectors,
    junctions,
  };
}

/**
 * Pure deterministic layout: same model + width always yields identical geometry.
 * Wide canvases branch left/right of a central spine; narrow canvases use a left rail.
 */
export function layoutRoadmap(
  model: RoadmapModel,
  width: number,
): RoadmapLayout {
  const safeWidth =
    Number.isFinite(width) && width > 0 ? Math.round(width) : 1080;
  return safeWidth >= WIDE_MIN_WIDTH
    ? layoutWide(model, safeWidth)
    : layoutNarrow(model, Math.max(240, safeWidth));
}
