import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Discriminated unions state lab                                     */
/* ------------------------------------------------------------------ */
type UnionStateId = "loading" | "success" | "error";
type UnionLiteralId =
  | "validLoading"
  | "validSuccess"
  | "validError"
  | "missingData"
  | "unknownStatus";

const unionStates: { id: UnionStateId; label: string }[] = [
  { id: "loading", label: "loading" },
  { id: "success", label: "success" },
  { id: "error", label: "error" },
];

const unionLiterals: { id: UnionLiteralId; label: string }[] = [
  { id: "validLoading", label: "valid loading" },
  { id: "validSuccess", label: "valid success" },
  { id: "validError", label: "valid error" },
  { id: "missingData", label: "success without data" },
  { id: "unknownStatus", label: 'unknown status "ready"' },
];

const unionLiteralCode: Record<UnionLiteralId, string> = {
  validLoading: `const state: RequestState<Task[]> = { status: "loading" };`,
  validSuccess: `const state: RequestState<Task[]> = {
  status: "success",
  data: [{ id: "t-1", title: "Tea" }, { id: "t-2", title: "Bread" }],
};`,
  validError: `const state: RequestState<Task[]> = {
  status: "error",
  message: "Network down",
};`,
  missingData: `const state: RequestState<Task[]> = { status: "success" };`,
  unknownStatus: `const state: RequestState<Task[]> = { status: "ready" };`,
};

