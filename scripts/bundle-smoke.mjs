/** Execute the actual minified production ESM in a DOM harness.
 * This catches broken chunk imports and initialization regressions. It does not
 * simulate browser layout, Service Workers, actual Workers or physical Android. */
import { JSDOM, VirtualConsole } from "jsdom";
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const root = fileURLToPath(new URL("../", import.meta.url));
const dir = join(root, "dist");
const html = readFileSync(join(dir, "index.html"), "utf8");
const entry = html.match(/<script[^>]+src="\/([^"]+\.js)"/)?.[1];
assert(entry && existsSync(join(dir, entry)), "Missing built entry");
const virtualConsole = new VirtualConsole();
const failures = [];
virtualConsole.on("jsdomError", (e) => {
  if (
    !String(e.message).includes("Could not parse CSS") &&
    !String(e.message).includes("Not implemented")
  )
    failures.push(e.message);
});
const dom = new JSDOM(html, {
  url: "http://127.0.0.1:49099/#overview",
  pretendToBeVisual: true,
  virtualConsole,
});
const window = dom.window;
for (const k of [
  "window",
  "document",
  "navigator",
  "location",
  "history",
  "localStorage",
  "sessionStorage",
  "HTMLElement",
  "HTMLDialogElement",
  "HTMLInputElement",
  "HTMLSelectElement",
  "HTMLLinkElement",
  "Node",
  "Element",
  "SVGElement",
  "Event",
  "CustomEvent",
  "MouseEvent",
  "KeyboardEvent",
  "MutationObserver",
  "getComputedStyle",
  "DOMParser",
  "requestAnimationFrame",
  "cancelAnimationFrame",
]) {
  const value =
    k === "window"
      ? window
      : typeof window[k] === "function" &&
          [
            "getComputedStyle",
            "requestAnimationFrame",
            "cancelAnimationFrame",
          ].includes(k)
        ? window[k].bind(window)
        : window[k];
  Object.defineProperty(globalThis, k, {
    value,
    writable: true,
    configurable: true,
  });
}
globalThis.self = window;
window.scrollTo = () => {};
globalThis.matchMedia = window.matchMedia = () => ({
  matches: false,
  media: "",
  addEventListener() {},
  removeEventListener() {},
});
window.HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute("open", "");
};
window.HTMLDialogElement.prototype.close = function () {
  this.removeAttribute("open");
  this.dispatchEvent(new window.Event("close"));
};
const nativeAppend = document.head.appendChild.bind(document.head);
// Real CSS layout is not emulated. Verify referenced stylesheet files exist before
// allowing Vite's deferred stylesheet preload promise to resolve.
document.head.appendChild = (node) => {
  const result = nativeAppend(node);
  if (node.tagName === "LINK" && node.rel === "stylesheet") {
    const path = new URL(node.href).pathname.slice(1);
    setTimeout(
      () =>
        node.dispatchEvent(
          new window.Event(existsSync(join(dir, path)) ? "load" : "error"),
        ),
      0,
    );
  }
  return result;
};
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(
    typeof input === "string" ? input : (input.url ?? input.href),
    window.location.href,
  );
  if (url.origin === window.location.origin) {
    const path = join(dir, url.pathname.slice(1) || "index.html");
    return existsSync(path)
      ? new Response(readFileSync(path), { status: 200 })
      : new Response(null, { status: 404 });
  }
  return realFetch(input, init);
};
const checks = [];
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function wait(fn, label, timeout = 8000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (fn()) return;
    await pause(25);
  }
  throw Error(
    "Timed out " + label + " — " + document.body.textContent.slice(0, 120),
  );
}
async function find(selector) {
  await wait(() => document.querySelector(selector), selector);
  return document.querySelector(selector);
}
async function route(hash, selector) {
  window.location.hash = hash;
  await find(selector);
  await wait(() => window.location.hash === hash, hash);
  checks.push(hash);
}
process.on("unhandledRejection", (reason) => failures.push(String(reason)));
try {
  await import(pathToFileURL(join(dir, entry)).href);
  (await find(".onboardingCard .guest")).click();
  await find(".overviewDashboard");
  checks.push("overview");
  await route("#learning", ".learningHub");
  await route("#learning/plan", ".learningHub .learningFilters");
  await wait(
    () =>
      [...document.querySelectorAll("button")].some((b) =>
        b.textContent.includes("Generate weekly plan"),
      ),
    "plan controls",
  );
  [...document.querySelectorAll("button")]
    .find((b) => b.textContent.includes("Generate weekly plan"))
    .click();
  await find(".weeklyPlan");
  (await find(".planItem input")).click();
  await wait(
    () =>
      JSON.parse(localStorage.getItem("native2:progress")).learning.plan
        .completed.length === 1,
    "serialized plan completion",
  );
  await route("#library", ".libraryPage");
  await route("#lesson/m02-l01", ".studio");
  await wait(
    () =>
      document.querySelector(".studio h1")?.textContent.includes("Variables"),
    "lesson title",
  );
  assert(
    [...document.querySelectorAll(".studio a")].some(
      (a) =>
        a.getAttribute("href") === "#lesson/m02-l02" &&
        a.textContent.includes("Next"),
    ),
  );
  if (process.argv.includes("--full")) {
    const index = JSON.parse(
      readFileSync(join(root, "exports/lesson-index.json"), "utf8"),
    );
    for (const [i, lesson] of index.entries()) {
      window.location.hash = lesson.url;
      await wait(
        () =>
          document.querySelector(".studio h1")?.textContent.trim() ===
          lesson.title,
        lesson.url,
      );
      const links = [...document.querySelectorAll(".studio a")];
      assert.equal(
        links
          .find((a) =>
            ["Next lesson", "Projects"].includes(a.textContent.trim()),
          )
          ?.getAttribute("href"),
        index[i + 1]?.url ?? "#projects",
        lesson.url + " next",
      );
      if (i > 0)
        assert.equal(
          links
            .find((a) => a.textContent.trim() === "Previous")
            ?.getAttribute("href"),
          index[i - 1].url,
          lesson.url + " previous",
        );
    }
    checks.push("Canonical previous/next on " + index.length + " lessons");
  }
  await route("#project-studio", ".devCards");
  await route("#project-studio/tasks", ".devMilestones");
  await route("#developer-lab/terminal", ".devTerminal");
  await route("#developer-lab/network", ".devSplit form input");
  await wait(
    () =>
      document.querySelector("main h2")?.textContent.includes("HTTP request"),
    "HTTP route",
  );
  await route("#developer-lab/database", ".devTable");
  await wait(
    () =>
      document.querySelector("main h2")?.textContent.includes("SQL workspace"),
    "SQL route",
  );
  await route("#developer-lab/architecture", ".devArchitecture");
  await route("#developer-lab/debug", ".devLab textarea");
  await wait(
    () => document.querySelector("main h2")?.textContent.includes("Bug fixing"),
    "Debug route",
  );
  await route("#roadmap", ".rm-header");
  await route("#playground", ".playground");
  await route("#path", ".studyPath");
  await route("#exam", ".examPage").catch(async () => {
    await wait(
      () =>
        document.querySelector("main h1")?.textContent.includes("final exam"),
      "exam heading",
    );
    checks.push("#exam");
  });
  (await find('button[aria-label="Search"]')).click();
  await find('dialog input[type="search"]');
  checks.push("deferred search");
  assert.deepEqual(failures, [], "Production bundle DOM errors");
  console.log("Production ESM DOM harness passed:", checks.join(", "));
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  mkdirSync(join(root, "qa"), { recursive: true });
  writeFileSync(
    join(root, "qa/bundle-smoke.json"),
    JSON.stringify(
      { completed: !process.exitCode, checks, failures },
      null,
      2,
    ) + "\n",
  );
  dom.window.close();
  setTimeout(() => process.exit(process.exitCode ?? 0), 25).unref();
}
