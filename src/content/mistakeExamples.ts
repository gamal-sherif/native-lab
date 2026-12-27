import type { MistakeExample } from "./lessonTypes";
import { mistakesA } from "./mistakeExamplesA";
import { mistakesB } from "./mistakeExamplesB";

export const mistakeExamples: Record<number, MistakeExample[]> = {
  ...mistakesA,
  ...mistakesB,
};
