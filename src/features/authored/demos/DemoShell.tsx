import { TerminalContext } from "../../../app/TerminalChoice";
import { commands } from "../../../content/authored/shellExamples";
import { profile } from "../../../engines/terminals";
import { createContext, useContext, useEffect, type ReactNode } from "react";

export type LabMissionProgress = { done: number; total: number };
export const LabMissionContext = createContext<
  ((progress: LabMissionProgress) => void) | null
>(null);

const REAL_RUN: Record<string, string> = {
  toolchain: `node -v
npm -v
npx create-expo-app@latest mobile-lab
cd mobile-lab
npx expo --version
npx expo --help
npx expo-doctor`,
  git: `git config --global user.name "Your Name"
git config --global user.email "you@example.com"
mkdir recipe-app
cd recipe-app
git init -b main
echo Recipe app > README.md
git add .
git commit -m "Add recipe app"
git log --oneline
git remote add origin https://github.com/your-name/recipe-app.git
git push -u origin main`,
  packageJson: `npm init -y
type package.json
npm install --save-dev is-number
npm run
npm pkg get scripts devDependencies`,
  semverLock: `npm install
npm ci
npx expo install --check
REM then inspect package.json and package-lock.json with git diff or your editor`,
  expoStructure: `dir app
type app\\_layout.tsx
type app\\index.tsx
npx expo start
REM press a for Android, r to reload, m for the dev menu`,
  androidSetup: `adb --version
emulator -version
emulator -list-avds
java -version
echo %ANDROID_HOME%`,
  emulatorAdb: `emulator -list-avds
emulator -avd <your-avd-name>
adb devices
adb logcat ReactNativeJS:V *:S
adb reverse tcp:8081 tcp:8081
adb reverse --list`,
  buildModes: `npx expo start
npx expo run:android
npx expo run:android --variant release
# with EAS profiles: eas build -p android --profile preview`,
  branchPr: `git switch main
git pull --ff-only
git switch -c feature/recipe-list
git add .
git commit -m "Add recipe list"
git push -u origin feature/recipe-list
# open a pull request on GitHub, then merge and delete the branch`,
  jsTypes: `node
# try these in the Node.js REPL:
"5" + 2
"5" - 2
Number("")
Number("12px")
typeof null
Array.isArray([])
# then write parseQuantity.ts and run it with node`,
  jsOperators: `node
# try these expressions in the Node.js REPL:
2 + 3 * 4
0 || 10
0 ?? 10
null?.x ?? "fallback"
# then write priceLabel and formatStock functions and test every branch`,
  jsTruthiness: `node
# test truthiness and guards:
[0, -0, 0n, "", null, undefined, NaN, "0", "false", " ", [], {}].map(Boolean)
// then build a Badge component returning null when count <= 0`,
  jsScope: `node
# try these in Node.js:
console.log(a); var a = 1;        // undefined (hoisting)
// console.log(b); let b = 2;     // ReferenceError (TDZ)
function greet() { return "hi"; }
console.log(greet());             // callable before its line
if (true) { let onlyBlock = 1; var leaked = 2; }
console.log(leaked);              // 2
# then fix a var loop callback bug by switching to let`,
  jsFunctions: `node
const double = (x) => x * 2;
const user = (name) => ({ name, active: true });
console.log(double(3), user("Alex"));
const prices = [12, 5, 30, 8];
console.log(prices.map((p) => p * 2));
console.log(prices.filter((p) => p >= 10));
console.log(prices.reduce((sum, p) => sum + p, 0));
# in React Native pass onPress={save} or onPress={() => save(id)}`,
  jsReferences: `node
let a = 5; let b = a; b = 6; console.log(a, b); // 5 6
const objA = { n: 1 }; const objB = objA; objB.n = 2;
console.log(objA.n); // 2
const copy = { ...objA, nested: { ok: true } };
const deep = structuredClone({ name: "Alex", address: { city: "Cairo" } });
# update React state with spread/map/filter, not push`,
  jsDestructuring: `node
const product = { id: 10, title: "Tea", category: "drinks" };
const { id, title, price = 0, category: categoryName } = product;
console.log(id, title, price, categoryName); // 10 Tea 0 drinks
const response = { user: { name: "Alex" } };
const { user: { name, address: { city } = {} } } = response;
console.log(name, city); // Alex undefined
let p = 1, q = 2; [p, q] = [q, p]; console.log(p, q); // 2 1
# then write a Badge({ label, count = 0 }) function and call it with only label`,
  jsSpread: `node
function sum(...numbers) { return numbers.reduce((a, b) => a + b, 0); }
console.log(sum(1, 2, 3), sum(...[4, 5, 6]), sum()); // 6 15 0
const defaults = { theme: "dark", lang: "en" };
const settings = { ...defaults, theme: "light" };
console.log(settings, defaults.theme); // { theme: 'light', lang: 'en' } dark
const { password, ...safe } = { id: 1, name: "Alex", password: "secret" };
console.log(safe); // { id: 1, name: 'Alex' }
# then copy an array without mutating it: const next = [...items, "Cup"]`,
  jsModules: `mkdir modules-lab | Out-Null
cd modules-lab
# create format.mjs with:
#   export const TAX_RATE = 0.14;
#   export function formatPrice(amount) { return amount.toFixed(2) + " EGP"; }
# create card.mjs with:
#   export function RecipeMeta(min) { return min + " min"; }
#   export default function Card(title) { return "Card: " + title; }
# create app.mjs importing Card (default) + RecipeMeta and formatPrice (named)
node app.mjs
# then try import { Card } from "./card.mjs"; and read the SyntaxError
node --version`,
  jsJson: `node
const product = { id: 7, name: "Tea", note: undefined };
const json = JSON.stringify(product, null, 2);
console.log(json);                    // note is omitted
console.log(JSON.parse(json));        // { id: 7, name: 'Tea' }
try { JSON.parse("{'id':7}"); } catch (error) { console.log(error.name, error.message); }
# then write safeParseJson(text) and validate the parsed shape before using fields`,
  jsEventLoop: `node
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");                     // A D C B
new Promise((resolve) => setTimeout(() => resolve("done"), 100))
  .then((value) => console.log(value));
# then reject a promise and confirm your catch handler runs and finally cleans up`,
  jsPromiseAll: `node
function wait(ms, value) { return new Promise((resolve) => setTimeout(() => resolve(value), ms)); }
function failAfter(ms, message) { return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms)); }
const started = Date.now();
Promise.all([wait(300, "A"), wait(120, "B"), wait(220, "C")])
  .then((results) => console.log("all", results, Date.now() - started, "ms"));
Promise.all([wait(300, "A"), failAfter(120, "B failed"), wait(220, "C")])
  .catch((error) => console.log("caught:", error.message));
Promise.allSettled([wait(300, "A"), failAfter(120, "B failed"), wait(220, "C")])
  .then((outcomes) => console.log(outcomes));
# then start all three timers before awaiting instead of awaiting one by one`,
  jsErrors: `node
async function loadProfile(shouldFail) {
  if (shouldFail) throw new Error("Network down");
  return { name: "Alex" };
}
async function run(shouldFail) {
  let loading = true;
  try {
    const profile = await loadProfile(shouldFail);
    console.log("loaded", profile.name);
  } catch (error) {
    console.log("caught", error.message);
  } finally {
    loading = false;
    console.log("cleanup, loading:", loading);
  }
}
await run(false);
await run(true);
# then remove await before loadProfile(...) inside try and observe the unhandled rejection`,
  jsSetsMaps: `node
const ids = ["a1", "b2", "a1", "c3", "b2"];
console.log([...new Set(ids)]); // ["a1", "b2", "c3"]
const records = [{ id: "u1", name: "Alex" }, { id: "u2", name: "Sara" }];
const byId = new Map(records.map((record) => [record.id, record]));
console.log(byId.get("u1"), byId.get("u9")); // { id: 'u1', name: 'Alex' } undefined
const keyA = { id: 1 };
const identity = new Map([[keyA, "A"]]);
console.log(identity.get(keyA), identity.get({ id: 1 })); // A undefined
console.log(JSON.stringify(byId)); // {}: convert with [...byId] before saving
# then update a Set or Map immutably and rebuild from [...set] and [...map] after JSON.parse`,
  jsDates: `node
const instant = new Date("2026-01-15T22:30:00.000Z");
console.log(instant.toISOString(), instant.getUTCDate(), instant.getUTCHours());
const fmt = (locale, timeZone, options) =>
  new Intl.DateTimeFormat(locale, { timeZone, ...options }).format(instant);
console.log(fmt("en-US", "UTC", { dateStyle: "medium", timeStyle: "short" }));
console.log(fmt("en-US", "Africa/Cairo", { dateStyle: "long" }));
console.log(fmt("ar-EG", "Africa/Cairo", { dateStyle: "long" }));
const birthday = new Date("2026-01-15");
console.log(new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(birthday));
console.log(new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "America/New_York" }).format(birthday));
# then copy a Date and add one UTC day with setUTCDate(getUTCDate() + 1)`,
  jsCancellation: `node
const wait = (ms, value, signal) => new Promise((resolve, reject) => {
  if (signal?.aborted) return reject(signal.reason);
  const timer = setTimeout(() => resolve(value), ms);
  signal?.addEventListener("abort", () => { clearTimeout(timer); reject(signal.reason); }, { once: true });
});
const controller = new AbortController();
const pending = wait(1000, "late", controller.signal);
setTimeout(() => controller.abort(), 50);
try { await pending; } catch (error) { console.log(error.name, controller.signal.aborted); } // AbortError true
const outcomes = await Promise.allSettled([
  wait(20, "A", new AbortController().signal),
  Promise.reject(new Error("B failed")),
]);
console.log(outcomes.map((o) => o.status)); // ["fulfilled", "rejected"]
# then add a request id guard in a latestSearch function and ignore stale responses`,
  jsComplexity: `node
const records = Array.from({ length: 5000 }, (_, i) => ({ id: i + 1, name: "User " + (i + 1) }));
let comparisons = 0;
for (const id of [5000, 5000, 9999]) {
  for (const record of records) { comparisons++; if (record.id === id) break; }
}
console.log("linear comparisons:", comparisons);
const started = performance.now();
const index = new Map(records.map((record) => [record.id, record]));
const hits = [5000, 5000, 9999].map((id) => index.get(id)?.name ?? "missing");
console.log(hits, Math.round(performance.now() - started), "ms");
# then double n and compare how much the linear scan and the index grow`,
  jsStructures: `node
class Queue {
  items = []; head = 0;
  enqueue(value) { this.items.push(value); }
  dequeue() {
    if (this.head >= this.items.length) return undefined;
    const value = this.items[this.head++];
    if (this.head * 2 >= this.items.length) { this.items = this.items.slice(this.head); this.head = 0; }
    return value;
  }
}
const q = new Queue(); q.enqueue("A"); q.enqueue("B"); q.enqueue("C");
console.log(q.dequeue(), q.dequeue()); // A B
function binarySearch(sorted, target) {
  let low = 0, high = sorted.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1; else high = mid - 1;
  }
  return -1;
}
console.log(binarySearch([3, 8, 12, 19, 25, 31, 44], 19), binarySearch([3, 8, 12, 19, 25, 31, 44], 20)); // 3 -1
# then sort a copy numerically with .sort((a, b) => a - b) and test empty, first, last and missing targets`,
  docsResearch: `npm ls expo react-native react expo-router --depth=0
npx expo-doctor
# search the exact error text in quotes with the library name
# reproduce in a fresh project or Snack, then write a short note`,
  tsAliases: `<<<file domain.ts>>>
type Status = "idle" | "loading" | "success" | "error";
type Order = { id: string; total: number; note?: string; readonly createdAt: Date };
const orderStatus: Status = "loading";
const order: Order = { id: "o-1042", total: 25, createdAt: new Date("2026-01-15T10:00:00Z") };
console.log(orderStatus, order.total.toFixed(2));
<<<end>>>
npx tsc --noEmit --strict domain.ts
node domain.ts
# then change status to "done" (TS2322) or remove total (TS2741) and rerun tsc`,
  tsInterfaces: `<<<file task.ts>>>
interface Task {
  id: string;
  title: string;
  done: boolean;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}
const task: Task = {
  id: "t-1",
  title: "Learn interfaces",
  done: false,
  createdAt: new Date("2026-01-15T09:00:00Z"),
  toggle() { this.done = !this.done; },
};
task.toggle();
const label = task.dueDate?.toISOString() ?? "no due date";
console.log(task.title, task.done, label);
<<<end>>>
npx tsc --noEmit --strict task.ts
node task.ts
# then rename title to titel (TS2353) or read task.dueDate.toISOString() without a guard (TS18048)`,
  tsUnknown: `<<<file guard.ts>>>
interface Task { id: string; title: string; done: boolean; }
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isTask(value: unknown): value is Task {
  if (!isRecord(value)) return false;
  return typeof value.id === "string" && typeof value.title === "string" && typeof value.done === "boolean";
}
const parsed: unknown = JSON.parse('{"id":"t-1","title":"Learn unknown","done":false}');
const bad: unknown = JSON.parse('{"id":"t-1","done":false}');
console.log(isTask(parsed) ? parsed.title : "invalid");
console.log(isTask(bad) ? bad.title : "invalid");
<<<end>>>
npx tsc --noEmit --strict guard.ts
node guard.ts
# then replace value.length on an unknown with any and compare with typeof value === "string"`,
  tsGenerics: `<<<file generics.ts>>>
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
function ok<T, E = never>(value: T): Result<T, E> { return { ok: true, value }; }
function err<T = never, E = string>(error: E): Result<T, E> { return { ok: false, error }; }
function map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok<U, E>(fn(result.value)) : result;
}
function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T { return result.ok ? result.value : fallback; }
function format<T, E>(result: Result<T, E>): string {
  return result.ok ? "Ok(" + String(result.value) + ")" : "Err(" + String(result.error) + ")";
}
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }
const success: Result<number, string> = ok(25);
const failed: Result<number, string> = err("Network down");
const task = { id: "t-1", title: "Learn generics", done: false, priority: "high" };
console.log(format(map(success, (value) => value * 2)));
console.log(format(map(failed, (value) => value * 2)));
console.log(unwrapOr(success, 0), unwrapOr(failed, 0));
console.log(getProperty(task, "title"));
<<<end>>>
npx tsc --noEmit --strict generics.ts
node generics.ts
# then try getProperty(task, "titel") and read TS2345`,
  tsApiResponses: `<<<file responses.ts>>>
interface UserDto { id: number; name: string; }
type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: string };
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function validateUsers(payload: unknown): ApiResponse<UserDto[]> {
  if (!isRecord(payload) || !Array.isArray(payload.users)) {
    return { ok: false, status: 422, error: "payload.users must be an array" };
  }
  const users: UserDto[] = [];
  for (const row of payload.users) {
    if (!isRecord(row) || typeof row.id !== "number" || typeof row.name !== "string") {
      return { ok: false, status: 422, error: "each user needs numeric id and string name" };
    }
    users.push({ id: row.id, name: row.name });
  }
  return { ok: true, status: 200, data: users };
}
const good: unknown = JSON.parse('{"users":[{"id":1,"name":"Alex"}]}');
const bad: unknown = JSON.parse('{"users":[{"id":1}]}');
const goodResult = validateUsers(good);
const badResult = validateUsers(bad);
console.log(goodResult.ok ? goodResult.data.map((u) => u.name).join(", ") : goodResult.error);
console.log(badResult.ok ? "ok" : badResult.error);
<<<end>>>
npx tsc --noEmit --strict responses.ts
node responses.ts
# then replace validateUsers(bad) with (bad as ApiResponse<UserDto[]>) and see no runtime check`,
  tsUtilityTypes: `<<<file patch.ts>>>
interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}
type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;
function applyTaskPatch(task: Task, patch: TaskPatch): Task {
  return {
    ...task,
    ...(patch.title !== undefined ? { title: patch.title } : {}),
    ...(patch.done !== undefined ? { done: patch.done } : {}),
    ...(patch.priority !== undefined ? { priority: patch.priority } : {}),
    ...(patch.dueDate !== undefined ? { dueDate: patch.dueDate } : {}),
  };
}
const task: Task = {
  id: "t-1", title: "Old title", done: false, priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};
const updated = applyTaskPatch(task, { title: "New title", done: true });
const empty = applyTaskPatch(task, {});
console.log(task.title, task.done);
console.log(updated.title, updated.done, updated.priority);
console.log(empty !== task, empty.title);
<<<end>>>
npx tsc --noEmit --strict patch.ts
node patch.ts
# then try const bad: TaskPatch = { id: "t-9" } and read TS2353`,
  tsUnions: `<<<file unions.ts>>>
type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
function assertNever(value: never): never {
  throw new Error("Unexpected state: " + JSON.stringify(value));
}
function renderState(state: RequestState<string[]>): string {
  switch (state.status) {
    case "loading": return "Loading tasks...";
    case "success": return state.data.length + " tasks: " + state.data.join(", ");
    case "error": return "Error: " + state.message;
    default: return assertNever(state);
  }
}
const states: RequestState<string[]>[] = [
  { status: "loading" },
  { status: "success", data: ["Tea", "Bread"] },
  { status: "error", message: "Network down" },
];
for (const state of states) console.log(renderState(state));
<<<end>>>
npx tsc --noEmit --strict unions.ts
node unions.ts
# then delete the error case and read TS2345 at assertNever; try { status: "success" } for TS2741`,
  tsInference: `<<<file inference.ts>>>
interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}
const mode = "dark";
let mutableMode = "dark";
mutableMode = "light";
const defaults = { theme: "dark" as const, notifications: true, pageSize: 20, volume: 5 };
const fromVariable: Settings = defaults;
const fresh: Settings = { theme: "dark", notifications: true, pageSize: 20 };
function initialPageSize(input?: number): number { return input ?? 20; }
console.log(mode.toUpperCase(), mutableMode, fromVariable.pageSize, fresh.pageSize);
console.log(Object.keys(fromVariable).join(","));
console.log(initialPageSize(), initialPageSize(50));
// try: const extra: Settings = { theme: "dark", notifications: true, pageSize: 20, volume: 5 }; // TS2353
// try: return input; inside initialPageSize // TS2322
<<<end>>>
npx tsc --noEmit --strict inference.ts
node inference.ts`,
  tsComposition: `<<<file composition.ts>>>
interface Entity { id: string; }
interface Audit { readonly createdAt: Date; }
interface TaskDetails {
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}
type Task = Entity & Audit & TaskDetails;
type TaskPriority = Task["priority"];
type Flags<T> = { [K in keyof T]: boolean };
function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}
const task: Task = {
  id: "t-1", createdAt: new Date("2026-01-15T09:00:00Z"),
  title: "Learn composition", done: false, priority: "normal",
};
const updated = setField(task, "title", "Learn setField");
const flags: Flags<Pick<Task, "title" | "done">> = { title: true, done: false };
const priority: TaskPriority = updated.priority;
console.log(updated.title, priority, flags.title, flags.done);
// try: setField(task, "done", "yes"); // TS2345
// try: const bad: Task["missing"] = 1; // TS2339
<<<end>>>
npx tsc --noEmit --strict composition.ts
node composition.ts`,
  tsGuards: `<<<file guards.ts>>>
interface Task { id: string; title: string; done: boolean; }
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isTask(value: unknown): value is Task {
  if (!isRecord(value)) return false;
  return typeof value.id === "string" && typeof value.title === "string" && typeof value.done === "boolean";
}
function assertTask(value: unknown): asserts value is Task {
  if (!isTask(value)) throw new Error("Invalid task: expected id, title and done");
}
const good: unknown = JSON.parse('{"id":"t-1","title":"Learn guards","done":false}');
console.log(isTask(good) ? good.title.toUpperCase() : "Invalid task");
try {
  const bad: unknown = JSON.parse('{"id":"t-2"}');
  assertTask(bad);
  console.log(bad.title);
} catch (error) {
  console.log(error instanceof Error ? error.message : String(error));
}
<<<end>>>
npx tsc --noEmit --strict guards.ts
node guards.ts
# then change assertTask return type to void and read TS18046 on bad.title`,
  reactComposition: `# Run inside your Expo project folder (for example mobile-lab) where react-native is installed
mkdir react-lab | Out-Null
<<<file react-lab\\CompositionDemo.tsx>>>
import { useState } from "react";
import type { ReactNode } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

type PanelProps = { title: string; children: ReactNode; footer?: string };

function Panel({ title, children, footer }: PanelProps) {
  return (
    <View>
      <Text>{title}</Text>
      <View>{children}</View>
      {footer ? <Text>{footer}</Text> : null}
    </View>
  );
}

function TitleField({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  return <TextInput value={value} onChangeText={onChange} />;
}

export function CompositionDemo() {
  const [title, setTitle] = useState("Buy milk");
  return (
    <Panel title="Today" footer="Updated 09:00">
      <TitleField value={title} onChange={setTitle} />
      <Text>Preview: {title}</Text>
      <Pressable onPress={() => setTitle("Tea")}><Text>Use Tea</Text></Pressable>
    </Panel>
  );
}
<<<end>>>
npx tsc --noEmit --strict --jsx react-jsx --moduleResolution bundler --module esnext --target es2022 --skipLibCheck react-lab\\CompositionDemo.tsx
# import CompositionDemo into App.tsx or a test renderer, run npx expo start, then press Use Tea
# and verify the TextInput and Preview both show Tea`,
  reactHookRules: `# Run inside your Expo project folder where react-native is installed
mkdir react-lab | Out-Null
<<<file react-lab\\StrictDemo.tsx>>>
import { StrictMode, useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function ChatRoom({ roomId }: { roomId: string }) {
  const [status, setStatus] = useState("offline");
  useEffect(() => {
    console.log("setup: subscribe", roomId);
    setStatus("online in " + roomId);
    return () => {
      console.log("cleanup: unsubscribe", roomId);
      setStatus("offline");
    };
  }, [roomId]);
  return <Text>{status}</Text>;
}

export function StrictDemo() {
  const [show, setShow] = useState(true);
  return (
    <StrictMode>
      <View>
        {show ? <ChatRoom roomId="general" /> : <Text>Room closed</Text>}
        <Pressable onPress={() => setShow((value) => !value)}><Text>Toggle room</Text></Pressable>
      </View>
    </StrictMode>
  );
}
<<<end>>>
npx tsc --noEmit --strict --jsx react-jsx --moduleResolution bundler --module esnext --target es2022 --skipLibCheck react-lab\\StrictDemo.tsx
# render StrictDemo in development: expect setup, cleanup, setup and one live subscription;
# then move useState(status) after an early return and toggle to see the hook order error`,
  reactEffectCleanup: `# Run inside your Expo project folder where react-native is installed
mkdir react-lab | Out-Null
<<<file react-lab\\RaceDemo.tsx>>>
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function searchApi(query: string, signal: AbortSignal): Promise<string> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve("Results for " + query), query === "te" ? 300 : 60);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      const error = new Error("Aborted");
      error.name = "AbortError";
      reject(error);
    }, { once: true });
  });
}

export function RaceDemo() {
  const [query, setQuery] = useState("te");
  const [result, setResult] = useState("Searching...");
  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const text = await searchApi(query, controller.signal);
        if (!ignore) setResult(text);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        if (!ignore) setResult("Search failed");
      }
    }
    void load();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [query]);
  return (
    <View>
      <Text>{result}</Text>
      <Pressable onPress={() => setQuery("tea")}><Text>Search tea</Text></Pressable>
    </View>
  );
}
<<<end>>>
npx tsc --noEmit --strict --jsx react-jsx --moduleResolution bundler --module esnext --target es2022 --skipLibCheck react-lab\\RaceDemo.tsx
# render RaceDemo, press Search tea immediately: the te request is aborted and the result stays Results for tea;
# then remove controller.abort() and observe the stale Results for te overwrite after 300 ms`,
};

