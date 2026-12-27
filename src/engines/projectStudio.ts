import { validateWorkspace, type WorkspaceFiles } from "./workspaceFiles";

export const STUDIO_PREFIX = "lab-draft:studio-";
export type StudioCase = {
  name: string;
  items: string[];
  input: string;
  expected: string[];
};
export type StudioMilestone = {
  title: string;
  requirement: string;
  cases: StudioCase[];
};
export type StudioProject = {
  id: string;
  title: string;
  ar: string;
  summary: string;
  action: string;
  placeholder: string;
  initial: string[];
  solution: string;
  milestones: StudioMilestone[];
};
const c = (
  name: string,
  items: string[],
  input: string,
  expected: string[],
): StudioCase => ({ name, items, input, expected });
const m = (
  title: string,
  requirement: string,
  ...cases: StudioCase[]
): StudioMilestone => ({ title, requirement, cases });
export const studioProjects: StudioProject[] = [
  {
    id: "tasks",
    title: "Task board",
    ar: "لوحة المهام",
    summary: "Build a task inbox with clean, unique entries.",
    action: "Add task",
    placeholder: "e.g. Ship the feature",
    initial: ["Plan sprint", "Review pull request"],
    solution:
      "const value = input.trim();\n  return !value || items.some(x => x.toLowerCase() === value.toLowerCase()) ? items : [...items, value];",
    milestones: [
      m(
        "Capture a task",
        "Append a new task without replacing existing tasks.",
        c("First task", [], "Plan", ["Plan"]),
        c("Keep existing", ["Plan"], "Build", ["Plan", "Build"]),
      ),
      m(
        "Validate input",
        "Trim whitespace and reject blank tasks.",
        c("Trim", [], "  Test  ", ["Test"]),
        c("Blank", ["Plan"], "   ", ["Plan"]),
      ),
      m(
        "Prevent duplicates",
        "Compare task names without case sensitivity.",
        c("Exact duplicate", ["Plan"], "Plan", ["Plan"]),
        c("Case insensitive", ["Build"], "build", ["Build"]),
      ),
    ],
  },
  {
    id: "expenses",
    title: "Expense ledger",
    ar: "سجل المصروفات",
    summary: "Record valid amounts with consistent currency precision.",
    action: "Record amount",
    placeholder: "e.g. 12.50",
    initial: ["25.00", "8.50"],
    solution:
      'const amount = Number(input.trim());\n  return input.trim() && Number.isFinite(amount) && amount > 0 && amount <= 100000 && amount.toFixed(2) !== "0.00" ? [...items, amount.toFixed(2)] : items;',
    milestones: [
      m(
        "Record amounts",
        "Append positive amounts formatted with two decimal places.",
        c("Whole amount", [], "12", ["12.00"]),
        c("Decimal", ["3.00"], "4.5", ["3.00", "4.50"]),
      ),
      m(
        "Reject invalid values",
        "Reject blank text, non-numbers, zero and negatives.",
        c("Not a number", [], "abc", []),
        c("Negative", ["3.00"], "-1", ["3.00"]),
        c("Zero", [], "0", []),
      ),
      m(
        "Protect financial input",
        "Reject non-finite amounts, values above 100000 and amounts rounding to zero.",
        c("Infinity", [], "Infinity", []),
        c("Limit", [], "100001", []),
        c("Tiny value", [], "0.001", []),
      ),
    ],
  },
  {
    id: "notes",
    title: "Notes inbox",
    ar: "صندوق الملاحظات",
    summary: "Build a quick capture app with recent notes first.",
    action: "Save note",
    placeholder: "Write a quick note",
    initial: ["Ideas for the demo", "Read React docs"],
    solution:
      "const note = input.trim();\n  return !note || note.length > 80 ? items : [note, ...items].slice(0, 5);",
    milestones: [
      m(
        "Recent notes first",
        "Prepend the latest note to the list.",
        c("First", [], "Idea", ["Idea"]),
        c("Newest first", ["Old"], "New", ["New", "Old"]),
      ),
      m(
        "Validate notes",
        "Trim and reject empty notes or notes over 80 characters.",
        c("Trim", [], "  Hello  ", ["Hello"]),
        c("Empty", ["Old"], " ", ["Old"]),
        c("Length", [], "x".repeat(81), []),
      ),
      m(
        "Limit the inbox",
        "Capture at most five newest notes.",
        c("Evict oldest", ["a", "b", "c", "d", "e"], "f", [
          "f",
          "a",
          "b",
          "c",
          "d",
        ]),
        c("Keep recent", ["a", "b"], "c", ["c", "a", "b"]),
      ),
    ],
  },
  {
    id: "habits",
    title: "Habit checklist",
    ar: "متابعة العادات",
    summary: "Toggle habit completion without mutating the original list.",
    action: "Toggle habit",
    placeholder: "e.g. Walk",
    initial: ["Read", "Walk", "Study"],
    solution:
      'const name = input.trim();\n  if (!name) return items;\n  const found = items.some(x => x.replace(/^✓ /, "") === name);\n  return found ? items.map(x => x.replace(/^✓ /, "") === name ? (x.startsWith("✓ ") ? name : "✓ " + name) : x) : items;',
    milestones: [
      m(
        "Complete a habit",
        "Prefix an existing habit with ✓ and leave others unchanged.",
        c("Complete", ["Walk", "Read"], "Walk", ["✓ Walk", "Read"]),
        c("Another habit", ["Read"], "Read", ["✓ Read"]),
      ),
      m(
        "Undo completion",
        "Remove the check mark when a completed habit is toggled.",
        c("Undo", ["✓ Walk"], "Walk", ["Walk"]),
        c("Keep other", ["✓ Walk", "Read"], "Read", ["✓ Walk", "✓ Read"]),
      ),
      m(
        "Handle unknown input",
        "Trim input and ignore unknown or empty habits.",
        c("Trim", ["Walk"], " Walk ", ["✓ Walk"]),
        c("Unknown", ["Walk"], "Run", ["Walk"]),
      ),
    ],
  },
  {
    id: "catalog",
    title: "Catalog search",
    ar: "بحث الكتالوج",
    summary: "Build a case-insensitive product search.",
    action: "Filter catalog",
    placeholder: "Search product names",
    initial: [
      "Wireless mouse",
      "USB-C cable",
      "Laptop stand",
      "Keyboard",
      "Monitor",
    ],
    solution:
      "const query = input.trim().toLowerCase();\n  return items.filter(item => item.toLowerCase().includes(query));",
    milestones: [
      m(
        "Filter products",
        "Return only items containing the search text.",
        c("Match", ["Mouse", "Cable"], "ous", ["Mouse"]),
        c("No match", ["Mouse"], "desk", []),
      ),
      m(
        "Normalize search",
        "Ignore case and surrounding spaces.",
        c("Case", ["USB-C", "Mouse"], "usb", ["USB-C"]),
        c("Trim", ["Mouse"], "  mouse ", ["Mouse"]),
      ),
      m(
        "Preserve the catalog",
        "Blank queries show all items and results preserve original order.",
        c("Blank", ["B", "A"], " ", ["B", "A"]),
        c("Order", ["cab", "abc", "b"], "a", ["cab", "abc"]),
      ),
    ],
  },
  {
    id: "quiz",
    title: "Quiz scorecard",
    ar: "بطاقة نتائج الاختبار",
    summary: "Record and validate quiz responses against an answer key.",
    action: "Submit answer",
    placeholder: "Answer A, B, C or D",
    initial: [],
    solution:
      'const key = ["B", "A", "D", "C"];\n  const value = input.trim().toUpperCase();\n  if (!/^[A-D]$/.test(value) || items.length >= key.length) return items;\n  return [...items, value === key[items.length] ? "Correct" : "Incorrect"];',
    milestones: [
      m(
        "Grade an answer",
        "Use answer key B, A, D, C; append Correct or Incorrect.",
        c("Correct", [], "B", ["Correct"]),
        c("Incorrect", [], "D", ["Incorrect"]),
        c("Next answer", ["Correct"], "A", ["Correct", "Correct"]),
      ),
      m(
        "Validate choices",
        "Accept A–D regardless of case or spaces; ignore other input.",
        c("Normalize", [], " b ", ["Correct"]),
        c("Reject invalid", [], "E", []),
      ),
      m(
        "End the quiz",
        "Stop accepting answers after four questions.",
        c("Finished", ["Correct", "Correct", "Correct", "Correct"], "A", [
          "Correct",
          "Correct",
          "Correct",
          "Correct",
        ]),
        c("Final", ["Incorrect", "Correct", "Correct"], "C", [
          "Incorrect",
          "Correct",
          "Correct",
          "Correct",
        ]),
      ),
    ],
  },
];
export function studioFiles(
  project: StudioProject,
  solved = false,
): WorkspaceFiles {
  const list = JSON.stringify(project.initial);
  return {
    "App.tsx": `import React, { useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from "react-native";
import { apply } from "./logic/apply";

const initial: string[] = ${list};
export default function App() {
  const [items, setItems] = useState(initial);
  const [input, setInput] = useState("");
  function submit() {
    ${project.id === "catalog" ? "setItems(apply(initial, input));" : "setItems(current => apply(current, input));"}
    setInput("");
  }
  return <ScrollView style={styles.screen}>
    <Text style={styles.kicker}>NATIVE LAB / PROJECT</Text>
    <Text style={styles.title}>${project.title}</Text>
    <Text style={styles.subtitle}>${project.summary}</Text>
    <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder=${JSON.stringify(project.placeholder)} />
    <Pressable style={styles.button} onPress={submit}><Text style={styles.buttonText}>${project.action}</Text></Pressable>
    <Text style={styles.subtitle}>{items.length} entries</Text>
    {items.map((item,index) => <View key={index} style={styles.row}><Text>{item}</Text></View>)}
    <Pressable onPress={() => {setItems(initial);setInput("");}}><Text style={styles.reset}>Reset list</Text></Pressable>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen:{padding:24,backgroundColor:"#f3f6fc",flex:1},kicker:{fontSize:12,color:"#3156ad",fontWeight:"bold",marginTop:24},
  title:{fontSize:29,fontWeight:"bold",color:"#162549",marginVertical:12},subtitle:{color:"#475569",marginBottom:14},
  input:{padding:13,backgroundColor:"#fff",borderRadius:10,marginBottom:12,borderWidth:1,borderColor:"#cbd5e1"},
  button:{backgroundColor:"#3156ad",padding:13,borderRadius:10,alignItems:"center",marginBottom:20},buttonText:{color:"#fff",fontWeight:"bold"},
  row:{backgroundColor:"#fff",padding:14,borderRadius:9,marginBottom:8},reset:{color:"#3156ad",marginVertical:16}
});
`,
    "logic/apply.ts": `export function apply(items: string[], input: string): string[] {\n  ${solved ? project.solution : "// TODO: implement the requirements, keeping inputs immutable.\n  return items;"}\n}\n`,
  };
}
export function studioKey(id: string) {
  return STUDIO_PREFIX + id;
}
export function readStudioFiles(id: string, raw: unknown) {
  if (!studioProjects.some((p) => p.id === id))
    throw Error("Unknown studio project.");
  const files = validateWorkspace(raw);
  if (!Object.hasOwn(files, "logic/apply.ts"))
    throw Error("Missing logic/apply.ts.");
  return files;
}
export function loadStudio(
  project: StudioProject,
  storage: Pick<Storage, "getItem">,
) {
  try {
    const saved = storage.getItem(studioKey(project.id));
    if (saved) return readStudioFiles(project.id, JSON.parse(saved));
  } catch {}
  return studioFiles(project);
}
export type StudioCheck = {
  name: string;
  ok: boolean;
  expected: string;
  actual: string;
};
export async function checkStudio(
  project: StudioProject,
  files: WorkspaceFiles,
): Promise<StudioCheck[][]> {
  const { createRunner } = await import("./runtime");
  const safe = readStudioFiles(project.id, files);
  const results: StudioCheck[][] = [];
  for (const milestone of project.milestones) {
    const checks: StudioCheck[] = [];
    for (const test of milestone.cases) {
      let run: Awaited<ReturnType<typeof createRunner>> | undefined;
      let actual: string;
      const expected = JSON.stringify({
        result: test.expected,
        original: test.items,
      });
      try {
        const entry =
          'import { apply } from "./logic/apply"; export { apply };';
        run = await createRunner(entry, { ...safe, "App.tsx": entry });
        actual = run.evaluate(
          `const items=${JSON.stringify(test.items)}; const result=exports.apply(items,${JSON.stringify(test.input)}); console.log(JSON.stringify({result,original:items}));`,
        ).value;
      } catch (e) {
        actual = e instanceof Error ? e.message : String(e);
      } finally {
        run?.dispose();
      }
      checks.push({
        name: test.name,
        expected,
        actual,
        ok: actual === expected,
      });
    }
    results.push(checks);
  }
  return results;
}

