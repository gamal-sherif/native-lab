import { course } from "./course";

export type MotionCase = { input: string; output: string; label?: string };
export type MotionTemplate =
  | "flow"
  | "string"
  | "array"
  | "object"
  | "type"
  | "react"
  | "component"
  | "style"
  | "network";

export type MotionSpec = {
  template: MotionTemplate;
  kind?: string;
  title: string;
  aria: string;
  labels: string[];
  values?: string[];
  cases?: MotionCase[];
  expression?: string;
  interval?: number;
};

const rowMap = new Map(course.map((row) => [row.id, row]));

function fromCases(
  template: MotionTemplate,
  id: number,
  kind?: string,
  interval = 2500,
): MotionSpec {
  const row = rowMap.get(id)!;
  return {
    template,
    kind,
    title: row.name,
    aria: `${row.name}: animated visual with input, expression and output`,
    expression: row.expression,
    cases: row.cases.map((c) => ({ input: c.input, output: c.output })),
    labels: row.cases.map((c, i) => `Case ${i + 1} · x = ${c.input}`),
    interval,
  };
}

function customFlow(
  title: string,
  aria: string,
  expression: string,
  cases: MotionCase[],
  labels?: string[],
): MotionSpec {
  return {
    template: "flow",
    title,
    aria,
    expression,
    cases,
    labels: labels ?? cases.map((c, i) => `Step ${i + 1} · ${c.input}`),
    interval: 2400,
  };
}

