import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Primitive types & coercion lab                                      */
/* ------------------------------------------------------------------ */
const typeSamples = [
  { expr: '"5" + 2', result: '"52"', type: "string", note: "+ concatenates when either operand is a string." },
  { expr: '"5" - 2', result: "3", type: "number", note: "- always converts operands to numbers." },
  { expr: "true + 1", result: "2", type: "number", note: "true becomes 1 in numeric arithmetic." },
  { expr: "null + 1", result: "1", type: "number", note: "null becomes 0 in numeric arithmetic." },
  { expr: "undefined + 1", result: "NaN", type: "number", note: "undefined cannot convert to a valid number." },
  { expr: 'Number("")', result: "0", type: "number", note: "Empty string becomes 0 — reject empty input first." },
  { expr: 'Number("12px")', result: "NaN", type: "number", note: "Trailing text makes the whole conversion invalid." },
  { expr: 'Boolean("0")', result: "true", type: "boolean", note: "A non-empty string is always truthy." },
  { expr: 'Boolean("")', result: "false", type: "boolean", note: "Only the empty string is a falsy string." },
  { expr: "0.1 + 0.2", result: "0.30000000000000004", type: "number", note: "Decimals use binary floating point." },
  { expr: "typeof null", result: '"object"', type: "string", note: "Historic quirk: check null with value === null." },
  { expr: "Array.isArray([])", result: "true", type: "boolean", note: "Reliable array check instead of typeof." },
];