export function DemoShell({
  kind,
  title,
  subtitle,
  children,
}: {
  kind: string;
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
}) {
  const id = useContext(TerminalContext);
  const shell = profile(id);
  const real =
    kind === "terminal"
      ? [
          shell.location,
          shell.make + ' "' + shell.folder + '"',
          'cd "' + shell.folder + '"',
          shell.location,
          shell.list,
          "cd does-not-exist",
          "node missing-file.js",
          shell.status,
        ].join("\n")
      : REAL_RUN[kind];
  return (
    <section
      className="panel padded stack authoredDemo"
      data-demo={kind}
      aria-label={title + " interactive simulation"}
    >
      <div className="authoredDemoHead">
        <div className="eyebrow">Interactive lab · Simulation</div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
        <small className="authoredDemoBadge">
          Browser simulation — nothing here changes your real files, tools or
          Android device.
        </small>
      </div>
      {children}
      {real && (
        <details className="authoredDetails authoredRealRun">
          <summary>Run it for real on your machine</summary>
          <p>
            <strong>{shell.label}</strong> · Run each command separately. Lines
            starting with # or REM are notes. Replace example names and paths
            with yours.
          </p>
          {real
            .split(/(<<<file [^\n]+>>>\n[\s\S]*?\n<<<end>>>)/)
            .filter((block) => block.trim())
            .map((block, i) => {
              const file = block.match(
                /^<<<file (.+)>>>\n([\s\S]*)\n<<<end>>>$/,
              );
              const label = file
                ? "Save in your editor · " + file[1].replaceAll("\\", shell.sep)
                : block.trimStart().startsWith("node\n")
                  ? "Start Node, then enter JavaScript in the Node prompt"
                  : shell.name;
              const body = file ? file[2] : commands(block.trim(), id);
              return (
                <div key={i}>
                  <strong dir="ltr">{label}</strong>
                  <pre dir="ltr" tabIndex={0}>
                    <code>{body}</code>
                  </pre>
                </div>
              );
            })}
        </details>
      )}
    </section>
  );
}

export function MissionList({
  items,
}: {
  items: { label: string; done: boolean }[];
}) {
  const report = useContext(LabMissionContext);
  const done = items.filter((item) => item.done).length;
  const total = items.length;
  useEffect(() => {
    report?.({ done, total });
  }, [done, total, report]);
  if (!items.length) return null;
  return (
    <div className="authoredMission" aria-label="Simulation missions">
      <small>Try these in the lab</small>
      <ul>
        {items.map((item) => (
          <li key={item.label} className={item.done ? "done" : ""}>
            <span aria-hidden="true">{item.done ? "✓" : "○"}</span>
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
