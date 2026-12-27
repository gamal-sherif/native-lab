import { useEffect, useRef, useState } from "react";
import { PixelGlyph } from "./PixelUIIcons";

export async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  if (typeof document === "undefined") throw new Error("Clipboard unavailable");
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok =
    typeof document.execCommand === "function" && document.execCommand("copy");
  document.body.removeChild(area);
  if (!ok) throw new Error("Copy failed");
}

export function CopyButton({
  text,
  compact = false,
  iconOnly = false,
  title = "Copy code",
  className = "",
}: {
  text: string;
  compact?: boolean;
  iconOnly?: boolean;
  title?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await copyText(text);
      setState("copied");
    } catch {
      setState("error");
    }
    timer.current = window.setTimeout(() => setState("idle"), 1900);
  }
  const label =
    state === "copied" ? "Copied!" : state === "error" ? "Select text" : "Copy";
  const ariaLabel =
    state === "copied"
      ? "Copied"
      : state === "error"
        ? "Copy failed"
        : title;
  return (
    <>
      <button
        type="button"
        className={`copyBtn ${state}${compact ? " compact" : ""}${iconOnly ? " iconOnly" : ""}${className ? " " + className : ""}`}
        onClick={copy}
        title={
          state === "copied"
            ? "Copied to clipboard"
            : state === "error"
              ? "Clipboard blocked: select the text and copy manually"
              : title
        }
        aria-label={iconOnly ? ariaLabel : undefined}
      >
        <span className="copyIcon" key={state} aria-hidden="true">
          <PixelGlyph
            name={state === "copied" ? "check" : "copy"}
            size={15}
          />
        </span>
        {!iconOnly && (
          <span className="copyLabel" key={`label-${state}`}>
            {label}
          </span>
        )}
        {state === "copied" && <span className="copySpark" aria-hidden="true" />}
      </button>
      <span className="copyStatus" aria-live="polite">
        {state === "copied"
          ? "Copied to clipboard"
          : state === "error"
            ? "Copy failed. Select the text manually."
            : ""}
      </span>
    </>
  );
}
