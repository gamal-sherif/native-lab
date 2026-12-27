import { useEffect, useState, useSyncExternalStore } from "react";
import { RefreshCcw } from "lucide-react";
import { PixelGlyph } from "./PixelUIIcons";
import {
  applyUpdate,
  getPwaSnapshot,
  initPwa,
  subscribePwa,
} from "../pwa";

export function PwaUpdateBanner() {
  const snapshot = useSyncExternalStore(
    subscribePwa,
    getPwaSnapshot,
    getPwaSnapshot,
  );
  const [dismissedKey, setDismissedKey] = useState("");

  useEffect(() => {
    void initPwa();
  }, []);

  if (!snapshot.updateAvailable) return null;
  const updateKey =
    snapshot.phase === "update-active"
      ? "active:" + snapshot.version
      : "waiting:" + snapshot.version;
  if (dismissedKey === updateKey) return null;
  const active = snapshot.phase === "update-active";

  return (
    <aside
      className="pwaUpdateBanner"
      role="status"
      aria-live="polite"
      aria-label="Application update"
    >
      <span className="pwaUpdateIcon" aria-hidden="true">
        <RefreshCcw size={16} />
      </span>
      <div className="grow stack pwaUpdateCopy">
        <strong>{active ? "New version active" : "New version available"}</strong>
        <small>
          {active
            ? "Reload this tab to use the latest build."
            : "A fresh build is downloaded and ready to install."}
        </small>
      </div>
      <button
        type="button"
        className="primary pwaUpdateReload"
        onClick={applyUpdate}
        disabled={snapshot.applying}
      >
        {snapshot.applying ? "Reloading…" : "Reload"}
      </button>
      <button
        type="button"
        className="icon pwaUpdateDismiss"
        aria-label="Dismiss update notice"
        onClick={() => setDismissedKey(updateKey)}
      >
        <PixelGlyph name="close" size={15} />
      </button>
    </aside>
  );
}
