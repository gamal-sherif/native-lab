import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import {
  lessons,
  stepIds,
  legacyLessonsList,
  portfolioItems,
  moduleProjects,
  masteryGates,
  byId,
  modules,
  phases,
} from "../src/content/catalog";
import { starters } from "../src/content/examples";
import { lessonDetails } from "../src/content/lessonDetails";
import { lessonDetailsAr } from "../src/content/lessonDetailsAr";
import { mistakeExamples } from "../src/content/mistakeExamples";
import { lessonMotions } from "../src/content/lessonMotion";
import { glossary, glossaryForLesson } from "../src/content/glossary";
import { practiceTasks, taskPassed } from "../src/content/practice";
import {
  codeEquivalent,
  reviewPracticeSubmission,
  reviewSolvedSubmission,
} from "../src/content/practiceReview";
import { createRunner } from "../src/engines/runtime";
import { certificateSvg } from "../src/features/Course";
import { repairs } from "../src/content/diagnostics";
import { capstoneIds, labIds } from "../src/content/coursePath";
import {
  certificateCriteria,
  certificateReady,
  makeCertificate,
  newCredentialId,
  normaliseLearnerName,
  validLearnerName,
} from "../src/engines/certificate";
import {
  EXAM_PASS_PERCENT,
  EXAM_SIZE,
  EXAM_SOURCE_LABELS,
  buildExamBank,
  examCoverage,
  examSourceLabel,
  formatExamTime,
  makeExam,
  scoreExam,
} from "../src/engines/exam";
import {
  key,
  makeBackup,
  migrate,
  readBackup,
  restoreDrafts,
  validate,
} from "../src/storage/progress";

function seeded(seed: number) {
  let x = seed >>> 0;
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 4294967296;
  };
}
function memory() {
  const m = new Map<string, string>();
  return {
    get length() {
      return m.size;
    },
    clear: () => m.clear(),
    key: (i: number) => [...m.keys()][i] ?? null,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => {
      m.set(k, v);
    },
    removeItem: (k: string) => {
      m.delete(k);
    },
  };
}
function completeProgress() {
  const p = migrate(() => null);
  return validate({
    ...p,
    name: "Alex Hassan",
    done: lessons.map((l) => l.id),
    passed: legacyLessonsList.map((l) => l.id),
    completed: [...stepIds],
    checkpoints: [...stepIds],
    repairs: repairs.map((r) => r.id),
    labs: [...labIds],
    capstone: [...capstoneIds],
    moduleProjects: moduleProjects.map((project) => project.id),
    masteryGates: masteryGates.map((gate) => gate.id),
    portfolio: portfolioItems.map((item) => item.id),
    practice: lessons.map((l) => l.id),
    exam: {
      attempts: 1,
      best: 88,
      passed: true,
      lastScore: 88,
      lastAt: "2026-12-23T10:00:00.000Z",
      passedAt: "2026-12-23T10:00:00.000Z",
    },
  });
}

test("every legacy lesson keeps its complete detailed explanation", () => {
  expect(legacyLessonsList).toHaveLength(100);
  for (const lesson of legacyLessonsList) {
    const legacyId = lesson.legacyId!;
    const detail = lessonDetails[legacyId];
    expect(detail, "missing detail for lesson " + lesson.id).toBeTruthy();
    expect(detail.goal.length).toBeGreaterThan(20);
    expect(detail.why.length).toBeGreaterThan(40);
    expect(detail.steps.length).toBeGreaterThanOrEqual(3);
    for (const step of detail.steps) expect(step.length).toBeGreaterThan(30);
    expect(detail.mistakes.length).toBeGreaterThanOrEqual(2);
    for (const m of detail.mistakes) {
      expect(m.mistake.length).toBeGreaterThan(10);
      expect(m.fix.length).toBeGreaterThan(20);
    }
    expect(detail.android.length).toBeGreaterThan(30);
    expect(detail.recap.length).toBeGreaterThanOrEqual(3);
    for (const line of detail.recap) expect(line.length).toBeGreaterThan(15);
    expect(starters[legacyId]?.length).toBeGreaterThan(10);
  }
  expect(new Set(Object.values(lessonDetails).map((d) => d.goal)).size).toBe(
    100,
  );
});

