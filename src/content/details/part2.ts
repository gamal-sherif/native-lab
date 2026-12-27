import type { LessonDetail } from "../lessonTypes";

const details: Record<number, LessonDetail> = {
  26: {
    goal: "Compare values without accidental type conversion using strict equality.",
    why: "Loose equality makes values like 0, false and '' surprising; strict equality keeps comparisons predictable in conditions and form checks.",
    steps: [
      "x => x === 3 uses ===, which returns true only when both the type and value are the same.",
      "The number 3 matches the number 3 and returns true. The string '3' looks similar but has type string, so the result is false.",
      "The values 0, false, null and true are different types or different values from the number 3, so each returns false.",
      "The false case also includes '03'. JavaScript does not convert it for strict equality.",
    ],
    mistakes: [
      { mistake: "Using == and thinking '3' equals 3 is fine.", fix: "Prefer === so values of different types are never coerced silently." },
      { mistake: "Comparing a number read from TextInput with a number.", fix: "TextInput gives strings; convert with Number(value) before strict numeric comparison." },
    ],
    android: "When validating numeric input from a TextInput on a phone, convert the string to a number first, then compare with === so '0' and 0 are not confused.",
    recap: [
      "=== checks both type and value.",
      "Similar-looking values like '3' and 3 are not strictly equal.",
      "Convert input strings before numeric comparisons.",
    ],
  },
  27: {
    goal: "Combine two comparisons with logical AND to test a range.",
    why: "Range checks validate ages, scores, prices and screen widths where a value must sit between a minimum and a maximum.",
    steps: [
      "x >= 2 checks the lower bound, including 2 because of the >= operator.",
      "x < 7 checks the upper bound, excluding 7 because of the < operator. So the range is 2 through 6 inclusive.",
      "The && operator returns true only when both sides are true. For 3 both are true; for 0 and 1 the lower check fails.",
      "If x were 7 or 8, the upper check would fail and the whole expression would return false.",
    ],
    mistakes: [
      { mistake: "Using > 2 and < 7 when 2 should be allowed.", fix: "Use >= for an inclusive lower bound." },
      { mistake: "Writing 2 <= x <= 7 expecting a chained comparison.", fix: "Spell out both comparisons with &&: x >= 2 && x < 7." },
    ],
    android: "Use range checks to validate a TextInput age or a dosage field before enabling a Save button on the phone.",
    recap: [
      "&& is true only when both comparisons are true.",
      ">= includes the lower bound; < excludes the upper bound.",
      "Write both comparisons explicitly.",
    ],
  },
  28: {
    goal: "Choose between three labels using nested conditional expressions.",
    why: "Conditional rendering turns counts or states into the text users see, such as Empty, One or Many in a task summary.",
    steps: [
      "The expression is evaluated from left to right. First it checks x === 0. If true, the whole expression returns 'Empty'.",
      "If x is not 0, it evaluates x === 1. When that is true it returns 'One'.",
      "If neither check matched, the final branch is 'Many'. For x = 3, both equality checks fail, so the result is 'Many'.",
      "Each branch returns a string. The expression itself does not display anything until a component renders the returned label.",
    ],
    mistakes: [
      { mistake: "Forgetting the final fallback branch.", fix: "End the chain with a default value so non-matching cases have a label." },
      { mistake: "Writing deeply nested ternaries for many cases.", fix: "Prefer a lookup object or if/else statements when there are more than two or three branches." },
    ],
    android: "In a header on a phone, show 'No tasks', '1 task' or '3 tasks' by computing the label from the list length before returning the Text element.",
    recap: [
      "A ternary chooses between two expressions using condition ? a : b.",
      "Nested ternaries are checked from left to right.",
      "Always provide a fallback branch.",
    ],
  },
  29: {
    goal: "Provide defaults only for null or undefined using the nullish coalescing operator.",
    why: "Users can intentionally enter 0 or an empty string; ?? preserves those valid values while still filling in missing data.",
    steps: [
      "x ?? 'Unknown' checks whether x is null or undefined. If it is, the right side is returned.",
      "When x is null, the result is 'Unknown'. The fallback appears only for missing values.",
      "When x is 0, the result stays 0. When x is '', the result stays ''. Both are valid values and are not nullish.",
      "Compare this with ||, which would replace 0 and '' because they are falsy. Use ?? when those values matter.",
    ],
    mistakes: [
      { mistake: "Using || when 0 or '' should be preserved.", fix: "Use ?? to trigger the fallback only for null or undefined." },
      { mistake: "Expecting ?? to replace the empty string.", fix: "If '' should also be treated as missing, trim and check x === '' explicitly." },
    ],
    android: "An optional prop like subtitle passed from a parent may be undefined. Use subtitle ?? 'No subtitle' so an intentionally empty subtitle is not overwritten.",
    recap: [
      "?? falls back only when the left side is null or undefined.",
      "0 and an empty string are preserved by ??.",
      "Use || only when every falsy value should be replaced.",
    ],
  },
  30: {
    goal: "Read nested properties safely with optional chaining and a fallback.",
    why: "API data and props can be missing; optional chaining stops the crash before it reaches the phone screen.",
    steps: [
      "x.name?.length first reads name. The ?. only continues to length when name is not null and not undefined.",
      "For {name: 'Ali'}, name exists and has length 3, so ?. returns 3. For {name: 'Maya'} it returns 4.",
      "If name is null, undefined or absent, the optional access short-circuits to undefined instead of throwing.",
      "The ?? 0 at the end turns that undefined into 0. For {name: ''}, the name exists, length is 0, and ?? keeps 0.",
    ],
    mistakes: [
      { mistake: "Writing x?.name.length when name itself can be undefined.", fix: "Place ?. before the property that might be missing: x.name?.length." },
      { mistake: "Relying on optional chaining to catch every error.", fix: "Optional chaining handles missing values only; wrong types still need validation or TypeScript." },
    ],
    android: "When rendering a user profile from an API on a phone, use user.name?.trim() ?? 'Guest' so a missing name does not crash the screen.",
    recap: [
      "?. skips the rest of the chain when the left value is nullish.",
      "Combine ?. with ?? to provide a default.",
      "An empty string is not nullish and continues the chain.",
    ],
  },
  31: {
    goal: "Remove whitespace from both ends of user text with trim.",
    why: "Mobile keyboards often add leading or trailing spaces; trimming before validation and saving avoids empty tasks and mismatched searches.",
    steps: [
      "x => x.trim() returns a new string with spaces, tabs and newlines removed from the start and end only.",
      "' Write ' becomes 'Write' because the outer spaces are removed. The capital W is unchanged.",
      "'  milk' becomes 'milk', and 'TEA' stays 'TEA' because trim does not change case.",
      "Spaces inside the text, such as 'new task', remain. If you need to remove those too, use replace or split/join afterward.",
    ],
    mistakes: [
      { mistake: "Using trim when you expected lowercase normalization.", fix: "Call toLowerCase as well when comparisons should ignore case." },
      { mistake: "Forgetting trim before checking length.", fix: "Trim first, then check length > 0 so a string of spaces is rejected." },
    ],
    android: "Before adding a task from a TextInput on Android, save title.trim() and do nothing when it is empty; this prevents rows with invisible space-only titles.",
    recap: [
      "trim removes whitespace only from the beginning and end.",
      "It does not change case or inside spaces.",
      "Trim before validation and before storing input.",
    ],
  },
  32: {
    goal: "Normalize text with trim and toLowerCase before comparing it.",
    why: "Search should treat 'BOOK', 'Book' and ' book ' as the same query, which is why notes and city search normalize both sides.",
    steps: [
      "First x.trim() removes outer spaces. ' Write ' becomes 'Write' and '  milk' becomes 'milk'.",
      "Then .toLowerCase() turns every uppercase letter into lowercase. 'Write' becomes 'write', 'TEA' becomes 'tea'.",
      "Order matters when you want clean results: trimming first avoids keeping spaces, and lowercasing makes comparisons case-insensitive.",
      "To match user input, normalize the query the same way, then compare normalized strings or use includes on normalized text.",
    ],
    mistakes: [
      { mistake: "Normalizing only the query but not the stored text.", fix: "Apply trim().toLowerCase() to both sides before comparing." },
      { mistake: "Using toUpperCase on one side and toLowerCase on the other.", fix: "Use the same case conversion for both values." },
    ],
    android: "In a search field on your phone, type 'TEA' and match stored 'tea'. Normalize query and item text the same way in the filter callback.",
    recap: [
      "trim handles surrounding whitespace.",
      "toLowerCase makes comparison case-insensitive.",
      "Normalize both the query and the candidate text.",
    ],
  },
  33: {
    goal: "Extract the first characters or a range from a string without changing the original.",
    why: "Preview snippets, truncated titles and initials use slicing to show a short readable piece of long text.",
    steps: [
      "x.slice(0, 3) starts at index 0 and stops before index 3, returning up to three characters.",
      "'Native'.slice(0, 3) gives 'Nat'. Indexes 0, 1 and 2 are included; index 3 is not.",
      "'UI' is shorter than three characters, so slice returns the whole string 'UI' without padding.",
      "The original string remains unchanged because strings are immutable. slice returns a new string.",
    ],
    mistakes: [
      { mistake: "Thinking the second argument is the number of characters when the start is not 0.", fix: "slice(start, end) uses an end index; use substring for different rules or x.slice(0, n) for the first n characters." },
      { mistake: "Slicing before trimming when spaces should not count.", fix: "Trim first if leading whitespace should not appear in the preview." },
    ],
    android: "Use slice(0, 24) for a one-line task preview in a card. Add an ellipsis only when the original text is longer than the limit.",
    recap: [
      "slice(start, end) includes start and excludes end.",
      "Short strings are returned intact.",
      "The original string is never mutated.",
    ],
  },
  34: {
    goal: "Split a sentence into an array of words using a space delimiter.",
    why: "Word counts, tags and simple search parsing start by turning a string into a list of parts.",
    steps: [
      "x.trim() removes outer spaces before splitting so empty strings at the edges do not become empty words.",
      ".split(' ') splits at each single space character. 'milk sugar' becomes ['milk', 'sugar'].",
      "For a single word such as 'Write' or 'TEA', split returns an array with one item.",
      "An empty string after trim produces an array with one empty string when split by ' '. Filter out empty strings when you need word counts.",
    ],
    mistakes: [
      { mistake: "Counting words without handling multiple spaces.", fix: "Trim, split by spaces, then filter(Boolean) or use trim().split(/\\s+/) for real text." },
      { mistake: "Forgetting split returns an array, not a string.", fix: "Use the result with array methods like length, map or join." },
    ],
    android: "Split a search phrase into keywords on the phone, then filter tasks that include any keyword. The phone preview can display the resulting array with JSON.stringify.",
    recap: [
      "split(delimiter) turns a string into an array.",
      "The delimiter is not included in the result items.",
      "Trim first and filter empty items for user-typed sentences.",
    ],
  },
  35: {
    goal: "Join array items into one readable string with a custom separator.",
    why: "Labels such as 'Cairo · Riyadh · Dubai' or comma-separated tags are built by joining arrays for display.",
    steps: [
      "x.join(' · ') inserts the separator between adjacent items and returns one string.",
      "For [2, 4, 6], join converts each number to text and keeps the original order, producing '2 · 4 · 6'.",
      "A single-item array like [1] returns '1' with no separator because there is nothing to separate.",
      "The separator is never added before the first item or after the last item.",
    ],
    mistakes: [
      { mistake: "Joining objects without choosing a useful text representation.", fix: "Map each item to a string first, for example items.map(x => x.name).join(', ')." },
      { mistake: "Adding spaces manually around the separator.", fix: "Put spaces inside the separator string once: join(' · ')." },
    ],
    android: "Display selected filters on a phone as chips or a single line like 'All · Active · Done' by joining a labels array instead of concatenating strings.",
    recap: [
      "join(separator) returns a single string.",
      "Separators appear only between items.",
      "Map objects to strings before joining when needed.",
    ],
  },
  36: {
    goal: "Find the last item in a non-empty array without being off by one.",
    why: "Recent messages, the last task added and the top navigation route are accessed through the final index.",
    steps: [
      "For [2, 4, 6], x.length is 3 because there are three items. The valid indexes are 0, 1 and 2.",
      "x[x.length - 1] computes 3 - 1 = 2 and reads x[2], which is 6.",
      "For [1], length is 1 so the expression reads x[0] and returns 1. For [9, 4] it reads x[1] and returns 4.",
      "If the array is empty, length is 0 so the index becomes -1 and x[-1] is undefined. Check length before using it.",
    ],
    mistakes: [
      { mistake: "Using x[x.length] to get the last item.", fix: "Subtract one because indexes start at zero: x.length - 1." },
      { mistake: "Assuming last is always defined.", fix: "Guard with x.length > 0 or use x.at(-1) and a fallback." },
    ],
    android: "Show the newest task or most recent message from an array on the phone. Keep the array ordered so length - 1 points to the newest entry.",
    recap: [
      "The last index is length - 1.",
      "An empty array has no valid last index.",
      "Guard length before reading the last item.",
    ],
  },
  37: {
    goal: "Copy an array into a new one with spread syntax.",
    why: "Adding a new task must create a new array so React detects the change; spread copies existing items in order.",
    steps: [
      "[0, ...x] starts a new array with 0 followed by each element copied from x.",
      "For [2, 4, 6], the result is [0, 2, 4, 6]. The original array stays unchanged.",
      "Spread copies references for objects inside the array. If those objects are changed in place, both arrays still point to the same object.",
      "For a new task, [...tasks, newTask] appends rather than prepends; both create a new array with the same references.",
    ],
    mistakes: [
      { mistake: "Using push on state and expecting a React update.", fix: "Create a new array with spread or concat, then pass it to the state setter." },
      { mistake: "Thinking spread deep-clones nested objects.", fix: "Copy nested objects you plan to edit, for example {...task, done: !task.done}." },
    ],
    android: "In an Expo task list, [...tasks, newTask] triggers a re-render and shows the new row on the phone. Mutating tasks with push may leave the screen unchanged.",
    recap: [
      "spread copies elements into a new array.",
      "It creates a shallow copy, not a deep clone.",
      "Use new arrays for immutable state updates.",
    ],
  },
  38: {
    goal: "Check whether an array contains a specific value with includes.",
    why: "Selection lists, favorites and permission checks frequently need a simple yes-or-no membership test.",
    steps: [
      "x.includes(4) scans x from left to right and returns true as soon as it finds 4.",
      "For [2, 4, 6], 4 is present, so the result is true. For [1], nothing matches, so it is false.",
      "For [9, 4], 4 appears in the second position, so includes still returns true.",
      "includes uses SameValueZero comparison, so objects must be the same reference to match. For objects, use some(item => item.id === id).",
    ],
    mistakes: [
      { mistake: "Checking the index instead of the boolean.", fix: "includes returns true or false; indexOf returns -1 or an index. Use the one whose result you need." },
      { mistake: "Using includes on an array of objects with a number.", fix: "Use some(item => item.id === numericId) to compare a field." },
    ],
    android: "Disable or hide a Save button for a movie if favorites.includes(movie.id). When the favorites array changes, the phone re-renders the button state.",
    recap: [
      "includes returns true or false for an array search.",
      "It compares by value for primitives and by reference for objects.",
      "Use some for matching a property on objects.",
    ],
  },
  39: {
    goal: "Return the first matching item with find, or a fallback when none matches.",
    why: "Finding a record by id or condition is how detail screens look up a selected task or movie.",
    steps: [
      "x.find(n => n > 3) walks the array and calls the test with each number until it returns true.",
      "For [2, 4, 6], 2 fails, 4 passes, so find returns the element 4 and stops scanning.",
      "If no element passes, find returns undefined. The ?? null converts undefined to an explicit null.",
      "For [1] there is no number above 3, so the result is null. For [9, 4], 9 passes first and is returned.",
    ],
    mistakes: [
      { mistake: "Expecting find to return an array of all matches.", fix: "find returns one item; use filter to get all matching items." },
      { mistake: "Using find when the predicate compares a property incorrectly.", fix: "Use item => item.id === id and handle undefined when no item matches." },
    ],
    android: "When opening a task detail screen, pass the task id and find the task in state. If find returns undefined, show a friendly not-found state instead of crashing.",
    recap: [
      "find returns the first element whose predicate is true.",
      "It returns undefined when nothing matches.",
      "Use filter to collect every match.",
    ],
  },
  40: {
    goal: "Get the position of the first match with findIndex and handle -1.",
    why: "Knowing where an item sits lets you update or remove it by index, though id-based matching is usually safer for reorderable lists.",
    steps: [
      "x.findIndex(n => n % 2 === 1) returns the index of the first odd number, not the number itself.",
      "For [2, 4, 6], all are even, so no match is found and findIndex returns -1.",
      "For [1], 1 is odd and sits at index 0, so the result is 0. For [9, 4], 9 is odd at index 0.",
      "Always check for -1 before using the index, because -1 would otherwise point to the last item in array methods like splice.",
    ],
    mistakes: [
      { mistake: "Treating -1 as a valid array index.", fix: "Check index >= 0 before reading or modifying the array." },
      { mistake: "Using findIndex on objects with === against a primitive.", fix: "Use x.findIndex(item => item.id === id)." },
    ],
    android: "If you need to remove a row by index in a filtered list, show the row only when found. For persistent data, remove by id so sorting or filtering cannot delete the wrong task.",
    recap: [
      "findIndex returns the matching position or -1.",
      "Check for -1 before using the result.",
      "Prefer id-based searches for object lists.",
    ],
  },
  41: {
    goal: "Test whether at least one item passes a condition with some.",
    why: "You often need to know if any form field is empty, any task is overdue or any favorite exists without counting all matches.",
    steps: [
      "x.some(n => n > 5) checks each element until the predicate returns true for one of them.",
      "For [2, 4, 6], 6 is greater than 5, so the result is true while 2 and 4 fail.",
      "For [1], no item is greater than 5, so some returns false.",
      "some returns a boolean, not a count. Use filter(...).length or a loop when you need the number of matches.",
    ],
    mistakes: [
      { mistake: "Using some when you need the number of matches.", fix: "Use filter for the matching items or a count accumulator." },
      { mistake: "Forgetting that some stops early.", fix: "Do not depend on every item being visited for side effects; use forEach when order and full traversal matter." },
    ],
    android: "Enable a Clear completed button when tasks.some(t => t.done). The boolean drives the button's disabled prop on the phone.",
    recap: [
      "some returns true when at least one item matches.",
      "An empty array returns false.",
      "Use filter when you need all matching values.",
    ],
  },
  42: {
    goal: "Check that every item satisfies a condition with every.",
    why: "Before submitting a form or enabling a summary action, you may need to confirm that all entries meet a rule.",
    steps: [
      "x.every(n => n > 2) tests each value against n > 2 and returns true only if all pass.",
      "For [2, 4, 6], 2 fails because it is not greater than 2, so every returns false immediately.",
      "For [9, 4], 9 and 4 both pass, so the result is true. For [1], 1 fails right away.",
      "On an empty array every returns true. That can be surprising, so guard for empty lists when needed.",
    ],
    mistakes: [
      { mistake: "Expecting every on an empty array to be false.", fix: "Check array length first if an empty list should not pass." },
      { mistake: "Using > when the boundary should be included.", fix: "Use >= for inclusive checks, such as n >= 2." },
    ],
    android: "Only show a Complete all button when tasks.length > 0 && tasks.every(t => t.title.trim().length > 0), so invalid rows block the action.",
    recap: [
      "every is true only when all tested items pass.",
      "An empty array makes every return true.",
      "Guard empty arrays when that default is not what you want.",
    ],
  },
  43: {
    goal: "Combine array values into one result with reduce and an initial accumulator.",
    why: "Totals, counts and grouped maps are built with reduce, including shopping totals and completed-task counts in an app.",
    steps: [
      "x.reduce((total, n) => total + n, 0) starts with total = 0 and visits each number.",
      "For [2, 4, 6], total becomes 2, then 6, then 12. The final callback result is returned.",
      "Providing 0 as the second argument makes the accumulator start as a number and avoids a TypeError on an empty array.",
      "The original array is not changed. reduce returns one value whose type can differ from the items, such as a number from object items.",
    ],
    mistakes: [
      { mistake: "Forgetting the initial accumulator value.", fix: "Pass an explicit starting value, such as 0 for sums or {} for grouping." },
      { mistake: "Forgetting to return the new accumulator from the callback.", fix: "Return total + n, or use a block with an explicit return statement." },
    ],
    android: "Compute a study-goal progress percentage from completed tasks with reduce, then render the percentage in a Text and progress bar.",
    recap: [
      "reduce walks items while carrying an accumulator.",
      "The second argument sets the initial accumulator.",
      "The callback must return the next accumulator value.",
    ],
  },
  44: {
    goal: "Sort numbers in ascending order without mutating the original array.",
    why: "Arrays of scores, prices or timestamps need numeric ordering, and copying first avoids surprising edits to state.",
    steps: [
      "...x first spreads the array into a copy, then .sort(...) sorts that copy and returns it.",
      "The default sort converts values to strings, so a comparator is required for numbers. (a, b) => a - b returns a negative value when a should come first.",
      "For [9, 4], the comparator returns 5, so 4 moves before 9 and the result is [4, 9].",
      "The original x stays in its original order because sort ran on the spread copy.",
    ],
    mistakes: [
      { mistake: "Calling x.sort() directly on React state.", fix: "Copy first with [...x].sort(...) so you produce a new array." },
      { mistake: "Using sort() with no comparator on numbers.", fix: "Pass (a, b) => a - b for ascending numeric order." },
    ],
    android: "Sort tasks by due date or movies by rating before rendering a FlatList. Sort a copy so the original state order stays stable for other screens.",
    recap: [
      "sort mutates the array it is called on.",
      "Comparator (a, b) => a - b gives ascending numeric order.",
      "Spread into a copy to keep the original unchanged.",
    ],
  },
  45: {
    goal: "Remove duplicate primitive values with a Set and spread.",
    why: "Duplicate tags, repeated categories and selected filter values are easier to handle when reduced to unique values.",
    steps: [
      "new Set(x) creates a collection where each primitive value appears only once, keeping insertion order.",
      "The first occurrence of each value stays; later duplicates are ignored. For [2, 4, 6] all values are unique, so all remain.",
      "Spreading ...new Set(x) into a new array turns the Set back into a normal array that supports map, filter and rendering.",
      "Objects are compared by reference, so two separate {id: 1} objects are not deduplicated by value.",
    ],
    mistakes: [
      { mistake: "Expecting Set to remove duplicate objects by id.", fix: "Deduplicate objects with a Map keyed by id or filter against a seen Set of ids." },
      { mistake: "Trying to call array methods directly on a Set.", fix: "Convert it back with [...new Set(x)] before using map or filter." },
    ],
    android: "Build a unique list of task categories for filter chips on the phone. Spread the Set into an array before mapping it to buttons.",
    recap: [
      "Set keeps unique primitive values in order.",
      "Spread turns the Set back into an array.",
      "Object deduplication needs a key such as id.",
    ],
  },
  46: {
    goal: "Create an updated object immutably using object spread.",
    why: "React state and props should be treated as read-only; object spread lets you override one field while keeping the rest.",
    steps: [
      "{...x} copies all own enumerable properties of x into a new object.",
      "Then active: true adds or replaces the active key. For {name: 'Ali'}, the result is {name: 'Ali', active: true}.",
      "The original x is not changed, which is important for React state updates and comparison.",
      "If a key appears again later, the later value wins. The spread is shallow, so nested objects still share references.",
    ],
    mistakes: [
      { mistake: "Using x.active = true directly on props or state.", fix: "Create a copy with {...x, active: true} and pass it to the state setter." },
      { mistake: "Assuming the nested object was copied too.", fix: "Spread each nested object you need to change, or use a helper." },
    ],
    android: "Update a task with setTasks(tasks.map(t => t.id === id ? {...t, done: true} : t)). This toggles one row on the phone without mutating other tasks.",
    recap: [
      "Object spread copies properties into a new object.",
      "Later properties override earlier keys.",
      "The copy is shallow for nested objects.",
    ],
  },
  47: {
    goal: "List the property names of an object using Object.keys.",
    why: "Dynamic forms, detail rows and sorting sometimes need to iterate property names rather than hard-code every field.",
    steps: [
      "Object.keys(x) returns an array of the object's own enumerable string keys in property order.",
      "For {name: 'Ali'} the result is ['name']. Even when the value is an empty string, the key still exists, so it still appears.",
      "A key with value null also appears. Object.keys reports keys, not whether their values are truthy.",
      "A missing key is absent, which is why Object.keys is not the same as checking values with Object.values.",
    ],
    mistakes: [
      { mistake: "Using Object.keys to count filled values.", fix: "Filter values first, for example Object.entries(x).filter(([, v]) => v != null)." },
      { mistake: "Forgetting the order of numeric-like keys.", fix: "Do not depend on a specific order for keys that look like array indexes unless you sort them explicitly." },
    ],
    android: "When showing a summary card, map Object.entries(task) to label/value rows on the phone instead of writing a separate Text for every field.",
    recap: [
      "Object.keys returns an array of property names.",
      "The result includes keys whose values are empty or null.",
      "Use Object.values or entries when you also need values.",
    ],
  },
  48: {
    goal: "Understand how a closure keeps access to variables from an outer function.",
    why: "Callbacks in React Native capture nearby state and props, and closures explain why event handlers see the values from their render.",
    steps: [
      "((base) => n => base + n)(x) defines an outer arrow function that takes base, then returns an inner function taking n.",
      "Calling the outer function with x = 3 creates an inner function that remembers base = 3.",
      "Calling that inner function with 2 computes 3 + 2 and returns 5. The base value is still available after the outer call finished.",
      "This is how helper functions and event handlers remember props or state that existed when they were created.",
    ],
    mistakes: [
      { mistake: "Thinking the inner function copies the value immediately.", fix: "It keeps a live reference to the outer variable's binding; changing that variable later can affect what the closure sees." },
      { mistake: "Creating functions inside a loop that depend on a loop variable.", fix: "Use let per iteration or capture the current value explicitly in a parameter." },
    ],
    android: "A task row's onPress handler closes over its task id. If the id is captured when rendering the row, the press updates the intended task.",
    recap: [
      "A closure is a function plus the outer variables it remembers.",
      "Inner functions can outlive the call that created them.",
      "Closures capture bindings, not frozen copies.",
    ],
  },
  49: {
    goal: "Use a runtime type check to narrow a union before using a type-specific operation.",
    why: "API values and props can be one of several types; narrowing keeps code safe instead of calling string methods on numbers.",
    steps: [
      "x is a union of number and string. TypeScript does not allow x.length or x + 1 safely until the type is known.",
      "typeof x === 'string' narrows x to string inside the true branch, so x.length is valid and returns the character count.",
      "In the false branch x is narrowed to number, so x + 1 adds one. For 2 the result is 3; for '2' it is 1; for 0 it is 1.",
      "Narrowing is a runtime check first. The expression behaves correctly even after TypeScript types are erased.",
    ],
    mistakes: [
      { mistake: "Using x.length on a union without checking.", fix: "Narrow with typeof, Array.isArray or a property check before accessing type-specific members." },
      { mistake: "Confusing typeof with value checks.", fix: "typeof tells you the type; use explicit comparisons when you need to test specific values." },
    ],
    android: "When a helper accepts either a saved count or a text value, narrow it before formatting so the phone never calls string methods on a number.",
    recap: [
      "A union allows more than one type.",
      "A typeof check narrows the type inside each branch.",
      "Narrowing also works at runtime after types are erased.",
    ],
  },
  50: {
    goal: "Give a function parameter a numeric type to document and enforce its contract.",
    why: "Minutes-to-seconds conversion should only accept numbers; typing the parameter catches a string being passed by mistake.",
    steps: [
      "x => x * 60 expects x to be a number. For 3, 3 * 60 returns 180 seconds.",
      "The type annotation belongs to the parameter declaration in TypeScript, such as (minutes: number) => minutes * 60.",
      "The annotation is checked in the editor and removed at runtime. Multiplication still runs the same JavaScript on the phone.",
      "If a caller passes '3' as text, TypeScript warns. If the value comes from a TextInput at runtime, convert it first with Number(value).",
    ],
    mistakes: [
      { mistake: "Passing TextInput text straight into a typed number helper.", fix: "Convert with Number(value) and validate Number.isFinite before calling." },
      { mistake: "Assuming the type annotation coerces runtime strings.", fix: "Types vanish at runtime; perform explicit conversion for external input." },
    ],
    android: "A countdown screen receives minutes from a settings form. Convert and validate the number before multiplying by 60 for the timer.",
    recap: [
      "Typed parameters document the accepted input type.",
      "TypeScript checks calls during development.",
      "Runtime input from forms still needs conversion.",
    ],
  },
};

export default details;
