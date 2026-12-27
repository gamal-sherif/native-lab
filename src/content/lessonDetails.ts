import type { LessonDetail } from "./lessonTypes";
import part1 from "./details/part1";
import part2 from "./details/part2";
import part3 from "./details/part3";
import part4 from "./details/part4";

export type { DetailMistake, LessonDetail } from "./lessonTypes";

export const lessonDetails: Record<number, LessonDetail> = {
  ...part1,
  ...part2,
  ...part3,
  ...part4,
};