test("every legacy lesson keeps its complete Arabic detailed explanation", () => {
  expect(legacyLessonsList).toHaveLength(100);
  for (const lesson of legacyLessonsList) {
    const legacyId = lesson.legacyId!;
    const ar = lessonDetailsAr[legacyId];
    const en = lessonDetails[legacyId];
    expect(ar, "missing Arabic detail for lesson " + lesson.id).toBeTruthy();
    expect(ar.goal).not.toBe(en.goal);
    expect(ar.goal.length).toBeGreaterThan(15);
    expect(ar.why.length).toBeGreaterThan(30);
    expect(ar.steps.length, "steps lesson " + lesson.id).toBe(en.steps.length);
    expect(ar.mistakes.length, "mistakes lesson " + lesson.id).toBe(
      en.mistakes.length,
    );
    expect(ar.recap.length, "recap lesson " + lesson.id).toBe(en.recap.length);
    expect(ar.android.length).toBeGreaterThan(25);
    for (const s of ar.steps) expect(s.length).toBeGreaterThan(20);
    for (const m of ar.mistakes) {
      expect(m.mistake.length).toBeGreaterThan(8);
      expect(m.fix.length).toBeGreaterThan(15);
    }
    for (const line of ar.recap) expect(line.length).toBeGreaterThan(10);
  }
  expect(new Set(Object.values(lessonDetailsAr).map((d) => d.goal)).size).toBe(
    100,
  );
});

test("every legacy practice task has a working better version and explains why", async () => {
  for (const lesson of legacyLessonsList) {
    const task = practiceTasks[lesson.legacyId!];
    expect(task.better, "better version lesson " + lesson.id).toBeTruthy();
    expect(task.why, "better explanation lesson " + lesson.id).toBeTruthy();
    expect(task.better).not.toBe(task.solution);
    expect(task.better!.length).toBeGreaterThan(10);
    expect(task.why!.length).toBeGreaterThan(40);
    const run = await createRunner(task.better + "\n\n" + task.test);
    try {
      expect(
        taskPassed(task, run.initial.logs.map(String)),
        lesson.id + " better version logs: " + JSON.stringify(run.initial.logs),
      ).toBe(true);
    } finally {
      run.dispose();
    }
  }
});

test("every legacy common mistake has broken and fixed code examples", () => {
  expect(Object.keys(mistakeExamples)).toHaveLength(100);
  for (const lesson of legacyLessonsList) {
    const legacyId = lesson.legacyId!;
    const detail = lessonDetails[legacyId];
    const examples = mistakeExamples[legacyId];
    expect(examples, "mistake examples lesson " + lesson.id).toBeTruthy();
    expect(examples).toHaveLength(detail.mistakes.length);
    for (const example of examples) {
      expect(example.bad.trim().length).toBeGreaterThan(8);
      expect(example.good.trim().length).toBeGreaterThan(8);
      expect(example.bad).not.toBe(example.good);
      expect(/[\u0600-\u06FF]/.test(example.bad + example.good)).toBe(false);
    }
  }
});

