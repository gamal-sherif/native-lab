export const groups = [
  "JavaScript",
  "TypeScript",
  "React",
  "React Native",
  "Styling",
  "Networking",
];
export const legacyLessons = [
  {
    id: 1,
    name: "Variables & constants",
    group: "JavaScript",
    g: 0,
    tags: "متغيرات تخزين قيمة let const",
    intro:
      "A variable gives a value a name. Choose const when you will keep that assignment and let when you need to assign a new value.",
    explain:
      "The unit price stays at 10 EGP. Move the slider to change the quantity and watch the total update.",
    task: "What is the total when you increase the quantity from two to three?",
    hint: "Add the price of one more item.",
    answer:
      "The total is 30 EGP. Changing the quantity works because it was declared with let.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
    time: 5,
  },
  {
    id: 2,
    name: "Functions",
    group: "JavaScript",
    g: 0,
    tags: "دوال دالة function return",
    intro:
      "A function groups a piece of work under a name. Pass in a value and use return to send the result back.",
    explain:
      "The value you choose becomes the parameter n. The function multiplies n by two and returns the product.",
    task: "How would you triple the input instead?",
    hint: "Look at the number after the multiplication sign.",
    answer:
      "Return n * 3. Without a return statement, this function would produce undefined.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
    time: 6,
  },
  {
    id: 3,
    name: "Arrays",
    group: "JavaScript",
    g: 0,
    tags: "مصفوفة ليست فهرس array index",
    intro:
      "An array stores an ordered collection. Each position has a number called an index, starting at zero.",
    explain:
      "Move the slider to choose a position. The square brackets read the city at that index.",
    task: "What index selects the last item in a list of three cities?",
    hint: "Subtract one from the length.",
    answer: "Use index 2. Reading index 3 in this array gives undefined.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections",
    time: 5,
  },
  {
    id: 4,
    name: "Objects",
    group: "JavaScript",
    g: 0,
    tags: "كائن خصائص object key value",
    intro:
      "An object groups related values under named properties. A profile can hold a name, a city and an age.",
    explain:
      "Choose a property to read its value with brackets. You can also use dot notation when you know the property name.",
    task: "How would you display only the city?",
    hint: "Put the property name after a dot.",
    answer:
      "Use user.city. Property names are case-sensitive, so user.City would miss this value.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
    time: 6,
  },
  {
    id: 5,
    name: "Map & filter",
    group: "JavaScript",
    g: 0,
    tags: "تحويل فلترة مصفوفة تصفية",
    intro:
      "Use map to transform each item and filter to keep items that meet a condition. Both methods return a new array.",
    explain:
      "The arrow function receives one number at a time. Switch between doubling every number and keeping only even ones.",
    task: "How would you keep just the numbers greater than two?",
    hint: "You want a shorter list with the original values.",
    answer:
      "Use nums.filter(n => n > 2). Using map with that condition would produce a list of booleans.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections",
    time: 8,
  },
  {
    id: 6,
    name: "Async & await",
    group: "JavaScript",
    g: 0,
    tags: "انتظار وعد promises asynchronous",
    intro:
      "A Promise represents a result that may arrive later. Inside an async function, await pauses that function until the promise settles.",
    explain:
      "Select Run. A timer resolves the promise after 1.2 seconds. The page stays interactive while the function waits.",
    task: "What would result hold if you removed await?",
    hint: "Think about what new Promise creates.",
    answer:
      "It would hold the Promise itself. Use try and catch around await if the operation can fail.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
    time: 9,
  },
  {
    id: 7,
    name: "TypeScript types",
    group: "TypeScript",
    g: 1,
    tags: "انواع نوع string number types",
    intro:
      "A type describes which values you can assign. TypeScript checks those assignments while you develop.",
    explain:
      "The example declares age as a number. Switch to a string to see a simulated type error.",
    task: 'Do "24" and 24 have the same type?',
    hint: "Look at the quotation marks.",
    answer:
      "The first is a string and the second is a number. A type annotation does not convert a value.",
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    time: 6,
  },
  {
    id: 8,
    name: "JSX & components",
    group: "React",
    g: 2,
    tags: "مكون واجهة عناصر component",
    intro:
      "A component is a function that describes part of your screen. JSX lets you write that description inside JavaScript.",
    explain:
      "Greeting returns a Text element. Move the slider to render multiple copies inside the same View.",
    task: "How can you display the greeting twice?",
    hint: "Reuse the component inside the parent View.",
    answer:
      "Place two <Greeting /> elements inside View. Start custom component names with a capital letter.",
    url: "https://react.dev/learn/your-first-component",
    time: 8,
  },
  {
    id: 9,
    name: "Props",
    group: "React",
    g: 2,
    tags: "تمرير بيانات أب ابن properties",
    intro:
      "Props carry information from a parent component to a child. The same child can display different data each time you use it.",
    explain:
      "The parent passes a name. Inside Hello, braces insert the value into the greeting.",
    task: "How would you greet Sara?",
    hint: "Change the name the parent passes.",
    answer:
      'Use <Hello name="Sara" />. Treat the props you receive as read-only.',
    url: "https://react.dev/learn/passing-props-to-a-component",
    time: 6,
  },
  {
    id: 10,
    name: "useState",
    group: "React",
    g: 2,
    tags: "عداد حالة تغيير تحديث state counter hook",
    intro:
      "State lets a component remember information between renders. useState returns the current value and a function that requests an update.",
    explain:
      "The counter starts at zero. Each press calculates a new count from the previous one. React displays that value on the next render.",
    task: "How can you increase the count by two with every press?",
    hint: "Change the arithmetic inside the updater.",
    answer:
      "Use setCount(c => c + 2). Assigning a value directly to a local variable would not request a render.",
    url: "https://react.dev/learn/state-a-components-memory",
    time: 10,
  },
  {
    id: 11,
    name: "useEffect",
    group: "React",
    g: 2,
    tags: "تأثير مزامنة cleanup hook",
    intro:
      "An Effect keeps a component in sync with an external system. Return a cleanup function to disconnect when necessary.",
    explain:
      "Switch rooms. React runs cleanup for the previous room before connecting to the new one. The example uses simulated connect and disconnect functions.",
    task: "What should happen when you leave the screen and the component unmounts?",
    hint: "Look at the function returned by the Effect.",
    answer:
      "React runs cleanup for the current room. Without cleanup, the connection could remain open.",
    url: "https://react.dev/learn/synchronizing-with-effects",
    time: 10,
  },
  {
    id: 12,
    name: "View & Text",
    group: "React Native",
    g: 3,
    tags: "حاوية نص كتابة container",
    intro:
      "View groups and positions elements. Text displays words and numbers inside your layout.",
    explain:
      "Edit the label to change what appears inside Text. The outer View adds space around it.",
    task: "Can a plain text string sit directly inside a View?",
    hint: "Which component handles text?",
    answer: "Wrap the string in Text and place that element inside View.",
    url: "https://reactnative.dev/docs/text",
    time: 5,
  },
  {
    id: 13,
    name: "TextInput",
    group: "React Native",
    g: 3,
    tags: "ادخال حقل كتابة باسورد input",
    intro:
      "A controlled text field receives its current text through value and sends changes through onChangeText.",
    explain:
      "Type into the field and follow the state below it. This example allows up to 20 characters.",
    task: "How can you limit the field to ten characters?",
    hint: "Look for the prop that sets the length limit.",
    answer: "Set maxLength={10}. Keep updating the value when the user types.",
    url: "https://reactnative.dev/docs/textinput",
    time: 7,
  },
  {
    id: 14,
    name: "Pressable",
    group: "React Native",
    g: 3,
    tags: "زرار زر ضغط button click touch",
    intro:
      "Pressable turns a part of the screen into a touch target. Its onPress prop takes a function that runs on a press.",
    explain:
      "Press the button. Each press flips a boolean and the label reflects its new value.",
    task: "Why pass a function instead of calling the setter immediately?",
    hint: "Think about when the change should happen.",
    answer:
      "Passing a function defers the update until the press. Calling the setter during rendering can cause a render loop.",
    url: "https://reactnative.dev/docs/pressable",
    time: 6,
  },
  {
    id: 15,
    name: "FlatList",
    group: "React Native",
    g: 3,
    tags: "قائمة مهام list renderItem",
    intro:
      "FlatList renders rows from an array and prepares more rows as they are needed on screen.",
    explain:
      "The data prop supplies the list. renderItem describes each row and keyExtractor identifies it. These example labels are unique.",
    task: "What key would you use if two tasks had the same title?",
    hint: "Pick a value that stays unique even after an edit.",
    answer:
      "Give each task a stable ID. Duplicate keys make it difficult for React to track individual rows.",
    url: "https://reactnative.dev/docs/flatlist",
    time: 9,
  },
  {
    id: 16,
    name: "Flexbox",
    group: "Styling",
    g: 4,
    tags: "اتجاه محاذاة ترتيب row column justifyContent alignItems",
    intro:
      "flexDirection sets the main axis. justifyContent distributes items along it and alignItems positions them on the other axis.",
    explain:
      "Switch direction without changing alignment. The simulation uses a left-to-right layout. React Native defaults to column.",
    task: "How do you arrange items horizontally with equal space between neighbors?",
    hint: "Change both direction and distribution.",
    answer:
      "Choose row and space-between. The container needs spare space for visible gaps.",
    url: "https://reactnative.dev/docs/flexbox",
    time: 10,
  },
  {
    id: 17,
    name: "Margin & padding",
    group: "Styling",
    g: 4,
    tags: "مسافة هوامش مسافات حواف",
    intro:
      "Margin adds space outside an element. Padding adds space between its content and its border.",
    explain:
      "The dashed outline marks the container. Adjust each slider separately and watch the distance to the outline and the size of the colored area.",
    task: "How can you extend the button background around its label?",
    hint: "The space belongs inside the button.",
    answer:
      "Increase padding. Changing margin would affect the space around the button.",
    url: "https://reactnative.dev/docs/layout-props",
    time: 6,
  },
  {
    id: 18,
    name: "Border radius",
    group: "Styling",
    g: 4,
    tags: "حواف زوايا دائرية borderRadius شكل",
    intro:
      "borderRadius rounds the corners of a view. A square can become a circle when each corner reaches half the side length.",
    explain:
      "This square measures 128 by 128. Move the slider from zero to half the width to see the corners change.",
    task: "What radius turns an 80 by 80 square into a circle?",
    hint: "Divide the side length by two.",
    answer:
      "Use 40. If the dimensions differ, the result will be a rounded rectangle.",
    url: "https://reactnative.dev/docs/view-style-props",
    time: 4,
  },
  {
    id: 19,
    name: "Fetch & JSON",
    group: "Networking",
    g: 5,
    tags: "شبكة طلب request api response بيانات سيرفر",
    intro:
      "fetch returns a Promise for a response. Check response.ok to catch HTTP errors such as 404 before reading the data.",
    explain:
      "Choose a simulated outcome. The URL is illustrative. Calling response.json() parses the response body into a JavaScript value.",
    task: "Does a 404 response make fetch reject its Promise by itself?",
    hint: "An HTTP error can still arrive as a valid response.",
    answer:
      "No. Check response.ok and throw an error when you want catch to handle an unsuccessful status.",
    url: "https://reactnative.dev/docs/network",
    time: 10,
  },
  {
    id: 20,
    name: "Loading, error & empty",
    group: "Networking",
    g: 5,
    tags: "تحميل فاضي خطأ حالات retry",
    intro:
      "Plan what the screen should show while data loads, when a request fails and when a successful request has no results.",
    explain:
      "Switch between the four states and notice which message or data the user sees.",
    task: "What should you show when the request succeeds with an empty list?",
    hint: "The server returned a valid response.",
    answer:
      "Show a clear empty state and suggest another search. Reserve the error state for failed requests.",
    url: "https://react.dev/learn/conditional-rendering",
    time: 7,
  },
];
export const projects = [
  {
    name: "Todo App",
    desc: "Build a single screen with an input, a button and a task list. Each task has an ID, a title and a completion status.",
    steps: [
      {
        id: "todo.capture",
        name: "Capture a task",
        lessons: [12, 13, 10],
        desc: "Connect a text field to state so you can read its contents and clear it after adding a task.",
        test: "Type a title and check that the preview echoes each character.",
      },
      {
        id: "todo.add",
        name: "Add & list tasks",
        lessons: [3, 4, 14, 15],
        desc: "Assign a new ID, append the task and clear the input. Render the list using a stable key for each row.",
        test: "Try a blank title, then add two tasks with the same title. You should see exactly two tasks.",
      },
      {
        id: "todo.toggle",
        name: "Complete & delete",
        lessons: [5, 10],
        desc: "Use map to toggle one task and filter to remove a task by ID.",
        test: "Tap a title. Check that only that task has a checkmark, then delete it.",
      },
      {
        id: "todo.filter",
        name: "Edit & filter",
        lessons: [5, 13],
        desc: "Store the ID of the task being edited. Apply filters only to the displayed list.",
        test: "Rename a task and save it. Switch filters and check that All still shows the full list.",
      },
      {
        id: "todo.persist",
        name: "Save on device",
        lessons: [6, 11],
        desc: "Add @react-native-async-storage/async-storage to Dependencies in Snack. Restore tasks before enabling writes, then start new IDs above the largest saved ID.",
        test: "Add a task and wait for Saved. Close and reopen the app on the same device and check that the task returns.",
      },
    ],
    id: "todo",
  },
  {
    name: "Weather App",
    desc: "Build a city search screen with a weather card. Use local sample data to test loading, errors and retries.",
    steps: [
      {
        id: "weather.card",
        name: "Build a weather card",
        lessons: [8, 9, 12],
        desc: "Split the screen into a heading and a card that receives the city and temperature as props.",
        test: "Change the temperature in the code and verify that the card displays the new number.",
      },
      {
        id: "weather.search",
        name: "Search by city",
        lessons: [4, 10, 13],
        desc: "Keep the text being typed separate from the submitted city so the result stays unchanged until you press Search.",
        test: "Try Dubai, then an unknown city and an empty field.",
      },
      {
        id: "weather.request",
        name: "Simulate a request",
        lessons: [6, 19],
        desc: "Use await to simulate a delayed response. Disable search while waiting so that requests cannot overlap.",
        test: "Press Search and check that Loading appears before the weather card.",
      },
      {
        id: "weather.retry",
        name: "Handle errors & retry",
        lessons: [14, 20],
        desc: "Select Simulate offline to trigger one failed request. Handle the error in catch and clear the loading state in finally.",
        test: "Enable the failure, search for Cairo and press Retry. Check that the temperature appears.",
      },
    ],
    id: "weather",
  },
];
export type LegacyLesson = (typeof legacyLessons)[number];

