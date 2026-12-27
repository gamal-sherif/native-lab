import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* try / catch / finally lab                                           */
/* ------------------------------------------------------------------ */
type ErrorTone = "log" | "good" | "bad" | "result";

type ErrorLine = { tone: ErrorTone; text: string };

type FinallySnippet = {
  id: string;
  label: string;
  code: string;
  steps: ErrorLine[];
  note: string;
};

const finallySnippets: FinallySnippet[] = [
  {
    id: "return-try",
    label: "Return in try",
    code: `function run() {
  try {
    console.log("A");
    return "from try";
  } catch {
    console.log("B");
    return "from catch";
  } finally {
    console.log("C");
  }
}
console.log(run());`,
    steps: [
      { tone: "log", text: "A" },
      { tone: "good", text: "C" },
      { tone: "result", text: "from try" },
    ],
    note: "finally logs C before the pending return value from try is delivered to the caller.",
  },
  {
    id: "throw-caught",
    label: "Throw is caught",
    code: `try {
  console.log("A");
  throw new Error("boom");
} catch (error) {
  console.log("B", error.message);
} finally {
  console.log("C");
}`,
    steps: [
      { tone: "log", text: "A" },
      { tone: "good", text: "B boom" },
      { tone: "good", text: "C" },
    ],
    note: "throw skips the rest of try, catch handles boom and finally still cleans up.",
  },
  {
    id: "unawaited",
    label: "Un-awaited rejection",
    code: `async function fail() {
  throw new Error("network down");
}
try {
  fail(); // no await or return
} catch {
  console.log("never runs");
}
console.log("try finished");`,
    steps: [
      { tone: "log", text: "fail() called without await" },
      { tone: "log", text: "try finished" },
      { tone: "bad", text: "catch: never runs" },
      { tone: "bad", text: "Unhandled rejection: network down" },
    ],
    note: "Without await the promise detaches from try, so catch never sees the rejection and Node reports an unhandled rejection.",
  },
  {
    id: "return-finally",
    label: "Return in finally",
    code: `function getValue() {
  try {
    return 1;
  } finally {
    return 2;
  }
}
console.log(getValue());`,
    steps: [
      { tone: "log", text: "try returns 1 (pending)" },
      { tone: "bad", text: "finally returns 2 → overrides" },
      { tone: "result", text: "result: 2 (thrown errors would be swallowed too)" },
    ],
    note: "A return inside finally replaces the pending result and can hide errors. Keep finally for cleanup only.",
  },
];

type LoadOutcome = "resolve" | "reject";
type CleanupPlace = "finally" | "after";

type LoadRun = {
  outcome: LoadOutcome;
  cleanup: CleanupPlace;
  lines: ErrorLine[];
  loading: boolean;
  status: string;
  note: string;
};

function loadPreview(outcome: LoadOutcome, cleanup: CleanupPlace) {
  return `async function load() {
  loading = true; // task will ${outcome}
  try {
    const profile = await loadProfile();
    show(profile);${
      cleanup === "after"
        ? "\n    loading = false; // skipped when loadProfile rejects"
        : ""
    }
  } catch (error) {
    showError(error.message);${
      cleanup === "after"
        ? "\n    // loading is never cleared on this path"
        : ""
    }
  }${cleanup === "finally" ? "\n  finally {\n    loading = false; // always runs\n  }" : ""}
}`;
}