test("practice review compares code structurally and classifies submissions", () => {
  const task = practiceTasks[2];
  const better = task.better!;
  expect(
    codeEquivalent(
      "function double(n: number): number { return n * 2 }",
      better,
    ),
  ).toBe(true);
  expect(
    codeEquivalent(
      "function double(n: number): number {\n  // same logic\n  return n * 2;\n}",
      better,
    ),
  ).toBe(true);
  expect(codeEquivalent('const label = "a"', "const label = 'a';")).toBe(true);
  expect(
    codeEquivalent("function double(n: number) { return n * 2; }", better),
  ).toBe(false);
  expect(
    codeEquivalent("const double = (n: number): number => n + n;", better),
  ).toBe(false);

  const alreadyBetter = reviewPracticeSubmission(
    task,
    better + "\n// formatting difference",
    [task.expected],
  );
  expect(alreadyBetter).toMatchObject({
    passed: true,
    status: "already-better",
    alreadyBetter: true,
    showBetter: false,
  });
  expect(alreadyBetter.message).toContain("already matches the better version");
  expect(reviewSolvedSubmission(task, better).alreadyBetter).toBe(true);

  const reference = reviewPracticeSubmission(task, task.solution, [
    task.expected,
  ]);
  expect(reference).toMatchObject({
    passed: true,
    status: "matches-reference",
    alreadyBetter: false,
    showBetter: true,
  });

  const custom = reviewPracticeSubmission(
    task,
    "function double(n: number): number { return n + n; }",
    [task.expected],
  );
  expect(custom).toMatchObject({
    passed: true,
    status: "custom-correct",
    alreadyBetter: false,
    showBetter: true,
  });

  expect(reviewPracticeSubmission(task, better, ["0"])).toMatchObject({
    passed: false,
    status: "retry",
    alreadyBetter: false,
    showBetter: false,
  });
});

test("font preferences are validated workspace backup settings", () => {
  const store = memory();
  store.setItem("native1:uiFont", JSON.stringify("geist"));
  store.setItem("native1:bodyFont", JSON.stringify("plex"));
  store.setItem("native1:monoFont", JSON.stringify("jetbrains"));
  store.setItem("native1:uiSize", JSON.stringify("large"));
  store.setItem("native1:readingSize", JSON.stringify("compact"));
  store.setItem("native1:codeSize", JSON.stringify("xlarge"));
  store.setItem("unrelated", "no");
  const backup = makeBackup(
    migrate(() => null),
    store,
  );
  expect(backup.drafts["native1:uiFont"]).toBe('"geist"');
  expect(backup.drafts["native1:bodyFont"]).toBe('"plex"');
  expect(backup.drafts["native1:monoFont"]).toBe('"jetbrains"');
  expect(backup.drafts["native1:uiSize"]).toBe('"large"');
  expect(backup.drafts["native1:readingSize"]).toBe('"compact"');
  expect(backup.drafts["native1:codeSize"]).toBe('"xlarge"');
  expect(backup.drafts["unrelated"]).toBeUndefined();
  const read = readBackup(JSON.parse(JSON.stringify(backup)));
  expect(read.drafts["native1:uiFont"]).toBe('"geist"');
  expect(read.drafts["native1:bodyFont"]).toBe('"plex"');
  expect(read.drafts["native1:monoFont"]).toBe('"jetbrains"');
  expect(read.drafts["native1:uiSize"]).toBe('"large"');
  expect(read.drafts["native1:readingSize"]).toBe('"compact"');
  expect(read.drafts["native1:codeSize"]).toBe('"xlarge"');
  const invalid: Array<[string, string]> = [
    ["native1:uiFont", '"comic"'],
    ["native1:bodyFont", '"geist"'],
    ["native1:bodyFont", '"pixel"'],
    ["native1:monoFont", '"geist"'],
    ["native1:monoFont", '"vt323"'],
    ["native1:uiSize", '"huge"'],
    ["native1:readingSize", '"huge"'],
    ["native1:codeSize", '"huge"'],
  ];
  for (const [key, value] of invalid) {
    expect(() =>
      readBackup({
        ...backup,
        drafts: { ...backup.drafts, [key]: value },
      }),
    ).toThrow();
  }
});

