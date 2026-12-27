import type { MistakeExample } from "./lessonTypes";

export const mistakesB: Record<number, MistakeExample[]> = {
  51: [
    {
      bad: `const values: number[] = ["1", "2"] as any;\nconsole.log(values[0] + 1); // "11": runtime value is a string`,
      good: `const values: number[] = ["1", "2"].map(Number);\nconsole.log(values[0] + 1); // 2`,
    },
    {
      bad: `const values: number[] = [];\nconst first = values[0];\nconsole.log(first.toFixed(1)); // crash: undefined`,
      good: `const values: number[] = [];\nconst first = values[0];\nif (first === undefined) {\n  console.log("No values");\n} else {\n  console.log(first.toFixed(1));\n}`,
    },
  ],
  52: [
    {
      bad: `function City({ city }: { city?: string }) {\n  return <Text>{city.toUpperCase()}</Text>; // crash if missing\n}`,
      good: `function City({ city }: { city?: string }) {\n  return <Text>{(city ?? "Unknown").toUpperCase()}</Text>;\n}`,
    },
    {
      bad: `const value = "";\nconst shown = value ?? "Guest"; // "" is not nullish, stays ""`,
      good: `const value = "";\nconst shown = value.trim() === "" ? "Guest" : value;`,
    },
  ],
  53: [
    {
      bad: `type Point = [number, number];\nconst points: Point[] = [];\npoints.push([1, 2], [3, 4]); // fine for a list of pairs`,
      good: `type Point = [number, number];\nconst point: Point = [1, 2];\nconst points: Point[] = [point]; // tuple for shape, array for a list`,
    },
    {
      bad: `type Coords = number[]; // allows any length\nconst bad: Coords = [1];`,
      good: `type Coords = [number, number]; // exactly two positions\nconst good: Coords = [1, 2];`,
    },
  ],
  54: [
    {
      bad: `function label(status: number) {\n  return status === 200 ? "OK" : "Error";\n}\nlabel(999); // accepted by the type`,
      good: `type Status = 200 | 404 | 500;\nfunction label(status: Status) {\n  return status === 200 ? "OK" : "Error";\n}`,
    },
    {
      bad: `type Status = 200 | 404;\nconst status = JSON.parse(raw) as Status; // could be 999 at runtime`,
      good: `type Status = 200 | 404;\nconst parsed = JSON.parse(raw);\nif (parsed !== 200 && parsed !== 404) throw new Error("Invalid status");\nconst status: Status = parsed;`,
    },
  ],
  55: [
    {
      bad: `function sortIds(ids: readonly number[]) {\n  return ids.sort((a, b) => a - b); // TypeScript error: readonly\n}`,
      good: `function sortIds(ids: readonly number[]) {\n  return [...ids].sort((a, b) => a - b); // copy first\n}`,
    },
    {
      bad: `const firstTwo = ids.splice(0, 2);\n// ids is modified and now starts at index 2`,
      good: `const firstTwo = ids.slice(0, 2);\n// ids is unchanged; firstTwo is a copy`,
    },
  ],
  56: [
    {
      bad: `const scores: Record<string, number> = { math: 90 };\nconsole.log(scores.meth); // undefined, no type error`,
      good: `type Scores = Record<"math" | "science", number>;\nconst scores: Scores = { math: 90, science: 85 };\n// scores.meth is a type error`,
    },
    {
      bad: `const scores = (await res.json()) as Record<"math", number>;\nconst math = scores.math; // unvalidated`,
      good: `const data: unknown = await res.json();\nfunction isScores(v: any): v is Record<"math", number> {\n  return typeof v?.math === "number";\n}\nif (!isScores(data)) throw new Error("Invalid scores");\nconst scores = data;`,
    },
  ],
  57: [
    {
      bad: `setCount(count + 1);\nsetCount(count + 1); // both use the same old count, ends at +1`,
      good: `setCount(c => c + 1);\nsetCount(c => c + 1); // ends at +2`,
    },
    {
      bad: `setItems(items => {\n  items.push(newItem);\n  return items; // mutates the old array\n});`,
      good: `setItems(items => [...items, newItem]); // returns a new array`,
    },
  ],
  58: [
    {
      bad: `setCount(count + 1);\nconsole.log(count); // old value: this render's snapshot`,
      good: `const next = count + 1;\nsetCount(next);\nconsole.log(next); // the value you just requested`,
    },
    {
      bad: `setCount(count + 1);\nconsole.log(count); // 0\nsetCount(count + 1);\nconsole.log(count); // still 0`,
      good: `setCount(c => c + 1);\nuseEffect(() => {\n  console.log(count); // logs the committed value\n}, [count]);`,
    },
  ],
  59: [
    {
      bad: `selected.push(id);\nsetSelected(selected); // same array reference, React may skip the update`,
      good: `setSelected([...selected, id]);`,
    },
    {
      bad: `const next = [...selected];\nnext.splice(next.indexOf(4), 1); // removes only the first 4`,
      good: `const next = selected.filter(id => id !== 4); // removes every 4`,
    },
  ],
  60: [
    {
      bad: `const next = items;\nnext[0].done = true;\nsetItems(next); // old item object was mutated`,
      good: `const next = items.map(item =>\n  item.id === targetId ? { ...item, done: !item.done } : item,\n);\nsetItems(next);`,
    },
    {
      bad: `const next = [...items];\nnext[3] = { ...next[3], done: true };\n// wrong row when the list is sorted or filtered`,
      good: `const next = items.map(item =>\n  item.id === id ? { ...item, done: !item.done } : item,\n);`,
    },
  ],
  61: [
    {
      bad: `const next = [...items];\nnext.splice(index, 1);\nsetItems(next); // works but mutates the copy`,
      good: `setItems(items.filter((_, i) => i !== index)); // fresh array, no splice`,
    },
    {
      bad: `const index = items.findIndex(item => item.id === id);\nsetItems(items.filter((_, i) => i !== index));\n// index can be stale if items changed first`,
      good: `setItems(prev => prev.filter(item => item.id !== id)); // remove by stable id`,
    },
  ],
  62: [
    {
      bad: `function Avatar({ name }: { name?: string }) {\n  return <Text>{name || "Guest"}</Text>; // "" becomes Guest\n}`,
      good: `function Avatar({ name = "Guest" }: { name?: string }) {\n  return <Text>{name}</Text>; // only undefined uses the default\n}`,
    },
    {
      bad: `function Badge({ count = 0 }: { count?: number }) {\n  return <Text>{count}</Text>;\n}\n<Badge count={null as any} /> // null bypasses the default`,
      good: `function Badge({ count }: { count?: number | null }) {\n  return <Text>{count ?? 0}</Text>;\n}\n<Badge count={null} /> // renders 0`,
    },
  ],
  63: [
    {
      bad: `const [items, setItems] = useState(items);\nconst [count, setCount] = useState(items.length);\n// adding an item does not update count unless you remember`,
      good: `const [items, setItems] = useState(items);\nconst count = items.length; // computed on every render`,
    },
    {
      bad: `const [visible, setVisible] = useState(items);\nconst [count, setCount] = useState(items.length);\nsetVisible(items.filter(item => item.done));\n// count still describes all items`,
      good: `const visible = items.filter(item => item.done);\nconst count = visible.length; // always matches the visible list`,
    },
  ],
  64: [
    {
      bad: `{count && <Badge />}\n// count = 0 renders the number 0 on screen`,
      good: `{count > 0 && <Badge />}\n// 0 renders nothing`,
    },
    {
      bad: `{items.length > 0 ? <List items={items} /> : null}\n// blank screen when the list is empty`,
      good: `{items.length > 0 ? <List items={items} /> : <EmptyState />}`,
    },
  ],
  65: [
    {
      bad: `{items.map((item, index) => <Row key={index} item={item} />)}\n// keys follow position, not the row`,
      good: `{items.map(item => <Row key={item.id} item={item} />)}`,
    },
    {
      bad: `{items.map(item => <Row key={Math.random()} item={item} />)}\n// every row remounts on every render`,
      good: `{items.map(item => <Row key={item.id} item={item} />)}`,
    },
  ],
  66: [
    {
      bad: `<TextInput value={text.slice(0, 5)} onChangeText={setText} />\n// state keeps the uncut value`,
      good: `<TextInput value={text} maxLength={5} onChangeText={next => setText(next.slice(0, 5))} />`,
    },
    {
      bad: `const left = 5 - text.length;\n// one emoji can count as 2 UTF-16 units`,
      good: `const chars = [...text].length;\nconst left = 5 - chars; // code points\n// use Intl.Segmenter when emoji groups must count as one`,
    },
  ],
  67: [
    {
      bad: `useEffect(() => {\n  sync(filters);\n}, [{ query, page }]); // new object every render`,
      good: `useEffect(() => {\n  sync(filters);\n}, [filters]); // stable reference\n// or depend on [query, page] directly`,
    },
    {
      bad: `useEffect(() => {\n  load(userId);\n}, [userId]); // runs on mount AND when userId changes`,
      good: `useEffect(() => {\n  load(userId);\n}, []); // mount only, when userId never changes`,
    },
  ],
  68: [
    {
      bad: `const valid = text.length > 0; // "   " passes`,
      good: `const valid = text.trim().length > 0; // "   " fails`,
    },
    {
      bad: `if (text.trim().length > 0) {\n  addTask(text); // saves the spaces too\n}`,
      good: `const title = text.trim();\nif (title.length > 0) {\n  addTask(title);\n}`,
    },
  ],
  69: [
    {
      bad: `const left = 10 - text.length; // 10 - 14 = -4`,
      good: `const left = Math.max(0, 10 - text.length);`,
    },
    {
      bad: `const left = 10 - text.length; // an emoji counts as 2 units`,
      good: `const segmenter = new Intl.Segmenter();\nconst count = [...segmenter.segment(text)].length;\nconst left = Math.max(0, 10 - count);`,
    },
  ],
  70: [
    {
      bad: `const label = x >= 1 ? "Pressed" : x === 2 ? "Held" : "Idle";\n// "Held" is unreachable`,
      good: `const label = x === 0 ? "Idle" : x === 1 ? "Pressed" : "Held";`,
    },
    {
      bad: `const [pressed, setPressed] = useState(false);\n// only two states: cannot show "Held"`,
      good: `type PressState = "idle" | "pressed" | "held";\nconst [state, setState] = useState<PressState>("idle");`,
    },
  ],
  71: [
    {
      bad: `<Pressable accessibilityLabel={String(count)}>\n  <Text>{count}</Text>\n</Pressable>\n// screen reader hears only "3"`,
      good: `<Pressable accessibilityLabel={"Unread messages: " + count}>\n  <Text>{count}</Text>\n</Pressable>`,
    },
    {
      bad: `const label = count + " messages"; // "1 messages"`,
      good: `const label = count === 1 ? "1 message" : count + " messages";`,
    },
  ],
  72: [
    {
      bad: `<ScrollView>\n  {items.slice(0, 500).map(item => <Row key={item.id} item={item} />)}\n</ScrollView>`,
      good: `<FlatList\n  data={items}\n  initialNumToRender={12}\n  windowSize={5}\n  keyExtractor={item => String(item.id)}\n  renderItem={({ item }) => <Row item={item} />}\n/>`,
    },
    {
      bad: `const count = 3;\nconst start = 10;\nconst rows = items.slice(start, count); // empty: end is 3, before start`,
      good: `const count = 3;\nconst start = 10;\nconst rows = items.slice(start, start + count);`,
    },
  ],
  73: [
    {
      bad: `const offset = index * 56; // missing header height and separator gaps`,
      good: `const offset = listHeaderHeight + index * (rowHeight + separatorHeight);`,
    },
    {
      bad: `const offset = (index + 1) * 56; // one-based math shifts every scroll target`,
      good: `const offset = index * 56; // indexes start at zero`,
    },
  ],
  74: [
    {
      bad: `const pages = Math.floor(items.length / 4); // 5 items -> 1 page, drops the last item`,
      good: `const pages = Math.ceil(items.length / 4); // 5 items -> 2 pages`,
    },
    {
      bad: `const hasMore = page < totalPages; // page is zero-based: true even on the last page`,
      good: `const hasMore = page < totalPages - 1;`,
    },
  ],
  75: [
    {
      bad: `setStack(stack.slice(0, -1)); // [] when stack = ["Home"]`,
      good: `setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));`,
    },
    {
      bad: `setStack(stack.slice(1)); // removes Home instead of the top screen`,
      good: `setStack(stack.slice(0, -1)); // removes the last screen (the top)`,
    },
  ],
  76: [
    {
      bad: `navigation.navigate("MovieDetail", { movie }); // stale object can be passed around`,
      good: `navigation.navigate("MovieDetail", { id: movie.id });\n// detail screen reads the current movie by id`,
    },
    {
      bad: `const id = params.id || 0; // 0 is valid but treated as missing`,
      good: `const id = params.id ?? 0;\n// or: if (params.id === undefined) return;`,
    },
  ],
  77: [
    {
      bad: `await AsyncStorage.setItem("draft", draft);\nconst loaded = await AsyncStorage.getItem("draft");\nloaded.text; // undefined: loaded is a plain string`,
      good: `await AsyncStorage.setItem("draft", JSON.stringify({ text: draft }));\nconst raw = await AsyncStorage.getItem("draft");\nconst loaded = raw ? JSON.parse(raw) : { text: "" };`,
    },
    {
      bad: `const raw = await AsyncStorage.getItem("draft");\nconst draft = JSON.parse(raw) as Draft; // can crash or trust the wrong shape`,
      good: `const raw = await AsyncStorage.getItem("draft");\nlet draft: Draft = { text: "" };\ntry {\n  const parsed = raw ? JSON.parse(raw) : null;\n  if (parsed && typeof parsed.text === "string") draft = parsed;\n} catch {}`,
    },
  ],
  78: [
    {
      bad: `const sections = [[], []];\nitems.forEach(item => {\n  sections[item % 2].push(item); // mutates shared arrays\n});`,
      good: `const even = items.filter(item => item % 2 === 0);\nconst odd = items.filter(item => item % 2 !== 0);\nconst sections = [even, odd];`,
    },
    {
      bad: `{sections.map(section => (\n  section.items.length > 0 && <Section key={section.title} section={section} />\n))}`,
      good: `{sections.map(section => (\n  section.items.length > 0\n    ? <Section key={section.title} section={section} />\n    : <EmptySection key={section.title} />\n))}`,
    },
  ],
  79: [
    {
      bad: `const column = 360 / 2; // 180: overflows after 32 padding and 12 gap`,
      good: `const column = (360 - 32 - 12) / 2; // 158`,
    },
    {
      bad: `const cardWidth = 160; // fixed, may not fit tiny widths with sibling gaps`,
      good: `const cardWidth = 160; // logical units, scaled by React Native\nconst style = { width: cardWidth, flexShrink: 1 };`,
    },
  ],
  80: [
    {
      bad: `<View style={{ flexDirection: "row" }}>\n  <View style={{ flex: 1 }} />\n  <View style={{ flex: 1 }} />\n</View> // 50 / 50`,
      good: `<View style={{ flexDirection: "row" }}>\n  <View style={{ flex: 1 }} />\n  <View style={{ flex: 3 }} />\n</View> // 25 / 75`,
    },
    {
      bad: `<View style={{ flexDirection: "row" }}>\n  <View style={{ width: 100, flex: 1 }} />\n  <View style={{ flex: 3 }} />\n</View>\n// 100 is reserved first; the rest is split 1:3, not the whole width`,
      good: `const [width, setWidth] = useState(0);\n<View style={{ flexDirection: "row" }} onLayout={e => setWidth(e.nativeEvent.layout.width)}>\n  <View style={{ width: width / 4 }} />\n  <View style={{ width: width * 3 / 4 }} />\n</View>`,
    },
  ],
  81: [
    {
      bad: `const style = { marginTop: 13, marginBottom: 19, padding: 7, gap: 5 };`,
      good: `const space = { xs: 4, sm: 8, md: 12, lg: 16 };\nconst style = { marginTop: space.md, marginBottom: space.lg, padding: space.sm, gap: space.xs };`,
    },
    {
      bad: `<Pressable style={{ margin: 16, backgroundColor: "#7756ef" }}>\n  <Text>Save</Text>\n</Pressable> // margin sits outside the background`,
      good: `<Pressable style={{ padding: 16, backgroundColor: "#7756ef" }}>\n  <Text>Save</Text>\n</Pressable> // padding grows the colored touch area`,
    },
  ],
  82: [
    {
      bad: `const pill = { height: 44, borderRadius: 16 }; // corners, not a full capsule`,
      good: `const height = 44;\nconst pill = { height, borderRadius: height / 2 };`,
    },
    {
      bad: `const style = { height: 36, borderRadius: 16 }; // radius was for height 32`,
      good: `const height = 36;\nconst style = { height, borderRadius: height / 2 };`,
    },
  ],
  83: [
    {
      bad: `const columns = width > 1000 ? 2 : 1; // misses the tablet range at 720`,
      good: `const columns = width >= 720 ? 3 : width >= 480 ? 2 : 1;`,
    },
    {
      bad: `const { width } = useWindowDimensions(); // whole screen, even beside a sidebar`,
      good: `const [width, setWidth] = useState(0);\n<View onLayout={e => setWidth(e.nativeEvent.layout.width)}>\n  {width >= 720 ? <ThreeColumns /> : <TwoColumns />}\n</View>`,
    },
  ],
  84: [
    {
      bad: `const height = width * 9 / 16; // 360 * 9 / 16 = 202.5, fractional pixels`,
      good: `const height = Math.round(width * 9 / 16); // 203`,
    },
    {
      bad: `const height = width * 16 / 9; // taller than wide: wrong for 16:9`,
      good: `const height = width * 9 / 16; // wider than tall\n// or style={{ aspectRatio: 16 / 9 }}`,
    },
  ],
  85: [
    {
      bad: `const left = (width - 280) / 2; // width 240 -> -20, card overflows`,
      good: `const cardWidth = Math.min(280, width - 32);\nconst left = (width - cardWidth) / 2;`,
    },
    {
      bad: `const style = { alignSelf: "flex-start", marginLeft: 40 }; // centered only at one width`,
      good: `const style = { alignSelf: "center", width: 280 };`,
    },
  ],
  86: [
    {
      bad: `<View style={{ width: 560 }} /> // clips on a 360px phone`,
      good: `<View style={{ width: "100%", maxWidth: 560 }} />`,
    },
    {
      bad: `<View style={{ width: "100%", maxWidth: 560 }} /> // sticks to the left edge on tablets`,
      good: `<View style={{ width: "100%", maxWidth: 560, alignSelf: "center" }} />`,
    },
  ],
  87: [
    {
      bad: `const rows = Math.floor(tiles.length / 3); // 4 tiles -> 1 row, hides the fourth`,
      good: `const rows = Math.ceil(tiles.length / 3); // 4 tiles -> 2 rows`,
    },
    {
      bad: `<View style={{ height: 120, flexWrap: "wrap" }} /> // clips the third row`,
      good: `const rows = Math.ceil(tiles.length / 3);\n<View style={{ minHeight: rows * 110, flexWrap: "wrap" }} />`,
    },
  ],
  88: [
    {
      bad: `<View style={{ opacity: value }} /> // value may be 1.4 or -0.2`,
      good: `const opacity = Math.min(1, Math.max(0, value));\n<View style={{ opacity }} />`,
    },
    {
      bad: `Animated.timing(fade, { toValue: 1, duration: 600 }).start();\n// ignores the system reduced-motion setting`,
      good: `const reduceMotion = useReducedMotion();\nif (reduceMotion) fade.setValue(1);\nelse Animated.timing(fade, { toValue: 1, duration: 600 }).start();`,
    },
  ],
  89: [
    {
      bad: `<View style={{ paddingBottom: 12 }} /> // hidden behind the gesture bar`,
      good: `const insets = useSafeAreaInsets();\n<View style={{ paddingBottom: Math.max(12, insets.bottom) }} />`,
    },
    {
      bad: `<SafeAreaView>\n  <View style={{ paddingBottom: insets.bottom }} />\n</SafeAreaView> // double bottom spacing`,
      good: `<SafeAreaView style={{ flex: 1 }}>\n  <View style={{ paddingBottom: 12 }} />\n</SafeAreaView>`,
    },
  ],
  90: [
    {
      bad: `if (res.status === 200) return res.json(); // 201 and 204 treated as errors`,
      good: `if (!res.ok) throw new Error("Request failed"); // 200-299 pass\nreturn res.json();`,
    },
    {
      bad: `try {\n  const res = await fetch(url);\n  const data = await res.json();\n} catch {\n  // fetch does not reject on 404\n}`,
      good: `const res = await fetch(url);\nif (!res.ok) throw new Error("HTTP " + res.status);\nconst data = await res.json();`,
    },
  ],
  91: [
    {
      bad: `if (status === 503) retry(); // 500 and 502 also need server-error handling`,
      good: `const family = Math.floor(status / 100);\nif (family === 5) retry();\nif (status === 429) waitAndRetry();`,
    },
    {
      bad: `const family = status / 100; // 404 -> 4.04`,
      good: `const family = Math.floor(status / 100); // 404 -> 4`,
    },
  ],
  92: [
    {
      bad: `const res = await fetch(url);\nconst data = await res.json(); // 204 has no body, so JSON parsing fails`,
      good: `const res = await fetch(url);\nif (res.status === 204) return null;\nreturn res.json();`,
    },
    {
      bad: `if (!data) setError("Request failed"); // an empty 204 is still valid`,
      good: `if (res.status === 204) {\n  setData(null);\n  setStatus("empty");\n  return;\n}`,
    },
  ],
  93: [
    {
      bad: `const url = "/search?q=" + text; // "a&b" breaks the query string`,
      good: `const url = "/search?q=" + encodeURIComponent(text);`,
    },
    {
      bad: `const url = encodeURIComponent("https://api.example.com/search?q=tea"); // encodes :// and ?`,
      good: `const base = "https://api.example.com/search";\nconst url = base + "?q=" + encodeURIComponent("tea");`,
    },
  ],
  94: [
    {
      bad: `const slug = input.replace(/ +/g, "-").toLowerCase().trim();\n// "  New York " -> "--new-york"`,
      good: `const slug = input.trim().toLowerCase().replace(/ +/g, "-");\n// "  New York " -> "new-york"`,
    },
    {
      bad: `const slug = input.replace(" ", "-"); // "new york city" -> "new-york city"`,
      good: `const slug = input.replace(/ +/g, "-"); // "new-york-city"`,
    },
  ],
  95: [
    {
      bad: `const page = 1; // UI pages start at 1\nconst offset = page * 20; // skips the first 20 records`,
      good: `const [page, setPage] = useState(0);\nconst offset = page * 20;\n// show page + 1 to the user, send the zero-based page to the API`,
    },
    {
      bad: `setPage(page + 1);\nawait loadPage(page + 1); // advances even if the request fails`,
      good: `await loadPage(page + 1);\nsetPage(page + 1); // only advance after success`,
    },
  ],
  96: [
    {
      bad: `while (true) {\n  try { await load(); break; } catch {}\n} // endless retry loop`,
      good: `for (let attempt = 0; attempt < 3; attempt++) {\n  try { await load(); break; } catch {\n    await wait(500 * 2 ** attempt);\n  }\n}`,
    },
    {
      bad: `if (!res.ok) return retry(); // retries 400 and 404 forever`,
      good: `if (res.status === 429 || res.status === 503) return retry();\nif (!res.ok) throw new Error("Do not retry HTTP " + res.status);`,
    },
  ],
  97: [
    {
      bad: `for (let i = 0; i < 3; i++) await load(); // retries immediately`,
      good: `for (let i = 0; i < 3; i++) {\n  await wait(500 * 2 ** i);\n  await load();\n}`,
    },
    {
      bad: `const delay = 500 * 2 ** attempt; // grows without a limit`,
      good: `const delay = Math.min(8000, 500 * 2 ** attempt);`,
    },
  ],
  98: [
    {
      bad: `const fresh = age <= 5; // age 5 is still fresh`,
      good: `const fresh = age < 5; // age 5 is stale`,
    },
    {
      bad: `const data = await load();\nsetCache(data); // savedAt timestamp stays old`,
      good: `const data = await load();\nsetCache({ data, savedAt: Date.now() });`,
    },
  ],
  99: [
    {
      bad: `const data = await load(id);\nsetResult(data); // a slow older request can overwrite newer data`,
      good: `const latest = ++requestId.current;\nconst data = await load(id);\nif (latest === requestId.current) setResult(data);`,
    },
    {
      bad: `if (finishedAt >= startedAt) setResult(data); // timestamps can share the same millisecond`,
      good: `const requestId = useRef(0);\nconst id = ++requestId.current;\n// compare the increasing id, not Date.now()`,
    },
  ],
  100: [
    {
      bad: `function valid(x: any) {\n  return x.name.length > 0; // TypeError when name is missing\n}`,
      good: `function valid(x: unknown) {\n  return (\n    typeof x === "object" && x !== null &&\n    "name" in x && typeof (x as { name?: unknown }).name === "string" &&\n    (x as { name: string }).name.length > 0\n  );\n}`,
    },
    {
      bad: `type Payload = { name: string };\nconst data = (await res.json()) as Payload;\nconsole.log(data.name.length); // data is not validated at runtime`,
      good: `type Payload = { name: string };\nconst raw: unknown = await res.json();\nif (typeof raw !== "object" || raw === null || typeof (raw as { name?: unknown }).name !== "string") {\n  throw new Error("Invalid payload");\n}\nconst data = raw as Payload;`,
    },
  ],
};