type UnionLiteralResult = {
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

const unionLiteralResults: Record<UnionLiteralId, UnionLiteralResult> = {
  validLoading: {
    ok: true,
    tag: "Type check passed",
    message:
      "The loading variant has no payload, so { status: \"loading\" } is a complete RequestState<Task[]> value.",
    code: `${unionLiteralCode.validLoading}\n// OK: loading carries no data or message.`,
  },
  validSuccess: {
    ok: true,
    tag: "Type check passed",
    message:
      "The success variant requires data: Task[], and this fresh literal supplies an array of tasks.",
    code: `${unionLiteralCode.validSuccess}\n// OK: status narrows to success and data is narrowed to Task[].`,
  },
  validError: {
    ok: true,
    tag: "Type check passed",
    message:
      "The error variant requires message: string, and this fresh literal supplies one.",
    code: `${unionLiteralCode.validError}\n// OK: error always carries a message.`,
  },
  missingData: {
    ok: false,
    tag: "Rejected · TS2741",
    message:
      "Property 'data' is missing in type '{ status: \"success\"; }' but required in type '{ status: \"success\"; data: Task[]; }'.",
    code: `${unionLiteralCode.missingData}\n// error TS2741: Property 'data' is missing in type '{ status: "success"; }'\n// but required in type '{ status: "success"; data: Task[]; }'.`,
  },
  unknownStatus: {
    ok: false,
    tag: "Rejected · TS2322",
    message:
      "Type '\"ready\"' is not assignable to type '\"loading\" | \"success\" | \"error\"'. The discriminant must be one of the declared literals.",
    code: `${unionLiteralCode.unknownStatus}\n// error TS2322: Type '"ready"' is not assignable to type\n// '"loading" | "success" | "error"'.`,
  },
};

const unionSwitchOutput: Record<UnionStateId, string> = {
  loading:
    'renderMessage(state) → "Loading tasks…" — no data or message property is read.',
  success:
    'renderMessage(state) → "2 tasks: Tea, Bread" — state.data is narrowed to Task[].',
  error:
    'renderMessage(state) → "Error: Network down" — state.message is narrowed to string.',
};

export function TsUnionsDemo() {
  const [stateId, setStateId] = useState<UnionStateId>("loading");
  const [seenStates, setSeenStates] = useState<UnionStateId[]>([]);
  const [switchRun, setSwitchRun] = useState<UnionStateId | null>(null);
  const [literalId, setLiteralId] =
    useState<UnionLiteralId>("validLoading");
  const [literalResult, setLiteralResult] =
    useState<UnionLiteralResult | null>(null);
  const [seenLiterals, setSeenLiterals] = useState<UnionLiteralId[]>([]);

  function chooseState(next: UnionStateId) {
    setStateId(next);
    setSeenStates((prev) => [...new Set([...prev, next])]);
  }

  function runSwitch() {
    setSwitchRun(stateId);
  }

  function checkLiteral() {
    setLiteralResult(unionLiteralResults[literalId]);
    setSeenLiterals((prev) => [...new Set([...prev, literalId])]);
  }

  return (
    <DemoShell
      kind="tsUnions"
      title="Discriminated union state lab"
      subtitle="Switch between loading, success and error states, run an exhaustive switch ending in assertNever, and type-check valid and invalid state literals."
    >
      <div className="authoredFlowCard">
        <strong>One state machine: loading, success or error</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Request state"
        >
          {unionStates.map((item) => (
            <button
              key={item.id}
              type="button"
              className={stateId === item.id ? "selected" : "sub"}
              aria-pressed={stateId === item.id}
              onClick={() => chooseState(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div
          className={"authoredUnionPreview " + stateId}
          data-state={stateId}
          aria-live="polite"
        >
          <span className="tag">status: "{stateId}"</span>
          {stateId === "loading" ? (
            <>
              <strong>Loading tasks…</strong>
              <small>
                RequestState&lt;Task[]&gt; has no data property in this
                branch.
              </small>
            </>
          ) : stateId === "success" ? (
            <>
              <strong>2 tasks loaded</strong>
              <small>Tea · Bread</small>
            </>
          ) : (
            <>
              <strong>Could not load tasks</strong>
              <small>Network down</small>
            </>
          )}
        </div>
        <pre tabIndex={0}>{`type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function renderMessage(state: RequestState<Task[]>): string {
  switch (state.status) {
    case "loading": return "Loading tasks…";
    case "success": return state.data.length + " tasks: " + state.data.map(t => t.title).join(", ");
    case "error": return "Error: " + state.message;
    default: return assertNever(state);
  }
}`}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runSwitch}>
            Run exhaustive switch
          </button>
        </div>
        {switchRun ? (
          <div
            className="authoredJsonResult good authoredUnionSwitch"
            aria-live="polite"
          >
            <span className="tag">Exhaustive switch</span>
            <p>{unionSwitchOutput[switchRun]}</p>
            <pre tabIndex={0}>{`default: return assertNever(state);
// OK: no variant remains, so state is never in default.`}</pre>
          </div>
        ) : (
          <small>
            Press Run exhaustive switch to see the active state narrowed and
            the default branch checked by assertNever.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Type-check state object literals</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="State literal to type-check"
        >
          {unionLiterals.map((item) => (
            <button
              key={item.id}
              type="button"
              className={literalId === item.id ? "selected" : "sub"}
              aria-pressed={literalId === item.id}
              onClick={() => {
                setLiteralId(item.id);
                setLiteralResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{unionLiteralCode[literalId]}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={checkLiteral}>
            Type-check literal
          </button>
        </div>
        {literalResult ? (
          <div
            className={
              "authoredJsonResult " +
              (literalResult.ok ? "good" : "bad") +
              " authoredUnionResult"
            }
            aria-live="polite"
          >
            <span className="tag">{literalResult.tag}</span>
            <p>{literalResult.message}</p>
            <pre tabIndex={0}>{literalResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick a literal and type-check it. Correct variants pass; missing
            payloads and unknown status values are rejected.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Render loading state",
            done: seenStates.includes("loading"),
          },
          {
            label: "Render success state and see the two tasks",
            done: seenStates.includes("success"),
          },
          {
            label: "Render error state and see the message",
            done: seenStates.includes("error"),
          },
          {
            label: "Run the exhaustive switch for the current state",
            done: switchRun !== null,
          },
          {
            label: "Type-check success without data and see TS2741",
            done: seenLiterals.includes("missingData"),
          },
          {
            label: 'Type-check unknown status "ready" and see TS2322',
            done: seenLiterals.includes("unknownStatus"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Inference & structural typing lab                                  */
/* ------------------------------------------------------------------ */
type InferPresetId =
  | "constLiteral"
  | "letWidened"
  | "objectMutable"
  | "asConst";
type AssignPresetId =
  | "valid"
  | "freshExtra"
  | "variableExtra"
  | "missing"
  | "wrongTheme";
type NullPresetId = "nullValue" | "unguarded" | "fixed";

const inferPresets: {
  id: InferPresetId;
  label: string;
  code: string;
  tag: string;
  message: string;
  inferred: string;
}[] = [
  {
    id: "constLiteral",
    label: "const literal",
    code: 'const mode = "dark";',
    tag: 'Literal type "dark"',
    message:
      "A const binding initialized with a primitive literal keeps the literal type \"dark\" because the binding cannot be reassigned.",
    inferred: '// inferred: "dark"',
  },
  {
    id: "letWidened",
    label: "let variable",
    code: 'let mode = "dark";',
    tag: "Widened to string",
    message:
      "A let binding widens to string because the variable may later hold any string value.",
    inferred: "// inferred: string",
  },
  {
    id: "objectMutable",
    label: "object literal",
    code: 'const settings = { theme: "dark", notifications: true, pageSize: 20 };',
    tag: "Widened properties",
    message:
      "Object properties widen even on a const binding: theme becomes string and notifications becomes boolean.",
    inferred:
      "// inferred: { theme: string; notifications: boolean; pageSize: number }",
  },
  {
    id: "asConst",
    label: "as const object",
    code: 'const settings = { theme: "dark", notifications: true, pageSize: 20 } as const;',
    tag: "Readonly literal shape",
    message:
      "as const preserves literal types and marks every property readonly, so the shape keeps \"dark\", true and 20.",
    inferred:
      "// inferred: { readonly theme: \"dark\"; readonly notifications: true; readonly pageSize: 20 }",
  },
];

type AssignPreset = {
  id: AssignPresetId;
  label: string;
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

const assignPresets: AssignPreset[] = [
  {
    id: "valid",
    label: "valid settings",
    ok: true,
    tag: "Accepted",
    message:
      "The fresh literal has every required Settings member with compatible types, so it passes both excess property checks and assignability.",
    code: `const settings: Settings = {
  theme: "dark",
  notifications: true,
  pageSize: 20,
};
// OK: all required members present with exact types.`,
  },
  {
    id: "freshExtra",
    label: "fresh literal with volume",
    ok: false,
    tag: "Rejected · TS2353",
    message:
      "Object literal may only specify known properties, and 'volume' does not exist in type 'Settings'. Remove the extra key or widen the contract deliberately.",
    code: `const settings: Settings = {
  theme: "dark",
  notifications: true,
  pageSize: 20,
  volume: 5,
};
// error TS2353: Object literal may only specify known properties,
// and 'volume' does not exist in type 'Settings'.`,
  },
  {
    id: "variableExtra",
    label: "variable with volume",
    ok: true,
    tag: "Accepted structurally",
    message:
      "The existing variable has every required member, so it is assignable to Settings. The extra volume key is allowed on a variable but is not visible through the Settings type.",
    code: `const defaults = {
  theme: "dark" as const,
  notifications: true,
  pageSize: 20,
  volume: 5,
};
const settings: Settings = defaults; // OK: required members exist
// settings.volume → TS2339: Property 'volume' does not exist on type 'Settings'.
// Object.keys(settings) still includes volume at runtime.`,
  },
  {
    id: "missing",
    label: "missing notifications",
    ok: false,
    tag: "Rejected · TS2741",
    message:
      "Property 'notifications' is missing in type '{ theme: \"dark\"; pageSize: number; }' but required in type 'Settings'.",
    code: `const settings: Settings = {
  theme: "dark",
  pageSize: 20,
};
// error TS2741: Property 'notifications' is missing in type
// '{ theme: "dark"; pageSize: number; }' but required in type 'Settings'.`,
  },
  {
    id: "wrongTheme",
    label: "wrong theme blue",
    ok: false,
    tag: "Rejected · TS2322",
    message:
      "Type '\"blue\"' is not assignable to type '\"light\" | \"dark\"'. The settings contract limits theme to two literal values.",
    code: `const settings: Settings = {
  theme: "blue",
  notifications: true,
  pageSize: 20,
};
// error TS2322: Type '"blue"' is not assignable to type '"light" | "dark"'.`,
  },
];

type NullPreset = Omit<AssignPreset, "id"> & { id: NullPresetId };

const nullPresets: NullPreset[] = [
  {
    id: "nullValue",
    label: "pageSize is null",
    ok: false,
    tag: "Rejected · TS2322",
    message:
      "Type 'number | null' is not assignable to type 'number'. Narrow with an if check or ?? before assigning the value.",
    code: `const pageSize: number | null = null;
const size: number = pageSize;
// error TS2322: Type 'number | null' is not assignable to type 'number'.`,
  },
  {
    id: "unguarded",
    label: "optional input unguarded",
    ok: false,
    tag: "Rejected · TS2322",
    message:
      "Type 'number | undefined' is not assignable to type 'number'. strictNullChecks requires handling the optional parameter before returning it.",
    code: `function initialPageSize(input?: number): number {
  return input;
}
// error TS2322: Type 'number | undefined' is not assignable to type 'number'.`,
  },
  {
    id: "fixed",
    label: "optional input with ?? 20",
    ok: true,
    tag: "Accepted",
    message:
      "The nullish coalescing fallback narrows input to number, so initialPageSize satisfies strictNullChecks and returns 20 when no value is provided.",
    code: `function initialPageSize(input?: number): number {
  return input ?? 20;
}
console.log(initialPageSize()); // 20
console.log(initialPageSize(50)); // 50`,
  },
];

type InferResult = {
  id: InferPresetId;
  ok: true;
  tag: string;
  message: string;
  code: string;
};

export function TsInferenceDemo() {
  const [inferId, setInferId] = useState<InferPresetId>("constLiteral");
  const [inferResult, setInferResult] = useState<InferResult | null>(null);
  const [seenInfer, setSeenInfer] = useState<InferPresetId[]>([]);
  const [assignId, setAssignId] = useState<AssignPresetId>("valid");
  const [assignResult, setAssignResult] = useState<AssignPreset | null>(null);
  const [seenAssign, setSeenAssign] = useState<AssignPresetId[]>([]);
  const [nullId, setNullId] = useState<NullPresetId>("nullValue");
  const [nullResult, setNullResult] = useState<NullPreset | null>(null);
  const [seenNull, setSeenNull] = useState<NullPresetId[]>([]);

  const inferPreset = inferPresets.find((item) => item.id === inferId)!;
  const assignPreset = assignPresets.find((item) => item.id === assignId)!;
  const nullPreset = nullPresets.find((item) => item.id === nullId)!;

  function runInfer() {
    setInferResult({
      id: inferId,
      ok: true,
      tag: inferPreset.tag,
      message: inferPreset.message,
      code: inferPreset.code + "\n" + inferPreset.inferred,
    });
    setSeenInfer((prev) => [...new Set([...prev, inferId])]);
  }

  function runAssign() {
    setAssignResult(assignPreset);
    setSeenAssign((prev) => [...new Set([...prev, assignId])]);
  }

  function runNull() {
    setNullResult(nullPreset);
    setSeenNull((prev) => [...new Set([...prev, nullId])]);
  }

  return (
    <DemoShell
      kind="tsInference"
      title="Inference & structural typing lab"
      subtitle="Inspect inferred types for const, let and as const, compare fresh literals with variables under excess property checks, and test strictNullChecks."
    >
      <div className="authoredFlowCard">
        <strong>Inference from const, let, objects and as const</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Inference declaration"
        >
          {inferPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={inferId === item.id ? "selected" : "sub"}
              aria-pressed={inferId === item.id}
              onClick={() => {
                setInferId(item.id);
                setInferResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{inferPreset.code}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runInfer}>
            Infer type
          </button>
        </div>
        {inferResult ? (
          <div
            className="authoredJsonResult good authoredInferenceResult"
            aria-live="polite"
          >
            <span className="tag">{inferResult.tag}</span>
            <p>{inferResult.message}</p>
            <pre tabIndex={0}>{inferResult.code}</pre>
          </div>
        ) : (
          <small>
            Choose a declaration and press Infer type to see the exact type
            TypeScript computes.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Structural assignability and excess property checks</strong>
        <pre tabIndex={0}>{`interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}`}</pre>
        <div
          className="authoredChips"
          role="group"
          aria-label="Settings assignment"
        >
          {assignPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={assignId === item.id ? "selected" : "sub"}
              aria-pressed={assignId === item.id}
              onClick={() => {
                setAssignId(item.id);
                setAssignResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runAssign}>
            Check assignment
          </button>
        </div>
        {assignResult ? (
          <div
            className={
              "authoredJsonResult " +
              (assignResult.ok ? "good" : "bad") +
              " authoredAssignResult"
            }
            aria-live="polite"
          >
            <span className="tag">{assignResult.tag}</span>
            <p>{assignResult.message}</p>
            <pre tabIndex={0}>{assignResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick an assignment and press Check assignment. Fresh literals are
            checked for extra keys; existing variables are checked on required
            members.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>strictNullChecks: null and undefined are visible</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Null safety scenario"
        >
          {nullPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={nullId === item.id ? "selected" : "sub"}
              aria-pressed={nullId === item.id}
              onClick={() => {
                setNullId(item.id);
                setNullResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runNull}>
            Check null safety
          </button>
        </div>
        {nullResult ? (
          <div
            className={
              "authoredJsonResult " +
              (nullResult.ok ? "good" : "bad") +
              " authoredNullResult"
            }
            aria-live="polite"
          >
            <span className="tag">{nullResult.tag}</span>
            <p>{nullResult.message}</p>
            <pre tabIndex={0}>{nullResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick a scenario and press Check null safety to see strictNullChecks
            accept or reject it.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Infer the const literal and see \"dark\"",
            done: seenInfer.includes("constLiteral"),
          },
          {
            label: "Infer the let variable and see string widening",
            done: seenInfer.includes("letWidened"),
          },
          {
            label:
              "Check the existing variable with volume and see it accepted structurally",
            done: seenAssign.includes("variableExtra"),
          },
          {
            label:
              "Check a fresh literal with volume and see TS2353",
            done: seenAssign.includes("freshExtra"),
          },
          {
            label:
              "Reject unguarded optional input with TS2322, then fix it with ?? 20",
            done:
              seenNull.includes("unguarded") && seenNull.includes("fixed"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Advanced type composition lab                                      */
/* ------------------------------------------------------------------ */
type TypeOpId = "keyof" | "priority" | "dueDate" | "missing";
type UpdatePresetId =
  | "title"
  | "done"
  | "doneWrong"
  | "priorityWrong"
  | "missingKey";
type MappedPresetId = "flagsTask" | "flagsPicked" | "optionalPicked";

const typeOps: { id: TypeOpId; label: string }[] = [
  { id: "keyof", label: "keyof Task" },
  { id: "priority", label: 'Task["priority"]' },
  { id: "dueDate", label: 'Task["dueDate"]' },
  { id: "missing", label: 'Task["missing"]' },
];

type TypeOpResult = {
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

const typeOpResults: Record<TypeOpId, TypeOpResult> = {
  keyof: {
    ok: true,
    tag: "Resolved · keyof",
    message:
      "keyof Task is the union of Task's own property names, including the readonly and optional ones.",
    code: `type Keys = keyof Task;
// "id" | "createdAt" | "title" | "done" | "priority" | "dueDate"`,
  },
  priority: {
    ok: true,
    tag: "Resolved · indexed access",
    message:
      "Task[\"priority\"] looks up one property and returns its literal union for reuse.",
    code: `type TaskPriority = Task["priority"];
// "low" | "normal" | "high"`,
  },
  dueDate: {
    ok: true,
    tag: "Resolved · optional indexed access",
    message:
      "Task[\"dueDate\"] includes undefined because dueDate is optional under strictNullChecks.",
    code: `type TaskDueDate = Task["dueDate"];
// Date | undefined`,
  },
  missing: {
    ok: false,
    tag: "Rejected · TS2339",
    message:
      "Property 'missing' does not exist on type 'Task', so indexed access with that key fails to compile.",
    code: `type Bad = Task["missing"];
// error TS2339: Property 'missing' does not exist on type 'Task'.`,
  },
};

const updatePresets: { id: UpdatePresetId; label: string }[] = [
  { id: "title", label: 'title = "Learn keyof"' },
  { id: "done", label: "done = true" },
  { id: "doneWrong", label: 'done = "yes"' },
  { id: "priorityWrong", label: 'priority = "urgent"' },
  { id: "missingKey", label: 'missing = "x"' },
];

type UpdateResult = {
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

const updateResults: Record<UpdatePresetId, UpdateResult> = {
  title: {
    ok: true,
    tag: 'Accepted · K = "title"',
    message:
      "K is inferred as \"title\", so the value must be Task[\"title\"] = string. A new Task is returned and the original stays unchanged.",
    code: `const next = setField(task, "title", "Learn keyof");
// next.title === "Learn keyof"
// task.title === "Learn composition" (unchanged)`,
  },
  done: {
    ok: true,
    tag: 'Accepted · K = "done"',
    message:
      "K is inferred as \"done\", so the value parameter becomes T[\"done\"] = boolean. A new Task is returned.",
    code: `const next = setField(task, "done", true);
// next.done === true
// task.done === false (unchanged)`,
  },
  doneWrong: {
    ok: false,
    tag: "Rejected · TS2345",
    message:
      "Argument of type 'string' is not assignable to parameter of type 'boolean'. T[K] ties the value type to the chosen key.",
    code: `setField(task, "done", "yes");
// error TS2345: Argument of type 'string' is not assignable to parameter of type 'boolean'.`,
  },
  priorityWrong: {
    ok: false,
    tag: "Rejected · TS2345",
    message:
      "Argument of type '\"urgent\"' is not assignable to parameter of type '\"low\" | \"normal\" | \"high\"'. Indexed access keeps the literal union.",
    code: `setField(task, "priority", "urgent");
// error TS2345: Argument of type '"urgent"' is not assignable to parameter of type
// '"low" | "normal" | "high"'.`,
  },
  missingKey: {
    ok: false,
    tag: "Rejected · TS2345",
    message:
      "Argument of type '\"missing\"' is not assignable to parameter of type 'keyof Task'. The key must exist on Task before T[K] can be used.",
    code: `setField(task, "missing", "x");
// error TS2345: Argument of type '"missing"' is not assignable to parameter of type
// '"id" | "createdAt" | "title" | "done" | "priority" | "dueDate"'.`,
  },
};

const mappedPresets: { id: MappedPresetId; label: string }[] = [
  { id: "flagsTask", label: "Flags<Task>" },
  { id: "flagsPicked", label: "Flags over picked keys" },
  { id: "optionalPicked", label: "Optional over picked keys" },
];

const mappedResults: Record<MappedPresetId, TypeOpResult> = {
  flagsTask: {
    ok: true,
    tag: "Resolved · mapped type",
    message:
      "Every key of Task maps to boolean, and homomorphic mapping preserves the optional modifier on dueDate.",
    code: `type Flags<T> = { [K in keyof T]: boolean };
type TaskFlags = Flags<Task>;
// { id: boolean; createdAt: boolean; title: boolean; done: boolean;
//   priority: boolean; dueDate?: boolean }`,
  },
  flagsPicked: {
    ok: true,
    tag: "Resolved · mapped type",
    message:
      "Pick selects title and done first, so the mapped Flags type contains only those two boolean keys.",
    code: `type PickedFlags = Flags<Pick<Task, "title" | "done">>;
// { title: boolean; done: boolean }`,
  },
  optionalPicked: {
    ok: true,
    tag: "Resolved · optional modifier",
    message:
      "The ? modifier makes both picked properties optional, so an empty object is a valid draft.",
    code: `type Optional<T> = { [K in keyof T]?: T[K] };
type Draft = Optional<Pick<Task, "title" | "priority">>;
// { title?: string; priority?: "low" | "normal" | "high" }`,
  },
};

export function TsCompositionDemo() {
  const [typeOp, setTypeOp] = useState<TypeOpId>("keyof");
  const [typeResult, setTypeResult] = useState<TypeOpResult | null>(null);
  const [seenTypes, setSeenTypes] = useState<TypeOpId[]>([]);
  const [updateId, setUpdateId] = useState<UpdatePresetId>("title");
  const [updateResult, setUpdateResult] = useState<UpdateResult | null>(null);
  const [seenUpdates, setSeenUpdates] = useState<UpdatePresetId[]>([]);
  const [mappedId, setMappedId] = useState<MappedPresetId>("flagsTask");
  const [mappedResult, setMappedResult] = useState<TypeOpResult | null>(null);
  const [seenMapped, setSeenMapped] = useState<MappedPresetId[]>([]);

  function resolveTypeOp() {
    setTypeResult(typeOpResults[typeOp]);
    setSeenTypes((prev) => [...new Set([...prev, typeOp])]);
  }

  function callSetField() {
    setUpdateResult(updateResults[updateId]);
    setSeenUpdates((prev) => [...new Set([...prev, updateId])]);
  }

  function resolveMapped() {
    setMappedResult(mappedResults[mappedId]);
    setSeenMapped((prev) => [...new Set([...prev, mappedId])]);
  }

  return (
    <DemoShell
      kind="tsComposition"
      title="Advanced type composition lab"
      subtitle="Resolve keyof and indexed access types, call a keyof-typed field updater with valid and invalid arguments, and inspect mapped types over Task."
    >
      <div className="authoredFlowCard">
        <strong>Intersection base: Entity &amp; Audit &amp; TaskDetails</strong>
        <pre tabIndex={0}>{`interface Entity { id: string; }
interface Audit { readonly createdAt: Date; }
interface TaskDetails {
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}
type Task = Entity & Audit & TaskDetails;`}</pre>
        <div
          className="authoredChips"
          role="group"
          aria-label="Type operator to resolve"
        >
          {typeOps.map((item) => (
            <button
              key={item.id}
              type="button"
              className={typeOp === item.id ? "selected" : "sub"}
              aria-pressed={typeOp === item.id}
              onClick={() => {
                setTypeOp(item.id);
                setTypeResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={resolveTypeOp}
          >
            Resolve type
          </button>
        </div>
        {typeResult ? (
          <div
            className={
              "authoredJsonResult " +
              (typeResult.ok ? "good" : "bad") +
              " authoredCompositionResult"
            }
            aria-live="polite"
          >
            <span className="tag">{typeResult.tag}</span>
            <p>{typeResult.message}</p>
            <pre tabIndex={0}>{typeResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick keyof or an indexed access and press Resolve type to see the
            exact type or compiler rejection.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>
          {"setField<T, K extends keyof T>(obj, key, value: T[K]): T"}
        </strong>
        <pre tabIndex={0}>{`function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}
const task: Task = {
  id: "t-1",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  title: "Learn composition",
  done: false,
  priority: "normal",
};`}</pre>
        <div className="authoredChips" role="group" aria-label="setField call">
          {updatePresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={updateId === item.id ? "selected" : "sub"}
              aria-pressed={updateId === item.id}
              onClick={() => {
                setUpdateId(item.id);
                setUpdateResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={callSetField}
          >
            Call setField
          </button>
        </div>
        {updateResult ? (
          <div
            className={
              "authoredJsonResult " +
              (updateResult.ok ? "good" : "bad") +
              " authoredUpdaterResult"
            }
            aria-live="polite"
          >
            <span className="tag">{updateResult.tag}</span>
            <p>{updateResult.message}</p>
            <pre tabIndex={0}>{updateResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick an update and press Call setField. The key argument must be in
            keyof Task and the value must match T[K].
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Mapped types transform every property</strong>
        <pre tabIndex={0}>{`type Flags<T> = { [K in keyof T]: boolean };
type Optional<T> = { [K in keyof T]?: T[K] };
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};`}</pre>
        <div
          className="authoredChips"
          role="group"
          aria-label="Mapped type preset"
        >
          {mappedPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={mappedId === item.id ? "selected" : "sub"}
              aria-pressed={mappedId === item.id}
              onClick={() => {
                setMappedId(item.id);
                setMappedResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={resolveMapped}
          >
            Resolve mapped type
          </button>
        </div>
        {mappedResult ? (
          <div
            className="authoredJsonResult good authoredMappedResult"
            aria-live="polite"
          >
            <span className="tag">{mappedResult.tag}</span>
            <p>{mappedResult.message}</p>
            <pre tabIndex={0}>{mappedResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick a mapped preset and press Resolve mapped type to see the
            transformed property list.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Resolve keyof Task and read the key union",
            done: seenTypes.includes("keyof"),
          },
          {
            label: 'Resolve Task["priority"] and read the priority union',
            done: seenTypes.includes("priority"),
          },
          {
            label:
              "Call setField with title and done values and see the updated task",
            done:
              seenUpdates.includes("title") && seenUpdates.includes("done"),
          },
          {
            label:
              'Reject done = "yes" and the missing key with TS2345',
            done:
              seenUpdates.includes("doneWrong") &&
              seenUpdates.includes("missingKey"),
          },
          {
            label: "Resolve Flags<Task> and see every key mapped to boolean",
            done: seenMapped.includes("flagsTask"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Type guards & runtime validation lab                               */
/* ------------------------------------------------------------------ */
type GuardMode = "predicate" | "assertion";
type GuardTaskPreset = "valid" | "missingTitle" | "nullValue" | "array";

const guardTaskPresets: {
  id: GuardTaskPreset;
  label: string;
  raw: string;
}[] = [
  {
    id: "valid",
    label: "valid task",
    raw: '{"id":"t-1","title":"Learn guards","done":false,"priority":"high"}',
  },
  {
    id: "missingTitle",
    label: "missing title",
    raw: '{"id":"t-1","done":false,"priority":"high"}',
  },
  { id: "nullValue", label: "JSON null", raw: "null" },
  {
    id: "array",
    label: "JSON array",
    raw: '[{"id":"t-1","title":"Learn guards","done":false,"priority":"high"}]',
  },
];

type GuardTask = {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: string;
};

type GuardTaskCheck =
  | { ok: true; task: GuardTask }
  | { ok: false; reason: string };

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" && value !== null && !Array.isArray(value)
  );
}

function inspectGuardTask(value: unknown): GuardTaskCheck {
  if (!isPlainRecord(value)) {
    return { ok: false, reason: "value must be a plain object" };
  }
  if (typeof value.id !== "string") {
    return { ok: false, reason: "id must be a string" };
  }
  if (typeof value.title !== "string") {
    return {
      ok: false,
      reason:
        "title must be a string" +
        (value.title === undefined ? " (missing)" : ""),
    };
  }
  if (typeof value.done !== "boolean") {
    return { ok: false, reason: "done must be a boolean" };
  }
  if (
    value.priority !== "low" &&
    value.priority !== "normal" &&
    value.priority !== "high"
  ) {
    return { ok: false, reason: "priority must be low, normal or high" };
  }
  if (value.dueDate !== undefined && typeof value.dueDate !== "string") {
    return { ok: false, reason: "dueDate must be a string when present" };
  }
  return {
    ok: true,
    task: {
      id: value.id,
      title: value.title,
      done: value.done,
      priority: value.priority,
      ...(value.dueDate !== undefined ? { dueDate: value.dueDate } : {}),
    },
  };
}

type GuardLabResult = {
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

function buildGuardLabResult(
  mode: GuardMode,
  presetId: GuardTaskPreset,
): GuardLabResult {
  const preset = guardTaskPresets.find((item) => item.id === presetId)!;
  let parsed: unknown;
  try {
    parsed = JSON.parse(preset.raw);
  } catch {
    parsed = undefined;
  }
  const check = inspectGuardTask(parsed);
  if (mode === "predicate") {
    if (check.ok) {
      return {
        ok: true,
        tag: "isTask → true",
        message:
          "The predicate returned true, so TypeScript narrows payload to Task inside the if branch and payload.title is a string.",
        code: `if (isTask(parsed)) {
  console.log(parsed.title.toUpperCase()); // LEARN GUARDS
}`,
      };
    }
    return {
      ok: false,
      tag: "isTask → false",
      message: `The predicate returned false: ${check.reason}. The caller takes the invalid branch and never reads task fields.`,
      code: `isTask(parsed); // false
// reason: ${check.reason}`,
    };
  }
  if (check.ok) {
    return {
      ok: true,
      tag: "assertTask passed",
      message:
        "assertTask returned normally, so the rest of the function treats payload as Task without any cast.",
      code: `assertTask(parsed);
console.log(parsed.title.toUpperCase()); // LEARN GUARDS`,
    };
  }
  return {
    ok: false,
    tag: "assertTask threw",
    message: `assertTask(parsed) threw Error("Invalid task: ${check.reason}"). Execution stops before any field is read.`,
    code: `assertTask(parsed);
// Error: Invalid task: ${check.reason}`,
  };
}

type DemoOrder = {
  id: string;
  status: "pending" | "paid" | "shipped";
  customer: { name: string };
  items: { sku: string; quantity: number; priceCents: number }[];
};

type OrderLabCheck =
  | { ok: true; order: DemoOrder }
  | { ok: false; errors: string[] };

function parseDemoOrder(raw: string): OrderLabCheck {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return { ok: false, errors: ["Body is not valid JSON"] };
  }
  if (!isPlainRecord(payload)) {
    return { ok: false, errors: ["payload must be an object"] };
  }
  const errors: string[] = [];
  if (typeof payload.id !== "string" || payload.id.length === 0) {
    errors.push("id must be a non-empty string");
  }
  const rawStatus = payload.status;
  if (
    rawStatus !== "pending" &&
    rawStatus !== "paid" &&
    rawStatus !== "shipped"
  ) {
    errors.push("status must be one of pending, paid, shipped");
  }
  let customerName: string | null = null;
  if (!isPlainRecord(payload.customer)) {
    errors.push("customer must be an object");
  } else {
    const rawName = payload.customer.name;
    if (typeof rawName !== "string" || rawName.trim().length === 0) {
      errors.push("customer.name must be a non-empty string");
    } else {
      customerName = rawName;
    }
  }
  let items: DemoOrder["items"] | null = null;
  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    errors.push("items must be a non-empty array");
  } else {
    const parsedItems: DemoOrder["items"] = [];
    payload.items.forEach((rawItem, index) => {
      if (!isPlainRecord(rawItem)) {
        errors.push(`items[${index}] must be an object`);
        return;
      }
      const before = errors.length;
      if (typeof rawItem.sku !== "string" || rawItem.sku.length === 0) {
        errors.push(`items[${index}].sku must be a non-empty string`);
      }
      if (
        typeof rawItem.quantity !== "number" ||
        !Number.isInteger(rawItem.quantity) ||
        rawItem.quantity < 1
      ) {
        errors.push(`items[${index}].quantity must be an integer >= 1`);
      }
      if (
        typeof rawItem.priceCents !== "number" ||
        !Number.isInteger(rawItem.priceCents) ||
        rawItem.priceCents < 0
      ) {
        errors.push(
          `items[${index}].priceCents must be a non-negative integer`,
        );
      }
      if (
        errors.length === before &&
        typeof rawItem.sku === "string" &&
        typeof rawItem.quantity === "number" &&
        typeof rawItem.priceCents === "number"
      ) {
        parsedItems.push({
          sku: rawItem.sku,
          quantity: rawItem.quantity,
          priceCents: rawItem.priceCents,
        });
      }
    });
    if (parsedItems.length === payload.items.length) items = parsedItems;
  }
  if (errors.length > 0) return { ok: false, errors };
  if (
    typeof payload.id !== "string" ||
    (rawStatus !== "pending" &&
      rawStatus !== "paid" &&
      rawStatus !== "shipped") ||
    customerName === null ||
    items === null
  ) {
    return { ok: false, errors: ["invalid order payload"] };
  }
  return {
    ok: true,
    order: {
      id: payload.id,
      status: rawStatus,
      customer: { name: customerName },
      items,
    },
  };
}

type OrderPresetId =
  | "valid"
  | "nestedCustomer"
  | "itemQuantity"
  | "unknownStatus"
  | "multipleErrors";

const orderPresets: {
  id: OrderPresetId;
  label: string;
  raw: string;
}[] = [
  {
    id: "valid",
    label: "valid order",
    raw: '{"id":"o-1","status":"paid","customer":{"name":"Alex"},"items":[{"sku":"tea","quantity":2,"priceCents":1500},{"sku":"mug","quantity":1,"priceCents":1598}]}',
  },
  {
    id: "nestedCustomer",
    label: "nested customer error",
    raw: '{"id":"o-2","status":"paid","customer":{"email":"alex@example.com"},"items":[{"sku":"tea","quantity":1,"priceCents":1500}]}',
  },
  {
    id: "itemQuantity",
    label: "item quantity error",
    raw: '{"id":"o-3","status":"pending","customer":{"name":"Sara"},"items":[{"sku":"tea","quantity":1,"priceCents":1500},{"sku":"mug","quantity":0,"priceCents":1598}]}',
  },
  {
    id: "unknownStatus",
    label: "unknown status",
    raw: '{"id":"o-4","status":"draft","customer":{"name":"Alex"},"items":[{"sku":"tea","quantity":1,"priceCents":1500}]}',
  },
  {
    id: "multipleErrors",
    label: "multiple errors",
    raw: '{"id":"o-5","status":"draft","customer":{},"items":[{"sku":"tea","quantity":0,"priceCents":-5}]}',
  },
];

type SchemaLabResult = {
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

function buildSchemaLabResult(presetId: OrderPresetId): SchemaLabResult {
  const preset = orderPresets.find((item) => item.id === presetId)!;
  const parsed = parseDemoOrder(preset.raw);
  if (parsed.ok) {
    const order = parsed.order;
    const total = order.items.reduce(
      (sum, item) => sum + item.quantity * item.priceCents,
      0,
    );
    return {
      ok: true,
      tag: "Schema parsed",
      message: `Parsed order ${order.id}: ${order.items.length} items, ${total} cents, customer ${order.customer.name}.`,
      code: `parseOrder(payload) → {
  ok: true,
  value: {
    id: "${order.id}",
    status: "${order.status}",
    customer: { name: "${order.customer.name}" },
    items: ${order.items.length} entries
  }
}`,
    };
  }
  const count = parsed.errors.length;
  return {
    ok: false,
    tag: `Validation failed · ${count} ${count === 1 ? "error" : "errors"}`,
    message: parsed.errors.join("; "),
    code: `parseOrder(payload) → {
  ok: false,
  errors: [
${parsed.errors.map((error) => `    "${error}"`).join(",\n")}
  ]
}`,
  };
}

export function TsGuardsDemo() {
  const [guardMode, setGuardMode] = useState<GuardMode>("predicate");
  const [taskPreset, setTaskPreset] = useState<GuardTaskPreset>("valid");
  const [guardResult, setGuardResult] = useState<GuardLabResult | null>(null);
  const [seenGuardCases, setSeenGuardCases] = useState<string[]>([]);
  const [orderPreset, setOrderPreset] = useState<OrderPresetId>("valid");
  const [schemaResult, setSchemaResult] = useState<SchemaLabResult | null>(
    null,
  );
  const [seenOrders, setSeenOrders] = useState<OrderPresetId[]>([]);

  const taskRaw = guardTaskPresets.find((item) => item.id === taskPreset)!.raw;
  const orderRaw = orderPresets.find((item) => item.id === orderPreset)!.raw;

  function validateGuard() {
    setGuardResult(buildGuardLabResult(guardMode, taskPreset));
    setSeenGuardCases((prev) => [
      ...new Set([...prev, `${guardMode}:${taskPreset}`]),
    ]);
  }

  function parseOrderPreset() {
    setSchemaResult(buildSchemaLabResult(orderPreset));
    setSeenOrders((prev) => [...new Set([...prev, orderPreset])]);
  }

  return (
    <DemoShell
      kind="tsGuards"
      title="Type guards & runtime validation lab"
      subtitle="Compare a boolean type predicate with an assertion function on real JSON task payloads, then run a nested order parser that reports exact error paths."
    >
      <div className="authoredFlowCard">
        <strong>Predicate versus assertion on unknown JSON</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Guard style"
        >
          <button
            type="button"
            className={guardMode === "predicate" ? "selected" : "sub"}
            aria-pressed={guardMode === "predicate"}
            onClick={() => {
              setGuardMode("predicate");
              setGuardResult(null);
            }}
          >
            {"predicate: value is Task"}
          </button>
          <button
            type="button"
            className={guardMode === "assertion" ? "selected" : "sub"}
            aria-pressed={guardMode === "assertion"}
            onClick={() => {
              setGuardMode("assertion");
              setGuardResult(null);
            }}
          >
            {"assertion: asserts value is Task"}
          </button>
        </div>
        <div
          className="authoredChips"
          role="group"
          aria-label="Task JSON payload"
        >
          {guardTaskPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={taskPreset === item.id ? "selected" : "sub"}
              aria-pressed={taskPreset === item.id}
              onClick={() => {
                setTaskPreset(item.id);
                setGuardResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{`const parsed: unknown = JSON.parse(raw);
${taskRaw}`}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={validateGuard}>
            Validate payload
          </button>
        </div>
        {guardResult ? (
          <div
            className={
              "authoredJsonResult " +
              (guardResult.ok ? "good" : "bad") +
              " authoredGuardLabResult"
            }
            aria-live="polite"
          >
            <span className="tag">{guardResult.tag}</span>
            <p>{guardResult.message}</p>
            <pre tabIndex={0}>{guardResult.code}</pre>
          </div>
        ) : (
          <small>
            Choose a guard style, pick a JSON payload, then press Validate
            payload. Predicates return false safely; assertions throw.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Schema parsing with nested paths</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Order JSON payload"
        >
          {orderPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={orderPreset === item.id ? "selected" : "sub"}
              aria-pressed={orderPreset === item.id}
              onClick={() => {
                setOrderPreset(item.id);
                setSchemaResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{`const payload: unknown = JSON.parse(raw);
${orderRaw}`}</pre>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={parseOrderPreset}
          >
            Parse order
          </button>
        </div>
        {schemaResult ? (
          <div
            className={
              "authoredJsonResult " +
              (schemaResult.ok ? "good" : "bad") +
              " authoredSchemaResult"
            }
            aria-live="polite"
          >
            <span className="tag">{schemaResult.tag}</span>
            <p>{schemaResult.message}</p>
            <pre tabIndex={0}>{schemaResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick an order payload and press Parse order. Invalid payloads list
            every problem with its path.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label:
              "Run the predicate on the valid task and see it narrow to Task",
            done: seenGuardCases.includes("predicate:valid"),
          },
          {
            label:
              "Run the predicate on JSON null and see it reject safely",
            done: seenGuardCases.includes("predicate:nullValue"),
          },
          {
            label:
              "Run the assertion on the missing-title payload and see it throw",
            done: seenGuardCases.includes("assertion:missingTitle"),
          },
          {
            label: "Parse the valid order payload into an Order",
            done: seenOrders.includes("valid"),
          },
          {
            label:
              "Parse a payload with a nested customer error and see the exact path",
            done: seenOrders.includes("nestedCustomer"),
          },
        ]}
      />
    </DemoShell>
  );
}