test("typography roles stay consistent across UI, reading and code", () => {
  const style = readFileSync("src/app/style.css", "utf8");
  const course = readFileSync("src/app/course.css", "utf8");
  expect(style).toContain("font-synthesis: none;");
  expect(style).toContain("--ui-tracking: 0.05em;");
  expect(style).toContain("letter-spacing: var(--ui-tracking);");
  const tokenStart = style.indexOf(":root[data-ui-font] .token,");
  expect(tokenStart).toBeGreaterThan(-1);
  const tokenRule = style.slice(tokenStart, tokenStart + 260);
  expect(tokenRule).toContain("font-family: inherit;");
  expect(tokenRule).toContain("font-size: inherit;");
  expect(style).not.toContain('[data-body-font="geist"]');
  expect(style).not.toContain('[data-mono-font="geist"]');
  expect(style).toContain("pre::-webkit-scrollbar-thumb");
  const predictStart = course.indexOf(".predictQuestion {");
  const predict = course.slice(
    predictStart,
    course.indexOf(".debugBox,", predictStart),
  );
  expect(predict).toContain("font-family: var(--font-body);");
  expect(predict).not.toContain("var(--font-pixel)");
  const overviewStart = course.indexOf(".overviewHead strong {");
  const overview = course.slice(
    overviewStart,
    course.indexOf(".overviewBadge {", overviewStart),
  );
  expect(overview).toContain("font-family: var(--font-body);");
  expect(overview).toContain("font-size: 1.14em;");
});

test("generated legacy lessons vary prompts, practice helpers, visuals and glossaries", () => {
  const generated = legacyLessonsList.filter(
    (lesson) => (lesson.legacyId ?? 0) >= 25,
  );
  expect(generated).toHaveLength(76);
  expect(new Set(generated.map((l) => l.task)).size).toBe(generated.length);
  for (const lesson of generated) {
    const legacyId = lesson.legacyId!;
    const task = practiceTasks[legacyId];
    expect(task.prompt.length).toBeGreaterThan(60);
    expect(task.prompt).not.toContain("Write compute(x)");
    const helper = /^function ([a-zA-Z0-9]+)\(x\)/.exec(task.starter)?.[1];
    expect(helper, "helper name lesson " + lesson.id).toBeTruthy();
    expect(task.test).toContain("const v = " + helper + "(x)");
    expect(task.solution.startsWith("const " + helper + " = ")).toBe(true);
  }
  expect(
    new Set(generated.map((l) => practiceTasks[l.legacyId!].prompt)).size,
  ).toBe(generated.length);
  expect(
    new Set(generated.map((l) => practiceTasks[l.legacyId!].starter)).size,
  ).toBe(generated.length);
  const reactPatterns = [57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68];
  expect(new Set(reactPatterns.map((id) => lessonMotions[id].kind)).size).toBe(
    12,
  );
  expect(
    reactPatterns.every((id) => lessonMotions[id].template === "component"),
  ).toBe(true);
  const glossaries = legacyLessonsList.map((lesson) =>
    glossaryForLesson(lesson).map((entry) => entry.term),
  );
  expect(glossaries.every((terms) => terms.length >= 2)).toBe(true);
  expect(glossaries.every((terms) => terms.length <= 5)).toBe(true);
  expect(
    new Set(glossaries.map((terms) => terms.join("|"))).size,
  ).toBeGreaterThan(60);
  expect(new Set(glossary.map((entry) => entry.term)).size).toBe(
    glossary.length,
  );
  expect(
    glossaryForLesson(
      legacyLessonsList.find((lesson) => lesson.legacyId === 2)!,
    ).map((entry) => entry.term),
  ).toContain("helper function");
});

for (const lesson of legacyLessonsList)
  test(
    "code practice solution passes and starter fails: " + lesson.id,
    async () => {
      const legacyId = lesson.legacyId!;
      const task = practiceTasks[legacyId];
      expect(task, "missing practice for lesson " + lesson.id).toBeTruthy();
      expect(task.prompt.length).toBeGreaterThan(30);
      expect(task.arabicPrompt?.length ?? 0).toBeGreaterThan(15);
      expect(task.starter).not.toBe(task.solution);
      const good = await createRunner(task.solution + "\n\n" + task.test);
      try {
        expect(
          taskPassed(task, good.initial.logs.map(String)),
          "solution logs: " + JSON.stringify(good.initial.logs),
        ).toBe(true);
      } finally {
        good.dispose();
      }
      const bad = await createRunner(task.starter + "\n\n" + task.test);
      try {
        expect(
          taskPassed(task, bad.initial.logs.map(String)),
          "starter unexpectedly passed",
        ).toBe(false);
      } finally {
        bad.dispose();
      }
    },
  );

