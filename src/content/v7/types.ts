export type V7Tier = "core" | "professional" | "advanced";

export type V7Resource = {
  url: string;
  scope?: string;
  verification?: string;
};

export type V7Resources = {
  officialDocs?: V7Resource[];
  recommendedReading?: V7Resource[];
  references?: V7Resource[];
};

export type V7RubricItem = {
  criterion: string;
  required?: boolean;
};

export type V7Assessment = {
  mode: "manual-or-device" | "automated-or-manual" | string;
  task: string;
  rubric: V7RubricItem[];
  evidence: string[];
  passRule: string;
  reviewPrompt?: string;
  runnerStatus?: string;
};

export type V7Practice = {
  id: string;
  task: string;
  acceptanceCriteria: string[];
};

export type V7Lesson = {
  id: string;
  title: string;
  origin: "existing" | "proposed";
  estimatedMinutes: number;
  estimatedPracticeMinutes: number;
  subtopics?: string[];
  learningObjectives?: string[];
  prerequisites?: string[];
  practice: V7Practice;
  roadmap?: { parentId?: string; order?: number; nodeType?: string };
  required: boolean;
  tier: V7Tier;
  topicGroup?: string;
  resources?: V7Resources;
  masteryChecklist?: string[];
  commonMistakes?: string[];
  interviewQuestions?: string[];
  assessmentV7?: V7Assessment;
  reviewScheduleDays?: number[];
};

export type V7DeviceLab = {
  id: string;
  title: string;
  origin?: string;
  estimatedMinutes?: number;
  objective?: string;
  deliverables?: string[];
  acceptanceCriteria?: string[];
  prerequisites?: string[];
  required?: boolean;
  tier?: V7Tier;
  executionEnvironment?: string;
};

export type V7ModuleProject = {
  id: string;
  title: string;
  estimatedMinutes?: number;
  prerequisites?: string[];
  deliverables?: string[];
  acceptanceCriteria?: string[];
  required?: boolean;
  tier?: V7Tier;
};

export type V7Module = {
  id: string;
  order: number;
  phaseId: string;
  title: string;
  prerequisites?: string[];
  lessonCount: number;
  labCount: number;
  estimatedMinutes?: number;
  lessons: V7Lesson[];
  deviceLabs?: V7DeviceLab[];
  roadmap?: { nodeType?: string; order?: number };
  moduleProject?: V7ModuleProject;
  required?: boolean;
  embeddedPracticeCheckpoints?: string[];
};

export type V7Phase = {
  id: string;
  order: number;
  title: string;
  description: string;
  moduleIds: string[];
};

export type V7CapstoneCheck = {
  id: string;
  title: string;
  required?: boolean;
  origin?: string;
  prerequisites?: string[];
  detail?: string;
};

export type V7PortfolioProject = {
  id: string;
  title: string;
  estimatedMinutes?: number;
  tier?: V7Tier;
  required?: boolean;
  prerequisites?: string[];
  deliverables?: string[];
  acceptanceCriteria?: string[];
  domainSuggestions?: string[];
};

export type V7Capstone = {
  id: string;
  title: string;
  estimatedMinutes: number;
  checks: V7CapstoneCheck[];
  milestones: string[];
  required?: boolean;
  prerequisites?: string[];
  tier?: V7Tier;
  milestonePlan?: { title: string; estimatedMinutes: number }[];
  independentPortfolioProject?: V7PortfolioProject;
};

export type V7MasteryGate = {
  id: string;
  afterModuleId: string;
  prerequisites?: string[];
  criteria: string[];
  estimatedMinutes?: number;
};

export type V7Pathway = {
  id: string;
  title: string;
  requiredTiers: V7Tier[];
  completion: string;
  applicationReadinessMilestoneId?: string;
};

export type V7RoadmapNode = {
  id: string;
  title: string;
  nodeType: "milestone" | "module" | "lesson" | "lab" | "project" | string;
  parentId?: string;
};

export type V7RoadmapEdge = {
  from: string;
  to: string;
  type: "contains" | "sequence" | string;
};

export type V7Curriculum = {
  schemaVersion: string;
  id: string;
  title: string;
  level: string;
  language: string;
  platform: string;
  stack: string[];
  notes: string[];
  phases: V7Phase[];
  modules: V7Module[];
  capstone: V7Capstone;
  certificate: {
    id: string;
    title: string;
    requirements: Record<string, boolean>;
    note?: string;
    fullCompletionAdditionalRequirements?: string[];
  };
  roadmap: {
    layout: string;
    edges: V7RoadmapEdge[];
    nodes: V7RoadmapNode[];
  };
  summary: Record<string, number>;
  pathways: V7Pathway[];
  masteryGates: V7MasteryGate[];
  applicationReadinessMilestone?: Record<string, unknown>;
  migration?: Record<string, unknown>;
  learningExperienceV7?: Record<string, unknown>;
};
