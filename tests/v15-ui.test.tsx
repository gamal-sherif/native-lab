// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import {
  render,
  cleanup,
  screen,
  fireEvent,
  within,
  waitFor,
} from "@testing-library/react";
import { Suspense, useState } from "react";
import { App } from "../src/app/App";
import { LearningHub } from "../src/features/LearningHub";
import { LearningHub as LazyLearningHub } from "../src/app/deferredRoutes";
import { RouteLoading } from "../src/app/RouteBoundary";
import { key, migrate, validate, type Progress } from "../src/storage/progress";
import {
  emptyLearning,
  type LearningState,
} from "../src/engines/learningState";
import { lessons, lessonRoute } from "../src/content/catalog";
const first = lessons[0];
const seed = (patch: Partial<Progress> = {}) =>
  validate({ ...migrate(() => null), name: "Review Test", ...patch });
function Harness({
  page,
  language = "en",
  lessonId,
}: {
  page?: string;
  language?: string;
  lessonId?: string;
}) {
  const [p, P] = useState(() => seed());
  const change = (fn: (l: LearningState) => LearningState) =>
    P((old) => ({ ...old, learning: fn(old.learning ?? emptyLearning()) }));
  return (
    <>
      <LearningHub
        progress={p}
        change={change}
        page={page}
        language={language}
        lessonId={lessonId}
      />
      <output data-testid="learning-state">
        {JSON.stringify(p.learning ?? emptyLearning())}
      </output>
    </>
  );
}
const state = () =>
  JSON.parse(
    screen.getByTestId("learning-state").textContent!,
  ) as LearningState;
afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.dir = "ltr";
  document.documentElement.lang = "en";
  vi.restoreAllMocks();
});

test("Learning studio exposes all four working tools, skill map and lesson filters", () => {
  render(<Harness />);
  expect(screen.getByRole("heading", { name: "Skill map" })).toBeTruthy();
  expect(
    screen
      .getByRole("link", { name: "Adaptive revision" })
      .getAttribute("href"),
  ).toBe("#learning/revision");
  expect(
    screen.getByRole("link", { name: "Interview prep" }).getAttribute("href"),
  ).toBe("#learning/interview");
  expect(
    screen.getByRole("link", { name: "Study planner" }).getAttribute("href"),
  ).toBe("#learning/plan");
  fireEvent.change(screen.getByLabelText("Status"), {
    target: { value: "due" },
  });
  expect(screen.getByText("No matching lessons.")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Status"), {
    target: { value: "all" },
  });
  fireEvent.change(screen.getByLabelText("Module"), {
    target: { value: first.moduleId },
  });
  expect(screen.getByText(first.name)).toBeTruthy();
});
test("adaptive revision records one response only and schedules the next review", () => {
  render(<Harness page="revision" lessonId={first.id} />);
  fireEvent.click(screen.getByRole("button", { name: "Begin session" }));
  const check = screen.getByRole("button", {
    name: "Check answer",
  }) as HTMLButtonElement;
  expect(check.disabled).toBe(true);
  fireEvent.click(screen.getAllByRole("radio")[0]);
  fireEvent.click(check);
  const revision = state().revisions[first.id];
  expect(revision.correct + revision.wrong).toBe(1);
  expect(screen.getByText(/Next review:/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Check answer" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Next question" }));
  expect(
    state().revisions[first.id].correct + state().revisions[first.id].wrong,
  ).toBe(1);
});
test("interview answer stays hidden until revealed and a user rating is saved", () => {
  render(<Harness page="interview" lessonId={first.id} />);
  expect(screen.queryByText("Reference answer")).toBeNull();
  fireEvent.change(screen.getByLabelText("Your response"), {
    target: { value: "I use the terminal to navigate project directories." },
  });
  fireEvent.click(
    screen.getByRole("button", { name: "Reveal answer / reference" }),
  );
  expect(screen.getByText("Reference answer")).toBeTruthy();
  fireEvent.click(screen.getByRole("radio", { name: "Mostly clear" }));
  fireEvent.click(screen.getByRole("button", { name: "Save self-assessment" }));
  expect(state().interviews[first.id]).toMatchObject({
    rating: 2,
    draft: "I use the terminal to navigate project directories.",
  });
});
test("offline plan is time budgeted, persists explicit completion, and opens canonical lessons", () => {
  render(<Harness page="plan" />);
  fireEvent.change(screen.getByLabelText("Minutes per day"), {
    target: { value: "15" },
  });
  fireEvent.change(screen.getByLabelText("Days per week"), {
    target: { value: "3" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Generate weekly plan" }));
  const p = state().plan!;
  expect(p.preferences).toMatchObject({ minutes: 15, days: 3 });
  expect(
    screen.getByRole("link", { name: "Export plan" }).getAttribute("download"),
  ).toBe("native-lab-study-plan.json");
  const check = screen.getAllByRole("checkbox")[0];
  fireEvent.click(check);
  expect(state().plan!.completed).toHaveLength(1);
  fireEvent.click(check);
  expect(state().plan!.completed).toHaveLength(0);
  expect(
    screen
      .getAllByRole("link")
      .some(
        (l) => l.getAttribute("href") === "#lesson/" + lessonRoute(first.id),
      ),
  ).toBe(true);
});
test("Arabic learning UI is RTL, localized review controls remain accessible", () => {
  const view = render(
    <Harness page="revision" language="ar" lessonId={first.id} />,
  );
  expect(
    view.container.querySelector(".learningHub")?.getAttribute("dir"),
  ).toBe("rtl");
  fireEvent.click(screen.getByRole("button", { name: "ابدأ الجلسة" }));
  expect(screen.getByRole("button", { name: "تحقق من الإجابة" })).toBeTruthy();
  expect(screen.getAllByRole("radio").length).toBeGreaterThan(1);
});
test("App language preference persists and mirrors navigational chrome without changing storage IDs", () => {
  localStorage.setItem(key, JSON.stringify(seed({ done: [first.id] })));
  window.history.replaceState({}, "", "/#learning");
  const app = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Settings" }));
  const select = app.container.querySelector<HTMLSelectElement>(
    "#interface-language",
  )!;
  fireEvent.change(select, { target: { value: "ar" } });
  expect(document.documentElement.dir).toBe("rtl");
  expect(JSON.parse(localStorage.getItem("native1:language")!)).toBe("ar");
  expect(
    within(
      app.container.querySelector("#primary-navigation") as HTMLElement,
    ).getByRole("link", { name: "التعلم الشخصي" }),
  ).toBeTruthy();
  expect(JSON.parse(localStorage.getItem(key)!).done).toEqual([first.id]);
});
test("production lazy LearningHub resolves through Suspense independently of test adapter", async () => {
  render(
    <Suspense fallback={<RouteLoading language="en" />}>
      <LazyLearningHub progress={seed()} change={() => {}} language="en" />
    </Suspense>,
  );
  await waitFor(
    () =>
      expect(
        screen.getByRole("heading", { name: "Your learning studio" }),
      ).toBeTruthy(),
    { timeout: 4000 },
  );
});
