import { course } from "./course";

export type BetterFeedback = { better: string; why: string };

export function practiceFunctionName(name: string) {
  const words = name
    .replace(/[’']/g, "")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
  const [first, ...rest] = words;
  return (
    first.toLowerCase() +
    rest.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join("")
  );
}

export const customBetter: Record<number, BetterFeedback> = {
  1: {
    better: `const price = 10;\nlet quantity = 3;\nconst total = price * quantity;`,
    why: "The total variable names the result, price stays const because it never changes, and quantity stays let because the user can change it.",
  },
  2: {
    better: `function double(n: number): number {\n  return n * 2;\n}`,
    why: "The parameter and return value are both typed as number, so TypeScript catches accidental text math before the app runs.",
  },
  3: {
    better: `const cities = ["Cairo", "Riyadh", "Dubai"];\nfunction lastCity(list: string[]): string | undefined {\n  return list[list.length - 1];\n}`,
    why: "The parameter type names the input shape, and the return type is honest that an empty list produces undefined instead of a city name.",
  },
  4: {
    better: `const user = { name: "Omar", city: "Cairo", age: 24 };\nfunction getCity(person: { city: string }): string {\n  return person.city;\n}`,
    why: "Typing only the property the helper needs makes the dependency explicit and catches a missing or misspelled city key at compile time.",
  },
  5: {
    better: `const nums = [1, 2, 3, 4];\nfunction evenOnly(list: number[]): number[] {\n  return list.filter((n) => n % 2 === 0);\n}`,
    why: "The typed return value shows that a fresh number array comes back, and parentheses around the callback parameter make the predicate easy to scan.",
  },
  6: {
    better: `async function load(): Promise<string> {\n  const value = await Promise.resolve("Done");\n  return value;\n}`,
    why: "The return type Promise<string> documents what load resolves to, and awaiting a resolved Promise removes the unnecessary timer.",
  },
  7: {
    better: `const age = 24;`,
    why: "Removing the annotation lets TypeScript infer number from 24, and using a real number instead of an any cast keeps runtime and type information aligned.",
  },
  8: {
    better: `function Greeting(name: string): string {\n  return "Hello " + name;\n}`,
    why: "The parameter and return type make the text contract explicit, so passing a number or returning the wrong type is caught early.",
  },
  9: {
    better: `function Hello({ name }: { name: string }): string {\n  return "Hello " + name;\n}`,
    why: "Destructuring in the parameter list reads directly as the props shape, and the return type documents that Hello always produces text.",
  },
  10: {
    better: `function bump(count: number): number {\n  return count + 1;\n}\nconst result = [bump(0), bump(bump(0))];`,
    why: "The pure typed function has no hidden state, and the result array shows the two sequential updates from 0 to 1 to 2 in one line.",
  },
  11: {
    better: `function changed(prev: number, next: number): boolean {\n  return !Object.is(prev, next);\n}`,
    why: "Typing the return as boolean makes the Effect comparison explicit, and Object.is gives consistent equality behavior for special values.",
  },
  12: {
    better: `function safeText(label: string): string {\n  const trimmed = label.trim();\n  return trimmed.length > 0 ? trimmed : "Untitled";\n}`,
    why: "Trimming once avoids doing the same work twice, and returning the clean trimmed text keeps accidental leading spaces out of the UI.",
  },
  13: {
    better: `function onType(_current: string, next: string): string {\n  return next;\n}`,
    why: "The leading underscore marks the unused previous value clearly, the return type says the handler produces text, and controlled fields should take the new value directly.",
  },
  14: {
    better: `function toggle(on: boolean): boolean {\n  return !on;\n}`,
    why: "The boolean parameter and return type make it obvious this is a pure toggle with no hidden mutation.",
  },
  15: {
    better: `type Task = { id: number; title: string };\nfunction keyFor(task: Task): string {\n  return "task-" + task.id;\n}`,
    why: "A named Task type documents the row shape, and the string return type shows the key prefix is always included.",
  },
  16: {
    better: `function isRow(direction: "row" | "column"): boolean {\n  return direction === "row";\n}`,
    why: "Restricting direction to the two valid literals catches typos at compile time instead of silently returning false.",
  },
  17: {
    better: `function boxWidth(label: string, padding: number): number {\n  const horizontalPadding = padding * 2;\n  return label.length + horizontalPadding;\n}`,
    why: "Naming the doubled padding makes the box model calculation easier to read, and the return type guarantees a numeric width.",
  },
  18: {
    better: `function circleRadius(side: number): number {\n  return side / 2;\n}`,
    why: "The typed return value makes the geometric contract clear, and a single expression keeps the radius rule obvious.",
  },
  19: {
    better: `async function load(): Promise<number> {\n  const response = await fetch("https://example.org/status");\n  if (!response.ok) {\n    throw new Error("Request failed: " + response.status);\n  }\n  return response.status;\n}`,
    why: "The return type states that load resolves to a number, and including the status code in the error makes failed requests much easier to debug.",
  },
  20: {
    better: `type ScreenState = { loading: boolean; error: boolean; count: number };\nfunction screenState(state: ScreenState): "loading" | "error" | "empty" | "list" {\n  if (state.loading) return "loading";\n  if (state.error) return "error";\n  return state.count === 0 ? "empty" : "list";\n}`,
    why: "The named state type and literal return union make every valid screen state visible, and early returns read top to bottom in priority order.",
  },
  21: {
    better: `function sumTo(n: number): number {\n  let sum = 0;\n  for (let i = 1; i <= n; i++) {\n    sum += i;\n  }\n  return sum;\n}`,
    why: "The typed return value and braced loop make the accumulator and inclusive upper bound easy to follow.",
  },
  22: {
    better: `function back(stack: string[]): string[] {\n  return stack.length > 1 ? stack.slice(0, -1) : [...stack];\n}`,
    why: "It always returns a fresh array, so callers can safely store the result in React state, while the root screen is never removed.",
  },
  23: {
    better: `function save(value: string[]): string {\n  return JSON.stringify(value);\n}`,
    why: "The return type shows save produces storage-ready text rather than the original array.",
  },
  24: {
    better: `function formatAmount(amount: number, currency = "EGP"): string {\n  return amount + " " + currency;\n}`,
    why: "The optional currency parameter defaults to EGP, so existing calls stay simple while other currencies can reuse the same formatter.",
  },
};

const inputTypes: Record<number, string> = {
  26: "string | number | boolean | null",
  29: "string | number | boolean | null",
  30: "{ name?: string | null }",
  46: "{ name?: string | null }",
  47: "{ name?: string | null }",
  49: "string | number",
  52: "{ name?: string | null }",
  53: "[number, number]",
  56: "{ read: number; write: number }",
  62: "{ name?: string | null }",
  100: "{ name?: string | null }",
};

const outputTypes: Record<number, string> = {
  29: "string | number | boolean",
  39: "number | null",
  46: "{ name?: string | null; active: boolean }",
  58: "[number, number]",
  62: "string | null",
  78: "[number[], number[]]",
  80: "[number, number]",
};

function tsType(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) {
    if (value.length === 0) return "unknown[]";
    const types = [...new Set(value.map(tsType))];
    if (types.length === 1 && /^[a-z]+$/.test(types[0])) return types[0] + "[]";
    return "Array<" + types.join(" | ") + ">";
  }
  if (typeof value === "object") {
    const fields = Object.entries(value as Record<string, unknown>).map(
      ([key, item]) => `${key}: ${tsType(item)}`,
    );
    return "{ " + fields.join("; ") + " }";
  }
  return typeof value;
}

export function formatExpression(raw: string): string {
  const saved: string[] = [];
  const keep = (text: string) => {
    const token = `__KEEP${saved.length}__`;
    saved.push(text);
    return token;
  };
  let out = raw.replace(/'[^']*'/g, (match) => keep(match));
  out = out.replace(
    /(\.replace\()(\/(?:[^/\\\n]|\\.)+\/[gimsuy]*)/g,
    (_match, prefix: string, regex: string) => prefix + keep(regex),
  );
  out = out.replace(/=>/g, () => keep(" => "));
  out = out.replace(/\?\./g, () => keep("?."));
  out = out.replace(/\.\.\./g, () => keep("..."));
  out = out.replace(
    /(===|!==|>=|<=|&&|\|\||\?\?|\*\*|[+\-*/%<>=?:])/g,
    " $1 ",
  );
  out = out.replace(/\s+/g, " ").trim();
  out = out
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\[\s+/g, "[")
    .replace(/\s+\]/g, "]")
    .replace(/\s+,/g, ",")
    .replace(/,\s*/g, ", ")
    .replace(/\{\s*/g, "{ ")
    .replace(/\s*\}/g, " }");
  return out.replace(/__KEEP(\d+)__/g, (_, index: string) => saved[Number(index)]);
}

const whyStyles = [
  (name: string, explain: string, fn: string) =>
    `${name}: ${explain} A named function with typed input and output makes that rule explicit and easy to reuse as ${fn}(x).`,
  (_name: string, explain: string, fn: string) =>
    `This typed function form is clearer than an inline arrow: ${explain} It gives ${fn} a documented contract and keeps the return value explicit.`,
  (_name: string, explain: string, fn: string) =>
    `Why this is better: ${explain} Declaring ${fn} as a function with parameter and return types reads like a small contract that can be imported into any screen.`,
  (_name: string, explain: string, fn: string) =>
    `${explain} The named, typed version shows the input and output types at a glance, keeps ${fn} as the single return expression, and avoids repeating the logic at call sites.`,
  (_name: string, explain: string, fn: string) =>
    `Compared with a one-line arrow assignment, this version names the helper, documents its input and return types, and returns explicitly. ${explain} (${fn})`,
];

export function generatedBetter(
  row: (typeof course)[number],
): BetterFeedback {
  const fn = practiceFunctionName(row.name);
  const first = row.cases[0];
  const body = row.expression.startsWith("x=>")
    ? row.expression.slice(3)
    : row.expression;
  const input =
    inputTypes[row.id] ?? tsType(JSON.parse(first.input) as unknown);
  const output =
    outputTypes[row.id] ?? tsType(JSON.parse(first.output) as unknown);
  const variant = row.id - 25;
  return {
    better: `function ${fn}(x: ${input}): ${output} {\n  return ${formatExpression(body)};\n}`,
    why: whyStyles[variant % whyStyles.length](row.name, row.explain, fn),
  };
}
