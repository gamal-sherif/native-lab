import { describe, expect, test } from "vitest";
import {
  authoredLessons,
  authoredLessonFor,
} from "../src/content/authored/registry";
import {
  buildContentManifest,
  contentManifest,
  summarizeManifest,
  type ContentManifestEntry,
} from "../src/content/authored/manifest";
import { CONTENT_BASELINE } from "../src/content/authored/baseline";
import { glossaryForLesson } from "../src/content/glossary";
import { lessonSearchText } from "../src/content/v7/content";
import { byId, lessons } from "../src/content/catalog";

function collectBilingual(
  value: unknown,
  path = "",
  out: { path: string; en: string; ar: string }[] = [],
) {
  if (!value || typeof value !== "object") return out;
  if (
    !Array.isArray(value) &&
    Object.keys(value).length === 2 &&
    typeof (value as Record<string, unknown>).en === "string" &&
    typeof (value as Record<string, unknown>).ar === "string"
  ) {
    const pair = value as { en: string; ar: string };
    out.push({ path, en: pair.en, ar: pair.ar });
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      collectBilingual(item, `${path}[${index}]`, out),
    );
  } else {
    for (const [key, child] of Object.entries(value)) {
      collectBilingual(child, path ? `${path}.${key}` : key, out);
    }
  }
  return out;
}

