import { lessons, type Lesson } from "../../content/catalog";
import { authoredLessonFor } from "../../content/authored/registry";
import { outlineSpecs, type OutlineSpec } from "./outlineSpecs";

export type IllustrationEntry =
  | { system: "legacy"; lessonId: string; legacyId: number }
  | { system: "authored"; lessonId: string; kind: string }
  | { system: "outline"; lessonId: string; spec: OutlineSpec };

function entryFor(lesson: Lesson): IllustrationEntry {
  if (lesson.legacyId !== undefined) {
    return {
      system: "legacy",
      lessonId: lesson.id,
      legacyId: lesson.legacyId,
    };
  }
  const authored = authoredLessonFor(lesson.id);
  if (authored) {
    return { system: "authored", lessonId: lesson.id, kind: authored.cover };
  }
  const spec = outlineSpecs[lesson.id];
  if (!spec) {
    throw new Error(
      `Missing SVG illustration spec for guided lesson ${lesson.id}.`,
    );
  }
  return { system: "outline", lessonId: lesson.id, spec };
}

/**
 * Typed illustration registry keyed by every stable lesson id (all 255).
 * Entries cover legacy illustrations, authored-lesson illustrations and the
 * remaining guided lessons through shared vector scene primitives.
 */
export const illustrationRegistry: Record<string, IllustrationEntry> =
  Object.fromEntries(lessons.map((lesson) => [lesson.id, entryFor(lesson)]));

const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));

export function lessonForIllustration(id: string | undefined): Lesson | undefined {
  return id ? lessonById.get(id) : undefined;
}

export function illustrationFor(id: string): IllustrationEntry | undefined {
  return illustrationRegistry[id];
}
