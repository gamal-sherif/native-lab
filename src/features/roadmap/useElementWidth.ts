import { useLayoutEffect, useRef, useState } from "react";

/**
 * Measures an element's width and keeps it in sync with resize events.
 * Falls back to a sensible wide layout when layout APIs are unavailable.
 */
export function useElementWidth<T extends HTMLElement>(fallback = 1080) {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(fallback);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const apply = (next: number) => {
      if (!Number.isFinite(next) || next <= 0) return;
      setWidth((previous) =>
        Math.abs(previous - next) < 0.5 ? previous : next,
      );
    };
    const measure = () => apply(element.getBoundingClientRect().width);

    measure();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) apply(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}
