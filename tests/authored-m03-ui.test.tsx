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
import { authoredLessons } from "../src/content/authored/registry";
import { byId } from "../src/content/catalog";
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

test("every authored lesson renders authored overview, cover, demo lab and six tabs", () => {
  seed();
  for (const authored of authoredLessons) {
    const lesson = byId(authored.id)!;
    const view = openLesson(lesson.id);
    const { container } = view;
    expect(
      container.querySelector(".authoredCover")?.getAttribute("data-cover"),
    ).toBe(authored.cover);
    expect(
      container.querySelector(".authoredDemo")?.getAttribute("data-demo"),
    ).toBe(authored.demo);
    expect(container.querySelector(".guidedBench")).toBeNull();
    expect(container.querySelector(".lessonArt")).toBeNull();
    expect(container.textContent).toContain("Authored lesson");
    expect(container.textContent).not.toContain("Guided outline");
    expect(screen.getAllByRole("tab")).toHaveLength(6);
    expect(
      container.querySelector(".authoredHook")?.textContent?.length,
    ).toBeGreaterThan(80);
    expect(container.querySelectorAll(".authoredUseCase")).toHaveLength(3);
    view.unmount();
  }
}, 60000);

test("Module m03 batch 1 labs teach type aliases/interfaces, interface contracts and unknown narrowing", () => {
  seed();
  // Type aliases and interfaces lab.
  let view = openLesson("m03-l13");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsAliases");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("npx tsc --noEmit --strict");
  fireEvent.click(demo.getByRole("button", { name: "Status alias" }));
  fireEvent.click(demo.getByRole("button", { name: "Order interface" }));
  expect(view.container.querySelector(".authoredDemo")?.textContent).toContain(
    "interface Order extends Entity",
  );
  fireEvent.click(demo.getByRole("button", { name: "Type-check value" }));
  expect(
    view.container.querySelector(".authoredTsResult")?.textContent,
  ).toContain("assignable to Status");
  fireEvent.click(demo.getByRole("button", { name: "done" }));
  fireEvent.click(demo.getByRole("button", { name: "Type-check value" }));
  expect(
    view.container.querySelector(".authoredTsResult")?.textContent,
  ).toContain("TS2322");
  fireEvent.click(demo.getByRole("button", { name: "valid order" }));
  fireEvent.click(demo.getByRole("button", { name: "Type-check value" }));
  expect(
    view.container.querySelector(".authoredTsResult")?.textContent,
  ).toContain("Order contract is satisfied");
  fireEvent.click(demo.getByRole("button", { name: "missing total" }));
  fireEvent.click(demo.getByRole("button", { name: "Type-check value" }));
  expect(
    view.container.querySelector(".authoredTsResult")?.textContent,
  ).toContain("TS2741");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Interface contract lab.
  view = openLesson("m03-l10");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsInterfaces");
  fireEvent.click(demo.getByRole("button", { name: "Type-check object" }));
  expect(
    view.container.querySelector(".authoredInterfaceResult")?.textContent,
  ).toContain("Task contract satisfied");
  fireEvent.click(screen.getByRole("checkbox", { name: "toggle(): void" }));
  fireEvent.click(demo.getByRole("button", { name: "Type-check object" }));
  const missingToggle =
    view.container.querySelector(".authoredInterfaceResult")?.textContent ?? "";
  expect(missingToggle).toContain("TS2741");
  expect(missingToggle).toContain("toggle");
  fireEvent.click(screen.getByRole("checkbox", { name: "toggle(): void" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "extra typo: titel" }));
  fireEvent.click(demo.getByRole("button", { name: "Type-check object" }));
  const typoResult =
    view.container.querySelector(".authoredInterfaceResult")?.textContent ?? "";
  expect(typoResult).toContain("TS2353");
  expect(typoResult).toContain("titel");
  fireEvent.click(demo.getByRole("button", { name: "task.dueDate.getTime()" }));
  expect(
    view.container.querySelector(".authoredOptionalResult")?.textContent,
  ).toContain("TS18048");
  fireEvent.click(
    demo.getByRole("button", { name: "task.dueDate?.getTime() ?? null" }),
  );
  expect(
    view.container.querySelector(".authoredOptionalResult")?.textContent,
  ).toContain("null");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Unknown & strict narrowing lab.
  view = openLesson("m03-l15");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsUnknown");
  fireEvent.click(demo.getByRole("button", { name: "Check statement" }));
  expect(
    view.container.querySelector(".authoredNarrowingResult")?.textContent,
  ).toContain("TS18046");
  fireEvent.click(demo.getByRole("button", { name: "any (unchecked)" }));
  fireEvent.click(demo.getByRole("button", { name: "Check statement" }));
  const anyResult =
    view.container.querySelector(".authoredNarrowingResult")?.textContent ?? "";
  expect(anyResult).toContain("Compiles");
  expect(anyResult).not.toContain("TS18046");
  fireEvent.click(demo.getByRole("button", { name: "valid task" }));
  fireEvent.click(demo.getByRole("button", { name: "Run isTask guard" }));
  expect(
    view.container.querySelector(".authoredGuardResult")?.textContent,
  ).toContain("Task accepted");
  fireEvent.click(demo.getByRole("button", { name: "missing title" }));
  fireEvent.click(demo.getByRole("button", { name: "Run isTask guard" }));
  expect(
    view.container.querySelector(".authoredGuardResult")?.textContent,
  ).toContain("title must be a string");
  fireEvent.click(demo.getByRole("button", { name: "JSON array" }));
  fireEvent.click(demo.getByRole("button", { name: "Run isTask guard" }));
  expect(
    view.container.querySelector(".authoredGuardResult")?.textContent,
  ).toContain("array");
  fireEvent.click(demo.getByRole("button", { name: "JSON null" }));
  fireEvent.click(demo.getByRole("button", { name: "Run isTask guard" }));
  expect(
    view.container.querySelector(".authoredGuardResult")?.textContent,
  ).toContain("value is null");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();
}, 40000);

