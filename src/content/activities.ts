export const answers: Record<number, string[]> = {
  1: ["30", "20", "10"],
  2: ["return n * 3", "return n + 3", "return n / 3"],
  3: ["2", "1", "3"],
  4: ["user.city", "user.City", "city.user"],
  5: [
    "nums.filter(n => n > 2)",
    "nums.map(n => n > 2)",
    "nums.filter(n => n < 2)",
  ],
  6: ["A Promise", "The resolved string", "A timer ID"],
  7: ["No, string and number", "Yes, both numbers", "Yes, both strings"],
  8: ["Two <Greeting /> elements", "<Greeting count={2} />", "<greeting />"],
  9: ['<Hello name="Sara" />', '<Hello title="Sara" />', "<Hello />"],
  10: ["setCount(c => c + 2)", "setCount(c => c++)", "count = 2"],
  11: ["Run cleanup", "Reconnect twice", "Keep the connection open"],
  12: ["No, wrap it in Text", "Yes, always", "Only with padding"],
  13: ["maxLength={10}", "length={10}", "value={10}"],
  14: ["Wait for the press", "Run during every render", "Disable the handler"],
  15: ["A stable task ID", "The task title", "A random number each render"],
  16: ["row + space-between", "column + center", "row + flex-start"],
  17: ["Increase padding", "Increase margin", "Increase the radius"],
  18: ["40", "80", "20"],
  19: ["No, check response.ok", "Yes, always", "Only when parsing JSON"],
  20: ["An empty state", "A network error", "An endless spinner"],
  21: ["6", "3", "4"],
  22: ["Home", "Details", "No screen"],
  23: ["JSON.stringify", "JSON.parse", "Array.from"],
  24: ["The formatter", "The service", "The navigator"],
};
export const traces: Record<number, string[]> = {
  1: [
    "Declare price = 10",
    "Assign quantity = 2",
    "Read price and quantity",
    "Multiply 10 × 2",
    "Store total = 20",
  ],
  2: ["Call double(4)", "Bind n = 4", "Compute 4 × 2", "Return 8"],
  3: [
    "Create array with 3 cities",
    "Index 0 · Cairo",
    "Index 1 · Riyadh",
    "Read cities[1] → Riyadh",
  ],
  4: ["Build profile", 'Select key "city"', "Read user.city", "Result · Cairo"],
  5: [
    "Read [1, 2, 3, 4]",
    "1 × 2 → [2]",
    "2 × 2 → [2, 4]",
    "3 × 2 → [2, 4, 6]",
    "4 × 2 → [2, 4, 6, 8]",
  ],
  6: [
    "Call load()",
    "Log Waiting",
    "Schedule timer · 1200 ms",
    "Suspend load at await",
    "Resolve with Done",
    "Resume load and log Done",
  ],
  7: [
    "Declare age as number",
    "Assign 24",
    "Read typeof age",
    "Result · number",
  ],
  8: [
    "Render App",
    "Create View",
    "Render first Greeting",
    "Render second Greeting",
    "Commit both labels",
  ],
  9: [
    'Parent passes name="Omar"',
    "Hello receives props",
    "Read name inside braces",
    "Render Hello Omar",
  ],
  10: [
    "Render count = 0",
    "User presses Add",
    "Run the onPress handler",
    "Queue c => c + 1",
    "Compute 0 + 1",
    "Render count = 1",
    "Commit Text changes",
  ],
  11: [
    "Render General",
    "Connect to General",
    "Select Tech",
    "Render Tech",
    "Disconnect General",
    "Connect to Tech",
  ],
  12: [
    "Create parent View",
    "Reserve padding",
    "Measure Text",
    "Display Hello world",
  ],
  13: [
    "Render empty field",
    "Type H",
    'Call onChangeText("H")',
    "Update value",
    "Render H",
  ],
  14: [
    "Initialize false",
    "Press button",
    "Invert false to true",
    "Display On",
  ],
  15: [
    "Read data",
    "Extract the first key",
    "Render Read",
    "Render Practice",
    "Render Build",
  ],
  16: [
    "Measure the container",
    "Choose row as main axis",
    "Reserve two gaps",
    "Distribute free horizontal space",
    "Center on cross axis",
  ],
  17: [
    "Measure label",
    "Add padding inside",
    "Place border",
    "Reserve outer margin",
  ],
  18: [
    "Measure 128 × 128",
    "Set radius to 24",
    "Round four corners",
    "Radius 64 would make a circle",
  ],
  19: [
    "Start GET request",
    "Wait for headers",
    "Check status 200",
    "Read JSON body",
    "Receive Cairo",
    "Render weather card",
  ],
  20: [
    "Start loading",
    "Read response",
    "Check list length",
    "Display first city or empty state",
  ],
  21: [
    "sum = 0",
    "i = 1 · sum = 1",
    "i = 2 · sum = 3",
    "i = 3 · sum = 6",
    "i = 4 · stop",
  ],
  22: [
    "Stack [Home]",
    "Push Details",
    "Stack [Home, Details]",
    "Pop Details",
    "Stack [Home]",
  ],
  23: [
    "Serialize tasks",
    "Wait for setItem",
    "Read stored string",
    "Parse JSON",
    "Restore tasks",
  ],
  24: [
    "App calls service",
    "Return {amount:25}",
    "Call format(25)",
    "Render 25 EGP",
  ],
};
export function dayKey(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function daily(date = new Date()) {
  const ids = Object.keys(answers).map(Number);
  return ids[
    Math.floor(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000,
    ) % ids.length
  ];
}
export function isCorrect(id: number, answer: string) {
  return answers[id]?.[0] === answer;
}
import { course } from "./course";
export function choices(row: (typeof course)[number], index: number) {
  const right = row.cases[index].output;
  const options = Array.from(
    new Set([right, ...row.cases.map((c) => c.output), "null", "0", "false"]),
  ).slice(0, 3);
  return options;
}
for (const row of course) {
  answers[row.id] = choices(row, 0);
  traces[row.id] = [
    "Input · " + row.cases[0].input,
    "Apply · " + row.expression,
    "Output · " + row.cases[0].output,
  ];
}