describe("authored lesson manifest", () => {
  test("tracks all 255 lessons individually and never marks outlines as authored", () => {
    expect(contentManifest).toHaveLength(255);
    expect(new Set(contentManifest.map((entry) => entry.id)).size).toBe(255);
    expect(contentManifest.map((entry) => entry.id)).toEqual(
      lessons.map((lesson) => lesson.id),
    );
    const summary = summarizeManifest();
    expect(summary.total).toBe(255);
    expect(summary.legacyAuthored).toBe(100);
    expect(summary.newlyAuthored).toBe(42);
    expect(summary.outlineOnly).toBe(0);
    expect(summary.caseStudies).toBe(113);
    expect(
      summary.newlyAuthored +
        summary.legacyAuthored +
        summary.outlineOnly +
        summary.caseStudies,
    ).toBe(255);
    expect(summary.interactiveImplemented).toBe(255);
    expect(summary.practiceAuthored).toBe(255);
    expect(summary.quizAuthored).toBe(255);
    expect(summary.translationsComplete).toBe(255);
    expect(summary.qualityVerified).toBe(142);

    const m01 = summary.byModule.find((mod) => mod.moduleId === "m01")!;
    expect(m01.total).toBe(11);
    expect(m01.newlyAuthored).toBe(11);
    expect(m01.outlineOnly).toBe(0);

    for (const entry of contentManifest.filter(
      (item) => item.moduleId === "m01",
    )) {
      expect(entry.state).toBe("authored");
      expect(entry.contentAuthored).toBe(true);
      expect(entry.interactive).toBe("implemented");
      expect(entry.practice).toBe("complete");
      expect(entry.quiz).toBe("complete");
      expect(entry.translation).toBe("complete");
      expect(entry.qualityVerified).toBe(true);
      expect(entry.hasArabic).toBe(true);
    }

    const legacy = contentManifest.find((entry) => entry.id === "m02-l01")!;
    expect(legacy.state).toBe("legacy-authored");
    expect(legacy.contentAuthored).toBe(true);

    const m02 = summary.byModule.find((mod) => mod.moduleId === "m02")!;
    expect(m02.total).toBe(49);
    expect(m02.legacyAuthored).toBe(31);
    expect(m02.newlyAuthored).toBe(18);
    expect(m02.outlineOnly).toBe(0);
    for (const id of [
      "m02-v3-01",
      "m02-v3-02",
      "m02-l39",
      "m02-l35",
      "m02-l36",
      "m02-l37",
      "m02-l34",
      "m02-v3-03",
      "m02-l38",
      "m02-l41",
      "m02-l40",
      "m02-l33",
      "m02-l32",
      "m02-v3-04",
      "m02-v3-05",
      "m02-v3-06",
      "m02-v5-01",
      "m02-v5-02",
    ]) {
      const entry = contentManifest.find((item) => item.id === id)!;
      expect(entry.state).toBe("authored");
      expect(entry.translation).toBe("complete");
      expect(entry.qualityVerified).toBe(true);
    }
    const m03 = summary.byModule.find((mod) => mod.moduleId === "m03")!;
    expect(m03.total).toBe(19);
    expect(m03.legacyAuthored).toBe(9);
    expect(m03.newlyAuthored).toBe(10);
    expect(m03.outlineOnly).toBe(0);
    for (const id of [
      "m03-l13",
      "m03-l10",
      "m03-l15",
      "m03-l11",
      "m03-l12",
      "m03-l14",
      "m03-l16",
      "m03-v3-01",
      "m03-v3-02",
      "m03-v3-03",
    ]) {
      const entry = contentManifest.find((item) => item.id === id)!;
      expect(entry.state).toBe("authored");
      expect(entry.interactive).toBe("implemented");
      expect(entry.practice).toBe("complete");
      expect(entry.quiz).toBe("complete");
      expect(entry.translation).toBe("complete");
      expect(entry.qualityVerified).toBe(true);
      expect(entry.hasArabic).toBe(true);
    }
    const m04 = summary.byModule.find((mod) => mod.moduleId === "m04")!;
    expect(m04.total).toBe(27);
    expect(m04.legacyAuthored).toBe(16);
    expect(m04.newlyAuthored).toBe(3);
    expect(m04.caseStudies).toBe(8);
    for (const id of ["m04-v3-01", "m04-v3-02", "m04-l22"]) {
      const entry = contentManifest.find((item) => item.id === id)!;
      expect(entry.state).toBe("authored");
      expect(entry.interactive).toBe("implemented");
      expect(entry.practice).toBe("complete");
      expect(entry.quiz).toBe("complete");
      expect(entry.translation).toBe("complete");
      expect(entry.qualityVerified).toBe(true);
      expect(entry.hasArabic).toBe(true);
    }
    const outline = contentManifest.find((entry) => entry.id === "m04-l17")!;
    expect(outline.state).toBe("case-study");
    expect(outline.contentAuthored).toBe(true);
    expect(outline.interactive).toBe("implemented");
    expect(outline.practice).toBe("complete");
    expect(outline.quiz).toBe("complete");
    expect(outline.translation).toBe("complete");
    expect(outline.qualityVerified).toBe(false);
    expect(outline.hasArabic).toBe(true);

    // A manifest entry is never authored without a real registry entry.
    for (const entry of contentManifest) {
      if (entry.state === "authored")
        expect(authoredLessonFor(entry.id)).toBeTruthy();
      if (entry.state === "outline-only" || entry.state === "case-study")
        expect(authoredLessonFor(entry.id)).toBeUndefined();
    }
    const forged: ContentManifestEntry[] = buildContentManifest();
    expect(forged.filter((entry) => entry.state === "authored")).toHaveLength(
      42,
    );
  });

  test("authored prose is indexed, glossary uses authored terms and baseline is explicit", () => {
    expect(CONTENT_BASELINE.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(CONTENT_BASELINE.summary).toContain("illustrative");
    expect(CONTENT_BASELINE.summary).toContain("verify");
    expect(CONTENT_BASELINE.verifyCommands).toContain("npx expo-doctor");

    const git = byId("m01-l01")!;
    const text = lessonSearchText(git);
    expect(text).toContain(
      "Working directory, staging area and commit history",
    );
    expect(text).toContain("التحكم بالإصدارات");
    expect(text).toContain("Version control prevents that");

    const glossary = glossaryForLesson(git);
    expect(glossary.length).toBeGreaterThanOrEqual(4);
    expect(glossary.map((entry) => entry.term)).toContain("origin");
    expect(
      glossary.find((entry) => entry.term === "origin")?.definition,
    ).toContain("remote");
    // Legacy lessons keep using the generated glossary.
    expect(glossaryForLesson(byId(16)!).length).toBeGreaterThan(0);

    // Brittle, version-specific check counts were removed from authored content.
    for (const authored of authoredLessons) {
      expect(JSON.stringify(authored)).not.toContain("15/15");
    }
  });

  test("Modules m01, m02, m03 and m04 batch 1 are registered with unique lessons, demos and covers", () => {
    expect(authoredLessons).toHaveLength(42);
    const ids = authoredLessons.map((lesson) => lesson.id);
    expect(ids).toEqual([
      "m01-v3-01",
      "m01-v4-01",
      "m01-l01",
      "m01-l02",
      "m01-v3-02",
      "m01-l03",
      "m01-l05",
      "m01-v3-03",
      "m01-l04",
      "m01-l06",
      "m01-v5-01",
      "m02-v3-01",
      "m02-v3-02",
      "m02-l39",
      "m02-l35",
      "m02-l36",
      "m02-l37",
      "m02-l34",
      "m02-v3-03",
      "m02-l38",
      "m02-l41",
      "m02-l40",
      "m02-l33",
      "m02-l32",
      "m02-v3-04",
      "m02-v3-05",
      "m02-v3-06",
      "m02-v5-01",
      "m02-v5-02",
      "m03-l13",
      "m03-l10",
      "m03-l15",
      "m03-l11",
      "m03-l12",
      "m03-l14",
      "m03-l16",
      "m03-v3-01",
      "m03-v3-02",
      "m03-v3-03",
      "m04-v3-01",
      "m04-v3-02",
      "m04-l22",
    ]);
    expect(new Set(ids).size).toBe(42);
    expect(new Set(authoredLessons.map((lesson) => lesson.demo)).size).toBe(42);
    expect(new Set(authoredLessons.map((lesson) => lesson.cover)).size).toBe(
      42,
    );
    for (const authored of authoredLessons) {
      const catalogLesson = lessons.find((lesson) => lesson.id === authored.id);
      expect(catalogLesson, authored.id).toBeTruthy();
      expect(catalogLesson!.guided).toBe(true);
      expect(catalogLesson!.moduleId).toBe(authored.moduleId);
      expect(["m01", "m02", "m03", "m04"]).toContain(authored.moduleId);
      expect(authored.qualityVerified).toBe(true);
      expect(authoredLessonFor(authored.id)).toBe(authored);
    }
  });
});

describe("authored educational content quality (authored lessons)", () => {
  for (const authored of authoredLessons) {
    test(`${authored.id} contains complete six-tab content, interactivity and Arabic`, () => {
      const lesson = lessons.find((item) => item.id === authored.id)!;
      const o = authored.overview;
      expect(o.hook.en.length).toBeGreaterThan(80);
      expect(o.why.en.length).toBeGreaterThan(80);
      expect(o.useCases.length).toBeGreaterThanOrEqual(3);
      expect(o.prerequisites.length).toBeGreaterThanOrEqual(2);
      expect(o.objectives.length).toBeGreaterThanOrEqual(3);
      expect(o.outcomes.length).toBeGreaterThanOrEqual(3);

      expect(authored.concept.sections.length).toBeGreaterThanOrEqual(3);
      for (const section of authored.concept.sections) {
        expect(section.heading.en.length).toBeGreaterThan(10);
        expect(section.body.length).toBeGreaterThanOrEqual(2);
        expect(
          section.body.every((paragraph) => paragraph.en.length > 50),
        ).toBe(true);
      }
      expect(
        authored.concept.sections.some(
          (section) => !!section.code?.length || !!section.terms?.length,
        ),
      ).toBe(true);
      expect(authored.concept.mentalModel.body.en.length).toBeGreaterThan(60);
      expect(authored.concept.check.options.length).toBeGreaterThanOrEqual(3);
      expect(
        authored.concept.check.options.filter((option) => option.correct),
      ).toHaveLength(1);

      expect(authored.walkthrough.steps.length).toBeGreaterThanOrEqual(3);
      expect(
        authored.walkthrough.steps.filter((step) => step.verify.en.length > 20),
      ).toHaveLength(authored.walkthrough.steps.length);
      for (const step of authored.walkthrough.steps) {
        expect(step.title.en.length).toBeGreaterThan(8);
        expect(step.goal.en.length).toBeGreaterThan(20);
        expect(step.explanation.length).toBeGreaterThanOrEqual(1);
        expect(
          step.explanation.every((paragraph) => paragraph.en.length > 40),
        ).toBe(true);
        expect(step.expected.en.length).toBeGreaterThanOrEqual(15);
        expect(step.verify.en.length).toBeGreaterThan(20);
      }
      expect(
        authored.walkthrough.steps.some((step) => (step.code?.length ?? 0) > 0),
      ).toBe(true);

      expect(authored.pitfalls.items.length).toBeGreaterThanOrEqual(3);
      for (const pitfall of authored.pitfalls.items) {
        expect(pitfall.title.en.length).toBeGreaterThan(10);
        expect(pitfall.wrong.code.trim().length).toBeGreaterThan(8);
        expect(pitfall.fix.code.trim().length).toBeGreaterThan(8);
        expect(pitfall.wrong.code).not.toBe(pitfall.fix.code);
        expect(pitfall.why.en.length).toBeGreaterThan(40);
        expect(pitfall.fixExplanation.en.length).toBeGreaterThan(30);
      }

      expect(authored.practice.tasks.length).toBeGreaterThanOrEqual(2);
      for (const task of authored.practice.tasks) {
        expect(task.title.en.length).toBeGreaterThan(8);
        expect(task.instructions.length).toBeGreaterThanOrEqual(1);
        expect(task.hints.length).toBeGreaterThanOrEqual(2);
        expect(task.solution.code.trim().length).toBeGreaterThan(8);
        expect(task.expected.en.length).toBeGreaterThan(20);
        expect(task.verify.en.length).toBeGreaterThan(20);
      }
      // The rubric stays authoritative and is rendered alongside authored tasks.
      expect(lesson.practice.acceptanceCriteria.length).toBeGreaterThanOrEqual(
        3,
      );

      expect(authored.review.quiz.length).toBeGreaterThanOrEqual(3);
      for (const question of authored.review.quiz) {
        expect(question.prompt.en.length).toBeGreaterThan(15);
        expect(question.options.length).toBeGreaterThanOrEqual(3);
        expect(
          question.options.filter((option) => option.correct),
        ).toHaveLength(1);
        for (const option of question.options) {
          expect(option.text.en.length).toBeGreaterThanOrEqual(1);
          expect(option.feedback.en.length).toBeGreaterThan(20);
        }
      }
      expect(authored.review.interview.length).toBeGreaterThanOrEqual(2);
      for (const item of authored.review.interview) {
        expect(item.question.en.length).toBeGreaterThan(15);
        expect(item.answer.en.length).toBeGreaterThan(60);
      }
      expect(authored.review.summary.length).toBeGreaterThanOrEqual(3);
      expect(authored.review.mastery.length).toBeGreaterThanOrEqual(3);

      // Every bilingual field must be populated; prose fields must be translated
      // into Arabic, while commands, error strings and proper nouns may stay literal.
      const pairs = collectBilingual(authored);
      expect(pairs.length).toBeGreaterThanOrEqual(90);
      const hasArabic = (text: string) => /[\u0600-\u06FF]/.test(text);
      const prosePairs = pairs.filter((pair) => hasArabic(pair.ar));
      expect(prosePairs.length / pairs.length).toBeGreaterThanOrEqual(0.75);
      for (const pair of pairs) {
        expect(pair.en.trim().length, pair.path + " en").toBeGreaterThan(0);
        expect(pair.ar.trim().length, pair.path + " ar").toBeGreaterThan(0);
      }
      for (const pair of prosePairs) {
        expect(pair.ar, pair.path + " translated not copied").not.toBe(pair.en);
      }
      for (const pair of pairs.filter((p) => !hasArabic(p.ar))) {
        // Only technical literals may omit Arabic; both languages must match exactly.
        expect(pair.ar, pair.path + " literal keeps original").toBe(pair.en);
        expect(
          pair.en.length,
          pair.path + " literal length",
        ).toBeLessThanOrEqual(90);
      }
      // Key teaching fields are always translated into Arabic.
      expect(hasArabic(o.hook.ar)).toBe(true);
      expect(hasArabic(o.why.ar)).toBe(true);
      expect(o.useCases.every((item) => hasArabic(item.detail.ar))).toBe(true);
      expect(o.objectives.every((item) => hasArabic(item.ar))).toBe(true);
      expect(
        authored.concept.sections.every(
          (s) =>
            hasArabic(s.heading.ar) && s.body.every((b) => hasArabic(b.ar)),
        ),
      ).toBe(true);
      expect(hasArabic(authored.concept.mentalModel.body.ar)).toBe(true);
      expect(
        authored.walkthrough.steps.every(
          (s) =>
            hasArabic(s.title.ar) &&
            hasArabic(s.goal.ar) &&
            hasArabic(s.expected.ar) &&
            hasArabic(s.verify.ar) &&
            s.explanation.every((e) => hasArabic(e.ar)),
        ),
      ).toBe(true);
      expect(
        authored.pitfalls.items.every(
          (p) =>
            hasArabic(p.title.ar) &&
            hasArabic(p.why.ar) &&
            hasArabic(p.fixExplanation.ar),
        ),
      ).toBe(true);
      expect(
        authored.practice.tasks.every(
          (p) =>
            hasArabic(p.title.ar) &&
            hasArabic(p.expected.ar) &&
            hasArabic(p.verify.ar) &&
            p.instructions.every((i) => hasArabic(i.ar)) &&
            p.hints.every((h) => hasArabic(h.ar)),
        ),
      ).toBe(true);
      expect(
        authored.review.quiz.every(
          (q) =>
            hasArabic(q.prompt.ar) &&
            q.options.every((option) => hasArabic(option.feedback.ar)),
        ),
      ).toBe(true);
      expect(
        authored.review.interview.every((i) => hasArabic(i.answer.ar)),
      ).toBe(true);
      expect(authored.review.summary.every((s) => hasArabic(s.ar))).toBe(true);
      expect(authored.review.mastery.every((m) => hasArabic(m.ar))).toBe(true);

      const allEnglish = pairs.map((pair) => pair.en).join("\n");
      expect(allEnglish).not.toMatch(/This guided lesson covers/);
      expect(allEnglish).not.toMatch(
        /Complete and verify the practical deliverable/,
      );
      expect(allEnglish).not.toMatch(/Study .+ and explain how it applies/);
      expect(allEnglish).not.toMatch(
        /Verify the behavior described in the lesson objective/,
      );
      expect(allEnglish).not.toMatch(/Skipping verification of the behavior/);
    });
  }
});
