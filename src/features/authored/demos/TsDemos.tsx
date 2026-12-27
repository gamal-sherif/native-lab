import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Type alias and interface lab                                       */
/* ------------------------------------------------------------------ */
type ContractKind = "alias" | "interface";
type AliasValueId = "loading" | "done" | "validOrder" | "missingTotal";

const contractPreview: Record<ContractKind, string> = {
  alias: `type Status = "idle" | "loading" | "success" | "error";
type OrderId = string;

type Customer = {
  name: string;
  email?: string;
};

type Order = {
  id: OrderId;
  customer: Customer;
  status: Status;
  total: number;
  note?: string;
  readonly createdAt: Date;
};`,
  interface: `type Status = "idle" | "loading" | "success" | "error";

interface Entity {
  id: string;
  readonly createdAt: Date;
}

interface Order extends Entity {
  customer: { name: string; email?: string };
  status: Status;
  total: number;
  note?: string;
}

class SimpleOrder implements Order {
  // every required member must be provided
}`,
};

const contractRole: Record<ContractKind, string> = {
  alias:
    "A type alias can name any type: literal unions such as Status, tuples, primitives, function types and object shapes.",
  interface:
    "An interface describes an object contract that other interfaces can extend, classes can implement and libraries can augment.",
};

const aliasValues: { id: AliasValueId; label: string }[] = [
  { id: "loading", label: "loading" },
  { id: "done", label: "done" },
  { id: "validOrder", label: "valid order" },
  { id: "missingTotal", label: "missing total" },
];

