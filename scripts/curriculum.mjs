import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = resolve(root, "src/content/v7/curriculum.v7.json");
const outPath = resolve(root, "src/content/v7/source.ts");
const raw = readFileSync(sourcePath, "utf8");
const data = JSON.parse(raw);

function fail(message) {
  throw new Error("Curriculum v7 validation failed: " + message);
}

if (data.schemaVersion !== "7.0.0") fail("unexpected schemaVersion " + data.schemaVersion);
if (!Array.isArray(data.phases) || data.phases.length !== 3) fail("expected 3 phases");
if (!Array.isArray(data.modules) || data.modules.length !== 15) fail("expected 15 modules");

const moduleIds = new Set(data.modules.map((m) => m.id));
if (moduleIds.size !== data.modules.length) fail("duplicate module ids");
const orderedModules = [...data.modules].sort((a, b) => a.order - b.order);
if (orderedModules.some((m, i) => m.order !== i + 1)) fail("module order is not contiguous");

const phaseModules = [];
for (const phase of [...data.phases].sort((a, b) => a.order - b.order)) {
  for (const id of phase.moduleIds) {
    if (!moduleIds.has(id)) fail("phase references unknown module " + id);
    phaseModules.push(id);
  }
}
if (phaseModules.join(",") !== orderedModules.map((m) => m.id).join(",")) {
  fail("phase.moduleIds order does not match module.order");
}

const lessons = [];
const nodeIds = new Set(data.roadmap.nodes.map((n) => n.id));
for (const mod of orderedModules) {
  if (mod.phaseId !== data.phases.find((p) => p.moduleIds.includes(mod.id))?.id) {
    fail("module phase mismatch " + mod.id);
  }
  if (mod.lessonCount !== mod.lessons.length) fail("lessonCount mismatch " + mod.id);
  const labs = mod.deviceLabs ?? [];
  if (mod.labCount !== labs.length) fail("labCount mismatch " + mod.id);
  const orders = mod.lessons.map((l) => l.roadmap?.order).sort((a, b) => a - b);
  if (orders.some((n, i) => n !== i + 1)) fail("lesson roadmap.order not contiguous " + mod.id);
  for (const lesson of mod.lessons) {
    if (!new Set(mod.lessons.map((l) => l.id)).has(lesson.id)) fail("lesson mismatch");
    if (lesson.roadmap?.parentId && lesson.roadmap.parentId !== mod.id) fail("lesson parent mismatch " + lesson.id);
    lessons.push(lesson);
  }
}
if (new Set(lessons.map((l) => l.id)).size !== lessons.length) fail("duplicate lesson ids");
const lessonIds = new Set(lessons.map((l) => l.id));

const allIds = new Set([
  ...moduleIds,
  ...lessonIds,
  ...data.modules.flatMap((m) => (m.deviceLabs ?? []).map((l) => l.id)),
  ...data.modules.filter((m) => m.moduleProject).map((m) => m.moduleProject.id),
  ...data.masteryGates.map((g) => g.id),
  "capstone",
  ...(data.capstone.checks ?? []).map((c) => c.id),
  data.capstone.independentPortfolioProject?.id,
  "certificate",
]);
// The 24 capstone checks are graded separately and are not roadmap graph nodes.
const graphIds = new Set([
  ...data.phases.map((p) => p.id),
  ...moduleIds,
  ...lessonIds,
  ...data.modules.flatMap((m) => (m.deviceLabs ?? []).map((l) => l.id)),
  ...data.modules.filter((m) => m.moduleProject).map((m) => m.moduleProject.id),
  ...data.masteryGates.map((g) => g.id),
  "capstone",
  data.capstone.independentPortfolioProject?.id,
  "certificate",
].filter(Boolean));
for (const id of graphIds) {
  if (!nodeIds.has(id)) fail("roadmap graph is missing node " + id);
}
for (const node of data.roadmap.nodes) {
  if (!graphIds.has(node.id)) fail("roadmap graph has unexpected node " + node.id);
}
for (const edge of data.roadmap.edges) {
  if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) fail("roadmap edge references unknown node");
  if (!["contains", "sequence"].includes(edge.type)) fail("unexpected roadmap edge type " + edge.type);
}
for (const node of data.roadmap.nodes) {
  if (node.parentId && !nodeIds.has(node.parentId)) fail("parentId missing " + node.id);
}

function checkRefs(owner, refs) {
  for (const ref of refs ?? []) {
    if (!allIds.has(ref)) fail(owner + " references unknown prerequisite " + ref);
  }
}
for (const mod of data.modules) {
  checkRefs("module " + mod.id, mod.prerequisites);
  for (const lesson of mod.lessons) checkRefs("lesson " + lesson.id, lesson.prerequisites);
  for (const lab of mod.deviceLabs ?? []) checkRefs("lab " + lab.id, lab.prerequisites);
  if (mod.moduleProject) checkRefs("project " + mod.moduleProject.id, mod.moduleProject.prerequisites);
}
for (const gate of data.masteryGates) checkRefs("gate " + gate.id, gate.prerequisites);
for (const check of data.capstone.checks) checkRefs("check " + check.id, check.prerequisites);
checkRefs("capstone", data.capstone.prerequisites);

const summary = data.summary;
if (summary.lessonCount !== lessons.length) fail("summary lessonCount mismatch");
if (summary.moduleCount !== data.modules.length) fail("summary moduleCount mismatch");
if (summary.deviceLabCount !== data.modules.reduce((n, m) => n + (m.deviceLabs?.length ?? 0), 0)) {
  fail("summary deviceLabCount mismatch");
}
const requiredLessons = lessons.filter((l) => l.required !== false).length;
const existing = lessons.filter((l) => l.origin === "existing").length;
const proposed = lessons.filter((l) => l.origin === "proposed").length;
if (existing !== 100 || proposed !== 155) {
  fail("expected 100 existing and 155 proposed lessons, got " + existing + "/" + proposed);
}

// Keep a cycle check on prerequisite references so malformed future exports fail fast.
const prereq = new Map();
for (const mod of data.modules) {
  prereq.set(mod.id, mod.prerequisites ?? []);
  for (const lesson of mod.lessons) prereq.set(lesson.id, lesson.prerequisites ?? []);
  for (const lab of mod.deviceLabs ?? []) prereq.set(lab.id, lab.prerequisites ?? []);
  if (mod.moduleProject) prereq.set(mod.moduleProject.id, mod.moduleProject.prerequisites ?? []);
}
for (const gate of data.masteryGates) prereq.set(gate.id, gate.prerequisites ?? []);
const state = new Map();
function visit(id, trail) {
  if (state.get(id) === 1) fail("prerequisite cycle: " + [...trail, id].join(" -> "));
  if (state.get(id) === 2) return;
  state.set(id, 1);
  for (const next of prereq.get(id) ?? []) visit(next, [...trail, id]);
  state.set(id, 2);
}
for (const id of prereq.keys()) if (!state.get(id)) visit(id, []);

const serialized = JSON.stringify(data);
const out = `// Generated by scripts/curriculum.mjs from curriculum.v7.json. Do not edit by hand.\nimport type { V7Curriculum } from "./types";\n\nexport const curriculumSource = JSON.parse(${JSON.stringify(serialized)}) as V7Curriculum;\n`;
writeFileSync(outPath, out);
console.log(
  "Curriculum v7 generated:",
  data.modules.length,
  "modules,",
  lessons.length,
  "lessons (" + existing + " existing, " + proposed + " proposed; " + requiredLessons + " required),",
  data.roadmap.nodes.length,
  "roadmap nodes."
);
