import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { InlineCode } from "../src/components/InlineCode";
import { splitInlineCode } from "../src/content/inlineCode";

function codeParts(text: string) {
  return splitInlineCode(text)
    .filter((part) => part.code)
    .map((part) => part.text);
}

test("inline code formatter finds code identifiers, expressions and literals in prose", () => {
  expect(
    codeParts(
      "flexDirection sets the main axis. justifyContent distributes items along it and alignItems positions them on the other axis.",
    ),
  ).toEqual(["flexDirection", "justifyContent", "alignItems"]);
  expect(
    codeParts("const price = 10 creates a constant binding."),
  ).toEqual(["const price = 10"]);
  expect(
    codeParts("let quantity = 2 creates a mutable binding."),
  ).toEqual(["let quantity = 2"]);
  expect(
    codeParts("function double(n: number) declares a named function."),
  ).toEqual(["function double(n: number)"]);
  expect(
    codeParts(
      "return n * 2 sends the result back; without return the caller receives undefined.",
    ),
  ).toEqual(["return n * 2", "return", "undefined"]);
  expect(
    codeParts("const cities = ['Cairo', 'Riyadh', 'Dubai'] holds three items."),
  ).toEqual(["const cities = ['Cairo', 'Riyadh', 'Dubai']"]);
  expect(
    codeParts("user['city'] and user.name read the same value."),
  ).toEqual(["user['city']", "user.name"]);
  expect(
    codeParts("nums.filter(n => n > 2) keeps matching values."),
  ).toEqual(["nums.filter(n => n > 2)"]);
  expect(
    codeParts("Press <Greeting /> with maxLength={10} when ready."),
  ).toEqual(["<Greeting />", "maxLength={10}"]);
  expect(codeParts("Set flex-start or column + center.")).toEqual([
    "flex-start",
    "column + center",
  ]);
  expect(codeParts("Use flex-start over read-only assumptions.")).toEqual([
    "flex-start",
  ]);
  expect(
    codeParts("Save App.tsx before opening the project."),
  ).toEqual(["App.tsx"]);
});

test("inline code formatter leaves ordinary prose and platform names alone", () => {
  expect(
    codeParts(
      "React Native and JavaScript stay readable while TypeScript stays plain.",
    ),
  ).toEqual([]);
  expect(
    codeParts(
      "A helper function is a small reusable function that handles one focused job.",
    ),
  ).toEqual([]);
  expect(
    codeParts("Use const for values that never change and let for changing values."),
  ).toEqual(["const", "let"]);
});

test("InlineCode renders code mentions in inlineCode elements without changing text", () => {
  const text = "Use useState and return undefined when ready.";
  const html = renderToStaticMarkup(<InlineCode text={text} />);
  expect(html).toContain('<span class="inlineCodeText">');
  expect(html).toContain('<code class="inlineCode">useState</code>');
  expect(html).toContain('<code class="inlineCode">return undefined</code>');
  expect(html.replace(/<[^>]+>/g, "")).toBe(text);
});
