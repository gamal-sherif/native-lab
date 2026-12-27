import type { AuthoredLesson } from "./types";
import { m01Lessons } from "./m01";
import { m02Lessons } from "./m02";
import { m03Lessons } from "./m03";
import { m04Lessons } from "./m04";

/**
 * Central registry of fully authored lessons, keyed by stable lesson id.
 * Modules are appended one at a time as their content passes the quality gate.
 */
export const authoredLessons: AuthoredLesson[] = [
  ...m01Lessons,
  ...m02Lessons,
  ...m03Lessons,
  ...m04Lessons,
];

const byId = new Map(authoredLessons.map((lesson) => [lesson.id, lesson]));

export function authoredLessonFor(
  id: string | undefined | null,
): AuthoredLesson | undefined {
  return id ? byId.get(id) : undefined;
}

export function authoredLessonIds(): string[] {
  return authoredLessons.map((lesson) => lesson.id);
}

export const authoredModules: { moduleId: string; lessonIds: string[] }[] = [
  { moduleId: "m01", lessonIds: m01Lessons.map((lesson) => lesson.id) },
  { moduleId: "m02", lessonIds: m02Lessons.map((lesson) => lesson.id) },
  { moduleId: "m03", lessonIds: m03Lessons.map((lesson) => lesson.id) },
  { moduleId: "m04", lessonIds: m04Lessons.map((lesson) => lesson.id) },
];