const specs: Record<number, MotionSpec> = {
  1: customFlow(
    "Variables & constants",
    "Price stays fixed while quantity changes and the total updates.",
    "price * quantity",
    [
      { input: "price = 10, quantity = 2", output: "20 EGP" },
      { input: "price = 10, quantity = 3", output: "30 EGP" },
    ],
    ["quantity = 2 → total 20", "quantity = 3 → total 30"],
  ),
  2: customFlow(
    "Functions",
    "A function takes an input, doubles it and returns the result.",
    "return n * 2",
    [
      { input: "double(4)", output: "8" },
      { input: "double(6)", output: "12" },
    ],
    ["Call double(4)", "Call double(6)"],
  ),
  3: customFlow(
    "Arrays",
    "Indexes start at zero; index 2 reads the last of three cities.",
    "cities[index]",
    [
      { input: "cities[0]", output: '"Cairo"' },
      { input: "cities[1]", output: '"Riyadh"' },
      { input: "cities[2]", output: '"Dubai"' },
    ],
    ["index 0 → Cairo", "index 1 → Riyadh", "index 2 → Dubai"],
  ),
  4: customFlow(
    "Objects",
    "Dot notation reads a named property from the user object.",
    "user.city",
    [
      { input: "user.name", output: '"Omar"' },
      { input: "user.city", output: '"Cairo"' },
      { input: "user.age", output: "24" },
    ],
    ["Read name", "Read city", "Read age"],
  ),
  5: customFlow(
    "Map & filter",
    "Map transforms every number; filter keeps only matching items.",
    "map(n => n * 2) / filter(n % 2 === 0)",
    [
      { input: "[1, 2, 3, 4] · map", output: "[2, 4, 6, 8]" },
      { input: "[1, 2, 3, 4] · filter", output: "[2, 4]" },
    ],
    ["map doubles each item", "filter keeps even items"],
  ),
  6: customFlow(
    "Async & await",
    "A promise pends while await waits, then resumes with the resolved value.",
    "await new Promise(...)",
    [
      { input: "call load()", output: "Waiting…" },
      { input: "timer resolves", output: '"Done"' },
    ],
    ["Call load() → pending", "Promise resolves → Done"],
  ),
  7: customFlow(
    "TypeScript types",
    "A number annotation rejects text; types are checked during development.",
    "const age: number = value",
    [
      { input: "age = 24", output: "✓ valid number" },
      { input: 'age = "24"', output: "✕ type error" },
    ],
    ["24 passes the number type", '"24" fails type checking'],
  ),
  8: {
    template: "component",
    kind: "jsx",
    title: "JSX & components",
    aria: "Parent View renders two Greeting components, producing Hello twice.",
    labels: ["Render parent View", "Two Greeting components", "Commit two Text nodes"],
    values: ["View", "<Greeting /> ×2", "Hello · Hello"],
  },
  9: {
    template: "component",
    kind: "props",
    title: "Props",
    aria: "Parent passes a name prop; child renders Hello with that name.",
    labels: ["Parent passes name=Omar", "Hello receives props", "Render Hello Omar"],
    values: ["Omar", "props.name", "Hello Omar"],
  },
  10: {
    template: "component",
    kind: "counter",
    title: "useState",
    aria: "Pressing Add schedules a state update and re-renders the count from 0 to 1.",
    labels: ["count = 0", "Press Add", "setCount(c => c + 1)", "count = 1"],
    values: ["0", "pressed", "queued", "1"],
  },
  11: {
    template: "component",
    kind: "effect",
    title: "useEffect",
    aria: "Changing room cleans up General before connecting Tech.",
    labels: ["Connect General", "Select Tech", "Cleanup General", "Connect Tech"],
    values: ["General", "Tech", "Cleanup", "Tech"],
  },
  12: {
    template: "component",
    kind: "view",
    title: "View & Text",
    aria: "A View container adds padding around a Text child.",
    labels: ["View container", "Padding inside", "Text child", "Render preview"],
    values: ["View", "16dp", "Hello world", "View › Text"],
  },
  13: {
    template: "component",
    kind: "input",
    title: "TextInput",
    aria: "Typing in a controlled TextInput updates state and the rendered value.",
    labels: ["Empty field", "Type H", "Type Hello", "Controlled value"],
    values: ["", "H", "Hello", "Hello"],
  },
  14: {
    template: "component",
    kind: "press",
    title: "Pressable",
    aria: "Pressing toggles state and updates the button label.",
    labels: ["Idle Off", "Press in", "Toggle On", "Release Idle"],
    values: ["Off", "Pressed", "On", "Off"],
  },
  15: {
    template: "component",
    kind: "flatlist",
    title: "FlatList",
    aria: "FlatList renders data rows through renderItem using stable keys.",
    labels: ["data rows", "renderItem row 1", "Stable keys", "Update one row"],
    values: ["1", "2", "3", "1"],
  },
  16: {
    template: "style",
    kind: "flex",
    title: "Flexbox",
    aria: "Tiles move between horizontal row and vertical column and the main-axis arrow rotates.",
    labels: ["Row · horizontal main axis", "Column · vertical main axis"],
    values: ["row", "column"],
  },
  17: {
    template: "style",
    kind: "spacing",
    title: "Margin & padding",
    aria: "Margin adds space outside the box; padding adds space inside around content.",
    labels: ["Margin pushed outside", "Padding grew inside", "Both applied"],
    values: ["margin", "padding", "both"],
  },
  18: {
    template: "style",
    kind: "radius",
    title: "Border radius",
    aria: "As radius grows to half the side length, the square becomes a circle.",
    labels: ["radius 0 · square", "radius 24 · rounded", "radius 64 · circle"],
    values: ["0", "24", "64"],
  },
  19: {
    template: "network",
    kind: "fetch",
    title: "Fetch & JSON",
    aria: "A GET request returns a 200 response, response.ok is checked and JSON is parsed into a UI card.",
    expression: "fetch → response.ok → response.json()",
    labels: ["GET /city", "200 OK response", "Parse JSON body", "Display weather"],
    values: ["GET /city", '"200 OK"', '"{\\"city\\":\\"Cairo\\"}"', '"Cairo · 25°C"'],
    interval: 2200,
  },
  20: {
    template: "network",
    kind: "states",
    title: "Loading, error & empty",
    aria: "A screen moves through loading, success data, empty results and error with retry.",
    labels: ["Loading", "Success data", "Empty results", "Error → Retry"],
    values: ["Loading…", "3 cities", "No results", "Could not load"],
    interval: 2300,
  },
  21: customFlow(
    "Loops",
    "A for loop adds each counter value to a running sum.",
    "sum += i (i = 1..3)",
    [
      { input: "i = 1", output: "sum = 1" },
      { input: "i = 2", output: "sum = 3" },
      { input: "i = 3", output: "sum = 6" },
    ],
    ["i = 1 → sum 1", "i = 2 → sum 3", "i = 3 → sum 6"],
  ),
  22: {
    template: "component",
    kind: "nav",
    title: "Navigation stacks",
    aria: "Navigation pushes Details, shows it on top, then Back pops to Home.",
    labels: ["Stack [Home]", "Push Details", "Back pops top", "Home visible"],
    values: ["Home", "Details", "Back", "Home"],
  },
  23: {
    template: "component",
    kind: "storage",
    title: "Local storage",
    aria: "An array becomes a JSON string, is saved to AsyncStorage and parsed back.",
    labels: ["Task array", "JSON.stringify", "setItem awaited", "getItem + JSON.parse"],
    values: ['["Read"]', '"JSON string"', "saved", "Read restored"],
  },
  24: {
    template: "component",
    kind: "architecture",
    title: "Component architecture",
    aria: "Service produces data, formatter adds currency and the component renders it.",
    labels: ["Service returns 25", "Format adds EGP", "View renders"],
    values: ["25", "25 EGP", "25 EGP"],
  },
};

// 25-30 and 48: expression flow
for (const id of [25, 26, 27, 28, 29, 30, 48])
  specs[id] = fromCases("flow", id);
