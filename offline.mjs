import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const assets = readdirSync("dist/assets")
  .sort()
  .map((f) => "/assets/" + f);
const rootFiles = readdirSync("dist")
  .sort()
  .filter((f) => /\.(png|svg|webmanifest|ico)$/.test(f))
  .map((f) => "/" + f);
const files = [...rootFiles, ...assets];
const rawHtml = readFileSync("dist/index.html", "utf8");
const cleanHtml = rawHtml.replace(
  /\s*<meta name="native-lab-build"[^>]*>/g,
  "",
);
const rev = createHash("sha256")
  .update(cleanHtml)
  .update(readFileSync("offline.mjs"))
  .update(files.join("|"))
  .update(
    rootFiles
      .map((file) => readFileSync("dist" + file).toString("base64"))
      .join("|"),
  )
  .digest("hex")
  .slice(0, 14);

if (!cleanHtml.includes("</head>"))
  throw new Error("Missing head in index.html");
const versionedHtml = cleanHtml.replace(
  "</head>",
  `    <meta name="native-lab-build" content="${rev}" />\n  </head>`,
);
writeFileSync("dist/index.html", versionedHtml);
writeFileSync(
  "dist/version.json",
  JSON.stringify({ version: rev, files: files.length }, null, 2) + "\n",
);

writeFileSync(
  "dist/sw.js",
  `const base = new URL(self.registration.scope).pathname;
const prefix = base === "/" ? "native-lab-" : "native-lab:" + base + ":";
const key = base === "/" ? "native-lab-${rev}" : prefix + "${rev}";
const version = "${rev}";
const files = ${JSON.stringify(files)}.map(file => base + file.slice(1));

self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(key);
      try {
        // Limit background work so the first lesson can render while assets cache.
        for (let start = 0; start < files.length; start += 4) {
          const results = await Promise.allSettled(
            files.slice(start, start + 4).map(async (url) => {
              const res = await fetch(url, { cache: "reload" });
              if (
                !res.ok ||
                res.redirected ||
                res.headers.get("content-type")?.includes("text/html")
              )
                throw Error("Asset unavailable: " + url);
              await cache.put(url, res);
            }),
          );
          if (results.some((result) => result.status === "rejected"))
            throw Error("Offline download incomplete");
        }
        const res = await fetch(base, { cache: "reload" });
        if (
          !res.ok ||
          res.redirected ||
          !(await res.clone().text()).includes('id="root"')
        )
          throw Error("Unavailable");
        await cache.put(base, res);
      } catch (error) {
        // Do not advertise a partially downloaded release as offline-ready.
        // Older version caches remain intact until a successful activation.
        await caches.delete(key);
        throw error;
      }
    })(),
  ),
);

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
  if (event.data && event.data.type === "GET_VERSION" && event.source)
    event.source.postMessage({ type: "VERSION", version });
});

self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const existing of await caches.keys())
        if (existing.startsWith(prefix) && existing !== key)
          await caches.delete(existing);
      await self.clients.claim();
    })(),
  ),
);

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== "GET")
    return;
  if (
    event.request.mode === "navigate" &&
    [base, base + "index.html"].includes(url.pathname)
  ) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" }).catch(async () => {
        const cached = await caches.open(key);
        return (await cached.match(base)) || Response.error();
      }),
    );
  } else if (files.includes(url.pathname)) {
    event.respondWith(
      caches
        .open(key)
        .then(
          async (cache) =>
            (await cache.match(url.pathname)) || fetch(event.request),
        ),
    );
  }
});
`,
);

console.log("Service worker built:", rev, "with", files.length, "assets");
