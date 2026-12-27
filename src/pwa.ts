import { packagedApp } from "./packaged";

export type PwaPhase =
  | "unsupported"
  | "dev"
  | "checking"
  | "ready"
  | "update-waiting"
  | "update-active"
  | "error";

export type PwaSnapshot = {
  supported: boolean;
  production: boolean;
  version: string;
  online: boolean;
  phase: PwaPhase;
  checking: boolean;
  applying: boolean;
  rebuilding: boolean;
  updateAvailable: boolean;
  cacheKeys: string[];
  readyCacheKeys: string[];
  lastChecked: number | null;
  message: string;
};

const base = import.meta.env.BASE_URL || "/";
const CACHE_PREFIX = base === "/" ? "native-lab-" : "native-lab:" + base + ":";
const hasSupport = () =>
  typeof navigator !== "undefined" &&
  "serviceWorker" in navigator &&
  typeof caches !== "undefined";

function readBuildVersion() {
  if (typeof document === "undefined") return "dev";
  return (
    document
      .querySelector('meta[name="native-lab-build"]')
      ?.getAttribute("content") || "dev"
  );
}

let state: PwaSnapshot = {
  supported: typeof navigator !== "undefined" ? hasSupport() : false,
  production: !!import.meta.env.PROD,
  version: readBuildVersion(),
  online: typeof navigator !== "undefined" ? navigator.onLine : true,
  phase:
    typeof navigator !== "undefined" && hasSupport()
      ? import.meta.env.PROD
        ? "checking"
        : "dev"
      : "unsupported",
  checking: false,
  applying: false,
  rebuilding: false,
  updateAvailable: false,
  cacheKeys: [],
  readyCacheKeys: [],
  lastChecked: null,
  message: "",
};
let registration: ServiceWorkerRegistration | null = null;
let initialized = false;
let hadController = false;
let reloading = false;
const watchedRegistrations = new WeakSet<object>();
const watchedWorkers = new WeakSet<object>();
const listeners = new Set<() => void>();

function emit(patch: Partial<PwaSnapshot>) {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}

export function subscribePwa(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getPwaSnapshot() {
  return state;
}

export function cacheVersionLabel(key: string) {
  return key.startsWith(CACHE_PREFIX) ? key.slice(CACHE_PREFIX.length) : key;
}

export function buildVersionLabel(version: string) {
  return version === "dev" ? "Development build" : "Build " + version;
}

export async function refreshCacheInfo() {
  if (typeof caches === "undefined") {
    emit({ cacheKeys: [], readyCacheKeys: [] });
    return;
  }
  try {
    const keys = (await caches.keys())
      .filter((key) => key.startsWith(CACHE_PREFIX))
      .sort();
    const ready: string[] = [];
    for (const key of keys) {
      const cache = await caches.open(key);
      if (await cache.match(base)) ready.push(key);
    }
    emit({ cacheKeys: keys, readyCacheKeys: ready });
  } catch {
    emit({ cacheKeys: [], readyCacheKeys: [] });
  }
}

function markUpdateWaiting() {
  if (!navigator.serviceWorker.controller) return;
  emit({
    phase: "update-waiting",
    updateAvailable: true,
    checking: false,
    applying: false,
    message: "A new version is ready. Reload to update.",
  });
}

function watchWorker(worker: ServiceWorker | null) {
  if (!worker || watchedWorkers.has(worker)) return;
  watchedWorkers.add(worker);
  const onState = () => {
    if (worker.state === "installed" && navigator.serviceWorker.controller) {
      markUpdateWaiting();
    } else if (worker.state === "activated") {
      void refreshCacheInfo();
    }
  };
  worker.addEventListener("statechange", onState);
  if (worker.state === "installed" && navigator.serviceWorker.controller) {
    onState();
  }
}

function attachRegistration(reg: ServiceWorkerRegistration) {
  registration = reg;
  if (!watchedRegistrations.has(reg)) {
    watchedRegistrations.add(reg);
    reg.addEventListener("updatefound", () => {
      watchWorker(reg.installing);
      watchWorker(reg.waiting);
    });
  }
  watchWorker(reg.installing);
  watchWorker(reg.waiting);
  if (reg.waiting && navigator.serviceWorker.controller) markUpdateWaiting();
}

function onControllerChange() {
  void refreshCacheInfo();
  if (reloading) {
    reloading = false;
    window.location.reload();
    return;
  }
  if (hadController) {
    emit({
      phase: "update-active",
      updateAvailable: true,
      applying: false,
      checking: false,
      message: "A new version is active. Reload to use it.",
    });
  } else {
    hadController = true;
    emit({
      phase: "ready",
      updateAvailable: false,
      checking: false,
    });
  }
}

export async function initPwa() {
  if (initialized || packagedApp) return;
  initialized = true;
  const supported = hasSupport();
  emit({
    supported,
    production: !!import.meta.env.PROD,
    version: readBuildVersion(),
    online: typeof navigator !== "undefined" ? navigator.onLine : true,
    phase: !supported
      ? "unsupported"
      : import.meta.env.PROD
        ? "checking"
        : "dev",
  });
  if (typeof window !== "undefined") {
    window.addEventListener("online", () => {
      emit({ online: true });
      void refreshCacheInfo();
      if (state.production) void checkForUpdate(false);
    });
    window.addEventListener("offline", () => {
      emit({ online: false });
    });
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (
          document.visibilityState === "visible" &&
          state.production &&
          typeof navigator !== "undefined" &&
          navigator.onLine
        ) {
          void checkForUpdate(false);
        }
      });
    }
    window.setInterval(
      () => {
        if (
          state.production &&
          document.visibilityState === "visible" &&
          navigator.onLine
        ) {
          void checkForUpdate(false);
        }
      },
      5 * 60 * 1000,
    );
  }
  await refreshCacheInfo();
  if (!supported || !import.meta.env.PROD) return;
  hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener(
    "controllerchange",
    onControllerChange,
  );
  try {
    const reg = await navigator.serviceWorker.register(base + "sw.js", {
      scope: base,
    });
    attachRegistration(reg);
    emit({
      phase: reg.waiting ? "update-waiting" : "ready",
      updateAvailable: !!(reg.waiting && navigator.serviceWorker.controller),
      checking: false,
      message: reg.waiting ? "A new version is ready. Reload to update." : "",
    });
    await checkForUpdate(false);
  } catch {
    emit({
      phase: "error",
      checking: false,
      message: "Offline mode could not start on this browser.",
    });
  }
}