export function JsErrorsDemo() {
  const [outcome, setOutcome] = useState<LoadOutcome>("resolve");
  const [cleanup, setCleanup] = useState<CleanupPlace>("finally");
  const [loadRun, setLoadRun] = useState<LoadRun | null>(null);
  const [seenLoads, setSeenLoads] = useState<string[]>([]);
  const [activeSnippet, setActiveSnippet] = useState(0);
  const [revealedSnippets, setRevealedSnippets] = useState<number[]>([]);
  const snippet = finallySnippets[activeSnippet];
  const snippetShown = revealedSnippets.includes(activeSnippet);

  function runLoad() {
    const lines: ErrorLine[] = [
      { tone: "log", text: "loading = true" },
      { tone: "log", text: "try: await loadProfile()" },
    ];
    let loading = false;
    let status: string;
    let note: string;
    if (outcome === "resolve") {
      lines.push({ tone: "good", text: "try: resolved { name: 'Alex' }" });
      if (cleanup === "finally") {
        lines.push({ tone: "good", text: "finally: loading = false" });
        note = "finally runs after the try block succeeds, so loading is cleared.";
      } else {
        lines.push({ tone: "good", text: "after try: loading = false" });
        note = "This path looks fine on success; the difference appears when the request rejects.";
      }
      status = "profile loaded";
    } else {
      lines.push({ tone: "bad", text: "try: rejected Error('Network down')" });
      lines.push({ tone: "good", text: "catch: show error state" });
      if (cleanup === "finally") {
        lines.push({ tone: "good", text: "finally: loading = false" });
        status = "error shown, loading cleared";
        note = "finally runs after catch, so the spinner stops even when loading fails.";
      } else {
        lines.push({ tone: "bad", text: "loading never cleared" });
        loading = true;
        status = "error shown, spinner stuck";
        note = "Cleanup placed after the successful await never runs when the request rejects, so loading stays true forever.";
      }
    }
    setLoadRun({ outcome, cleanup, lines, loading, status, note });
    setSeenLoads((prev) => [
      ...new Set([...prev, outcome + "-" + cleanup]),
    ]);
  }

  function runSnippet() {
    setRevealedSnippets((prev) => [...new Set([...prev, activeSnippet])]);
  }

  return (
    <DemoShell
      kind="jsErrors"
      title="try / catch / finally lab"
      subtitle="Toggle task outcome and cleanup placement to see how a spinner gets stuck, then step through try/return/finally ordering and un-awaited rejections."
    >
      <div className="authoredFlowCard">
        <strong>Async load: cleanup in finally vs after success</strong>
        <div className="authoredChips" role="group" aria-label="Task outcome">
          {(["resolve", "reject"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={outcome === item ? "selected" : "sub"}
              aria-pressed={outcome === item}
              onClick={() => setOutcome(item)}
            >
              {item === "resolve" ? "Task resolves" : "Task rejects"}
            </button>
          ))}
        </div>
        <div className="authoredChips" role="group" aria-label="Cleanup placement">
          {(["finally", "after"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={cleanup === item ? "selected" : "sub"}
              aria-pressed={cleanup === item}
              onClick={() => setCleanup(item)}
            >
              {item === "finally"
                ? "Clear loading in finally"
                : "Clear loading after success"}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{loadPreview(outcome, cleanup)}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runLoad}>
            Run load
          </button>
        </div>
        {loadRun ? (
          <div className="authoredErrorRun" aria-live="polite">
            <div className="authoredBindings">
              <div
                className={
                  "authoredBinding " + (loadRun.loading ? "missing" : "override")
                }
              >
                <small>loading</small>
                <strong>{String(loadRun.loading)}</strong>
              </div>
              <div
                className={
                  "authoredBinding " + (loadRun.loading ? "missing" : "override")
                }
              >
                <small>status</small>
                <strong>{loadRun.status}</strong>
              </div>
            </div>
            <ol className="authoredErrorLog">
              {loadRun.lines.map((line) => (
                <li key={line.text} className={line.tone}>
                  <code>{line.text}</code>
                </li>
              ))}
            </ol>
            <p className="authoredNote">{loadRun.note}</p>
          </div>
        ) : (
          <small>
            Predict whether loading ends false or true for this combination,
            then press Run load.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Finally &amp; return order explorer</strong>
        <div className="authoredChips" role="group" aria-label="Finally snippets">
          {finallySnippets.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={activeSnippet === index ? "selected" : "sub"}
              aria-pressed={activeSnippet === index}
              onClick={() => setActiveSnippet(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{snippet.code}</pre>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runSnippet}>
            Run snippet
          </button>
        </div>
        {snippetShown ? (
          <div className="authoredFinallyResult" aria-live="polite">
            <ol className="authoredFinallyLog">
              {snippet.steps.map((step, index) => (
                <li key={step.text} className={step.tone}>
                  <code>
                    {index + 1}. {step.text}
                  </code>
                </li>
              ))}
            </ol>
            <p className="authoredNote">{snippet.note}</p>
          </div>
        ) : (
          <small>
            Predict the output order first, especially where finally prints
            relative to a returned value.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Run a successful load with cleanup in finally",
            done: seenLoads.includes("resolve-finally"),
          },
          {
            label: "Run a rejected load and see loading cleared in finally",
            done: seenLoads.includes("reject-finally"),
          },
          {
            label: "Switch to after-success cleanup and see loading stuck after rejection",
            done: seenLoads.includes("reject-after"),
          },
          {
            label: "Run the Throw is caught snippet and see catch then finally",
            done: revealedSnippets.includes(1),
          },
          {
            label: "See an un-awaited rejection escape catch",
            done: revealedSnippets.includes(2),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Set & Map explorer lab                                              */
/* ------------------------------------------------------------------ */
type SetValue = string | number;

const setPresets: {
  id: string;
  label: string;
  values: SetValue[];
  queries: { label: string; value: SetValue }[];
}[] = [
  {
    id: "duplicate",
    label: "Duplicate IDs",
    values: ["a1", "b2", "a1", "c3", "b2"],
    queries: [
      { label: 'has("a1")', value: "a1" },
      { label: 'has("z9")', value: "z9" },
    ],
  },
  {
    id: "mixed",
    label: "Mixed types",
    values: ["1", 1, "2", 2, 1, "1"],
    queries: [
      { label: 'has("1")', value: "1" },
      { label: "has(1)", value: 1 },
      { label: 'has("z9")', value: "z9" },
    ],
  },
  {
    id: "empty",
    label: "Empty list",
    values: [],
    queries: [{ label: 'has("a1")', value: "a1" }],
  },
];

const mapRecords = [
  { id: "u1", name: "Alex" },
  { id: "u2", name: "Sara" },
  { id: "u3", name: "Omar" },
];
const mapIndex = new Map(mapRecords.map((record) => [record.id, record]));
const keyA = { id: 1 };
const identityMap = new Map<object, string>([[keyA, "A"]]);

export function JsSetsMapsDemo() {
  const [setPresetId, setSetPresetId] = useState("duplicate");
  const [visitedPresets, setVisitedPresets] = useState<string[]>(["duplicate"]);
  const [setQuery, setSetQuery] = useState<{
    label: string;
    value: SetValue;
  } | null>(null);
  const [hasTrue, setHasTrue] = useState(false);
  const [hasFalse, setHasFalse] = useState(false);
  const [lookupKey, setLookupKey] = useState<string | null>(null);
  const [lookupFound, setLookupFound] = useState(false);
  const [lookupMissing, setLookupMissing] = useState(false);
  const [keyCheck, setKeyCheck] = useState<"same" | "fresh" | null>(null);
  const [checkedSame, setCheckedSame] = useState(false);
  const [checkedFresh, setCheckedFresh] = useState(false);

  const preset = setPresets.find((item) => item.id === setPresetId)!;
  const activeSet = new Set<SetValue>(preset.values);
  const unique = [...activeSet];
  const lookupRecord = lookupKey ? mapIndex.get(lookupKey) : undefined;
  const keyResult = keyCheck
    ? identityMap.get(keyCheck === "same" ? keyA : { id: 1 })
    : undefined;

  return (
    <DemoShell
      kind="jsSetsMaps"
      title="Set & Map explorer lab"
      subtitle="Deduplicate ID lists with a real Set, test membership on numbers versus strings, then index records and compare object keys in a real Map."
    >
      <div className="authoredFlowCard">
        <strong>Set: dedupe and membership</strong>
        <div className="authoredChips" role="group" aria-label="Set input presets">
          {setPresets.map((item) => (
            <button
              key={item.id}
              type="button"
              className={setPresetId === item.id ? "selected" : "sub"}
              aria-pressed={setPresetId === item.id}
              onClick={() => {
                setSetPresetId(item.id);
                setVisitedPresets((prev) => [...new Set([...prev, item.id])]);
                setSetQuery(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{`const ids = ${JSON.stringify(preset.values)};
const unique = [...new Set(ids)];
// ${unique.length} unique from ${preset.values.length} inputs`}</pre>
        <div className="authoredSetResult" aria-live="polite">
          <small>
            {unique.length} unique from {preset.values.length} inputs
          </small>
          <div className="authoredBindings">
            {unique.length > 0 ? (
              unique.map((value, index) => (
                <div
                  key={JSON.stringify(value)}
                  className="authoredBinding"
                >
                  <small>unique[{index}]</small>
                  <strong>{JSON.stringify(value)}</strong>
                </div>
              ))
            ) : (
              <div className="authoredBinding missing">
                <small>unique</small>
                <strong>[]</strong>
              </div>
            )}
          </div>
        </div>
        <small>Try Set.has on the active input:</small>
        <div className="authoredChips" role="group" aria-label="Set membership queries">
          {preset.queries.map((query) => (
            <button
              key={query.label}
              type="button"
              className={setQuery?.label === query.label ? "selected" : "sub"}
              aria-pressed={setQuery?.label === query.label}
              onClick={() => {
                setSetQuery({ label: query.label, value: query.value });
                if (activeSet.has(query.value)) setHasTrue(true);
                else setHasFalse(true);
              }}
            >
              {query.label}
            </button>
          ))}
        </div>
        {setQuery && (
          <div
            className="authoredTypeResult authoredSetQueryResult"
            aria-live="polite"
          >
            <div className="authoredTypeRow">
              <code>{setQuery.label}</code>
              <span>=</span>
              <strong>{String(activeSet.has(setQuery.value))}</strong>
            </div>
            <p>
              {activeSet.has(setQuery.value)
                ? "Found: SameValueZero matches primitives by value, so 1 and \"1\" stay distinct."
                : "Missing key: has returns false without throwing."}
            </p>
          </div>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Map: key identity and id index</strong>
        <pre tabIndex={0}>{`const records = [
  { id: "u1", name: "Alex" },
  { id: "u2", name: "Sara" },
  { id: "u3", name: "Omar" },
];
const byId = new Map(records.map((record) => [record.id, record]));
byId.get("u1"); // { id: "u1", name: "Alex" }
byId.get("u9"); // undefined`}</pre>
        <div className="authoredChips" role="group" aria-label="Map lookups">
          {["u1", "u2", "u9"].map((key) => (
            <button
              key={key}
              type="button"
              className={lookupKey === key ? "selected" : "sub"}
              aria-pressed={lookupKey === key}
              onClick={() => {
                setLookupKey(key);
                if (mapIndex.has(key)) setLookupFound(true);
                else setLookupMissing(true);
              }}
            >
              get(&quot;{key}&quot;)
            </button>
          ))}
        </div>
        {lookupKey && (
          <div
            className="authoredTypeResult authoredMapLookup"
            aria-live="polite"
          >
            <div className="authoredTypeRow">
              <code>byId.get(&quot;{lookupKey}&quot;)</code>
              <span>=</span>
              <strong>
                {lookupRecord ? JSON.stringify(lookupRecord) : "undefined"}
              </strong>
            </div>
            <p>
              {lookupRecord
                ? "Found: Map returns the record stored under this exact string key."
                : "Not found: get returns undefined, so check has(key) when undefined could be a real value."}
            </p>
          </div>
        )}

        <small>
          Object keys are compared by reference, not by matching contents:
        </small>
        <pre tabIndex={0}>{`const keyA = { id: 1 };
const identity = new Map([[keyA, "A"]]);
identity.get(keyA);        // "A" (same reference)
identity.get({ id: 1 });   // undefined (new object literal)`}</pre>
        <div className="authoredChips" role="group" aria-label="Map key identity checks">
          <button
            type="button"
            className={keyCheck === "same" ? "selected" : "sub"}
            aria-pressed={keyCheck === "same"}
            onClick={() => {
              setKeyCheck("same");
              setCheckedSame(true);
            }}
          >
            map.get(keyA)
          </button>
          <button
            type="button"
            className={keyCheck === "fresh" ? "selected" : "sub"}
            aria-pressed={keyCheck === "fresh"}
            onClick={() => {
              setKeyCheck("fresh");
              setCheckedFresh(true);
            }}
          >
            map.get({"{"} id: 1 {"}"})
          </button>
        </div>
        {keyCheck && (
          <div
            className="authoredTypeResult authoredMapKeyResult"
            aria-live="polite"
          >
            <div className="authoredTypeRow">
              <code>
                {keyCheck === "same"
                  ? "identity.get(keyA)"
                  : "identity.get({ id: 1 })"}
              </code>
              <span>=</span>
              <strong>
                {keyResult === undefined
                  ? "undefined"
                  : JSON.stringify(keyResult)}
              </strong>
            </div>
            <p>
              {keyCheck === "same"
                ? "Found: keyA is the same object reference that was stored in the Map."
                : "Not found: the fresh object literal has identical fields but a different reference."}
            </p>
          </div>
        )}
      </div>

      <MissionList
        items={[
          {
            label: 'Inspect the mixed dedupe: "1" and 1 both survive as separate values',
            done: visitedPresets.includes("mixed"),
          },
          {
            label: "Test Set.has on a present and an absent value",
            done: hasTrue && hasFalse,
          },
          {
            label: "Look up an existing id and a missing id in the Map index",
            done: lookupFound && lookupMissing,
          },
          {
            label: "Compare map.get(keyA) with map.get({ id: 1 })",
            done: checkedSame && checkedFresh,
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Dates & Intl formatting lab                                         */
/* ------------------------------------------------------------------ */
type DateLocale = "en-US" | "ar-EG" | "fr-FR";
type DateZone = "UTC" | "America/New_York" | "Africa/Cairo" | "Asia/Tokyo";
type DateStyleName = "medium" | "long" | "full";

const dateLocales: DateLocale[] = ["en-US", "ar-EG", "fr-FR"];
const dateZones: DateZone[] = [
  "UTC",
  "America/New_York",
  "Africa/Cairo",
  "Asia/Tokyo",
];
const dateStyles: DateStyleName[] = ["medium", "long", "full"];
const instantIso = "2026-01-15T22:30:00.000Z";
const instantDate = new Date(instantIso);
const birthdayDate = new Date("2026-01-15");

export function JsDatesDemo() {
  const [locale, setLocale] = useState<DateLocale>("en-US");
  const [timeZone, setTimeZone] = useState<DateZone>("UTC");
  const [dateStyle, setDateStyle] = useState<DateStyleName>("medium");
  const [visitedLocales, setVisitedLocales] = useState<string[]>(["en-US"]);
  const [visitedZones, setVisitedZones] = useState<string[]>(["UTC"]);
  const [birthdayZone, setBirthdayZone] = useState<
    "UTC" | "America/New_York"
  >("UTC");
  const [birthdaySeen, setBirthdaySeen] = useState<string[]>(["UTC"]);

  const formatted = new Intl.DateTimeFormat(locale, {
    dateStyle,
    timeStyle: "short",
    timeZone,
  }).format(instantDate);
  const birthdayText = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: birthdayZone,
  }).format(birthdayDate);

  return (
    <DemoShell
      kind="jsDates"
      title="Dates & Intl formatting lab"
      subtitle="Format one real UTC instant with the browser's Intl.DateTimeFormat across locales, time zones and styles, then see how a date-only birthday shifts."
    >
      <div className="authoredFlowCard">
        <strong>One instant, many locales and zones</strong>
        <div className="authoredChips" role="group" aria-label="Locale">
          {dateLocales.map((item) => (
            <button
              key={item}
              type="button"
              className={locale === item ? "selected" : "sub"}
              aria-pressed={locale === item}
              onClick={() => {
                setLocale(item);
                setVisitedLocales((prev) => [...new Set([...prev, item])]);
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="authoredChips" role="group" aria-label="Time zone">
          {dateZones.map((item) => (
            <button
              key={item}
              type="button"
              className={timeZone === item ? "selected" : "sub"}
              aria-pressed={timeZone === item}
              onClick={() => {
                setTimeZone(item);
                setVisitedZones((prev) => [...new Set([...prev, item])]);
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="authoredChips" role="group" aria-label="Date style">
          {dateStyles.map((item) => (
            <button
              key={item}
              type="button"
              className={dateStyle === item ? "selected" : "sub"}
              aria-pressed={dateStyle === item}
              onClick={() => setDateStyle(item)}
            >
              Style: {item}
            </button>
          ))}
        </div>
        <div className="authoredDateDisplay">
          <small>Formatted by your browser&apos;s real Intl.DateTimeFormat</small>
          <strong className="authoredDateOutput" dir="auto">
            {formatted}
          </strong>
          <span className="authoredDateMeta">
            {instantIso} · {locale} · {timeZone} · {dateStyle}
          </span>
        </div>
        <pre tabIndex={0}>{`const instant = new Date("${instantIso}");
new Intl.DateTimeFormat("${locale}", {
  dateStyle: "${dateStyle}",
  timeStyle: "short",
  timeZone: "${timeZone}",
}).format(instant);`}</pre>
        <small>
          The instant never changes. Locale, time zone and style only change the
          text that Intl produces. Exact digits and separators can vary slightly
          by browser ICU data.
        </small>
      </div>

      <div className="authoredFlowCard">
        <strong>Date-only birthday: why the day can shift</strong>
        <div className="authoredChips" role="group" aria-label="Birthday formatting zone">
          <button
            type="button"
            className={birthdayZone === "UTC" ? "selected" : "sub"}
            aria-pressed={birthdayZone === "UTC"}
            onClick={() => {
              setBirthdayZone("UTC");
              setBirthdaySeen((prev) => [...new Set([...prev, "UTC"])]);
            }}
          >
            Birthday in UTC
          </button>
          <button
            type="button"
            className={birthdayZone === "America/New_York" ? "selected" : "sub"}
            aria-pressed={birthdayZone === "America/New_York"}
            onClick={() => {
              setBirthdayZone("America/New_York");
              setBirthdaySeen((prev) => [
                ...new Set([...prev, "America/New_York"]),
              ]);
            }}
          >
            Birthday in New York
          </button>
        </div>
        <pre tabIndex={0}>{`const birthday = new Date("2026-01-15"); // 2026-01-15T00:00:00.000Z
new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "${birthdayZone}",
}).format(birthday);`}</pre>
        <div
          className="authoredTypeResult authoredBirthdayResult"
          aria-live="polite"
        >
          <div className="authoredTypeRow">
            <code>timeZone: &quot;{birthdayZone}&quot;</code>
            <span>→</span>
            <strong dir="auto">{birthdayText}</strong>
          </div>
          <p>
            {birthdayZone === "UTC"
              ? "A date-only ISO string parses as UTC midnight, so formatting in UTC keeps January 15 for every user."
              : "UTC midnight is still the previous evening in New York (UTC-5 in January), so the displayed day becomes January 14."}
          </p>
        </div>
        <small>
          Store a birthday as YYYY-MM-DD and format it with timeZone &quot;UTC&quot;
          (or build a local date from parts) so no user sees the wrong day.
        </small>
      </div>

      <MissionList
        items={[
          {
            label: "Format the instant in UTC",
            done: visitedZones.includes("UTC"),
          },
          {
            label: "Switch the zone to Africa/Cairo and see the date roll to the 16th",
            done: visitedZones.includes("Africa/Cairo"),
          },
          {
            label: "Format the instant for ar-EG",
            done: visitedLocales.includes("ar-EG"),
          },
          {
            label: "Compare America/New_York with Asia/Tokyo",
            done:
              visitedZones.includes("America/New_York") &&
              visitedZones.includes("Asia/Tokyo"),
          },
          {
            label: "See the date-only birthday shift to January 14 in New York",
            done: birthdaySeen.includes("America/New_York"),
          },
        ]}
      />
    </DemoShell>
  );
}
