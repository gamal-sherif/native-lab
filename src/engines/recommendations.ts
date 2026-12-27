import { byId, lessons, prerequisites } from "../content/catalog";
import { lessonComplete } from "../content/v7/requirements";
import type { Progress } from "../storage/progress";

export function recommendations(p: Progress) {
  const attempts = p.attempts || {};
  const missed = lessons
    .filter((l) => attempts[l.id]?.last === false)
    .sort(
      (a, b) => (attempts[b.id]?.wrong || 0) - (attempts[a.id]?.wrong || 0),
    );
  const next = lessons.filter(
    (l) =>
      l.required &&
      !lessonComplete(p, l) &&
      (prerequisites[l.id] ?? []).every((x) => {
        const pre = byId(x);
        return !pre || lessonComplete(p, pre);
      }),
  );
  return {
    missed,
    next: next.filter((l) => !missed.includes(l)).slice(0, 4),
    verified: p.passed.length,
  };
}