test("exam engine builds a large bank and randomized 40-question papers", () => {
  const bank = buildExamBank(seeded(7));
  expect(bank.length).toBeGreaterThanOrEqual(700);
  expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length);
  for (const q of bank.slice(0, 50)) {
    expect(q.options.length).toBeGreaterThanOrEqual(2);
    expect(q.options).toContain(q.correct);
    expect(q.prompt.length).toBeGreaterThan(5);
  }
  const paper = makeExam(seeded(11));
  expect(paper).toHaveLength(EXAM_SIZE);
  expect(new Set(paper.map((q) => q.id)).size).toBe(EXAM_SIZE);
  expect(new Set(paper.map((q) => q.topic)).size).toBeGreaterThanOrEqual(6);
  for (const q of paper) expect(q.options).toContain(q.correct);
  expect(makeExam(seeded(11)).map((q) => q.id)).toEqual(paper.map((q) => q.id));
});

test("papers test applied decisions and code across all lessons", () => {
  const bank = buildExamBank(seeded(7));
  const coverage = examCoverage();
  expect(coverage.total).toBe(bank.length);
  expect(coverage.quizzes).toBe(100);
  expect(coverage.cases).toBe(113);
  expect(coverage.reviews).toBeGreaterThanOrEqual(42 * 3);
  expect(coverage.lessons).toBe(255);
  expect(coverage.modules).toBe(14);
  expect(coverage.phases).toBe(3);
  expect(bank.length).toBeGreaterThan(900);
  expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length);

  expect(new Set(bank.map((q) => q.source))).toEqual(
    new Set(["legacy-quiz", "legacy-drill", "review", "case"]),
  );
  const moduleIds = new Set(modules.map((mod) => mod.id));
  const phaseIds = new Set(phases.map((phase) => phase.id));
  for (const q of bank) {
    expect(moduleIds.has(q.moduleId)).toBe(true);
    expect(phaseIds.has(q.phaseId)).toBe(true);
    expect(q.moduleTitle.length).toBeGreaterThan(2);
    expect(q.phaseTitle.length).toBeGreaterThan(2);
    expect(byId(q.refId)?.id).toBe(q.refId);
    expect(q.topic).toBe(q.moduleTitle);
    expect(EXAM_SOURCE_LABELS[q.source]).toBeTruthy();
    expect(examSourceLabel(q.source)).toBe(EXAM_SOURCE_LABELS[q.source]);
    expect(q.options.length).toBeGreaterThanOrEqual(
      q.source === "case" || q.source === "review" ? 2 : 3,
    );
    expect(new Set(q.options).size).toBe(q.options.length);
    expect(q.options).toContain(q.correct);
  }
  expect(examSourceLabel("unknown")).toBe("Exam question");

  const paper = makeExam(seeded(23));
  expect(paper).toHaveLength(EXAM_SIZE);
  expect(new Set(paper.map((q) => q.moduleId)).size).toBeGreaterThanOrEqual(10);
  expect(paper.every((q) => byId(q.refId))).toBe(true);
  const allCorrect = Object.fromEntries(paper.map((q) => [q.id, q.correct]));
  const res = scoreExam(paper, allCorrect);
  expect(res.phases).toHaveLength(3);
  expect(res.phases.reduce((sum, p) => sum + p.total, 0)).toBe(EXAM_SIZE);
  expect(
    res.phases.every((p) => p.percent === 100 && p.correct === p.total),
  ).toBe(true);
  expect(res.modules.length).toBeGreaterThanOrEqual(10);
  expect(res.modules.reduce((sum, mod) => sum + mod.total, 0)).toBe(EXAM_SIZE);
  expect(res.modules.every((mod) => mod.percent === 100)).toBe(true);
  expect(res.modules.map((mod) => mod.id)).toEqual(
    modules
      .map((mod) => mod.id)
      .filter((id) => res.modules.some((mod) => mod.id === id)),
  );

  // A wrong answer only lowers the phase and module bucket it belongs to.
  const first = paper[0];
  const partial = { ...allCorrect };
  partial[first.id] = first.options.find((option) => option !== first.correct)!;
  const mixed = scoreExam(paper, partial);
  const affectedPhase = mixed.phases.find((p) => p.id === first.phaseId)!;
  const affectedModule = mixed.modules.find(
    (mod) => mod.id === first.moduleId,
  )!;
  expect(affectedPhase.correct).toBe(affectedPhase.total - 1);
  expect(affectedModule.correct).toBe(affectedModule.total - 1);
  for (const p of mixed.phases) {
    if (p.id !== first.phaseId) expect(p.percent).toBe(100);
  }
  for (const mod of mixed.modules) {
    if (mod.id !== first.moduleId) expect(mod.percent).toBe(100);
  }
});

