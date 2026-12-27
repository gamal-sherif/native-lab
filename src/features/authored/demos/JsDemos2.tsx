import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Scope & hoisting lab                                                */
/* ------------------------------------------------------------------ */
const scopeSnippets = [
  {
    label: "var hoisting",
    code: `console.log(count);\nvar count = 5;`,
    output: "undefined",
    rule: "var is hoisted and initialized to undefined; the assignment runs later.",
  },
  {
    label: "let TDZ",
    code: `console.log(count);\nlet count = 5;`,
    output: "ReferenceError: Cannot access 'count' before initialization",
    rule: "let is hoisted but uninitialized until its declaration line (temporal dead zone).",
  },
  {
    label: "function hoisting",
    code: `console.log(greet());\nfunction greet() {\n  return "hi";\n}`,
    output: '"hi"',
    rule: "Function declarations are fully hoisted and callable before their line.",
  },
  {
    label: "block scope",
    code: `if (true) {\n  let a = 1;\n  var b = 2;\n}\nconsole.log(b);\nconsole.log(a);`,
    output: '2\nReferenceError: a is not defined',
    rule: "var ignores blocks (function-scoped); let stays inside { } (block-scoped).",
  },
  {
    label: "loop bindings",
    code: `const fns = [];\nfor (var i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map(f => f()));`,
    output: "[3, 3, 3] — switch var to let for [0, 1, 2]",
    rule: "var shares one binding across iterations; let creates a fresh binding per iteration.",
  },
];

