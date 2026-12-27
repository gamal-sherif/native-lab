/**
 * Real Chromium/Edge production smoke test. No npm browser package required.
 * Run npm run build first, then npm run browser:smoke.
 * Point CHROME_PATH at an installed Chrome/Edge/Chromium executable if needed.
 * npm run browser:smoke -- --full additionally traverses all 255 lessons.
 */
import { spawn } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  mkdirSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL("../", import.meta.url));
const full = process.argv.includes("--full");
const paths = [
  process.env.CHROME_PATH,
  ...(process.platform === "win32"
    ? [
        join(
          process.env.PROGRAMFILES ?? "C:/Program Files",
          "Google/Chrome/Application/chrome.exe",
        ),
        join(
          process.env["PROGRAMFILES(X86)"] ?? "C:/Program Files (x86)",
          "Microsoft/Edge/Application/msedge.exe",
        ),
        join(
          process.env.LOCALAPPDATA ?? "",
          "Google/Chrome/Application/chrome.exe",
        ),
        join(
          process.env.PROGRAMFILES ?? "C:/Program Files",
          "Microsoft/Edge/Application/msedge.exe",
        ),
      ]
    : process.platform === "darwin"
      ? [
          "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        ]
      : [
          "/usr/bin/google-chrome",
          "/usr/bin/chromium",
          "/usr/bin/chromium-browser",
        ]),
].filter(Boolean);
const chrome = paths.find((p) => existsSync(p));
const profile = mkdtempSync(join(tmpdir(), "native-lab-browser-"));
const checks = [];
let server,
  browser,
  ws,
  browserLog = "",
  serverLog = "";
const exceptions = [];
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
function check(name) {
  checks.push({ name, status: "passed" });
  console.log("PASS", name);
}
async function waitFor(predicate, label, timeout = 15000) {
  const until = Date.now() + timeout;
  while (Date.now() < until) {
    try {
      if (await predicate()) return;
    } catch {}
    await pause(110);
  }
  throw Error("Timed out: " + label);
}
function start(cmd, args, which) {
  const p = spawn(cmd, args, {
    cwd: root,
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  p.on("error", (error) => {
    if (which === "browser") browserLog += "\n" + error.message;
    else serverLog += "\n" + error.message;
  });
  for (const stream of [p.stdout, p.stderr])
    stream?.on("data", (data) => {
      if (which === "browser") browserLog = (browserLog + data).slice(-12000);
      else serverLog = (serverLog + data).slice(-12000);
    });
  return p;
}
let sequence = 0;
const pending = new Map();
function call(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(Error("CDP timeout " + method));
    }, 30000);
    pending.set(id, { resolve, reject, timer });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const reply = await call("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (reply.exceptionDetails) throw Error(reply.exceptionDetails.text);
  return reply.result?.value;
}
async function query(selector) {
  await waitFor(
    () =>
      evaluate("!!document.querySelector(" + JSON.stringify(selector) + ")"),
    selector,
  );
}
async function click(selector) {
  await query(selector);
  const ok = await evaluate(
    "(()=>{ const el=document.querySelector(" +
      JSON.stringify(selector) +
      "); if(!el||el.disabled)return false;el.click();return true;})()",
  );
  assert.equal(ok, true, selector);
}
async function route(hash, selector) {
  // Allow the browser to process each hash change before sending the next.
  // Chromium may throttle a burst of hundreds of same-document navigations.
  await pause(85);
  await evaluate("location.hash=" + JSON.stringify(hash));
  if (selector) await query(selector);
  await waitFor(
    () => evaluate("location.hash===" + JSON.stringify(hash)),
    hash,
  );
}
async function select(selector, value) {
  await query(selector);
  await evaluate(
    "(()=>{const el=document.querySelector(" +
      JSON.stringify(selector) +
      ");el.value=" +
      JSON.stringify(value) +
      ";el.dispatchEvent(new Event('change',{bubbles:true}));})()",
  );
}
async function waitText(selector, text) {
  await waitFor(
    () =>
      evaluate(
        "document.querySelector(" +
          JSON.stringify(selector) +
          ")?.textContent.includes(" +
          JSON.stringify(text) +
          ")",
      ),
    text,
  );
}
try {
  assert(
    existsSync(join(root, "dist/index.html")),
    "Build the production bundle first.",
  );
  assert(
    chrome,
    "No local Chrome/Edge/Chromium executable found. Set CHROME_PATH.",
  );
  server = start(
    process.execPath,
    ["start.mjs", String(42000 + Math.floor(Math.random() * 5000))],
    "server",
  );
  await waitFor(
    () => /Open http:\/\/127\.0\.0\.1:\d+/.test(serverLog),
    "bundled server",
  );
  const base = serverLog.match(/Open (http:\/\/127\.0\.0\.1:\d+)/)[1];
  browser = start(
    chrome,
    [
      "--headless=new",
      "--remote-debugging-port=0",
      "--remote-debugging-address=127.0.0.1",
      "--user-data-dir=" + profile,
      "--disable-extensions",
      "--disable-background-networking",
      "--no-first-run",
      "--window-size=1440,900",
      "about:blank",
    ],
    "browser",
  );
  await waitFor(
    () =>
      browserLog.includes("DevTools listening on") || browser.exitCode !== null,
    "Chromium DevTools",
    12000,
  );
  assert(
    browserLog.includes("DevTools listening on"),
    "Chromium could not start: " + browserLog.slice(-1800),
  );
  const devtools = browserLog.match(
    /DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/,
  );
  assert(devtools, "Could not resolve the local Chromium debugger.");
  const targets = await fetch(
    "http://127.0.0.1:" + devtools[1] + "/json/list",
  ).then((r) => r.json());
  const target = targets.find((t) => t.type === "page");
  assert(target, "Missing browser page target");
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  ws.addEventListener("message", ({ data }) => {
    const m = JSON.parse(data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id);
      pending.delete(m.id);
      clearTimeout(p.timer);
      if (m.error) p.reject(Error(m.error.message));
      else p.resolve(m.result);
    } else if (m.method === "Runtime.exceptionThrown") {
      exceptions.push(
        m.params.exceptionDetails.exception?.description ??
          m.params.exceptionDetails.text,
      );
    }
  });
  await call("Page.enable");
  await call("Runtime.enable");
  await call("Network.enable");
  await call("Page.navigate", { url: base + "/#overview" });
  await query(".onboardingCard .guest");
  await select(".onboardingCard .terminalChoice select", "linux");
  await click(".onboardingCard .guest");
  await query(".overviewDashboard");
  check("Cold launch and guest enrollment");
  await route("#learning", ".learningHub");
  await click('.learningHero a[href="#learning/revision"]');
  await query(".learningPanel");
  await waitFor(
    () =>
      evaluate(
        "[...document.querySelectorAll('.learningPanel button')].some(b=>b.textContent.includes('Begin session'))",
      ),
    "revision start",
  );
  await evaluate(
    "[...document.querySelectorAll('.learningPanel button')].find(b=>b.textContent.includes('Begin session')).click()",
  );
  await click('.revisionChoices input[type="radio"]');
  await evaluate(
    "[...document.querySelectorAll('.learningPanel button')].find(b=>b.textContent.includes('Check answer')).click()",
  );
  await query(".revisionFeedback");
  assert(
    await evaluate(
      "Object.keys(JSON.parse(localStorage.getItem('native2:progress')).learning.revisions).length===1",
    ),
  );
  check("Adaptive recall, scored response and persisted review");
  await route("#learning/plan", ".learningFilters");
  await waitFor(
    () =>
      evaluate(
        "[...document.querySelectorAll('.learningPanel button')].some(b=>b.textContent.includes('Generate weekly plan'))",
      ),
    "planner",
  );
  await evaluate(
    "[...document.querySelectorAll('.learningPanel button')].find(b=>b.textContent.includes('Generate weekly plan')).click()",
  );
  await click('.planItem input[type="checkbox"]');
  assert(
    await evaluate(
      "JSON.parse(localStorage.getItem('native2:progress')).learning.plan.completed.length===1",
    ),
  );
  check("Weekly plan generation and completion persistence");
  await click('button[aria-label="Learning profile"]');
  await query(".profilePanel");
  await call("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
  });
  await call("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
  });
  await waitFor(
    () => evaluate("!document.querySelector('dialog')?.open"),
    "dialog Escape",
  );
  check("Lazy profile and keyboard modal dismissal");
  await click('button[title="Settings"]');
  assert.equal(
    await evaluate("document.querySelector('.terminalChoice select').value"),
    "linux",
  );
  await select(".terminalChoice select", "macos");
  await select("#interface-language", "ar");
  await waitFor(
    () =>
      evaluate(
        "document.documentElement.dir==='rtl'&&document.documentElement.lang==='ar'",
      ),
    "Arabic RTL",
  );
  await click('button[aria-label="إغلاق"]');
  await call("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await route("#learning/plan", ".weeklyPlan");
  assert(
    await evaluate("document.documentElement.scrollWidth<=window.innerWidth+3"),
    "Mobile planner horizontal overflow",
  );
  await click('button[aria-label="تبديل التنقل"]');
  await waitFor(
    () => evaluate("document.querySelector('.workspace').inert===true"),
    "mobile navigation overlay",
  );
  await click('button[aria-label="إغلاق التنقل"]');
  await waitFor(
    () => evaluate("document.querySelector('.workspace').inert===false"),
    "navigation close",
  );
  check("RTL mobile layout and keyboard-safe navigation overlay");
  await call("Emulation.clearDeviceMetricsOverride");
  await click('button[title="الإعدادات"]');
  await select("#interface-language", "en");
  await click('button[aria-label="Close"]');
  const index = JSON.parse(
    readFileSync(join(root, "exports/lesson-index.json"), "utf8"),
  );
  const sample = full
    ? index.map((_, i) => i)
    : [0, 11, 12, 13, 55, 100, 175, 253, 254];
  for (const i of sample) {
    const lesson = index[i];
    await route(lesson.url, ".studio");
    await waitText(".studio h1", lesson.title);
    const expected = index[i + 1]?.url ?? "#projects";
    const next = await evaluate(
      "Array.from(document.querySelectorAll('.studio a')).find(a=>['Next lesson','Projects'].includes(a.textContent.trim()))?.getAttribute('href')",
    );
    assert.equal(next, expected, "Next link for " + lesson.url);
    if (i > 0) {
      const prev = await evaluate(
        "Array.from(document.querySelectorAll('.studio a')).find(a=>a.textContent.trim()==='Previous')?.getAttribute('href')",
      );
      assert.equal(prev, index[i - 1].url);
    }
  }
  check("Canonical Previous/Next links on " + sample.length + " lessons");
  await route("#project-studio", ".devCards");
  await route("#project-studio/tasks", ".devMilestones");
  // Submit actual TypeScript, wait for both workers, then exercise a rendered control.
  await evaluate(`(() => {
    const input = document.querySelector(".playgroundMain textarea");
    const source = 'export function apply(items: string[], input: string): string[] { const v = input.trim(); return !v || items.some(item => item.toLowerCase() === v.toLowerCase()) ? items : [...items, v]; }';
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set.call(input, source);
    input.dispatchEvent(new Event("input", {bubbles:true}));
  })()`);
  await waitFor(
    () =>
      evaluate(
        "JSON.parse(localStorage.getItem('lab-draft:studio-tasks'))?.['logic/apply.ts']?.includes('items.some')",
      ),
    "project edit",
  );
  await click(".devToolbar button.primary");
  await waitFor(
    () =>
      evaluate(
        "document.querySelectorAll('.devMilestones [data-complete=true]').length === 3 && document.querySelector('.devLab')?.textContent.includes('TypeScript passed')",
      ),
    "project validation and type checking",
    45000,
  );
  await click(".playgroundMain .tools button.primary");
  await query(".previewDevice input");
  await evaluate(`(() => {
    const input=document.querySelector(".previewDevice input");
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, "Ship the app");
    input.dispatchEvent(new Event("input",{bubbles:true}));
  })()`);
  await waitFor(
    () =>
      evaluate(
        "document.querySelector('.previewDevice input').value==='Ship the app'",
      ),
    "preview text",
  );
  await click(".previewDevice button.primary");
  await waitText(".previewDevice", "Ship the app");
  check(
    "Project editing, milestone grading, TypeScript worker and interactive preview",
  );
  await route("#lesson/m01-l01", ".authoredTerminalBar");
  await waitText(".authoredTerminalBar", "/Users/you");
  await route("#developer-lab/terminal", ".devTerminal");
  await waitText(".devSplit strong", "macOS");
  check("Terminal preferences from onboarding and Settings in both simulators");
  await route("#developer-lab/network", ".devSplit input[type=range]");
  await route("#developer-lab/database", ".devSplit form textarea");
  await waitText(".devSplit h2", "SQL workspace");
  await route("#developer-lab/architecture", ".devArchitecture");
  await route("#developer-lab/debug", ".devLab textarea");
  check("Project Studio and Developer Lab routes");
  await route("#playground", ".playground");
  await route("#learning/plan", ".weeklyPlan");
  await waitFor(
    () => evaluate("!!navigator.serviceWorker?.controller"),
    "offline installation",
    60000,
  );
  await call("Network.emulateNetworkConditions", {
    offline: true,
    latency: 0,
    downloadThroughput: 0,
    uploadThroughput: 0,
  });
  await call("Page.reload");
  await query(".weeklyPlan");
  assert(
    await evaluate(
      "JSON.parse(localStorage.getItem('native2:progress')).learning.plan.completed.length===1",
    ),
  );
  await call("Network.emulateNetworkConditions", {
    offline: false,
    latency: 0,
    downloadThroughput: -1,
    uploadThroughput: -1,
  });
  check("Offline reload of deferred route with preserved progress");
  assert.deepEqual(exceptions, [], "Uncaught JavaScript exceptions");
  check("No uncaught page exceptions");
  console.log("Browser smoke passed:", checks.length, "checks");
} catch (error) {
  console.error("Browser smoke incomplete:", error.message);
  checks.push({
    name: "Browser smoke",
    status: "failed",
    detail: error.message,
  });
  process.exitCode = 1;
} finally {
  try {
    ws?.close();
  } catch {}
  for (const p of pending.values()) clearTimeout(p.timer);
  browser?.kill();
  server?.kill();
  await pause(200);
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
  } catch {}
  mkdirSync(join(root, "qa"), { recursive: true });
  writeFileSync(
    join(root, "qa/browser-smoke.json"),
    JSON.stringify(
      { completed: !process.exitCode, checks, exceptions, full },
      null,
      2,
    ) + "\n",
  );
}