test("exam scoring uses the 80 percent pass mark", () => {
  const paper = makeExam(seeded(3));
  const allCorrect = Object.fromEntries(paper.map((q) => [q.id, q.correct]));
  const full = scoreExam(paper, allCorrect);
  expect(full.percent).toBe(100);
  expect(full.passed).toBe(true);
  expect(full.correct).toBe(EXAM_SIZE);
  expect(full.wrong).toBe(0);

  const partial = { ...allCorrect };
  delete partial[paper[0].id];
  const oneMissing = scoreExam(paper, partial);
  expect(oneMissing.correct).toBe(EXAM_SIZE - 1);
  expect(oneMissing.passed).toBe(true);

  const failing: Record<string, string> = {};
  for (const q of paper) {
    const wrong = q.options.find((o) => o !== q.correct);
    failing[q.id] = wrong ?? "__wrong__";
  }
  const zero = scoreExam(paper, failing);
  expect(zero.percent).toBe(0);
  expect(zero.passed).toBe(false);

  const passScore = scoreExam(
    paper,
    Object.fromEntries(
      paper.map((q, i) => [q.id, i < 32 ? q.correct : "__no__"]),
    ),
  );
  expect(passScore.percent).toBe(EXAM_PASS_PERCENT);
  expect(passScore.passed).toBe(true);
  expect(formatExamTime(45 * 60)).toBe("45:00");
  expect(formatExamTime(-3)).toBe("00:00");
});

test("learner names are trimmed and validated", () => {
  expect(normaliseLearnerName("  Alex   Hassan  ")).toBe("Alex Hassan");
  expect(validLearnerName("   ")).toBe(false);
  expect(validLearnerName("Alex")).toBe(true);
  expect(newCredentialId(new Date("2026-01-02T00:00:00Z"), () => 0)).toBe(
    "NL-2026-AAAAAA",
  );
});

