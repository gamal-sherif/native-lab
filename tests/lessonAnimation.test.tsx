// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { LessonAnimation } from "../src/features/LessonAnimation";
import { lessonMotions } from "../src/content/lessonMotion";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test("animation auto-advances, pauses, steps, changes speed, keyboard controls and replay", () => {
  vi.useFakeTimers();
  Object.defineProperty(document, "hidden", {
    configurable: true,
    value: false,
  });
  render(<LessonAnimation id={25} spec={lessonMotions[25]} />);
  expect(screen.getByText("Step 1 of 9")).toBeTruthy();

  act(() => {
    vi.advanceTimersByTime(2600);
  });
  expect(screen.getByText("Step 2 of 9")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
  expect(screen.getByRole("button", { name: "Play animation" })).toBeTruthy();
  act(() => {
    vi.advanceTimersByTime(10000);
  });
  expect(screen.getByText("Step 2 of 9")).toBeTruthy();

  const anim = document.querySelector(".lessonAnimation")!;
  fireEvent.keyDown(anim, { key: "ArrowRight" });
  expect(screen.getByText("Step 3 of 9")).toBeTruthy();
  fireEvent.keyDown(anim, { key: "ArrowLeft" });
  expect(screen.getByText("Step 2 of 9")).toBeTruthy();

  const speed = screen.getByLabelText("Animation speed");
  fireEvent.change(speed, { target: { value: "1.5" } });
  fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
  act(() => {
    vi.advanceTimersByTime(1800);
  });
  expect(screen.getByText("Step 3 of 9")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Replay animation" }));
  expect(screen.getByText("Step 1 of 9")).toBeTruthy();
});

test("reduced motion starts static on the final meaningful step", () => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener() {},
      removeEventListener() {},
    })),
  );
  render(<LessonAnimation id={25} spec={lessonMotions[25]} />);
  expect(screen.getByText("Step 9 of 9")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Play animation" })).toBeTruthy();
  expect(screen.getByText(/Static mode/)).toBeTruthy();
});
