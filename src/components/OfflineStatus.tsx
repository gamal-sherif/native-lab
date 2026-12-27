import { useEffect, useSyncExternalStore } from "react";
import { CheckCircle2, RefreshCcw, Wifi, WifiOff } from "lucide-react";
import {
  applyUpdate,
  buildVersionLabel,
  cacheVersionLabel,
  checkForUpdate,
  getPwaSnapshot,
  initPwa,
  rebuildOfflineCache,
  refreshCacheInfo,
  subscribePwa,
} from "../pwa";

import { packagedApp } from "../packaged";

export function OfflineStatus() {
  if (packagedApp) {
    return (
      <div className="panel padded stack offlinePanel">
        <strong>Native Lab 0.1.1 · Available offline</strong>
        <small>Lessons are stored in this app. Export a backup before uninstalling or moving to another device.</small>
      </div>
    );
  }
  return <BrowserOfflineStatus />;
}

function BrowserOfflineStatus() {
  const snapshot = useSyncExternalStore(
    subscribePwa,
    getPwaSnapshot,
    getPwaSnapshot,
  );
  useEffect(() => {
    void initPwa();
    void refreshCacheInfo();
    const tick = window.setInterval(() => {
      if (getPwaSnapshot().supported) void refreshCacheInfo();
    }, 4000);
    return () => window.clearInterval(tick);
  }, []);

  const {
    supported,
    production,
    version,
    online,
    phase,
    checking,
    applying,
    rebuilding,
    updateAvailable,
    cacheKeys,
    readyCacheKeys,
    lastChecked,
    message,
  } = snapshot;
  const pageCached = readyCacheKeys.some(
    (key) => cacheVersionLabel(key) === version,
  );
  const cachedBuilds = cacheKeys.map(cacheVersionLabel);
  const readyBuilds = readyCacheKeys.map(cacheVersionLabel);
  const cacheReady = readyCacheKeys.length > 0;
  const busy = checking || applying || rebuilding;

  let status: string;
  if (!supported) {
    status = "Offline cache unavailable on this browser";
  } else if (!production) {
    status = "Offline cache activates in production builds";
  } else if (phase === "error") {
    status = "Offline mode could not start on this browser";
  } else if (rebuilding) {
    status = "Rebuilding offline cache…";
  } else if (updateAvailable) {
    status =
      phase === "update-active"
        ? "New version active — reload to use it"
        : "New version ready — reload to update";
  } else if (cacheReady && pageCached) {
    status = "Offline cache ready";
  } else if (cacheReady) {
    status = `Offline cache ready (${readyBuilds.join(", ")}); this page is ${version === "dev" ? "a development build" : version}`;
  } else if (online) {
    status = "Offline cache is still installing; keep this page open online";
  } else {
    status = "Offline cache not installed — connect and reload once online";
  }

  const rebuildDisabled = busy || !online || !supported || !production;

  return (
    <div className="panel padded stack offlinePanel">
      <div className="flex wrap offlineHead">
        <div className="flex grow offlineOnline">
          {online ? <Wifi /> : <WifiOff />}
          <strong>{online ? "Browser online" : "Browser offline"}</strong>
        </div>
        <span className="offlineBuildPill" title="Loaded page build">
          {buildVersionLabel(version)}
        </span>
      </div>

      <div className="flex wrap offlineStatusRow">
        {status === "Offline cache ready" && (
          <CheckCircle2 className="success" />
        )}
        <small role="status">{status}</small>
      </div>

      {cachedBuilds.length > 0 && (
        <div className="offlineCaches">
          <small>Cached offline builds</small>
          <div className="flex wrap">
            {cachedBuilds.map((build) => (
              <code
                className={
                  "offlineBuildTag" +
                  (readyBuilds.includes(build) ? " ready" : "")
                }
                key={build}
              >
                {build}
              </code>
            ))}
          </div>
        </div>
      )}

      {updateAvailable && (
        <div className="offlineUpdateBox">
          <div className="grow stack">
            <strong>
              {phase === "update-active"
                ? "New version active"
                : "New version ready"}
            </strong>
            <small>
              {phase === "update-active"
                ? "Reload to load the latest interface."
                : "The new build is downloaded and waiting to activate."}
            </small>
          </div>
          <button
            type="button"
            className="primary"
            onClick={applyUpdate}
            disabled={applying}
          >
            {applying ? "Reloading…" : "Reload to update"}
          </button>
        </div>
      )}

      <div className="flex wrap offlineActions">
        <button
          type="button"
          className="sub"
          onClick={() => void checkForUpdate(true)}
          disabled={busy || !supported}
        >
          <RefreshCcw size={15} />
          {checking ? "Checking…" : "Check for updates"}
        </button>
        <button
          type="button"
          className="sub"
          onClick={() => void rebuildOfflineCache()}
          disabled={rebuildDisabled}
          title={
            !online
              ? "Connect to the internet before rebuilding the offline cache"
              : !production
                ? "Offline cache rebuilding runs in production builds"
                : "Clear cached files and reinstall the latest build"
          }
        >
          {rebuilding ? "Rebuilding…" : "Rebuild offline cache"}
        </button>
      </div>

      {message && (
        <small role="status" className="offlineMessage">
          {message}
        </small>
      )}
      {lastChecked && (
        <small>
          Last update check: {new Date(lastChecked).toLocaleTimeString()}
        </small>
      )}
      <small>
        Offline mode requires an installed service worker and cached assets.
        Rebuild the cache after updating if older builds remain on this device.
        External documentation and Expo links remain online-only. Install this
        app from your browser menu to use it like a standalone Android app.
      </small>
    </div>
  );
}
