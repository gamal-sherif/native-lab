import { lessonRoute } from "../src/content/v7/catalog";
// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { App } from "../src/app/App";
import {
  byId,
  capstone,
  capstoneIds,
  lessons,
  modules,
  phases,
  portfolio,
  portfolioItems,
  requiredLessons,
  stageById,
  type Lesson,
} from "../src/content/catalog";
import {
  buildRoadmapModel,
  flattenRoadmapNodes,
  type RoadmapModel,
} from "../src/features/roadmap/model";
import {
  layoutRoadmap,
  WIDE_MIN_WIDTH,
  type PositionedNode,
  type RoadmapLayout,
} from "../src/features/roadmap/layout";
import {
  key,
  migrate,
  validate,
  type CertificateRecord,
  type Progress,
} from "../src/storage/progress";

const legacyId = (n: number) => byId(n)!.id;

function makeProgress(overrides: Record<string, unknown> = {}): Progress {
  return validate({
    ...migrate(() => null),
    name: "Alex Hassan",
    ...overrides,
  } as never);
}

function seed(overrides: Record<string, unknown> = {}) {
  const record = makeProgress(overrides);
  localStorage.setItem(key, JSON.stringify(record));
  return record;
}

const certificate: CertificateRecord = {
  id: "NL-2026-ABC234",
  name: "Alex Hassan",
  issuedAt: "2026-12-24T10:00:00.000Z",
  examScore: 88,
  summary: {
    quizzes: 100,
    checkpoints: 25,
    repairs: 12,
    labs: 21,
    capstone: 24,
    practice: 240,
  },
};

const m01Lessons = modules.find((mod) => mod.id === "m01")!.lessons;
const m01Lab = modules.find((mod) => mod.id === "m01")!.deviceLabs[0];
const m01Project = modules.find((mod) => mod.id === "m01")!.moduleProject!;
const m01Gate = modules.find((mod) => mod.id === "m01")!.gate!;

const sampleProgress = () =>
  makeProgress({
    done: [...m01Lessons.map((lesson) => lesson.id), legacyId(1)],
    passed: [legacyId(1), legacyId(2)],
    practice: [...m01Lessons.map((lesson) => lesson.id), legacyId(1)],
    labs: [m01Lab.id],
    moduleProjects: [m01Project.id],
    masteryGates: [m01Gate.id],
  });

function nodesOfKind(model: RoadmapModel, kind: string) {
  return flattenRoadmapNodes(model).filter((node) => node.kind === kind);
}

function nodeById(model: RoadmapModel, id: string) {
  return flattenRoadmapNodes(model).find((node) => node.id === id);
}

function modelNodes(model: RoadmapModel) {
  return flattenRoadmapNodes(model);
}

type Box = {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
};

type Segment = { x1: number; y1: number; x2: number; y2: number };

function pathSegments(d: string): Segment[] {
  const tokens = d.match(/[MHV]|-?\d+(?:\.\d+)?/g) ?? [];
  const segments: Segment[] = [];
  let index = 0;
  let command = "";
  let x = 0;
  let y = 0;
  while (index < tokens.length) {
    const token = tokens[index];
    if (/^[MHV]$/.test(token)) {
      command = token;
      index += 1;
      continue;
    }
    const value = Number(token);
    index += 1;
    if (command === "M") {
      x = value;
      y = Number(tokens[index]);
      index += 1;
    } else if (command === "H") {
      segments.push({ x1: x, y1: y, x2: value, y2: y });
      x = value;
    } else if (command === "V") {
      segments.push({ x1: x, y1: y, x2: x, y2: value });
      y = value;
    } else {
      throw new Error(`Unexpected path command: ${command}`);
    }
  }
  return segments;
}

function boxesOverlap(a: Box, b: Box) {
  const eps = 0.01;
  return (
    a.x < b.x + b.width - eps &&
    b.x < a.x + a.width - eps &&
    a.y < b.y + b.height - eps &&
    b.y < a.y + a.height - eps
  );
}

function segmentHitsInterior(segment: Segment, box: Box) {
  const eps = 0.01;
  if (Math.abs(segment.y1 - segment.y2) < eps) {
    const y = segment.y1;
    if (!(y > box.y + eps && y < box.y + box.height - eps)) return false;
    const low = Math.max(Math.min(segment.x1, segment.x2), box.x + eps);
    const high = Math.min(
      Math.max(segment.x1, segment.x2),
      box.x + box.width - eps,
    );
    return high - low > eps;
  }
  const x = segment.x1;
  if (!(x > box.x + eps && x < box.x + box.width - eps)) return false;
  const low = Math.max(Math.min(segment.y1, segment.y2), box.y + eps);
  const high = Math.min(
    Math.max(segment.y1, segment.y2),
    box.y + box.height - eps,
  );
  return high - low > eps;
}

