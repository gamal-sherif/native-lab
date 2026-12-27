import { expect, test } from "vitest";
import {
  applyCompletion,
  formatCode,
  getCompletions,
} from "../src/engines/codeIntel";

test("autocomplete suggests components, props, style keys, values and local identifiers", () => {
  const tag = getCompletions("<Te", 3);
  expect(tag.context).toBe("tag");
  expect(tag.items.map((item) => item.label)).toEqual(
    expect.arrayContaining(["Text", "TextInput"]),
  );
  const tagApplied = applyCompletion(
    "<Te",
    3,
    tag.items.find((item) => item.label === "TextInput")!,
  );
  expect(tagApplied.text).toBe("<TextInput");
  expect(tagApplied.cursor).toBe("<TextInput".length);

  const props = getCompletions("<TextInput max", 14);
  expect(props.context).toBe("props");
  expect(props.items.map((item) => item.label)).toContain("maxLength");
  const propsApplied = applyCompletion(
    "<TextInput max",
    14,
    props.items.find((item) => item.label === "maxLength")!,
  );
  expect(propsApplied.text).toBe("<TextInput maxLength");

  const style = getCompletions("style={{ flexD", 14);
  expect(style.context).toBe("style");
  expect(style.items.map((item) => item.label)).toContain("flexDirection");

  const value = getCompletions('resizeMode="co', 14);
  expect(value.context).toBe("value");
  expect(value.items.map((item) => item.label)).toEqual(
    expect.arrayContaining(["cover", "contain"]),
  );

  const local = getCompletions("const total = 1;\ntot", 21);
  expect(local.items.map((item) => item.label)).toContain("total");
});

test("autocomplete applies snippets and keeps the cursor inside", () => {
  const result = getCompletions("useSt", 5, true);
  const snippet = result.items.find((item) => item.kind === "snippet")!;
  expect(snippet).toBeTruthy();
  const applied = applyCompletion("useSt", 5, snippet);
  expect(applied.text).toContain("useState(");
  expect(applied.cursor).toBeGreaterThan(0);
  expect(applied.cursor).toBeLessThan(applied.text.length);
});

test("formatter formats TSX like Prettier and rejects invalid syntax", async () => {
  const formatted = await formatCode(
    "const App=()=>{return <View style={{flexDirection:\"row\"}}><Text>Hi</Text></View>}",
  );
  expect(formatted).toContain("const App = () => {");
  expect(formatted).toContain("flexDirection: \"row\"");
  expect(formatted).toContain("<Text>Hi</Text>");
  await expect(formatCode("const = ;")).rejects.toThrow("Format failed");
});
