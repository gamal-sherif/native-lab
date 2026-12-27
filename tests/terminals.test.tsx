import { buildExamBank } from "../src/engines/exam";
import { bilingualQuestion } from "../src/features/learningContent";
// @vitest-environment jsdom
import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { TerminalContext } from "../src/app/TerminalChoice";
import { TerminalDemo } from "../src/features/authored/demos/TerminalDemo";
import { profile, terminals, type TerminalId } from "../src/engines/terminals";
import { terminalStart, executeTerminal } from "../src/engines/developerLab";
import {
  authoredLessonFor,
  authoredLessons,
} from "../src/content/authored/registry";
import { lessonForShell } from "../src/content/authored/shellExamples";
import { makeBackup, readBackup, migrate } from "../src/storage/progress";
import { App } from "../src/app/App";

const ids = Object.keys(terminals) as TerminalId[];
afterEach(() => {
  cleanup();
  localStorage.clear();
});
for (const id of ids) {
  const s = profile(id);
  const lesson = lessonForShell(authoredLessonFor("m01-v3-01"), id)!;
  const lines = lesson.practice.tasks[0].solution.code.split("\n");
  test(id + " lesson works in both simulations", () => {
    render(
      <TerminalContext.Provider value={id}>
        <TerminalDemo />
      </TerminalContext.Provider>,
    );
    const input = screen.getByLabelText("Terminal command input");
    const run = (value: string) => {
      fireEvent.change(input, { target: { value } });
      fireEvent.submit(input.closest("form")!);
    };
    let state = terminalStart();
    for (const command of [...lines, s.read + " setup-notes.md"]) {
      run(command);
      const result = executeTerminal(state, command, id);
      expect(result.output, command).not.toMatch(/^Error/);
      state = result.state;
    }
    expect(state.cwd).toBe("native-lab-projects/mobile-lab");
    expect(state.files[state.cwd + "/setup-notes.md"]).toBe(
      "Terminal workflow notes\n",
    );
    expect(screen.getByRole("log").textContent).toContain(s.display(state.cwd));
    expect(screen.getByRole("log").querySelector(".error")).toBeNull();
    expect(
      Array.from(screen.getByRole("log").querySelectorAll("pre")).at(-1)
        ?.textContent,
    ).toBe("Terminal workflow notes");
    run("node missing-file.js");
    run(s.status);
    expect(
      Array.from(screen.getByRole("log").querySelectorAll("pre")).at(-1)
        ?.textContent,
    ).toBe("1");
  });
  test(id + " works with git and preserves typed file contents", () => {
    let state = terminalStart();
    for (const command of [
      "git switch -c feature",
      s.write("New title", "README.md"),
      "git add README.md",
      'git commit -m "Update title"',
      "git switch main",
      "git merge feature",
    ]) {
      const result = executeTerminal(state, command, id);
      expect(result.output, command).not.toMatch(/^Error/);
      state = result.state;
    }
    expect(state.files["README.md"]).toBe("New title\n");
    expect(
      executeTerminal(state, s.remove + " README.md", id).state.files[
        "README.md"
      ],
    ).toBeUndefined();
  });
  test(id + " onboarding persists in full backups", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("combobox", { name: "Terminal" }), {
      target: { value: id },
    });
    fireEvent.click(screen.getByRole("button", { name: "Explore as a guest" }));
    const backup = makeBackup(
      migrate(() => null),
      localStorage,
    );
    expect(readBackup(backup).drafts["native1:terminal"]).toEqual(
      JSON.stringify(id),
    );
    backup.drafts["native1:terminal"] = '"bad"';
    expect(() => readBackup(backup)).toThrow();
  });
  test(id + " preserves lesson identifiers and quiz keys", () => {
    for (const lesson of authoredLessons) {
      const adjusted = lessonForShell(lesson, id)!;
      const keys = (content: typeof lesson) =>
        content.review.quiz.map((q) => [
          q.id,
          q.options.findIndex((o) => o.correct),
        ]);
      expect(keys(adjusted)).toEqual(keys(lesson));
      if (id !== "cmd")
        expect(
          JSON.stringify(adjusted).match(
            /%USERPROFILE%|%ERRORLEVEL%|Command Prompt/g,
          ),
          lesson.id,
        ).toBeNull();
    }
  });
}
test("Linux paths are case sensitive and touch never truncates a file", () => {
  const state = terminalStart();
  expect(executeTerminal(state, "cat readme.md", "linux").output).toMatch(
    /not found/,
  );
  expect(executeTerminal(state, "TYPE readme.md", "cmd").output).toContain(
    "Demo app",
  );
  expect(
    executeTerminal(state, "touch README.md", "macos").state.files,
  ).toEqual(state.files);
  expect(
    executeTerminal(state, "type nul>README.md", "cmd").state.files[
      "README.md"
    ],
  ).toBe("");
});

test("changing shell never rewrites original material or active exam questions", () => {
  const original = JSON.stringify(authoredLessonFor("m01-v3-01"));
  const question = (terminal: TerminalId) =>
    buildExamBank(() => 0.5, terminal).find(
      (q) => q.id === "review:m01-v3-01:3",
    )!;
  const bash = question("linux");
  expect(bash.correct).toBe("echo $?");
  expect(question("powershell").correct).toBe("$LASTEXITCODE");
  expect(question("cmd").correct).toBe("echo %ERRORLEVEL%");
  expect(bilingualQuestion(bash, "ar").correct).toBe("echo $?");
  expect(JSON.stringify(authoredLessonFor("m01-v3-01"))).toBe(original);
});
