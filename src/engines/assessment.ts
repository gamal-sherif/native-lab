import { createRunner, ViewNode } from "./runtime";
import { projects } from "../content/catalog";
export type AssessmentResult = { name: string; ok: boolean; detail: string };
type Action =
  | { input: number; value: string }
  | { press: string; index?: number }
  | { expect: string; absent?: boolean }
  | { field: number; value: string }
  | { button: string; disabled: boolean }
  | { align: string };
type Scenario = { name: string; actions: Action[] };
const input = (input: number, value: string): Action => ({ input, value });
const press = (press: string, index = 0): Action => ({ press, index });
const see = (expect: string): Action => ({ expect });
const hide = (expect: string): Action => ({ expect, absent: true });
const field = (field: number, value: string): Action => ({ field, value });
const button = (button: string, disabled: boolean): Action => ({
  button,
  disabled,
});
const one = (name: string, ...actions: Action[]): Scenario => ({
  name,
  actions,
});
const addTask = (v: string) => [input(0, v), press("Add")];
const saveNote = (v: string) => [input(0, v), press("Save note")];
const login = (pin: string) => [
  input(0, "Alex"),
  input(1, pin),
  press("Sign in"),
];
export const scenarios: Scenario[][][] = [
  [
    [
      one(
        "Echo controlled input",
        input(0, "Lab task"),
        see("Lab task"),
        input(0, ""),
        hide("Lab task"),
      ),
    ],
    [
      one(
        "Add and reset",
        ...addTask("Lab task"),
        see("Lab task"),
        field(0, ""),
      ),
      one("Ignore whitespace", ...addTask("   "), hide("   ")),
    ],
    [
      one(
        "Toggle and delete",
        ...addTask("Lab task"),
        press("○ Lab task"),
        see("✓ Lab task"),
        press("Delete"),
        hide("Lab task"),
      ),
    ],
    [
      one(
        "Filter by completion",
        ...addTask("Learn"),
        ...addTask("Build"),
        press("○ Learn"),
        press("Done"),
        see("✓ Learn"),
        hide("Build"),
        press("Active"),
        see("Build"),
        hide("Learn"),
      ),
      one(
        "Edit a task",
        ...addTask("First"),
        press("Edit"),
        input(0, "Revised"),
        press("Update"),
        see("Revised"),
        hide("First"),
      ),
    ],
    [
      one(
        "Save status",
        ...addTask("Persist sample"),
        see("Persist sample"),
        see("Saved"),
      ),
      one(
        "Keep filters and edits",
        ...addTask("First"),
        press("Edit"),
        input(0, "Changed"),
        press("Update"),
        see("Changed"),
        press("○ Changed"),
        press("Done"),
        see("✓ Changed"),
      ),
    ],
  ],
  [
    [one("Display sample forecast", see("Cairo · 25°C"))],
    [
      one(
        "Search supported city",
        input(0, " Dubai "),
        press("Search"),
        see("dubai · 31°C"),
      ),
      one(
        "No unknown city",
        input(0, "Nowhere"),
        press("Search"),
        see("No results"),
      ),
    ],
    [
      one(
        "Search after timer",
        input(0, "riyadh"),
        press("Search"),
        see("riyadh · 28°C"),
        button("Search", false),
      ),
    ],
    [
      one(
        "Offline and retry",
        press("Simulate offline"),
        press("Search"),
        see("Offline"),
        press("Retry"),
        see("cairo · 25°C"),
      ),
    ],
  ],
  [
    [
      one(
        "Trim nickname",
        input(0, " Alex "),
        see("Hello Alex"),
        input(0, ""),
        see("Hello guest"),
      ),
    ],
    [
      one(
        "Validate both fields",
        button("Sign in", true),
        input(0, "Alex"),
        input(1, "abcd"),
        button("Sign in", true),
        input(1, "2468"),
        button("Sign in", false),
      ),
    ],
    [
      one(
        "Wrong and correct PIN",
        ...login("0000"),
        see("Try again"),
        input(1, "2468"),
        press("Sign in"),
        see("Welcome Alex"),
      ),
    ],
    [
      one(
        "Sign out resets values",
        ...login("2468"),
        see("Welcome Alex"),
        press("Sign out"),
        field(0, ""),
        field(1, ""),
        button("Sign in", true),
      ),
    ],
  ],
  [
    [
      one(
        "Character count",
        input(0, "abc"),
        see("3 characters"),
        input(0, ""),
        see("0 characters"),
      ),
    ],
    [
      one(
        "Save note",
        ...saveNote("Study notes"),
        see("Study notes"),
        field(0, ""),
      ),
    ],
    [
      one(
        "Search notes",
        ...saveNote("Alpha"),
        ...saveNote("Beta"),
        input(1, "ALP"),
        see("Alpha"),
        hide("Beta"),
      ),
    ],
    [
      one(
        "Edit and delete",
        ...saveNote("First"),
        press("Edit"),
        input(0, "Revised"),
        press("Save note"),
        see("Revised"),
        hide("First"),
        press("Delete"),
        hide("Revised"),
      ),
    ],
  ],
  [
    [
      one(
        "Three movie cards",
        see("Quiet Sky"),
        see("Last Tram"),
        see("Blue Orbit"),
        see("★★★★★"),
      ),
    ],
    [
      one(
        "Search and empty result",
        input(0, "sky"),
        see("Quiet Sky"),
        hide("Blue Orbit"),
        input(0, "xyz"),
        see("No movies found"),
      ),
    ],
    [
      one(
        "Details and back",
        press("Details"),
        see("A pilot maps a hidden island."),
        press("Back"),
        see("Last Tram"),
      ),
    ],
    [
      one(
        "Watchlist add and remove",
        press("Save"),
        press("Show saved"),
        see("Quiet Sky"),
        hide("Last Tram"),
        press("Remove"),
        see("No movies found"),
      ),
    ],
  ],
  [
    [
      one(
        "Two speakers",
        see("Hi!"),
        see("What shall we build?"),
        { align: "flex-end" },
        { align: "flex-start" },
      ),
    ],
    [
      one(
        "Send local message",
        input(0, "Lab message"),
        press("Send"),
        see("Lab message"),
        field(0, ""),
      ),
    ],
    [
      one(
        "Scripted response",
        input(0, "Hello"),
        press("Send"),
        see("Let's try a component!"),
        button("Send", false),
      ),
    ],
    [
      one(
        "Clear conversation",
        input(0, "Hello"),
        press("Send"),
        see("Let's try a component!"),
        press("Clear"),
        see("Start a conversation"),
        hide("Hello"),
      ),
    ],
  ],
];
function nodes(root: unknown, depth = 0): ViewNode[] {
  if (depth > 25 || !root || typeof root !== "object") return [];
  if (Array.isArray(root)) return root.flatMap((r) => nodes(r, depth + 1));
  const x = root as ViewNode;
  return x.t ? [x, ...nodes(x.c, depth + 1)] : [];
}
function visible(root: unknown): string {
  if (typeof root === "string" || typeof root === "number") return String(root);
  if (Array.isArray(root)) return root.map(visible).join("");
  if (root && typeof root === "object") {
    const x = root as ViewNode;
    return x.t === "Button"
      ? String(x.label || "")
      : x.t === "TextInput"
        ? ""
        : visible(x.c);
  }
  return "";
}
export async function assessProject(
  p: number,
  n: number,
  source: string,
): Promise<AssessmentResult[]> {
  if (!projects[p]?.steps[n]) throw Error("Unknown checkpoint");
  const results: AssessmentResult[] = [];
  for (const scenario of scenarios[p][n]) {
    let runner: Awaited<ReturnType<typeof createRunner>> | undefined;
    try {
      runner = await createRunner(source);
      let state = runner.initial;
      for (const a of scenario.actions) {
        const all = nodes(state.root),
          fields = all.filter((x) => x.t === "TextInput");
        const named = (v: string) =>
          all.filter(
            (x) =>
              (x.t === "Button" && x.label === v) ||
              (x.t === "Pressable" && visible(x.c) === v),
          );
        if ("input" in a) {
          const node = fields[a.input];
          if (!node || node.h === null || node.disabled)
            throw Error("Expected editable field " + (a.input + 1));
          state = runner.refresh({ h: node.h, v: a.value });
        } else if ("press" in a) {
          const node = named(a.press)[a.index || 0];
          if (!node || node.h === null || node.disabled)
            throw Error("Expected enabled control: " + a.press);
          state = runner.refresh({ h: node.h });
        } else if ("expect" in a) {
          const has = visible(state.root).includes(a.expect);
          if (has === !!a.absent)
            throw Error(
              (a.absent ? "Still visible: " : "Not visible: ") + a.expect,
            );
        } else if ("field" in a) {
          if (fields[a.field]?.v !== a.value)
            throw Error(
              "Expected field " +
                (a.field + 1) +
                " to contain " +
                JSON.stringify(a.value),
            );
        } else if ("button" in a) {
          const node = named(a.button)[0];
          if (!node || !!node.disabled !== a.disabled)
            throw Error(
              "Expected " +
                a.button +
                " to be " +
                (a.disabled ? "disabled" : "enabled"),
            );
        } else if ("align" in a) {
          if (!all.some((x) => x.s?.alignItems === a.align))
            throw Error("Expected alignment " + a.align);
        }
      }
      results.push({
        name: scenario.name,
        ok: true,
        detail: "Observed the expected preview behavior.",
      });
    } catch (e) {
      results.push({
        name: scenario.name,
        ok: false,
        detail: e instanceof Error ? e.message : String(e),
      });
    } finally {
      runner?.dispose();
    }
  }
  return results;
}