const extensions: [
  number,
  string,
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
][] = [
  [
    21,
    "Loops",
    0,
    "iteration for loop sum",
    "A loop repeats a block while its condition remains true. A counter gives each pass a distinct value.",
    "Start with sum equal to zero. Each pass adds the current index before the next increment.",
    "What is the final sum for the numbers 1 to 3?",
    "Add 1, then 2, then 3.",
    "6. After three passes, i reaches 4 and the condition becomes false.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration",
  ],
  [
    22,
    "Navigation stacks",
    3,
    "push pop back routes screens",
    "A stack remembers the route history. The top entry is the visible screen.",
    "Push adds a route. Back removes the top route while preserving the first screen. The exercise models history with state.",
    "Which screen appears after pushing Details from Home and pressing Back once?",
    "Remove the most recent screen.",
    "Home is still at the bottom of the stack.",
    "https://reactnative.dev/docs/navigation",
  ],
  [
    23,
    "Local storage",
    3,
    "persist data save tasks AsyncStorage",
    "Store a list as a JSON string and parse it when you read it back. The preview uses temporary memory for each run.",
    "Wait for the write before reading. The Todo project shows how to connect a device storage library.",
    "Which function converts an array to a JSON string?",
    "Look at the argument passed to setItem.",
    "JSON.stringify converts the array. JSON.parse reverses that step.",
    "https://react-native-async-storage.github.io/async-storage/docs/usage/",
  ],
  [
    24,
    "Component architecture",
    2,
    "design architecture service component tree data flow",
    "Give each part a clear job. Let a service load data, a formatter prepare the label, and a component display it.",
    "Change the amount in the service or change the currency in the formatter. The component stays the same.",
    "Which part should change when the currency label changes?",
    "Find the function that adds EGP.",
    "The formatter controls how the amount appears.",
    "https://react.dev/learn/thinking-in-react",
  ],
];
for (const [
  id,
  name,
  g,
  tags,
  intro,
  explain,
  task,
  hint,
  answer,
  url,
] of extensions) {
  const l = {
    id,
    name,
    g,
    group: groups[g],
    tags,
    intro,
    explain,
    task,
    hint,
    answer,
    url,
    time: 8,
  };
  if (id === 21)
    legacyLessons.splice(
      legacyLessons.findIndex((a) => a.id === 5),
      0,
      l,
    );
  else legacyLessons.push(l);
}
export const legacyById = (id: number) => legacyLessons.find((l) => l.id === id);
export const legacyPrerequisites: Record<number, number[]> = {
  1: [],
  2: [1],
  3: [1],
  4: [1],
  21: [1, 3],
  5: [2, 3, 21],
  6: [2],
  7: [1, 4],
  8: [2],
  9: [8, 4],
  10: [8, 2],
  11: [10, 6],
  12: [8],
  13: [10, 12],
  14: [10, 12],
  15: [5, 12],
  16: [12],
  17: [16],
  18: [17],
  19: [4, 6],
  20: [10, 19],
  22: [10, 14],
  23: [6, 5],
  24: [9, 12],
};
import { course } from "./course";
import { newProjects } from "./builds";

