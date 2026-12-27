import type { LessonDetail } from "../lessonTypes";

const details: Record<number, LessonDetail> = {
  51: {
    goal: "Describe arrays whose elements all share a type and read their length safely.",
    why: "Typed arrays catch accidental mixing of numbers and text in lists of tasks, scores or IDs before the app runs.",
    steps: [
      "An annotation like number[] promises that every element is a number. TypeScript checks assignments such as [2, 4, 6].",
      "x => x.length simply returns the count of elements, including duplicates. [2, 4, 6] gives 3 and [9, 4] gives 2.",
      "The type annotation does not change runtime behaviour. The arrow function still runs as plain JavaScript on the phone.",
      "If you later push a string into a number[] array, TypeScript flags the mismatch during development.",
    ],
    mistakes: [
      { mistake: "Writing Array<number> and assuming values are converted.", fix: "Types only check; convert values explicitly when data arrives as strings." },
      { mistake: "Forgetting that typed arrays can still be empty.", fix: "Handle length 0 with an empty state before reading items." },
    ],
    android: "In an Expo project, type a score list as number[] and map it to rows. The editor catches a mistaken string entry before you test on the phone.",
    recap: [
      "number[] means an array of numbers.",
      "length counts every element, duplicates included.",
      "Types are checked at development time, not at runtime.",
    ],
  },
  52: {
    goal: "Model optional object fields and provide a default when a value is missing.",
    why: "API responses and props often omit fields; optional properties and nullish fallbacks keep the UI from showing undefined.",
    steps: [
      "A question mark in a type such as {name?: string} means the key may be absent. A missing key and an explicit null are both possible.",
      "x => x.name ?? 'Guest' reads the name and uses Guest only when the value is null or undefined.",
      "For {name: 'Ali'} it returns 'Ali'; for {name: ''} it returns the empty string because '' is not nullish.",
      "Compare with x.name ?? 'Guest' and name || 'Guest': || would also replace an intentionally empty name, which may hide a validation error.",
    ],
    mistakes: [
      { mistake: "Using optional fields without handling undefined at render time.", fix: "Use optional chaining, a fallback or an early return before showing the value." },
      { mistake: "Treating an empty string as a missing name with ??.", fix: "Check for empty text explicitly if empty should display as missing." },
    ],
    android: "A profile endpoint on the phone may omit the name for new users. Render name ?? 'Guest' so the Text never receives undefined.",
    recap: [
      "A question mark makes a property optional.",
      "?? falls back only for null and undefined.",
      "Empty strings are preserved by ??.",
    ],
  },
  53: {
    goal: "Use a tuple to describe a fixed-length array with known positions.",
    why: "Coordinates, pairs of values and argument lists are easier to type correctly when each position has a defined type.",
    steps: [
      "A tuple type like [number, number] means exactly two numeric positions: index 0 and index 1.",
      "x => x[0] + x[1] reads the first and second numbers and adds them. [2, 6] gives 8 and [1, 1] gives 2.",
      "For [9, 4] the sum is 13. The tuple does not guarantee order semantics by itself; the names in your code explain what each position means.",
      "Accessing index 2 on a two-item tuple is a type error in TypeScript, which helps catch swapped or missing coordinates.",
    ],
    mistakes: [
      { mistake: "Using a tuple when items may be added or removed.", fix: "Use a regular array for variable-length lists; tuples should have a fixed shape." },
      { mistake: "Confusing tuple syntax with array syntax.", fix: "Write [number, number] for fixed positions and number[] for any length." },
    ],
    android: "Store a screen position as a tuple [x, y] for drag gestures and read both values before applying a transform style.",
    recap: [
      "A tuple has a fixed number of typed positions.",
      "Indexes still start at 0.",
      "Use tuples only for fixed-shape data.",
    ],
  },
  54: {
    goal: "Restrict a value to a known set of literal options with a union type.",
    why: "Status values such as 200, 404 or 'loading' are safer when only known literals are allowed.",
    steps: [
      "A literal union such as 200 | 404 | 429 allows only those exact values, not any number.",
      "x => x >= 400 ? 'error' : 'received' maps status codes to a simple display category.",
      "For 200, 201 and 204 the comparison is false, so each returns 'received'.",
      "TypeScript can warn if a caller passes a value outside the allowed literals, while the runtime condition still works on plain numbers.",
    ],
    mistakes: [
      { mistake: "Using a broad number type for a small set of states.", fix: "Use a literal union or an enum-like object so typos are caught." },
      { mistake: "Forgetting that a literal union does not validate runtime input.", fix: "Check incoming API values before treating them as allowed literals." },
    ],
    android: "A component might accept status: 'idle' | 'loading' | 'error'. Passing 'loadding' fails type checking before the app is sent to the phone.",
    recap: [
      "Literal unions list allowed exact values.",
      "They catch invalid states at compile time.",
      "Runtime data still needs validation.",
    ],
  },
  55: {
    goal: "Understand readonly lists and extract a smaller array without mutation.",
    why: "Props and shared constants should not be modified accidentally; readonly types and slice make safe copies.",
    steps: [
      "A readonly array type prevents methods like push or sort on that reference during type checking.",
      "x => x.slice(0, 2) returns a new array containing indexes 0 and 1, stopping before index 2.",
      "For [2, 4, 6] the result is [2, 4]. For [1] it is [1], and for [9, 4] it is [9, 4].",
      "slice does not mutate x, so it works naturally with immutable state and readonly inputs.",
    ],
    mistakes: [
      { mistake: "Sorting a readonly array in place.", fix: "Copy it first, for example [...x].sort(...), then use the new array." },
      { mistake: "Confusing slice with splice.", fix: "slice copies a range; splice modifies the original array and removes or inserts items." },
    ],
    android: "Pass a readonly list of filters into a row component and use slice to preview the first two chips on a narrow phone screen.",
    recap: [
      "readonly arrays block mutating methods in TypeScript.",
      "slice returns a new array and leaves the source unchanged.",
      "slice(start, end) excludes end.",
    ],
  },
  56: {
    goal: "Use a Record type for objects with known keys and calculate with their values.",
    why: "Settings maps, score tables and API keyed data are safer when you describe the keys and the value type clearly.",
    steps: [
      "Record<'read' | 'write', number> describes an object with exactly a read key and a write key, both numbers.",
      "x => x.write - x.read reads both numeric values and subtracts the read count from the write count.",
      "For {read: 3, write: 6} the result is 3. For zeros it is 0, and for {read: 1, write: 2} it is 1.",
      "Because the type promises both keys exist, TypeScript lets you access them directly without undefined checks.",
    ],
    mistakes: [
      { mistake: "Using Record<string, number> when only specific keys exist.", fix: "List the allowed keys in the type so missing or misspelled keys are caught." },
      { mistake: "Assuming Record validates runtime API keys.", fix: "Validate the object shape before trusting it, especially for network data." },
    ],
    android: "Track task counts by status with Record<'active' | 'done', number>, then show both numbers in a stats card on your Android screen.",
    recap: [
      "Record maps a set of keys to one value type.",
      "Record<string, T> allows any string key.",
      "Runtime data still needs validation.",
    ],
  },
  57: {
    goal: "Update state from the previous value using functional updaters.",
    why: "Several taps can happen before a re-render; functional updates ensure each change builds on the latest queued state.",
    steps: [
      "In React, setCount(v => v + 1) passes the previous state as v and uses the returned value as the next state.",
      "The example models two queued increment functions with reduce. The starting x is passed through both updaters.",
      "For x = 3, the first updater returns 4 and the second receives 4, returning 5. Starting at 0 gives 2.",
      "Writing setCount(count + 1) twice in the same handler uses the same captured count twice, which may produce only one increment.",
    ],
    mistakes: [
      { mistake: "Using the captured state variable for rapid updates.", fix: "Use the functional form setCount(v => v + 1) when the next value depends on the previous one." },
      { mistake: "Mutating the updater argument.", fix: "Return a new value from the updater instead of changing the previous object or array in place." },
    ],
    android: "Rapidly tapping an Add button twice on a phone can batch updates. A functional state update keeps the count accurate under fast touch input.",
    recap: [
      "Functional updates receive the latest queued state.",
      "reduce here models chaining update functions.",
      "Use them when the next state depends on the previous state.",
    ],
  },
  58: {
    goal: "See how a handler captures a snapshot of state from its render.",
    why: "State variables are constants for one render; knowing this explains stale values and why updates appear on the next render.",
    steps: [
      "In a render with count = 3, the event handler created during that render closes over count = 3.",
      "When the handler calls setCount(count + 1), it computes 3 + 1 = 4 and requests a re-render.",
      "The old handler still sees 3 until a new render replaces it. The new render creates count = 4 and fresh handlers.",
      "The expression [x, x + 1] models the old value and the upcoming value: [3, 4]. Starting at 0 gives [0, 1].",
    ],
    mistakes: [
      { mistake: "Reading the state variable immediately after setState and expecting the new value.", fix: "Compute from the value you passed, or derive the display from the next render." },
      { mistake: "Logging state twice in one handler and expecting two different values.", fix: "The logs show the same render snapshot; use an effect to observe committed state updates." },
    ],
    android: "On a phone, press a button that logs count, then increments it. The log shows the pre-update value; the Text updates on the next render.",
    recap: [
      "Each render has its own state snapshot.",
      "Handlers see the state from the render that created them.",
      "State updates schedule a new render with new values.",
    ],
  },
  59: {
    goal: "Toggle an item's membership in a selected list immutably.",
    why: "Favorites, filters and multi-select lists need to add or remove an ID without mutating the existing array.",
    steps: [
      "x.includes(4) checks whether 4 is already selected.",
      "If it is present, x.filter(n => n !== 4) returns a new array without 4. [2, 4, 6] becomes [2, 6].",
      "If it is absent, [...x, 4] creates a new array with 4 appended. [1] becomes [1, 4].",
      "The chosen branch is returned and assigned to state, so the screen re-renders with the new selection.",
    ],
    mistakes: [
      { mistake: "Using push or splice directly on the state array.", fix: "Create a new array with spread or filter so React detects the change." },
      { mistake: "Removing only the first duplicate with indexOf.", fix: "Use filter to remove every occurrence of the selected value." },
    ],
    android: "On your phone, tapping a movie's Save button adds its id to favorites and changes the label to Remove; tapping again removes it.",
    recap: [
      "includes decides add or remove.",
      "filter returns a new list without the ID.",
      "Spread returns a new list with the ID appended.",
    ],
  },
  60: {
    goal: "Edit one item in a list by mapping to a new array.",
    why: "Changing a task title or toggling completion should update only the matching row while preserving every other item.",
    steps: [
      "x.map(n => n === 4 ? 40 : n) calls the callback for each element and returns a new array of the same length.",
      "The matching value 4 is replaced with 40. Other values are returned unchanged.",
      "For [2, 4, 6] the result is [2, 40, 6]. The original array is not edited.",
      "With objects, match by a stable id and copy the object you change: x.map(t => t.id === id ? {...t, done: true} : t).",
    ],
    mistakes: [
      { mistake: "Changing item properties directly in the existing array.", fix: "Return a new object for the matched item inside map." },
      { mistake: "Using index as identity after sorting or deleting.", fix: "Use a stable id so the correct item is edited." },
    ],
    android: "Toggle a task's completion on the phone with map and object spread. Only that row's checkmark and text change after the state update.",
    recap: [
      "map returns a replacement array.",
      "Return the edited copy for matches and the original for others.",
      "Use stable IDs for object lists.",
    ],
  },
  61: {
    goal: "Remove an item by its position using the index argument of filter.",
    why: "Sometimes position is all you have, but knowing both index-based and id-based removal helps avoid deleting the wrong row.",
    steps: [
      "filter((_, i) => ...) gives the callback the item and its index. The underscore marks the unused value.",
      "For [2, 4, 6], index 1 holds 4. Keeping items whose index is not 1 returns [2, 6].",
      "For [1], index 1 does not exist, so the filtering keeps the only item and returns [1]. For [9, 4], index 1 is removed and [9] remains.",
      "Index changes after deletion or sorting. For saved records, filter(t => t.id !== removedId) is safer.",
    ],
    mistakes: [
      { mistake: "Deleting with splice on state.", fix: "Use filter to return a new list without the removed index or id." },
      { mistake: "Using a saved index after the list has been filtered.", fix: "Remove by stable id where possible." },
    ],
    android: "If you show a filtered list on the phone, never translate a visible position directly into the original array index. Pass the task id to the delete handler.",
    recap: [
      "filter's second callback argument is the index.",
      "Index-based removal is fragile after reordering.",
      "Prefer removing by stable id for persistent lists.",
    ],
  },
  62: {
    goal: "Apply default props only when a value is undefined.",
    why: "Components should display a sensible fallback when a parent omits a prop, while preserving intentional empty values.",
    steps: [
      "x => x.name === undefined ? 'Guest' : x.name checks whether name was omitted or passed as undefined.",
      "When name is missing, the function returns 'Guest'. When name is 'Ali' or 'Maya', it returns that value.",
      "For {name: ''}, the key exists with an empty string, so the condition is false and the result is ''. Empty is preserved.",
      "React default parameters work similarly: function Hello({name = 'Guest'}) applies the default for undefined, not for null or an empty string.",
    ],
    mistakes: [
      { mistake: "Using name || 'Guest' when an empty value must be preserved.", fix: "Use default parameters or ?? for nullish-only fallbacks." },
      { mistake: "Passing null and expecting the default to apply.", fix: "Handle null explicitly if it should also produce the fallback." },
    ],
    android: "A reusable Card on Android can default its label when no title prop arrives, while still allowing a parent to deliberately pass an empty label.",
    recap: [
      "Default props apply when the value is undefined.",
      "Empty strings and null are supplied values unless handled explicitly.",
      "?? is the nullish fallback operator; use it for null or undefined.",
    ],
  },
  63: {
    goal: "Derive displayed values from state instead of keeping duplicate state in sync.",
    why: "Counts, filtered lists and percentages should be calculated from the source data every render so they never become stale.",
    steps: [
      "x.filter(n => n > 3).length filters the list and then counts how many items remain.",
      "For [2, 4, 6], the items over 3 are 4 and 6, so the count is 2. For [1] the result is 0.",
      "Because the badge is calculated during render from the same array, adding or removing tasks updates it automatically.",
      "Keeping a separate count state would require updating two places; derived values need only one source of truth.",
    ],
    mistakes: [
      { mistake: "Storing a count that duplicates data already in state.", fix: "Compute the count during render from the array with filter and length." },
      { mistake: "Forgetting to recompute after filters change.", fix: "Derive from the filtered array where it is rendered so it always matches what the user sees." },
    ],
    android: "Show a Filtered tasks: 2 label on the phone by computing the count from the visible list instead of maintaining another counter.",
    recap: [
      "Derived values are calculated from existing state.",
      "Derived values cannot drift out of sync.",
      "Use filter(...).length or reduce for summary numbers.",
    ],
  },
  64: {
    goal: "Choose between two UI branches with conditional rendering.",
    why: "Empty states, loading indicators and details views are all different UI branches driven by state.",
    steps: [
      "x > 0 ? 'List' : 'EmptyState' evaluates the condition. True picks the first component name, false picks the second.",
      "For x = 3 or 1, the result is 'List' because the count is positive. For x = 0, the result is 'EmptyState'.",
      "In JSX you would write {count > 0 ? <TaskList /> : <EmptyState />} so React renders only one branch.",
      "Do not confuse this with &&: {count > 0 && <TaskList />} renders nothing when false, while the ternary can render an explicit empty state.",
    ],
    mistakes: [
      { mistake: "Rendering 0 with {count && <Badge />} when count is zero.", fix: "Write count > 0 && <Badge /> so 0 renders nothing instead of the number 0." },
      { mistake: "Showing a blank screen when a list is empty.", fix: "Use a ternary with a helpful empty state component." },
    ],
    android: "On your phone, finish all tasks and confirm the list is replaced by a clear EmptyState message rather than empty white space.",
    recap: [
      "A ternary selects one of two results.",
      "Use > 0 with && when rendering numbers or counts.",
      "Always design the false branch as well as the true branch.",
    ],
  },
  65: {
    goal: "Create stable, unique keys so React Native can track list rows correctly.",
    why: "Keys tell React which row is which after inserts, edits or reordering; unstable keys cause wrong rows to keep old state.",
    steps: [
      "x => 'task-' + x builds a key from a record's id, such as task-3. The prefix avoids collisions with other items.",
      "A key must be unique among siblings. If two rows both produce task-3, React cannot tell them apart.",
      "The id should identify the record for its whole lifetime, not its position in the array.",
      "In FlatList use keyExtractor={item => 'task-' + item.id}. For mapped rows use key={'task-' + row.id}.",
    ],
    mistakes: [
      { mistake: "Using the array index as key when rows can reorder.", fix: "Use a stable record id from the data." },
      { mistake: "Creating a new key on every render with Math.random or Date.now.", fix: "Derive keys from persistent IDs so unchanged rows keep their identity." },
    ],
    android: "If a task row keeps the wrong checkbox state after you delete another row, inspect its key. Stable task IDs fix that on the phone.",
    recap: [
      "Keys must be unique among siblings and stable over time.",
      "Use record IDs, optionally with a prefix.",
      "Never use random keys.",
    ],
  },
  66: {
    goal: "Limit a controlled text field's stored value to a fixed length.",
    why: "Short fields such as codes or nicknames often need a hard character limit that matches the value stored in state.",
    steps: [
      "x => x.slice(0, 5) models the value after onChangeText, keeping at most the first five characters.",
      "For ' Write ' the first five characters are ' Writ', including the leading space. For '  milk' the result is '  mil'.",
      "For 'TEA' the string is shorter than five characters, so slice returns 'TEA' unchanged.",
      "Character count uses UTF-16 code units, and emojis can use two units. For strict real-world limits, prefer maxLength on TextInput and validate or count graphemes if needed.",
    ],
    mistakes: [
      { mistake: "Slicing inside render instead of when saving state.", fix: "Apply the limit when state changes so the input and state agree." },
      { mistake: "Assuming slice(0, 5) never splits a character.", fix: "Use TextInput's maxLength and handle emoji/character rules explicitly when important." },
    ],
    android: "Set maxLength on TextInput for the phone keyboard and still guard the stored value; pasted text and programmatic changes can bypass expected length.",
    recap: [
      "slice(0, n) keeps at most n code units.",
      "Empty and short strings pass through safely.",
      "maxLength and state validation solve related but different problems.",
    ],
  },
  67: {
    goal: "Count how many times an effect runs as a dependency value changes.",
    why: "Effects with dependencies re-run only when a dependency changes; understanding that prevents extra requests and loops.",
    steps: [
      "On the first render, the effect always runs once. The first element in the list always passes the filter, so it is counted.",
      "For each later element, compare it with the previous element. If it is different, the dependency changed and the effect runs again.",
      "For [2, 4, 6], every item differs from the previous one, so the count is 3. For [1] there is only the mount run, so 1.",
      "For [9, 4], both items differ, so the count is 2. If the values were [2, 2], the second would not add another run.",
    ],
    mistakes: [
      { mistake: "Creating a new object or array dependency every render.", fix: "Depend on stable primitive values or memoize objects using useMemo." },
      { mistake: "Assuming an effect runs only once when dependencies are present.", fix: "It runs on mount and whenever a dependency changes according to Object.is." },
    ],
    android: "Use a dependency such as a selected room or city name so an Expo screen only connects or fetches again when that value changes.",
    recap: [
      "Effects run on mount.",
      "They rerun when a dependency changes.",
      "Object.is comparison means identical previous values skip the rerun.",
    ],
  },
  68: {
    goal: "Validate user input by trimming first and checking that text remains.",
    why: "Buttons should stay disabled when a field contains only spaces; trimming before validation catches invisible input.",
    steps: [
      "x.trim() removes leading and trailing whitespace. '  milk' becomes 'milk' and 'TEA' stays 'TEA'.",
      "The `.length > 0` check asks whether anything remains after trimming. All three sample inputs have content, so all return true.",
      "Try '   ' (spaces only): trim returns '' and length > 0 becomes false, so the input fails validation.",
      "Use this boolean to disable a Save button or to return early before modifying state.",
    ],
    mistakes: [
      { mistake: "Checking x.length > 0 before trimming.", fix: "Trim first so a string of spaces is treated as empty." },
      { mistake: "Saving the untrimmed value after validating the trimmed one.", fix: "Store title.trim() so saved tasks contain no leading or trailing spaces." },
    ],
    android: "On the phone, press Save with only spaces in the TextInput and confirm the action is blocked; then type a real title and see it enable.",
    recap: [
      "trim removes whitespace from the edges.",
      "Check trimmed length before enabling form actions.",
      "Save the trimmed value after validation passes.",
    ],
  },
  69: {
    goal: "Compute remaining characters with a floor at zero.",
    why: "Countdown labels and remaining-character hints tell users how much room is left, and they should never display negative numbers.",
    steps: [
      "x.length counts the characters currently typed. The demo starts with ten available characters.",
      "10 - x.length subtracts the current length. 'Native' has 6 characters, leaving 4.",
      "Math.max(0, ...) clamps the result so it never goes below zero if the text is longer than ten.",
      "For 'UI' (2 characters) the result is 8; for 'Mobile' (6) it is 4. The value updates on every keystroke when driven by state.",
    ],
    mistakes: [
      { mistake: "Allowing the countdown to show negative numbers.", fix: "Wrap the subtraction in Math.max(0, ...)." },
      { mistake: "Using length with emoji and assuming one visible symbol equals one unit.", fix: "Remember length counts UTF-16 code units; use a grapheme-aware counter for accurate emoji limits." },
    ],
    android: "Show remaining characters under a TextInput on Android and set maxLength to the same limit so the keyboard enforces the visible rule too.",
    recap: [
      "Remaining = limit - current length.",
      "Clamp with Math.max(0, ...) to avoid negatives.",
      "Keep the limit the same in state and in maxLength.",
    ],
  },
  70: {
    goal: "Map a numeric press state to feedback labels.",
    why: "Custom buttons often show idle, pressed and held states so touch feedback feels responsive on a phone.",
    steps: [
      "x is a small state code. 0 means the button is at rest, 1 means it is pressed, and 2 or more represents holding.",
      "The expression checks 0 first and returns 'Idle'. If not 0, it checks 1 and returns 'Pressed'.",
      "Any other value, such as 3, reaches the final branch and returns 'Held'. 1 is handled before the final branch, so order matters.",
      "In React Native, Pressable's onPressIn and onPressOut events can update a state value that drives opacity or a label like this.",
    ],
    mistakes: [
      { mistake: "Checking the pressed case after a broad catch-all.", fix: "Order conditions from most specific to general, as this nested ternary does." },
      { mistake: "Using a boolean when you need more than two visual states.", fix: "Use a small state union or number when Idle, Pressed and Held are all meaningful." },
    ],
    android: "On the phone, hold a Pressable and watch its style respond between press-in and release; providing visible feedback confirms the touch was received.",
    recap: [
      "0 means idle and 1 means pressed in this model.",
      "The first matching condition wins.",
      "Pressable press events can drive multi-state feedback.",
    ],
  },
  71: {
    goal: "Build accessible labels that include both purpose and count, with correct singular wording.",
    why: "Screen readers announce labels; without the count and purpose, a blind user cannot tell what a badge means.",
    steps: [
      "For x = 1, the expression returns '1 message' so the noun is singular. For 0 or many, it returns the number followed by 'messages'.",
      "The label should include purpose in a real app, such as accessibilityLabel={'Unread: ' + label}. The count alone is ambiguous.",
      "For x = 3 the result is '3 messages'; for x = 0 it is '0 messages'; for x = 1 it is '1 message'.",
      "The same singular/plural pattern applies to tasks, items and results in accessibility labels and visible text.",
    ],
    mistakes: [
      { mistake: "Showing only a number as an accessible label.", fix: "Include what the number represents, for example 'Unread messages: 3'." },
      { mistake: "Always adding s, producing '1 messages'.", fix: "Handle the count === 1 case separately." },
    ],
    android: "On Android, TalkBack reads accessibilityLabel aloud. Add a label like '3 unread messages' to a badge and verify that TalkBack announces the full meaning.",
    recap: [
      "Accessible labels should include purpose and count.",
      "Handle singular and plural forms.",
      "Test announcements with TalkBack on the phone.",
    ],
  },
  72: {
    goal: "Understand list windows and slice rows for a viewport.",
    why: "Long lists on phones render only the visible rows plus a small buffer, which keeps memory and scrolling smooth.",
    steps: [
      "x.slice(1, 3) returns elements at indexes 1 and 2, stopping before index 3. For [2, 4, 6], that is [4, 6].",
      "This models a window that starts after the first row and shows two more rows.",
      "For [1], index 1 does not exist, so the result is []. For [9, 4], index 1 is the last item, so the result is [4].",
      "Real FlatList windows are more complex and include a buffer above and below; the core idea is the same: render a slice of the data.",
    ],
    mistakes: [
      { mistake: "Trying to render a huge list by slicing manually.", fix: "Use FlatList so React Native can manage the window and recycling for you." },
      { mistake: "Forgetting that slice end is exclusive.", fix: "Use slice(start, start + count) when you mean a number of rows." },
    ],
    android: "Scroll a long FlatList on your phone and notice only visible rows appear in the inspector. The list virtualizes rows rather than mounting thousands at once.",
    recap: [
      "slice(start, end) excludes end.",
      "A window shows only a portion of the list.",
      "FlatList handles virtualization for real lists.",
    ],
  },
  73: {
    goal: "Calculate row offsets from a fixed row height and index.",
    why: "List performance and scroll targeting need to convert a zero-based row index into a pixel offset.",
    steps: [
      "Each row is assumed to be 56 logical units tall. The offset of a row is index * 56.",
      "For index 0 the offset is 0, so the first row starts at the top of the list.",
      "For index 1 the offset is 56, and for index 3 it is 168. That is the distance from the top to that row's start.",
      "The calculation assumes fixed row height and no separators, headers or padding. Real layouts must include those extra heights.",
    ],
    mistakes: [
      { mistake: "Forgetting header height or gaps in the offset.", fix: "Add fixed header and separator sizes or use measured layout values." },
      { mistake: "Using one-based indexes.", fix: "FlatList indexes start at zero, so multiply the zero-based index." },
    ],
    android: "Use getItemLayout with a fixed 56-unit row to let FlatList scroll instantly to an index on Android without measuring every row first.",
    recap: [
      "Offset = index × row height.",
      "Index 0 starts at offset 0.",
      "Add extra layout heights when they exist.",
    ],
  },
  74: {
    goal: "Convert a total item count into a number of pages using Math.ceil.",
    why: "Pagination buttons and load-more logic need to know how many pages of a fixed size are required.",
    steps: [
      "Each page holds at most 4 items. Splitting x items into groups of 4 gives x / 4 pages.",
      "Math.ceil rounds up. 3 / 4 is 0.75, which becomes 1 page because the partial group still needs a page.",
      "For 0 items, 0 / 4 is 0, so no pages are needed. For 1 item, 0.25 rounds up to 1.",
      "For 8 items you would get 2 pages and for 9 items 3 pages, because the last page may be partly filled.",
    ],
    mistakes: [
      { mistake: "Using Math.floor and losing the last partial page.", fix: "Use Math.ceil when every item, including the incomplete final group, needs a page." },
      { mistake: "Showing a Next button when already on the last page.", fix: "Compare current page to totalPages - 1." },
    ],
    android: "On a phone, load 4 tasks per page and show a Load more button while page < Math.ceil(total / 4). Hide it once all pages are fetched.",
    recap: [
      "ceil divides and rounds up to a whole page.",
      "An empty list needs 0 pages.",
      "Partial final pages still count.",
    ],
  },
  75: {
    goal: "Pop the top screen while keeping the root screen in the stack.",
    why: "Back navigation should remove only the current screen; the first screen must remain so the user is never left with an empty app.",
    steps: [
      "The array represents the stack. For [2, 4, 6], length is 3, so the back action slices off the last item, producing [2, 4].",
      "For [9, 4], slice(0, -1) removes 4 and leaves [9]. The top of the new stack is now the visible screen.",
      "For [1], length is 1, so the condition length > 1 is false and the array is returned unchanged. The root screen stays.",
      "slice(0, -1) returns a new array and does not mutate the original stack.",
    ],
    mistakes: [
      { mistake: "Popping the only screen and showing an empty screen.", fix: "Guard with length > 1 or disable the back button at the root." },
      { mistake: "Removing the first screen instead of the top screen.", fix: "Remove the last element, not the first." },
    ],
    android: "In an Expo app, pressing the Android back button on a detail screen should return to the previous screen without closing or crashing the app.",
    recap: [
      "Back pops the last element of the stack.",
      "Never pop the root screen.",
      "slice(0, -1) creates a new stack without the top item.",
    ],
  },
};

export default details;
