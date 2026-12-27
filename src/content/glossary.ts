import { byId, type Lesson } from "./catalog";
import { detailFor } from "./v7/content";
import { authoredLessonFor } from "./authored/registry";

export type GlossaryEntry = {
  term: string;
  definition: string;
  aliases?: string[];
};

export const glossary: GlossaryEntry[] = [
  {
    term: "variable",
    definition:
      "A named storage location. Use const when the binding never changes and let when it will be reassigned.",
  },
  {
    term: "nullish",
    definition:
      "A value that is null or undefined. The ?? operator supplies a fallback only for these two values.",
  },
  {
    term: "fallback",
    definition:
      "A default value used when the preferred value is missing or unusable.",
  },
  {
    term: "wrapping",
    definition:
      "Layout behavior that moves items onto a new line or row when the current line runs out of space.",
  },
  {
    term: "function",
    definition:
      "A reusable block of code that receives parameters and can return a result with return.",
  },
  {
    term: "closure",
    definition:
      "A function that keeps access to variables from the scope where it was created, even after that scope finishes.",
  },
  {
    term: "array",
    definition:
      "An ordered list of values. Each position has a zero-based index starting at 0.",
  },
  {
    term: "object",
    definition:
      "A collection of named properties. Read them with dot notation (user.city) or brackets (user['city']).",
  },
  {
    term: "map",
    definition:
      "An array method that transforms every item and returns a new array of the same length.",
  },
  {
    term: "filter",
    definition:
      "An array method that keeps only items where the callback returns true, producing a new array.",
  },
  {
    term: "spread",
    definition:
      "The ... syntax copies items from an array or object into a new array or object without mutating the source.",
  },
  {
    term: "promise",
    definition:
      "An object representing a value that may arrive later. It is pending, fulfilled or rejected.",
  },
  {
    term: "async",
    definition:
      "Marks a function that works with Promises. Inside it, await pauses until a Promise settles.",
  },
  {
    term: "await",
    definition:
      "Pauses the current async function until the Promise resolves, then returns its value. It does not block the whole app.",
  },
  {
    term: "typescript",
    definition:
      "JavaScript plus static type checking. Types are checked while you develop and removed from the final JavaScript.",
  },
  {
    term: "type annotation",
    definition:
      "A label such as : number that tells TypeScript what kind of value a variable, parameter or return value should have.",
  },
  {
    term: "union",
    definition:
      "A type written with | that allows more than one possible type, such as string | number.",
  },
  {
    term: "type narrowing",
    definition:
      "Checking a union value at runtime, for example with typeof, so TypeScript knows which operations are safe.",
  },
  {
    term: "tuple",
    definition:
      "A fixed-length array where each position has its own known type, such as [number, number].",
  },
  {
    term: "readonly",
    definition:
      "A TypeScript modifier that prevents changing a value through that reference during development.",
  },
  {
    term: "record",
    definition:
      "A TypeScript utility type that describes an object with known keys mapping to one value type.",
  },
  {
    term: "component",
    definition:
      "A reusable function that returns UI. In React Native it describes part of the screen with JSX.",
  },
  {
    term: "jsx",
    definition:
      "The syntax that lets you write component trees inside JavaScript, such as <View><Text>Hi</Text></View>.",
  },
  {
    term: "props",
    definition:
      "Read-only inputs passed from a parent component to a child. Change them at the parent, not inside the child.",
  },
  {
    term: "state",
    definition:
      "Data a component remembers between renders. Updating state with its setter requests a new render.",
  },
  {
    term: "usestate",
    definition:
      "The React Hook that returns a state value and a setter. Use a functional updater when the next value depends on the previous one.",
  },
  {
    term: "useeffect",
    definition:
      "A React Hook for synchronizing a component with something outside React. Return a cleanup function to undo the setup.",
  },
  {
    term: "hook",
    definition:
      "A special React function, usually starting with use, that lets a component use state, effects or other React features.",
  },
  {
    term: "render",
    definition:
      "The act of running a component function to produce the UI description for the current props and state.",
  },
  {
    term: "key",
    definition:
      "A stable string that identifies a row among its siblings so React can track it when items reorder.",
  },
  {
    term: "immutability",
    definition:
      "Updating by creating new arrays or objects instead of editing existing ones. It helps React detect changes safely.",
  },
  {
    term: "derived state",
    definition:
      "A value calculated from existing state or props during render instead of storing a second copy that can drift out of sync.",
  },
  {
    term: "controlled input",
    definition:
      "A text field whose displayed value comes from state and whose changes flow back through onChangeText.",
  },
  {
    term: "view",
    definition:
      "The basic React Native container that groups and positions other components using style and layout props.",
  },
  {
    term: "text",
    definition:
      "The React Native component for displaying strings and numbers on screen.",
  },
  {
    term: "textinput",
    definition:
      "The React Native text field component. It emits onChangeText when the user types.",
  },
  {
    term: "pressable",
    definition:
      "A touchable React Native wrapper. Pass an onPress function so work happens when the user presses it.",
  },
  {
    term: "flatlist",
    definition:
      "A React Native list component that renders rows lazily from data with renderItem and keyExtractor.",
  },
  {
    term: "sectionlist",
    definition:
      "A React Native list for grouped rows. Each section has a title and its own data array.",
  },
  {
    term: "asyncstorage",
    definition:
      "A local key-value storage library for React Native. It stores strings, so serialize objects with JSON.stringify.",
  },
  {
    term: "expo",
    definition:
      "A toolkit and workflow for building React Native apps. Expo Go runs your project on a phone while you learn.",
  },
  {
    term: "style",
    definition:
      "A React Native object describing layout or appearance, such as padding, colors or border radius.",
  },
  {
    term: "flexbox",
    definition:
      "The layout system React Native uses. flexDirection chooses the main axis and justifyContent aligns items along it.",
  },
  {
    term: "padding",
    definition:
      "Space inside a box between its border and its content.",
  },
  {
    term: "margin",
    definition:
      "Space outside a box that pushes neighboring elements away.",
  },
  {
    term: "border radius",
    definition:
      "Rounds a box's corners. A radius of half the side length turns a square into a circle.",
  },
  {
    term: "aspect ratio",
    definition:
      "The relationship between width and height, such as 16 / 9 for widescreen media.",
  },
  {
    term: "opacity",
    definition:
      "How transparent a view is, from 0 (invisible) to 1 (fully opaque).",
  },
  {
    term: "safe area",
    definition:
      "Screen space that avoids notches, status bars and gesture areas. Keep controls inside it.",
  },
  {
    term: "navigation",
    definition:
      "Moving between screens. A stack pushes a new screen on top and Back pops it while preserving the root.",
  },
  {
    term: "route",
    definition:
      "A destination in the app together with any parameters it needs, such as a movie ID.",
  },
  {
    term: "fetch",
    definition:
      "The browser/API function that starts an HTTP request and returns a Promise for the response.",
  },
  {
    term: "http status",
    definition:
      "The numeric result code on an HTTP response. 2xx means success; 4xx and 5xx are errors.",
  },
  {
    term: "json",
    definition:
      "A text format for structured data. Use JSON.stringify to serialize and JSON.parse to read it back.",
  },
  {
    term: "query string",
    definition:
      "The ?key=value part of a URL. Encode values with encodeURIComponent so spaces and symbols stay valid.",
  },
  {
    term: "cache",
    definition:
      "A local copy of remote data kept to avoid repeat requests. Store when it was fetched and refresh stale data.",
  },
  {
    term: "retry",
    definition:
      "Trying a failed request again. Only retry temporary failures and limit attempts with a delay.",
  },
  {
    term: "backoff",
    definition:
      "Waiting longer between retries, often doubling the delay, so a busy server can recover.",
  },
  {
    term: "stale response",
    definition:
      "A response that arrives after a newer request was started. Ignore it so old data does not overwrite fresh data.",
  },
  {
    term: "helper function",
    aliases: ["helper", "helpers"],
    definition:
      "A small, focused function that performs one reusable job for the rest of the app. Example: double(n) returns n * 2 so a screen can call double(4) instead of repeating the math.",
  },
  {
    term: "parameter",
    definition:
      "A named input in a function declaration, such as n in function double(n). The value passed when calling the function is the argument.",
  },
  {
    term: "return",
    definition:
      "The statement that sends a value back to the caller and immediately ends the function. A function without return produces undefined.",
  },
  {
    term: "undefined",
    definition:
      "The value JavaScript gives a variable or function result that has no assigned value.",
  },
  {
    term: "index",
    definition:
      "The zero-based position of an item in an array. The first item is at index 0; the last is at length - 1.",
  },
  {
    term: "expression",
    definition:
      "A piece of code that produces a value, such as n * 2, user.city or a ternary choice.",
  },
  {
    term: "operator",
    definition:
      "A symbol that combines or compares values, such as +, *, %, ===, && or ??. Each operator has its own precedence and type rules.",
  },
  {
    term: "callback",
    definition:
      "A function passed to another function so it can be called later. map and filter receive a callback for each item, and onPress receives one for a press.",
  },
  {
    term: "ternary",
    definition:
      "The condition ? valueIfTrue : valueIfFalse expression. It chooses one of two values and is easiest to read for a single decision.",
  },
  {
    term: "mutate",
    definition:
      "To change an existing array or object in place. React state updates should usually create a new copy instead of mutating the old value.",
  },
  {
    term: "import",
    definition:
      "A statement that brings a value or function exported from another file into the current file, such as import { double } from './math'.",
  },
  {
    term: "module",
    definition:
      "A file with its own scope that can export functions or values for other files to import.",
  },
  {
    term: "destructuring",
    aliases: ["destructure", "destructures", "destructured"],
    definition:
      "Syntax that unpacks values from an object or array into named variables, such as const { name } = props.",
  },
  {
    term: "fragment",
    definition:
      "A wrapper that groups sibling JSX elements without adding an extra View. In React you can use <>...</> around the siblings.",
  },
  {
    term: "dependency array",
    definition:
      "The second argument to useEffect that lists the values the effect reads. The effect reruns when one of those values changes.",
  },
  {
    term: "side effect",
    definition:
      "Work outside rendering, such as timers, subscriptions, storage or network requests. useEffect is where React components usually run side effects.",
  },
  {
    term: "virtualization",
    definition:
      "Rendering only the list rows near the visible screen and recycling them as the user scrolls. FlatList provides this for long lists.",
  },
  {
    term: "api",
    definition:
      "An application programming interface: a defined way for one program to request data or actions from another, usually over HTTP in this course.",
  },
  {
    term: "endpoint",
    definition:
      "A specific URL on an API that performs one operation, such as GET /tasks to read a list or POST /tasks to create one.",
  },
  {
    term: "dp",
    definition:
      "Density-independent pixel: the logical unit React Native uses for sizes and spacing so layouts scale consistently across screen densities.",
  },
  {
    term: "breakpoint",
    definition:
      "A chosen screen width where a layout changes, such as switching from one column to three columns at 720 units.",
  },
  {
    term: "accessibilitylabel",
    definition:
      "The text a screen reader announces for a control. Describe the purpose and value, for example 'Unread messages: 3'.",
  },
  {
    term: "optional chaining",
    definition:
      "The ?. operator that stops a property read when the value before it is null or undefined, returning undefined instead of crashing.",
  },
  {
    term: "object.keys",
    definition:
      "A built-in method that returns an array of an object's own enumerable property names.",
  },
  {
    term: "type guard",
    definition:
      "A runtime check such as typeof x === 'string' or Array.isArray(x) that lets TypeScript narrow a union to a safer type inside the branch.",
  },
  {
    term: "loop",
    definition:
      "A control structure that repeats a block of code, such as for or while. A for loop usually has a start, a condition and an update step.",
  },
  {
    term: "stack",
    definition:
      "A last-in, first-out structure: the last screen pushed is the first one popped by Back. The root screen stays at the bottom.",
  },
  {
    term: "accumulator",
    definition:
      "The running value carried from one step to the next in reduce. It starts at the initial value and each callback returns the next accumulator.",
  },
  {
    term: "keyextractor",
    definition:
      "The FlatList prop that returns a stable unique string key for each item, usually from item.id.",
  },
  {
    term: "renderitem",
    definition:
      "The FlatList prop that receives one item and returns the row component to display for that item.",
  },
  {
    term: "cleanup function",
    definition:
      "The function returned from useEffect that undoes its setup, such as clearing a timer or disconnecting a listener before the next run or unmount.",
  },
  {
    term: "trim",
    definition:
      "The string method that removes whitespace from the start and end of text without changing spaces inside the string.",
  },
  {
    term: "slice",
    definition:
      "The string or array method that copies a range from a start index up to (but not including) an end index. It does not mutate the original.",
  },
];

