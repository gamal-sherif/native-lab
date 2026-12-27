// @vitest-environment jsdom
import { test, expect, afterEach, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  act,
} from "@testing-library/react";
import { App } from "../src/app/App";
import { Api } from "../src/simulations/Labs";
import { Exercise } from "../src/features/Lesson";
import { PredictFirst } from "../src/features/LessonTools";
import { byId } from "../src/content/catalog";
import { key } from "../src/storage/progress";
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
});
test("separate assessment from manual progress and reload", () => {
  window.history.replaceState({}, "", "/#lesson/1");
  render(<App />);
  fireEvent.change(screen.getByLabelText("Name for certificate"), {
    target: { value: "Test Learner" },
  });
  fireEvent.click(screen.getByText(/Start the course/));
  fireEvent.click(screen.getByRole("tab", { name: "Practice" }));
  const answerButtons = screen.getAllByRole("button", { name: "30" });
  fireEvent.click(answerButtons[answerButtons.length - 1]);
  expect(screen.queryByText("Check answer")).toBeNull();
  expect(JSON.parse(localStorage.getItem(key)!).passed).toEqual(["m02-l01"]);
  expect(JSON.parse(localStorage.getItem(key)!).done).toEqual([]);
  fireEvent.click(screen.getByText("Mark complete"));
  cleanup();
  render(<App />);
  expect(screen.getByText("Completed · Undo")).toBeTruthy();
});
test("reject incorrect exercise answers", () => {
  const fn = vi.fn();
  render(<Exercise lesson={byId(2)!} passed={false} pass={fn} />);
  expect(screen.queryByText("Check answer")).toBeNull();
  fireEvent.click(screen.getByText("return n + 3"));
  expect(fn).not.toHaveBeenCalled();
  expect(screen.getByText(/Try again/)).toBeTruthy();
});
test("predict first checks answers automatically on click", () => {
  const { container } = render(<PredictFirst lesson={byId(1)!} />);
  expect(screen.queryByText("Reveal result")).toBeNull();
  const wrong = container.querySelectorAll(".predictBox .answer")[1];
  fireEvent.click(wrong);
  expect(screen.getByText(/Not quite\./)).toBeTruthy();
  const right = Array.from(
    container.querySelectorAll(".predictBox .answer"),
  ).find((button) => button.textContent === "30")!;
  fireEvent.click(right);
  expect(screen.getByText(/Correct prediction\./)).toBeTruthy();
  expect(right.className).toContain("answerCorrect");
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(screen.queryByText(/Correct prediction\./)).toBeNull();
});
test("mock request and retry", async () => {
  render(<Api />);
  const select = screen.getByLabelText("Response");
  fireEvent.change(select, { target: { value: "Offline" } });
  fireEvent.click(screen.getByText("Send request"));
  await screen.findByText("Response · Offline", {}, { timeout: 2000 });
  fireEvent.change(select, { target: { value: "Automatic" } });
  fireEvent.click(screen.getByText("Retry request"));
  await screen.findByText("Response · 200", {}, { timeout: 2000 });
});
import { Anatomy } from "../src/features/Anatomy";
import { IphonePreview } from "../src/features/AnatomyPreview";
import { references } from "../src/content/reference";
import { renderToStaticMarkup } from "react-dom/server";
import { Drill } from "../src/features/Experiments";
import { Timeline } from "../src/components/Timeline";
test("component prop controls change the live iPhone preview", () => {
  const { container } = render(<Anatomy id="textinput" />);
  expect(container.querySelector(".iphonePreview")).toBeTruthy();
  expect(container.querySelector(".iphoneDevice .iphoneScreen")).toBeTruthy();
  expect(container.querySelector(".iphoneStatus")).toBeTruthy();
  expect(container.querySelector(".iphoneIsland")).toBeTruthy();
  expect(container.querySelector(".iphoneHome")).toBeTruthy();
  expect(container.querySelector(".anatomyPhone")).toBeNull();
  expect(container.querySelector(".anatomyAnimSvg")).toBeNull();
  expect(container.querySelector(".pixelText")).toBeNull();
  expect(container.querySelector(".anatomyTab .anatomyPixelIcon")).toBeTruthy();
  expect(screen.queryByText("PIXEL MODE")).toBeNull();
  expect(screen.getByText(/Live iPhone preview/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "maxLength" }));
  fireEvent.change(screen.getByLabelText("Inspector maxLength"), {
    target: { value: "12" },
  });
  const input = screen.getByLabelText("Sample input") as HTMLInputElement;
  expect(input.maxLength).toBe(12);
  fireEvent.change(input, { target: { value: "hello" } });
  expect(screen.getByText("5 / 12")).toBeTruthy();
  expect(
    container.querySelector(".anatomyPreviewState")?.textContent,
  ).toContain("maxLength: 12");
});