test("Module m03 batch 2 labs teach generics, API response validation and utility types", () => {
  seed();
  // Generics & Result wrapper lab.
  let view = openLesson("m03-l11");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsGenerics");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("npx tsc --noEmit --strict generics.ts");
  fireEvent.click(demo.getByRole("button", { name: "map(x => x * 2)" }));
  expect(
    view.container.querySelector(".authoredGenericsResult")?.textContent,
  ).toContain("Ok(50)");
  fireEvent.click(demo.getByRole("button", { name: "unwrapOr(0)" }));
  expect(
    view.container.querySelector(".authoredGenericsUnwrap")?.textContent,
  ).toContain("50");
  fireEvent.click(demo.getByRole("button", { name: 'err("Network down")' }));
  fireEvent.click(demo.getByRole("button", { name: "map(x => x * 2)" }));
  expect(
    view.container.querySelector(".authoredGenericsResult")?.textContent,
  ).toContain('Err("Network down")');
  fireEvent.click(demo.getByRole("button", { name: "unwrapOr(0)" }));
  expect(
    view.container.querySelector(".authoredGenericsUnwrap")?.textContent,
  ).toContain("fallback");
  fireEvent.click(demo.getByRole("button", { name: "title" }));
  fireEvent.click(demo.getByRole("button", { name: "Call getProperty" }));
  expect(
    view.container.querySelector(".authoredKeyofResult")?.textContent,
  ).toContain("Learn generics");
  fireEvent.click(demo.getByRole("button", { name: "titel (typo)" }));
  fireEvent.click(demo.getByRole("button", { name: "Call getProperty" }));
  expect(
    view.container.querySelector(".authoredKeyofResult")?.textContent,
  ).toContain("TS2345");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // API response & runtime validation lab.
  view = openLesson("m03-l12");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsApiResponses");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("validateUsers");
  fireEvent.click(demo.getByRole("button", { name: "Run response check" }));
  const validUsers =
    view.container.querySelector(".authoredApiResult")?.textContent ?? "";
  expect(validUsers).toContain("Validated payload: 2 users parsed");
  expect(validUsers).toContain("Alex");
  fireEvent.click(demo.getByRole("button", { name: "missing name" }));
  fireEvent.click(demo.getByRole("button", { name: "Run response check" }));
  expect(
    view.container.querySelector(".authoredApiResult")?.textContent,
  ).toContain("users[0].name must be a string");
  fireEvent.click(
    demo.getByRole("button", { name: "as ApiResponse (unsafe)" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "null payload" }));
  fireEvent.click(demo.getByRole("button", { name: "Run response check" }));
  expect(
    view.container.querySelector(".authoredApiResult")?.textContent,
  ).toContain("data is null");
  fireEvent.click(demo.getByRole("button", { name: "Build ApiResponse" }));
  expect(
    view.container.querySelector(".authoredEnvelopeResult")?.textContent,
  ).toContain("NOT_FOUND");
  fireEvent.click(demo.getByRole("button", { name: "500 Server error" }));
  fireEvent.click(demo.getByRole("button", { name: "Build ApiResponse" }));
  expect(
    view.container.querySelector(".authoredEnvelopeResult")?.textContent,
  ).toContain("SERVER_ERROR");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(4);
  view.unmount();

  // Utility types patch lab.
  view = openLesson("m03-l14");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsUtilityTypes");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("TaskPatch");
  fireEvent.click(screen.getByRole("checkbox", { name: "title" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "done" }));
  fireEvent.click(demo.getByRole("button", { name: "Apply TaskPatch" }));
  const validPatch =
    view.container.querySelector(".authoredPatchResult")?.textContent ?? "";
  expect(validPatch).toContain("Patch accepted");
  expect(validPatch).toContain("Learn TaskPatch");
  expect(validPatch).toContain("done = true");
  fireEvent.click(demo.getByRole("button", { name: "Clear patch" }));
  fireEvent.click(demo.getByRole("button", { name: "Apply TaskPatch" }));
  expect(
    view.container.querySelector(".authoredPatchResult")?.textContent,
  ).toContain("Empty patch accepted");
  fireEvent.click(screen.getByRole("checkbox", { name: "id" }));
  fireEvent.click(demo.getByRole("button", { name: "Apply TaskPatch" }));
  const protectedId =
    view.container.querySelector(".authoredPatchResult")?.textContent ?? "";
  expect(protectedId).toContain("TS2353");
  expect(protectedId).toContain("'id'");
  fireEvent.click(screen.getByRole("checkbox", { name: "id" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "createdAt" }));
  fireEvent.click(demo.getByRole("button", { name: "Apply TaskPatch" }));
  expect(
    view.container.querySelector(".authoredPatchResult")?.textContent,
  ).toContain("'createdAt'");
  fireEvent.click(screen.getByRole("checkbox", { name: "createdAt" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "titel (typo)" }));
  fireEvent.click(demo.getByRole("button", { name: "Apply TaskPatch" }));
  const typoPatch =
    view.container.querySelector(".authoredPatchResult")?.textContent ?? "";
  expect(typoPatch).toContain("TS2353");
  expect(typoPatch).toContain("'titel'");
  fireEvent.click(demo.getByRole("button", { name: "Check Required form" }));
  expect(
    view.container.querySelector(".authoredRequiredResult")?.textContent,
  ).toContain("All required TaskForm fields are present");
  fireEvent.click(demo.getByRole("button", { name: "without dueDate" }));
  fireEvent.click(demo.getByRole("button", { name: "Check Required form" }));
  expect(
    view.container.querySelector(".authoredRequiredResult")?.textContent,
  ).toContain("dueDate is optional");
  fireEvent.click(demo.getByRole("button", { name: "missing title" }));
  fireEvent.click(demo.getByRole("button", { name: "Check Required form" }));
  const missingTitle =
    view.container.querySelector(".authoredRequiredResult")?.textContent ?? "";
  expect(missingTitle).toContain("TS2741");
  expect(missingTitle).toContain("title");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();
}, 60000);

