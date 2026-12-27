import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Destructuring pattern explorer                                      */
/* ------------------------------------------------------------------ */
const destructurePatterns = [
  {
    id: "object-rename-default",
    label: "Object rename + default",
    code: `const product = { id: 10, title: "Tea", category: "drinks" };
const { id, title, price = 0, category: categoryName } = product;`,
    note: "price is missing, so its default 0 applies. category is renamed to categoryName before extraction: when category disappears, categoryName becomes undefined and nothing throws because product itself still exists.",
  },
  {
    id: "nested-safe",
    label: "Nested safe default",
    code: `const response = { user: { name: "Alex" } };
const { user: { name, address: { city } = {} } } = response;`,
    note: "The default {} applies to the whole address branch. A missing address leaves city undefined instead of throwing TypeError while destructuring undefined.",
  },
  {
    id: "array-hole-rest",
    label: "Array holes and rest",
    code: `const [first, , third, ...rest] = ["a", "b", "c", "d", "e"];`,
    note: "Array patterns match by position. The empty slot skips index 1, third takes index 2, and ...rest collects the remaining items into a new array.",
  },
  {
    id: "array-swap",
    label: "Array swap",
    code: `let p = 1, q = 2;
[p, q] = [q, p];`,
    note: "The right side builds the new array [2, 1] before assignment, so p and q swap without a temporary variable.",
  },
  {
    id: "props-params",
    label: "Props-style params",
    code: `function Badge({ label, count = 0, tone = "neutral" }) {
  return \`\${label}: \${count} (\${tone})\`;
}
Badge({ label: "Inbox" });`,
    note: "Destructuring in the parameter list reads named props directly and applies defaults for every omitted option. Calling Badge({ label: \"Inbox\" }) returns \"Inbox: 0 (neutral)\".",
  },
];

type Binding = { name: string; value: string; kind: "value" | "default" | "missing" };

