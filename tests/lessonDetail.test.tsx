import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LessonDetail } from "../src/features/LessonDetail";
import { legacyLessonsList, lessons } from "../src/content/catalog";
import { lessonDetails } from "../src/content/lessonDetails";

test("every legacy lesson detail is English-only with complete explanation sections", () => {
  expect(legacyLessonsList).toHaveLength(100);
  for (const lesson of legacyLessonsList) {
    const legacyId = lesson.legacyId!;
    const html = renderToStaticMarkup(<LessonDetail lesson={lesson} />);
    expect(html, "explanation lesson " + lesson.id).toContain("Lesson goal");
    expect(html).toContain("Step-by-step explanation");
    expect(html).toContain("Concept overview");
    expect(html).toContain("The idea");
    expect(html).toContain("How it works");
    expect(html).toContain("Example code");
    expect(html).toContain("Common mistakes");
    expect(html).not.toContain("On Android &amp; Expo");
    expect(html).not.toContain('class="panel padded detailAndroid"');
    expect(html).not.toContain("I tried this on Android with Expo Go");
    expect(html).toContain("Quick recap");
    expect(html).toContain('aria-label="Translate lesson goal"');
    expect(html).toContain('aria-label="Translate quick recap"');
    expect(html.match(/mistakeCodePair/g)).toHaveLength(
      lessonDetails[legacyId].mistakes.length,
    );
    expect(html.match(/class="mistakeReveal"/g)).toHaveLength(
      lessonDetails[legacyId].mistakes.length,
    );
    expect(html.match(/Reveal code example/g)).toHaveLength(
      lessonDetails[legacyId].mistakes.length,
    );
    expect(html).not.toContain('class="mistakeReveal open"');
    expect(html).toContain("Broken example");
    expect(html).toContain("Fixed example");
    expect(html.match(/class="copyBtn /g)?.length).toBeGreaterThanOrEqual(5);
    expect(html).not.toContain("Translate to Arabic");
    expect(html).not.toMatch(/[\u0600-\u06FF]/);
  }
  const helperLesson = renderToStaticMarkup(
    <LessonDetail
      lesson={legacyLessonsList.find((lesson) => lesson.legacyId === 2)!}
    />,
  );
  expect(helperLesson).toContain("helper function");
  expect(helperLesson).toContain("small, focused function");
  expect(helperLesson).toContain("short, focused functions");
});

test("guided lessons render structured outline sections without fake code or Arabic", () => {
  const guided = lessons.filter((lesson) => lesson.guided);
  expect(guided).toHaveLength(155);
  for (const lesson of guided.slice(0, 30)) {
    const html = renderToStaticMarkup(<LessonDetail lesson={lesson} />);
    expect(html, lesson.id).toContain("Concept overview");
    expect(html).toContain("guided lesson");
    expect(html).toContain("Guided walkthrough");
    expect(html).toContain("Official references");
    expect(html).toContain("Subtopics");
    expect(html).toContain("Learning objectives");
    expect(html).toContain("Common mistakes");
    expect(html).toContain("Quick recap");
    expect(html).toContain("Lesson goal");
    expect(html).not.toContain("Example code");
    expect(html).not.toContain("Reveal code example");
    expect(html).not.toContain('aria-label="Translate lesson goal"');
    expect(html).not.toContain("On Android &amp; Expo");
    expect(html).not.toMatch(/[\u0600-\u06FF]/);
  }
});