test("certificate criteria, issuance and validation", () => {
  const incomplete = migrate(() => null);
  expect(certificateReady(incomplete)).toBe(false);
  const incompleteCriteria = certificateCriteria(incomplete);
  expect(incompleteCriteria).toHaveLength(8);
  const requiredCriteria = incompleteCriteria.filter((c) => !c.fullCompletion);
  expect(requiredCriteria.map((c) => c.id)).toEqual([
    "lessons",
    "practice",
    "labs",
    "projects",
    "gates",
    "capstone",
    "portfolio",
  ]);
  expect(requiredCriteria.every((c) => !c.met)).toBe(true);
  expect(incompleteCriteria.find((c) => c.id === "lessons")?.done).toBe(0);
  expect(incompleteCriteria.find((c) => c.id === "lessons")?.total).toBe(240);
  expect(incompleteCriteria.find((c) => c.id === "advanced")?.total).toBe(15);
  expect(() => makeCertificate(incomplete, "Alex")).toThrow();

  const complete = completeProgress();
  expect(certificateReady(complete)).toBe(true);
  const criteria = certificateCriteria(complete);
  expect(criteria).toHaveLength(8);
  expect(criteria.every((c) => c.met)).toBe(true);
  const date = new Date("2026-12-23T12:00:00.000Z");
  const cert = makeCertificate(complete, "  Alex   Hassan ", date, () => 0);
  expect(cert.id).toBe("NL-2026-AAAAAA");
  expect(cert.name).toBe("Alex Hassan");
  expect(cert.issuedAt).toBe(date.toISOString());
  expect(cert.examScore).toBe(88);
  expect(cert.summary).toEqual({
    quizzes: 100,
    checkpoints: stepIds.length,
    repairs: repairs.length,
    labs: labIds.length,
    capstone: capstoneIds.length,
    practice: 240,
    v7: 1,
    lessons: 240,
    lessonsTotal: 240,
    moduleProjects: moduleProjects.length,
    projectsTotal: moduleProjects.length,
    masteryGates: masteryGates.length,
    gatesTotal: masteryGates.length,
    portfolio: portfolioItems.length,
    portfolioTotal: portfolioItems.length,
    labsTotal: labIds.length,
    capstoneTotal: capstoneIds.length,
  });
  const stored = validate({ ...complete, certificate: cert });
  expect(stored.certificate).toEqual(cert);
  const svg = certificateSvg(cert);
  expect(svg).toContain("<svg");
  expect(svg).toContain("Alex Hassan");
  expect(svg).toContain(cert.id);
  expect(svg).toContain("240/240");
  expect(svg).toContain("React Native Developer");
  expect(() =>
    validate({
      ...complete,
      certificate: { ...cert, summary: { ...cert.summary, quizzes: -1 } },
    }),
  ).toThrow();
});

test("workspace backups include practice drafts and solved flags", () => {
  const store = memory();
  const legacySeven = byId(7)!;
  const draftKey = "practice:lesson:" + legacySeven.id;
  const solvedKey = "practice:solved:" + legacySeven.id;
  store.setItem(draftKey, "const compute = x => x;");
  store.setItem(solvedKey, "true");
  store.setItem("unrelated", "no");
  const p = validate({ ...migrate(() => null), practice: [legacySeven.id] });
  const backup = makeBackup(p, store);
  expect(backup.drafts[draftKey]).toContain("compute");
  expect(backup.drafts[solvedKey]).toBe("true");
  expect(backup.drafts.unrelated).toBeUndefined();
  const read = readBackup(JSON.parse(JSON.stringify(backup)));
  expect(read.progress.practice).toEqual([legacySeven.id]);
  expect(read.drafts[draftKey]).toContain("compute");
  expect(() =>
    readBackup({
      ...backup,
      drafts: { ...backup.drafts, [solvedKey]: "yes" },
    }),
  ).toThrow();
});

test("workspace backups include explain-back drafts and Android self-checks", () => {
  const store = memory();
  store.setItem(
    "explain:25",
    "Parity groups items in pairs and keeps the remainder.",
  );
  store.setItem("android-try:25", "true");
  store.setItem(
    "flashcards:25",
    JSON.stringify({
      0: { box: 1, due: "2026-12-24", reviews: 2 },
      2: { box: 0, due: "2026-12-23", reviews: 1 },
    }),
  );
  store.setItem("explain:999", "unknown lesson entries are ignored on export");
  store.setItem("unrelated", "no");
  const backup = makeBackup(
    migrate(() => null),
    store,
  );
  expect(backup.drafts["explain:25"]).toContain("Parity groups items");
  expect(backup.drafts["android-try:25"]).toBe("true");
  expect(backup.drafts["flashcards:25"]).toContain('"box":1');
  expect(backup.drafts["explain:999"]).toBeUndefined();
  expect(backup.drafts.unrelated).toBeUndefined();

  const read = readBackup(JSON.parse(JSON.stringify(backup)));
  expect(read.drafts["explain:25"]).toContain("Parity groups items");
  expect(read.drafts["android-try:25"]).toBe("true");
  expect(read.drafts["flashcards:25"]).toContain('"box":1');
  const restored = memory();
  restoreDrafts(read, restored);
  expect(restored.getItem("explain:25")).toContain("Parity groups items");
  expect(restored.getItem("android-try:25")).toBe("true");
  expect(restored.getItem("flashcards:25")).toContain('"box":1');

  expect(() =>
    readBackup({
      ...backup,
      drafts: { ...backup.drafts, "android-try:26": "maybe" },
    }),
  ).toThrow();
  expect(() =>
    readBackup({
      ...backup,
      drafts: { ...backup.drafts, "explain:999": "not a lesson" },
    }),
  ).toThrow();
  expect(() =>
    readBackup({
      ...backup,
      drafts: { ...backup.drafts, "explain:26": "x".repeat(20001) },
    }),
  ).toThrow();
  expect(() =>
    readBackup({
      ...backup,
      drafts: {
        ...backup.drafts,
        "flashcards:25": JSON.stringify({
          7: { box: 1, due: "bad", reviews: 1 },
        }),
      },
    }),
  ).toThrow();
  expect(() =>
    readBackup({
      ...backup,
      drafts: {
        ...backup.drafts,
        "flashcards:25": JSON.stringify({
          0: { box: 9, due: "2026-12-24", reviews: 1 },
        }),
      },
    }),
  ).toThrow();
});