// 31-35: strings
const stringKinds: Record<number, string> = {
  31: "trim",
  32: "lower",
  33: "slice",
  34: "split",
  35: "join",
};
for (const id of [31, 32, 33, 34, 35])
  specs[id] = fromCases("string", id, stringKinds[id]);
// 36-45: arrays
for (let id = 36; id <= 45; id++) specs[id] = fromCases("array", id);
// 46-47: objects
for (const id of [46, 47]) specs[id] = fromCases("object", id);
// 49-56 TypeScript
const typeKinds: Record<number, string> = {
  49: "union-narrowing",
  50: "typed-params",
  51: "typed-arrays",
  52: "optional-fields",
  53: "tuple",
  54: "literal-choices",
  55: "readonly-lists",
  56: "records",
};
for (let id = 49; id <= 56; id++)
  specs[id] = fromCases("type", id, typeKinds[id]);
// 57-68 React patterns get dedicated component visuals instead of one generic flow.
const reactPatterns: Record<
  number,
  { kind: string; labels: string[]; values: string[] }
> = {
  57: {
    kind: "queue",
    labels: [
      "Render count = 0",
      "First press queues +1",
      "Second press queues +1",
      "Next render count = 2",
    ],
    values: ["0", "+1", "+1", "2"],
  },
  58: {
    kind: "snapshot",
    labels: [
      "Render with count = 3",
      "Handler remembers 3",
      "Queue update: 3 + 1",
      "Next render shows 4",
    ],
    values: ["3", "3", "3", "4"],
  },
  59: {
    kind: "toggle",
    labels: [
      "Selected: [2, 6]",
      "Tap 4 → add it",
      "Selected: [2, 6, 4]",
      "Tap 4 → remove it",
    ],
    values: ["2,6", "2,6,4", "2,6,4", "2,6"],
  },
  60: {
    kind: "immutable-edit",
    labels: [
      "Original: [2, 4, 6]",
      "Map finds 4",
      "Create a new 40",
      "New copy: [2, 40, 6]",
    ],
    values: ["2,4,6", "2,4,6", "2,40,6", "2,40,6"],
  },
  61: {
    kind: "remove-index",
    labels: [
      "Rows: A, B, C",
      "Remove index 1",
      "Filter keeps A and C",
      "Rows: A, C",
    ],
    values: ["A,B,C", "A,B,C", "A,C", "A,C"],
  },
  62: {
    kind: "default-props",
    labels: [
      "name is undefined",
      "Default fills Guest",
      "Empty text stays empty",
      "Maya stays Maya",
    ],
    values: ["undefined", "undefined", "", "Maya"],
  },
  63: {
    kind: "derived",
    labels: [
      "Items: [2, 4, 7, 9]",
      "Filter values over 3",
      "Badge shows 3",
      "No separate counter",
    ],
    values: ["2,4,7,9", "4,7,9", "4,7,9", "4,7,9"],
  },
  64: {
    kind: "conditional",
    labels: ["count = 0", "Render EmptyState", "count = 2", "Render List"],
    values: ["0", "", "2", ""],
  },
  65: {
    kind: "keys",
    labels: [
      "Rows by task ID",
      "Move 102 to the top",
      "Keys follow the rows",
      "React reuses rows",
    ],
    values: ["101,102,103", "102,101,103", "102,101,103", "102,101,103"],
  },
  66: {
    kind: "controlled-limit",
    labels: [
      "Type N → value N",
      "Type Native → cap at 5",
      "Paste Native → cap at 5",
      "maxLength = 5 keeps Nativ",
    ],
    values: ["N", "Nativ", "Nativ", "Nativ"],
  },
  67: {
    kind: "effect-deps",
    labels: [
      "count = 0 → effect runs",
      "count = 0 → skipped",
      "count = 1 → effect runs",
      "count = 1 → skipped",
    ],
    values: ["0", "0", "1", "1"],
  },
  68: {
    kind: "validation",
    labels: [
      "Typed spaces → trimmed",
      "Blank → submit off",
      "Type Hello → valid",
      "Submit enabled",
    ],
    values: ["   ", "   ", "Hello", "Hello"],
  },
};
for (const [id, cfg] of Object.entries(reactPatterns)) {
  const row = rowMap.get(+id);
  specs[+id] = {
    template: "component",
    ...cfg,
    title: row?.name ?? "",
    aria: `${row?.name ?? "React pattern"}: animated example with ${cfg.labels.length} state steps.`,
    interval: 2500,
  };
}

const components: Record<
  number,
  { kind: string; labels: string[]; values?: string[] }
