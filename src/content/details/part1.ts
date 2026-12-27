import type { LessonDetail } from "../lessonTypes";

const details: Record<number, LessonDetail> = {
  1: {
    goal: "Store values in named variables and choose between const and let.",
    why: "Every React Native screen keeps values such as prices, counts and user input in variables before showing them.",
    steps: [
      "const price = 10 creates a constant binding. We can read price later, but we cannot assign a new value to it.",
      "let quantity = 2 creates a mutable binding. Changing quantity later is allowed because the value is expected to change.",
      "In total = price * quantity, JavaScript reads both current values (10 and 2) and multiplies them before the result is used.",
      "When quantity becomes 3 on the next render, the calculation runs again and produces 30. The old 20 is not edited in place.",
    ],
    mistakes: [
      { mistake: "Using const for a value that later changes.", fix: "Use let for changing values and reserve const for bindings that never need reassignment." },
      { mistake: "Thinking const makes an object completely read-only.", fix: "const stops reassignment of the binding, but object properties can still be changed unless you avoid mutating them." },
    ],
    android: "In Expo, JavaScript runs on the phone inside Hermes. Change quantity in the starter and press Run again to watch the total recalculate without rebuilding the whole app.",
    recap: [
      "const prevents reassignment; let allows it.",
      "A variable holds the current value, not the history of values.",
      "Use const by default and switch to let only when a new assignment is needed.",
    ],
  },
  2: {
    goal: "Write reusable functions that take inputs and return a result.",
    why: "React components themselves are functions, and small helper functions — short, focused functions that do one reusable job — keep screens easier to read and test.",
    steps: [
      "function double(n: number) declares a named function with one parameter: n is the input value the function receives. The : number annotation tells TypeScript that n and the returned value should be numbers.",
      "return n * 2 sends the result back to the caller (the code that called the function). Without return, the caller receives undefined.",
      "double(4) binds n to 4 inside the function, computes 8 and hands 8 back to the place that called it.",
      "console.log(double(4)) prints the returned value. double is a helper function: a small, focused function that performs one reusable job, so a screen can call double(n) instead of repeating the calculation.",
    ],
    mistakes: [
      { mistake: "Forgetting return inside the function.", fix: "Return the value you want the caller to use; logging is not the same as returning." },
      { mistake: "Changing the operator but expecting the old result.", fix: "Multiplication uses *, so n * 3 triples the input while n + 3 only adds three." },
    ],
    android: "The helper function can live in its own file, and an import statement lets a screen use it. Keeping calculation functions separate makes them reusable in buttons, lists and tests.",
    recap: [
      "Parameters are the inputs a function expects.",
      "return gives a value back to the caller.",
      "A helper function is a small reusable function that handles one focused job.",
    ],
  },
  3: {
    goal: "Read and reason about items in an ordered array using zero-based indexes.",
    why: "Lists of tasks, movies and messages are arrays in React Native, and FlatList renders them by index or key.",
    steps: [
      "const cities = ['Cairo', 'Riyadh', 'Dubai'] creates an array with three positions numbered 0, 1 and 2.",
      "cities[0] reads Cairo, cities[1] reads Riyadh and cities[2] reads Dubai.",
      "The length is 3, so the last valid index is length - 1, which is 2. Reading index 3 would not be the last item; it does not exist and returns undefined.",
      "Accessing an invalid index does not crash by itself, but using properties of undefined later often does.",
    ],
    mistakes: [
      { mistake: "Using cities[3] to get the last city.", fix: "Use cities[cities.length - 1] or cities.at(-1)." },
      { mistake: "Confusing the index with the value.", fix: "The index is the position in square brackets; the value is the item stored there." },
    ],
    android: "When you render tasks with FlatList, each row comes from an array item. Understanding indexes helps you find, replace or remove the right row.",
    recap: [
      "Array indexes start at 0.",
      "The last index is length - 1.",
      "Out-of-range reads return undefined.",
    ],
  },
  4: {
    goal: "Group related values in an object and read them with dot or bracket notation.",
    why: "Props, state and API responses are objects. Most React Native code reads named fields such as user.name or task.id.",
    steps: [
      "const user = {name: 'Omar', city: 'Cairo', age: 24} creates one object with three named properties.",
      "user.city uses dot notation when you know the property name. It reads the value attached to the key city.",
      "user['city'] uses bracket notation with a string key and returns the same value. Brackets are useful when the key is stored in a variable.",
      "Property names are case-sensitive, so user.City looks for a different key and returns undefined here.",
    ],
    mistakes: [
      { mistake: "Writing user.City because City looks like the label.", fix: "Match the exact key from the object: user.city." },
      { mistake: "Using an unquoted key inside brackets.", fix: "Bracket keys must be expressions, so user['city'] needs quotes while user[city] reads a variable named city." },
    ],
    android: "A component often receives a task object as a prop. Destructuring like function Row({task}) lets you read task.title safely instead of repeating the whole object.",
    recap: [
      "Objects store values under named keys.",
      "Dot notation is convenient for fixed names.",
      "Bracket notation handles dynamic keys and still uses exact case.",
    ],
  },
  5: {
    goal: "Transform every item with map and keep selected items with filter.",
    why: "React Native screens constantly turn arrays into rendered rows and filter tasks or search results without mutating the original list.",
    steps: [
      "nums.map(n => n * 2) calls the function once per number and collects the returned values into a new array: [2, 4, 6, 8].",
      "nums.filter(n => n > 2) calls the function as a test. Only items where the test is true are copied to the result: [3, 4].",
      "That difference matters: filter with n > 2 keeps the original numbers, while map with n > 2 gives booleans because every item is transformed.",
      "Both methods return new arrays, so the original nums stays unchanged and React can detect the update.",
    ],
    mistakes: [
      { mistake: "Using map when you want to remove items.", fix: "Use filter to keep matching items; map always returns one result per input item." },
      { mistake: "Forgetting that map's callback must return a value.", fix: "Write n => n * 2 rather than a block that mutates n and returns undefined." },
    ],
    android: "In a FlatList, map-like thinking explains how each task object becomes a row. For filtering, compute visibleTasks before rendering so the original tasks state stays intact.",
    recap: [
      "map transforms and keeps the same length.",
      "filter keeps only items whose test is true.",
      "Both return new arrays instead of editing the original.",
    ],
  },
  6: {
    goal: "Understand promises and pause an async function with await.",
    why: "Loading saved tasks, fetching weather and reading device storage all finish later, so React Native code has to handle waiting without freezing the screen.",
    steps: [
      "new Promise(resolve => ...) creates an object that will produce a value later. Here a timer calls resolve('Done') after 1200 milliseconds.",
      "Inside an async function, await waits for that promise. While load is paused, other work and the interface can continue running.",
      "When the timer resolves, the promise becomes fulfilled with 'Done', and result receives that string. The console then logs Done.",
      "If you remove await, result receives the Promise object itself, so logging result would not show the resolved string.",
    ],
    mistakes: [
      { mistake: "Forgetting await before an async call.", fix: "Await the promise when you need the resolved value; otherwise store the promise only if you plan to handle it later." },
      { mistake: "Assuming await blocks the whole app.", fix: "await pauses only the current async function. The rest of the app remains responsive." },
    ],
    android: "In an Expo app, reading AsyncStorage returns a promise. Always await it or attach .then, then update state after the value arrives so the phone does not show a frozen screen.",
    recap: [
      "A promise represents a future value.",
      "await pauses only the async function that uses it.",
      "Resolved values arrive when the asynchronous work finishes.",
    ],
  },
  7: {
    goal: "Annotate values with TypeScript types and understand that types do not convert values.",
    why: "Types catch mistakes such as passing text where a number is expected before the app reaches a phone.",
    steps: [
      "const age: number = 24 tells TypeScript that age must hold a number. Assigning 24 satisfies that contract.",
      "When the example switches to '24' (in quotes), TypeScript reports a type error because a string is not a number.",
      "The annotation does not transform '24' into 24. TypeScript types are erased before the code runs on the device.",
      "Use Number('24') or parseInt when you actually need to convert a string into a number.",
    ],
    mistakes: [
      { mistake: "Expecting '24' and 24 to behave the same.", fix: "They have different types and operations such as + can behave differently." },
      { mistake: "Believing a type annotation performs conversion.", fix: "Annotations only describe and check; convert with Number(), String() or parseInt explicitly." },
    ],
    android: "Props and API data are typed in a real Expo project. Running the TypeScript checker in your editor catches mismatches before you scan the QR code.",
    recap: [
      "A type describes which values are allowed.",
      "TypeScript reports errors during development.",
      "Types are removed at runtime and never convert values.",
    ],
  },
  8: {
    goal: "Define a component as a function that returns JSX and reuse it inside a parent.",
    why: "Every screen in React Native is built from components, and reusing a component keeps repeated UI consistent.",
    steps: [
      "function Greeting() { return <Text>Hello</Text>; } defines a component that returns one Text element.",
      "A JSX tag whose name starts with a capital letter, like <Greeting />, refers to our function. Lowercase tags such as <Text> are built-in host elements.",
      "Two <Greeting /> elements inside <View> call the function twice and place two Text nodes inside the parent.",
      "If you need four greetings, render four elements or generate them from an array. Each call creates its own element in the tree.",
    ],
    mistakes: [
      { mistake: "Writing <greeting /> with a lowercase g.", fix: "Capitalise custom component names so JSX does not treat them as built-in tags." },
      { mistake: "Returning two sibling elements without a parent.", fix: "Wrap siblings in a View or a Fragment so the component returns one valid root." },
    ],
    android: "In Expo Go, edit Greeting's text and save. Fast refresh re-renders the phone screen and shows the new component output immediately.",
    recap: [
      "A component is a function that returns JSX.",
      "Custom component names begin with a capital letter.",
      "Reusing a tag calls the component again at that spot.",
    ],
  },
  9: {
    goal: "Pass data from a parent component to a child using props.",
    why: "Props let one reusable card show a different task, movie or weather value without duplicating the component.",
    steps: [
      "function Hello({name}) declares that Hello expects a prop named name and destructures it from the props object.",
      "<Hello name='Omar' /> renders Hello and passes the string 'Omar' as the name prop to that instance.",
      "Inside Hello, braces around {name} insert the prop value into the Text output: Hello Omar.",
      "To greet Sara, the parent changes its own JSX to <Hello name='Sara' />. The child code does not change at all.",
    ],
    mistakes: [
      { mistake: "Typing props.name when props was already destructured as {name}.", fix: "Use {name} directly after destructuring, or keep props and read props.name." },
      { mistake: "Passing a number as a quoted string.", fix: "Use braces for non-string values, such as count={3}, so the child receives a number." },
    ],
    android: "A WeatherCard receiving city and temperature as props can be rendered for Cairo or Dubai. The phone preview updates whenever the parent passes new prop values.",
    recap: [
      "Props are read-only inputs supplied by the parent.",
      "The same component shows different data through different props.",
      "Use braces for JavaScript values in JSX attributes.",
    ],
  },
  10: {
    goal: "Remember changing values in a component with useState and update state from events.",
    why: "Counters, forms, toggles and lists all need state so the screen re-renders when the user interacts.",
    steps: [
      "const [count, setCount] = useState(0) creates a state slot with initial value 0. count is read during render and setCount requests an update.",
      "When the user presses Add, onPress calls setCount. With setCount(c => c + 1), React passes the latest count into c and stores the returned value.",
      "React schedules a new render. During that render, count is 1, so the Text shows 1 and the handler now sees 1 for the next press.",
      "Using the functional form c => c + 1 is safer when several updates happen before the next render, because each update builds on the previous value.",
    ],
    mistakes: [
      { mistake: "Writing count = count + 1 directly.", fix: "Call setCount(count + 1) or setCount(c => c + 1) so React knows to re-render." },
      { mistake: "Reading a stale count right after calling setCount.", fix: "The state variable updates on the next render; compute from the updater argument if you need the latest value." },
    ],
    android: "On a phone, press the Add button and watch the count change immediately. The same pattern powers form inputs and task lists in Expo.",
    recap: [
      "useState returns the current value and a setter function.",
      "Calling the setter requests another render.",
      "Functional updaters build on the latest queued state.",
    ],
  },
  11: {
    goal: "Synchronize a component with an external system using useEffect and clean up correctly.",
    why: "Timers, subscriptions, storage listeners and network requests must be started after render and stopped when their dependencies change or the screen unmounts.",
    steps: [
      "useEffect(() => {...}, [room]) schedules the effect after render and runs it again only when room changes.",
      "Inside the effect, connect(room) starts work for the current room, such as opening a connection or subscribing to updates.",
      "The returned function is cleanup. Before React runs the effect for the next room, or when the component unmounts, it calls disconnect for the old room first.",
      "On first render room is General, so connect(General) runs. Switching to Tech disconnects General before connecting Tech, leaving only one active room.",
    ],
    mistakes: [
      { mistake: "Forgetting the cleanup return function.", fix: "Return a function that stops timers, cancels requests or disconnects listeners." },
      { mistake: "Omitting the dependency array and starting work on every render.", fix: "List the values the effect uses, such as [room], so it reruns only when they change." },
    ],
    android: "In Expo, an effect that starts a location watch or a timer must clean up when the user leaves the screen; otherwise the phone keeps doing background work.",
    recap: [
      "Effects run after rendering to synchronize with outside systems.",
      "Dependencies decide when the effect runs again.",
      "Cleanup runs before the next effect and on unmount.",
    ],
  },
  12: {
    goal: "Compose screens with View containers and Text elements.",
    why: "React Native has no HTML div or span; View is the basic layout container and Text is the only component that renders readable strings.",
    steps: [
      "<View style={{padding: 16}}> creates a container that adds 16 logical pixels of space inside its edges.",
      "A Text child displays the string Hello world. Plain text placed directly inside View is not valid in React Native.",
      "Padding belongs to the outer View, so the text is pushed inward from all four sides while the container keeps its own size.",
      "For multiple lines, place several Text elements inside the same View or inside a Text parent for inline styling.",
    ],
    mistakes: [
      { mistake: "Putting a raw string directly inside a View.", fix: "Wrap any visible string in a Text component." },
      { mistake: "Using a div or span in React Native code.", fix: "Use View for layout containers and Text for readable content." },
    ],
    android: "Run the example in Expo Go and change padding to 32. The phone shows the extra space around the text, confirming that style values are logical density-independent units.",
    recap: [
      "View groups and lays out other elements.",
      "Text renders strings and numbers.",
      "Plain strings must be wrapped in Text.",
    ],
  },
  13: {
    goal: "Connect a TextInput to state so typed text stays in sync with the UI.",
    why: "Search boxes, login forms and note editors all need controlled inputs so validation and buttons react to each keystroke.",
    steps: [
      "const [value, setValue] = useState('') creates state for the current input text, starting empty.",
      "value={value} makes the TextInput display what state holds. The input is now controlled by React.",
      "onChangeText={setValue} receives the new string whenever the user types and requests a state update.",
      "On each keystroke, state changes, the component re-renders and value flows back into TextInput. maxLength={20} stops text from growing beyond 20 characters.",
    ],
    mistakes: [
      { mistake: "Setting value without onChangeText.", fix: "If the input is controlled, always update its value in onChangeText or it will appear frozen." },
      { mistake: "Writing onChange={e => ...} like on the web.", fix: "In React Native TextInput, onChangeText passes the new string directly." },
    ],
    android: "With the keyboard open in Expo Go, type several characters and check the counter below the field. The phone's keyboard stays synchronized with the state value.",
    recap: [
      "value turns a TextInput into a controlled field.",
      "onChangeText receives the latest text string.",
      "maxLength limits how much text the field accepts.",
    ],
  },
  14: {
    goal: "Handle presses with Pressable and update UI based on a boolean state.",
    why: "Buttons, toggles and list rows use press events to change state, and Pressable gives custom touch feedback.",
    steps: [
      "useState(false) stores whether the control is on or off.",
      "A Pressable wraps its content and fires onPress when the user taps it. Here onPress calls setOn(!on).",
      "setOn(!on) inverts the boolean. The next render reads the new on value and chooses the text On or Off.",
      "Because the label is derived from state, the screen updates automatically after the press instead of editing the Text manually.",
    ],
    mistakes: [
      { mistake: "Mutating state directly with on = !on.", fix: "Call the setter setOn(!on) so React schedules a re-render." },
      { mistake: "Putting Text outside Pressable when it should be tappable.", fix: "Place the label inside Pressable so the content responds to the press." },
    ],
    android: "Press the control on your phone and notice the label change. Pressable responds to Android touch events and can show pressed feedback.",
    recap: [
      "Pressable makes content tappable with onPress.",
      "Boolean state can drive toggles.",
      "State updates trigger a fresh render with new labels.",
    ],
  },
  15: {
    goal: "Render a dynamic list with FlatList using stable keys.",
    why: "FlatList efficiently renders long or changing lists of tasks, movies and messages on mobile screens.",
    steps: [
      "data={data} supplies the array of items to display. Here the items are strings like Read, Practice and Build.",
      "renderItem receives {item} for each entry and returns a component, here a Text showing that item.",
      "keyExtractor tells React Native how to give each row a stable identity. Using the item string works because these values are unique, though real records usually use id.",
      "When the data array changes, FlatList compares keys and updates only the rows that changed instead of rebuilding every row.",
    ],
    mistakes: [
      { mistake: "Using the array index as a key when rows can reorder.", fix: "Use a stable unique ID from the item so React can track rows after edits." },
      { mistake: "Rendering a big list with map inside ScrollView.", fix: "Use FlatList so off-screen rows can be virtualized." },
    ],
    android: "On the phone, FlatList can scroll smoothly through many tasks. The keys you provide prevent row state from jumping to the wrong task after deletions.",
    recap: [
      "FlatList takes data, renderItem and keyExtractor.",
      "Keys should be stable and unique among siblings.",
      "Virtualization keeps long lists fast on phones.",
    ],
  },
  16: {
    goal: "Control the position of children with flexDirection, justifyContent and alignItems.",
    why: "Layout in React Native uses Flexbox by default, so understanding main and cross axes is required to center or distribute content on every screen size.",
    steps: [
      "flexDirection chooses the main axis. With row, children line up horizontally; with column, they stack vertically.",
      "justifyContent distributes space along that main axis. center puts the group in the middle, while space-between spreads children apart.",
      "alignItems positions children on the cross axis, perpendicular to the main axis. With a row, alignItems: 'center' aligns items vertically.",
      "The height: 180 container gives the items room to move. Changing one property at a time shows how the axes affect the final layout.",
    ],
    mistakes: [
      { mistake: "Expecting justifyContent to center vertically inside a row.", fix: "In a row, justifyContent controls horizontal distribution; alignItems controls vertical alignment." },
      { mistake: "Forgetting React Native defaults to column.", fix: "Set flexDirection: 'row' explicitly when children should sit side by side." },
    ],
    android: "Inspect layout on a phone with different screen widths. Flexbox adapts the same style rules to Android devices, and previewing in Expo Go confirms the real result.",
    recap: [
      "flexDirection sets the main axis.",
      "justifyContent aligns along the main axis.",
      "alignItems aligns along the cross axis.",
    ],
  },
  17: {
    goal: "Distinguish margin from padding and use both to control spacing.",
    why: "Spacing makes interfaces readable and touch-friendly; choosing margin versus padding determines whether the background grows or the surrounding gap grows.",
    steps: [
      "padding: 16 reserves space inside the element between its border and its children, so the colored background becomes larger.",
      "margin: 12 reserves space outside the element, pushing neighboring elements away without changing the element's own colored area.",
      "The dashed outline marks the container. Increasing padding moves the label further from the outline inside; increasing margin moves the whole box away from its neighbors.",
      "For a button with a bigger tappable background around its label, add padding. To separate two buttons, add margin or gap.",
    ],
    mistakes: [
      { mistake: "Using margin to enlarge a button's colored background.", fix: "Use padding so the space is inside the button and the touch area grows." },
      { mistake: "Adding margin and padding everywhere without a spacing plan.", fix: "Choose a small scale such as 4, 8, 12, 16 and reuse it consistently." },
    ],
    android: "On Android, padding directly increases the touch target around a label, which helps users tap accurately with a thumb.",
    recap: [
      "Padding is space inside the border around content.",
      "Margin is space outside the element.",
      "Use padding to enlarge a tappable background and margin for separation.",
    ],
  },
  18: {
    goal: "Round corners with borderRadius and know when a square becomes a circle.",
    why: "Cards, avatars and buttons use rounded corners for visual hierarchy and pill shapes, and the radius value must stay proportional to size.",
    steps: [
      "borderRadius: 24 rounds all four corners of the View. The corners become quarter circles with radius 24.",
      "The square is 128 by 128. When borderRadius reaches half the side length, 64, each corner reaches the center and the square becomes a circle.",
      "An 80 by 80 square therefore needs borderRadius: 40 to become a circle. A smaller radius gives rounded corners, not a full circle.",
      "For a pill-shaped button, set the radius to half the button height so both ends are fully rounded.",
    ],
    mistakes: [
      { mistake: "Using a huge fixed radius on rectangles and expecting a circle.", fix: "A rectangle becomes a pill or rounded rectangle; only equal width and height produce a circle." },
      { mistake: "Confusing borderRadius with borderWidth.", fix: "borderRadius rounds corners; borderWidth adds an outline around the element." },
    ],
    android: "Avatars on Android are often View with equal width and height plus a radius of half the size. Check the shape on the phone, because clipped children follow the rounded corners.",
    recap: [
      "borderRadius rounds all corners by the given radius.",
      "A square becomes a circle at half its side length.",
      "A pill uses half of its height as the radius.",
    ],
  },
  19: {
    goal: "Use fetch, check response.ok and parse JSON from an API response.",
    why: "Mobile apps load remote data, and handling HTTP errors before calling response.json prevents crashes when a server returns 404 or 500.",
    steps: [
      "fetch(url) starts a request and returns a Promise for a Response object. await waits for the headers and status to arrive.",
      "A 404 response still resolves the Promise. fetch only rejects by itself for network failures such as no connection, so you must check response.ok.",
      "When response.ok is false, throw new Error(...) so the surrounding catch block handles the error in one place.",
      "If the response is okay, await response.json() reads and parses the body. The parsed value can then be stored in state and rendered.",
    ],
    mistakes: [
      { mistake: "Calling response.json() before checking response.ok.", fix: "Check response.ok first, because an error page may not contain the JSON shape you expect." },
      { mistake: "Forgetting await on response.json().", fix: "response.json() returns a Promise, so await it to get the actual data." },
    ],
    android: "Real Expo apps need a network connection and permissions for remote APIs. In this offline lab, fetch is simulated so you can practise status and error handling on the phone.",
    recap: [
      "fetch returns a promise for a response.",
      "Check response.ok before reading the body.",
      "response.json() is asynchronous and must be awaited.",
    ],
  },
  20: {
    goal: "Design a screen for loading, success, empty and error states.",
    why: "Beginners often render only success; a professional app tells the user what is happening while data loads and what to do when something fails.",
    steps: [
      "Loading is shown while the request is in progress, usually with a spinner or message and disabled controls so requests do not overlap.",
      "Error is shown when the request fails. Offer a retry action and keep the previous content if useful.",
      "Success with data shows the normal list or card. Success with an empty list is an empty state, not an error: tell the user nothing matched and suggest a change.",
      "In the simulation, switch between the four states and notice which feedback each one shows.",
    ],
    mistakes: [
      { mistake: "Showing an error message when the request succeeds with zero results.", fix: "Treat an empty result as an empty state with a helpful message." },
      { mistake: "Leaving the spinner on forever after an error.", fix: "Clear the loading flag in finally or a dedicated state transition." },
    ],
    android: "On a real phone, loading states appear during slow mobile networks. Make sure buttons are disabled while busy and error messages remain readable when the screen is small.",
    recap: [
      "Plan loading, success, empty and error states up front.",
      "Empty is a successful response with no matches.",
      "Retry actions should clear the error and show progress again.",
    ],
  },
  21: {
    goal: "Use a for loop to repeat work and accumulate a result with a counter.",
    why: "Loops explain how repeated tasks work and help you understand arrays, totals and animations that advance step by step.",
    steps: [
      "let sum = 0 starts an accumulator before the loop. It will hold the running total.",
      "for (let i = 1; i <= 3; i++) runs the body for i equal to 1, 2 and 3, then stops when i becomes 4.",
      "sum += i adds the current i to the total on each pass: 1, then 1 + 2 = 3, then 3 + 3 = 6.",
      "After the loop, sum is 6 and i is 4. The condition is checked before each pass, which is why the body never runs with i = 4.",
    ],
    mistakes: [
      { mistake: "Using i < 3 when you need to include 3.", fix: "Use i <= 3 for an inclusive final value, or start the index at 0 intentionally." },
      { mistake: "Forgetting to update the counter.", fix: "Include i++ (or another update) in the for header so the loop can finish." },
    ],
    android: "Loops run on the phone's JavaScript engine. Keep heavy loops small because they block rendering while they run; for long work, split it or use async chunks.",
    recap: [
      "A for loop has initialization, condition and update parts.",
      "The condition is checked before each iteration.",
      "Accumulators start with a known value and update on each pass.",
    ],
  },
  22: {
    goal: "Model screen history as a stack with push and pop behaviour.",
    why: "Mobile navigation keeps a stack of screens so the Android back action can return to the previous screen without losing the root.",
    steps: [
      "The stack starts as [Home], with Home at the bottom and also the visible top.",
      "Push adds a screen to the end: [Home, Details]. The last element is the currently visible screen.",
      "Back removes the top screen with slice(0, -1), leaving [Home]. The user returns to Home because it remained in the stack.",
      "If the stack only has the root, disable back or keep the root in place so the user cannot pop past the first screen.",
    ],
    mistakes: [
      { mistake: "Replacing the whole stack when navigating to a detail screen.", fix: "Push the new screen so the previous one remains available for Back." },
      { mistake: "Popping the root screen and leaving an empty stack.", fix: "Guard the back action when the stack has one item." },
    ],
    android: "Expo Router and React Navigation both use a stack-like navigator. On Android, the hardware or gesture back pops the top route; handle it so unsaved form data is not lost unexpectedly.",
    recap: [
      "A navigation stack stores the route history.",
      "Push adds a screen; pop removes the top screen.",
      "Keep the root route at the bottom of the stack.",
    ],
  },
  23: {
    goal: "Persist data by serializing it to JSON and restoring it later.",
    why: "AsyncStorage stores strings on the device, so lists and objects must be serialized before saving and parsed after reading.",
    steps: [
      "JSON.stringify(['Read']) converts the array into the string '[\"Read\"]', which storage can keep.",
      "await Storage.setItem('tasks', ...) writes that string. Waiting ensures the write has completed before a read tries to use it.",
      "const raw = await Storage.getItem('tasks') returns the stored string, or null if nothing was saved for that key.",
      "JSON.parse(raw || '[]') turns the string back into an array. The fallback [] handles the first launch when no value exists.",
    ],
    mistakes: [
      { mistake: "Saving an array directly with setItem.", fix: "Call JSON.stringify on the array and JSON.parse when reading it back." },
      { mistake: "Parsing before checking for null.", fix: "Use a fallback such as raw ?? '[]', or return early when raw is null." },
    ],
    android: "Install @react-native-async-storage/async-storage in your Expo project to use real on-device storage. The browser preview uses temporary memory that resets on each Run.",
    recap: [
      "Storage keeps strings, not arrays or objects.",
      "JSON.stringify serializes and JSON.parse restores.",
      "Async storage calls return promises and must be awaited.",
    ],
  },
  24: {
    goal: "Separate loading, formatting and presentation into clear responsibilities.",
    why: "Small focused modules are easier to test and change than one large component, especially when currency, API shape or screen layout changes.",
    steps: [
      "The service function returns data: { amount: 25 }. It knows where the number comes from and nothing about how it will look.",
      "const format = n => n + ' EGP' is the formatter. It receives a number and returns the display string 25 EGP.",
      "App calls the service, passes invoice.amount to format and renders the returned string in Text.",
      "Changing the currency label only requires editing format. Changing the data source only requires editing the service. The component stays stable.",
    ],
    mistakes: [
      { mistake: "Putting API URLs, formatting and layout in one component.", fix: "Split pure helpers and service calls into modules and keep the component responsible for rendering." },
      { mistake: "Changing the service output shape without updating callers.", fix: "Agree on a small data contract or use TypeScript types between the modules." },
    ],
    android: "In an Expo project, put helpers in a utils folder and services in a services folder. The phone screen imports them, while tests can check each module without rendering UI.",
    recap: [
      "Services load or produce data.",
      "Formatters turn data into display text.",
      "Components render data and respond to events.",
    ],
  },
  25: {
    goal: "Use the remainder operator to check even and odd numbers.",
    why: "Parity checks appear in alternating row colours, pairing items and simple validation in React Native lists.",
    steps: [
      "x => x % 2 returns the remainder after dividing x by 2. For x = 3, 3 divided by 2 is 1 with remainder 1.",
      "For any even number such as 0, 2 or 4, the remainder is 0. For odd numbers such as 1, 3, 7, it is 1.",
      "The expression returns a number, not a boolean. If you need true or false, compare with x % 2 === 0 or x % 2 === 1.",
      "Negative numbers keep the sign of the dividend, so -3 % 2 is -1. Avoid comparing directly to 1 for values that might be negative.",
    ],
    mistakes: [
      { mistake: "Expecting x % 2 to return true or false.", fix: "The result is 0 or 1; compare it explicitly when you need a boolean." },
      { mistake: "Checking negative odd numbers with x % 2 === 1.", fix: "Use Math.abs(x) % 2 === 1 or x % 2 !== 0." },
    ],
    android: "Use parity to zebra-stripe rows in a FlatList with index % 2 === 0, or to alternate button styles on a phone screen.",
    recap: [
      "x % 2 returns 0 for even numbers and 1 for positive odd numbers.",
      "The remainder is a number, not a boolean.",
      "Compare explicitly when you need a true or false result.",
    ],
  },
};

export default details;