const coreTerm = ["function", "type annotation", "component", "view", "flexbox", "fetch"];

function hasTerm(text: string, term: string) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}s?([^a-z0-9]|$)`, "i").test(text);
}

export function glossaryForLesson(lesson: Lesson): GlossaryEntry[] {
  const authored = authoredLessonFor(lesson.id);
  if (authored) {
    const terms = authored.concept.sections.flatMap(
      (section) => section.terms ?? [],
    );
    const unique = terms.filter(
      (term, index) =>
        terms.findIndex((item) => item.term === term.term) === index,
    );
    if (unique.length) {
      return unique.map((term) => ({
        term: term.term,
        definition: term.definition.en,
      }));
    }
  }
  const detail = detailFor(lesson);
  const haystack = [
    lesson.name,
    lesson.intro,
    lesson.explain,
    lesson.task,
    lesson.hint,
    lesson.answer,
    ...lesson.subtopics,
    ...lesson.objectives,
    ...lesson.masteryChecklist,
    ...lesson.commonMistakes,
    ...lesson.interviewQuestions,
    detail?.goal,
    detail?.why,
    detail?.android,
    ...(detail?.steps ?? []),
    ...(detail?.recap ?? []),
    ...(detail?.mistakes.flatMap((m) => [m.mistake, m.fix]) ?? []),
  ]
    .filter(Boolean)
    .join(" ");
  const hits = glossary
    .filter((entry) =>
      [entry.term, ...(entry.aliases ?? [])].some((term) =>
        hasTerm(haystack, term),
      ),
    )
    .sort((a, b) => b.term.length - a.term.length);
  const core = glossary.find(
    (entry) => entry.term === coreTerm[lesson.g % coreTerm.length],
  );
  if (core && !hits.some((entry) => entry.term === core.term)) hits.unshift(core);
  if (hits.length === 0) hits.push(glossary[0]);
  return hits.slice(0, 5);
}

export function glossaryCountForLesson(id: string | number) {
  const lesson = byId(id);
  return lesson ? glossaryForLesson(lesson).length : 0;
}
