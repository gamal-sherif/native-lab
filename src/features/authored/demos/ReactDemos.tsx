import { useState } from "react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Composition & lifted state lab                                     */
/* ------------------------------------------------------------------ */
type PanelContent = "order" | "empty" | "nested";
type LiftMode = "duplicated" | "lifted";

const panelOptions: { id: PanelContent; label: string }[] = [
  { id: "order", label: "Order summary" },
  { id: "empty", label: "Empty children" },
  { id: "nested", label: "Nested panels" },
];

export function ReactCompositionDemo() {
  const [panelContent, setPanelContent] = useState<PanelContent>("order");
  const [seenPanels, setSeenPanels] = useState<PanelContent[]>([]);
  const [showFooter, setShowFooter] = useState(false);

  const [liftMode, setLiftMode] = useState<LiftMode>("duplicated");
  const [valueA, setValueA] = useState("Milk");
  const [valueB, setValueB] = useState("Milk");
  const [shared, setShared] = useState("Milk");
  const [mismatchSeen, setMismatchSeen] = useState(false);
  const [seenLift, setSeenLift] = useState<string[]>([]);

  const firstValue = liftMode === "lifted" ? shared : valueA;
  const secondValue = liftMode === "lifted" ? shared : valueB;
  const duplicatedMismatch =
    liftMode === "duplicated" && valueA !== valueB;

  function choosePanel(next: PanelContent) {
    setPanelContent(next);
    setSeenPanels((prev) => [...new Set([...prev, next])]);
  }

  function chooseLiftMode(next: LiftMode) {
    setLiftMode(next);
    setValueA("Milk");
    setValueB("Milk");
    setShared("Milk");
  }

  function typeFirst(next: string) {
    if (liftMode === "lifted") {
      setShared(next);
      setSeenLift((prev) => [...new Set([...prev, "lifted"])]);
    } else {
      setValueA(next);
      if (next !== valueB) setMismatchSeen(true);
    }
  }

  function typeSecond(next: string) {
    if (liftMode === "lifted") {
      setShared(next);
      setSeenLift((prev) => [...new Set([...prev, "lifted"])]);
    } else {
      setValueB(next);
      if (valueA !== next) setMismatchSeen(true);
    }
  }

  return (
    <DemoShell
      kind="reactComposition"
      title="Composition & lifted state lab"
      subtitle="Compose a reusable Panel with children and footer, then compare duplicated child state with one lifted controlled state shared by two fields and a preview."
    >
      <div className="authoredFlowCard">
        <strong>Reusable Panel with children and a footer slot</strong>
        <div className="authoredChips" role="group" aria-label="Panel content">
          {panelOptions.map((item) => (
            <button
              key={item.id}
              type="button"
              className={panelContent === item.id ? "selected" : "sub"}
              aria-pressed={panelContent === item.id}
              onClick={() => choosePanel(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div
          className="authoredCompositionPreview"
          data-content={panelContent}
          aria-live="polite"
        >
          <span className="tag">Panel title="Today"</span>
          {panelContent === "order" ? (
            <>
              <strong>2 tasks due</strong>
              <small>Tea · Bread — passed as children</small>
            </>
          ) : panelContent === "empty" ? (
            <>
              <strong>No tasks yet</strong>
              <small>Fallback children keep the same Panel shell</small>
            </>
          ) : (
            <div className="authoredNestedPanel">
              <small>Inner Panel: Tea</small>
              <small>Inner Panel: Bread</small>
            </div>
          )}
          {showFooter && (
            <small className="authoredPanelFooter">
              Footer prop: Updated 09:00
            </small>
          )}
        </div>
        <label className="authoredCheckItem">
          <input
            type="checkbox"
            aria-label="Show footer prop"
            checked={showFooter}
            onChange={(event) => setShowFooter(event.target.checked)}
          />
          <span>Show footer prop</span>
          <small>footer?: string</small>
        </label>
        <pre tabIndex={0}>{`type PanelProps = {
  title: string;
  footer?: string;
  children: ReactNode;
};

<Panel title="Today" footer="Updated 09:00">
  <Text>2 tasks due</Text>
  <Text>Tea</Text>
</Panel>`}</pre>
      </div>

      <div className="authoredFlowCard">
        <strong>One draft shared by two children versus separate copies</strong>
        <div className="authoredChips" role="group" aria-label="State ownership">
          <button
            type="button"
            className={liftMode === "duplicated" ? "selected" : "sub"}
            aria-pressed={liftMode === "duplicated"}
            onClick={() => chooseLiftMode("duplicated")}
          >
            State in each child
          </button>
          <button
            type="button"
            className={liftMode === "lifted" ? "selected" : "sub"}
            aria-pressed={liftMode === "lifted"}
            onClick={() => chooseLiftMode("lifted")}
          >
            Lifted to parent
          </button>
        </div>
        <div className="authoredMiniFields">
          <label>
            <small>First child</small>
            <input
              className="authoredMiniInput"
              aria-label="First child input"
              value={firstValue}
              onChange={(event) => typeFirst(event.target.value)}
            />
          </label>
          <label>
            <small>Second child</small>
            <input
              className="authoredMiniInput"
              aria-label="Second child input"
              value={secondValue}
              onChange={(event) => typeSecond(event.target.value)}
            />
          </label>
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="sub"
            onClick={() => typeFirst("Tea")}
          >
            {'Type "Tea" in first child'}
          </button>
          <button
            type="button"
            className="sub"
            onClick={() => typeSecond("Coffee")}
          >
            {'Type "Coffee" in second child'}
          </button>
        </div>
        {liftMode === "duplicated" ? (
          <div
            className={
              "authoredJsonResult " +
              (duplicatedMismatch ? "bad" : "") +
              " authoredLiftResult"
            }
            aria-live="polite"
          >
            <span className="tag">
              {duplicatedMismatch ? "Inputs disagree" : "Duplicated state"}
            </span>
            <p>
              {duplicatedMismatch
                ? `Input A shows "${firstValue}" while Input B and the preview still show "${secondValue}". Each child owns a separate useState copy, so there is no single source of truth.`
                : `Each child owns its own copy and both start as "${valueA}". Type in one child to make them disagree.`}
            </p>
            <pre tabIndex={0}>{`// duplicated state: two sources of truth
const [valueA, setValueA] = useState("Milk");
const [valueB, setValueB] = useState("Milk");`}</pre>
          </div>
        ) : (
          <div
            className="authoredJsonResult good authoredLiftResult"
            aria-live="polite"
          >
            <span className="tag">Synchronized</span>
            <p>
              One state lives in TaskEditor and flows down as value props:
              both children and the preview show &quot;{shared}&quot;.
            </p>
            <pre tabIndex={0}>{`const [shared, setShared] = useState("Milk");
<TitleField value={shared} onChange={setShared} />
<TitleField value={shared} onChange={setShared} />
<Preview title={shared} />`}</pre>
          </div>
        )}
      </div>

      <MissionList
        items={[
          {
            label: "Render the Order summary panel",
            done: seenPanels.includes("order"),
          },
          {
            label: "Render the empty children fallback",
            done: seenPanels.includes("empty"),
          },
          {
            label: "Compose nested panels inside another panel",
            done: seenPanels.includes("nested"),
          },
          {
            label: "Show the footer prop alongside children",
            done: showFooter,
          },
          {
            label:
              "Type in one child with duplicated state and see the inputs disagree",
            done: mismatchSeen,
          },
          {
            label:
              "Lift state to the parent and type again to synchronize both children",
            done: seenLift.includes("lifted"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Hook order, purity and StrictMode lab                              */
/* ------------------------------------------------------------------ */
type OrderMode = "bug" | "fixed";
type StrictRenderMode = "impure" | "pure";
type StrictEffectMode = "cleanup" | "leak";

type OrderRun = {
  signedIn: boolean;
  order: string[];
  previous: string[] | null;
  error: string | null;
};

type StrictRenderRun = {
  mode: StrictRenderMode;
  calls: [string, string];
  ok: boolean;
  tag: string;
  message: string;
};

type StrictEffectRun = {
  mode: StrictEffectMode;
  lines: string[];
  active: number;
  ok: boolean;
  tag: string;
  message: string;
};

function hookOrderFor(mode: OrderMode, signedIn: boolean): string[] {
  if (mode === "bug" && !signedIn) {
    return ["useState(theme)", "useEffect(sync)"];
  }
  return ["useState(theme)", "useState(status)", "useEffect(sync)"];
}

export function ReactHookRulesDemo() {
  const [orderMode, setOrderMode] = useState<OrderMode>("bug");
  const [signedIn, setSignedIn] = useState(false);
  const [previousOrder, setPreviousOrder] = useState<string[] | null>(null);
  const [orderRun, setOrderRun] = useState<OrderRun | null>(null);
  const [seenOrderRuns, setSeenOrderRuns] = useState<string[]>([]);

  const [renderMode, setRenderMode] = useState<StrictRenderMode>("impure");
  const [renderRun, setRenderRun] = useState<StrictRenderRun | null>(null);
  const [seenRenderModes, setSeenRenderModes] = useState<StrictRenderMode[]>(
    [],
  );

  const [effectMode, setEffectMode] = useState<StrictEffectMode>("cleanup");
  const [effectRun, setEffectRun] = useState<StrictEffectRun | null>(null);
  const [seenEffectModes, setSeenEffectModes] =
    useState<StrictEffectMode[]>([]);

  function chooseOrderMode(next: OrderMode) {
    setOrderMode(next);
    setSignedIn(false);
    setPreviousOrder(null);
    setOrderRun(null);
  }

  function runOrder(nextSignedIn: boolean) {
    const nextOrder = hookOrderFor(orderMode, nextSignedIn);
    let error: string | null = null;
    if (previousOrder) {
      if (nextOrder.length > previousOrder.length) {
        error = `Rendered more hooks than during the previous render. Hook ${previousOrder.length + 1} was ${previousOrder[previousOrder.length - 1]}, but now it is ${nextOrder[previousOrder.length]}.`;
      } else if (nextOrder.length < previousOrder.length) {
        error = `Rendered fewer hooks than expected. Hook ${nextOrder.length + 1} was ${previousOrder[nextOrder.length]}, but this render ended after ${nextOrder[nextOrder.length - 1]}.`;
      } else if (nextOrder.some((hook, i) => hook !== previousOrder[i])) {
        error =
          "React has detected a change in the order of Hooks called by Profile.";
      }
    }
    setOrderRun({
      signedIn: nextSignedIn,
      order: nextOrder,
      previous: previousOrder,
      error,
    });
    setPreviousOrder(nextOrder);
    setSignedIn(nextSignedIn);
    if (orderMode === "bug" && error) {
      setSeenOrderRuns((prev) => [...new Set([...prev, "bugError"])]);
    }
    if (orderMode === "fixed") {
      setSeenOrderRuns((prev) => [
        ...new Set([...prev, nextSignedIn ? "fixedIn" : "fixedOut"]),
      ]);
    }
  }

  function runStrictRender() {
    setRenderRun(
      renderMode === "impure"
        ? {
            mode: "impure",
            calls: ["Badge count = 1", "Badge count = 2"],
            ok: false,
            tag: "StrictMode caught side effect",
            message:
              "Render ran twice in development. The first call incremented the external counter to 1 and the second to 2, so StrictMode surfaced a side effect during render.",
          }
        : {
            mode: "pure",
            calls: ["Badge: Tea", "Badge: Tea"],
            ok: true,
            tag: "Pure render",
            message:
              "Both StrictMode calls returned the same output and mutated nothing outside the component. Double rendering is safe.",
          },
    );
    setSeenRenderModes((prev) => [...new Set([...prev, renderMode])]);
  }

  function runStrictEffect() {
    setEffectRun(
      effectMode === "cleanup"
        ? {
            mode: "cleanup",
            lines: [
              "setup: subscribe(t-1)",
              "cleanup: unsubscribe(t-1)",
              "setup: subscribe(t-1)",
            ],
            active: 1,
            ok: true,
            tag: "Balanced StrictMode check",
            message:
              "StrictMode ran setup → cleanup → setup in development. Cleanup removed the first subscription, leaving exactly 1 active subscription.",
          }
        : {
            mode: "leak",
            lines: ["setup: subscribe(t-1)", "setup: subscribe(t-1)"],
            active: 2,
            ok: false,
            tag: "Leaked subscription",
            message:
              "StrictMode ran setup twice without a cleanup. Two subscriptions remain active after one mount, which leaks listeners and duplicates updates.",
          },
    );
    setSeenEffectModes((prev) => [...new Set([...prev, effectMode])]);
  }

  return (
    <DemoShell
      kind="reactHookRules"
      title="Hook order & StrictMode lab"
      subtitle="Trigger a conditional hook error, fix the call order, then watch StrictMode double-render components and run setup → cleanup → setup on an effect."
    >
      <div className="authoredFlowCard">
        <strong>Hook order: conditional hook bug versus top-level hooks</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Hook order mode"
        >
          {(["bug", "fixed"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={orderMode === item ? "selected" : "sub"}
              aria-pressed={orderMode === item}
              onClick={() => chooseOrderMode(item)}
            >
              {item === "bug"
                ? "Conditional hook (bug)"
                : "Fixed hook order"}
            </button>
          ))}
        </div>
        <div className="authoredChips" role="group" aria-label="Auth state">
          <button
            type="button"
            className={!signedIn ? "selected" : "sub"}
            aria-pressed={!signedIn}
            onClick={() => runOrder(false)}
          >
            Signed out
          </button>
          <button
            type="button"
            className={signedIn ? "selected" : "sub"}
            aria-pressed={signedIn}
            onClick={() => runOrder(true)}
          >
            Signed in
          </button>
        </div>
        <div
          className="authoredHookOrderPreview"
          data-signed-in={signedIn ? "true" : "false"}
          aria-live="polite"
        >
          <span className="tag">{signedIn ? "signed in" : "signed out"}</span>
          <strong>{signedIn ? "Signed in as u-1" : "Signed out"}</strong>
          {orderRun ? (
            <ol className="authoredHookOrderList">
              {orderRun.order.map((hook, index) => (
                <li key={hook}>
                  <span>{index + 1}</span>
                  <code>{hook}</code>
                </li>
              ))}
            </ol>
          ) : (
            <small>
              Press Signed out or Signed in to simulate a render and record its
              hook call order.
            </small>
          )}
        </div>
        {orderRun ? (
          <div
            className={
              "authoredJsonResult " +
              (orderRun.error ? "bad" : "good") +
              " authoredHookOrderResult"
            }
            aria-live="polite"
          >
            <span className="tag">
              {orderRun.error ? "Hook order changed" : "Hook order stable"}
            </span>
            <p>
              {orderRun.error
                ? orderRun.error
                : `Every render called the same hooks in the same order: ${orderRun.order.join(" → ")}.`}
            </p>
            <pre tabIndex={0}>
              {orderRun.previous
                ? `render N-1: ${orderRun.previous.join(" → ")}\nrender N:   ${orderRun.order.join(" → ")}`
                : `render 1: ${orderRun.order.join(" → ")}`}
            </pre>
          </div>
        ) : (
          <small>
            In the buggy mode, render signed out then signed in to see the hook
            slots shift.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>StrictMode double render: impurity becomes visible</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Render purity mode"
        >
          {(["impure", "pure"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={renderMode === item ? "selected" : "sub"}
              aria-pressed={renderMode === item}
              onClick={() => {
                setRenderMode(item);
                setRenderRun(null);
              }}
            >
              {item === "impure" ? "Impure render" : "Pure render"}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={runStrictRender}
          >
            Render under StrictMode
          </button>
        </div>
        {renderRun ? (
          <div
            className={
              "authoredJsonResult " +
              (renderRun.ok ? "good" : "bad") +
              " authoredStrictRenderResult"
            }
            aria-live="polite"
          >
            <span className="tag">{renderRun.tag}</span>
            <p>{renderRun.message}</p>
            <ol className="authoredStrictCalls">
              <li>Call 1: {renderRun.calls[0]}</li>
              <li>Call 2: {renderRun.calls[1]}</li>
            </ol>
          </div>
        ) : (
          <small>
            Choose impure or pure and press Render under StrictMode to compare
            the two development calls.
          </small>
        )}
      </div>

      <div className="authoredFlowCard">
        <strong>StrictMode effect cycle: setup → cleanup → setup</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Effect cleanup mode"
        >
          {(["cleanup", "leak"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={effectMode === item ? "selected" : "sub"}
              aria-pressed={effectMode === item}
              onClick={() => {
                setEffectMode(item);
                setEffectRun(null);
              }}
            >
              {item === "cleanup"
                ? "Effect with cleanup"
                : "Effect without cleanup"}
            </button>
          ))}
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={runStrictEffect}
          >
            Run StrictMode mount
          </button>
        </div>
        {effectRun ? (
          <div
            className={
              "authoredJsonResult " +
              (effectRun.ok ? "good" : "bad") +
              " authoredStrictEffectResult"
            }
            aria-live="polite"
          >
            <span className="tag">{effectRun.tag}</span>
            <p>{effectRun.message}</p>
            <ol className="authoredStrictEffectLog">
              {effectRun.lines.map((line, index) => (
                <li key={line + "-" + index}>
                  <code>{line}</code>
                </li>
              ))}
            </ol>
            <strong>
              {effectRun.active} active subscription
              {effectRun.active === 1 ? "" : "s"}
            </strong>
          </div>
        ) : (
          <small>
            Compare an effect that returns unsubscribe with one that forgets
            cleanup under StrictMode.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label:
              "Trigger the conditional hook error by rendering signed out then signed in",
            done: seenOrderRuns.includes("bugError"),
          },
          {
            label:
              "Fix hook order and render both signed out and signed in with no errors",
            done:
              seenOrderRuns.includes("fixedOut") &&
              seenOrderRuns.includes("fixedIn"),
          },
          {
            label:
              "Run the impure render under StrictMode and see the double mutation",
            done: seenRenderModes.includes("impure"),
          },
          {
            label:
              "Run the pure render under StrictMode and see identical outputs",
            done: seenRenderModes.includes("pure"),
          },
          {
            label:
              "Mount the effect with cleanup and see 1 active subscription",
            done: seenEffectModes.includes("cleanup"),
          },
          {
            label:
              "Mount the effect without cleanup and see 2 active subscriptions",
            done: seenEffectModes.includes("leak"),
          },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Effect cleanup & race conditions lab                               */
/* ------------------------------------------------------------------ */
type RoomName = "general" | "random";
type RaceMode = "guarded" | "naive";

type RaceRun = {
  mode: RaceMode;
  lines: string[];
  final: string;
  ok: boolean;
  note: string;
};

const raceRuns: Record<RaceMode, RaceRun> = {
  guarded: {
    mode: "guarded",
    lines: [
      '0 ms · request #1 "te" starts (slow, 380 ms)',
      '80 ms · request #2 "tea" starts (fast, 120 ms) → cleanup aborts #1 and sets ignore for #1',
      '200 ms · #2 resolves → latest request id 2 → render "tea" ✓',
      '460 ms · #1 settles late → id 1 is stale and ignore is true → ignored ✓',
    ],
    final: "Rendered: tea",
    ok: true,
    note: "Cleanup aborts the old request and the request id guard ignores any stale response that still arrives.",
  },
  naive: {
    mode: "naive",
    lines: [
      '0 ms · request #1 "te" starts (slow, 380 ms)',
      '80 ms · request #2 "tea" starts (fast, 120 ms)',
      '200 ms · #2 resolves → render "tea" ✓',
      '380 ms · #1 resolves late → render "te" ✗ overwrites newer results',
    ],
    final: "Rendered: te (stale)",
    ok: false,
    note: "Without cleanup or a request id guard, the slower earlier response overwrites the newer result.",
  },
};

export function ReactEffectCleanupDemo() {
  const [cleanupOn, setCleanupOn] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [room, setRoom] = useState<RoomName>("general");
  const [activeSubs, setActiveSubs] = useState<RoomName[]>(["general"]);
  const [subLog, setSubLog] = useState<string[]>([
    "setup: subscribe(general)",
  ]);
  const [seenSubEvents, setSeenSubEvents] = useState<string[]>([]);

  const [raceMode, setRaceMode] = useState<RaceMode>("guarded");
  const [raceRun, setRaceRun] = useState<RaceRun | null>(null);
  const [seenRaces, setSeenRaces] = useState<RaceMode[]>([]);

  function resetLifecycle(nextCleanup: boolean) {
    setCleanupOn(nextCleanup);
    setMounted(true);
    setRoom("general");
    setActiveSubs(["general"]);
    setSubLog(["setup: subscribe(general)"]);
  }

  function switchRoom() {
    const nextRoom: RoomName = room === "general" ? "random" : "general";
    if (cleanupOn) {
      setSubLog((prev) => [
        ...prev,
        `cleanup: unsubscribe(${room})`,
        `setup: subscribe(${nextRoom})`,
      ]);
      setActiveSubs([nextRoom]);
      setSeenSubEvents((prev) => [...new Set([...prev, "switchedClean"])]);
    } else {
      setSubLog((prev) => [
        ...prev,
        `setup: subscribe(${nextRoom}) (no cleanup for ${room})`,
      ]);
      setActiveSubs((prev) =>
        prev.includes(nextRoom) ? prev : [...prev, nextRoom],
      );
      setSeenSubEvents((prev) => [...new Set([...prev, "switchedLeaky"])]);
    }
    setRoom(nextRoom);
  }

  function unmount() {
    if (!mounted) return;
    if (cleanupOn) {
      setSubLog((prev) => [
        ...prev,
        `cleanup: unsubscribe(${room})`,
        "unmounted: 0 active subscriptions",
      ]);
      setActiveSubs([]);
      setSeenSubEvents((prev) => [...new Set([...prev, "unmountedClean"])]);
    } else {
      setSubLog((prev) => [...prev, "unmounted: cleanup not registered"]);
      setSeenSubEvents((prev) => [...new Set([...prev, "leaked"])]);
    }
    setMounted(false);
  }

  function runRace() {
    setRaceRun(raceRuns[raceMode]);
    setSeenRaces((prev) => [...new Set([...prev, raceMode])]);
  }

  return (
    <DemoShell
      kind="reactEffectCleanup"
      title="Effect cleanup & race lab"
      subtitle="Switch rooms with and without cleanup to inspect active subscriptions, then run guarded and naive search races to see whether stale responses win."
    >
      <div className="authoredFlowCard">
        <strong>Subscription lifecycle: mount, switch room, unmount</strong>
        <div
          className="authoredChips"
          role="group"
          aria-label="Cleanup mode"
        >
          <button
            type="button"
            className={cleanupOn ? "selected" : "sub"}
            aria-pressed={cleanupOn}
            onClick={() => resetLifecycle(true)}
          >
            With cleanup
          </button>
          <button
            type="button"
            className={!cleanupOn ? "selected" : "sub"}
            aria-pressed={!cleanupOn}
            onClick={() => resetLifecycle(false)}
          >
            No cleanup
          </button>
        </div>
        <div
          className="authoredSubscriptionState"
          data-active-count={activeSubs.length}
          aria-live="polite"
        >
          <span className="tag">
            {mounted ? `Mounted · room ${room}` : "Unmounted"}
          </span>
          {activeSubs.length === 0 ? (
            <span className="tag">0 active subscriptions</span>
          ) : (
            activeSubs.map((item) => (
              <span className="tag" key={item}>
                active: {item}
              </span>
            ))
          )}
          <small>
            {cleanupOn
              ? "Cleanup registered: unsubscribe runs before the next setup and on unmount."
              : "No cleanup returned: old subscriptions stay alive and pile up."}
          </small>
        </div>
        <div className="authoredChips">
          <button
            type="button"
            className="primary"
            onClick={switchRoom}
            disabled={!mounted}
          >
            {room === "general" ? "Switch to random" : "Switch to general"}
          </button>
          <button
            type="button"
            className="sub"
            onClick={unmount}
            disabled={!mounted}
          >
            Unmount
          </button>
          <button
            type="button"
            className="sub"
            onClick={() => resetLifecycle(cleanupOn)}
          >
            Reset lifecycle
          </button>
        </div>
        <ol className="authoredSubscriptionLog" aria-live="polite">
          {subLog.map((line, index) => (
            <li key={line + "-" + index}>
              <code>{line}</code>
            </li>
          ))}
        </ol>
      </div>

      <div className="authoredFlowCard">
        <strong>Search race: request #1 slow &quot;te&quot;, request #2 fast &quot;tea&quot;</strong>
        <div className="authoredChips" role="group" aria-label="Race mode">
          <button
            type="button"
            className={raceMode === "guarded" ? "selected" : "sub"}
            aria-pressed={raceMode === "guarded"}
            onClick={() => {
              setRaceMode("guarded");
              setRaceRun(null);
            }}
          >
            Latest wins (cleanup + request id)
          </button>
          <button
            type="button"
            className={raceMode === "naive" ? "selected" : "sub"}
            aria-pressed={raceMode === "naive"}
            onClick={() => {
              setRaceMode("naive");
              setRaceRun(null);
            }}
          >
            No guard (stale overwrites)
          </button>
        </div>
        <div className="authoredChips">
          <button type="button" className="primary" onClick={runRace}>
            Run search race
          </button>
        </div>
        {raceRun ? (
          <div
            className={
              "authoredJsonResult " +
              (raceRun.ok ? "good" : "bad") +
              " authoredRaceResult"
            }
            aria-live="polite"
          >
            <span className="tag">Search race</span>
            <strong className="authoredRaceFinal">{raceRun.final}</strong>
            <ol className="authoredRaceLog">
              {raceRun.lines.map((line) => (
                <li key={line}>
                  <code>{line}</code>
                </li>
              ))}
            </ol>
            <p>{raceRun.note}</p>
          </div>
        ) : (
          <small>
            Pick a race mode and press Run search race to see which query the
            screen ends up showing.
          </small>
        )}
      </div>

      <MissionList
        items={[
          {
            label:
              "Switch rooms with cleanup and keep 1 active subscription",
            done: seenSubEvents.includes("switchedClean"),
          },
          {
            label:
              "Unmount with cleanup and reach 0 active subscriptions",
            done: seenSubEvents.includes("unmountedClean"),
          },
          {
            label:
              "Unmount without cleanup and see leaked subscriptions",
            done: seenSubEvents.includes("leaked"),
          },
          {
            label: 'Run the guarded race and see "tea" win',
            done: seenRaces.includes("guarded"),
          },
          {
            label:
              'Run the naive race and see stale "te" overwrite newer results',
            done: seenRaces.includes("naive"),
          },
        ]}
      />
    </DemoShell>
  );
}
