export type DetailMistake = { mistake: string; fix: string };
export type MistakeExample = { bad: string; good: string };
export type LessonDetail = {
  goal: string;
  why: string;
  steps: string[];
  mistakes: DetailMistake[];
  android: string;
  recap: string[];
};
