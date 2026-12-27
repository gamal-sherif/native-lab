import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Generics & Result wrapper lab                                      */
/* ------------------------------------------------------------------ */
type GenericResult =
  | { ok: true; value: number }
  | { ok: false; error: string };

type KeyId = "title" | "done" | "priority" | "typo";

const keyPresets: { id: KeyId; label: string }[] = [
  { id: "title", label: "title" },
  { id: "done", label: "done" },
  { id: "priority", label: "priority" },
  { id: "typo", label: "titel (typo)" },
];

function formatGenericResult(result: GenericResult): string {
  return result.ok
    ? "Ok(" + String(result.value) + ")"
    : 'Err("' + result.error + '")';
}

type KeyCheck = {
  key: KeyId;
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

const keyChecks: Record<KeyId, KeyCheck> = {
  title: {
    key: "title",
    ok: true,
    tag: "Type check passed",
    message:
      "K is inferred as the literal \"title\", so T[K] resolves to string and the call returns the task title.",
    code: `const value = getProperty(task, "title");
// T = typeof task, K = "title"
// value: string → "Learn generics"`,
  },
  done: {
    key: "done",
    ok: true,
    tag: "Type check passed",
    message:
      "K is inferred as \"done\", so T[K] resolves to boolean. The constraint keeps the key tied to the object.",
    code: `const value = getProperty(task, "done");
// T = typeof task, K = "done"
// value: boolean → false`,
  },
  priority: {
    key: "priority",
    ok: true,
    tag: "Type check passed",
    message:
      "K is inferred as \"priority\", so T[K] resolves to the priority union instead of widening to string.",
    code: `const value = getProperty(task, "priority");
// T = typeof task, K = "priority"
// value: "low" | "normal" | "high" → "high"`,
  },
  typo: {
    key: "typo",
    ok: false,
    tag: "Rejected · TS2345",
    message:
      "titel is not in keyof Task, so the constraint rejects the key before the program runs. Fix the spelling instead of casting the key.",
    code: `getProperty(task, "titel");
// error TS2345: Argument of type '"titel"' is not assignable to
// parameter of type '"id" | "title" | "done" | "priority"'.`,
  },
};

export function TsGenericsDemo() {
  const [result, setResult] = useState<GenericResult>({
    ok: true,
    value: 25,
  });
  const [unwrap, setUnwrap] = useState<{
    value: number;
    source: string;
  } | null>(null);
  const [mappedOk, setMappedOk] = useState(false);
  const [mappedErr, setMappedErr] = useState(false);
  const [key, setKey] = useState<KeyId>("title");
  const [keyCheck, setKeyCheck] = useState<KeyCheck | null>(null);
  const [seenKeys, setSeenKeys] = useState<string[]>([]);

  function chooseResult(next: GenericResult) {
    setResult(next);
    setUnwrap(null);
  }

  function applyMap() {
    if (result.ok) {
      setResult({ ok: true, value: result.value * 2 });
      setUnwrap(null);
      setMappedOk(true);
    } else {
      setMappedErr(true);
    }
  }

  function applyUnwrap() {
    setUnwrap(
      result.ok
        ? { value: result.value, source: "from Ok value" }
        : { value: 0, source: "fallback for Err" },
    );
  }

  function callGetProperty() {
    setKeyCheck(keyChecks[key]);
    setSeenKeys((prev) => [...new Set([...prev, key])]);
  }

  return (
    <DemoShell
      kind="tsGenerics"
      title="Generic Result & keyof lab"
      subtitle="Run map and unwrapOr on Result<number, string> values, then test how K extends keyof T resolves a property key or rejects a typo."
    >
      <div className="authoredFlowCard">
        <strong>Result&lt;number, string&gt; wrapper</strong>
        <div className="authoredChips" role="group" aria-label="Result value">
          <button
            type="button"
            className={result.ok ? "selected" : "sub"}
            aria-pressed={result.ok}
            onClick={() => chooseResult({ ok: true, value: 25 })}
          >
            {"ok(25)"}
          </button>
          <button
            type="button"
            className={!result.ok ? "selected" : "sub"}
            aria-pressed={!result.ok}
            onClick={() =>
              chooseResult({ ok: false, error: "Network down" })
            }
          >
            {'err("Network down")'}
          </button>
        </div>
        <pre tabIndex={0}>{`type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok<U, E>(fn(result.value)) : result;
}`}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={applyMap}>
            {"map(x => x * 2)"}
          </button>
          <button type="button" className="sub" onClick={applyUnwrap}>
            {"unwrapOr(0)"}
          </button>
        </div>
        <div
          className={
            "authoredJsonResult " +
            (result.ok ? "good" : "bad") +
            " authoredGenericsResult"
          }
          aria-live="polite"
        >
          <span className="tag">
            {result.ok ? "Ok branch" : "Err branch"}
          </span>
          <pre tabIndex={0}>{formatGenericResult(result)}</pre>
          <p>
            {result.ok
              ? "ok: true carries value: number. map transforms the value; unwrapOr returns it."
              : "ok: false carries error: string. map leaves the error untouched; unwrapOr returns its fallback."}
          </p>
        </div>
        {unwrap ? (
          <div
            className="authoredFlowResult authoredGenericsUnwrap"
            aria-live="polite"
          >
            <span className="tag">{"unwrapOr(0)"}</span>
            <strong>{unwrap.value}</strong>
            <small>{unwrap.source}</small>
          </div>
        ) : (
          <small>
            Press unwrapOr(0) to see the value for an Ok result or the fallback
            for an Err result.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>{"K extends keyof T: getProperty(task, key)"}</strong>
        <pre tabIndex={0}>{`function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const task = {
  id: "t-1",
  title: "Learn generics",
  done: false,
  priority: "high" as "low" | "normal" | "high",
};`}</pre>
        <div className="authoredChips" role="group" aria-label="Property key">
          {keyPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={key === item.id ? "selected" : "sub"}
              aria-pressed={key === item.id}
              onClick={() => {
                setKey(item.id);
                setKeyCheck(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{`getProperty(task, "${key}")`}</pre>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={callGetProperty}
          >
            Call getProperty
          </button>
        </div>
        {keyCheck ? (
          <div
            className={
              "authoredJsonResult " +
              (keyCheck.ok ? "good" : "bad") +
              " authoredKeyofResult"
            }
            aria-live="polite"
          >
            <span className="tag">{keyCheck.tag}</span>
            <p>{keyCheck.message}</p>
            <pre tabIndex={0}>{keyCheck.code}</pre>
          </div>
        ) : (
          <small>
            Pick a key and call getProperty. Valid keys return their exact
            T[K] type; a misspelled key is rejected by the constraint.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Map an Ok value and see Ok(50)",
            done: mappedOk,
          },
          {
            label: 'Switch to Err("Network down") and keep the error through map',
            done: mappedErr,
          },
          {
            label: 'Call getProperty(task, "title") and read T[K] as string',
            done: seenKeys.includes("title"),
          },
          {
            label: 'Try getProperty(task, "titel") and see TS2345 reject the key',
            done: seenKeys.includes("typo"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* API response & runtime validation lab                              */
/* ------------------------------------------------------------------ */
type ApiMode = "unsafe" | "safe";
type ApiPresetId = "valid" | "missingName" | "nullPayload";

const apiPresets: { id: ApiPresetId; label: string; raw: string }[] = [
  {
    id: "valid",
    label: "valid users",
    raw: '{"users":[{"id":1,"name":"Alex"},{"id":2,"name":"Sara"}]}',
  },
  {
    id: "missingName",
    label: "missing name",
    raw: '{"users":[{"id":1}]}',
  },
  {
    id: "nullPayload",
    label: "null payload",
    raw: "null",
  },
];

type UserDto = { id: number; name: string };

type GuardOutcome =
  | { ok: true; users: UserDto[] }
  | { ok: false; reason: string };

function validateUsersPayload(raw: string): GuardOutcome {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return { ok: false, reason: "Body is not valid JSON" };
  }
  if (
    typeof payload !== "object" ||
    payload === null ||
    Array.isArray(payload)
  ) {
    return { ok: false, reason: "payload must be an object with a users array" };
  }
  const rows = (payload as Record<string, unknown>).users;
  if (!Array.isArray(rows)) {
    return { ok: false, reason: "payload.users must be an array" };
  }
  const users: UserDto[] = [];
  for (let index = 0; index < rows.length; index++) {
    const row: unknown = rows[index];
    if (typeof row !== "object" || row === null || Array.isArray(row)) {
      return { ok: false, reason: `users[${index}] must be an object` };
    }
    const record = row as Record<string, unknown>;
    if (typeof record.id !== "number") {
      return { ok: false, reason: `users[${index}].id must be a number` };
    }
    if (typeof record.name !== "string") {
      return { ok: false, reason: `users[${index}].name must be a string` };
    }
    users.push({ id: record.id, name: record.name });
  }
  return { ok: true, users };
}

type ApiLabResult = {
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

function buildApiLabResult(mode: ApiMode, presetId: ApiPresetId): ApiLabResult {
  const preset = apiPresets.find((item) => item.id === presetId)!;
  if (mode === "safe") {
    const outcome = validateUsersPayload(preset.raw);
    if (outcome.ok) {
      return {
        ok: true,
        tag: "Runtime guard passed",
        message: `Validated payload: ${outcome.users.length} users parsed and every required field checked. First user: ${outcome.users[0].name}.`,
        code: `const payload: unknown = JSON.parse(raw);
// validateUsers(payload) → ok, ${outcome.users.length} users
// first user: "${outcome.users[0].name}"`,
      };
    }
    return {
      ok: false,
      tag: "Rejected at the boundary",
      message: `Invalid response: ${outcome.reason}. No unsafe property access is attempted.`,
      code: `// validateUsers(payload) → { ok: false, reason: "${outcome.reason}" }`,
    };
  }
  if (presetId === "valid") {
    return {
      ok: true,
      tag: "Unsafe cast accepted",
      message:
        "as ApiResponse<User[]> compiles and this payload happens to match. TypeScript still checked nothing at runtime.",
      code: `const data = JSON.parse(raw) as ApiResponse<User[]>;
console.log(data.users[0].name); // "Alex" — luck, not validation`,
    };
  }
  if (presetId === "missingName") {
    return {
      ok: false,
      tag: "Compiles, then fails at use",
      message:
        "as ApiResponse<User[]> compiles, but users[0].name is undefined at runtime. The cast never inspected the field.",
      code: `const data = JSON.parse(raw) as ApiResponse<User[]>;
data.users[0].name.toUpperCase();
// TypeError: Cannot read properties of undefined (reading 'toUpperCase')`,
    };
  }
  return {
    ok: false,
    tag: "Compiles, then fails at use",
    message:
      "as ApiResponse<User[]> compiles, but data is null at runtime and reading data.users throws.",
    code: `const data = JSON.parse(raw) as ApiResponse<User[]>;
data.users;
// TypeError: Cannot read properties of null (reading 'users')`,
  };
}

type EnvelopeStatus = 404 | 500;

type EnvelopeRun = {
  status: EnvelopeStatus;
  code: string;
  message: string;
  payload: string;
};

export function TsApiResponsesDemo() {
  const [mode, setMode] = useState<ApiMode>("safe");
  const [presetId, setPresetId] = useState<ApiPresetId>("valid");
  const [apiResult, setApiResult] = useState<ApiLabResult | null>(null);
  const [seenCases, setSeenCases] = useState<string[]>([]);
  const [envelopeStatus, setEnvelopeStatus] = useState<EnvelopeStatus>(404);
  const [envelopeRun, setEnvelopeRun] = useState<EnvelopeRun | null>(null);
  const [seenErrors, setSeenErrors] = useState<EnvelopeStatus[]>([]);

  const preset = apiPresets.find((item) => item.id === presetId)!;

  function runCheck() {
    setApiResult(buildApiLabResult(mode, presetId));
    setSeenCases((prev) => [...new Set([...prev, `${mode}:${presetId}`])]);
  }

  function buildEnvelope() {
    const code = envelopeStatus === 404 ? "NOT_FOUND" : "SERVER_ERROR";
    const message =
      envelopeStatus === 404
        ? "Users endpoint not found"
        : "Unexpected server error";
    setEnvelopeRun({
      status: envelopeStatus,
      code,
      message,
      payload: `{
  "ok": false,
  "status": ${envelopeStatus},
  "error": { "code": "${code}", "message": "${message}" }
}`,
    });
    setSeenErrors((prev) => [...new Set([...prev, envelopeStatus])]);
  }

  return (
    <DemoShell
      kind="tsApiResponses"
      title="API response & runtime guard lab"
      subtitle="Compare an unchecked as cast with a runtime validator over real JSON payloads, then map HTTP error statuses into typed ApiResponse envelopes."
    >
      <div className="authoredFlowCard">
        <strong>Static cast versus runtime validation</strong>
        <div className="authoredChips" role="group" aria-label="Handling mode">
          {(["unsafe", "safe"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={mode === item ? "selected" : "sub"}
              aria-pressed={mode === item}
              onClick={() => {
                setMode(item);
                setApiResult(null);
              }}
            >
              {item === "unsafe"
                ? "as ApiResponse (unsafe)"
                : "runtime guard (safe)"}
            </button>
          ))}
        </div>
        <div className="authoredChips" role="group" aria-label="JSON payload">
          {apiPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={presetId === item.id ? "selected" : "sub"}
              aria-pressed={presetId === item.id}
              onClick={() => {
                setPresetId(item.id);
                setApiResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>
          {mode === "unsafe"
            ? `const raw = ${preset.raw};
const data = JSON.parse(raw) as ApiResponse<User[]>;`
            : `const raw = ${preset.raw};
const payload: unknown = JSON.parse(raw);
const result = validateUsersPayload(raw);`}
        </pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runCheck}>
            Run response check
          </button>
        </div>
        {apiResult ? (
          <div
            className={
              "authoredJsonResult " +
              (apiResult.ok ? "good" : "bad") +
              " authoredApiResult"
            }
            aria-live="polite"
          >
            <span className="tag">{apiResult.tag}</span>
            <p>{apiResult.message}</p>
            <pre tabIndex={0}>{apiResult.code}</pre>
          </div>
        ) : (
          <small>
            Select the unsafe cast or the runtime guard, choose a JSON payload,
            then press Run response check.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>HTTP status to typed ApiResponse&lt;never&gt;</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="HTTP error status"
        >
          {([404, 500] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={envelopeStatus === item ? "selected" : "sub"}
              aria-pressed={envelopeStatus === item}
              onClick={() => {
                setEnvelopeStatus(item);
                setEnvelopeRun(null);
              }}
            >
              {item === 404 ? "404 Not found" : "500 Server error"}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={buildEnvelope}>
            Build ApiResponse
          </button>
        </div>
        {envelopeRun ? (
          <div
            className="authoredJsonResult authoredEnvelopeResult"
            aria-live="polite"
          >
            <span className="tag">
              {`ok: false · ${envelopeRun.status} ${envelopeRun.code}`}
            </span>
            <p>
              HTTP {envelopeRun.status} becomes a typed error value. Callers
              must check ok before reading data; the status and code travel
              together.
            </p>
            <pre tabIndex={0}>{envelopeRun.payload}</pre>
          </div>
        ) : (
          <small>
            Pick 404 or 500 and build the envelope to see the typed error
            branch.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Validate the valid users payload and see it accepted",
            done: seenCases.includes("safe:valid"),
          },
          {
            label:
              "Validate a missing-name payload and see the guard reject it",
            done: seenCases.includes("safe:missingName"),
          },
          {
            label:
              "Run the unsafe cast on the null payload and see the failure at use time",
            done: seenCases.includes("unsafe:nullPayload"),
          },
          {
            label: "Map both 404 and 500 into typed error envelopes",
            done: seenErrors.includes(404) && seenErrors.includes(500),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Utility types & TaskPatch lab                                      */
/* ------------------------------------------------------------------ */
type PatchFieldId =
  | "title"
  | "done"
  | "priority"
  | "dueDate"
  | "id"
  | "createdAt"
  | "typo";

const patchFields: {
  id: PatchFieldId;
  label: string;
  hint: string;
  tone: "" | "success" | "danger";
}[] = [
  { id: "title", label: "title", hint: "editable", tone: "success" },
  { id: "done", label: "done", hint: "editable", tone: "success" },
  { id: "priority", label: "priority", hint: "editable", tone: "success" },
  { id: "dueDate", label: "dueDate", hint: "editable", tone: "success" },
  { id: "id", label: "id", hint: "protected", tone: "danger" },
  { id: "createdAt", label: "createdAt", hint: "protected", tone: "danger" },
  { id: "typo", label: "titel (typo)", hint: "excess", tone: "danger" },
];

const emptyPatchFields: Record<PatchFieldId, boolean> = {
  title: false,
  done: false,
  priority: false,
  dueDate: false,
  id: false,
  createdAt: false,
  typo: false,
};

type PatchResult = {
  tone: "valid" | "empty" | "protected" | "typo";
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

function buildPatchResult(
  checked: Record<PatchFieldId, boolean>,
): PatchResult {
  const lines: string[] = [];
  if (checked.title) lines.push('  title: "Learn TaskPatch",');
  if (checked.done) lines.push("  done: true,");
  if (checked.priority) lines.push('  priority: "high",');
  if (checked.dueDate) {
    lines.push('  dueDate: new Date("2026-01-20T12:00:00Z"),');
  }
  if (checked.id) lines.push('  id: "t-999",');
  if (checked.createdAt) {
    lines.push('  createdAt: new Date("2026-01-16T09:00:00Z"),');
  }
  if (checked.typo) lines.push('  titel: "Typo",');
  const literal =
    lines.length > 0
      ? ["const patch: TaskPatch = {", ...lines, "};"].join("\n")
      : "const patch: TaskPatch = {};";

  if (checked.typo) {
    return {
      tone: "typo",
      ok: false,
      tag: "Rejected · TS2353",
      message:
        "Object literal may only specify known properties, and 'titel' does not exist in type 'TaskPatch'. Fix the spelling to title.",
      code: `${literal}\n// error TS2353: Object literal may only specify known properties,\n// and 'titel' does not exist in type 'TaskPatch'.`,
    };
  }
  const protectedKey = checked.id
    ? "id"
    : checked.createdAt
      ? "createdAt"
      : null;
  if (protectedKey) {
    return {
      tone: "protected",
      ok: false,
      tag: "Rejected · TS2353",
      message: `'${protectedKey}' is omitted from TaskPatch, so a fresh object literal containing it fails excess property checking.`,
      code: `${literal}\n// error TS2353: Object literal may only specify known properties,\n// and '${protectedKey}' does not exist in type 'TaskPatch'.`,
    };
  }
  if (lines.length === 0) {
    return {
      tone: "empty",
      ok: true,
      tag: "Empty patch accepted",
      message:
        "Partial makes every TaskPatch field optional, so {} is a valid patch. Applying it returns the original values unchanged.",
      code: `const patch: TaskPatch = {};
const next = applyTaskPatch(task, patch);
// OK: title="Learn utility types", done=false, priority="normal"`,
    };
  }
  const title = checked.title ? "Learn TaskPatch" : "Learn utility types";
  const done = checked.done ? "true" : "false";
  const priority = checked.priority ? "high" : "normal";
  const dueDate = checked.dueDate ? "2026-01-20" : "none";
  return {
    tone: "valid",
    ok: true,
    tag: "Patch accepted",
    message: `TaskPatch accepted. Protected fields are absent and every supplied field has the right type. Result: title = "${title}", done = ${done}, priority = "${priority}", dueDate = ${dueDate}.`,
    code: `${literal}\n// OK: TaskPatch satisfied\n// Resulting task: title="${title}", done=${done}, priority="${priority}", dueDate=${dueDate}`,
  };
}

type FormPreset = "complete" | "withoutDueDate" | "missingTitle";

const formPresets: { id: FormPreset; label: string }[] = [
  { id: "complete", label: "complete form" },
  { id: "withoutDueDate", label: "without dueDate" },
  { id: "missingTitle", label: "missing title" },
];

type FormResult = {
  outcome: "valid" | "missing";
  ok: boolean;
  tag: string;
  message: string;
  code: string;
};

function buildFormResult(preset: FormPreset): FormResult {
  if (preset === "missingTitle") {
    return {
      outcome: "missing",
      ok: false,
      tag: "Rejected · TS2741",
      message:
        "TS2741: Property 'title' is missing in type '{ priority: \"high\"; dueDate: Date; }' but required in type 'TaskForm'.",
      code: `const form: TaskForm = {
  priority: "high",
  dueDate: new Date("2026-01-20T12:00:00Z"),
};
// error TS2741: Property 'title' is missing ... but required in type 'TaskForm'.`,
    };
  }
  if (preset === "withoutDueDate") {
    return {
      outcome: "valid",
      ok: true,
      tag: "Type check passed",
      message:
        "Valid: dueDate is optional in TaskForm because it is wrapped in Partial<Pick<Task, \"dueDate\">>. Only title and priority are required.",
      code: `const form: TaskForm = {
  title: "Plan sprint",
  priority: "high",
};
// OK: Required applies only to title and priority; dueDate stays optional.`,
    };
  }
  return {
    outcome: "valid",
    ok: true,
    tag: "Type check passed",
    message:
      "All required TaskForm fields are present: title and priority. dueDate stays optional, so both complete and due-date-free forms are accepted.",
    code: `const form: TaskForm = {
  title: "Plan sprint",
  priority: "high",
  dueDate: new Date("2026-01-20T12:00:00Z"),
};
// OK: title and priority are required; dueDate is optional.`,
  };
}

export function TsUtilityTypesDemo() {
  const [checked, setChecked] =
    useState<Record<PatchFieldId, boolean>>(emptyPatchFields);
  const [patchResult, setPatchResult] = useState<PatchResult | null>(null);
  const [seenOutcomes, setSeenOutcomes] = useState<string[]>([]);
  const [formPreset, setFormPreset] = useState<FormPreset>("complete");
  const [formResult, setFormResult] = useState<FormResult | null>(null);
  const [seenForm, setSeenForm] = useState<string[]>([]);

  function toggleField(id: PatchFieldId) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    setPatchResult(null);
  }

  function clearPatch() {
    setChecked(emptyPatchFields);
    setPatchResult(null);
  }

  function applyPatch() {
    const next = buildPatchResult(checked);
    setPatchResult(next);
    setSeenOutcomes((prev) => [...new Set([...prev, next.tone])]);
  }

  function checkForm() {
    const next = buildFormResult(formPreset);
    setFormResult(next);
    setSeenForm((prev) => [...new Set([...prev, next.outcome])]);
  }

  return (
    <DemoShell
      kind="tsUtilityTypes"
      title="Utility types patch lab"
      subtitle="Compose TaskPatch = Partial<Omit<Task, 'id' | 'createdAt'>>, test empty, valid and forbidden fields, then compare it with a selectively Required form."
    >
      <div className="authoredFlowCard">
        <strong>Compose TaskPatch from Task</strong>
        <pre tabIndex={0}>{`interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;
// editable & optional: title, done, priority, dueDate`}</pre>
        <div
          className="authoredChecklist"
          role="group"
          aria-label="TaskPatch fields"
        >
          {patchFields.map((row) => (
            <label className="authoredCheckItem" key={row.id}>
              <input
                type="checkbox"
                aria-label={row.label}
                checked={checked[row.id]}
                onChange={() => toggleField(row.id)}
              />
              <span>{row.label}</span>
              <small className={row.tone}>{row.hint}</small>
            </label>
          ))}
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={applyPatch}>
            Apply TaskPatch
          </button>
          <button type="button" className="sub" onClick={clearPatch}>
            Clear patch
          </button>
        </div>
        {patchResult ? (
          <div
            className={
              "authoredJsonResult " +
              (patchResult.ok ? "good" : "bad") +
              " authoredPatchResult"
            }
            aria-live="polite"
          >
            <span className="tag">{patchResult.tag}</span>
            <p>{patchResult.message}</p>
            <pre tabIndex={0}>{patchResult.code}</pre>
          </div>
        ) : (
          <small>
            Check fields and press Apply TaskPatch. Empty patches are valid;
            protected fields and titel are rejected at compile time.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Required only where needed: TaskForm</strong>
        <pre tabIndex={0}>{`type TaskForm =
  Required<Pick<Task, "title" | "priority">> &
  Partial<Pick<Task, "dueDate">>;`}</pre>
        <div
          className="authoredChips"
          role="group"
          aria-label="Form preset"
        >
          {formPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={formPreset === item.id ? "selected" : "sub"}
              aria-pressed={formPreset === item.id}
              onClick={() => {
                setFormPreset(item.id);
                setFormResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={checkForm}>
            Check Required form
          </button>
        </div>
        {formResult ? (
          <div
            className={
              "authoredJsonResult " +
              (formResult.ok ? "good" : "bad") +
              " authoredRequiredResult"
            }
            aria-live="polite"
          >
            <span className="tag">{formResult.tag}</span>
            <p>{formResult.message}</p>
            <pre tabIndex={0}>{formResult.code}</pre>
          </div>
        ) : (
          <small>
            Pick a form value and press Check Required form. Compare a missing
            title with a form that simply omits the optional due date.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Apply a patch with title and done",
            done: seenOutcomes.includes("valid"),
          },
          {
            label: "Apply an empty patch and see Partial accept {}",
            done: seenOutcomes.includes("empty"),
          },
          {
            label: "Try to patch id or createdAt and see TS2353 reject it",
            done: seenOutcomes.includes("protected"),
          },
          {
            label: "Add the titel typo and see TS2353 reject it",
            done: seenOutcomes.includes("typo"),
          },
          {
            label: "Compare a valid Required form with one missing title (TS2741)",
            done: seenForm.includes("valid") && seenForm.includes("missing"),
          },
        ]}
      />
    </DemoShell>
  );
}
