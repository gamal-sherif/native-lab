import { lessonForShell } from "../content/authored/shellExamples";
import type { TerminalId } from "../engines/terminals";
import type { Lesson } from "../content/catalog";
import type { ExamQuestion } from "../engines/exam";
import { authoredLessonFor } from "../content/authored/registry";
import { labData } from "../content/labData";
import { caseStudies } from "../content/cases";
import { deeperLabs } from "../content/deeperLabs";
import { legacyArabicFor } from "../content/v7/content";
import { arabic } from "../locales/Translation";
import { lessonTitle } from "../locales/ui";

export function bilingualQuestion(q: ExamQuestion, language: string) {
  const base = {
    prompt: q.prompt,
    explanation: q.explanation,
    options: q.options.map((value) => ({ value, text: value })),
    correct: q.correct,
    translated: false,
    promptLang: "en",
  };
  if (language !== "ar") return base;
  const model = labData[q.refId];
  const deep = deeperLabs[q.refId];
  if (model && deep && q.id.startsWith("model-rule:"))
    return {
      ...base,
      prompt: "أي تعبير يطبق القاعدة الآتية؟ " + model.ruleAr,
      explanation: deep.conceptAr,
      translated: true,
      promptLang: "ar",
    };
  if (model && deep && q.id.startsWith("model-output:")) {
    const i = Number(q.id.split(":").at(-1));
    return {
      ...base,
      prompt:
        "باستخدام نموذج الدرس المصحح، ما النتيجة عند x = " +
        JSON.stringify(model.inputs[i]) +
        "؟ القاعدة: " +
        model.ruleAr,
      explanation: deep.conceptAr + " — الناتج المتوقع: " + q.correct,
      translated: true,
      promptLang: "ar",
    };
  }
  const authored = lessonForShell(
    authoredLessonFor(q.refId),
    q.terminal ?? "cmd",
  );
  if (q.source === "review" && authored) {
    const index = Number(q.id.split(":").at(-1));
    const a = authored.review.quiz[index];
    if (a) {
      const selected = a.options.find((o) => o.correct);
      return {
        prompt: a.prompt.ar,
        code: a.code?.code,
        explanation: selected?.feedback.ar ?? q.explanation,
        options: q.options.map((value) => ({
          value,
          text: a.options.find((o) => o.text.en === value)?.text.ar ?? value,
        })),
        correct: selected?.text.ar ?? q.correct,
        translated: true,
        promptLang: "ar",
      };
    }
  }
  if (q.source === "case" && labData[q.refId]) {
    const data = labData[q.refId];
    return {
      ...base,
      prompt: data.issue + " ما التغيير الأول الذي ستجريه؟",
      explanation: [data.fix, data.verify, deeperLabs[q.refId]?.conceptAr]
        .filter(Boolean)
        .join(" — "),
      options: q.options.map((value) => ({
        value,
        text:
          value === q.correct
            ? data.fix
            : value === caseStudies[q.refId]?.trap
              ? data.trap
              : value,
      })),
      correct: data.fix,
      promptLang: "ar",
    };
  }
  if (q.source === "legacy-quiz" && arabic["lesson." + q.lessonId + ".task"]) {
    return {
      ...base,
      prompt: arabic["lesson." + q.lessonId + ".task"],
      explanation: arabic["lesson." + q.lessonId + ".answer"] ?? q.explanation,
      promptLang: "ar",
    };
  }
  return base;
}

export type InterviewPrompt = {
  question: string;
  reference: string[];
  followUp?: string;
  exact: boolean;
  language: string;
};
export function interviewPrompts(
  lesson: Lesson,
  language: string,
  terminal: TerminalId = "cmd",
): InterviewPrompt[] {
  const ar = language === "ar";
  const authored = lessonForShell(authoredLessonFor(lesson.id), terminal);
  if (authored?.review.interview.length)
    return authored.review.interview.map((item) => ({
      question: ar ? item.question.ar : item.question.en,
      reference: [ar ? item.answer.ar : item.answer.en],
      followUp: item.followUp
        ? ar
          ? item.followUp.ar
          : item.followUp.en
        : undefined,
      exact: true,
      language,
    }));
  const deep = deeperLabs[lesson.id];
  const data = caseStudies[lesson.id];
  const lab = labData[lesson.id];
  if (deep && data && lab) {
    return [
      {
        question:
          (ar ? lab.issue : data.issue) +
          (ar
            ? " كيف تشخّص المشكلة وتصلحها وتختبر الحل؟"
            : " How would you diagnose, fix and verify this?"),
        reference: ar
          ? [lab.fix, deep.conceptAr, lab.verify]
          : [data.fix, deep.concept, data.check],
        followUp: ar ? deep.exerciseAr : deep.exercise,
        exact: true,
        language,
      },
    ];
  }
  const arabicDetail = legacyArabicFor(lesson);
  if (ar && arabicDetail)
    return [
      {
        question:
          "اشرح " +
          lessonTitle(language, lesson) +
          " بمثال عملي، ثم وضّح خطأً شائعًا وكيف تتحقق من الحل.",
        reference: [
          arabicDetail.goal,
          arabicDetail.why,
          ...arabicDetail.recap,
        ].filter(Boolean),
        exact: false,
        language: "ar",
      },
    ];
  const questions = lesson.interviewQuestions.length
    ? lesson.interviewQuestions
    : [
        "Explain " +
          lesson.name +
          " with a practical example. How would you verify the result?",
      ];
  return questions.map((question) => ({
    question,
    reference: [
      lesson.explain,
      ...lesson.objectives,
      ...lesson.commonMistakes.map((i) => "Avoid: " + i),
    ]
      .filter(Boolean)
      .slice(0, 5),
    followUp: lesson.practice.task,
    exact: false,
    language: "en",
  }));
}