export function JsScopeDemo() {
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [ranAll, setRanAll] = useState(false);
  const snippet = scopeSnippets[active];
  const shown = revealed.includes(active);

  function reveal() {
    setRevealed((prev) => {
      const next = [...new Set([...prev, active])];
      if (next.length === scopeSnippets.length) setRanAll(true);
      return next;
    });
  }

  return (
    <DemoShell
      kind="jsScope"
      title="Scope & hoisting predictor"
      subtitle="Read each snippet, predict the output, then run it to check hoisting and scope rules."
    >
      <div className="authoredChips" role="group" aria-label="Scope snippets">
        {scopeSnippets.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={active === index ? "selected" : "sub"}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="authoredFlowCard">
        <pre tabIndex={0}>{snippet.code}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={reveal}>
            Run snippet
          </button>
          <button
            type="button"
            className="sub"
            onClick={() => setActive((active + 1) % scopeSnippets.length)}
          >
            Next snippet
          </button>
        </div>
        {shown ? (
          <div className="authoredTypeResult" aria-live="polite">
            <small>Output</small>
            <pre><code>{snippet.output}</code></pre>
            <p><strong>Why:</strong> {snippet.rule}</p>
          </div>
        ) : (
          <small>Predict the output before running. Does it return a value or throw?</small>
        )}
      </div>
      <MissionList
        items={[
          { label: "Inspect at least 3 different snippets", done: revealed.length >= 3 },
          { label: "Run every snippet to reveal its rule", done: ranAll },
          { label: "Compare var hoisting with let TDZ", done: revealed.includes(0) && revealed.includes(1) },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Arrow functions & callbacks lab                                     */
/* ------------------------------------------------------------------ */
const functionSamples = [
  { label: "concise arrow", code: "const double = (x) => x * 2;\ndouble(3)", result: "6", note: "A concise body returns the expression implicitly." },
  { label: "object literal", code: "const user = (name) => ({ name, active: true });\nuser('Alex')", result: "{ name: 'Alex', active: true }", note: "Parentheses stop the braces from being parsed as a block body." },
  { label: "block body", code: "const total = (a, b) => {\n  const sum = a + b;\n  return sum;\n};\ntotal(2, 3)", result: "5", note: "A block body needs an explicit return; without it the result is undefined." },
  { label: "handler bug", code: "function save() { return 'saved'; }\n// onPress={save()} vs onPress={save}", result: "save() calls immediately; save passes the function", note: "In React Native pass the reference or wrap in an arrow: onPress={() => save(id)}." },
];

const pipeline = [
  { op: "start", values: [12, 5, 30, 8], note: "Original prices array." },
  { op: "filter >= 10", values: [12, 30], note: "filter returns a new array containing only prices >= 10." },
  { op: "map * 2", values: [24, 60], note: "map returns a new array of the same length with each item transformed." },
  { op: "reduce sum", values: [84], note: "reduce folds the array into one total starting from 0." },
];

export function JsFunctionsDemo() {
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<number[]>([]);
  const [stage, setStage] = useState(0);
  const sample = functionSamples[active];
  const step = pipeline[stage];

  function open(index: number = active) {
    setOpened((prev) => [...new Set([...prev, index])]);
  }

  return (
    <DemoShell
      kind="jsFunctions"
      title="Arrow function & callback lab"
      subtitle="Inspect arrow syntax and return forms, then step a callback pipeline through filter, map and reduce."
    >
      <div className="authoredChips" role="group" aria-label="Function samples">
        {functionSamples.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={active === index ? "selected" : "sub"}
            aria-pressed={active === index}
            onClick={() => {
              setActive(index);
              open(index);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="authoredFlowCard">
        <pre tabIndex={0}>{sample.code}</pre>
        <div className="authoredTypeResult" aria-live="polite">
          <div className="authoredTypeRow">
            <span>result</span>
            <strong>{sample.result}</strong>
          </div>
          <p>{sample.note}</p>
        </div>
      </div>

      <div className="authoredFlowCard">
        <div className="flex wrap">
          <strong className="grow">Callback pipeline</strong>
          <span className="tag">step {stage + 1} / {pipeline.length}</span>
        </div>
        <pre tabIndex={0}>{`[12, 5, 30, 8] → ${pipeline
          .slice(1, stage + 1)
          .map((item) => item.op)
          .join(" → ") || "no callbacks yet"}`}</pre>
        <div className="authoredTypeRow" aria-live="polite">
          <code>{step.op}</code>
          <span>=</span>
          <strong>[{step.values.join(", ")}]</strong>
        </div>
        <p>{step.note}</p>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            disabled={stage >= pipeline.length - 1}
            onClick={() => setStage((value) => Math.min(pipeline.length - 1, value + 1))}
          >
            Apply next callback
          </button>
          <button type="button" className="sub" onClick={() => setStage(0)}>
            Reset pipeline
          </button>
        </div>
      </div>

      <MissionList
        items={[
          { label: "Inspect at least 3 function forms", done: opened.length >= 3 },
          { label: "Inspect the handler bug sample", done: opened.includes(3) },
          { label: "Run the full filter → map → reduce pipeline", done: stage === pipeline.length - 1 },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Values, references & immutability lab                               */
/* ------------------------------------------------------------------ */
export function JsReferencesDemo() {
  const [changed, setChanged] = useState<{ primitive: boolean; object: boolean }>({
    primitive: false,
    object: false,
  });
  const [copyMode, setCopyMode] = useState<"alias" | "shallow" | "nested" | "deep">("alias");
  const [mutated, setMutated] = useState(false);
  const [shallowSeen, setShallowSeen] = useState(false);

  const primitiveA = 5;
  const primitiveB = changed.primitive ? 6 : 5;
  const objectA = { n: changed.object ? 2 : 1 };

  const originalCity = copyMode === "alias" && mutated ? "Giza" : "Cairo";
  const copyCity =
    mutated && copyMode !== "alias" ? "Giza" : "Cairo";

  return (
    <DemoShell
      kind="jsReferences"
      title="Value vs reference memory lab"
      subtitle="Assign, mutate and copy values to see when two variables share the same object."
    >
      <div className="authoredTwoCol">
        <div className="authoredFlowCard">
          <strong>Primitive assignment</strong>
          <pre tabIndex={0}>{`let a = 5;\nlet b = a;\nb = ${primitiveB};\n\nconsole.log(a, b); // ${primitiveA}, ${primitiveB}`}</pre>
          <div className="authoredChips">
            <button
              type="button"
              className="sub"
              onClick={() => setChanged((prev) => ({ ...prev, primitive: true }))}
            >
              Change b = 6
            </button>
            <button
              type="button"
              className="sub"
              onClick={() => setChanged((prev) => ({ ...prev, primitive: false }))}
            >
              Reset
            </button>
          </div>
          <small>a stays {primitiveA} because primitives are copied by value.</small>
        </div>

        <div className="authoredFlowCard">
          <strong>Object assignment</strong>
          <pre tabIndex={0}>{`const a = { n: 1 };\nconst b = a;\nb.n = ${objectA.n};\n\nconsole.log(a.n); // ${objectA.n}\nconsole.log(a === b); // true`}</pre>
          <div className="authoredChips">
            <button
              type="button"
              className="sub"
              onClick={() => setChanged((prev) => ({ ...prev, object: true }))}
            >
              Mutate b.n = 2
            </button>
            <button
              type="button"
              className="sub"
              onClick={() => setChanged((prev) => ({ ...prev, object: false }))}
            >
              Reset
            </button>
          </div>
          <small>a.n becomes {objectA.n} too because b holds a reference to the same object.</small>
        </div>
      </div>

      <div className="authoredFlowCard">
        <div className="flex wrap">
          <strong className="grow">Copy modes for {"{ name: 'Alex', address: { city: 'Cairo' } }"}</strong>
          <div className="authoredChips" role="group" aria-label="Copy mode">
            {(
              [
                ["alias", "b = a"],
                ["shallow", "{ ...a }"],
                ["nested", "copy address too"],
                ["deep", "structuredClone"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                className={copyMode === mode ? "selected" : "sub"}
                aria-pressed={copyMode === mode}
                onClick={() => {
                  setCopyMode(mode);
                  setMutated(false);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="authoredGuardCompare">
          <div className={mutated && originalCity === "Giza" && copyMode === "alias" ? "bad" : ""}>
            <small>original address.city</small>
            <pre>{originalCity}</pre>
          </div>
          <div className={mutated && copyMode !== "alias" ? "good" : ""}>
            <small>copy address.city</small>
            <pre>{copyCity}</pre>
          </div>
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={() => {
              if (copyMode === "shallow") setShallowSeen(true);
              setMutated(true);
            }}
          >
            Change copy address.city to Giza
          </button>
          <button type="button" className="sub" onClick={() => setMutated(false)}>
            Reset city
          </button>
        </div>
        <small>
          {copyMode === "alias"
            ? "b = a shares the whole object: mutating copy also changes the original."
            : copyMode === "shallow"
              ? "Shallow spread copies only the top level; address is still shared and the original city changes."
              : copyMode === "nested"
                ? "Copying the nested address along the path keeps the original city safe."
                : "structuredClone creates a deep independent copy for plain data."}
        </small>
      </div>

      <MissionList
        items={[
          { label: "Change primitive b and confirm a stays 5", done: changed.primitive },
          { label: "Mutate object b.n and confirm a.n changes too", done: changed.object },
          { label: "Mutate through a shallow copy and see the alias warning", done: shallowSeen },
          { label: "Use nested copy or structuredClone and keep the original safe", done: mutated && (copyMode === "nested" || copyMode === "deep") },
        ]}
      />
    </DemoShell>
  );
}
