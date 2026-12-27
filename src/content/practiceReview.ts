import { parse } from "@babel/parser";
import { taskPassed, type PracticeTask } from "./practice";

export type PracticeReviewStatus =
  | "retry"
  | "already-better"
  | "matches-reference"
  | "custom-correct";

export type PracticeReview = {
  passed: boolean;
  status: PracticeReviewStatus;
  alreadyBetter: boolean;
  matchesReference: boolean;
  showBetter: boolean;
  message: string;
};

const IGNORED_AST_KEYS = new Set([
  "start",
  "end",
  "loc",
  "extra",
  "range",
  "comments",
  "leadingComments",
  "trailingComments",
  "innerComments",
  "tokens",
  "errors",
]);

function canonicalAst(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalAst);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(
      value as Record<string, unknown>,
    )) {
      if (IGNORED_AST_KEYS.has(key)) continue;
      out[key] = canonicalAst(item);
    }
    return out;
  }
  return value;
}

/**
 * Formatting-independent fingerprint for a practice snippet.
 * Parsed snippets compare their ASTs, so whitespace, comments, quote style,
 * optional trailing semicolons and redundant parentheses do not matter, while
 * real differences such as type annotations or changed operators do.
 */
export function codeFingerprint(source: string): string {
  const trimmed = source.trim();
  if (!trimmed) return "text:";
  try {
    const ast = parse(trimmed, {
      sourceType: "module",
      plugins: ["typescript", "jsx"],
    });
    return "ast:" + JSON.stringify(canonicalAst(ast.program));
  } catch {
    return (
      "text:" +
      trimmed
        .replace(/\r\n?/g, "\n")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n[ \t]+/g, "\n")
        .trim()
    );
  }
}

export function codeEquivalent(a: string, b: string): boolean {
  return codeFingerprint(a) === codeFingerprint(b);
}

function reviewPassed(task: PracticeTask, source: string): PracticeReview {
  const alreadyBetter = Boolean(
    task.better && codeEquivalent(source, task.better),
  );
  const matchesReference = codeEquivalent(source, task.solution);
  if (alreadyBetter) {
    return {
      passed: true,
      status: "already-better",
      alreadyBetter: true,
      matchesReference,
      showBetter: false,
      message:
        "Correct! Your code passed all supplied test cases and already matches the better version.",
    };
  }
  return {
    passed: true,
    status: matchesReference ? "matches-reference" : "custom-correct",
    alreadyBetter: false,
    matchesReference,
    showBetter: Boolean(task.better),
    message: "Correct! Your code passed all supplied test cases.",
  };
}

export function reviewSolvedSubmission(
  task: PracticeTask,
  source: string,
): PracticeReview {
  return reviewPassed(task, source);
}

export function reviewPracticeSubmission(
  task: PracticeTask,
  source: string,
  logs: string[],
): PracticeReview {
  if (!taskPassed(task, logs)) {
    return {
      passed: false,
      status: "retry",
      alreadyBetter: false,
      matchesReference: false,
      showBetter: false,
      message: "Not quite yet. Check the output below and try again.",
    };
  }
  return reviewPassed(task, source);
}
