import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Concurrency & cancellation lab                                     */
/* ------------------------------------------------------------------ */
type SearchStrategy = "safe" | "naive";
type BatchMode = "all" | "settled";
type RunTone = "log" | "good" | "bad";

type SearchRun = {
  strategy: SearchStrategy;
  lines: { tone: RunTone; text: string }[];
  final: string;
  finalTone: "good" | "bad";
  note: string;
};

type BatchOutcome = {
  name: string;
  status: "fulfilled" | "rejected";
  detail: string;
  cancelled?: boolean;
};

type BatchRun = {
  mode: BatchMode;
  state: "rejected" | "fulfilled";
  statusLabel: string;
  lines: { tone: RunTone; text: string }[];
  outcomes: BatchOutcome[];
  final: string;
  note: string;
};

const searchPreview: Record<SearchStrategy, string> = {
  safe: `const id = ++latestId;
previousController?.abort();          // stop the old request
const current = new AbortController();
const rows = await searchApi(query, current.signal);
if (id !== latestId || current.signal.aborted) return; // stale guard
render(rows);`,
  naive: `const rows = await searchApi(query); // no signal, no request id
render(rows); // a slow older query can overwrite newer results`,
};

const batchPreview: Record<BatchMode, string> = {
  all: `const controller = new AbortController();
setTimeout(() => controller.abort(), 40); // cancel task C
const values = await Promise.all([
  taskA(),                 // resolves at 120 ms
  taskB(),                 // rejects at 90 ms
  taskC(controller.signal) // aborted at 40 ms
]);`,
  settled: `const controller = new AbortController();
setTimeout(() => controller.abort(), 40); // cancel task C
const outcomes = await Promise.allSettled([
  taskA(),                 // resolves at 120 ms
  taskB(),                 // rejects at 90 ms
  taskC(controller.signal) // aborted at 40 ms -> rejected AbortError
]);`,
};

function buildSearchRun(strategy: SearchStrategy): SearchRun {
  if (strategy === "safe") {
    return {
      strategy,
      lines: [
        { tone: "log", text: '0 ms · request #1 for "te" starts (slow, 380 ms)' },
        {
          tone: "log",
          text: '80 ms · request #2 for "tea" starts (fast, 120 ms) → abort controller #1',
        },
        {
          tone: "good",
          text: '200 ms · #2 resolves → id 2 is latest ✓ render "tea"',
        },
        {
          tone: "good",
          text: "380 ms · #1 settles late → id 1 is stale ✗ ignored",
        },
      ],
      final: 'rendered: "tea"',
      finalTone: "good",
      note: "Abort asks the old request to stop; the request id guard also ignores any stale response that still arrives.",
    };
  }
  return {
    strategy,
    lines: [
      { tone: "log", text: '0 ms · request #1 for "te" starts (slow, 380 ms)' },
      {
        tone: "log",
        text: '80 ms · request #2 for "tea" starts (fast, 120 ms)',
      },
      { tone: "good", text: '200 ms · #2 resolves → render "tea" ✓' },
      {
        tone: "bad",
        text: '380 ms · #1 resolves late → render "te" ✗ overwrites newer result',
      },
    ],
    final: 'rendered: "te" (stale)',
    finalTone: "bad",
    note: "Without abort or a stale guard, the slower earlier response overwrites the newer one.",
  };
}

function buildBatchRun(mode: BatchMode): BatchRun {
  if (mode === "all") {
    return {
      mode,
      state: "rejected",
      statusLabel: "Promise.all rejected",
      lines: [
        { tone: "log", text: "0 ms · A, B and C start; C receives the abort signal" },
        { tone: "log", text: "40 ms · C aborted (AbortError)" },
        {
          tone: "bad",
          text: '90 ms · B rejects Error("B failed") → Promise.all rejects immediately',
        },
        {
          tone: "log",
          text: "120 ms · A fulfills, but its result is ignored and C is no longer visible",
        },
      ],
      outcomes: [],
      final: "UI: single error state — no partial results",
      note: "One catch receives B's failure only. The successful A is discarded and the cancellation of C is not reported separately.",
    };
  }
  return {
    mode,
    state: "fulfilled",
    statusLabel: "Promise.allSettled resolved",
    lines: [
      { tone: "log", text: "0 ms · A, B and C start; C receives the abort signal" },
      {
        tone: "log",
        text: '40 ms · C aborted → outcome { status: "rejected", reason: AbortError }',
      },
      { tone: "bad", text: '90 ms · B rejects Error("B failed")' },
      { tone: "good", text: '120 ms · A fulfills with "A data"' },
      {
        tone: "good",
        text: "120 ms · Promise.allSettled resolves with all 3 outcomes in input order",
      },
    ],
    outcomes: [
      { name: "A", status: "fulfilled", detail: "A data" },
      { name: "B", status: "rejected", detail: "B failed" },
      {
        name: "C",
        status: "rejected",
        detail: "AbortError (cancelled)",
        cancelled: true,
      },
    ],
    final: "1 ok · 1 failed · 1 cancelled",
    note: "Cancelled tasks appear as rejected outcomes whose controller signal is aborted. Report them separately from real failures so the UI can show A and offer a retry for B.",
  };
}