test("v2 progress migrates to string ids and backups keep new fields", () => {
  const fresh = migrate(() => null);
  expect(fresh.version).toBe(3);
  expect(fresh.name).toBe("");
  expect(fresh.labs).toEqual([]);
  expect(fresh.capstone).toEqual([]);
  expect(fresh.checkpoints).toEqual([]);
  expect(fresh.repairs).toEqual([]);
  expect(fresh.practice).toEqual([]);
  expect(fresh.moduleProjects).toEqual([]);
  expect(fresh.masteryGates).toEqual([]);
  expect(fresh.portfolio).toEqual([]);
  expect(fresh.exam.attempts).toBe(0);

  const legacy = validate({
    version: 2,
    done: [1, 16],
    completed: [],
    saved: [2],
    notes: { 1: "Remember const" },
    last: 16,
    steps: {},
    passed: [1],
    dates: ["2026-12-20"],
    labs: ["start.hello-phone", "todo.device"],
    capstone: ["capstone.screens", "capstone.navigation"],
    practice: [1],
    name: "Alex Hassan",
  } as any);
  expect(legacy.version).toBe(3);
  expect(legacy.done).toEqual(["m02-l01", "m06-l01"]);
  expect(legacy.saved).toEqual(["m02-l02"]);
  expect(legacy.notes).toEqual({ "m02-l01": "Remember const" });
  expect(legacy.last).toBe("m06-l01");
  expect(legacy.passed).toEqual(["m02-l01"]);
  expect(legacy.practice).toEqual(["m02-l01"]);
  expect(legacy.labs).toEqual(["m01-lab01", "m05-lab01"]);
  expect(legacy.capstone).toEqual(["check-01", "check-02"]);
  expect(legacy.name).toBe("Alex Hassan");
  expect(legacy.exam.passed).toBe(false);

  const complete = completeProgress();
  const store = memory();
  const backup = makeBackup(complete, store);
  expect(backup.progress.name).toBe("Alex Hassan");
  expect(backup.progress.labs.length).toBe(labIds.length);
  expect(backup.progress.labs.length).toBe(21);
  expect(backup.progress.moduleProjects.length).toBe(14);
  expect(backup.progress.masteryGates.length).toBe(15);
  expect(backup.progress.portfolio.length).toBe(portfolioItems.length);
  const read = readBackup(JSON.parse(JSON.stringify(backup)));
  expect(read.progress.exam.best).toBe(88);
  expect(read.progress.capstone).toEqual(capstoneIds);
  expect(read.progress.capstone.length).toBe(24);

  expect(() => validate({ ...complete, name: "x".repeat(81) })).toThrow();
  expect(() => validate({ ...complete, labs: ["not-a-lab"] })).toThrow();
  expect(() =>
    validate({ ...complete, exam: { ...complete.exam, best: 200 } }),
  ).toThrow();
  expect(key).toBe("native2:progress");
});