export async function checkForUpdate(manual = false) {
  if (!getPwaSnapshot().supported) {
    if (manual) {
      emit({
        lastChecked: Date.now(),
        message: "Offline update checks are unavailable on this browser.",
      });
    }
    return false;
  }
  if (!import.meta.env.PROD) {
    if (manual) {
      emit({
        lastChecked: Date.now(),
        message: "Update checks run in the production build.",
      });
    }
    return false;
  }
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    if (manual) {
      emit({
        online: false,
        lastChecked: Date.now(),
        message: "Offline — connect to the internet to check for updates.",
      });
    }
    return false;
  }
  emit({
    online: true,
    checking: true,
    message: manual ? "Checking for updates…" : state.message,
  });
  try {
    const reg =
      registration ?? (await navigator.serviceWorker.getRegistration(base));
    if (reg) {
      registration = reg;
      attachRegistration(reg);
      await reg.update();
      attachRegistration(reg);
      if (!reg.waiting && !getPwaSnapshot().updateAvailable) {
        emit({
          phase: "ready",
          message: manual ? "You are using the latest build." : "",
        });
      } else if (reg.waiting && manual) {
        markUpdateWaiting();
      }
    }
    await refreshCacheInfo();
    emit({
      checking: false,
      lastChecked: Date.now(),
    });
    return getPwaSnapshot().updateAvailable;
  } catch {
    emit({
      checking: false,
      lastChecked: Date.now(),
      message: "Could not check for updates right now. Try again when online.",
    });
    return false;
  }
}

export function applyUpdate() {
  if (getPwaSnapshot().applying) return;
  const waiting = registration?.waiting;
  if (waiting) {
    reloading = true;
    emit({ applying: true, message: "Applying update…" });
    waiting.postMessage({ type: "SKIP_WAITING" });
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        if (getPwaSnapshot().applying) {
          reloading = false;
          window.location.reload();
        }
      }, 2500);
    }
    return;
  }
  if (getPwaSnapshot().updateAvailable) {
    reloading = true;
    window.location.reload();
  }
}

export async function rebuildOfflineCache() {
  const snapshot = getPwaSnapshot();
  if (!snapshot.supported) {
    emit({ message: "Offline cache is unavailable on this browser." });
    return false;
  }
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    emit({
      online: false,
      message: "Connect to the internet before rebuilding the offline cache.",
    });
    return false;
  }
  emit({
    rebuilding: true,
    updateAvailable: false,
    applying: false,
    checking: false,
    message: "Clearing cache and reinstalling the latest build…",
  });
  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    const scope = new URL(base, window.location.origin).href;
    await Promise.all(
      regs.filter((reg) => reg.scope === scope).map((reg) => reg.unregister()),
    );
    if (typeof caches !== "undefined") {
      const keys = (await caches.keys()).filter((key) =>
        key.startsWith(CACHE_PREFIX),
      );
      await Promise.all(keys.map((key) => caches.delete(key)));
    }
    registration = null;
    hadController = false;
    reloading = false;
    emit({
      rebuilding: false,
      cacheKeys: [],
      readyCacheKeys: [],
      phase: "checking",
      message: "Offline cache cleared. Reloading to install the latest build…",
    });
    if (typeof window !== "undefined") window.location.reload();
    return true;
  } catch {
    emit({
      rebuilding: false,
      message: "Could not rebuild the offline cache. Try again when online.",
    });
    return false;
  }
}
