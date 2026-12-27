import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { lessons } from "../src/content/catalog";
import { LessonIllustration } from "../src/components/illustrations/LessonIllustration";
import { illustrationRegistry } from "../src/components/illustrations/registry";
import { outlineSpecs } from "../src/components/illustrations/outlineSpecs";
import { AuthoredCover } from "../src/features/authored/AuthoredCover";

test("illustration registry covers all 255 stable lesson ids", () => {
  const ids = lessons.map((lesson) => lesson.id);
  expect(ids).toHaveLength(255);
  expect(Object.keys(illustrationRegistry).sort()).toEqual([...ids].sort());
  const entries = Object.values(illustrationRegistry);
  expect(entries.filter((entry) => entry.system === "legacy")).toHaveLength(100);
  expect(entries.filter((entry) => entry.system === "authored")).toHaveLength(42);
  expect(entries.filter((entry) => entry.system === "outline")).toHaveLength(113);
  expect(Object.keys(outlineSpecs)).toHaveLength(113);
  for (const entry of entries) {
    if (entry.system === "outline") {
      expect(entry.spec.labels.length).toBeGreaterThanOrEqual(3);
      expect(entry.spec.labels.every((label) => label.trim().length > 0)).toBe(
        true,
      );
    }
  }
});

test("every lesson renders a unique, actual 16:9 SVG illustration", () => {
  const tree = renderToStaticMarkup(
    <div>
      {lessons.map((lesson) => (
        <LessonIllustration key={lesson.id} lesson={lesson} />
      ))}
    </div>,
  );
  const markup = tree;
  const covers = [
    ...tree.matchAll(/<svg[\s\S]*?<\/svg>/g),
  ].map((match) => match[0]);
  expect(covers.every((cover) => cover.startsWith("<svg"))).toBe(true);
  expect(covers.every((cover) => cover.includes('viewBox="'))).toBe(true);
  // "NaN" is a legitimate lesson topic label, so only reject NaN in numeric attributes.
  expect(covers.every((cover) => !/="[^"]*NaN/.test(cover))).toBe(true);
  expect(covers.every((cover) => !cover.includes("GUIDED OUTLINE"))).toBe(true);
  expect(covers.every((cover) => !cover.includes("Guided"))).toBe(true);
  expect(covers.every((cover) => cover.includes('role="img"'))).toBe(true);
  expect(covers.every((cover) => cover.includes("aria-label="))).toBe(true);
  // Every cover has a 16:9 viewBox.
  for (const cover of covers) {
    const match = cover.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    expect(match).toBeTruthy();
    const ratio = Number(match![1]) / Number(match![2]);
    expect(ratio).toBeCloseTo(16 / 9, 2);
  }
  // No two illustrations share the same stripped artwork.
  const stripped = covers.map((cover) =>
    cover.replace(/id="[^"]+"/g, "").replace(/url\(#[^)]+\)/g, ""),
  );
  expect(new Set(stripped).size).toBe(255);
  // Gradient / clip ids are unique when the entire library is mounted together.
  const allIds = [...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  expect(new Set(allIds).size).toBe(allIds.length);
  expect(allIds.length).toBeGreaterThanOrEqual(255);
});

test("decorative covers are hidden from assistive technology", () => {
  const lesson = lessons[0];
  const html = renderToStaticMarkup(
    <LessonIllustration lesson={lesson} decorative />,
  );
  expect(html).toContain('aria-hidden="true"');
  expect(html).not.toContain('role="img"');
  expect(html).not.toContain("aria-label=");
});

test("authored cover caption sits outside the illustration instead of covering it", () => {
  const html = renderToStaticMarkup(
    <AuthoredCover kind="git" title="Git & GitHub basics" />,
  );
  expect(html).toContain('class="authoredCover"');
  expect(html).toContain('data-cover="git"');
  expect(html).toContain('viewBox="0 0 560 315"');
  const svgEnd = html.indexOf("</svg>");
  const caption = html.indexOf("authoredCoverCaption");
  expect(svgEnd).toBeGreaterThan(0);
  expect(caption).toBeGreaterThan(svgEnd);
  expect(html).toContain("<figcaption");
});
