// @vitest-environment jsdom
import { useState } from "react";
import { afterEach, expect, test } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { CodeEditor } from "../src/components/CodeEditor";
import { CodePractice } from "../src/features/PracticeTask";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test("CodeEditor opens suggestions while typing and inserts the active item", () => {
  function Harness() {
    const [value, setValue] = useState("");
    return <CodeEditor label="Test code" value={value} onChange={setValue} />;
  }
  render(<Harness />);
  const textarea = screen.getByLabelText("Test code") as HTMLTextAreaElement;
  expect(textarea.getAttribute("role")).toBe("combobox");
  expect(screen.queryByRole("listbox", { name: "Code suggestions" })).toBeNull();

  fireEvent.change(textarea, { target: { value: "<Te" } });
  const listbox = screen.getByRole("listbox", { name: "Code suggestions" });
  expect(listbox.textContent).toContain("TextInput");
  expect(screen.getByRole("option", { name: /TextInput/ })).toBeTruthy();

  fireEvent.keyDown(textarea, { key: "ArrowDown" });
  fireEvent.keyDown(textarea, { key: "Enter" });
  expect(textarea.value).toBe("<TextInput");
  expect(screen.queryByRole("listbox", { name: "Code suggestions" })).toBeNull();

  fireEvent.change(textarea, { target: { value: "const x = 1;" } });
  expect(textarea.value).toBe("const x = 1;");
  fireEvent.keyDown(textarea, { key: "Tab" });
  expect(textarea.value).toBe("const x = 1;  ");
});

test("practice editor formats code through the shared Format code button", async () => {
  render(<CodePractice id={2} onSolved={() => {}} />);
  const area = screen.getByLabelText("Practice code") as HTMLTextAreaElement;
  fireEvent.change(area, {
    target: { value: "const double=(n:number)=>{return n*2}" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Format code" }));
  await waitFor(
    () => {
      expect(area.value).toContain("const double = (n: number) => {");
      expect(area.value).toContain("return n * 2;");
    },
    { timeout: 8000 },
  );
  expect(screen.getByRole("status").textContent).toContain("Code formatted.");
});
