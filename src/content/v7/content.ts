import { deeperLabs } from "../deeperLabs";
import { labTasks } from "../labTasks";
import { labData } from "../labData";
import { extraPractice } from "../extraPractice";
import { caseStudies } from "../cases";
import { answers } from "../activities";
import { course } from "../course";
import { starters } from "../examples";
import { lessonDetails } from "../lessonDetails";
import { lessonDetailsAr } from "../lessonDetailsAr";
import { mistakeExamples } from "../mistakeExamples";
import { practiceTasks, type PracticeTask } from "../practice";
import { getLessonMotion, type MotionSpec } from "../lessonMotion";
import type { LessonDetail } from "../lessonTypes";
import type { Lesson } from "./catalog";
import { authoredLessonFor } from "../authored/registry";

export type { LessonDetail };

/**
 * Deterministic guided-lesson detail sections built from the curriculum
 * fields. These describe the task and evidence expected, without inventing
 * textbook prose or runnable tests that the specification does not contain.
 */
export function guidedDetail(lesson: Lesson): LessonDetail {
  const example = caseStudies[lesson.id];
  const criteria = lesson.practice.acceptanceCriteria;
  const steps = [
    ...(example ? [example.issue, example.fix + ".", example.check] : []),
    ...(lesson.subtopics.length
      ? lesson.subtopics.map(
          (topic) =>
            "Study " +
            topic +
            " and explain how it applies to " +
            lesson.moduleTitle +
            ".",
        )
      : []),
    "Practice task: " + lesson.practice.task,
    ...criteria.map((criterion) => "Verify: " + criterion),
  ];
  const mistakes = lesson.commonMistakes.length
    ? lesson.commonMistakes.map((mistake) => ({
        mistake,
        fix: "Check the acceptance criteria, collect evidence and revisit the official references before marking this practice complete.",
      }))
    : [
        {
          mistake:
            "Completing the reading without producing the deliverable or evidence.",
          fix: "Record each deliverable and acceptance criterion from the practice rubric before marking it complete.",
        },
      ];
  return {
    goal:
      lesson.objectives[0] ||
      lesson.learningObjectives[0] ||
      "Apply " + lesson.name + ".",
    why: example ? example.issue + " " + example.check : lesson.explain,
    steps: steps.length ? steps : [lesson.intro, lesson.practice.task],
    mistakes: example
      ? [
          { mistake: example.trap, fix: example.fix + ". " + example.check },
          ...mistakes,
        ]
      : mistakes,
    android:
      lesson.assessment.mode === "manual-or-device"
        ? "Complete this practice on a real Android device or emulator, record the observed result and note any limitation you hit."
        : "Use an Expo runtime or automated check where available, then record the evidence and one failure or edge case you verified.",
    recap: lesson.masteryChecklist.length
      ? lesson.masteryChecklist
      : [...lesson.objectives, ...lesson.subtopics].slice(0, 4),
  };
}

export function legacyDetailsFor(lesson: Lesson): LessonDetail | undefined {
  return lesson.legacyId !== undefined
    ? lessonDetails[lesson.legacyId]
    : undefined;
}

export function legacyArabicFor(lesson: Lesson): LessonDetail | undefined {
  return lesson.legacyId !== undefined
    ? lessonDetailsAr[lesson.legacyId]
    : undefined;
}

/** Detail sections for both legacy authored lessons and generated guided lessons. */
export function detailFor(lesson: Lesson): LessonDetail {
  return legacyDetailsFor(lesson) ?? guidedDetail(lesson);
}

export function legacyStarterFor(lesson: Lesson): string | undefined {
  return lesson.legacyId !== undefined ? starters[lesson.legacyId] : undefined;
}

export function legacyMotionFor(lesson: Lesson): MotionSpec | undefined {
  return lesson.legacyId !== undefined
    ? getLessonMotion(lesson.legacyId)
    : undefined;
}

export function legacyCodePracticeFor(
  lesson: Lesson,
): PracticeTask | undefined {
  return lesson.legacyId !== undefined
    ? practiceTasks[lesson.legacyId]
    : (extraPractice[lesson.id] ?? labTasks[lesson.id]);
}

export function legacyAnswersFor(lesson: Lesson): string[] | undefined {
  return lesson.legacyId !== undefined ? answers[lesson.legacyId] : undefined;
}

export function legacyMistakeExamplesFor(lesson: Lesson) {
  return lesson.legacyId !== undefined
    ? mistakeExamples[lesson.legacyId]
    : undefined;
}

export function legacyCourseRowFor(lesson: Lesson) {
  return lesson.legacyId !== undefined
    ? course.find((row) => row.id === lesson.legacyId)
    : undefined;
}

export function lessonSearchText(lesson: Lesson) {
  const detail = legacyDetailsFor(lesson);
  const arabic = legacyArabicFor(lesson);
  const authored = authoredLessonFor(lesson.id);
  return [
    ...Object.values(caseStudies[lesson.id] ?? {}),
    labData[lesson.id]?.ar,
    labData[lesson.id]?.rule,
    labData[lesson.id]?.ruleAr,
    deeperLabs[lesson.id]?.concept,
    deeperLabs[lesson.id]?.conceptAr,
    deeperLabs[lesson.id]?.exercise,
    deeperLabs[lesson.id]?.exerciseAr,
    lesson.name,
    lesson.intro,
    lesson.explain,
    lesson.task,
    lesson.hint,
    lesson.answer,
    lesson.subtopics.join(" "),
    lesson.objectives.join(" "),
    lesson.masteryChecklist.join(" "),
    lesson.commonMistakes.join(" "),
    lesson.interviewQuestions.join(" "),
    lesson.resources.officialDocs.map((r) => r.scope ?? "").join(" "),
    lesson.resources.recommendedReading.map((r) => r.scope ?? "").join(" "),
    detail?.goal,
    detail?.why,
    detail?.android,
    ...(detail?.steps ?? []),
    ...(detail?.recap ?? []),
    ...(detail?.mistakes.flatMap((m) => [m.mistake, m.fix]) ?? []),
    arabic ? JSON.stringify(arabic) : "",
    authored ? JSON.stringify(authored) : "",
  ]
    .filter(Boolean)
    .join(" ");
}