export function JsCancellationDemo() {
  const [strategy, setStrategy] = useState<SearchStrategy>("safe");
  const [searchRun, setSearchRun] = useState<SearchRun | null>(null);
  const [seenSearch, setSeenSearch] = useState<SearchStrategy[]>([]);
  const [batchMode, setBatchMode] = useState<BatchMode>("all");
  const [batchRun, setBatchRun] = useState<BatchRun | null>(null);
  const [seenBatch, setSeenBatch] = useState<BatchMode[]>([]);

  return (
    <DemoShell
      kind="jsCancellation"
      title="Cancellation & concurrency lab"
      subtitle="Compare a safe latest-wins search with a naive one, then see how Promise.all and Promise.allSettled handle a cancelled task and a failed task."
    >
      <div className="authoredFlowCard">
        <strong>Search race: two requests, one slow older query</strong>
        <div className="authoredChips" role="group" aria-label="Search strategy">
          {(["safe", "naive"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={strategy === item ? "selected" : "sub"}
              aria-pressed={strategy === item}
              onClick={() => {
                setStrategy(item);
                setSearchRun(null);
              }}
            >
              {item === "safe" ? "Cancel + stale guard" : "No cancellation"}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{searchPreview[strategy]}</pre>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={() => {
              setSearchRun(buildSearchRun(strategy));
              setSeenSearch((prev) => [...new Set([...prev, strategy])]);
            }}
          >
            Run search
          </button>
        </div>
        {searchRun ? (
          <div className="authoredSearchResult" aria-live="polite">
            <ol className="authoredErrorLog">
              {searchRun.lines.map((line) => (
                <li key={line.text} className={line.tone}>
                  <code>{line.text}</code>
                </li>
              ))}
            </ol>
            <div
              className={
                "authoredFlowResult authoredSearchFinal " + searchRun.finalTone
              }
            >
              <span className="tag">final UI</span>
              <strong>{searchRun.final}</strong>
            </div>
            <p className="authoredNote">{searchRun.note}</p>
          </div>
        ) : (
          <small>
            Predict which query the screen shows after 380 ms, then press Run
            search.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Batch: one succeeds, one fails, one is cancelled</strong>
        <div className="authoredChips" role="group" aria-label="Batch mode">
          {(["all", "settled"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={batchMode === item ? "selected" : "sub"}
              aria-pressed={batchMode === item}
              onClick={() => {
                setBatchMode(item);
                setBatchRun(null);
              }}
            >
              {item === "all" ? "Promise.all" : "Promise.allSettled + abort"}
            </button>
          ))}
        </div>
        <pre tabIndex={0}>{batchPreview[batchMode]}</pre>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={() => {
              setBatchRun(buildBatchRun(batchMode));
              setSeenBatch((prev) => [...new Set([...prev, batchMode])]);
            }}
          >
            Run batch
          </button>
        </div>
        {batchRun ? (
          <div
            className={"authoredBatchResult " + batchRun.mode}
            aria-live="polite"
          >
            <div className="flex wrap">
              <span className="tag">{batchRun.statusLabel}</span>
              <small>{batchRun.final}</small>
            </div>
            <ol className="authoredErrorLog">
              {batchRun.lines.map((line) => (
                <li key={line.text} className={line.tone}>
                  <code>{line.text}</code>
                </li>
              ))}
            </ol>
            {batchRun.outcomes.length > 0 && (
              <div className="authoredBindings">
                {batchRun.outcomes.map((outcome) => (
                  <div
                    key={outcome.name}
                    className={
                      "authoredBinding " +
                      (outcome.cancelled
                        ? "default"
                        : outcome.status === "fulfilled"
                          ? "override"
                          : "missing")
                    }
                  >
                    <small>
                      {outcome.name} · {outcome.status}
                      {outcome.cancelled ? " · cancelled" : ""}
                    </small>
                    <strong>{outcome.detail}</strong>
                  </div>
                ))}
              </div>
            )}
            <p className="authoredNote">{batchRun.note}</p>
          </div>
        ) : (
          <small>
            C is aborted at 40 ms, B rejects at 90 ms and A fulfills at 120 ms.
            Predict what the UI receives in each mode, then press Run batch.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: 'Run the safe strategy and see "tea" win the race',
            done: seenSearch.includes("safe"),
          },
          {
            label: 'Run the naive strategy and see the stale "te" overwrite newer results',
            done: seenSearch.includes("naive"),
          },
          {
            label: "Run Promise.all and see the single fail-fast error",
            done: seenBatch.includes("all"),
          },
          {
            label: "Run allSettled + abort and report ok, failed and cancelled tasks",
            done: seenBatch.includes("settled"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Complexity & lookup lab                                            */
/* ------------------------------------------------------------------ */
type ComplexityScenario = "first" | "last" | "missing";
const complexitySizes = [100, 1000, 10000];
const complexityScenarios: { id: ComplexityScenario; label: string }[] = [
  { id: "first", label: "First id" },
  { id: "last", label: "Last id" },
  { id: "missing", label: "Missing id" },
];

function runComparison(n: number, scenario: ComplexityScenario) {
  const data = Array.from({ length: n }, (_, index) => index + 1);
  const target = scenario === "first" ? 1 : scenario === "last" ? n : n + 1;
  const lookups = 100;
  let linearSteps = 0;
  for (let query = 0; query < lookups; query++) {
    for (let index = 0; index < data.length; index++) {
      linearSteps++;
      if (data[index] === target) break;
    }
  }
  const indexMap = new Map<number, number>();
  let indexSteps = 0;
  for (let index = 0; index < data.length; index++) {
    indexSteps++;
    indexMap.set(data[index], index);
  }
  let hits = 0;
  for (let query = 0; query < lookups; query++) {
    indexSteps++;
    if (indexMap.get(target) !== undefined) hits++;
  }
  return { linearSteps, indexSteps, hits };
}

function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

export function JsComplexityDemo() {
  const [size, setSize] = useState(1000);
  const [scenario, setScenario] = useState<ComplexityScenario>("last");
  const [result, setResult] = useState<{
    size: number;
    scenario: ComplexityScenario;
    linearSteps: number;
    indexSteps: number;
    hits: number;
  } | null>(null);
  const [seenScenarios, setSeenScenarios] = useState<ComplexityScenario[]>([]);
  const [ranSizes, setRanSizes] = useState<number[]>([]);

  const logN = Math.log2(size);
  const growthRows: { label: string; operations: number }[] = [
    { label: "O(1) constant", operations: 1 },
    { label: "O(log n) halving", operations: Math.round(logN) },
    { label: "O(n) one loop", operations: size },
    { label: "O(n log n) sorting", operations: Math.round(size * logN) },
    { label: "O(n²) nested loop", operations: size * size },
  ];
  return (
    <DemoShell
      kind="jsComplexity"
      title="Complexity & lookup lab"
      subtitle="Run real linear scans and a real Map index on 100 lookups, count operations, and watch the gap grow with input size."
    >
      <div className="authoredFlowCard">
        <strong>Linear scan versus one-time Map index</strong>
        <div className="authoredChips" role="group" aria-label="Input size">
          {complexitySizes.map((item) => (
            <button
              key={item}
              type="button"
              className={size === item ? "selected" : "sub"}
              aria-pressed={size === item}
              onClick={() => {
                setSize(item);
                setResult(null);
              }}
            >
              n = {formatNumber(item)}
            </button>
          ))}
        </div>
        <div className="authoredChips" role="group" aria-label="Lookup scenario">
          {complexityScenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              className={scenario === item.id ? "selected" : "sub"}
              aria-pressed={scenario === item.id}
              onClick={() => {
                setScenario(item.id);
                setResult(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <small>
          100 lookups are performed for the chosen scenario. Operation counts
          are real loop iterations; Map get is counted as one average O(1)
          probe.
        </small>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={() => {
              setResult({ size, scenario, ...runComparison(size, scenario) });
              setSeenScenarios((prev) => [...new Set([...prev, scenario])]);
              setRanSizes((prev) => [...new Set([...prev, size])]);
            }}
          >
            Run comparison
          </button>
        </div>
        {result ? (
          <div className="authoredComplexityResult" aria-live="polite">
            <div className="authoredBindings">
              <div className="authoredBinding missing">
                <small>Linear scan · 100 lookups at n = {formatNumber(result.size)}</small>
                <strong>{formatNumber(result.linearSteps)} comparisons</strong>
              </div>
              <div className="authoredBinding override">
                <small>Map index · build + 100 gets</small>
                <strong>{formatNumber(result.indexSteps)} operations</strong>
              </div>
              <div className="authoredBinding">
                <small>Lookups with a hit</small>
                <strong>{result.hits} / 100</strong>
              </div>
            </div>
            <pre tabIndex={0}>{`linear:  100 lookups × ${formatNumber(
              result.scenario === "first" ? 1 : result.size,
            )} per scan = ${formatNumber(result.linearSteps)}
indexed: build ${formatNumber(result.size)} + 100 × 1 probe = ${formatNumber(
              result.indexSteps,
            )}`}</pre>
            <p className="authoredNote">
              {result.scenario === "first"
                ? "Best case for the scan: the target is the very first item, yet the scan still pays one comparison per lookup while the index also paid to build n entries."
                : result.scenario === "last"
                  ? "Worst case for the scan: every lookup walks almost the whole array. The Map is built once in O(n) and each get is O(1) average."
                  : "A missing target forces the scan to inspect every record per lookup, while the Map still answers in one probe per lookup after the O(n) build."}{" "}
              The index uses O(n) extra memory.
            </p>
          </div>
        ) : (
          <small>
            Pick n and a scenario, predict the operation counts, then press Run
            comparison.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Growth of common Big O classes at n = {formatNumber(size)}</strong>
        <div className="authoredTableWrap">
          <table className="authoredTable">
            <thead>
              <tr>
                <th>Growth class</th>
                <th>Approximate operations</th>
              </tr>
            </thead>
            <tbody>
              {growthRows.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td>{formatNumber(row.operations)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <small>
          Use Big O to reject approaches that cannot scale, then measure real
          timings before optimizing small inputs.
        </small>
      </div>

      <MissionList
        items={[
          {
            label: "Run the first-id lookup and see the linear best case",
            done: seenScenarios.includes("first"),
          },
          {
            label: "Run the last-id lookup and compare worst-case counts",
            done: seenScenarios.includes("last"),
          },
          {
            label: "Run a missing id and see the full scan",
            done: seenScenarios.includes("missing"),
          },
          {
            label: "Run any comparison at n = 10,000",
            done: ranSizes.includes(10000),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Stack, queue & binary search lab                                   */
/* ------------------------------------------------------------------ */
type BsStep = { range: string; mid: string; action: string };

function traceBinarySearch(values: number[], target: number) {
  let low = 0;
  let high = values.length - 1;
  const steps: BsStep[] = [];
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    const value = values[mid];
    if (value === target) {
      steps.push({
        range: `[${low}..${high}]`,
        mid: `mid ${mid} = ${value}`,
        action: `found at index ${mid}`,
      });
      return { found: mid, steps };
    }
    if (value < target) {
      steps.push({
        range: `[${low}..${high}]`,
        mid: `mid ${mid} = ${value}`,
        action: `${value} < ${target} → low = ${mid + 1} (right half)`,
      });
      low = mid + 1;
    } else {
      steps.push({
        range: `[${low}..${high}]`,
        mid: `mid ${mid} = ${value}`,
        action: `${value} > ${target} → high = ${mid - 1} (left half)`,
      });
      high = mid - 1;
    }
  }
  steps.push({
    range: "empty",
    mid: "—",
    action: `${target} not found → return -1`,
  });
  return { found: -1, steps };
}

const bsValues = [3, 8, 12, 19, 25, 31, 44, 50, 67, 82];
const bsTargets: { value: number; label: string }[] = [
  { value: 19, label: "19" },
  { value: 44, label: "44" },
  { value: 67, label: "67" },
  { value: 30, label: "30 (missing)" },
  { value: 2, label: "2 (missing)" },
];

export function JsStructuresDemo() {
  const [queueItems, setQueueItems] = useState<string[]>(["T1", "T2", "T3"]);
  const [nextTicket, setNextTicket] = useState(4);
  const [queueLog, setQueueLog] = useState<string[]>([]);
  const [dequeueCount, setDequeueCount] = useState(0);
  const [queuedAfterDequeue, setQueuedAfterDequeue] = useState(false);
  const [target, setTarget] = useState(19);
  const [bsResult, setBsResult] = useState<{
    target: number;
    found: number;
    steps: BsStep[];
  } | null>(null);
  const [foundFortyFour, setFoundFortyFour] = useState(false);
  const [missingSearch, setMissingSearch] = useState(false);

  function enqueueNext() {
    const ticket = "T" + nextTicket;
    const next = [...queueItems, ticket];
    setQueueItems(next);
    setNextTicket((value) => value + 1);
    setQueueLog((prev) => [
      ...prev,
      `enqueue(${ticket}) → [${next.join(", ")}]`,
    ]);
    if (dequeueCount > 0) setQueuedAfterDequeue(true);
  }

  function dequeueFront() {
    if (queueItems.length === 0) {
      setQueueLog((prev) => [...prev, "dequeue() → undefined (queue empty)"]);
      return;
    }
    const [front, ...rest] = queueItems;
    setQueueItems(rest);
    setDequeueCount((value) => value + 1);
    setQueueLog((prev) => [
      ...prev,
      `dequeue() → ${front} · remaining [${rest.join(", ")}]`,
    ]);
  }

  function resetQueue() {
    setQueueItems(["T1", "T2", "T3"]);
    setNextTicket(4);
    setQueueLog([]);
  }

  function runBinarySearch() {
    const traced = traceBinarySearch(bsValues, target);
    setBsResult({ target, found: traced.found, steps: traced.steps });
    if (target === 44 && traced.found >= 0) setFoundFortyFour(true);
    if (traced.found === -1) setMissingSearch(true);
  }

  const probeCount = bsResult
    ? bsResult.steps.filter((step) => step.mid !== "—").length
    : 0;

  return (
    <DemoShell
      kind="jsStructures"
      title="Queue & binary search lab"
      subtitle="Operate a FIFO ticket queue, then trace binary search over a sorted array to see the range halve at every step."
    >
      <div className="authoredFlowCard">
        <strong>FIFO queue: enqueue at the back, dequeue from the front</strong>
        <div className="authoredQueueView" aria-live="polite">
          <small>front →</small>
          {queueItems.length > 0 ? (
            queueItems.map((item, index) => (
              <span key={item + "-" + index} className="tag">
                {item}
              </span>
            ))
          ) : (
            <span className="tag">empty</span>
          )}
          <small>→ back</small>
        </div>
        <div className="authoredChips">
          <button type="button" className="sub" onClick={enqueueNext}>
            Enqueue next ticket
          </button>
          <button type="button" className="primary" onClick={dequeueFront}>
            Dequeue front
          </button>
          <button type="button" className="sub" onClick={resetQueue}>
            Reset queue
          </button>
        </div>
        {queueLog.length > 0 ? (
          <ol className="authoredQueueLog" aria-live="polite">
            {queueLog.map((line, index) => (
              <li key={line + "-" + index}>
                <code>{line}</code>
              </li>
            ))}
          </ol>
        ) : (
          <small>
            T1 is at the front and T3 is at the back. Dequeue twice, then
            enqueue a new ticket and watch where it lands.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>Binary search on sorted IDs</strong>
        <div className="authoredBindings">
          {bsValues.map((value, index) => (
            <div
              key={value}
              className={
                "authoredBinding" + (value === target ? " override" : "")
              }
            >
              <small>index {index}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="authoredChips" role="group" aria-label="Binary search target">
          {bsTargets.map((item) => (
            <button
              key={item.value}
              type="button"
              className={target === item.value ? "selected" : "sub"}
              aria-pressed={target === item.value}
              onClick={() => {
                setTarget(item.value);
                setBsResult(null);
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
            onClick={runBinarySearch}
          >
            Run binary search
          </button>
        </div>
        {bsResult ? (
          <div className="authoredBinaryResult" aria-live="polite">
            <div
              className={
                "authoredTypeResult authoredBsResult " +
                (bsResult.found >= 0 ? "good" : "bad")
              }
            >
              <div className="authoredTypeRow">
                <code>binarySearch(ids, {bsResult.target})</code>
                <span>→</span>
                <strong>
                  {bsResult.found >= 0
                    ? `found at index ${bsResult.found} · ${probeCount} probes`
                    : `-1 (not found) · ${probeCount} probes, then empty range`}
                </strong>
              </div>
            </div>
            <ol className="authoredBsSteps">
              {bsResult.steps.map((step, index) => (
                <li key={index}>
                  <span className="tag">{step.range}</span>
                  <code>{step.mid}</code>
                  <span>{step.action}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <small>
            Pick a target, predict how many probes binary search needs, then
            press Run binary search.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Dequeue twice and confirm FIFO order (T1 then T2)",
            done: dequeueCount >= 2,
          },
          {
            label: "Enqueue a new ticket after a dequeue and see it join the back",
            done: queuedAfterDequeue,
          },
          {
            label: "Find 44 with binary search and inspect the halving steps",
            done: foundFortyFour,
          },
          {
            label: "Search for a missing target and reach an empty range (-1)",
            done: missingSearch,
          },
        ]}
      />
    </DemoShell>
  );
}
