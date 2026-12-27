import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { format } from "prettier";
import { Scene } from "../src/components/Scenes";
import { projects, lessons, lessonRoute, byId } from "../src/content/catalog";
import { Architecture } from "../src/features/Study";
import { projectFiles } from "../src/content/projectFiles";
import { sourceFor } from "../src/content/snippets";
function save(file: string, body: string) {
  const path = "exports/" + file;
  mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  writeFileSync(path, body + "\n");
}
for (const section of [
  "overview",
  "roadmap",
  "library",
  "visual",
  "api",
  "projects",
  "anatomy",
  "toolkit",
  "challenges",
  "saved",
  "assistant",
  "profile",
  "settings",
])
  save(
    "sections/" + section + ".svg",
    renderToStaticMarkup(<Scene section={section} />),
  );
for (const l of lessons)
  save(
    "lessons/" + lessonRoute(l.id) + ".svg",
    renderToStaticMarkup(<Scene p={l.g} lesson={l} />),
  );
for (const [p, pr] of projects.entries()) {
  save(
    pr.id + "/architecture.svg",
    renderToStaticMarkup(<Architecture p={p} />),
  );
  for (const f of projectFiles(p))
    save(
      pr.id + "/modular/" + f.path,
      await format(f.code, { parser: "typescript" }),
    );
  save(pr.id + "/cover.svg", renderToStaticMarkup(<Scene p={p} />));
  for (const [n] of pr.steps.entries()) {
    save(
      pr.id + "/step-" + (n + 1) + ".svg",
      renderToStaticMarkup(<Scene p={p} step={n} />),
    );
    save(
      pr.id + "/step-" + (n + 1) + ".tsx",
      await format(sourceFor(p, n), { parser: "typescript" }),
    );
  }
  save(
    pr.id + "/App.tsx",
    await format(sourceFor(p, pr.steps.length - 1), { parser: "typescript" }),
  );
}

import { lessonMotions } from "../src/content/lessonMotion";
import { LessonAnimation } from "../src/features/LessonAnimation";
// A self-contained, script-free loop. Each frame has its own paint IDs.
const sheet = readFileSync("src/app/motion.css", "utf8");
const movement = sheet
  .slice(
    sheet.indexOf(".motionArrowDot {"),
    sheet.indexOf("@media (prefers-reduced-motion"),
  )
  .replace(/\.motionScene\s*\{[^}]*\}/g, "");
for (const [key, spec] of Object.entries(lessonMotions)) {
  const n = spec.labels.length,
    interval = spec.interval ?? 2400;
  const frames = spec.labels.map((_, i) => {
    const markup = renderToStaticMarkup(
      <LessonAnimation id={Number(key)} spec={spec} initialStep={i} />,
      { identifierPrefix: "s" + i + "-" },
    );
    const inner = markup.match(
      /<svg class="lessonAnimationSvg"[^>]*>([\s\S]*?)<\/svg>/,
    )?.[1];
    if (!inner) throw Error("Missing motion: " + key);
    return `<g opacity="${i === 0 ? 1 : 0}" style="animation-delay:${i * interval}ms">${inner}</g>`;
  });
  const label = spec.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  save(
    "motion/" + lessonRoute(byId(+key)!.id) + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 330" role="img">
 <title>${label}</title>
 <style>@media (prefers-reduced-motion:no-preference){${movement} svg > g {animation:slide ${n * interval}ms steps(1,end) infinite} @keyframes slide {0%{opacity:1} ${100 / n}%,100%{opacity:0}}}</style>
 ${frames.join("\n")}</svg>`,
  );
}

import { TraceSvg } from "../src/features/TraceSvg";
import { labData } from "../src/content/labData";
for (const lesson of lessons.filter((l) => l.guided)) {
  const slug = lessonRoute(lesson.id);
  const b = labData[lesson.id];
  const sample = b ? b.before.findIndex((v, k) => v !== b.after[k]) : 0;
  const frames = [0, 1, 2, 3].map((step) => {
    const markup = renderToStaticMarkup(
      <TraceSvg id={lesson.id} sample={sample} step={step} />,
      { identifierPrefix: "trace" + step },
    );
    const body = markup.slice(
      markup.indexOf(">") + 1,
      markup.lastIndexOf("</svg>"),
    );
    return `<g class="traceFrame" opacity="${step === 0 ? 1 : 0}" style="animation-delay:${step * 2}s">${body}</g>`;
  });
  save(
    "motion/" + slug + ".svg",
    `<svg viewBox="0 0 580 322" xmlns="http://www.w3.org/2000/svg" role="img">
 <title>${lesson.name.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</title>
 <style>@media(prefers-reduced-motion:no-preference){.traceFrame{animation:progress 8s steps(1,end) infinite}@keyframes progress{0%{opacity:1}25%,100%{opacity:0}}}</style>
 ${frames.join("\n")}</svg>`,
  );
}
save(
  "lesson-index.json",
  JSON.stringify(
    lessons.map((l) => ({
      title: l.name,
      url: "#lesson/" + lessonRoute(l.id),
      storageId: l.id,
      cover: "lessons/" + lessonRoute(l.id) + ".svg",
      animation: "motion/" + lessonRoute(l.id) + ".svg",
    })),
    null,
    2,
  ),
);
