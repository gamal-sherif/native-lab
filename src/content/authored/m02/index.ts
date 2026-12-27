import type { AuthoredLesson } from "../types";
import { primitiveTypes } from "./01-primitive-types";
import { operatorsControlFlow } from "./02-operators-control-flow";
import { truthiness } from "./03-truthiness";
import { scopeHoisting } from "./04-scope-hoisting";
import { arrowFunctions } from "./05-arrow-functions";
import { valuesReferences } from "./06-values-references";
import { destructuring } from "./07-destructuring";
import { restSpread } from "./08-rest-spread";
import { esModules } from "./09-es-modules";
import { jsonRuntimeData } from "./10-json-runtime-data";
import { eventLoopPromises } from "./11-event-loop-promises";
import { promisesAll } from "./12-promises-all";
import { tryCatchFinally } from "./13-try-catch-finally";
import { setsMaps } from "./14-sets-maps";
import { datesIntl } from "./15-dates-intl";
import { asyncConcurrency } from "./16-async-concurrency-cancellation";
import { problemSolvingComplexity } from "./17-problem-solving-complexity";
import { dataStructuresAlgorithms } from "./18-data-structures-algorithms";

/**
 * Module m02 — JavaScript Foundations (batches 1-6: all 18 guided lessons).
 */
export const m02Lessons: AuthoredLesson[] = [
  primitiveTypes,
  operatorsControlFlow,
  truthiness,
  scopeHoisting,
  arrowFunctions,
  valuesReferences,
  destructuring,
  restSpread,
  esModules,
  jsonRuntimeData,
  eventLoopPromises,
  promisesAll,
  tryCatchFinally,
  setsMaps,
  datesIntl,
  asyncConcurrency,
  problemSolvingComplexity,
  dataStructuresAlgorithms,
];
