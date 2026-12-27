import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LessonAnimation } from "../src/features/LessonAnimation";
import { lessonMotions } from "../src/content/lessonMotion";
import { byId, lessons, legacyLessonsList } from "../src/content/catalog";
import { Scene } from "../src/components/Scenes";
import { Pixel } from "../src/components/Art";
import {
  LessonCover,
  lessonCoverSpecs,
} from "../src/components/LessonCover";
import { LessonIllustration } from "../src/components/illustrations/LessonIllustration";

const legacyIds = legacyLessonsList.map((lesson) => lesson.legacyId!);

test("all 100 legacy lessons have valid motion specs", () => {
  expect(Object.keys(lessonMotions).map(Number).sort((a, b) => a - b)).toEqual(
    [...legacyIds].sort((a, b) => a - b),
  );
  for (const id of legacyIds) {
    const spec = lessonMotions[id];
    expect(spec, "motion spec lesson " + id).toBeTruthy();
    expect(spec.title.length).toBeGreaterThan(3);
    expect(spec.aria.length).toBeGreaterThan(12);
    expect(spec.labels.length).toBeGreaterThanOrEqual(2);
    for (const label of spec.labels) expect(label.length).toBeGreaterThan(3);
    if (
      ["flow", "string", "array", "object", "type", "react"].includes(
        spec.template,
      ) ||
      (spec.template === "network" && spec.cases?.length)
    )
      expect(
        spec.cases?.length ?? 0,
        "cases lesson " + id,
      ).toBeGreaterThanOrEqual(1);
  }
});

test("all 100 legacy lessons render an inline animated SVG with controls", () => {
  for (const id of legacyIds) {
    const spec = lessonMotions[id];
    const html = renderToStaticMarkup(
      <LessonAnimation id={id} spec={spec} />,
    );
    expect(html).toContain("<svg");
    expect(html).toContain("lessonAnimationSvg");
    expect(html).toContain('viewBox="0 0 900 330"');
    expect(html).toContain("ANIMATED CONCEPT");
    expect(html).toContain(spec.aria.replace(/&/g, "&amp;"));
    expect(html).toContain("Pause animation");
    expect(html).toContain("Replay animation");
    expect(html).toContain("Previous animation step");
    expect(html).toContain("Next animation step");
    expect(html).toContain("<title>");
    expect(html).toContain("<desc");
    expect(html).toContain("Step 1 of ");
    expect(html).toContain("Animation speed");
    expect(html).toContain("lessonMotionProgress");
    expect(html).toContain("Text version of this animation");
    expect(html).not.toContain("NaN");
  }
});

test("all 100 legacy lesson scenes use distinct cover artwork and palettes", () => {
  expect(
    Object.keys(lessonCoverSpecs)
      .map(Number)
      .sort((a, b) => a - b),
  ).toEqual([...legacyIds].sort((a, b) => a - b));
  const kinds = new Set(
    Object.values(lessonCoverSpecs).map((spec) => spec.kind),
  );
  expect(kinds.size).toBeGreaterThanOrEqual(40);
  const html = legacyIds.map((id) => {
    const lesson = legacyLessonsList.find((item) => item.legacyId === id)!;
    return renderToStaticMarkup(
      <LessonCover lesson={lesson} group={lesson.g} />,
    );
  });
  for (const cover of html) {
    expect(cover).toContain('class="scene lessonCover"');
    expect(cover).not.toContain("NaN");
  }
  const withoutIds = html.map((cover) =>
    cover.replace(/id="[^"]+"/g, "").replace(/url\(#[^)]+\)/g, ""),
  );
  expect(new Set(withoutIds).size).toBe(100);
  const scene = renderToStaticMarkup(<Scene lesson={1} p={0} />);
  expect(scene).toContain("lessonCover");
  expect(scene).toContain("const / let");
});

test("guided lessons get topic-specific illustrations instead of outline cards", () => {
  const guided = lessons.filter((lesson) => lesson.guided);
  expect(guided).toHaveLength(155);
  const html = guided.map((lesson) =>
    renderToStaticMarkup(
      <LessonIllustration lesson={lesson} group={lesson.g} />,
    ),
  );
  expect(html.every((cover) => cover.includes("lessonIllustration"))).toBe(true);
  expect(html.every((cover) => !/="[^"]*NaN/.test(cover))).toBe(true);
  expect(html.every((cover) => !cover.includes("GUIDED OUTLINE"))).toBe(true);
  expect(html.every((cover) => !cover.includes("Guided"))).toBe(true);
  expect(
    new Set(html.map((cover) => cover.replace(/id="[^"]+"/g, ""))).size,
  ).toBe(155);
});

test("pixel art crops to content bounds so avatar icons center", () => {
  const pixel = renderToStaticMarkup(<Pixel type={0} />);
  expect(pixel).toContain('viewBox="4 0 11 11"');
  expect(pixel).not.toContain('viewBox="0 0 17 13"');
});

test("special lesson animations expose the right visual states", () => {
  const row = renderToStaticMarkup(
    <LessonAnimation id={16} spec={lessonMotions[16]} />,
  );
  expect(row).toContain("flexDirection: row");
  expect(row).toContain("justifyContent: center");
  const input = renderToStaticMarkup(
    <LessonAnimation id={13} spec={lessonMotions[13]} />,
  );
  expect(input).toContain("onChangeText");
  const counter = renderToStaticMarkup(
    <LessonAnimation id={10} spec={lessonMotions[10]} />,
  );
  expect(counter).toContain("setCount(c =&gt; c + 1)");
  const network = renderToStaticMarkup(
    <LessonAnimation id={19} spec={lessonMotions[19]} />,
  );
  expect(network).toContain("REQUEST / INPUT");
  expect(network).toContain("RESULT / UI");
});

void byId;