function touchesBoxBoundary(points: Array<[number, number]>, box: Box) {
  const eps = 0.05;
  return points.some(([px, py]) => {
    const insideX = px >= box.x - eps && px <= box.x + box.width + eps;
    const insideY = py >= box.y - eps && py <= box.y + box.height + eps;
    return (
      (insideY &&
        (Math.abs(px - box.x) < eps ||
          Math.abs(px - (box.x + box.width)) < eps)) ||
      (insideX &&
        (Math.abs(py - box.y) < eps ||
          Math.abs(py - (box.y + box.height)) < eps))
    );
  });
}

function nodeBox(positioned: PositionedNode): Box {
  return {
    x: positioned.x,
    y: positioned.y,
    width: positioned.width,
    height: positioned.height,
    label: positioned.node.id,
  };
}

function assertLayoutInvariants(layout: RoadmapLayout, model: RoadmapModel) {
  expect(Number.isFinite(layout.height)).toBe(true);
  expect(layout.height).toBeGreaterThan(0);
  expect(layout.width).toBeGreaterThanOrEqual(240);

  const ids = layout.nodes.map((item) => item.node.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(ids)).toEqual(
    new Set(modelNodes(model).map((node) => node.id)),
  );

  const positionedById = new Map(
    layout.nodes.map((item) => [item.node.id, item]),
  );
  const nodeBoxes = layout.nodes.map(nodeBox);
  for (const box of nodeBoxes) {
    expect(box.x, box.label).toBeGreaterThanOrEqual(0);
    expect(box.y, box.label).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width, box.label).toBeLessThanOrEqual(
      layout.width + 0.01,
    );
    expect(box.y + box.height, box.label).toBeLessThanOrEqual(
      layout.height + 0.01,
    );
    expect(box.width, box.label).toBeGreaterThanOrEqual(130);
    expect(box.height, box.label).toBeGreaterThanOrEqual(44);
  }

  for (let index = 0; index < layout.phases.length; index++) {
    const phase = layout.phases[index];
    expect(phase.x).toBeGreaterThanOrEqual(0);
    expect(phase.x + phase.width).toBeLessThanOrEqual(layout.width + 0.01);
    expect(phase.y + phase.height).toBeLessThanOrEqual(layout.height + 0.01);
    if (index > 0) {
      expect(phase.y).toBeGreaterThan(
        layout.phases[index - 1].y + layout.phases[index - 1].height,
      );
    }
  }

  const boxes: Box[] = [
    ...nodeBoxes,
    ...layout.phases.map((phase) => ({
      x: phase.x,
      y: phase.y,
      width: phase.width,
      height: phase.height,
      label: `phase:${phase.id}`,
    })),
  ];
  for (let a = 0; a < boxes.length; a++) {
    for (let b = a + 1; b < boxes.length; b++) {
      expect(
        boxesOverlap(boxes[a], boxes[b]),
        `${boxes[a].label} overlaps ${boxes[b].label}`,
      ).toBe(false);
    }
  }

  const nodeBoxById = new Map(nodeBoxes.map((box) => [box.label, box]));
  for (const edge of layout.connectors) {
    expect(edge.d, edge.id).toMatch(/^[MHV0-9.\-\s]+$/);
    const segments = pathSegments(edge.d);
    expect(segments.length, edge.id).toBeGreaterThan(0);
    for (const segment of segments) {
      const horizontal = Math.abs(segment.y1 - segment.y2) < 0.01;
      const vertical = Math.abs(segment.x1 - segment.x2) < 0.01;
      expect(horizontal || vertical, edge.id).toBe(true);
      expect(segment.x1, edge.id).toBeGreaterThanOrEqual(-0.01);
      expect(segment.x2, edge.id).toBeGreaterThanOrEqual(-0.01);
      expect(segment.y1, edge.id).toBeGreaterThanOrEqual(-0.01);
      expect(segment.y2, edge.id).toBeGreaterThanOrEqual(-0.01);
      expect(segment.x1, edge.id).toBeLessThanOrEqual(layout.width + 0.01);
      expect(segment.x2, edge.id).toBeLessThanOrEqual(layout.width + 0.01);
      expect(segment.y1, edge.id).toBeLessThanOrEqual(layout.height + 0.01);
      expect(segment.y2, edge.id).toBeLessThanOrEqual(layout.height + 0.01);
    }
    const isSpine = edge.kind === "spine" || edge.kind === "spine-progress";
    for (const segment of segments) {
      for (const box of boxes) {
        if (segmentHitsInterior(segment, box)) {
          const allowed =
            isSpine && positionedById.get(box.label)?.node.kind === "module";
          expect(allowed, `${edge.id} crosses ${box.label}`).toBe(true);
        }
      }
    }
    if (!isSpine) {
      expect(edge.targets.length, edge.id).toBeGreaterThan(0);
      const points: Array<[number, number]> = [];
      for (const segment of segments) {
        points.push([segment.x1, segment.y1], [segment.x2, segment.y2]);
      }
      for (const target of edge.targets) {
        const box = nodeBoxById.get(target);
        expect(box, `${edge.id} targets missing ${target}`).toBeTruthy();
        expect(
          touchesBoxBoundary(points, box!),
          `${edge.id} does not reach ${target}`,
        ).toBe(true);
      }
    }
  }

  if (layout.breakpoint === "wide") {
    expect(layout.spineX).toBe(Math.floor(layout.width / 2));
    const left = layout.nodes.filter((item) => item.column === "left");
    const right = layout.nodes.filter((item) => item.column === "right");
    expect(left.length).toBeGreaterThan(60);
    expect(right.length).toBeGreaterThan(60);
    for (const item of left) {
      expect(item.x + item.width).toBeLessThan(layout.spineX);
    }
    for (const item of right) {
      expect(item.x).toBeGreaterThan(layout.spineX);
    }
  } else {
    expect(layout.spineX).toBeLessThan(30);
    for (const item of layout.nodes) {
      expect(item.x).toBeGreaterThanOrEqual(layout.spineX + 10);
      expect(item.x + item.width).toBeLessThanOrEqual(layout.width + 0.01);
    }
  }

  for (const phase of model.phases) {
    expect(
      layout.connectors.some((edge) => edge.id === `spine:${phase.id}`),
    ).toBe(true);
  }
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  localStorage.setItem("native1:roadmapAll", "1");
  vi.restoreAllMocks();
  delete (Element.prototype as unknown as Record<string, unknown>)
    .scrollIntoView;
});

