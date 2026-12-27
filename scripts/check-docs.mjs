import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, resolve, relative, sep, extname } from "node:path";

const read = (file) => readFileSync(file, "utf8");
const json = (file) => JSON.parse(read(file));
const md = ["docs", ".github"]
  .flatMap((dir) =>
    readdirSync(dir, { recursive: true }).map((file) => resolve(dir, file)),
  )
  .concat(readdirSync(".").map((file) => resolve(file)))
  .filter((file) => file.endsWith(".md"));
const links = new Set();
let count = 0;
const slug = (title) =>
  title
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N} _-]/gu, "")
    .replaceAll(" ", "-");
const headings = (file) =>
  [...read(file).matchAll(/^#+\s+(.+)$/gm)].map((m) => slug(m[1]));
for (const file of md) {
  const source = read(file).replace(
    /^\x60{3}[^\n]*\n[\s\S]*?^\x60{3}\s*$/gm,
    "",
  );
  for (const match of source.matchAll(
    /\]\(([^)\s]+)|\b(?:href|src)=["']([^"']+)["']/gi,
  )) {
    const ref = match[1] ?? match[2];
    if (/^(https?:|mailto:)/i.test(ref)) continue;
    const [path, id] = decodeURIComponent(ref).split("#");
    assert(
      !/^(?:[a-z]+:|\/)/i.test(path),
      "Use a relative path in " + file + " for " + ref,
    );
    const target = path ? resolve(dirname(file), path) : file;
    const label = relative(".", file) + " -> " + ref;
    assert(target.startsWith(process.cwd() + sep), label);
    const info = statSync(target, { throwIfNoEntry: false });
    assert(info && (info.isDirectory() || info.size > 0), label);
    if (id && target.endsWith(".md"))
      assert(headings(target).includes(id), label);
    links.add(target);
    count++;
  }
}
for (const name of readdirSync("docs/media")) {
  const file = resolve("docs/media", name);
  assert(links.has(file), "Unlinked media " + name);
  const bytes = readFileSync(file);
  const type = extname(name);
  if (type === ".gif")
    assert.match(bytes.toString("ascii", 0, 6), /^GIF8[79]a$/);
  if (type === ".mp4") assert.equal(bytes.toString("ascii", 4, 8), "ftyp");
  if (type === ".webp") assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  if (type === ".svg") assert.match(bytes.toString(), /<svg\b/);
}
const preview = readFileSync("docs/brand/social-preview.png");
assert.equal(preview.toString("hex", 0, 8), "89504e470d0a1a0a");
assert.deepEqual(
  [preview.readUInt32BE(16), preview.readUInt32BE(20)],
  [1280, 640],
);
assert(preview.length < 1_000_000);
const pkg = json("package.json");
const lock = json("package-lock.json");
assert.equal(pkg.version, lock.version);
assert.equal(pkg.version, lock.packages[""].version);
assert.equal(pkg.license, "MIT");
assert.match(read("LICENSE"), /^MIT License/);
const manifest = json("public/manifest.webmanifest");
assert.equal(manifest.scope, "./");
assert.equal(manifest.start_url, "./");
for (const icon of manifest.icons) {
  assert(icon.src.startsWith("./"));
  assert(statSync(resolve("public", icon.src)).size > 0);
}
console.log(
  "Verified " +
    count +
    " local references in " +
    md.length +
    " documents, media headers, app icons and release metadata.",
);
