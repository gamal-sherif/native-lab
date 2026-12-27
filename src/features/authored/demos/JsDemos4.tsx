import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* JSON & runtime data lab                                             */
/* ------------------------------------------------------------------ */
const jsonSample = {
  id: 7,
  name: "Tea",
  price: 25,
  note: undefined,
  tags: ["drink", undefined],
  discount: NaN,
  createdAt: new Date("2026-01-15T10:00:00.000Z"),
  onSave: () => "saved",
};

const jsonPresets = [
  {
    id: "valid",
    label: "Valid product",
    text: '{"id": 7, "name": "Tea", "price": 25, "tags": ["drink"]}',
  },
  {
    id: "single-quotes",
    label: "Single quotes",
    text: "{'id': 7, 'name': 'Tea'}",
  },
  {
    id: "trailing-comma",
    label: "Trailing comma",
    text: '{"id": 7, "name": "Tea",}',
  },
  {
    id: "missing-name",
    label: "Missing name",
    text: '{"id": 7, "price": 25, "tags": ["drink"]}',
  },
  {
    id: "wrong-types",
    label: "Wrong types",
    text: '{"id": "7", "name": "Tea", "price": "free", "tags": ["drink"]}',
  },
];

type ProductShape = { id: number; name: string; price: number; tags: string[] };
type JsonCheckResult =
  | { kind: "valid"; value: ProductShape }
  | { kind: "syntax"; message: string }
  | { kind: "shape"; message: string };

function validateProduct(
  value: unknown,
): { ok: true; value: ProductShape } | { ok: false; message: string } {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { ok: false, message: "root must be a JSON object" };
  }
  const record = value as Record<string, unknown>;
  if (typeof record.id !== "number") {
    return { ok: false, message: "id must be a number" };
  }
  if (typeof record.name !== "string") {
    return { ok: false, message: "name must be a string" };
  }
  if (typeof record.price !== "number" || Number.isNaN(record.price)) {
    return { ok: false, message: "price must be a number" };
  }
  if (
    !Array.isArray(record.tags) ||
    !record.tags.every((tag) => typeof tag === "string")
  ) {
    return { ok: false, message: "tags must be an array of strings" };
  }
  return {
    ok: true,
    value: {
      id: record.id,
      name: record.name,
      price: record.price,
      tags: record.tags as string[],
    },
  };
}