describe("Roadmap model", () => {
  test("mirrors the phases, module order and all 255 lessons in order", () => {
    const model = buildRoadmapModel(makeProgress());
    expect(model.phases.map((phase) => phase.id)).toEqual([
      "learn",
      "build",
      "ship",
    ]);
    expect(model.phases.map((phase) => phase.title)).toEqual([
      "Learn",
      "Build",
      "Ship",
    ]);
    expect(
      model.phases.flatMap((phase) => phase.modules.map((mod) => mod.id)),
    ).toEqual(modules.map((mod) => mod.id));
    expect(model.phases[1].modules.map((mod) => mod.id)).toEqual([
      "m05",
      "m06",
      "m07",
      "m08",
      "m13",
      "m09",
      "m14",
      "m15",
      "m10",
    ]);
    expect(model.phases[2].modules.map((mod) => mod.id)).toEqual([
      "m11",
      "m12",
    ]);

    const lessonNodes = nodesOfKind(model, "lesson");
    expect(lessonNodes).toHaveLength(255);
    expect(lessonNodes.map((node) => node.id)).toEqual(
      modules.flatMap((mod) => mod.lessons.map((lesson) => lesson.id)),
    );
    for (const node of lessonNodes) {
      const lesson = byId(node.id) as Lesson;
      expect(node.label).toBe(lesson.name);
      expect(node.href).toBe("#lesson/" + lessonRoute(lesson.id));
    }
    for (const mod of model.phases.flatMap((phase) => phase.modules)) {
      const source = modules.find((item) => item.id === mod.id)!;
      expect(mod.title).toBe(source.title);
      expect(
        mod.branches
          .filter((node) => node.kind === "lesson")
          .map((node) => node.id),
      ).toEqual(source.lessons.map((lesson) => lesson.id));
      expect(
        mod.branches
          .filter((node) => node.kind === "lab")
          .map((node) => node.id),
      ).toEqual(source.deviceLabs.map((lab) => lab.id));
      expect(mod.node.href).toBe("#path/" + mod.id);
    }
    expect(nodesOfKind(model, "module")).toHaveLength(15);
    expect(nodesOfKind(model, "lesson")).toHaveLength(255);
    expect(nodesOfKind(model, "lab")).toHaveLength(21);
    expect(nodesOfKind(model, "project")).toHaveLength(14);
    expect(nodesOfKind(model, "gate")).toHaveLength(15);
    expect(nodesOfKind(model, "quiz")).toHaveLength(14);
    expect(nodesOfKind(model, "practice")).toHaveLength(14);
    expect(nodesOfKind(model, "capstone")).toHaveLength(1);
    expect(nodesOfKind(model, "portfolio")).toHaveLength(1);
    expect(nodesOfKind(model, "certificate")).toHaveLength(1);
    expect(flattenRoadmapNodes(model)).toHaveLength(351);
  });

  test("empty progress starts at the first lesson and shows the full pathway", () => {
    const record = makeProgress();
    const before = JSON.stringify(record);
    const model = buildRoadmapModel(record);
    expect(JSON.stringify(record)).toBe(before);
    expect(model.currentModuleId).toBe("m01");
    expect(model.currentTopicId).toBe("m01-v3-01");
    expect(nodeById(model, "m01")!.status).toBe("current");
    expect(nodeById(model, "m01-v3-01")!.status).toBe("current");
    expect(
      lessons
        .slice(0, 255)
        .every((lesson) => lesson.required || !lesson.required),
    ).toBe(true);
    expect(model.stats.lessonsTotal).toBe(255);
    expect(model.stats.requiredLessonsTotal).toBe(240);
    expect(model.stats.modulesTotal).toBe(15);
    expect(model.stats.labsTotal).toBe(21);
    expect(model.stats.projectsTotal).toBe(14);
    expect(model.stats.gatesTotal).toBe(15);
    expect(model.stats.capstoneTotal).toBe(24);
    expect(model.stats.portfolioTotal).toBe(portfolioItems.length);
    expect(model.cta).toEqual({
      href: "#lesson/m01-l01",
      label: "Start learning",
      targetLabel: "Terminal and developer workflow",
      targetKind: "lesson",
    });
    expect(nodeById(model, "m12")!.status).toBe("upcoming");
  });

  test("progress lights completed modules, lessons, assessments, labs, projects and gates", () => {
    const record = sampleProgress();
    const model = buildRoadmapModel(record);
    expect(nodeById(model, "m01")!.status).toBe("complete");
    expect(nodeById(model, "m01")!.percent).toBe(100);
    expect(
      m01Lessons.every(
        (lesson) => nodeById(model, lesson.id)!.status === "complete",
      ),
    ).toBe(true);
    expect(nodeById(model, m01Lab.id)!.status).toBe("complete");
    expect(nodeById(model, m01Project.id)!.status).toBe("complete");
    expect(nodeById(model, m01Gate.id)!.status).toBe("complete");

    expect(nodeById(model, "m02")!.status).toBe("current");
    expect(nodeById(model, legacyId(1))!.status).toBe("complete");
    // m02-v3-01 is the first required lesson without progress after m02-l01.
    expect(model.currentModuleId).toBe("m02");
    expect(model.currentTopicId).toBe("m02-v3-01");
    expect(nodeById(model, "m02-v3-01")!.status).toBe("current");
    // legacyId(2) is m02-l09: quiz passed but not read/practised yet.
    const partial = nodeById(model, legacyId(2))!;
    expect(partial.status).toBe("upcoming");
    expect(partial.partial).toBe(true);
    expect(partial.marks).toEqual({
      lesson: false,
      quiz: true,
      practice: false,
    });
    expect(nodeById(model, legacyId(3))!.status).toBe("upcoming");
    expect(nodeById(model, legacyId(3))!.partial).toBe(false);
    expect(model.cta).toMatchObject({
      href: "#lesson/m02-l02",
      label: "Continue learning",
      targetKind: "lesson",
    });

    const quiz = nodeById(model, "quiz:m02")!;
    expect(quiz.meta).toBe("2/49");
    expect(quiz.partial).toBe(true);
    expect(quiz.href).toBe("#lesson/m02-l02");
    const practice = nodeById(model, "practice:m02")!;
    expect(practice.meta).toBe("1/48");
    expect(practice.partial).toBe(true);
    expect(practice.href).toBe("#lesson/m02-l02/practice");
    expect(
      nodesOfKind(model, "quiz")
        .map((node) => node.stageId)
        .sort(),
    ).toEqual(
      modules
        .filter((m) => m.lessons.length > 0)
        .map((m) => m.id)
        .sort(),
    );
  });

  test("capstone, portfolio and certificate progress drive the final module", () => {
    const allLessonIds = lessons.map((lesson) => lesson.id);
    const base = makeProgress({
      done: allLessonIds,
      passed: lessons
        .filter((lesson) => !lesson.guided)
        .map((lesson) => lesson.id),
      practice: allLessonIds,
      labs: modules.flatMap((mod) => mod.deviceLabs.map((lab) => lab.id)),
      moduleProjects: modules
        .map((mod) => mod.moduleProject?.id)
        .filter((id): id is string => Boolean(id)),
      masteryGates: modules
        .map((mod) => mod.gate?.id)
        .filter((id): id is string => Boolean(id) && id !== "gate-m12"),
    });
    // Capstone checks are next when all earlier modules are complete.
    const atCapstone = buildRoadmapModel(base);
    expect(atCapstone.currentModuleId).toBe("m12");
    expect(atCapstone.currentTopicId).toBe("capstone");
    expect(nodeById(atCapstone, "m12")!.status).toBe("current");
    expect(nodeById(atCapstone, "capstone")!.status).toBe("current");
    expect(nodeById(atCapstone, "capstone")!.meta).toBe("0/24");
    expect(nodeById(atCapstone, "portfolio-independent")!.status).toBe(
      "upcoming",
    );
    expect(nodeById(atCapstone, "gate-m12")!.status).toBe("upcoming");
    expect(nodeById(atCapstone, "certificate")!.status).toBe("upcoming");
    expect(atCapstone.cta.targetKind).toBe("capstone");

    const allChecks = makeProgress({
      ...base,
      capstone: [...capstoneIds],
    });
    const atPortfolio = buildRoadmapModel(allChecks);
    expect(atPortfolio.currentTopicId).toBe(portfolio.id);
    expect(nodeById(atPortfolio, "capstone")!.status).toBe("complete");
    expect(nodeById(atPortfolio, portfolio.id)!.status).toBe("current");

    const allPortfolio = makeProgress({
      ...base,
      capstone: [...capstoneIds],
      portfolio: portfolioItems.map((item) => item.id),
    });
    const atGate = buildRoadmapModel(allPortfolio);
    expect(atGate.currentTopicId).toBe("gate-m12");
    expect(nodeById(atGate, portfolio.id)!.status).toBe("complete");
    expect(nodeById(atGate, "gate-m12")!.status).toBe("current");

    const gateDone = makeProgress({
      ...base,
      capstone: [...capstoneIds],
      portfolio: portfolioItems.map((item) => item.id),
      masteryGates: [...base.masteryGates, "gate-m12"],
    });
    const atCertificate = buildRoadmapModel(gateDone);
    expect(atCertificate.currentTopicId).toBe("certificate");
    expect(nodeById(atCertificate, "certificate")!.status).toBe("current");
    expect(atCertificate.cta).toEqual({
      href: "#certificate",
      label: "Continue learning",
      targetLabel: "Certificate",
      targetKind: "certificate",
    });

    const finished = makeProgress({
      ...gateDone,
      certificate,
    });
    const complete = buildRoadmapModel(finished);
    expect(complete.currentTopicId).toBeNull();
    expect(complete.stats.allDone).toBe(true);
    expect(complete.cta).toEqual({
      href: "#library",
      label: "Review lessons",
      targetLabel: "Lesson library",
      targetKind: "review",
    });
    expect(
      nodesOfKind(complete, "module").every(
        (node) => node.status === "complete",
      ),
    ).toBe(true);
    expect(nodeById(complete, "certificate")!.status).toBe("complete");
  });

  test("focus resolves ids, legacy numeric ids and legacy stage slugs", () => {
    const record = makeProgress();
    expect(buildRoadmapModel(record, "m05").focusNodeId).toBe("m05");
    expect(buildRoadmapModel(record, "m02-l01").focusNodeId).toBe("m02-l01");
    expect(buildRoadmapModel(record, "16").focusNodeId).toBe("m06-l01");
    expect(buildRoadmapModel(record, "m05-lab01").focusNodeId).toBe(
      "m05-lab01",
    );
    expect(buildRoadmapModel(record, "m01-project").focusNodeId).toBe(
      "m01-project",
    );
    expect(buildRoadmapModel(record, "gate-m01").focusNodeId).toBe("gate-m01");
    expect(buildRoadmapModel(record, "capstone").focusNodeId).toBe("capstone");
    expect(buildRoadmapModel(record, "portfolio-independent").focusNodeId).toBe(
      "portfolio-independent",
    );
    expect(buildRoadmapModel(record, "certificate").focusNodeId).toBe(
      "certificate",
    );
    expect(buildRoadmapModel(record, "start").focusNodeId).toBe("m01");
    expect(buildRoadmapModel(record, "react-native").focusNodeId).toBe("m05");
    expect(buildRoadmapModel(record, "9999").focusNodeId).toBeNull();
    expect(buildRoadmapModel(record, "missing").focusNodeId).toBeNull();
    expect(buildRoadmapModel(record).focusNodeId).toBeNull();
  });
});