const taskOpeners = [
  (name: string, input: string) =>
    `${name}: what should the function return when x = ${input}?`,
  (name: string, input: string) =>
    `Predict ${name}: when x = ${input}, which value is correct?`,
  (name: string, input: string) =>
    `A user passes x = ${input} to the ${name} helper. Which result belongs on screen?`,
  (name: string, input: string) =>
    `Before reading the ${name} explanation, trace the code with x = ${input}. What comes back?`,
  (name: string, input: string) =>
    `You are writing a test for ${name}. With x = ${input}, which result should pass?`,
  (name: string, input: string) =>
    `Which value does ${name} return for x = ${input}?`,
  (name: string, input: string) =>
    `Debug preview for ${name}: x = ${input}. What output should the console show?`,
  (name: string, input: string) =>
    `Apply the idea from ${name} to x = ${input}. Which answer is correct?`,
  (name: string, input: string) =>
    `${name}: choose the result of evaluating the expression at x = ${input}.`,
  (name: string, input: string) =>
    `A screen sends x = ${input} into the ${name} function. Pick the value it should display.`,
];
const hintOpeners = [
  (explain: string) => `Hint: ${explain}`,
  (explain: string) => `Think about this rule: ${explain}`,
  (explain: string) => `Clue: ${explain}`,
  (explain: string) => explain,
];
const answerOpeners = [
  (output: string, explain: string) => `The result is ${output}. ${explain}`,
  (output: string, explain: string) => `Correct — ${output}. ${explain}`,
  (output: string, explain: string) =>
    `${output} is the expected output. ${explain}`,
  (output: string, explain: string) => `It returns ${output}. ${explain}`,
  (output: string, explain: string) => `Expected: ${output}. ${explain}`,
];

for (const r of course) {
  const { name, id, intro, explain, g, pre, cases } = r;
  const variant = id - 25;
  const first = cases[0];
  legacyPrerequisites[id] = [pre];
  legacyLessons.push({
    id,
    name,
    g,
    group: groups[g],
    intro,
    explain,
    time: 5 + (id % 5),
    tags: r.ar,
    task: taskOpeners[variant % taskOpeners.length](name, first.input),
    hint: hintOpeners[variant % hintOpeners.length](explain),
    answer: answerOpeners[variant % answerOpeners.length](
      first.output,
      explain,
    ),
    url: [
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
      "https://react.dev/learn",
      "https://reactnative.dev/docs/components-and-apis",
      "https://reactnative.dev/docs/flexbox",
      "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
    ][g],
  });
}
projects.push(...newProjects);
export const stepIds = projects.flatMap((p) => p.steps.map((s) => s.id));
export const legacyGroups = groups;
