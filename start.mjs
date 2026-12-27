// Serve only the bundled production build on this computer.
import { createServer } from "node:http";
import { readFile, readdir, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname } from "node:path";
const root = fileURLToPath(new URL("./dist/", import.meta.url));
const mime = {
  ".txt": "text/plain; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json",
  ".json": "application/json",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".wasm": "application/wasm",
};
const allowed = new Set();
async function collect(dir = "") {
  for (const file of await readdir(root + dir, { withFileTypes: true })) {
    if (file.isDirectory()) await collect(dir + file.name + "/");
    else if (file.isFile()) allowed.add(dir + file.name);
  }
}
try {
  await access(root + "index.html");
} catch {
  console.error(
    "No production build found. Run npm ci and npm run build first, or use npm run dev for development.",
  );
  process.exit(1);
}
await collect();
const host = "127.0.0.1";
const preferred = Number(process.argv[2] ?? 4173);
if (!Number.isInteger(preferred) || preferred < 1 || preferred > 65535) {
  console.error("Use node start.mjs followed by a port between 1 and 65535.");
  process.exit(1);
}
let port = preferred;
const server = createServer(async (req, res) => {
  try {
    if (
      ![host + ":" + port, "localhost:" + port].includes(req.headers.host) ||
      !["GET", "HEAD"].includes(req.method)
    ) {
      res.writeHead(403).end();
      return;
    }
    const path =
      new URL(req.url, "http://" + host).pathname.slice(1) || "index.html";
    if (!allowed.has(path)) {
      res.writeHead(404).end();
      return;
    }
    const file = await readFile(root + path);
    res.writeHead(200, {
      "Content-Type": mime[extname(path)] || "application/octet-stream",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(req.method === "HEAD" ? undefined : file);
  } catch {
    res.writeHead(400).end();
  }
});
server.on("error", (e) => {
  if (e.code === "EADDRINUSE" && port < preferred + 50 && port < 65535) {
    port += 1;
    server.listen(port, host);
    return;
  }
  console.error(e.message);
  process.exitCode = 1;
});
server.once("listening", () => {
  if (port !== preferred) {
    console.log("Port " + preferred + " is busy. Using " + port + " instead.");
    console.log(
      "Progress is stored separately for each port. To reuse this address, run node start.mjs " +
        port,
    );
  }
  console.log(
    "Open http://" +
      host +
      ":" +
      port +
      " in your browser. Press Ctrl+C to stop.",
  );
});
server.listen(port, host);