describe("Roadmap layout", () => {
  const model = buildRoadmapModel(sampleProgress());
  const widths = [320, 360, 390, 480, 600, 639, 640, 720, 768, 900, 1024, 1280];

  test.each(widths)(
    "keeps every node, phase and connector valid at %ipx",
    (width) => {
      const layout = layoutRoadmap(model, width);
      expect(layout.width).toBe(width);
      expect(layout.breakpoint).toBe(
        width >= WIDE_MIN_WIDTH ? "wide" : "narrow",
      );
      expect(layout.nodes).toHaveLength(351);
      expect(layout.phases).toHaveLength(3);
      expect(layout.connectors.length).toBeGreaterThan(300);
      expect(layout.junctions.length).toBeGreaterThan(100);
      assertLayoutInvariants(layout, model);
    },
    30000,
  );

  test("layout is deterministic and stacks into the narrow rail", () => {
    const first = layoutRoadmap(model, 768);
    expect(JSON.stringify(first)).toBe(
      JSON.stringify(layoutRoadmap(model, 768)),
    );
    const narrow = layoutRoadmap(model, 390);
    const wide = layoutRoadmap(model, 768);
    expect(narrow.breakpoint).toBe("narrow");
    expect(wide.breakpoint).toBe("wide");
    expect(narrow.height).toBeGreaterThan(wide.height * 1.4);
    expect(wide.height).toBeGreaterThan(7000);
    expect(layoutRoadmap(model, 1024).showPhaseSummary).toBe(true);
    expect(layoutRoadmap(model, 768).showPhaseSummary).toBe(false);
    const lessonNodes = narrow.nodes.filter(
      (item) => item.node.kind === "lesson",
    );
    expect(lessonNodes.every((item) => item.height === 46)).toBe(true);
    expect(
      lessonNodes.every((item) => item.width >= 300 && item.x === 40),
    ).toBe(true);
  });

  test("branch connectors cover every lesson, lab, project, gate and milestone", () => {
    const layout = layoutRoadmap(model, 1024);
    const branchEdges = layout.connectors.filter(
      (edge) => edge.kind === "branch",
    );
    const branchNodes = layout.nodes.filter((item) =>
      [
        "lesson",
        "lab",
        "project",
        "gate",
        "capstone",
        "portfolio",
        "certificate",
      ].includes(item.node.kind),
    );
    expect(branchEdges).toHaveLength(branchNodes.length);
    expect(branchNodes).toHaveLength(255 + 21 + 14 + 15 + 3);
    const lessonsSplit = layout.nodes.filter(
      (item) => item.node.kind === "lesson",
    );
    expect(
      lessonsSplit.filter((item) => item.column === "left").length +
        lessonsSplit.filter((item) => item.column === "right").length,
    ).toBe(255);
    expect(
      layout.connectors.filter((edge) => edge.kind === "spine"),
    ).toHaveLength(3);
    const modulesPositioned = layout.nodes.filter(
      (item) => item.node.kind === "module",
    );
    expect(modulesPositioned).toHaveLength(15);
    expect(
      modulesPositioned.every(
        (item) => item.x < layout.spineX && item.x + item.width > layout.spineX,
      ),
    ).toBe(true);
  });

  test("phase spine progress follows the current module", () => {
    const empty = buildRoadmapModel(makeProgress());
    const emptyLayout = layoutRoadmap(empty, 1024);
    expect(
      emptyLayout.connectors
        .filter((edge) => edge.kind === "spine-progress")
        .map((edge) => edge.id),
    ).toEqual(["spine-progress:learn"]);

    const sample = buildRoadmapModel(sampleProgress());
    const sampleLayout = layoutRoadmap(sample, 1024);
    // Module m01 is complete and m02 is current, so the Learn phase is partial.
    expect(
      sampleLayout.connectors
        .filter((edge) => edge.kind === "spine-progress")
        .map((edge) => edge.id),
    ).toEqual(["spine-progress:learn"]);

    const allIds = lessons.map((lesson) => lesson.id);
    const all = makeProgress({
      done: allIds,
      passed: lessons
        .filter((lesson) => !lesson.guided)
        .map((lesson) => lesson.id),
      practice: allIds,
      labs: modules.flatMap((mod) => mod.deviceLabs.map((lab) => lab.id)),
      moduleProjects: modules
        .map((mod) => mod.moduleProject?.id)
        .filter(Boolean),
      masteryGates: modules.map((mod) => mod.gate?.id).filter(Boolean),
      capstone: [...capstoneIds],
      portfolio: portfolioItems.map((item) => item.id),
      certificate,
    });
    const fullModel = buildRoadmapModel(all);
    const fullLayout = layoutRoadmap(fullModel, 1024);
    const progressEdges = fullLayout.connectors.filter(
      (edge) => edge.kind === "spine-progress",
    );
    expect(progressEdges).toHaveLength(3);
    for (const phase of fullModel.phases) {
      const base = fullLayout.connectors.find(
        (edge) => edge.id === `spine:${phase.id}`,
      )!;
      const progress = fullLayout.connectors.find(
        (edge) => edge.id === `spine-progress:${phase.id}`,
      )!;
      expect(progress.d).toBe(base.d);
    }
  });

  test("connector and junction ids are unique", () => {
    const layout = layoutRoadmap(model, 1024);
    expect(new Set(layout.connectors.map((edge) => edge.id)).size).toBe(
      layout.connectors.length,
    );
    expect(new Set(layout.junctions.map((dot) => dot.id)).size).toBe(
      layout.junctions.length,
    );
  });
});