export function JsDestructuringDemo() {
  const [active, setActive] = useState(0);
  const [categoryPresent, setCategoryPresent] = useState(true);
  const [hasAddress, setHasAddress] = useState(false);
  const [inspected, setInspected] = useState<number[]>([0]);
  const pattern = destructurePatterns[active];

  function inspect(index: number) {
    setActive(index);
    setInspected((prev) => [...new Set([...prev, index])]);
  }

  let bindings: Binding[];
  switch (pattern.id) {
    case "object-rename-default":
      bindings = [
        { name: "id", value: "10", kind: "value" },
        { name: "title", value: '"Tea"', kind: "value" },
        { name: "price", value: "0 (default)", kind: "default" },
        {
          name: "categoryName",
          value: categoryPresent ? '"drinks"' : "undefined",
          kind: categoryPresent ? "value" : "missing",
        },
      ];
      break;
    case "nested-safe":
      bindings = [
        { name: "name", value: '"Alex"', kind: "value" },
        {
          name: "city",
          value: hasAddress ? '"Cairo"' : "undefined (safe)",
          kind: hasAddress ? "value" : "missing",
        },
      ];
      break;
    case "array-hole-rest":
      bindings = [
        { name: "first", value: '"a"', kind: "value" },
        { name: "third", value: '"c"', kind: "value" },
        { name: "rest", value: '["d", "e"]', kind: "value" },
      ];
      break;
    case "array-swap":
      bindings = [
        { name: "p", value: "2", kind: "value" },
        { name: "q", value: "1", kind: "value" },
      ];
      break;
    default:
      bindings = [
        { name: "label", value: '"Inbox"', kind: "value" },
        { name: "count", value: "0 (default)", kind: "default" },
        { name: "tone", value: '"neutral" (default)', kind: "default" },
      ];
  }

  return (
    <DemoShell
      kind="jsDestructuring"
      title="Destructuring pattern explorer"
      subtitle="Pick a pattern to see which local variables it binds. Toggle missing data to watch defaults and undefined behave safely."
    >
      <div className="authoredChips" role="group" aria-label="Destructuring patterns">
        {destructurePatterns.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={active === index ? "selected" : "sub"}
            aria-pressed={active === index}
            onClick={() => inspect(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="authoredFlowCard">
        <pre tabIndex={0}>{pattern.code}</pre>
        {pattern.id === "object-rename-default" && (
          <div className="authoredChips">
            <button
              type="button"
              className="sub"
              onClick={() => setCategoryPresent((value) => !value)}
            >
              {categoryPresent
                ? "Remove category from product"
                : "Add category back"}
            </button>
          </div>
        )}
        {pattern.id === "nested-safe" && (
          <div className="authoredChips">
            <button
              type="button"
              className="sub"
              onClick={() => setHasAddress((value) => !value)}
            >
              {hasAddress
                ? "Remove address from user"
                : "Add address { city: 'Cairo' }"}
            </button>
          </div>
        )}
        <small>Bound variables</small>
        <div className="authoredBindings" aria-live="polite">
          {bindings.map((binding) => (
            <div
              key={binding.name}
              className={"authoredBinding " + binding.kind}
            >
              <small>{binding.name}</small>
              <strong>{binding.value}</strong>
            </div>
          ))}
        </div>
        <p className="authoredNote">{pattern.note}</p>
      </div>

      <MissionList
        items={[
          { label: "Inspect at least 3 different patterns", done: inspected.length >= 3 },
          {
            label: "Remove category and see categoryName become undefined without a crash",
            done: inspected.includes(0) && !categoryPresent,
          },
          {
            label: "Keep nested city safe when address is missing",
            done: inspected.includes(1) && !hasAddress,
          },
          {
            label: "Inspect array holes/rest or the array swap",
            done: inspected.includes(2) || inspected.includes(3),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Rest parameters & spread merge lab                                  */
/* ------------------------------------------------------------------ */
const restPresets = [
  {
    id: "separate",
    label: "sum(4, 6)",
    call: "sum(4, 6)",
    numbers: "[4, 6]",
    total: "10",
    note: "Rest collects the two separate arguments into a real array.",
    bad: false,
  },
  {
    id: "spread",
    label: "sum(...[4, 6, 8])",
    call: "sum(...[4, 6, 8])",
    numbers: "[4, 6, 8]",
    total: "18",
    note: "Spread at the call site expands the array into three arguments; rest then collects them back into numbers.",
    bad: false,
  },
  {
    id: "empty",
    label: "sum()",
    call: "sum()",
    numbers: "[]",
    total: "0",
    note: "With no arguments numbers is an empty array, and reduce returns the initial value 0.",
    bad: false,
  },
  {
    id: "no-spread",
    label: "sum([4, 6])  // forgot spread",
    call: "sum([4, 6])",
    numbers: "[[4, 6]]",
    total: '"0[4,6]"',
    note: "Without the dots one array argument arrives. numbers contains an array and 0 + [4, 6] concatenates into a string — pass arrays with sum(...values).",
    bad: true,
  },
];

type OverrideKey = "theme" | "lang" | "notifications";

const overrideChoices: { key: OverrideKey; label: string }[] = [
  { key: "theme", label: 'theme = "light"' },
  { key: "lang", label: 'lang = "ar"' },
  { key: "notifications", label: "notifications = false" },
];

export function JsSpreadDemo() {
  const [restIndex, setRestIndex] = useState(0);
  const [seenRest, setSeenRest] = useState<number[]>([0]);
  const [overrides, setOverrides] = useState<Record<OverrideKey, boolean>>({
    theme: false,
    lang: false,
    notifications: false,
  });
  const preset = restPresets[restIndex];

  const merged: Record<OverrideKey, string | boolean> = {
    theme: overrides.theme ? "light" : "dark",
    lang: overrides.lang ? "ar" : "en",
    notifications: overrides.notifications ? false : true,
  };
  const activeOverrides = overrideChoices
    .map((choice) => choice.key)
    .filter((key) => overrides[key]);
  const overridesCode = activeOverrides.length
    ? `{ ${activeOverrides
        .map((key) => `${key}: ${JSON.stringify(merged[key])}`)
        .join(", ")} }`
    : "{}";

  return (
    <DemoShell
      kind="jsSpread"
      title="Rest & spread lab"
      subtitle="Call a rest-parameter function with separate values and spread arrays, then merge defaults with overrides to see which key wins."
    >
      <div className="authoredFlowCard">
        <strong>Rest parameter: function sum(...numbers)</strong>
        <div className="authoredChips" role="group" aria-label="Rest call presets">
          {restPresets.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={restIndex === index ? "selected" : "sub"}
              aria-pressed={restIndex === index}
              onClick={() => {
                setRestIndex(index);
                setSeenRest((prev) => [...new Set([...prev, index])]);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{`function sum(...numbers) {\n  return numbers.reduce((total, n) => total + n, 0);\n}\n${preset.call}`}</pre>
        <div
          className={
            "authoredTypeResult authoredRestResult" + (preset.bad ? " bad" : "")
          }
          aria-live="polite"
        >
          <div className="authoredTypeRow">
            <code>numbers</code>
            <span>=</span>
            <strong>{preset.numbers}</strong>
          </div>
          <div className="authoredTypeRow">
            <code>total</code>
            <span>=</span>
            <strong>{preset.total}</strong>
          </div>
          <p>{preset.note}</p>
        </div>
      </div>

      <div className="authoredFlowCard">
        <strong>Spread merge: defaults first, overrides last</strong>
        <div className="authoredChips" role="group" aria-label="Config overrides">
          {overrideChoices.map((choice) => (
            <button
              key={choice.key}
              type="button"
              className={overrides[choice.key] ? "selected" : "sub"}
              aria-pressed={overrides[choice.key]}
              onClick={() =>
                setOverrides((prev) => ({
                  ...prev,
                  [choice.key]: !prev[choice.key],
                }))
              }
            >
              {choice.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{`const defaults = { theme: "dark", lang: "en", notifications: true };\nconst overrides = ${overridesCode};\nconst settings = { ...defaults, ...overrides };`}</pre>
        <div className="authoredBindings authoredMergeResult" aria-live="polite">
          {overrideChoices.map((choice) => (
            <div
              key={choice.key}
              className={
                "authoredBinding " + (overrides[choice.key] ? "override" : "")
              }
            >
              <small>
                {choice.key} ·{" "}
                {overrides[choice.key] ? "overrides wins" : "from defaults"}
              </small>
              <strong>{JSON.stringify(merged[choice.key])}</strong>
            </div>
          ))}
        </div>
        <small>
          The object on the right comes later in the spread order, so its keys
          replace the defaults. Defaults are never mutated.
        </small>
      </div>

      <MissionList
        items={[
          {
            label: "Try sum(4, 6), sum(...[4, 6, 8]) and sum()",
            done: [0, 1, 2].every((index) => seenRest.includes(index)),
          },
          {
            label: "Trigger the forgotten-spread bug and inspect numbers",
            done: seenRest.includes(3),
          },
          {
            label: "Override theme so the later key wins",
            done: overrides.theme,
          },
          {
            label: "Override every default key",
            done:
              overrides.theme && overrides.lang && overrides.notifications,
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* ES modules explorer & import checker                                */
/* ------------------------------------------------------------------ */
type ModuleFile = {
  name: string;
  role: string;
  summary: string;
  source: string;
  exports: { kind: "default" | "named"; label: string }[];
};

const moduleFiles: ModuleFile[] = [
  {
    name: "app.mjs",
    role: "entry",
    summary: "Imports and runs the other two modules.",
    source: `import Card, { RecipeMeta } from "./card.mjs";
import { formatPrice, withTax } from "./format.mjs";

console.log(Card("Tea"), RecipeMeta(5));
console.log(formatPrice(withTax(100)));`,
    exports: [],
  },
  {
    name: "format.mjs",
    role: "named exports",
    summary: "Utility module with three named exports and no side effects.",
    source: `export const TAX_RATE = 0.14;
export function formatPrice(amount) {
  return \`\${amount.toFixed(2)} EGP\`;
}
export function withTax(amount) {
  return amount * (1 + TAX_RATE);
}`,
    exports: [
      { kind: "named", label: "TAX_RATE" },
      { kind: "named", label: "formatPrice" },
      { kind: "named", label: "withTax" },
    ],
  },
  {
    name: "card.mjs",
    role: "default + named",
    summary: "One default component function plus one named helper.",
    source: `export function RecipeMeta(minutes) {
  return \`\${minutes} min\`;
}
export default function Card(title) {
  return \`Card: \${title}\`;
}`,
    exports: [
      { kind: "named", label: "RecipeMeta" },
      { kind: "default", label: "Card" },
    ],
  },
];

const importChecks: {
  id: string;
  file: "card.mjs" | "format.mjs";
  line: string;
  valid: boolean;
  result: string;
}[] = [
  {
    id: "default-ok",
    file: "card.mjs",
    line: 'import Card from "./card.mjs";',
    valid: true,
    result: "Valid — binds the default export to the local name Card.",
  },
  {
    id: "named-on-default",
    file: "card.mjs",
    line: 'import { Card } from "./card.mjs";',
    valid: false,
    result:
      "SyntaxError: The requested module './card.mjs' does not provide an export named 'Card'.",
  },
  {
    id: "default-plus-named",
    file: "card.mjs",
    line: 'import Card, { RecipeMeta } from "./card.mjs";',
    valid: true,
    result: "Valid — binds the default export and the named RecipeMeta export.",
  },
  {
    id: "namespace",
    file: "card.mjs",
    line: 'import * as card from "./card.mjs";',
    valid: true,
    result:
      "Valid — namespace object exposing card.default and card.RecipeMeta.",
  },
  {
    id: "named-ok",
    file: "format.mjs",
    line: 'import { formatPrice } from "./format.mjs";',
    valid: true,
    result: "Valid — the named import matches an exported function.",
  },
  {
    id: "default-on-named",
    file: "format.mjs",
    line: 'import formatPrice from "./format.mjs";',
    valid: false,
    result:
      "SyntaxError: The requested module './format.mjs' does not provide an export named 'default'.",
  },
  {
    id: "alias-ok",
    file: "format.mjs",
    line: 'import { formatPrice as price } from "./format.mjs";',
    valid: true,
    result: "Valid — aliases formatPrice to the local name price.",
  },
  {
    id: "wrong-name",
    file: "format.mjs",
    line: 'import { TaxRate } from "./format.mjs";',
    valid: false,
    result:
      "SyntaxError: The requested module './format.mjs' does not provide an export named 'TaxRate'.",
  },
];

export function JsModulesDemo() {
  const [activeFile, setActiveFile] = useState("app.mjs");
  const [inspected, setInspected] = useState<string[]>(["app.mjs"]);
  const [checkerTarget, setCheckerTarget] = useState<"card.mjs" | "format.mjs">(
    "card.mjs",
  );
  const [checkId, setCheckId] = useState<string | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const file = moduleFiles.find((item) => item.name === activeFile)!;
  const check = importChecks.find((item) => item.id === checkId) ?? null;
  const options = importChecks.filter((item) => item.file === checkerTarget);

  return (
    <DemoShell
      kind="jsModules"
      title="ES modules explorer & import checker"
      subtitle="Inspect which files export what, then test import lines against the real rules to see SyntaxError or Valid."
    >
      <div className="authoredChips" role="group" aria-label="Module files">
        {moduleFiles.map((item) => (
          <button
            key={item.name}
            type="button"
            className={activeFile === item.name ? "selected" : "sub"}
            aria-pressed={activeFile === item.name}
            aria-label={"Inspect " + item.name}
            onClick={() => {
              setActiveFile(item.name);
              setInspected((prev) => [...new Set([...prev, item.name])]);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="authoredFlowCard authoredModuleDetail">
        <div className="flex wrap">
          <strong className="grow">
            {file.name} <span className="tag">{file.role}</span>
          </strong>
        </div>
        <p className="authoredNote">{file.summary}</p>
        {file.exports.length > 0 ? (
          <div className="authoredChips" aria-label={"Exports of " + file.name}>
            {file.exports.map((item) => (
              <span key={item.label} className="tag">
                {item.kind}: {item.label}
              </span>
            ))}
          </div>
        ) : (
          <small>This entry file exports nothing; it only imports and runs code.</small>
        )}
        <pre tabIndex={0}>{file.source}</pre>
      </div>

      <div className="authoredFlowCard">
        <div className="flex wrap">
          <strong className="grow">Import checker</strong>
          <div className="authoredChips" role="group" aria-label="Checker target module">
            {(["card.mjs", "format.mjs"] as const).map((target) => (
              <button
                key={target}
                type="button"
                className={checkerTarget === target ? "selected" : "sub"}
                aria-pressed={checkerTarget === target}
                aria-label={"Check imports for " + target}
                onClick={() => {
                  setCheckerTarget(target);
                  setCheckId(null);
                }}
              >
                {target}
              </button>
            ))}
          </div>
        </div>
        <div className="authoredChips" role="group" aria-label="Import lines">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              className={checkId === option.id ? "selected" : "sub"}
              aria-pressed={checkId === option.id}
              onClick={() => {
                setCheckId(option.id);
                setTried((prev) => [...new Set([...prev, option.id])]);
              }}
            >
              {option.line}
            </button>
          ))}
        </div>
        {check ? (
          <div
            className={
              "authoredImportCheck " + (check.valid ? "good" : "bad")
            }
            aria-live="polite"
          >
            <span className="tag">{check.valid ? "Valid" : "SyntaxError"}</span>
            <code>{check.line}</code>
            <p>{check.result}</p>
          </div>
        ) : (
          <small>
            Choose an import line for {checkerTarget}. Match the braces to the
            export style shown in the file detail above.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Inspect all three module files",
            done: moduleFiles.every((item) => inspected.includes(item.name)),
          },
          {
            label: "Check the valid default import from card.mjs",
            done: tried.includes("default-ok"),
          },
          {
            label: "Trigger a default/named mismatch SyntaxError",
            done:
              tried.includes("named-on-default") ||
              tried.includes("default-on-named"),
          },
          {
            label: "Try the namespace or aliased import",
            done: tried.includes("namespace") || tried.includes("alias-ok"),
          },
        ]}
      />
    </DemoShell>
  );
}