/** ZIP STORE (no compression); browser-local, UTF-8 paths, CRC32 for standard ZIP tools. */
export function storeZip(
  files: Record<string, string>,
): Uint8Array<ArrayBuffer> {
  const enc = new TextEncoder(),
    chunks: Uint8Array<ArrayBuffer>[] = [],
    central: Uint8Array<ArrayBuffer>[] = [];
  let position = 0,
    centralSize = 0;
  const crc = (data: Uint8Array) => {
    let value = 0xffffffff;
    for (const byte of data) {
      value ^= byte;
      for (let i = 0; i < 8; i++)
        value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
    }
    return (value ^ 0xffffffff) >>> 0;
  };
  for (const [name, source] of Object.entries(files)) {
    const path = enc.encode(name),
      data = enc.encode(source),
      sum = crc(data);
    const local = new Uint8Array(30 + path.length),
      l = new DataView(local.buffer);
    l.setUint32(0, 0x04034b50, true);
    l.setUint16(4, 20, true);
    l.setUint16(6, 0x800, true);
    l.setUint16(12, 33, true);
    l.setUint32(14, sum, true);
    l.setUint32(18, data.length, true);
    l.setUint32(22, data.length, true);
    l.setUint16(26, path.length, true);
    local.set(path, 30);
    const dir = new Uint8Array(46 + path.length),
      d = new DataView(dir.buffer);
    d.setUint32(0, 0x02014b50, true);
    d.setUint16(4, 20, true);
    d.setUint16(6, 20, true);
    d.setUint16(8, 0x800, true);
    d.setUint16(14, 33, true);
    d.setUint32(16, sum, true);
    d.setUint32(20, data.length, true);
    d.setUint32(24, data.length, true);
    d.setUint16(28, path.length, true);
    d.setUint32(42, position, true);
    dir.set(path, 46);
    chunks.push(local, data);
    central.push(dir);
    position += local.length + data.length;
    centralSize += dir.length;
  }
  const end = new Uint8Array(22),
    e = new DataView(end.buffer);
  e.setUint32(0, 0x06054b50, true);
  e.setUint16(8, central.length, true);
  e.setUint16(10, central.length, true);
  e.setUint32(12, centralSize, true);
  e.setUint32(16, position, true);
  const zip = new Uint8Array(position + centralSize + 22);
  let offset = 0;
  for (const chunk of [...chunks, ...central, end]) {
    zip.set(chunk, offset);
    offset += chunk.length;
  }
  return zip;
}
export function expoSource(
  project: StudioProject,
  files: WorkspaceFiles,
): Record<string, string> {
  const name = "native-lab-" + project.id;
  let entry = "index.js";
  for (let n = 1; Object.hasOwn(files, entry); n++)
    entry = "native-lab-entry-" + n + ".js";
  return {
    ...readStudioFiles(project.id, files),
    "package.json": JSON.stringify(
      {
        name,
        version: "1.0.0",
        private: true,
        main: entry,
        scripts: {
          start: "expo start",
          android: "expo start --android",
          ios: "expo start --ios",
          typecheck: "tsc --noEmit",
        },
        dependencies: {
          expo: "~54.0.0",
          react: "19.1.0",
          "react-native": "0.81.5",
        },
        devDependencies: { "@types/react": "~19.1.10", typescript: "~5.9.2" },
      },
      null,
      2,
    ),
    [entry]:
      'import { registerRootComponent } from "expo";\nimport App from "./App";\nregisterRootComponent(App);\n',
    "app.json": JSON.stringify(
      {
        expo: {
          name: project.title,
          slug: name,
          version: "1.0.0",
          orientation: "portrait",
        },
      },
      null,
      2,
    ),
    "tsconfig.json": JSON.stringify(
      { extends: "expo/tsconfig.base", compilerOptions: { strict: true } },
      null,
      2,
    ),
    ".gitignore": "node_modules/\n.expo/\ndist/\n",
    "README.md":
      "# " +
      project.title +
      "\n\nExported learner source from Native Lab. Requires Node.js and internet for dependency installation. Uses Expo SDK 54.\n\n```sh\nnpm install\nnpm run typecheck\nnpm start\n```\n\nUse an SDK-compatible Expo Go or development build. Native-device execution is not verified by Native Lab’s browser simulator. Milestones grade logic, not native layout.\n",
  };
}
