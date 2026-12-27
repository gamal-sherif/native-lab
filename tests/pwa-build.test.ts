import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { buildVersionLabel, cacheVersionLabel } from "../src/pwa";

test("build and cache version labels are readable", () => {
  expect(buildVersionLabel("dev")).toBe("Development build");
  expect(buildVersionLabel("abc123def45678")).toBe("Build abc123def45678");
  expect(cacheVersionLabel("native-lab-abc123")).toBe("abc123");
  expect(cacheVersionLabel("other-cache")).toBe("other-cache");
});

test("offline build injects the app build id and uses opt-in service worker updates", () => {
  const source = readFileSync("offline.mjs", "utf8");
  expect(source).toContain('meta name="native-lab-build"');
  expect(source).toContain("version.json");
  expect(source).toContain("native-lab-${rev}");
  expect(source).toContain("SKIP_WAITING");
  expect(source).toContain("GET_VERSION");
  expect(source).toContain("self.skipWaiting()");
  expect(source).not.toContain("await self.skipWaiting()");
  expect(source).toContain('cache: "no-store"');
  expect(source).toContain("await self.clients.claim()");
  expect(source).toContain("await caches.delete(existing)");
  expect(source).toContain("Response.error()");
});
