import type { LessonDetail } from "./lessonTypes";
import part1 from "./detailsAr/part1";
import part2 from "./detailsAr/part2";
import part3 from "./detailsAr/part3";
import part4 from "./detailsAr/part4";

export const lessonDetailsAr: Record<number, LessonDetail> = {
  ...part1,
  ...part2,
  ...part3,
  ...part4,
};