export function JsTypesDemo() {
  const [active, setActive] = useState(0);
  const [custom, setCustom] = useState(" 42 ");
  const [tried, setTried] = useState<number[]>([0]);
  const sample = typeSamples[active];
  const trimmed = custom.trim();
  const numberValue = Number(custom);
  const isEmpty = trimmed === "";

  return (
    <DemoShell
      kind="jsTypes"
      title="JavaScript type & coercion lab"
      subtitle="Pick an expression to see its value and typeof, then test real Number/Boolean/String conversions on your own input."
    >
      <div className="authoredChips" role="group" aria-label="Coercion expressions">
        {typeSamples.map((item, index) => (
          <button
            key={item.expr}
            type="button"
            className={active === index ? "selected" : "sub"}
            aria-pressed={active === index}
            onClick={() => {
              setActive(index);
              setTried((prev) => [...new Set([...prev, index])]);
            }}
          >
            {item.expr}
          </button>
        ))}
      </div>
      <div className="authoredTypeResult" aria-live="polite">
        <div className="authoredTypeRow">
          <code>{sample.expr}</code>
          <span>=</span>
          <strong>{sample.result}</strong>
          <span className="tag">typeof {sample.type}</span>
        </div>
        <p>{sample.note}</p>
      </div>

      <div className="authoredTypeConverter">
        <label>
          Your own input
          <input
            aria-label="Value to convert"
            value={custom}
            onChange={(event) => setCustom(event.target.value)}
          />
        </label>
        <div className="authoredConverterGrid">
          <div>
            <small>Number(value)</small>
            <code>{Number.isNaN(numberValue) ? "NaN" : String(numberValue)}</code>
          </div>
          <div>
            <small>Boolean(value)</small>
            <code>{String(Boolean(custom))}</code>
          </div>
          <div>
            <small>String(value)</small>
            <code>"{String(custom)}"</code>
          </div>
          <div>
            <small>Number.isFinite()</small>
            <code>{String(Number.isFinite(numberValue))}</code>
          </div>
        </div>
        <small>
          {isEmpty
            ? 'Empty input: Number("") is 0, so validate trimmed === "" before converting.'
            : "This uses the browser's real JavaScript conversion on your input."}
        </small>
      </div>

      <MissionList
        items={[
          { label: "Inspect at least 4 different expressions", done: tried.length >= 4 },
          { label: 'Compare "5" + 2 with "5" - 2', done: tried.includes(0) && tried.includes(1) },
          { label: "Check typeof null and Array.isArray([])", done: tried.includes(10) && tried.includes(11) },
          { label: "Test Number(\"\") vs Number(\"12px\")", done: tried.includes(5) && tried.includes(6) },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Operators & control flow lab                                        */
/* ------------------------------------------------------------------ */
const opSamples = [
  { expr: "2 + 3 * 4", result: "14", note: "* runs before +; use (2 + 3) * 4 for 20." },
  { expr: "(2 + 3) * 4", result: "20", note: "Parentheses override precedence." },
  { expr: "10 % 3", result: "1", note: "% returns the remainder after division." },
  { expr: "0 || 10", result: "10", note: "|| returns the first truthy operand; 0 is falsy." },
  { expr: "0 ?? 10", result: "0", note: "?? falls back only for null or undefined." },
  { expr: 'false && "no"', result: "false", note: "&& returns the first falsy operand." },
  { expr: 'true && "yes"', result: '"yes"', note: "If all operands are truthy it returns the last one." },
  { expr: 'null?.x ?? "fallback"', result: '"fallback"', note: "?. returns undefined on null, then ?? supplies the fallback." },
  { expr: '!"".trim()', result: "true", note: 'Empty string after trim is falsy, so ! turns it into true.' },
];

const flowCases = [
  { status: "idle", branch: "default", result: "gray · show empty state" },
  { status: "loading", branch: "loading", result: "purple · show spinner" },
  { status: "error", branch: "error", result: "red · show retry button" },
  { status: "success", branch: "default", result: "gray · show content" },
] as const;

export function JsOperatorsDemo() {
  const [active, setActive] = useState(0);
  const [tried, setTried] = useState<number[]>([0]);
  const [status, setStatus] = useState<(typeof flowCases)[number]["status"]>("loading");
  const [seenStatuses, setSeenStatuses] = useState<string[]>(["loading"]);
  const sample = opSamples[active];
  const flow = flowCases.find((item) => item.status === status)!;

  return (
    <DemoShell
      kind="jsOperators"
      title="Expression & control-flow lab"
      subtitle="Inspect precedence and logical results, then step a status value through a switch statement."
    >
      <div className="authoredChips" role="group" aria-label="Expression samples">
        {opSamples.map((item, index) => (
          <button
            key={item.expr}
            type="button"
            className={active === index ? "selected" : "sub"}
            aria-pressed={active === index}
            onClick={() => {
              setActive(index);
              setTried((prev) => [...new Set([...prev, index])]);
            }}
          >
            {item.expr}
          </button>
        ))}
      </div>
      <div className="authoredTypeResult" aria-live="polite">
        <div className="authoredTypeRow">
          <code>{sample.expr}</code>
          <span>=</span>
          <strong>{sample.result}</strong>
        </div>
        <p>{sample.note}</p>
      </div>

      <div className="authoredFlowCard">
        <div className="flex wrap">
          <strong className="grow">switch (status)</strong>
          <div className="authoredChips" role="group" aria-label="Status value">
            {flowCases.map((item) => (
              <button
                key={item.status}
                type="button"
                className={status === item.status ? "selected" : "sub"}
                aria-pressed={status === item.status}
                onClick={() => {
                  setStatus(item.status);
                  setSeenStatuses((prev) => [...new Set([...prev, item.status])]);
                }}
              >
                {item.status}
              </button>
            ))}
          </div>
        </div>
        <pre tabIndex={0}>{`switch ("${status}") {\n  case "loading": showSpinner(); break;\n  case "error": showError(); break;\n  default: showContent();\n}`}</pre>
        <div className="authoredFlowResult" role="status">
          <span className="tag">matched: {flow.branch}</span>
          <strong>{flow.result}</strong>
        </div>
        <small>
          Try every case: notice how only one branch runs because each case ends with{" "}
          <code>break</code>.
        </small>
      </div>

      <MissionList
        items={[
          { label: "Inspect at least 4 different expressions", done: tried.length >= 4 },
          { label: "Compare || with ?? on 0", done: tried.includes(3) && tried.includes(4) },
          { label: "Step through all four switch statuses", done: seenStatuses.length === flowCases.length },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Truthiness & JSX guard lab                                          */
/* ------------------------------------------------------------------ */
const truthValues: { label: string; truthy: boolean; note: string }[] = [
  { label: "false", truthy: false, note: "Boolean false." },
  { label: "0", truthy: false, note: "Zero." },
  { label: "-0", truthy: false, note: "Negative zero." },
  { label: "0n", truthy: false, note: "BigInt zero." },
  { label: '""', truthy: false, note: "Empty string." },
  { label: "null", truthy: false, note: "Intentional empty value." },
  { label: "undefined", truthy: false, note: "Missing value." },
  { label: "NaN", truthy: false, note: "Invalid number." },
  { label: '"0"', truthy: true, note: "Non-empty string, even though it looks numeric." },
  { label: '"false"', truthy: true, note: "Non-empty string." },
  { label: '" "', truthy: true, note: "A space is still a character." },
  { label: "[]", truthy: true, note: "All arrays are truthy, even empty ones." },
  { label: "{}", truthy: true, note: "All objects are truthy, even empty ones." },
];

export function JsTruthinessDemo() {
  const [filter, setFilter] = useState<"all" | "truthy" | "falsy">("all");
  const [showOnlyFalsy, setShowOnlyFalsy] = useState(false);
  const [count, setCount] = useState(0);
  const [touched, setTouched] = useState<string[]>([]);
  const visible = showOnlyFalsy
    ? truthValues.filter((item) => !item.truthy)
    : truthValues;

  function touch(label: string) {
    setTouched((prev) => [...new Set([...prev, label])]);
  }

  return (
    <DemoShell
      kind="jsTruthiness"
      title="Truthiness & JSX guard lab"
      subtitle="Click values to see how JavaScript classifies them, then test the classic count && <Badge /> rendering bug."
    >
      <div className="authoredChips" role="group" aria-label="Truthiness filter">
        {(["all", "truthy", "falsy"] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={filter === item ? "selected" : "sub"}
            aria-pressed={filter === item}
            onClick={() => {
              setFilter(item);
              setShowOnlyFalsy(item === "falsy");
            }}
          >
            {item === "all" ? "All values" : item === "truthy" ? "Truthy only" : "Falsy only"}
          </button>
        ))}
        <button
          type="button"
          className="sub"
          onClick={() => {
            setFilter("all");
            setShowOnlyFalsy(false);
            setTouched([]);
            setCount(0);
          }}
        >
          <RotateCcw size={13} aria-hidden="true" /> Reset
        </button>
      </div>

      <div className="authoredTruthGrid" role="group" aria-label="JavaScript values">
        {visible
          .filter((item) =>
            filter === "truthy" ? item.truthy : filter === "falsy" ? !item.truthy : true,
          )
          .map((item) => {
            const seen = touched.includes(item.label);
            return (
              <button
                key={item.label}
                type="button"
                className={
                  "authoredTruthItem " + (item.truthy ? "truthy" : "falsy") + (seen ? " seen" : "")
                }
                aria-pressed={seen}
                onClick={() => touch(item.label)}
              >
                <code>{item.label}</code>
                <span>{seen ? (item.truthy ? "truthy" : "falsy") : "tap to test"}</span>
                {seen && <small>{item.note}</small>}
              </button>
            );
          })}
      </div>

      <div className="authoredFlowCard">
        <div className="flex wrap">
          <strong className="grow">JSX render guard</strong>
          <label className="authoredInlineRange">
            count: {count}
            <input
              type="range"
              min="0"
              max="5"
              value={count}
              aria-label="Badge count"
              onChange={(event) => {
                const next = Number(event.target.value);
                setCount(next);
                if (next === 0) touch("0");
              }}
            />
          </label>
        </div>
        <div className="authoredGuardCompare">
          <div className={count === 0 ? "bad" : ""}>
            <small>Buggy: {"{count && <Badge />}"}</small>
            <pre>{count === 0 ? "renders: 0   ← stray zero on screen" : `renders: ${count} new`}</pre>
          </div>
          <div className={count === 0 ? "good" : ""}>
            <small>Safe: {"{count > 0 && <Badge />}"}</small>
            <pre>{count === 0 ? "renders: nothing" : `renders: ${count} new`}</pre>
          </div>
        </div>
        <small>
          Slide to 0 and compare the two rows. A number on the left of && is
          returned (and rendered) when it is 0.
        </small>
      </div>

      <MissionList
        items={[
          { label: "Test at least 6 values", done: touched.length >= 6 },
          { label: "Inspect a value that looks falsy but is truthy", done: touched.some((label) => ['"0"', '"false"', "[]", "{}", '" "'].includes(label)) },
          { label: "Slide the badge count to 0 and compare the guards", done: touched.includes("0") && count === 0 },
        ]}
      />
    </DemoShell>
  );
}
