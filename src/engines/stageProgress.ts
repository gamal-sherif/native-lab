import { modules, type Stage } from "../content/catalog";
import {
  moduleProgress,
  nextModule,
  quizPassed,
} from "../content/v7/requirements";
import type { Progress } from "../storage/progress";
export function stageSummary(p: Progress, stage: Stage) {
  const info = moduleProgress(p, stage);
  return {
    ...info,
    lessons: info.requiredLessonTotal,
    passed: stage.lessons.filter((lesson) => quizPassed(p, lesson)).length,
    practiced: info.requiredPracticeDone,
    labs: info.requiredLabTotal,
    labsDone: info.requiredLabsDone,
    checks: info.capstoneDone,
    checksTotal:
      info.capstoneTotal + (stage.id === "m12" ? info.portfolioTotal : 0),
  };
}

export function currentStage(p: Progress) {
  return nextModule(p, modules);
}
