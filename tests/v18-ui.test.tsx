// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import {
  render,
  cleanup,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";
import { ProjectStudio } from "../src/features/ProjectStudio";
import { DeveloperLab } from "../src/features/DeveloperLab";
import {
  studioFiles,
  studioProjects,
  studioKey,
} from "../src/engines/projectStudio";
import { Language } from "../src/locales/Translation";
import { Playground } from "../src/features/Playground";
import { App } from "../src/app/App";
import { gradePractice } from "../src/engines/grading";
import { key, migrate } from "../src/storage/progress";
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.documentElement.dir = "ltr";
});
test("studio presents six original projects, Arabic labels, and a real editor", () => {
  const { rerender } = render(<ProjectStudio />);
  expect(screen.getAllByRole("link")).toHaveLength(6);
  expect(screen.getByRole("heading", { name: "Project studio" })).toBeTruthy();
  rerender(<ProjectStudio language="ar" />);
  expect(
    screen.getByRole("heading", { name: "استوديو المشاريع" }),
  ).toBeTruthy();
  rerender(<ProjectStudio id="tasks" />);
  expect(screen.getByRole("heading", { name: "Task board" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Validate project" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Export Expo ZIP" })).toBeTruthy();
  expect(JSON.parse(localStorage.getItem(studioKey("tasks"))!)).toEqual(
    studioFiles(studioProjects[0]),
  );
});
test("terminal commands work through the UI", () => {
  render(<DeveloperLab tab="terminal" />);
  const input = screen.getByRole("textbox", { name: "Terminal command" });
  for (const command of [
    "git switch -c feature",
    'echo "changed" > README.md',
    "git add .",
    'git commit -m "update"',
  ]) {
    fireEvent.change(input, { target: { value: command } });
    fireEvent.submit(input.closest("form")!);
  }
  expect(screen.getByRole("log").textContent).toContain(
    "[feature c002] update",
  );
});
test("database UI shows and rolls back changes", () => {
  render(<DeveloperLab tab="database" />);
  fireEvent.click(screen.getByRole("button", { name: "BEGIN" }));
  fireEvent.change(screen.getByLabelText("SQL statement"), {
    target: { value: "INSERT INTO tasks (title) VALUES ('UI test');" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Execute statement" }));
  expect(screen.getByText("UI test")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "ROLLBACK" }));
  expect(screen.queryByText("UI test")).toBeNull();
});
test("debug UI grades a repaired function rather than marking a click complete", async () => {
  class GradeWorker {
    onmessage?: (e: { data: unknown }) => void;
    async postMessage(
      data: Parameters<typeof gradePractice> extends never
        ? never
        : {
            source: string;
            grade: {
              task: Parameters<typeof gradePractice>[1];
              additional: Parameters<typeof gradePractice>[2];
            };
          },
    ) {
      this.onmessage?.({
        data: {
          grade: await gradePractice(
            data.source,
            data.grade.task,
            data.grade.additional,
          ),
        },
      });
    }
    terminate() {}
  }
  vi.stubGlobal("Worker", GradeWorker);
  render(<DeveloperLab tab="debug" />);
  fireEvent.change(screen.getByLabelText("Editable code"), {
    target: {
      value:
        'function displayName(user){ return user?.name?.trim() || "Guest"; }',
    },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run tests" }));
  await waitFor(
    () => expect(screen.getByText("All tests passed")).toBeTruthy(),
    { timeout: 5000 },
  );
});
test("localized playground controls still work", () => {
  render(
    <Language.Provider value="ar">
      <Playground />
    </Language.Provider>,
  );
  expect(
    screen.getByRole("heading", { name: "طوّر عبر عدة ملفات" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "استيراد مساحة العمل" }),
  ).toBeTruthy();
});
test("app resolves both added canonical routes", async () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  localStorage.setItem(
    key,
    JSON.stringify({ ...migrate(() => null), name: "Tester" }),
  );
  window.location.hash = "#project-studio";
  render(<App />);
  await waitFor(() =>
    expect(
      screen.getByRole("heading", { name: "Project studio" }),
    ).toBeTruthy(),
  );
  window.location.hash = "#developer-lab/database";
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  await waitFor(() =>
    expect(screen.getByRole("heading", { name: "SQL workspace" })).toBeTruthy(),
  );
});
