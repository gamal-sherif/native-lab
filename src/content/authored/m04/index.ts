import type { AuthoredLesson } from "../types";
import { componentComposition } from "./01-component-composition";
import { rulesOfHooks } from "./02-rules-hooks-strict-mode";
import { effectCleanup } from "./03-effect-cleanup-race-conditions";

/**
 * Module m04 — React Foundations (batch 1: composition and children, Rules of
 * Hooks and Strict Mode, effect cleanup and race conditions).
 */
export const m04Lessons: AuthoredLesson[] = [
  componentComposition,
  rulesOfHooks,
  effectCleanup,
];
