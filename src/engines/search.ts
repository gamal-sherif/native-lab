import { lessonTitle, moduleTitle } from "../locales/ui";
import { lessonRoute } from "../content/v7/catalog";
import { references, refSlug } from "../content/reference";
import { diagnostics, repairs } from "../content/diagnostics";
import Fuse from "fuse.js";
import {
  lessons,
  projects,
  phases,
  modules,
  deviceLabs,
  moduleProjects,
  masteryGates,
  capstoneChecks,
  byId,
} from "../content/catalog";
import { starters } from "../content/examples";
import { sourceFor } from "../content/snippets";
import { lessonSearchText } from "../content/v7/content";
import { lessonDetails } from "../content/lessonDetails";
import { lessonDetailsAr } from "../content/lessonDetailsAr";
import type { LessonDetail } from "../content/lessonTypes";
function detailText(detail?: LessonDetail) {
  if (!detail) return "";
  return [
    detail.goal,
    detail.why,
    ...detail.steps,
    ...detail.mistakes.flatMap((m) => [m.mistake, m.fix]),
    detail.android,
    ...detail.recap,
  ].join(" ");
}
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[ً-ْ]/g, "")
    .replace(/[^a-z0-9ء-ي]+/g, " ")
    .trim();
const aliases: Record<number, string> = {
  10: "setCount counter increment rerender",
  13: "onChangeText keyboard text field",
  14: "create button touch tap",
  16: "center items horizontally center view align justifycontent layout flex direction",
  18: "round corners rounded circle borderRadius",
  19: "fetch request api json network",
  20: "empty list loading error retry",
};
export const records = [
  ...lessons.map((l) => {
    const legacyId = l.legacyId;
    return {
      name: l.name,
      url: "lesson/" + lessonRoute(l.id),
      info: l.group,
      tags: [
        l.tags,
        lessonTitle("ar", l),
        moduleTitle("ar", l.moduleId, l.moduleTitle),
        lessonRoute(l.id),
        l.topicGroup,
        l.moduleTitle,
        l.phaseTitle,
        l.tier,
        legacyId ? aliases[legacyId] || "" : "",
      ].join(" "),
      desc: l.intro,
      body: [
        l.guided ? lessonSearchText(l) : l.explain,
        l.task,
        l.answer,
        l.subtopics.join(" "),
        l.objectives.join(" "),
        l.masteryChecklist.join(" "),
        l.commonMistakes.join(" "),
        l.interviewQuestions.join(" "),
        ...l.resources.officialDocs.map((r) => r.scope || ""),
        ...l.resources.recommendedReading.map((r) => r.scope || ""),
        legacyId ? starters[legacyId] || "" : "",
        legacyId ? detailText(lessonDetails[legacyId]) : "",
        legacyId ? detailText(lessonDetailsAr[legacyId]) : "",
      ].join(" "),
    };
  }),
  ...phases.map((phase) => ({
    name: phase.title,
    url: "path",
    info: "Phase " + phase.number,
    tags: "phase " + phase.title + " " + phase.description,
    desc: phase.description,
    body: phase.modules.map((mod) => mod.title + " " + mod.intro).join(" "),
  })),
  ...modules.map((mod) => ({
    name: mod.title,
    url: "path/" + mod.id,
    info: "Module " + mod.number + " ? " + mod.phaseTitle,
    tags: [
      mod.title,
      mod.phaseTitle,
      ...mod.lessons.map((l) => l.name),
      ...mod.deviceLabs.map((l) => l.title),
      mod.moduleProject ? mod.moduleProject.title : "",
    ].join(" "),
    desc: mod.intro,
    body: [
      mod.intro,
      ...mod.lessons.map((l) => l.name + " " + l.intro),
      ...(mod.gate ? mod.gate.criteria : []),
    ].join(" "),
  })),
  ...deviceLabs.map((lab) => ({
    name: lab.title,
    url: "path/" + lab.moduleId,
    info: "Device lab ? " + lab.moduleId,
    tags: ["device lab", lab.title, lab.moduleId, lab.tier].join(" "),
    desc: lab.objective,
    body: [...lab.deliverables, ...lab.acceptanceCriteria].join(" "),
  })),
  ...moduleProjects.map((project) => ({
    name: project.title,
    url: "projects/" + project.moduleId,
    info: "Module project ? " + project.moduleId,
    tags: [
      "module project",
      project.title,
      project.moduleId,
      project.tier,
    ].join(" "),
    desc: project.title,
    body: [...project.deliverables, ...project.acceptanceCriteria].join(" "),
  })),
  ...masteryGates.map((gate) => ({
    name: "Mastery gate: " + gate.moduleId,
    url: "path/" + gate.moduleId,
    info: "Mastery gate",
    tags: ["mastery gate", gate.moduleId, ...gate.criteria].join(" "),
    desc: gate.criteria[0] || "Mastery gate",
    body: gate.criteria.join(" "),
  })),
  ...capstoneChecks.map((check) => ({
    name: check.title,
    url: "path/m12",
    info: "Capstone check ? " + check.id,
    tags: ["capstone", check.id, check.title].join(" "),
    desc: check.detail,
    body: check.title,
  })),
  ...projects.flatMap((p, i) => [
    {
      name: p.name,
      url: "projects/" + i,
      info: "Guided build",
      tags: ["guided build", p.name].join(" "),
      desc: p.desc,
      body: "",
    },
    ...p.steps.map((s, j) => ({
      name: s.name,
      url: "projects/" + i + "/" + j,
      info: p.name,
      tags: [
        s.id === "todo.persist"
          ? "save tasks asyncstorage persist storage حفظ مهام"
          : "",
        ...s.lessons.map((id) => byId(id)?.name || ""),
      ].join(" "),
      desc: s.desc,
      body: s.test + " " + sourceFor(i, j),
    })),
  ]),
  ...references.map((r) => ({
    name: r.name,
    url: "anatomy/" + refSlug(r.name),
    info: "Component",
    tags: r.ar,
    desc: r.purpose,
    body: r.props.map((f) => f.name + " " + f.detail).join(" "),
  })),
  ...diagnostics.map((d) => ({
    name: d.title,
    url: "toolkit/errors/" + d.id,
    info: "Error guide",
    tags: d.tags,
    desc: d.why,
    body: d.verify,
  })),
  ...repairs.map((r) => ({
    name: r.title,
    url: "toolkit/repair/" + r.id,
    info: "Repair exercise",
    tags: r.ar,
    desc: r.challenge,
    body: r.why,
  })),
  ...[
    ["api", "API Lab", "api request simulator http طلب"],
    [
      "path",
      "Study path",
      "zero to hero modules phases course roadmap certificate android exam",
    ],
    ["exam", "Final exam", "assessment test final exam optional"],
    ["certificate", "Certificate", "completion certificate checklist"],
    ["roadmap", "Roadmap", "خريطة"],
    ["saved", "Saved", "المحفوظات"],
    ["anatomy", "Component anatomy", "component inspector properties"],
    ["library", "Library", "المكتبة", "visual lab card list"],
    ["challenges", "Challenges", "daily achievement"],
    ["projects", "Projects", "مشاريع module projects guided builds portfolio"],
  ].map(([url, name, tags]) => ({
    url,
    name,
    tags,
    info: "Workspace",
    desc: "Open " + name,
    body: "",
  })),
].map((r) => ({
  ...r,
  title: norm(r.name),
  keywords: norm(r.tags),
  text: norm(r.desc + " " + r.body),
}));
let cachedIndex: Set<string>[][] | undefined;
let cachedFuse: Fuse<(typeof records)[number]> | undefined;
export function find(query: string) {
  const q = norm(query);
  if (!q) return query.trim() ? [] : records.slice(0, 5);
  const index = (cachedIndex ??= records.map((r) =>
    [r.title, r.keywords, r.text].map((s) => new Set(s.split(" "))),
  ));
  const fuse = (cachedFuse ??= new Fuse(records, {
    keys: ["title", "keywords"],
    threshold: 0.24,
    ignoreLocation: true,
  }));
  const words = q
    .split(" ")
    .filter(
      (w) =>
        ![
          "ازاي",
          "اعمل",
          "كيف",
          "استخدم",
          "شرح",
          "هو",
          "في",
          "عن",
          "ايه",
          "the",
          "how",
          "to",
          "do",
          "i",
          "of",
          "it",
          "is",
          "a",
          "on",
          "an",
          "my",
          "and",
          "can",
          "in",
          "make",
          "what",
          "does",
          "why",
          "with",
          "for",
        ].includes(w),
    );
  if (!words.length) return [];
  const rank = records
    .map((r, i) => {
      const scores = words.map((w) =>
        index[i][0].has(w)
          ? 14
          : index[i][1].has(w)
            ? 11
            : index[i][2].has(w)
              ? 3
              : w.length >= 4 && r.title.includes(w)
                ? 4
                : 0,
      );
      return {
        r,
        score:
          scores.some((s) => s >= 4) || scores.every(Boolean)
            ? (r.title === q ? 100 : 0) +
              scores.reduce<number>((a, b) => a + b, 0) +
              (scores.every(Boolean) ? 22 : 0)
            : 0,
      };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.r);
  return rank.length ? rank : fuse.search(words.join(" ")).map((o) => o.item);
}
