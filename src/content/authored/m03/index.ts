import type { AuthoredLesson } from "../types";
import { typeAliasesInterfaces } from "./01-type-aliases-interfaces";
import { interfacesLesson } from "./02-interfaces";
import { unknownStrictMode } from "./03-unknown-strict-mode";
import { genericsLesson } from "./04-generics";
import { apiResponsesLesson } from "./05-typing-api-responses";
import { utilityTypesLesson } from "./06-utility-types";
import { discriminatedUnionsLesson } from "./07-discriminated-unions";
import { inferenceStructuralLesson } from "./08-inference-structural";
import { advancedCompositionLesson } from "./09-advanced-composition";
import { typeGuardsLesson } from "./10-type-guards";

/**
 * Module m03 — TypeScript Foundations (batches 1-3: all 10 guided lessons).
 */
export const m03Lessons: AuthoredLesson[] = [
  typeAliasesInterfaces,
  interfacesLesson,
  unknownStrictMode,
  genericsLesson,
  apiResponsesLesson,
  utilityTypesLesson,
  discriminatedUnionsLesson,
  inferenceStructuralLesson,
  advancedCompositionLesson,
  typeGuardsLesson,
];