type AliasCheck = {
  valueId: AliasValueId;
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

const aliasChecks: Record<AliasValueId, AliasCheck> = {
  loading: {
    valueId: "loading",
    ok: true,
    tag: "Type check passed",
    message:
      'The literal "loading" is assignable to Status, so the annotated const compiles under strict mode.',
    code: `type Status = "idle" | "loading" | "success" | "error";
const status: Status = "loading";
// OK: "loading" is one of the four allowed literals.`,
  },
  done: {
    valueId: "done",
    ok: false,
    tag: "Rejected · TS2322",
    message:
      '"done" is not part of the Status union. Use "success" or another declared literal instead of widening Status to string.',
    code: `type Status = "idle" | "loading" | "success" | "error";
const status: Status = "done";
// error TS2322: Type '"done"' is not assignable to type 'Status'.`,
  },
  validOrder: {
    valueId: "validOrder",
    ok: true,
    tag: "Type check passed",
    message:
      "The object provides id, customer, status, total and readonly createdAt. The Order contract is satisfied and the optional note may be omitted.",
    code: `const order: Order = {
  id: "o-1042",
  customer: { name: "Alex" },
  status: "loading",
  total: 25,
  createdAt: new Date("2026-01-15T10:00:00Z"),
};
// OK: Order contract satisfied (note is optional).`,
  },
  missingTotal: {
    valueId: "missingTotal",
    ok: false,
    tag: "Rejected · TS2741",
    message:
      "total is required in Order and absent here, so the compiler rejects the fresh object literal and names the missing property.",
    code: `const order: Order = {
  id: "o-1042",
  customer: { name: "Alex" },
  status: "loading",
  createdAt: new Date("2026-01-15T10:00:00Z"),
};
// error TS2741: Property 'total' is missing in type
// '{ id: string; customer: { name: string; }; status: "loading"; createdAt: Date; }'
// but required in type 'Order'.`,
  },
};

export function TsAliasesDemo() {
  const [contract, setContract] = useState<ContractKind>("alias");
  const [seenContracts, setSeenContracts] = useState<ContractKind[]>([]);
  const [valueId, setValueId] = useState<AliasValueId>("loading");
  const [check, setCheck] = useState<AliasCheck | null>(null);
  const [outcomes, setOutcomes] = useState<AliasValueId[]>([]);

  function inspectContract(kind: ContractKind) {
    setContract(kind);
    setSeenContracts((prev) => [...new Set([...prev, kind])]);
  }

  function typeCheck() {
    setCheck(aliasChecks[valueId]);
    setOutcomes((prev) => [...new Set([...prev, valueId])]);
  }

  return (
    <DemoShell
      kind="tsAliases"
      title="Alias & interface contract lab"
      subtitle="Inspect a type alias and an interface, then type-check literals and Order objects against the contracts."
    >
      <div className="authoredFlowCard">
        <strong>Contracts: one union alias, one object interface</strong>
        <div className="authoredChips" role="group" aria-label="Contract to inspect">
          {(["alias", "interface"] as const).map((kind) => (
            <button
              key={kind}
              type="button"
              className={contract === kind ? "selected" : "sub"}
              aria-pressed={contract === kind}
              onClick={() => inspectContract(kind)}
            >
              {kind === "alias" ? "Status alias" : "Order interface"}
            </button>
          ))}
        </div>
        <p className="authoredNote">{contractRole[contract]}</p>
        <pre tabIndex={0}>{contractPreview[contract]}</pre>
      </div>

      <div className="authoredFlowCard">
        <strong>Type-check a value against Status and Order</strong>
        <div className="authoredChips" role="group" aria-label="Value to type-check">
          {aliasValues.map((item) => (
            <button
              key={item.id}
              type="button"
              className={valueId === item.id ? "selected" : "sub"}
              aria-pressed={valueId === item.id}
              onClick={() => {
                setValueId(item.id);
                setCheck(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={typeCheck}>
            Type-check value
          </button>
        </div>
        {check ? (
          <div
            className={
              "authoredJsonResult " +
              (check.ok ? "good" : "bad") +
              " authoredTsResult"
            }
            aria-live="polite"
          >
            <span className="tag">{check.tag}</span>
            <p>{check.message}</p>
            <pre tabIndex={0}>{check.code}</pre>
          </div>
        ) : (
          <small>
            Pick a value and press Type-check value. A status literal is checked
            against Status; an order object is checked against Order.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Inspect both the Status alias and the Order interface",
            done:
              seenContracts.includes("alias") &&
              seenContracts.includes("interface"),
          },
          {
            label: "Type-check the loading literal and see it pass",
            done: outcomes.includes("loading"),
          },
          {
            label: "Type-check the unknown literal done and see TS2322",
            done: outcomes.includes("done"),
          },
          {
            label: "Compare a valid order with one missing total (TS2741)",
            done:
              outcomes.includes("validOrder") &&
              outcomes.includes("missingTotal"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Interface contract lab                                             */
/* ------------------------------------------------------------------ */
type TaskMemberId =
  | "id"
  | "title"
  | "done"
  | "toggle"
  | "dueDate"
  | "typo";

type TaskMemberRow = {
  id: TaskMemberId;
  label: string;
  hint: string;
  tone: "" | "success" | "danger";
};

const taskMemberRows: TaskMemberRow[] = [
  { id: "id", label: "id: string", hint: "required", tone: "success" },
  { id: "title", label: "title: string", hint: "required", tone: "success" },
  { id: "done", label: "done: boolean", hint: "required", tone: "success" },
  { id: "toggle", label: "toggle(): void", hint: "method", tone: "success" },
  { id: "dueDate", label: "dueDate?: Date", hint: "optional", tone: "" },
  { id: "typo", label: "extra typo: titel", hint: "excess", tone: "danger" },
];

const defaultTaskMembers: Record<TaskMemberId, boolean> = {
  id: true,
  title: true,
  done: true,
  toggle: true,
  dueDate: false,
  typo: false,
};

const requiredMembers: { id: TaskMemberId; name: string }[] = [
  { id: "id", name: "id" },
  { id: "title", name: "title" },
  { id: "done", name: "done" },
  { id: "toggle", name: "toggle" },
];

type InterfaceCheck = {
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

function buildInterfaceCheck(
  members: Record<TaskMemberId, boolean>,
): InterfaceCheck {
  const body: string[] = [];
  if (members.id) body.push('  id: "t-1",');
  if (members.title) body.push('  title: "Learn interfaces",');
  if (members.done) body.push("  done: false,");
  if (members.toggle) {
    body.push("  toggle() {");
    body.push("    this.done = !this.done;");
    body.push("  },");
  }
  if (members.dueDate) {
    body.push('  dueDate: new Date("2026-01-20T12:00:00Z"),');
  }
  if (members.typo) body.push('  titel: "Typo",');
  const objectCode = ["const task: Task = {", ...body, "};"].join("\n");

  if (members.typo) {
    return {
      ok: false,
      tag: "Rejected · TS2353",
      message:
        "The fresh object literal has an excess property 'titel'. Rename it to title; do not widen Task to hide a typo.",
      code: `${objectCode}\n// error TS2353: Object literal may only specify known properties,\n// and 'titel' does not exist in type 'Task'.`,
    };
  }

  const missing = requiredMembers.find((member) => !members[member.id]);
  if (missing) {
    return {
      ok: false,
      tag: "Rejected · TS2741",
      message: `TS2741: Property '${missing.name}' is missing in type '{ ... }' but required in type 'Task'.`,
      code: `${objectCode}\n// error TS2741: Property '${missing.name}' is missing in type '{ ... }'\n// but required in type 'Task'.`,
    };
  }

  return {
    ok: true,
    tag: "Type check passed",
    message: members.dueDate
      ? "Task contract satisfied. Every required member is present, dueDate is a valid optional member, and the fresh literal has no excess keys."
      : "Task contract satisfied. Every required member is present and the optional dueDate may be omitted.",
    code: `${objectCode}\n// OK: Task contract satisfied, no excess properties.`,
  };
}

type OptionalMode = "unsafe" | "safe";
type OptionalRun = { mode: OptionalMode; dueDate: boolean };
const DUE_TIMESTAMP = new Date("2026-01-20T12:00:00Z").getTime();

export function TsInterfacesDemo() {
  const [members, setMembers] = useState<Record<TaskMemberId, boolean>>(
    defaultTaskMembers,
  );
  const [check, setCheck] = useState<InterfaceCheck | null>(null);
  const [outcomes, setOutcomes] = useState<
    ("valid" | "missing" | "typo")[]
  >([]);
  const [optionalRun, setOptionalRun] = useState<OptionalRun | null>(null);
  const [optionalModes, setOptionalModes] = useState<OptionalMode[]>([]);

  function toggleMember(id: TaskMemberId) {
    setMembers((prev) => ({ ...prev, [id]: !prev[id] }));
    setCheck(null);
  }

  function runTypeCheck() {
    const next = buildInterfaceCheck(members);
    setCheck(next);
    if (next.ok) {
      setOutcomes((prev) => [...new Set([...prev, "valid"] as const)]);
    } else if (members.typo) {
      setOutcomes((prev) => [...new Set([...prev, "typo"] as const)]);
    } else {
      setOutcomes((prev) => [...new Set([...prev, "missing"] as const)]);
    }
  }

  function runOptional(mode: OptionalMode) {
    setOptionalRun({ mode, dueDate: members.dueDate });
    setOptionalModes((prev) => [...new Set([...prev, mode])]);
  }

  return (
    <DemoShell
      kind="tsInterfaces"
      title="Interface contract lab"
      subtitle="Build a Task object literal from interface members, type-check it for missing or excess keys, and compare unsafe and safe access to an optional dueDate."
    >
      <div className="authoredFlowCard">
        <strong>Object literal members for interface Task</strong>
        <pre tabIndex={0}>{`interface Task {
  id: string;
  title: string;
  done: boolean;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}`}</pre>
        <div className="authoredChecklist" role="group" aria-label="Task members">
          {taskMemberRows.map((row) => (
            <label className="authoredCheckItem" key={row.id}>
              <input
                type="checkbox"
                aria-label={row.label}
                checked={members[row.id]}
                onChange={() => toggleMember(row.id)}
              />
              <span>{row.label}</span>
              <small className={row.tone}>{row.hint}</small>
            </label>
          ))}
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runTypeCheck}>
            Type-check object
          </button>
        </div>
        {check ? (
          <div
            className={
              "authoredJsonResult " +
              (check.ok ? "good" : "bad") +
              " authoredInterfaceResult"
            }
            aria-live="polite"
          >
            <span className="tag">{check.tag}</span>
            <p>{check.message}</p>
            <pre tabIndex={0}>{check.code}</pre>
          </div>
        ) : (
          <small>
            The default object includes every required member. Press Type-check
            object, then remove toggle or add the titel typo and check again.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Accessing the optional dueDate safely</strong>
        <p className="authoredNote">
          The task currently{" "}
          {members.dueDate ? "includes dueDate" : "omits dueDate"}. Under
          strictNullChecks its type is still Date | undefined.
        </p>
        <div className="authoredChips">
          <button
            type="button"
            className="sub"
            onClick={() => runOptional("unsafe")}
          >
            task.dueDate.getTime()
          </button>
          <button
            type="button"
            className="primary"
            onClick={() => runOptional("safe")}
          >
            task.dueDate?.getTime() ?? null
          </button>
        </div>
        {optionalRun ? (
          <div
            className={
              "authoredJsonResult " +
              (optionalRun.mode === "safe" ? "good" : "bad") +
              " authoredOptionalResult"
            }
            aria-live="polite"
          >
            <span className="tag">
              {optionalRun.mode === "safe"
                ? "Compiles and runs"
                : "Rejected · TS18048"}
            </span>
            <p>
              {optionalRun.mode === "unsafe"
                ? "Under strictNullChecks task.dueDate has type Date | undefined, so calling getTime() without a guard is rejected at compile time."
                : optionalRun.dueDate
                  ? `Compiles and runs. This task includes dueDate, so the optional chain calls getTime() and stamp is ${DUE_TIMESTAMP}.`
                  : "Compiles and runs. This task omits dueDate, so the optional chain short-circuits and ?? produces null."}
            </p>
            <pre tabIndex={0}>
              {optionalRun.mode === "unsafe"
                ? `const stamp = task.dueDate.getTime();
// error TS18048: 'task.dueDate' is possibly 'undefined'.`
                : `const stamp = task.dueDate?.getTime() ?? null;
// stamp === ${optionalRun.dueDate ? DUE_TIMESTAMP : "null"}`}
            </pre>
          </div>
        ) : (
          <small>
            Predict what each access does before pressing a button.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Type-check a complete Task object and see it pass",
            done: outcomes.includes("valid"),
          },
          {
            label: "Remove toggle() and see TS2741 name the missing method",
            done: outcomes.includes("missing"),
          },
          {
            label: "Add the titel typo and see TS2353 reject the excess key",
            done: outcomes.includes("typo"),
          },
          {
            label: "Compare task.dueDate.getTime() with the safe optional chain",
            done:
              optionalModes.includes("unsafe") &&
              optionalModes.includes("safe"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Unknown & strict narrowing lab                                     */
/* ------------------------------------------------------------------ */
type NarrowMode = "unknown" | "any";

const narrowingPreview: Record<NarrowMode, string> = {
  unknown: `let value: unknown = "hello";
const size = value.length;`,
  any: `let value: any = "hello";
const size = value.length;`,
};

type NarrowCheck = { mode: NarrowMode; ok: boolean; tag: string; message: string; code: string };

function buildNarrowCheck(mode: NarrowMode): NarrowCheck {
  if (mode === "unknown") {
    return {
      mode,
      ok: false,
      tag: "Rejected · TS18046",
      message:
        "value is unknown, so the compiler allows no property access until you narrow it. Add typeof value === \"string\" (or another guard) before reading length.",
      code: `const size = value.length;
// error TS18046: 'value' is of type 'unknown'.`,
    };
  }
  return {
    mode,
    ok: true,
    tag: "Compiles · unchecked",
    message:
      "value is any, so value.length is allowed with no check. If value were a number at runtime, length would be undefined and later math could produce NaN.",
    code: `const size = value.length; // allowed: value is any
// the compiler performs no check on this property access`,
  };
}

type GuardPresetId = "valid" | "missingTitle" | "titleNumber" | "array" | "null";

const guardPresets: {
  id: GuardPresetId;
  label: string;
  raw: string;
}[] = [
  {
    id: "valid",
    label: "valid task",
    raw: '{"id":"t-1","title":"Learn unknown","done":false}',
  },
  {
    id: "missingTitle",
    label: "missing title",
    raw: '{"id":"t-1","done":false}',
  },
  {
    id: "titleNumber",
    label: "title is number",
    raw: '{"id":"t-1","title":123,"done":false}',
  },
  {
    id: "array",
    label: "JSON array",
    raw: '[{"id":"t-1","title":"Task","done":false}]',
  },
  {
    id: "null",
    label: "JSON null",
    raw: "null",
  },
];

type GuardRun = {
  presetId: GuardPresetId;
  ok: boolean;
  detail: string;
  raw: string;
};

function runIsTaskGuard(raw: string): { ok: boolean; detail: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, detail: "JSON could not be parsed" };
  }
  if (parsed === null) return { ok: false, detail: "value is null" };
  if (Array.isArray(parsed)) {
    return { ok: false, detail: "value is an array, not a plain object" };
  }
  if (typeof parsed !== "object") {
    return { ok: false, detail: "value is not a plain object" };
  }
  const value = parsed as Record<string, unknown>;
  if (typeof value.id !== "string") {
    return {
      ok: false,
      detail:
        "id must be a string" + (value.id === undefined ? " (missing)" : ""),
    };
  }
  if (typeof value.title !== "string") {
    return {
      ok: false,
      detail:
        "title must be a string" +
        (value.title === undefined
          ? " (missing)"
          : ` (got ${typeof value.title})`),
    };
  }
  if (typeof value.done !== "boolean") {
    return { ok: false, detail: "done must be a boolean" };
  }
  return {
    ok: true,
    detail: `Task accepted: title "${value.title}", done ${String(value.done)}`,
  };
}

export function TsUnknownDemo() {
  const [mode, setMode] = useState<NarrowMode>("unknown");
  const [narrowCheck, setNarrowCheck] = useState<NarrowCheck | null>(null);
  const [seenModes, setSeenModes] = useState<NarrowMode[]>([]);
  const [presetId, setPresetId] = useState<GuardPresetId>("valid");
  const [guardRun, setGuardRun] = useState<GuardRun | null>(null);
  const [seenPresets, setSeenPresets] = useState<GuardPresetId[]>([]);

  function checkStatement() {
    setNarrowCheck(buildNarrowCheck(mode));
    setSeenModes((prev) => [...new Set([...prev, mode])]);
  }

  function runGuard() {
    const preset = guardPresets.find((item) => item.id === presetId)!;
    const result = runIsTaskGuard(preset.raw);
    setGuardRun({ presetId, raw: preset.raw, ...result });
    setSeenPresets((prev) => [...new Set([...prev, presetId])]);
  }

  const rejectedPresets = seenPresets.filter((id) => id !== "valid");

  return (
    <DemoShell
      kind="tsUnknown"
      title="Unknown & strict narrowing lab"
      subtitle="Compare value.length on unknown and any, then run an isTask type guard against untrusted JSON payloads."
    >
      <div className="authoredFlowCard">
        <strong>Reading value.length with unknown versus any</strong>
        <div className="authoredChips" role="group" aria-label="Type of value">
          {(["unknown", "any"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={mode === item ? "selected" : "sub"}
              aria-pressed={mode === item}
              onClick={() => {
                setMode(item);
                setNarrowCheck(null);
              }}
            >
              {item === "unknown" ? "unknown (safe)" : "any (unchecked)"}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{narrowingPreview[mode]}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={checkStatement}>
            Check statement
          </button>
        </div>
        {narrowCheck ? (
          <div
            className={
              "authoredJsonResult " +
              (narrowCheck.ok ? "good" : "bad") +
              " authoredNarrowingResult"
            }
            aria-live="polite"
          >
            <span className="tag">{narrowCheck.tag}</span>
            <p>{narrowCheck.message}</p>
            <pre tabIndex={0}>{narrowCheck.code}</pre>
          </div>
        ) : (
          <small>
            Predict whether the compiler accepts value.length for the selected
            type, then press Check statement.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Runtime guard isTask(value: unknown): value is Task</strong>
        <div className="authoredChips" role="group" aria-label="JSON payload">
          {guardPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={presetId === preset.id ? "selected" : "sub"}
              aria-pressed={presetId === preset.id}
              onClick={() => {
                setPresetId(preset.id);
                setGuardRun(null);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>
          {`const parsed: unknown = JSON.parse(raw);
${guardPresets.find((item) => item.id === presetId)!.raw}`}
        </pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runGuard}>
            Run isTask guard
          </button>
        </div>
        {guardRun ? (
          <div
            className={
              "authoredJsonResult " +
              (guardRun.ok ? "good" : "bad") +
              " authoredGuardResult"
            }
            aria-live="polite"
          >
            <span className="tag">
              {guardRun.ok ? "isTask → true" : "isTask → false"}
            </span>
            <p>{guardRun.detail}</p>
            <pre tabIndex={0}>{`${guardRun.raw}
// isTask(parsed) → ${guardRun.ok}`}</pre>
          </div>
        ) : (
          <small>
            Pick a payload and press Run isTask guard to see whether the
            predicate accepts it as a Task.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Check value.length as unknown and see TS18046",
            done: seenModes.includes("unknown"),
          },
          {
            label: "Switch to any and see value.length compile unchecked",
            done: seenModes.includes("any"),
          },
          {
            label: "Run isTask on the valid task payload and see it accepted",
            done: seenPresets.includes("valid"),
          },
          {
            label: "Reject at least two invalid payloads with isTask",
            done: rejectedPresets.length >= 2,
          },
        ]}
      />
    </DemoShell>
  );
}