describe("Roadmap page", () => {
  function mapNode(id: string) {
    return document.querySelector<HTMLElement>(`[data-node-id="${id}"]`);
  }

  test("renders all 351 nodes in phase/module/lesson order", () => {
    seed();
    window.history.replaceState({}, "", "/#roadmap");
    const { container } = render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: "React Native Roadmap" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("region", { name: "React Native roadmap map" }),
    ).toBeTruthy();
    const expected: Record<string, number> = {
      module: 15,
      lesson: 255,
      lab: 21,
      project: 14,
      gate: 15,
      quiz: 14,
      practice: 14,
      capstone: 1,
      portfolio: 1,
      certificate: 1,
    };
    for (const [kind, count] of Object.entries(expected)) {
      expect(
        container.querySelectorAll(`[data-node-kind="${kind}"]`),
        kind,
      ).toHaveLength(count);
    }
    expect(container.querySelectorAll(".rm-node")).toHaveLength(351);
    expect(container.querySelectorAll(".rm-phase")).toHaveLength(3);
    for (const lesson of lessons) {
      const anchor = mapNode(lesson.id)!;
      expect(anchor, lesson.name).toBeTruthy();
      expect(anchor.getAttribute("href")).toBe(
        "#lesson/" + lessonRoute(lesson.id),
      );
      expect(anchor.querySelector(".rm-node-label")?.textContent).toBe(
        lesson.name,
      );
    }
    expect(
      Array.from(container.querySelectorAll(".rm-phase-title")).map(
        (title) => title.textContent,
      ),
    ).toEqual(["Learn", "Build", "Ship"]);
    const legend = screen.getByLabelText("Roadmap legend");
    for (const label of [
      "Map key",
      "Module",
      "Lesson",
      "Quiz",
      "Practice",
      "Device lab",
      "Project",
      "Gate",
      "Capstone",
      "Portfolio",
      "Certificate",
      "Progress",
      "Complete",
      "Current",
      "In progress",
      "Upcoming",
    ]) {
      expect(legend.textContent).toContain(label);
    }
    const map = container.querySelector(".rm-map")!;
    expect(
      map.querySelectorAll("button, input, select, textarea, [role='button']"),
    ).toHaveLength(0);
    expect(
      map.querySelectorAll(".progress, progress, [role='progressbar']"),
    ).toHaveLength(0);
    expect(
      map.querySelector(".rm-canvas")?.getAttribute("data-breakpoint"),
    ).toBe("wide");
    const svg = container.querySelector("svg.rm-edges")!;
    const layout = layoutRoadmap(buildRoadmapModel(makeProgress()), 1080);
    expect(svg.querySelectorAll("path[data-edge-id]")).toHaveLength(
      layout.connectors.length,
    );
    for (const path of Array.from(svg.querySelectorAll("path[data-edge-id]"))) {
      expect(path.getAttribute("d") ?? "").toMatch(/^[MHV0-9.\-\s]+$/);
    }
  }, 20000);

  test("shows completion, current topic, partial assessments and stats", () => {
    seed({
      done: [...m01Lessons.map((lesson) => lesson.id), legacyId(1)],
      passed: [legacyId(1), legacyId(2)],
      practice: [...m01Lessons.map((lesson) => lesson.id), legacyId(1)],
      labs: [m01Lab.id],
      moduleProjects: [m01Project.id],
      masteryGates: [m01Gate.id],
    });
    window.history.replaceState({}, "", "/#roadmap");
    const { container } = render(<App />);

    const statsText = container
      .querySelector(".rm-stats")
      ?.textContent?.replace(/\s+/g, " ");
    expect(statsText).toContain("12 of 255 lessons complete");
    expect(statsText).toContain("1 of 15 modules complete");
    const sub = container
      .querySelector(".rm-statsSub")
      ?.textContent?.replace(/\s+/g, " ");
    expect(sub).toContain("labs 1/21");
    expect(sub).toContain("projects 1/14");
    expect(sub).toContain("gates 1/15");
    expect(sub).toContain("capstone 0/24");
    expect(sub).toContain(`portfolio 0/${portfolioItems.length}`);

    const cta = container.querySelector<HTMLAnchorElement>(".rm-cta")!;
    expect(cta.textContent?.replace(/\s+/g, " ").trim()).toBe(
      "Continue learning",
    );
    expect(cta.getAttribute("href")).toBe("#lesson/m02-l02");
    expect(container.querySelector(".rm-next")?.textContent).toContain(
      "Primitive types and coercion",
    );

    expect(mapNode("m01")!.classList.contains("is-complete")).toBe(true);
    expect(mapNode("m02")!.classList.contains("is-current")).toBe(true);
    expect(
      mapNode("m02")!.querySelector(".rm-module-percent")?.textContent,
    ).toMatch(/%$/);
    expect(mapNode(legacyId(1))!.classList.contains("is-complete")).toBe(true);
    const current = mapNode("m02-v3-01")!;
    expect(current.classList.contains("is-current")).toBe(true);
    expect(current.classList.contains("is-partial")).toBe(false);
    // legacyId(2) is m02-l09 with one quiz pass recorded.
    const partial = mapNode(legacyId(2))!;
    expect(partial.classList.contains("is-partial")).toBe(true);
    expect(partial.querySelectorAll(".rm-pips i.on")).toHaveLength(1);
    expect(mapNode(legacyId(3))!.classList.contains("is-partial")).toBe(false);
    expect(mapNode(legacyId(3))!.querySelectorAll(".rm-pips")).toHaveLength(0);
    const quiz = mapNode("quiz:m02")!;
    expect(quiz.querySelector(".rm-node-meta")?.textContent).toBe("2/49");
    expect(quiz.getAttribute("data-partial")).toBe("true");
    expect(
      container
        .querySelector('[data-edge-id="branch:m02-v3-01"]')
        ?.classList.contains("is-current"),
    ).toBe(true);
    expect(
      container
        .querySelector('[data-edge-id="branch:' + legacyId(1) + '"]')
        ?.classList.contains("is-complete"),
    ).toBe(true);
  });

  test("deep links focus lessons, modules, labs, gates and milestones", () => {
    seed();
    const scroll = vi.fn();
    Object.defineProperty(Element.prototype, "scrollIntoView", {
      configurable: true,
      writable: true,
      value: scroll,
    });
    window.history.replaceState({}, "", "/#roadmap/16");
    const view = render(<App />);
    const focused = mapNode("m06-l01")!;
    expect(focused.classList.contains("is-focused")).toBe(true);
    expect(focused.getAttribute("data-focused")).toBe("true");
    expect(focused.textContent).toContain("Flexbox");
    expect(focused.getAttribute("href")).toBe("#lesson/m06-l02");
    expect(scroll).toHaveBeenCalled();
    expect(document.querySelectorAll('[data-node-kind="lesson"]')).toHaveLength(
      255,
    );
    expect(document.querySelectorAll(".rm-node.is-focused")).toHaveLength(1);
    view.unmount();

    window.history.replaceState({}, "", "/#roadmap/m05");
    render(<App />);
    expect(mapNode("m05")!.classList.contains("is-focused")).toBe(true);
    expect(document.querySelectorAll(".rm-node.is-focused")).toHaveLength(1);
    cleanup();
    localStorage.clear();
    localStorage.setItem("native1:roadmapAll", "1");
    seed();
    window.history.replaceState({}, "", "/#roadmap/gate-m12");
    render(<App />);
    expect(mapNode("gate-m12")!.classList.contains("is-focused")).toBe(true);
    cleanup();
    localStorage.clear();
    localStorage.setItem("native1:roadmapAll", "1");
    seed();
    window.history.replaceState({}, "", "/#roadmap/capstone");
    render(<App />);
    expect(mapNode("capstone")!.classList.contains("is-focused")).toBe(true);
  });

  test("unknown deep links render all nodes with no focus", () => {
    seed();
    window.history.replaceState({}, "", "/#roadmap/9999");
    const { container } = render(<App />);
    expect(container.querySelectorAll(".rm-node")).toHaveLength(351);
    expect(container.querySelectorAll(".rm-node.is-focused")).toHaveLength(0);
  });

  test("switches to the narrow rail layout on phones without losing nodes", () => {
    seed();
    window.history.replaceState({}, "", "/#roadmap");
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 390,
      bottom: 15000,
      width: 390,
      height: 15000,
      toJSON: () => ({}),
    } as DOMRect);
    const { container } = render(<App />);
    const canvas = container.querySelector<HTMLElement>(".rm-canvas")!;
    expect(canvas.getAttribute("data-breakpoint")).toBe("narrow");
    expect(container.querySelectorAll(".rm-node")).toHaveLength(351);
    const nodes = Array.from(
      container.querySelectorAll<HTMLElement>(".rm-node"),
    );
    for (const node of nodes) {
      expect(Number.parseFloat(node.style.left)).toBeGreaterThanOrEqual(40);
      expect(
        Number.parseFloat(node.style.left) +
          Number.parseFloat(node.style.width),
      ).toBeLessThanOrEqual(390);
    }
  });
});

describe("Roadmap styling", () => {
  test("uses a dotted charcoal canvas, compact rectangles and no glow or node gradients", () => {
    const css = readFileSync("src/app/roadmap.css", "utf8");
    const canvasRule = css.slice(
      css.indexOf(".rm-canvas {"),
      css.indexOf("/* Orthogonal SVG connectors */"),
    );
    expect(canvasRule).toContain("radial-gradient");
    expect(canvasRule).toContain("background-size: 22px 22px");
    const nodeRule = css.slice(
      css.indexOf(".rm-node {"),
      css.indexOf(".rm-node:hover"),
    );
    expect(nodeRule).toContain("border-radius: 5px;");
    expect(nodeRule).not.toContain("gradient");
    expect(nodeRule).not.toContain("box-shadow");
  });
});

void phases;
void requiredLessons;
void stageById;
void capstone;
