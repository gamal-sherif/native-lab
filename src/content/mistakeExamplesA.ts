import type { MistakeExample } from "./lessonTypes";

export const mistakesA: Record<number, MistakeExample[]> = {
  1: [
    {
      bad: `const quantity = 2;\nquantity = 3; // TypeError: assignment to constant`,
      good: `let quantity = 2;\nquantity = 3; // allowed: quantity can change`,
    },
    {
      bad: `const user = { name: "Omar" };\nuser.name = "Sara"; // this actually works, const is not deep readonly`,
      good: `const user = { name: "Omar" };\nconst updated = { ...user, name: "Sara" }; // explicit new object`,
    },
  ],
  2: [
    {
      bad: `function double(n) {\n  console.log(n * 2); // prints, returns undefined\n}`,
      good: `function double(n) {\n  return n * 2; // sends the value back\n}`,
    },
    {
      bad: `function triple(n) {\n  return n + 3; // adds 3, does not triple\n}`,
      good: `function triple(n) {\n  return n * 3; // triples the input\n}`,
    },
  ],
  3: [
    {
      bad: `const cities = ["Cairo", "Riyadh", "Dubai"];\nconst last = cities[3]; // undefined`,
      good: `const cities = ["Cairo", "Riyadh", "Dubai"];\nconst last = cities[cities.length - 1]; // "Dubai"`,
    },
    {
      bad: `const cities = ["Cairo", "Riyadh", "Dubai"];\nconst first = cities[0]; // "Cairo" (the value)\nconst wrong = cities["Cairo"]; // undefined (value is not an index)`,
      good: `const cities = ["Cairo", "Riyadh", "Dubai"];\nconst index = cities.indexOf("Cairo"); // 0\nconst value = cities[index]; // "Cairo"`,
    },
  ],
  4: [
    {
      bad: `const user = { name: "Omar", city: "Cairo" };\nconst city = user.City; // undefined: keys are case-sensitive`,
      good: `const user = { name: "Omar", city: "Cairo" };\nconst city = user.city; // "Cairo"`,
    },
    {
      bad: `const city = "Cairo";\nconst user = { Cairo: "Egypt" };\nconst value = user[city]; // undefined: looks for key "Cairo" in user`,
      good: `const key = "city";\nconst user = { city: "Cairo" };\nconst value = user[key]; // "Cairo"\nconst literal = user["city"]; // also "Cairo"`,
    },
  ],
  21: [
    {
      bad: `let sum = 0;\nfor (let i = 1; i < 3; i++) sum += i;\n// sum = 3: 3 was excluded`,
      good: `let sum = 0;\nfor (let i = 1; i <= 3; i++) sum += i;\n// sum = 6: 3 is included`,
    },
    {
      bad: `let sum = 0;\nfor (let i = 1; i <= 3; ) {\n  sum += i; // i never changes: infinite loop\n}`,
      good: `let sum = 0;\nfor (let i = 1; i <= 3; i++) {\n  sum += i;\n}`,
    },
  ],
  5: [
    {
      bad: `const greater = [1, 2, 3].map(n => n > 2);\n// [false, false, true] - still three items`,
      good: `const greater = [1, 2, 3].filter(n => n > 2);\n// [3] - only matching items remain`,
    },
    {
      bad: `const doubled = [1, 2].map(n => {\n  n * 2; // no return\n}); // [undefined, undefined]`,
      good: `const doubled = [1, 2].map(n => {\n  return n * 2;\n}); // [2, 4]`,
    },
  ],
  6: [
    {
      bad: `async function load() {\n  const data = getData(); // a Promise, not the value\n  return data.title; // undefined\n}`,
      good: `async function load() {\n  const data = await getData(); // resolved value\n  return data.title;\n}`,
    },
    {
      bad: `// await only pauses load(), not the whole app\nfunction onPress() {\n  load(); // starts in background\n  setStatus("loading");\n}`,
      good: `async function onPress() {\n  setStatus("loading");\n  const data = await load();\n  setStatus("ready: " + data.title);\n}`,
    },
  ],
  7: [
    {
      bad: `const value = "24";\nconst total = value + 1; // "241" (string concatenation)`,
      good: `const value = "24";\nconst total = Number(value) + 1; // 25 (number addition)`,
    },
    {
      bad: `let age: number = "24" as any;\nconsole.log(typeof age); // "string" at runtime`,
      good: `let age: number = Number("24");\nconsole.log(typeof age); // "number"`,
    },
  ],
  8: [
    {
      bad: `function greeting() {\n  return <Text>Hello</Text>;\n}\n// <greeting /> is treated as a lowercase host tag`,
      good: `function Greeting() {\n  return <Text>Hello</Text>;\n}\n// <Greeting /> renders the custom component`,
    },
    {
      bad: `return (\n  <Text>Hello</Text>\n  <Text>World</Text>\n); // two sibling roots`,
      good: `return (\n  <View>\n    <Text>Hello</Text>\n    <Text>World</Text>\n  </View>\n);`,
    },
  ],
  9: [
    {
      bad: `function Hello({ name }) {\n  return <Text>Hello {props.name}</Text>;\n}`,
      good: `function Hello({ name }) {\n  return <Text>Hello {name}</Text>;\n}`,
    },
    {
      bad: `<Counter count="3" />\n// count is the string "3"`,
      good: `<Counter count={3} />\n// count is the number 3`,
    },
  ],
  10: [
    {
      bad: `count = count + 1;\n// React does not know state changed, so no re-render`,
      good: `setCount(count + 1);\n// or setCount(c => c + 1)`,
    },
    {
      bad: `setCount(count + 1);\nconsole.log(count); // still the old value from this render`,
      good: `setCount(prev => prev + 1);\n// read count on the next render`,
    },
  ],
  11: [
    {
      bad: `useEffect(() => {\n  const id = setInterval(tick, 1000);\n}, []); // never cleared`,
      good: `useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);`,
    },
    {
      bad: `useEffect(() => {\n  connect(room);\n}); // runs after every render`,
      good: `useEffect(() => {\n  connect(room);\n}, [room]); // reruns only when room changes`,
    },
  ],
  12: [
    {
      bad: `<View>Hello</View>`,
      good: `<View><Text>Hello</Text></View>`,
    },
    {
      bad: `<div><span>Hello</span></div>`,
      good: `<View><Text>Hello</Text></View>`,
    },
  ],
  13: [
    {
      bad: `<TextInput value={text} />\n// text never changes when the user types`,
      good: `<TextInput value={text} onChangeText={setText} />`,
    },
    {
      bad: `<TextInput onChange={e => setText(e.target.value)} />`,
      good: `<TextInput onChangeText={next => setText(next)} />`,
    },
  ],
  14: [
    {
      bad: `on = !on;\n// React does not know state changed`,
      good: `setOn(!on);\n// or setOn(prev => !prev)`,
    },
    {
      bad: `<Pressable onPress={toggle} />\n<Text>Toggle</Text> // text is outside the touch target`,
      good: `<Pressable onPress={toggle}>\n  <Text>Toggle</Text>\n</Pressable>`,
    },
  ],
  15: [
    {
      bad: `keyExtractor={(_, index) => String(index)}`,
      good: `keyExtractor={item => String(item.id)}`,
    },
    {
      bad: `<ScrollView>\n  {items.map(item => <Row key={item.id} item={item} />)}\n</ScrollView>`,
      good: `<FlatList\n  data={items}\n  keyExtractor={item => String(item.id)}\n  renderItem={({ item }) => <Row item={item} />}\n/>`,
    },
  ],
  16: [
    {
      bad: `<View style={{ flexDirection: "row", justifyContent: "center" }}>\n  <Text>Moves horizontally only</Text>\n</View>`,
      good: `<View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>\n  <Text>Centered on both axes</Text>\n</View>`,
    },
    {
      bad: `<View>\n  <Tile />\n  <Tile />\n</View> // React Native defaults to column`,
      good: `<View style={{ flexDirection: "row" }}>\n  <Tile />\n  <Tile />\n</View>`,
    },
  ],
  17: [
    {
      bad: `<Pressable style={{ margin: 16, backgroundColor: "#7756ef" }}>\n  <Text>Save</Text>\n</Pressable> // small colored area`,
      good: `<Pressable style={{ padding: 16, backgroundColor: "#7756ef" }}>\n  <Text>Save</Text>\n</Pressable>`,
    },
    {
      bad: `const style = { marginTop: 13, marginBottom: 19, padding: 7 };`,
      good: `const space = { xs: 4, sm: 8, md: 12, lg: 16 };\nconst style = { marginTop: space.md, marginBottom: space.lg, padding: space.sm };`,
    },
  ],
  18: [
    {
      bad: `<View style={{ width: 160, height: 80, borderRadius: 80 }} /> // pill, not a circle`,
      good: `<View style={{ width: 80, height: 80, borderRadius: 40 }} /> // circle`,
    },
    {
      bad: `<View style={{ width: 120, height: 60, borderWidth: 24 }} /> // thick outline, sharp corners`,
      good: `<View style={{ width: 120, height: 60, borderRadius: 24, borderWidth: 2 }} />`,
    },
  ],
  19: [
    {
      bad: `const res = await fetch(url);\nconst data = await res.json(); // 404 HTML can fail JSON parsing`,
      good: `const res = await fetch(url);\nif (!res.ok) throw new Error("HTTP " + res.status);\nconst data = await res.json();`,
    },
    {
      bad: `const res = await fetch(url);\nconst data = res.json(); // Promise, not data\nconsole.log(data.title); // undefined`,
      good: `const res = await fetch(url);\nconst data = await res.json();\nconsole.log(data.title);`,
    },
  ],
  20: [
    {
      bad: `if (items.length === 0) setError("Could not load"); // empty is not an error`,
      good: `if (items.length === 0) setStatus("empty");\nelse setStatus("ready");`,
    },
    {
      bad: `try {\n  setLoading(true);\n  await load();\n} catch {\n  setError("Failed"); // spinner stays on\n}`,
      good: `try {\n  setLoading(true);\n  await load();\n} catch {\n  setError("Failed");\n} finally {\n  setLoading(false);\n}`,
    },
  ],
  22: [
    {
      bad: `navigation.reset({ routes: [{ name: "Details" }] }); // Home is gone`,
      good: `navigation.push("Details"); // keeps Home below Details`,
    },
    {
      bad: `setStack(stack.slice(0, -1)); // [] when the stack is ["Home"]`,
      good: `setStack(stack.length > 1 ? stack.slice(0, -1) : stack);`,
    },
  ],
  23: [
    {
      bad: `await AsyncStorage.setItem("tasks", tasks as any); // "[object Object]"`,
      good: `await AsyncStorage.setItem("tasks", JSON.stringify(tasks));`,
    },
    {
      bad: `const raw = await AsyncStorage.getItem("tasks");\nconst tasks = JSON.parse(raw); // crashes when raw is null`,
      good: `const raw = await AsyncStorage.getItem("tasks");\nconst tasks = raw ? JSON.parse(raw) : [];`,
    },
  ],
  24: [
    {
      bad: `function Screen() {\n  const data = fetch("https://api.example.com/tasks");\n  return <Text>{format(data)}</Text>; // does everything in one place\n}`,
      good: `// tasksService.ts\nexport const loadTasks = () => fetch("/tasks");\n// format.ts\nexport const formatCount = (n: number) => n + " tasks";\n// Screen.tsx imports and renders the helpers`,
    },
    {
      bad: `// service now returns { items: [] }\nconst count = response.length; // undefined: shape changed`,
      good: `type TaskResponse = { items: { id: number }[] };\nconst count = (response as TaskResponse).items.length;`,
    },
  ],
  25: [
    {
      bad: `if (x % 2) {\n  // number is used like a boolean\n}`,
      good: `const isOdd = x % 2 !== 0;`,
    },
    {
      bad: `const isOdd = (x: number) => x % 2 === 1;\nisOdd(-3); // false: -3 % 2 is -1`,
      good: `const isOdd = (x: number) => x % 2 !== 0;\nisOdd(-3); // true`,
    },
  ],
  26: [
    {
      bad: `"3" == 3; // true: types are coerced`,
      good: `"3" === 3; // false: different types are not equal`,
    },
    {
      bad: `const value = "3"; // TextInput gives a string\nif (value === 3) setOk(true); // never matches`,
      good: `const value = "3";\nif (Number(value) === 3) setOk(true);`,
    },
  ],
  27: [
    {
      bad: `const inRange = (x: number) => x > 2 && x < 7;\ninRange(2); // false: 2 is excluded`,
      good: `const inRange = (x: number) => x >= 2 && x < 7;\ninRange(2); // true`,
    },
    {
      bad: `const inRange = (x: number) => 2 <= x <= 7;\ninRange(9); // true: JS reads (2 <= x) <= 7`,
      good: `const inRange = (x: number) => x >= 2 && x <= 7;\ninRange(9); // false`,
    },
  ],
  28: [
    {
      bad: `const label = n === 0 ? "Empty" : n === 1 ? "One" : undefined;`,
      good: `const label = n === 0 ? "Empty" : n === 1 ? "One" : "Many";`,
    },
    {
      bad: `const label = n === 0 ? "Empty" : n === 1 ? "One" : n === 2 ? "Two" : n === 3 ? "Three" : "Many";`,
      good: `const labels = ["Empty", "One", "Two", "Three"];\nconst label = labels[n] ?? "Many";`,
    },
  ],
  29: [
    {
      bad: `const shown = count || "Unknown";\n// count = 0 displays "Unknown"`,
      good: `const shown = count ?? "Unknown";\n// count = 0 displays 0`,
    },
    {
      bad: `const value = "" ?? "Guest"; // "" is not null or undefined`,
      good: `const value = "";\nconst shown = value.trim() === "" ? "Guest" : value;`,
    },
  ],
  30: [
    {
      bad: `const length = x?.name.length; // crashes when x exists but name is undefined`,
      good: `const length = x.name?.length; // stops before .length when name is missing`,
    },
    {
      bad: `const length = x.name?.length;\nconst total = length + 1; // NaN when length is undefined`,
      good: `const length = x.name?.length ?? 0;\nconst total = length + 1;`,
    },
  ],
  31: [
    {
      bad: `const match = input.trim() === query.trim();\n// "TEA" does not match "tea"`,
      good: `const match = input.trim().toLowerCase() === query.trim().toLowerCase();`,
    },
    {
      bad: `const valid = input.length > 0; // "   " passes`,
      good: `const valid = input.trim().length > 0; // "   " fails`,
    },
  ],
  32: [
    {
      bad: `const match = query.trim().toLowerCase() === title.trim(); // stored text still uppercase`,
      good: `const match = query.trim().toLowerCase() === title.trim().toLowerCase();`,
    },
    {
      bad: `const same = a.toUpperCase() === b.toLowerCase();`,
      good: `const same = a.toLowerCase() === b.toLowerCase();`,
    },
  ],
  33: [
    {
      bad: `const preview = text.slice(1, 3); // 2 characters starting at index 1`,
      good: `const preview = text.slice(0, 3); // first 3 characters`,
    },
    {
      bad: `const preview = "  Native".slice(0, 3); // "  N"`,
      good: `const preview = "  Native".trim().slice(0, 3); // "Nat"`,
    },
  ],
  34: [
    {
      bad: `const words = text.split(" "); // "a  b" gives ["a", "", "b"]`,
      good: `const words = text.trim().split(/ +/); // ["a", "b"]`,
    },
    {
      bad: `const words = text.split(" ");\nconst count = words; // array, not a number`,
      good: `const words = text.split(" ");\nconst count = words.length;`,
    },
  ],
  35: [
    {
      bad: `const names = users.join(", "); // "[object Object], [object Object]"`,
      good: `const names = users.map(user => user.name).join(", ");`,
    },
    {
      bad: `const line = ["UI", "Mobile"].map(s => " " + s + " ").join(",");`,
      good: `const line = ["UI", "Mobile"].join(" / ");`,
    },
  ],
  36: [
    {
      bad: `const last = items[items.length]; // undefined: last index is length - 1`,
      good: `const last = items[items.length - 1];`,
    },
    {
      bad: `const last = items[items.length - 1];\nconsole.log(last.toUpperCase()); // crashes when items is []`,
      good: `const last = items.at(-1);\nconsole.log(last ? last.toUpperCase() : "Empty");`,
    },
  ],
  37: [
    {
      bad: `items.push(newItem);\nsetItems(items); // same array reference`,
      good: `setItems([...items, newItem]); // new array`,
    },
    {
      bad: `const copy = [...tasks];\ncopy[0].done = true; // nested object is still shared`,
      good: `const copy = tasks.map(task =>\n  task.id === targetId ? { ...task, done: !task.done } : task,\n);`,
    },
  ],
  38: [
    {
      bad: `const position = ids.indexOf(4);\nif (position) showFound(); // -1 is truthy!`,
      good: `if (ids.includes(4)) showFound(); // true or false`,
    },
    {
      bad: `const found = users.includes(3); // false: compares objects, not ids`,
      good: `const found = users.some(user => user.id === 3);`,
    },
  ],
  39: [
    {
      bad: `const matches = [1, 4, 6].find(n => n > 3);\nmatches.map(x => x * 2); // crash: find returned one number`,
      good: `const matches = [1, 4, 6].filter(n => n > 3);\nmatches.map(x => x * 2); // [8, 12]`,
    },
    {
      bad: `const task = tasks.find(task => task.id === "3"); // id is a number, result undefined`,
      good: `const task = tasks.find(item => item.id === 3);\nconst title = task?.title ?? "Not found";`,
    },
  ],
  40: [
    {
      bad: `const index = items.findIndex(x => x === 9);\nconst found = items[index]; // items[-1] is undefined`,
      good: `const index = items.findIndex(x => x === 9);\nconst found = index >= 0 ? items[index] : null;`,
    },
    {
      bad: `const index = users.findIndex(user => user === 3); // always -1`,
      good: `const index = users.findIndex(user => user.id === 3);`,
    },
  ],
  41: [
    {
      bad: `const count = items.some(n => n > 2); // true, not a count`,
      good: `const count = items.filter(n => n > 2).length;`,
    },
    {
      bad: `items.some(n => {\n  console.log(n); // stops after first true\n  return n > 2;\n});`,
      good: `items.forEach(n => console.log(n)); // visits every item`,
    },
  ],
  42: [
    {
      bad: `const allValid = [].every(n => n > 2); // true: empty arrays pass`,
      good: `const allValid = list.length > 0 && list.every(n => n > 2);`,
    },
    {
      bad: `const valid = [2, 3].every(n => n > 2); // false: excludes 2`,
      good: `const valid = [2, 3].every(n => n >= 2); // true`,
    },
  ],
  43: [
    {
      bad: `const total = [2, 4].reduce((sum, n) => sum + n);\n// [] throws: no initial value`,
      good: `const total = [2, 4].reduce((sum, n) => sum + n, 0);\n// [] gives 0`,
    },
    {
      bad: `const total = [2, 4].reduce((sum, n) => {\n  sum + n; // no return\n}, 0); // NaN`,
      good: `const total = [2, 4].reduce((sum, n) => {\n  return sum + n;\n}, 0);`,
    },
  ],
  44: [
    {
      bad: `nums.sort((a, b) => a - b);\nsetNums(nums); // mutates state in place, same reference`,
      good: `setNums([...nums].sort((a, b) => a - b));`,
    },
    {
      bad: `[10, 2, 1].sort(); // [1, 10, 2]: sorted as text`,
      good: `[10, 2, 1].sort((a, b) => a - b); // [1, 2, 10]`,
    },
  ],
  45: [
    {
      bad: `const unique = [...new Set(users)];\n// objects with the same id are different references`,
      good: `const unique = [...new Map(users.map(u => [u.id, u])).values()];`,
    },
    {
      bad: `const seen = new Set([1, 2, 2]);\nseen.map(n => n * 2); // TypeError: Set has no map`,
      good: `const seen = [...new Set([1, 2, 2])];\nconst doubled = seen.map(n => n * 2);`,
    },
  ],
  46: [
    {
      bad: `props.active = true; // mutates props directly`,
      good: `const next = { ...card, active: true };\nsetCard(next);`,
    },
    {
      bad: `const copy = { ...user };\ncopy.address.city = "Cairo"; // changes original address too`,
      good: `const copy = {\n  ...user,\n  address: { ...user.address, city: "Cairo" },\n};`,
    },
  ],
  47: [
    {
      bad: `Object.keys({ name: "Omar", city: null, age: undefined }).length; // 3 keys`,
      good: `Object.values({ name: "Omar", city: null, age: undefined })\n  .filter(value => value != null).length; // 1`,
    },
    {
      bad: `Object.keys({ 2: "b", 1: "a", name: "Omar" });\n// ["1", "2", "name"]: numeric-like keys come first`,
      good: `Object.keys(obj).sort(); // sort explicitly when display order matters`,
    },
  ],
  48: [
    {
      bad: `function makeReader() {\n  let count = 0;\n  const read = () => count;\n  count = 10;\n  return read; // returns 10, not 0\n}`,
      good: `function makeCounter() {\n  let count = 0;\n  return { read: () => count, increment: () => count++ };\n}`,
    },
    {
      bad: `const fns = [];\nfor (var i = 0; i < 3; i++) fns.push(() => i);\n// [3, 3, 3]: var is shared`,
      good: `const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\n// [0, 1, 2]`,
    },
  ],
  49: [
    {
      bad: `function size(x: string | number) {\n  return x.length; // number has no length\n}`,
      good: `function size(x: string | number) {\n  return typeof x === "string" ? x.length : String(x).length;\n}`,
    },
    {
      bad: `function isTwo(x: string | number) {\n  return typeof x === "number"; // checks type, not value\n}`,
      good: `function isTwo(x: string | number) {\n  return typeof x === "number" && x === 2;\n}`,
    },
  ],
  50: [
    {
      bad: `const text = "5" as any;\nconst minutes: number = text; // runtime value is still a string`,
      good: `const text = "5";\nconst value = Number(text);\nconst minutes: number = Number.isFinite(value) ? value : 0;`,
    },
    {
      bad: `function toSeconds(minutes: number) {\n  return minutes * 60;\n}\ntoSeconds("5" as any); // type check bypassed`,
      good: `function toSeconds(minutes: number) {\n  return minutes * 60;\n}\ntoSeconds(Number("5")); // 300`,
    },
  ],
};