> = {
  69: {
    kind: "countdown",
    labels: ["Empty · 10 left", "Type Hello · 5 left", "Type Hello Native", "Clamped at 0"],
    values: ["", "Hello", "Hello Native", "Hello Native Extra"],
  },
  70: {
    kind: "press",
    labels: ["Idle", "Pressed", "Held", "Release"],
    values: ["Idle", "Pressed", "Held", "Idle"],
  },
  71: {
    kind: "labels",
    labels: ["0 messages", "1 message", "3 messages"],
    values: ["0", "1", "3"],
  },
  72: {
    kind: "window",
    labels: ["Visible window rows 1–4", "Scroll to rows 2–3", "Rows 3–6 rendered"],
    values: ["1-4", "2-3", "3-6"],
  },
  73: {
    kind: "offset",
    labels: ["Row 0 → offset 0", "Row 1 → offset 56", "Row 3 → offset 168"],
    values: ["0", "56", "168"],
  },
  74: {
    kind: "loadmore",
    labels: ["0 items · 0 pages", "3 items · 1 page", "9 items · 3 pages"],
    values: ["0", "1", "3"],
  },
  75: {
    kind: "nav",
    labels: ["Stack [Home]", "Push Details", "Back pops to Home"],
    values: ["Home", "Details", "Home"],
  },
  76: {
    kind: "route",
    labels: ["List screen", "Navigate Movie?id=3", "Detail reads id=3"],
    values: ["Movie", "3", "id = 3"],
  },
  77: {
    kind: "storage",
    labels: ["Draft in editor", "JSON.stringify", "AsyncStorage setItem", "Restore draft"],
    values: ["Write a note", '"draft":"Write"', "saved", "Write restored"],
  },
  78: {
    kind: "sections",
    labels: ["Mixed items", "Even section", "Odd section", "Grouped list"],
    values: ["2,4,6,1", "2,4,6", "1", "Even │ Odd"],
  },
};
for (const [id, cfg] of Object.entries(components)) {
  const row = rowMap.get(+id);
  specs[+id] = {
    template: "component",
    ...cfg,
    title: row?.name ?? "",
    aria: `${row?.name}: animated component example`,
    interval: 2300,
  };
}

const styles8: Record<
  number,
  { kind: string; labels: string[]; values: string[] }
> = {
  79: {
    kind: "columns",
    labels: ["360px screen", "320px screen", "390px screen"],
    values: ["158", "138", "173"],
  },
  80: {
    kind: "flexRatio",
    labels: ["360px → flex 1 : 3", "320px → flex 1 : 3", "390px → flex 1 : 3"],
    values: ["90 / 270", "80 / 240", "97.5 / 292.5"],
  },
  81: {
    kind: "scale",
    labels: ["step 0", "step 1", "step 3"],
    values: ["0", "4", "12"],
  },
  82: {
    kind: "pill",
    labels: ["height 32 → radius 16", "height 36 → radius 18", "height 44 → radius 22"],
    values: ["16", "18", "22"],
  },
  83: {
    kind: "responsive",
    labels: ["360px → 1 column", "500px → 2 columns", "800px → 3 columns"],
    values: ["1", "2", "3"],
  },
  84: {
    kind: "aspect",
    labels: ["width 320 → height 180", "width 360 → height 203", "width 390 → height 219"],
    values: ["320", "360", "390"],
  },
  85: {
    kind: "center",
    labels: ["360px → 40 each side", "320px → 20 each side", "390px → 55 each side"],
    values: ["40", "20", "55"],
  },
  86: {
    kind: "maxWidth",
    labels: ["360px → 320", "390px → 350", "900px → capped 560"],
    values: ["320", "350", "560"],
  },
  87: {
    kind: "wrap",
    labels: ["3 tiles → 1 row", "4 tiles → 2 rows", "0 tiles → 0 rows"],
    values: ["1", "2", "0"],
  },
  88: {
    kind: "opacity",
    labels: ["input 0 → opacity 0", "input 3 → opacity 0.375", "input 8 → opacity 1"],
    values: ["0", "0.375", "1"],
  },
  89: {
    kind: "safeArea",
    labels: ["inset 0 → spacing 8", "inset 3 → spacing 8", "inset 24 → spacing 24"],
    values: ["8", "8", "24"],
  },
};
for (const [id, cfg] of Object.entries(styles8)) {
  const row = rowMap.get(+id);
  specs[+id] = {
    template: "style",
    ...cfg,
    title: row?.name ?? "",
    aria: `${row?.name}: animated layout example`,
    interval: 2300,
  };
}

const networkKinds: Record<number, string> = {
  90: "status",
  91: "family",
  92: "empty",
  93: "encode",
  94: "normalize",
  95: "offset",
  96: "retry",
  97: "backoff",
  98: "cache",
  99: "stale",
  100: "validate",
};
for (const [id, kind] of Object.entries(networkKinds)) {
  specs[+id] = fromCases("network", +id, kind);
}

export const lessonMotions: Record<number, MotionSpec> = specs;

export function getLessonMotion(id: number) {
  return lessonMotions[id];
}
