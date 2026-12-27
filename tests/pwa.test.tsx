// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { PwaSnapshot } from "../src/pwa";

const pwa = vi.hoisted(() => {
  const listeners = new Set<() => void>();
  const calls = { init: 0, apply: 0, check: 0, rebuild: 0, refresh: 0 };
  const state = { current: null as unknown };
  return {
    listeners,
    calls,
    state,
    set(patch: Record<string, unknown>) {
      state.current = { ...(state.current as object), ...patch };
      for (const listener of listeners) listener();
    },
  };
});

vi.mock("../src/pwa", () => ({
  subscribePwa: (listener: () => void) => {
    pwa.listeners.add(listener);
    return () => {
      pwa.listeners.delete(listener);
    };
  },
  getPwaSnapshot: () => pwa.state.current,
  initPwa: () => {
    pwa.calls.init += 1;
    return Promise.resolve();
  },
  checkForUpdate: () => {
    pwa.calls.check += 1;
    return Promise.resolve(false);
  },
  applyUpdate: () => {
    pwa.calls.apply += 1;
  },
  rebuildOfflineCache: () => {
    pwa.calls.rebuild += 1;
    return Promise.resolve(true);
  },
  refreshCacheInfo: () => {
    pwa.calls.refresh += 1;
    return Promise.resolve();
  },
  buildVersionLabel: (version: string) =>
    version === "dev" ? "Development build" : "Build " + version,
  cacheVersionLabel: (key: string) => key.replace("native-lab-", ""),
}));

import { OfflineStatus } from "../src/components/OfflineStatus";
import { PwaUpdateBanner } from "../src/components/PwaUpdateBanner";

function snapshot(overrides: Partial<PwaSnapshot> = {}): PwaSnapshot {
  return {
    supported: true,
    production: true,
    version: "abc123def45678",
    online: true,
    phase: "ready",
    checking: false,
    applying: false,
    rebuilding: false,
    updateAvailable: false,
    cacheKeys: ["native-lab-abc123def45678"],
    readyCacheKeys: ["native-lab-abc123def45678"],
    lastChecked: null,
    message: "",
    ...overrides,
  };
}

beforeEach(() => {
  pwa.calls.init = 0;
  pwa.calls.apply = 0;
  pwa.calls.check = 0;
  pwa.calls.rebuild = 0;
  pwa.calls.refresh = 0;
  pwa.listeners.clear();
  pwa.state.current = snapshot();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("global update banner reloads, dismisses and handles active updates", () => {
  const idle = render(<PwaUpdateBanner />);
  expect(idle.container.querySelector(".pwaUpdateBanner")).toBeNull();
  expect(pwa.calls.init).toBe(1);
  idle.unmount();

  pwa.state.current = snapshot({
    updateAvailable: true,
    phase: "update-waiting",
  });
  const waiting = render(<PwaUpdateBanner />);
  expect(screen.getByText("New version available")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Reload" }));
  expect(pwa.calls.apply).toBe(1);
  fireEvent.click(
    screen.getByRole("button", { name: "Dismiss update notice" }),
  );
  expect(waiting.container.querySelector(".pwaUpdateBanner")).toBeNull();
  waiting.unmount();

  pwa.state.current = snapshot({
    updateAvailable: true,
    phase: "update-active",
  });
  render(<PwaUpdateBanner />);
  expect(screen.getByText("New version active")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Reload" }));
  expect(pwa.calls.apply).toBe(2);
});

test("Settings offline panel shows build/cache state and runs cache actions", () => {
  pwa.state.current = snapshot({
    cacheKeys: ["native-lab-abc123def45678", "native-lab-old99999999999"],
    readyCacheKeys: [
      "native-lab-abc123def45678",
      "native-lab-old99999999999",
    ],
  });
  const view = render(<OfflineStatus />);

  expect(screen.getByText("Build abc123def45678")).toBeTruthy();
  expect(screen.getByText("Offline cache ready")).toBeTruthy();
  expect(screen.getByText("Cached offline builds")).toBeTruthy();
  expect(screen.getByText("abc123def45678")).toBeTruthy();
  expect(screen.getByText("old99999999999")).toBeTruthy();
  expect(pwa.calls.init).toBe(1);
  expect(pwa.calls.refresh).toBeGreaterThanOrEqual(1);

  fireEvent.click(
    screen.getByRole("button", { name: /Check for updates/ }),
  );
  expect(pwa.calls.check).toBe(1);
  fireEvent.click(
    screen.getByRole("button", { name: /Rebuild offline cache/ }),
  );
  expect(pwa.calls.rebuild).toBe(1);

  // A waiting worker surfaces an immediate reload action in Settings too.
  act(() => {
    pwa.set({
      updateAvailable: true,
      phase: "update-waiting",
      message: "A new version is ready. Reload to update.",
    });
  });
  expect(screen.getByText(/New version ready — reload to update/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Reload to update" }));
  expect(pwa.calls.apply).toBe(1);

  // Offline disables the rebuild action until a connection returns.
  act(() => {
    pwa.set({
      online: false,
      updateAvailable: false,
      phase: "ready",
    });
  });
  expect(screen.getByText("Browser offline")).toBeTruthy();
  expect(
    (
      screen.getByRole("button", {
        name: /Rebuild offline cache/,
      }) as HTMLButtonElement
    ).disabled,
  ).toBe(true);
  view.unmount();
});

test("Settings offline panel warns when the cached build differs from the loaded page", () => {
  pwa.state.current = snapshot({
    version: "newbuild0000000",
    cacheKeys: ["native-lab-oldbuild000000"],
    readyCacheKeys: ["native-lab-oldbuild000000"],
  });
  render(<OfflineStatus />);
  expect(screen.getByText("Build newbuild0000000")).toBeTruthy();
  expect(
    screen.getByText(
      /Offline cache ready \(oldbuild000000\); this page is newbuild0000000/,
    ),
  ).toBeTruthy();
});

test("Settings offline panel reports unsupported browsers and dev builds", () => {
  pwa.state.current = snapshot({
    supported: false,
    production: false,
    phase: "unsupported",
    cacheKeys: [],
    readyCacheKeys: [],
  });
  const first = render(<OfflineStatus />);
  expect(
    screen.getByText("Offline cache unavailable on this browser"),
  ).toBeTruthy();
  expect(
    (
      screen.getByRole("button", {
        name: /Rebuild offline cache/,
      }) as HTMLButtonElement
    ).disabled,
  ).toBe(true);
  first.unmount();
  pwa.state.current = snapshot({
    supported: true,
    production: false,
    phase: "dev",
    cacheKeys: [],
    readyCacheKeys: [],
    version: "dev",
  });
  render(<OfflineStatus />);
  expect(
    screen.getByText("Offline cache activates in production builds"),
  ).toBeTruthy();
  expect(screen.getByText("Development build")).toBeTruthy();
});