export function JsJsonDemo() {
  const [pretty, setPretty] = useState(false);
  const [roundTripped, setRoundTripped] = useState(false);
  const [rawText, setRawText] = useState(jsonPresets[0].text);
  const [presetId, setPresetId] = useState<string | null>(jsonPresets[0].id);
  const [result, setResult] = useState<JsonCheckResult | null>(null);
  const [triedValid, setTriedValid] = useState(false);
  const [sawSyntax, setSawSyntax] = useState(false);
  const [sawShape, setSawShape] = useState(false);

  const json = JSON.stringify(jsonSample, null, pretty ? 2 : 0) ?? "undefined";
  const restored = roundTripped
    ? (JSON.parse(json) as Record<string, unknown>)
    : null;

  function parseText() {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch (error) {
      setResult({
        kind: "syntax",
        message: error instanceof Error ? error.message : "Invalid JSON",
      });
      setSawSyntax(true);
      return;
    }
    const checked = validateProduct(parsed);
    if (!checked.ok) {
      setResult({ kind: "shape", message: checked.message });
      setSawShape(true);
      return;
    }
    setResult({ kind: "valid", value: checked.value });
    setTriedValid(true);
  }

  return (
    <DemoShell
      kind="jsJson"
      title="JSON & runtime data lab"
      subtitle="Serialize a live object with real JSON.stringify, round-trip it to see what changes, then parse and validate sample text with real JSON.parse."
    >
      <div className="authoredFlowCard">
        <strong>Serialize a live runtime object</strong>
        <div className="authoredChips">
          <button
            type="button"
            className={pretty ? "selected" : "sub"}
            aria-pressed={pretty}
            onClick={() => setPretty((value) => !value)}
          >
            {pretty ? "Pretty print: on" : "Pretty print: off"}
          </button>
          <button
            type="button"
            className="sub"
            aria-pressed={roundTripped}
            onClick={() => setRoundTripped(true)}
          >
            Round-trip with JSON.parse
          </button>
        </div>
        <small>
          Live JSON.stringify output for an object containing undefined, a
          function, NaN, an array hole and a Date:
        </small>
        <pre className="authoredJsonOutput" tabIndex={0}>
          <code>{json}</code>
        </pre>
        {roundTripped && restored && (
          <div
            className="authoredBindings authoredRoundTrip"
            aria-live="polite"
          >
            <div className="authoredBinding missing">
              <small>typeof restored.createdAt</small>
              <strong>{typeof restored.createdAt}</strong>
            </div>
            <div className="authoredBinding missing">
              <small>restored.createdAt instanceof Date</small>
              <strong>{String(restored.createdAt instanceof Date)}</strong>
            </div>
            <div className="authoredBinding missing">
              <small>{'"note" in restored'}</small>
              <strong>{String("note" in restored)}</strong>
            </div>
            <div className="authoredBinding default">
              <small>restored.tags[1]</small>
              <strong>{JSON.stringify((restored.tags as unknown[])[1])}</strong>
            </div>
            <div className="authoredBinding default">
              <small>restored.discount</small>
              <strong>{JSON.stringify(restored.discount)}</strong>
            </div>
            <div className="authoredBinding missing">
              <small>{'"onSave" in restored'}</small>
              <strong>{String("onSave" in restored)}</strong>
            </div>
          </div>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Parse & validate untrusted JSON text</strong>
        <div className="authoredChips" role="group" aria-label="JSON samples">
          {jsonPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={presetId === preset.id ? "selected" : "sub"}
              aria-pressed={presetId === preset.id}
              onClick={() => {
                setPresetId(preset.id);
                setRawText(preset.text);
                setResult(null);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <textarea
          className="authoredJsonInput"
          aria-label="JSON text to parse"
          value={rawText}
          rows={3}
          spellCheck={false}
          onChange={(event) => {
            setRawText(event.target.value);
            setPresetId(null);
            setResult(null);
          }}
        />
        <div className="authoredChips">
          <button type="button" className="primary" onClick={parseText}>
            Parse &amp; validate
          </button>
        </div>
        {result ? (
          <div
            className={
              "authoredJsonResult " + (result.kind === "valid" ? "good" : "bad")
            }
            aria-live="polite"
          >
            <span className="tag">
              {result.kind === "valid"
                ? "Valid"
                : result.kind === "syntax"
                  ? "SyntaxError"
                  : "Invalid shape"}
            </span>
            {result.kind === "valid" ? (
              <pre tabIndex={0}>
                <code>{JSON.stringify(result.value, null, 2)}</code>
              </pre>
            ) : (
              <p>{result.message}</p>
            )}
          </div>
        ) : (
          <small>
            Pick a sample or edit the text, then run Parse &amp; validate. JSON
            needs double quotes and no trailing commas; shape validation is a
            separate step after parsing.
          </small>
        )}
      </div>

      <MissionList
        items={[
          { label: "Turn pretty print on and inspect the formatted JSON", done: pretty },
          { label: "Round-trip the sample and inspect dropped or changed values", done: roundTripped },
          { label: "Parse and validate the valid product", done: triedValid },
          { label: "Trigger a SyntaxError with invalid JSON text", done: sawSyntax },
          { label: "Trigger a shape validation failure", done: sawShape },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Event loop & promises lab                                           */
/* ------------------------------------------------------------------ */
type LoopPhase = "Sync" | "Microtask" | "Timer";
type LoopStep = { phase: LoopPhase; output: string; why: string };
type LoopSnippet = {
  id: string;
  label: string;
  code: string;
  steps: LoopStep[];
  takeaway: string;
};

const loopSnippets: LoopSnippet[] = [
  {
    id: "order",
    label: "Sync vs microtask vs timer",
    code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
    steps: [
      { phase: "Sync", output: "A", why: "Runs immediately on the call stack." },
      {
        phase: "Sync",
        output: "D",
        why: "Still synchronous; queued work waits until the stack is empty.",
      },
      {
        phase: "Microtask",
        output: "C",
        why: "Promise reactions are drained before the next timer callback.",
      },
      {
        phase: "Timer",
        output: "B",
        why: "A macrotask runs only after the microtask queue is empty.",
      },
    ],
    takeaway: "Sync first, then all microtasks, then one macrotask at a time.",
  },
  {
    id: "executor",
    label: "Executor runs immediately",
    code: `console.log("1");
const p = new Promise((resolve) => {
  console.log("2");
  resolve("value");
});
p.then((v) => console.log("4 " + v));
console.log("3");`,
    steps: [
      { phase: "Sync", output: "1", why: "First synchronous log." },
      {
        phase: "Sync",
        output: "2",
        why: "The executor runs synchronously while the Promise is constructed.",
      },
      { phase: "Sync", output: "3", why: "Still part of the same synchronous script." },
      {
        phase: "Microtask",
        output: "4 value",
        why: "The then reaction is queued as a microtask even though resolve already ran.",
      },
    ],
    takeaway:
      "The executor is synchronous code; then callbacks always wait for the current script and run as microtasks.",
  },
  {
    id: "chain-return",
    label: "Return value in chains",
    code: `Promise.resolve(2)
  .then((n) => { return n * 3; })
  .then((n) => { console.log("returned", n); })
  .then((n) => { console.log("missing return", n); });`,
    steps: [
      {
        phase: "Microtask",
        output: "returned 6",
        why: "The previous handler returned 2 * 3, so the next handler receives 6.",
      },
      {
        phase: "Microtask",
        output: "missing return undefined",
        why: "The handler had no return statement, so the next step receives undefined.",
      },
    ],
    takeaway:
      "Whatever a then handler returns becomes the next step's input; a block body without return produces undefined.",
  },
  {
    id: "rejection",
    label: "Rejection with catch and finally",
    code: `Promise.reject(new Error("network down"))
  .then(() => console.log("then skipped"))
  .catch((err) => {
    console.log("caught", err.message);
    return "recovered";
  })
  .then((value) => console.log("after catch", value))
  .finally(() => console.log("finally"));`,
    steps: [
      {
        phase: "Microtask",
        output: "caught network down",
        why: "The fulfillment handler is skipped; catch receives the rejection reason.",
      },
      {
        phase: "Microtask",
        output: "after catch recovered",
        why: "Returning a value from catch recovers the chain into a fulfilled promise.",
      },
      {
        phase: "Microtask",
        output: "finally",
        why: "finally runs for cleanup and passes the recovered value through.",
      },
    ],
    takeaway:
      "Rejections skip then handlers until catch; returning from catch recovers the chain and finally always runs.",
  },
];

export function JsEventLoopDemo() {
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const snippet = loopSnippets[active];
  const shown = revealed.includes(active);

  function run() {
    setRevealed((prev) => [...new Set([...prev, active])]);
  }

  return (
    <DemoShell
      kind="jsEventLoop"
      title="Event loop & promise order lab"
      subtitle="Pick a snippet, predict the output order, then reveal the stepped log showing what runs on the stack, as a microtask or as a timer."
    >
      <div className="authoredChips" role="group" aria-label="Event loop snippets">
        {loopSnippets.map((item, index) => (
          <button
            key={item.id}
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
          <button type="button" className="primary" onClick={run}>
            Run order
          </button>
        </div>
        {shown ? (
          <div className="authoredEventLoopResult" aria-live="polite">
            <ol className="authoredEventLoopLog">
              {snippet.steps.map((step, index) => (
                <li key={step.output}>
                  <span className={"tag phase-" + step.phase.toLowerCase()}>
                    {index + 1} · {step.phase}
                  </span>
                  <code>{step.output}</code>
                  <small>{step.why}</small>
                </li>
              ))}
            </ol>
            <p className="authoredNote">{snippet.takeaway}</p>
          </div>
        ) : (
          <small>
            Write your predicted order first, then press Run order to compare
            with the event loop phases.
          </small>
        )}
      </div>

      <MissionList
        items={[
          { label: "Run the sync vs microtask vs timer snippet", done: revealed.includes(0) },
          { label: "See a promise executor run before its then callback", done: revealed.includes(1) },
          { label: "Compare a returned value with a missing return", done: revealed.includes(2) },
          { label: "Run a rejected chain through catch and finally", done: revealed.includes(3) },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Promise.all & friends lab                                           */
/* ------------------------------------------------------------------ */
type PromiseScenario = {
  id: string;
  label: string;
  state: "fulfilled" | "rejected";
  statusLabel: string;
  timing: string;
  output: string;
  timeline: { at: string; text: string }[];
  note: string;
};

const promiseScenarios: PromiseScenario[] = [
  {
    id: "all-ok",
    label: "Concurrent: all succeed",
    state: "fulfilled",
    statusLabel: "Promise.all resolved",
    timing: "≈300 ms (slowest task)",
    output: `["A", "B", "C"]\n// input order, not completion order B → C → A`,
    timeline: [
      { at: "0 ms", text: "A (300 ms), B (120 ms) and C (220 ms) start together." },
      { at: "120 ms", text: "B fulfills — first result ready, but Promise.all keeps waiting." },
      { at: "220 ms", text: "C fulfills." },
      { at: "300 ms", text: 'A fulfills — Promise.all resolves with ["A", "B", "C"].' },
    ],
    note: "Promise.all waits for the slowest task and lists results in input order. Total elapsed time is about 300 ms, not 640 ms.",
  },
  {
    id: "sequential",
    label: "Sequential: one by one",
    state: "fulfilled",
    statusLabel: "Sequential chain finished",
    timing: "≈640 ms (sum of delays)",
    output: `["A", "B", "C"]\n// same order, but total = 300 + 120 + 220 ms`,
    timeline: [
      { at: "0 ms", text: "A starts; nothing else starts until A finishes." },
      { at: "300 ms", text: "A fulfills → B starts." },
      { at: "420 ms", text: "B fulfills → C starts." },
      { at: "640 ms", text: "C fulfills → all three are done." },
    ],
    note: "Waiting for each task before starting the next gives the same array but takes 640 ms instead of about 300 ms.",
  },
  {
    id: "all-reject",
    label: "Promise.all: one rejects",
    state: "rejected",
    statusLabel: "Promise.all rejected",
    timing: "≈120 ms (fail-fast)",
    output: `Error: network error\n// B rejected at 120 ms; .then never runs\n// A and C keep running, their results are ignored`,
    timeline: [
      { at: "0 ms", text: "A, B and C start together." },
      { at: "120 ms", text: 'B rejects with Error("network error") → Promise.all rejects immediately.' },
      { at: "220 ms", text: "C still fulfills, but its result is ignored." },
      { at: "300 ms", text: "A still fulfills, but its result is ignored." },
    ],
    note: "Promise.all fails fast on the first rejection. It does not cancel the other tasks, so A and C still run to completion.",
  },
  {
    id: "settled",
    label: "Promise.allSettled: partial failure",
    state: "fulfilled",
    statusLabel: "Promise.allSettled resolved",
    timing: "≈300 ms (waits for all)",
    output: `[\n  { status: "fulfilled", value: "A" },\n  { status: "rejected", reason: "Error: network error" },\n  { status: "fulfilled", value: "C" },\n]\n// same order as the input tasks`,
    timeline: [
      { at: "0 ms", text: "A, B and C start together." },
      { at: "120 ms", text: "B rejects — recorded as a rejected outcome, not thrown." },
      { at: "220 ms", text: "C fulfills." },
      { at: "300 ms", text: "A fulfills → allSettled resolves with every outcome in input order." },
    ],
    note: "allSettled never rejects. It waits for every task and reports fulfilled values and rejection reasons in input order, which is ideal for partial-failure UI.",
  },
];

export function JsPromiseAllDemo() {
  const [active, setActive] = useState(0);
  const [ran, setRan] = useState<string[]>([]);
  const scenario = promiseScenarios[active];
  const shown = ran.includes(scenario.id);

  return (
    <DemoShell
      kind="jsPromiseAll"
      title="Promise.all concurrency & failure lab"
      subtitle="Run the same three tasks (300 ms, 120 ms, 220 ms) concurrently, sequentially, with one rejection, and with Promise.allSettled."
    >
      <div className="authoredChips" role="group" aria-label="Promise scenarios">
        {promiseScenarios.map((item, index) => (
          <button
            key={item.id}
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
        <div className="flex wrap">
          <strong className="grow">Tasks: A 300 ms · B 120 ms · C 220 ms</strong>
          <span className="tag">simulated timeline</span>
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={() =>
              setRan((prev) => [...new Set([...prev, scenario.id])])
            }
          >
            Run scenario
          </button>
        </div>
        {shown ? (
          <div
            className={"authoredPromiseResult " + scenario.state}
            aria-live="polite"
          >
            <div className="flex wrap">
              <span className="tag">{scenario.statusLabel}</span>
              <small>{scenario.timing}</small>
            </div>
            <pre tabIndex={0}>
              <code>{scenario.output}</code>
            </pre>
            <ol className="authoredPromiseTimeline">
              {scenario.timeline.map((item) => (
                <li key={item.at}>
                  <span className="tag">{item.at}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
            <p className="authoredNote">{scenario.note}</p>
          </div>
        ) : (
          <small>
            Predict the status, result order and elapsed time, then press Run
            scenario. Task B is the one that rejects in failure scenarios.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Run the concurrent scenario and compare result order with completion order",
            done: ran.includes("all-ok"),
          },
          {
            label: "Compare sequential (≈640 ms) with concurrent (≈300 ms)",
            done: ran.includes("all-ok") && ran.includes("sequential"),
          },
          {
            label: "See Promise.all reject fast at ≈120 ms when B fails",
            done: ran.includes("all-reject"),
          },
          {
            label: "Inspect allSettled partial results for the same failure",
            done: ran.includes("settled"),
          },
        ]}
      />
    </DemoShell>
  );
}
