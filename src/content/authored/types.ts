/**
 * Typed content model for fully authored lessons.
 *
 * The JSON remains the canonical curriculum specification (ids, order,
 * objectives, rubrics, resources). Authored lessons live here, keyed by stable
 * lesson id, and provide the actual teaching content rendered by the lesson
 * workspace. English and Arabic prose live together as typed bilingual fields;
 * code, commands and simulated output stay language-neutral.
 */

export type Bi = { en: string; ar: string };

export const bi = (en: string, ar: string): Bi => ({ en, ar });

export type CodeLanguage = "bash" | "tsx" | "ts" | "json" | "text";

export type CodeSample = {
  /** Short caption shown above the code, for example "Terminal". */
  label: string;
  language: CodeLanguage;
  code: string;
  /** Optional explanation rendered below the block. */
  explanation?: Bi;
  /** Optional expected output shown in a separate output panel. */
  output?: string;
  outputLabel?: string;
};

export type CalloutTone = "info" | "tip" | "warning";

export type Callout = {
  tone?: CalloutTone;
  title: Bi;
  body: Bi;
};

export type Term = {
  term: string;
  definition: Bi;
};

export type TableBlock = {
  caption?: Bi;
  headers: Bi[];
  rows: Bi[][];
};

export type AuthoredDemoKind =
  | "terminal"
  | "toolchain"
  | "git"
  | "packageJson"
  | "semverLock"
  | "expoStructure"
  | "androidSetup"
  | "emulatorAdb"
  | "buildModes"
  | "branchPr"
  | "docsResearch"
  | "jsTypes"
  | "jsOperators"
  | "jsTruthiness"
  | "jsScope"
  | "jsFunctions"
  | "jsReferences"
  | "jsDestructuring"
  | "jsSpread"
  | "jsModules"
  | "jsJson"
  | "jsEventLoop"
  | "jsPromiseAll"
  | "jsErrors"
  | "jsSetsMaps"
  | "jsDates"
  | "jsCancellation"
  | "jsComplexity"
  | "jsStructures"
  | "tsAliases"
  | "tsInterfaces"
  | "tsUnknown"
  | "tsGenerics"
  | "tsApiResponses"
  | "tsUtilityTypes"
  | "tsUnions"
  | "tsInference"
  | "tsComposition"
  | "tsGuards"
  | "reactComposition"
  | "reactHookRules"
  | "reactEffectCleanup";

export type AuthoredOverview = {
  /** Opening hook: why the learner should care before any jargon. */
  hook: Bi;
  /** Plain-language answer to "why does this matter?". */
  why: Bi;
  useCases: { title: Bi; detail: Bi }[];
  prerequisites: Bi[];
  objectives: Bi[];
  outcomes: Bi[];
};

export type ConceptSection = {
  id: string;
  heading: Bi;
  body: Bi[];
  bullets?: Bi[];
  terms?: Term[];
  code?: CodeSample[];
  table?: TableBlock;
  callout?: Callout;
};

export type ConceptCheck = {
  prompt: Bi;
  code?: CodeSample;
  options: { text: Bi; correct?: boolean; feedback: Bi }[];
};

export type AuthoredConcept = {
  intro: Bi;
  sections: ConceptSection[];
  mentalModel: { title: Bi; body: Bi };
  check: ConceptCheck;
};

export type WalkthroughStep = {
  id: string;
  title: Bi;
  goal: Bi;
  explanation: Bi[];
  code?: CodeSample[];
  expected: Bi;
  verify: Bi;
  troubleshoot?: { problem: Bi; fix: Bi }[];
};

export type AuthoredWalkthrough = {
  intro: Bi;
  steps: WalkthroughStep[];
  finalResult: Bi;
};

export type Pitfall = {
  id: string;
  title: Bi;
  wrong: CodeSample;
  why: Bi;
  /** Optional expected error text or observed failure. */
  error?: string;
  fix: CodeSample;
  fixExplanation: Bi;
};

export type AuthoredPitfalls = {
  intro: Bi;
  items: Pitfall[];
};

export type PracticeTask = {
  id: string;
  kind: "manual" | "code" | "command" | "document" | "simulator";
  title: Bi;
  instructions: Bi[];
  steps?: Bi[];
  starter?: CodeSample;
  hints: Bi[];
  solution: CodeSample;
  expected: Bi;
  verify: Bi;
};

export type AuthoredPractice = {
  intro: Bi;
  tasks: PracticeTask[];
  /** Bridges authored exercises with the preserved rubric below. */
  rubricIntro: Bi;
};

export type QuizOption = {
  text: Bi;
  correct?: boolean;
  /** Explains why this option is right or wrong. */
  feedback: Bi;
};

export type QuizQuestion = {
  id: string;
  kind: "mcq" | "code-reading" | "output-prediction";
  prompt: Bi;
  code?: CodeSample;
  options: QuizOption[];
};

export type InterviewItem = {
  question: Bi;
  answer: Bi;
  followUp?: Bi;
};

export type AuthoredReview = {
  quiz: QuizQuestion[];
  interview: InterviewItem[];
  summary: Bi[];
  mastery: Bi[];
};

export type AuthoredLesson = {
  /** Stable lesson id from curriculum.v7.json (for example m01-l01). */
  id: string;
  moduleId: string;
  demo: AuthoredDemoKind;
  cover: string;
  overview: AuthoredOverview;
  concept: AuthoredConcept;
  walkthrough: AuthoredWalkthrough;
  pitfalls: AuthoredPitfalls;
  practice: AuthoredPractice;
  review: AuthoredReview;
  /** Set true only after content, interaction, practice, quiz and Arabic checks pass. */
  qualityVerified: boolean;
};