test("Module m03 batch 3 labs teach discriminated unions, inference, type composition and runtime guards", () => {
  seed();
  // Discriminated unions lab.
  let view = openLesson("m03-l16");
  let demo = within(
    view.container.querySelector(".authoredDemo") as HTMLElement,
  );
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsUnions");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("assertNever");
  fireEvent.click(demo.getByRole("button", { name: "loading" }));
  expect(
    view.container.querySelector(".authoredUnionPreview")?.textContent,
  ).toContain("Loading tasks");
  fireEvent.click(demo.getByRole("button", { name: "success" }));
  expect(
    view.container.querySelector(".authoredUnionPreview")?.textContent,
  ).toContain("Tea · Bread");
  fireEvent.click(demo.getByRole("button", { name: "error" }));
  expect(
    view.container.querySelector(".authoredUnionPreview")?.textContent,
  ).toContain("Network down");
  fireEvent.click(demo.getByRole("button", { name: "Run exhaustive switch" }));
  const switchText =
    view.container.querySelector(".authoredUnionSwitch")?.textContent ?? "";
  expect(switchText).toContain("Error: Network down");
  expect(switchText).toContain("assertNever");
  fireEvent.click(demo.getByRole("button", { name: "success without data" }));
  fireEvent.click(demo.getByRole("button", { name: "Type-check literal" }));
  const missingData =
    view.container.querySelector(".authoredUnionResult")?.textContent ?? "";
  expect(missingData).toContain("TS2741");
  expect(missingData).toContain("data");
  fireEvent.click(demo.getByRole("button", { name: 'unknown status "ready"' }));
  fireEvent.click(demo.getByRole("button", { name: "Type-check literal" }));
  const unknownStatus =
    view.container.querySelector(".authoredUnionResult")?.textContent ?? "";
  expect(unknownStatus).toContain("TS2322");
  expect(unknownStatus).toContain('"ready"');
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(6);
  view.unmount();

  // Inference & structural typing lab.
  view = openLesson("m03-v3-01");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsInference");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("initialPageSize");
  fireEvent.click(demo.getByRole("button", { name: "const literal" }));
  fireEvent.click(demo.getByRole("button", { name: "Infer type" }));
  const literalInfer =
    view.container.querySelector(".authoredInferenceResult")?.textContent ?? "";
  expect(literalInfer).toContain('"dark"');
  expect(literalInfer).toContain("inferred");
  fireEvent.click(demo.getByRole("button", { name: "let variable" }));
  fireEvent.click(demo.getByRole("button", { name: "Infer type" }));
  expect(
    view.container.querySelector(".authoredInferenceResult")?.textContent,
  ).toContain("Widened to string");
  fireEvent.click(demo.getByRole("button", { name: "object literal" }));
  fireEvent.click(demo.getByRole("button", { name: "Infer type" }));
  expect(
    view.container.querySelector(".authoredInferenceResult")?.textContent,
  ).toContain("Widened properties");
  fireEvent.click(demo.getByRole("button", { name: "variable with volume" }));
  fireEvent.click(demo.getByRole("button", { name: "Check assignment" }));
  expect(
    view.container.querySelector(".authoredAssignResult")?.textContent,
  ).toContain("Accepted structurally");
  fireEvent.click(
    demo.getByRole("button", { name: "fresh literal with volume" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Check assignment" }));
  const freshExtra =
    view.container.querySelector(".authoredAssignResult")?.textContent ?? "";
  expect(freshExtra).toContain("TS2353");
  expect(freshExtra).toContain("volume");
  fireEvent.click(
    demo.getByRole("button", { name: "optional input unguarded" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Check null safety" }));
  expect(
    view.container.querySelector(".authoredNullResult")?.textContent,
  ).toContain("TS2322");
  fireEvent.click(
    demo.getByRole("button", { name: "optional input with ?? 20" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "Check null safety" }));
  expect(
    view.container.querySelector(".authoredNullResult")?.textContent,
  ).toContain("Accepted");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();

  // Advanced type composition lab.
  view = openLesson("m03-v3-02");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsComposition");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("setField");
  fireEvent.click(demo.getByRole("button", { name: "Resolve type" }));
  const keyofResult =
    view.container.querySelector(".authoredCompositionResult")?.textContent ??
    "";
  expect(keyofResult).toContain("keyof Task");
  expect(keyofResult).toContain("priority");
  fireEvent.click(demo.getByRole("button", { name: 'Task["priority"]' }));
  fireEvent.click(demo.getByRole("button", { name: "Resolve type" }));
  expect(
    view.container.querySelector(".authoredCompositionResult")?.textContent,
  ).toContain('"low" | "normal" | "high"');
  fireEvent.click(demo.getByRole("button", { name: 'title = "Learn keyof"' }));
  fireEvent.click(demo.getByRole("button", { name: "Call setField" }));
  const titleUpdate =
    view.container.querySelector(".authoredUpdaterResult")?.textContent ?? "";
  expect(titleUpdate).toContain("Accepted");
  expect(titleUpdate).toContain("Learn keyof");
  fireEvent.click(demo.getByRole("button", { name: "done = true" }));
  fireEvent.click(demo.getByRole("button", { name: "Call setField" }));
  expect(
    view.container.querySelector(".authoredUpdaterResult")?.textContent,
  ).toContain("boolean");
  fireEvent.click(demo.getByRole("button", { name: 'done = "yes"' }));
  fireEvent.click(demo.getByRole("button", { name: "Call setField" }));
  expect(
    view.container.querySelector(".authoredUpdaterResult")?.textContent,
  ).toContain("TS2345");
  fireEvent.click(demo.getByRole("button", { name: 'missing = "x"' }));
  fireEvent.click(demo.getByRole("button", { name: "Call setField" }));
  const missingKey =
    view.container.querySelector(".authoredUpdaterResult")?.textContent ?? "";
  expect(missingKey).toContain("TS2345");
  expect(missingKey).toContain("keyof Task");
  fireEvent.click(demo.getByRole("button", { name: "Resolve mapped type" }));
  expect(
    view.container.querySelector(".authoredMappedResult")?.textContent,
  ).toContain("dueDate?: boolean");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();

  // Type guards & runtime validation lab.
  view = openLesson("m03-v3-03");
  demo = within(view.container.querySelector(".authoredDemo") as HTMLElement);
  expect(
    view.container.querySelector(".authoredCover")?.getAttribute("data-cover"),
  ).toBe("tsGuards");
  expect(
    view.container.querySelector(".authoredRealRun")?.textContent,
  ).toContain("assertTask");
  fireEvent.click(demo.getByRole("button", { name: "Validate payload" }));
  const guardValid =
    view.container.querySelector(".authoredGuardLabResult")?.textContent ?? "";
  expect(guardValid).toContain("isTask → true");
  expect(guardValid).toContain("LEARN GUARDS");
  fireEvent.click(demo.getByRole("button", { name: "JSON null" }));
  fireEvent.click(demo.getByRole("button", { name: "Validate payload" }));
  const guardNull =
    view.container.querySelector(".authoredGuardLabResult")?.textContent ?? "";
  expect(guardNull).toContain("isTask → false");
  expect(guardNull).toContain("plain object");
  fireEvent.click(
    demo.getByRole("button", { name: "assertion: asserts value is Task" }),
  );
  fireEvent.click(demo.getByRole("button", { name: "missing title" }));
  fireEvent.click(demo.getByRole("button", { name: "Validate payload" }));
  const guardThrown =
    view.container.querySelector(".authoredGuardLabResult")?.textContent ?? "";
  expect(guardThrown).toContain("assertTask threw");
  expect(guardThrown).toContain("title must be a string");
  fireEvent.click(demo.getByRole("button", { name: "Parse order" }));
  expect(
    view.container.querySelector(".authoredSchemaResult")?.textContent,
  ).toContain("Parsed order o-1: 2 items, 4598 cents, customer Alex");
  fireEvent.click(demo.getByRole("button", { name: "nested customer error" }));
  fireEvent.click(demo.getByRole("button", { name: "Parse order" }));
  expect(
    view.container.querySelector(".authoredSchemaResult")?.textContent,
  ).toContain("customer.name must be a non-empty string");
  fireEvent.click(demo.getByRole("button", { name: "item quantity error" }));
  fireEvent.click(demo.getByRole("button", { name: "Parse order" }));
  expect(
    view.container.querySelector(".authoredSchemaResult")?.textContent,
  ).toContain("items[1].quantity must be an integer >= 1");
  expect(
    view.container.querySelectorAll(".authoredMission li.done"),
  ).toHaveLength(5);
  view.unmount();
}, 60000);
