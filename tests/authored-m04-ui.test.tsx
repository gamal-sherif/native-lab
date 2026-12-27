import { lessonRoute } from "../src/content/v7/catalog";
// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { App } from "../src/app/App";
import { key, migrate, validate } from "../src/storage/progress";

function seed(overrides: Record<string, unknown> = {}) {
  const record = validate({
    ...migrate(() => null),
    name: "Alex Hassan",
    ...overrides,
  } as never);
  localStorage.setItem(key, JSON.stringify(record));
  return record;
}
function openLesson(id: string) {
  window.history.replaceState({}, "", "/#lesson/" + lessonRoute(id));
  return render(<App />);
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

test("Module m04 batch 1 labs teach composition, hook rules and effect cleanup", () => {
  seed();
  // Component composition & lifted state lab.
  let view = openLesson("m04-v3-01");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("reactComposition");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("CompositionDemo");
  fireEvent.click(demo.getByRole("button", { name: "Order summary" }));
  let preview =
    view.container.querySelector(".authoredCompositionPreview")?.textContent ??
    "";
  expect(preview).toContain("2 tasks due");
  expect(preview).toContain("Tea · Bread");
  fireEvent.click(demo.getByRole("button", { name: "Empty children" }));
  preview =
    view.container.querySelector(".authoredCompositionPreview")?.textContent ??
    "";
  expect(preview).toContain("No tasks yet");
  fireEvent.click(demo.getByRole("button", { name: "Nested panels" }));
  preview =
    view.container.querySelector(".authoredCompositionPreview")?.textContent ??
    "";
  expect(preview).toContain("Inner Panel: Tea");
  fireEvent.click(screen.getByRole("checkbox", { name: "Show footer prop" }));
  preview =
    view.container.querySelector(".authoredCompositionPreview")?.textContent ??
    "";
  expect(preview).toContain("Footer prop: Updated 09:00");

  fireEvent.click(
    demo.getByRole("button", { name: 'Type "Tea" in first child' }),
  );
  const mismatch =
    view.container.querySelector(".authoredLiftResult")?.textContent ?? "";
  expect(mismatch).toContain("Inputs disagree");
  expect(mismatch).toContain("Tea");
  expect(mismatch).toContain("Milk");
  fireEvent.click(demo.getByRole("button", { name: "Lifted to parent" }));
  fireEvent.click(
    demo.getByRole("button", { name: 'Type "Tea" in first child' }),
  );
  expect(
    view.container.querySelector(".authoredLiftResult")?.textContent,
  ).toContain("Synchronized");
  expect(
    (screen.getByLabelText("First child input") as HTMLInputElement).value,
  ).toBe("Tea");
  expect(
    (screen.getByLabelText("Second child input") as HTMLInputElement).value,
  ).toBe("Tea");
  fireEvent.change(screen.getByLabelText("Second child input"), {
    target: { value: "Coffee" },
  });
  expect(
    (screen.getByLabelText("First child input") as HTMLInputElement).value,
  ).toBe("Coffee");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(6);
  view.unmount();

  // Hook order, purity and StrictMode lab.
  view = openLesson("m04-v3-02");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("reactHookRules");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("StrictDemo");
  fireEvent.click(demo.getByRole("button", { name: "Signed out" }));
  fireEvent.click(demo.getByRole("button", { name: "Signed in" }));
  const hookError =
    view.container.querySelector(".authoredHookOrderResult")?.textContent ?? "";
  expect(hookError).toContain("Rendered more hooks");
  expect(hookError).toContain("useState(status)");
  expect(
    view.container.querySelector(".authoredHookOrderList")?.textContent,
  ).toContain("useEffect(sync)");
  fireEvent.click(demo.getByRole("button", { name: "Fixed hook order" }));
  fireEvent.click(demo.getByRole("button", { name: "Signed out" }));
  fireEvent.click(demo.getByRole("button", { name: "Signed in" }));
  expect(
    view.container.querySelector(".authoredHookOrderResult")?.textContent,
  ).toContain("Hook order stable");
  fireEvent.click(
    demo.getByRole("button", { name: "Render under StrictMode" }),
  );
  const impureRender =
    view.container.querySelector(".authoredStrictRenderResult")?.textContent ??
    "";
  expect(impureRender).toContain("Badge count = 1");
  expect(impureRender).toContain("Badge count = 2");
  expect(impureRender).toContain("StrictMode caught side effect");
  fireEvent.click(demo.getByRole("button", { name: "Pure render" }));
  fireEvent.click(
    demo.getByRole("button", { name: "Render under StrictMode" }),
  );
  const pureRender =
    view.container.querySelector(".authoredStrictRenderResult")?.textContent ??
    "";
  expect(pureRender).toContain("Pure render");
  expect(pureRender.match(/Badge: Tea/g)).toHaveLength(2);
  fireEvent.click(demo.getByRole("button", { name: "Run StrictMode mount" }));
  const cleanupEffect =
    view.container.querySelector(".authoredStrictEffectResult")?.textContent ??
    "";
  expect(cleanupEffect).toContain("cleanup: unsubscribe(t-1)");
  expect(cleanupEffect).toContain("1 active subscription");
  fireEvent.click(demo.getByRole("button", { name: "Effect without cleanup" }));
  fireEvent.click(demo.getByRole("button", { name: "Run StrictMode mount" }));
  const leakEffect =
    view.container.querySelector(".authoredStrictEffectResult")?.textContent ??
    "";
  expect(leakEffect).toContain("Leaked subscription");
  expect(leakEffect).toContain("2 active subscriptions");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(6);
  view.unmount();

  // Effect cleanup & race conditions lab.
  view = openLesson("m04-l22");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("reactEffectCleanup");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("RaceDemo");
  fireEvent.click(demo.getByRole("button", { name: "Switch to random" }));
  let subState =
    view.container.querySelector(".authoredSubscriptionState")?.textContent ??
    "";
  expect(subState).toContain("active: random");
  expect(subState).not.toContain("active: general");
  let subLog =
    view.container.querySelector(".authoredSubscriptionLog")?.textContent ?? "";
  expect(subLog).toContain("cleanup: unsubscribe(general)");
  expect(subLog).toContain("setup: subscribe(random)");
  fireEvent.click(demo.getByRole("button", { name: "Unmount" }));
  subState =
    view.container.querySelector(".authoredSubscriptionState")?.textContent ??
    "";
  expect(subState).toContain("Unmounted");
  expect(subState).toContain("0 active subscriptions");
  fireEvent.click(demo.getByRole("button", { name: "Reset lifecycle" }));
  fireEvent.click(demo.getByRole("button", { name: "No cleanup" }));
  fireEvent.click(demo.getByRole("button", { name: "Switch to random" }));
  fireEvent.click(demo.getByRole("button", { name: "Unmount" }));
  subState =
    view.container.querySelector(".authoredSubscriptionState")?.textContent ??
    "";
  expect(subState).toContain("active: general");
  expect(subState).toContain("active: random");
  expect(subState).not.toContain("0 active subscriptions");
  subLog =
    view.container.querySelector(".authoredSubscriptionLog")?.textContent ?? "";
  expect(subLog).toContain("cleanup not registered");

  fireEvent.click(demo.getByRole("button", { name: "Run search race" }));
  const guardedRace =
    view.container.querySelector(".authoredRaceResult")?.textContent ?? "";
  expect(guardedRace).toContain("Rendered: tea");
  expect(guardedRace).toContain("ignored");
  fireEvent.click(
    demo.getByRole("button", { name: "No guard (stale overwrites)" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Run search race" }));
  const naiveRace =
    view.container.querySelector(".authoredRaceResult")?.textContent ?? "";
  expect(naiveRace).toContain("Rendered: te (stale)");
  expect(naiveRace).toContain("overwrites newer results");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();
}, 60000);