test("every anatomy component renders a live iPhone preview", () => {
  expect(references).toHaveLength(18);
  const pages = references.map((reference) => {
    const property = reference.props[0];
    const value = property.values?.[0] ?? property.fallback;
    return renderToStaticMarkup(
      <IphonePreview reference={reference} property={property} value={value} />,
    );
  });
  for (const html of pages) {
    expect(html).toContain('class="iphonePreview"');
    expect(html).toContain('class="iphoneDevice"');
    expect(html).toContain('class="iphoneScreen"');
    expect(html).toContain('class="iphoneIsland"');
    expect(html).toContain("9:41");
    expect(html).toContain('class="iphoneViewport"');
    expect(html).toContain('role="group"');
    expect(html).not.toContain("anatomyAnim");
    expect(html).not.toContain("pixelText");
    expect(html).not.toContain("NaN");
  }
  expect(new Set(pages).size).toBe(references.length);
  const view = references.find((reference) => reference.name === "View")!;
  const direction = view.props.find(
    (property) => property.name === "flexDirection",
  )!;
  const row = renderToStaticMarkup(
    <IphonePreview reference={view} property={direction} value="row" />,
  );
  const column = renderToStaticMarkup(
    <IphonePreview reference={view} property={direction} value="column" />,
  );
  expect(row).toContain("flex-direction:row");
  expect(column).toContain("flex-direction:column");
  expect(row).not.toBe(column);
});

test("iPhone preview samples stay interactive and follow selected values", () => {
  render(<Anatomy id="switch" />);
  const toggle = screen.getByRole("switch", { name: "Sample switch" });
  expect(toggle.getAttribute("aria-checked")).toBe("false");
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  cleanup();

  render(<Anatomy id="activityindicator" />);
  expect(screen.getByLabelText("Loading")).toBeTruthy();
  fireEvent.click(
    screen.getByRole("switch", { name: "Inspector animating" }),
  );
  expect(screen.queryByLabelText("Loading")).toBeNull();
  expect(screen.getAllByText("All caught up").length).toBeGreaterThan(0);
  cleanup();

  const modal = render(<Anatomy id="modal" />);
  expect(modal.container.querySelector(".iosSheet")).toBeTruthy();
  fireEvent.click(screen.getByRole("switch", { name: "Inspector visible" }));
  expect(modal.container.querySelector(".iosSheet")).toBeNull();
  cleanup();

  const list = render(<Anatomy id="flatlist" />);
  expect(list.container.querySelectorAll(".iosRow").length).toBeGreaterThan(3);
  fireEvent.change(screen.getByLabelText("Inspector ListEmptyComponent"), {
    target: { value: "empty" },
  });
  expect(screen.getAllByText("No items yet").length).toBeGreaterThan(0);
  cleanup();

  const status = render(<Anatomy id="statusbar" />);
  fireEvent.click(screen.getByRole("switch", { name: "Inspector hidden" }));
  expect(
    status.container
      .querySelector(".iphoneScreen")
      ?.getAttribute("data-status-hidden"),
  ).toBe("true");
  cleanup();

  const button = render(<Anatomy id="button" />);
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  expect(screen.getByText(/Pressed/).textContent).toContain("2");
  expect(button.container.querySelector(".iosPrimaryButton")).toBeTruthy();
});

test("predict a flex ratio and advance", () => {
  render(<Drill id={80} />);
  fireEvent.click(screen.getByRole("button", { name: "[80,240]" }));
  expect(screen.getByText("1 / 8 solved")).toBeTruthy();
  fireEvent.click(screen.getByText("Next case"));
  expect(screen.getByText("390", { selector: ".values code" })).toBeTruthy();
});
test("line replay automatically moves the highlight", () => {
  vi.useFakeTimers();
  render(
    <Timeline
      source={"const a=1;\nconsole.log(a)"}
      frames={["L1 · variable", "L2 · log"]}
      title="Steps"
    />,
  );
  fireEvent.click(screen.getByText("Play"));
  act(() => vi.advanceTimersByTime(1500));
  expect(screen.getByText("console.log(a)").className).toBe("activeLine");
});
