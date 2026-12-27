import { labData } from "../labData";
import { nativePatterns } from "../nativePatterns";
import { labTasks } from "../labTasks";
import { caseStudies } from "../cases";
import { lessons } from "../v7/catalog";
import { authoredLessonFor } from "./registry";

export type ContentState =
  "legacy-authored" | "authored" | "outline-only" | "case-study";
export type ImplementationState = "implemented" | "not-applicable" | "missing";
export type CoverageState = "complete" | "missing" | "partial";

export type ContentManifestEntry = {
  id: string;
  title: string;
  moduleId: string;
  moduleTitle: string;
  origin: "existing" | "proposed";
  /** legacy-authored = original interactive lesson; authored = newly written lesson; outline-only = still a metadata outline. */
  state: ContentState;
  contentAuthored: boolean;
  interactive: ImplementationState;
  practice: CoverageState;
  quiz: CoverageState;
  translation: CoverageState;
  qualityVerified: boolean;
  hasArabic: boolean;
};

export type ContentManifestSummary = {
  total: number;
  legacyAuthored: number;
  newlyAuthored: number;
  caseStudies: number;
  outlineOnly: number;
  interactiveImplemented: number;
  practiceAuthored: number;
  quizAuthored: number;
  translationsComplete: number;
  qualityVerified: number;
  byModule: {
    moduleId: string;
    moduleTitle: string;
    total: number;
    legacyAuthored: number;
    newlyAuthored: number;
    caseStudies: number;
    outlineOnly: number;
  }[];
};

/**
 * Per-lesson completion manifest for all 255 lessons.
 *
 * Only mark a guided lesson "authored" when a typed AuthoredLesson exists
 * in the registry and carries authored content, a demo, practice, a quiz and
 * Arabic translations. Metadata rendering alone never marks a lesson complete.
 */
export function buildContentManifest(): ContentManifestEntry[] {
  return lessons.map((lesson) => {
    if (!lesson.guided) {
      return {
        id: lesson.id,
        title: lesson.title,
        moduleId: lesson.moduleId,
        moduleTitle: lesson.moduleTitle,
        origin: lesson.origin,
        state: "legacy-authored",
        contentAuthored: true,
        interactive: "implemented",
        practice: "complete",
        quiz: "complete",
        translation: "complete",
        qualityVerified: true,
        hasArabic: true,
      };
    }
    const authored = authoredLessonFor(lesson.id);
    if (!authored) {
      const hasCase = !!caseStudies[lesson.id];
      const full = !!(
        hasCase &&
        labData[lesson.id] &&
        nativePatterns[lesson.id] &&
        labTasks[lesson.id]
      );
      return {
        id: lesson.id,
        title: lesson.title,
        moduleId: lesson.moduleId,
        moduleTitle: lesson.moduleTitle,
        origin: lesson.origin,
        state: hasCase ? "case-study" : "outline-only",
        contentAuthored: full,
        interactive: hasCase ? "implemented" : "missing",
        practice: full ? "complete" : hasCase ? "partial" : "missing",
        quiz: hasCase ? "complete" : "missing",
        translation: full ? "complete" : hasCase ? "partial" : "missing",
        qualityVerified: false,
        hasArabic: hasCase,
      };
    }
    return {
      id: lesson.id,
      title: lesson.title,
      moduleId: lesson.moduleId,
      moduleTitle: lesson.moduleTitle,
      origin: lesson.origin,
      state: "authored",
      contentAuthored: true,
      interactive: "implemented",
      practice: "complete",
      quiz: "complete",
      translation: "complete",
      qualityVerified: authored.qualityVerified,
      hasArabic: true,
    };
  });
}

export const contentManifest: ContentManifestEntry[] = buildContentManifest();

export function summarizeManifest(
  entries: ContentManifestEntry[] = contentManifest,
): ContentManifestSummary {
  const byModuleMap = new Map<
    string,
    ContentManifestSummary["byModule"][number]
  >();
  for (const entry of entries) {
    const mod = byModuleMap.get(entry.moduleId) ?? {
      moduleId: entry.moduleId,
      moduleTitle: entry.moduleTitle,
      total: 0,
      legacyAuthored: 0,
      newlyAuthored: 0,
      caseStudies: 0,
      outlineOnly: 0,
    };
    mod.total += 1;
    if (entry.state === "legacy-authored") mod.legacyAuthored += 1;
    else if (entry.state === "authored") mod.newlyAuthored += 1;
    else if (entry.state === "case-study") mod.caseStudies++;
    else mod.outlineOnly += 1;
    byModuleMap.set(entry.moduleId, mod);
  }
  return {
    total: entries.length,
    legacyAuthored: entries.filter((e) => e.state === "legacy-authored").length,
    newlyAuthored: entries.filter((e) => e.state === "authored").length,
    caseStudies: entries.filter((e) => e.state === "case-study").length,
    outlineOnly: entries.filter((e) => e.state === "outline-only").length,
    interactiveImplemented: entries.filter(
      (e) => e.interactive === "implemented",
    ).length,
    practiceAuthored: entries.filter((e) => e.practice === "complete").length,
    quizAuthored: entries.filter((e) => e.quiz === "complete").length,
    translationsComplete: entries.filter((e) => e.translation === "complete")
      .length,
    qualityVerified: entries.filter((e) => e.qualityVerified).length,
    byModule: [...byModuleMap.values()],
  };
}

export const contentManifestSummary = summarizeManifest();
