import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Expo project structure explorer                                     */
/* ------------------------------------------------------------------ */
type TreeItem = {
  path: string;
  depth: number;
  kind: "file" | "folder";
  route?: string;
  note: string;
  snippet: string;
};

const tree: TreeItem[] = [
  { path: "app/", depth: 0, kind: "folder", note: "Routing root. Files inside become screens; _layout and + files are special.", snippet: "app/" },
  { path: "app/_layout.tsx", depth: 1, kind: "file", note: "Root layout wraps every route with the Stack navigator and shared providers.", snippet: 'export default function RootLayout() {\n  return <Stack />;\n}' },
  { path: "app/index.tsx", depth: 1, kind: "file", route: "/", note: "Home screen. index is the default route of its folder.", snippet: 'export default function HomeScreen() {\n  return <Text>Recipe App</Text>;\n}' },
  { path: "app/(tabs)/_layout.tsx", depth: 1, kind: "file", note: "Layout for the (tabs) route group. The parentheses keep the group name out of the URL.", snippet: 'export default function TabsLayout() {\n  return <Tabs />;\n}' },
  { path: "app/(tabs)/explore.tsx", depth: 2, kind: "file", route: "/explore", note: "Screen inside the tab group. Its URL is /explore, not /(tabs)/explore.", snippet: 'export default function Explore() { ... }' },
  { path: "app/recipe/[id].tsx", depth: 1, kind: "file", route: "/recipe/:id", note: "Dynamic route: [id] matches any single segment and is read with useLocalSearchParams().", snippet: 'const { id } = useLocalSearchParams<{ id: string }>();' },
  { path: "app/+not-found.tsx", depth: 1, kind: "file", note: "Special file rendered when no route matches. The + prefix marks special Expo Router files.", snippet: 'export default function NotFound() { ... }' },
  { path: "components/", depth: 0, kind: "folder", note: "Reusable UI components. Files here do not become routes.", snippet: "components/" },
  { path: "components/RecipeCard.tsx", depth: 1, kind: "file", note: "A reusable card imported by screens. Keeping it out of app/ avoids creating a /RecipeCard route.", snippet: 'export function RecipeCard({ title }: { title: string }) { ... }' },
  { path: "assets/", depth: 0, kind: "folder", note: "Images, icons, splash screens and fonts bundled with the app.", snippet: "assets/" },
  { path: "app.json", depth: 0, kind: "file", note: "Expo app config: display name, icon, splash screen, android.package and plugins.", snippet: '{ "expo": { "name": "Recipe App", "android": { "package": "com.example.recipe" } } }' },
  { path: "package.json", depth: 0, kind: "file", note: 'Declares dependencies and scripts. With Expo Router, "main" is "expo-router/entry".', snippet: '"main": "expo-router/entry"' },
  { path: "tsconfig.json", depth: 0, kind: "file", note: "TypeScript compiler options and path aliases such as @/* for imports from the project root.", snippet: '{ "compilerOptions": { "paths": { "@/*": ["./*"] } } }' },
];

export function ExpoStructureDemo() {
  const [selected, setSelected] = useState("app/index.tsx");
  const [inspected, setInspected] = useState<string[]>(["app/index.tsx"]);
  const active = tree.find((item) => item.path === selected) ?? tree[0];

  function inspect(path: string) {
    setSelected(path);
    setInspected((prev) => [...new Set([...prev, path])]);
  }

  return (
    <DemoShell
      kind="expoStructure"
      title="Expo Router project explorer"
      subtitle="Click any file to see its role and how app/ files map to Android screens."
    >
      <div className="authoredTreeLayout">
        <div className="authoredTree" role="tree" aria-label="Project files">
          {tree.map((item) => (
            <button
              key={item.path}
              type="button"
              role="treeitem"
              aria-selected={selected === item.path}
              aria-label={"Inspect " + item.path}
              className={
                "authoredTreeItem" +
                (selected === item.path ? " selected" : "") +
                (item.kind === "folder" ? " folder" : "")
              }
              style={{ paddingLeft: 10 + item.depth * 18 }}
              onClick={() => inspect(item.path)}
            >
              {item.kind === "folder" ? "▸" : "•"} {item.path.replace(/^.*\//, "")}
            </button>
          ))}
        </div>
        <div className="authoredTreeDetail" aria-live="polite">
          <small>{active.kind === "folder" ? "Folder" : "File"}</small>
          <strong>{active.path}</strong>
          {active.route && <span className="tag">Route {active.route}</span>}
          <p>{active.note}</p>
          <pre tabIndex={0}><code>{active.snippet}</code></pre>
        </div>
      </div>
      <MissionList
        items={[
          { label: "Inspect the home route", done: inspected.includes("app/index.tsx") },
          { label: "Inspect the dynamic recipe route", done: inspected.includes("app/recipe/[id].tsx") },
          { label: "Inspect a component that is NOT a route", done: inspected.includes("components/RecipeCard.tsx") },
          { label: "Inspect app.json", done: inspected.includes("app.json") },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Android environment doctor                                          */
/* ------------------------------------------------------------------ */
const androidParts = [
  { id: "studio", label: "Android Studio installed" },
  { id: "platform", label: "Android SDK Platform" },
  { id: "build", label: "Android SDK Build-Tools" },
  { id: "platformTools", label: "Platform-Tools (contains adb)" },
  { id: "emulator", label: "Emulator + system image" },
  { id: "jdk", label: "Compatible JDK (Android Studio JBR)" },
];

export function AndroidSetupDemo() {
  const [parts, setParts] = useState<Record<string, boolean>>({
    studio: false,
    platform: false,
    build: false,
    platformTools: false,
    emulator: false,
    jdk: false,
  });
  const [log, setLog] = useState<string[]>([]);
  const missing = androidParts.filter((part) => !parts[part.id]).map((part) => part.label);
  const allOk = missing.length === 0;

  function toggle(id: string) {
    setParts((prev) => ({ ...prev, [id]: !prev[id] }));
  }
  function setAll(value: boolean) {
    setParts(Object.fromEntries(androidParts.map((part) => [part.id, value])));
  }
  function runCheck() {
    const lines: string[] = [];
    lines.push("PS> adb --version");
    lines.push(
      parts.platformTools
        ? "Android Debug Bridge version 1.0.41"
        : "adb : The term 'adb' is not recognized (platform-tools missing or not on PATH)",
    );
    lines.push("PS> emulator -list-avds");
    lines.push(parts.emulator ? "Pixel_8_API_35" : "emulator : The term 'emulator' is not recognized (emulator package missing)");
    lines.push("PS> java -version");
    lines.push(parts.jdk ? 'openjdk version "17.0.x"' : "java : The term 'java' is not recognized (no compatible JDK configured)");
    lines.push(allOk ? "✔ All Android checks passed." : `✖ ${missing.length} missing: ${missing.join(", ")}`);
    setLog(lines);
  }

  return (
    <DemoShell
      kind="androidSetup"
      title="Android environment doctor"
      subtitle="Tick the components installed on a machine and run the checks to see which error each missing piece causes."
    >
      <div className="flex wrap">
        <button type="button" className="sub" onClick={() => setAll(false)}>
          Fresh machine
        </button>
        <button type="button" className="sub" onClick={() => setAll(true)}>
          Ready machine
        </button>
        <button type="button" className="primary" onClick={runCheck}>
          <RefreshCw size={14} aria-hidden="true" /> Run environment check
        </button>
      </div>
      <div className="authoredChecklist">
        {androidParts.map((part) => (
          <label className="authoredCheckItem" key={part.id}>
            <input
              type="checkbox"
              checked={!!parts[part.id]}
              onChange={() => toggle(part.id)}
            />
            <span>{part.label}</span>
            <small className={parts[part.id] ? "success" : "danger"}>
              {parts[part.id] ? "Installed" : "Missing"}
            </small>
          </label>
        ))}
      </div>
      <div className="authoredTerminalOut" role="log" aria-label="Android environment check output">
        {log.length ? (
          <pre>{log.join("\n")}</pre>
        ) : (
          <small>Run the environment check to see simulated command output.</small>
        )}
      </div>
      <MissionList
        items={[
          { label: "Make all Android components installed", done: allOk },
          { label: "Run the environment check on a healthy setup", done: allOk && log.length > 0 },
          { label: "See the adb error when platform-tools is missing", done: log.some((line) => line.includes("adb: command not found")) },
          { label: "Try the Fresh machine preset", done: log.some((line) => line.includes('java: command not found')) },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Emulator + adb devices + logcat                                     */
/* ------------------------------------------------------------------ */
export function EmulatorAdbDemo() {
  const [emulator, setEmulator] = useState(false);
  const [phone, setPhone] = useState(false);
  const [usbDebug, setUsbDebug] = useState(false);
  const [rsa, setRsa] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [did, setDid] = useState<string[]>([]);
  const [phoneTarget, setPhoneTarget] = useState(false);

  const emulatorReady = emulator;
  const phoneListed = phone && usbDebug;
  const phoneState = !phoneListed ? "not listed" : rsa ? "device" : "unauthorized";
  const targets: { serial: string; state: string }[] = [];
  if (emulatorReady) targets.push({ serial: "emulator-5554", state: "device" });
  if (phoneListed) targets.push({ serial: "R5CT1234", state: rsa ? "device" : "unauthorized" });
  const activeTargets = targets.filter((target) => target.state === "device");
  const anyReady = activeTargets.length > 0;

  function mark(id: string) {
    setDid((prev) => [...new Set([...prev, id])]);
  }
  function append(text: string) {
    setLog((prev) => [...prev, text]);
  }
  function adbDevices() {
    mark("devices");
    const rows = targets.length
      ? targets.map((target) => `${target.serial}\t${target.state}`).join("\n")
      : "(no devices attached)";
    append(`PS> adb devices\nList of devices attached\n${rows}`);
  }
  function logcat() {
    mark("logcat");
    if (!anyReady) {
      append("PS> adb logcat -d\nerror: no devices/emulators found");
      return;
    }
    append(
      `PS> adb logcat -d\nI ReactNativeJS: Running "main"\nE ReactNativeJS: TypeError: undefined is not a function\nD AndroidRuntime: Shutting down VM`,
    );
  }
  function reverse() {
    mark("reverse");
    if (!anyReady) {
      append("PS> adb reverse tcp:8081 tcp:8081\nerror: no devices/emulators found");
      return;
    }
    append("PS> adb reverse tcp:8081 tcp:8081\nPS> adb reverse --list\n(reverse) tcp:8081 tcp:8081");
  }

  return (
    <DemoShell
      kind="emulatorAdb"
      title="adb device & logcat simulator"
      subtitle="Flip the hardware, USB debugging and RSA switches, then run adb commands to see why a phone is missing, unauthorized or ready."
    >
      <div className="authoredChecklist">
        <label className="authoredCheckItem">
          <input type="checkbox" checked={emulator} onChange={(event) => setEmulator(event.target.checked)} />
          <span>Emulator running</span>
          <small>emulator-5554</small>
        </label>
        <label className="authoredCheckItem">
          <input type="checkbox" checked={phone} onChange={(event) => setPhone(event.target.checked)} />
          <span>Physical phone connected by USB</span>
          <small>R5CT1234</small>
        </label>
        <label className="authoredCheckItem">
          <input type="checkbox" checked={usbDebug} onChange={(event) => setUsbDebug(event.target.checked)} />
          <span>Developer options → USB debugging enabled</span>
          <small>{usbDebug ? "On" : "Off"}</small>
        </label>
        <label className="authoredCheckItem">
          <input
            type="checkbox"
            checked={rsa}
            disabled={!phoneListed}
            onChange={(event) => setRsa(event.target.checked)}
          />
          <span>Accepted “Allow USB debugging?” RSA prompt</span>
          <small>{!phoneListed ? "Waiting for USB debugging" : rsa ? "Accepted" : "Pending"}</small>
        </label>
      </div>
      <div className="flex wrap">
        <button type="button" className="sub" onClick={() => setPhoneTarget((value) => !value)}>
          {phoneTarget ? "Targeting phone -s R5CT1234" : "Targeting default adb target"}
        </button>
      </div>
      <div className="authoredDeviceList" aria-label="Connected device states">
        {emulator && (
          <div className="authoredDevice">
            <strong>emulator-5554</strong>
            <span className="tag ok">device</span>
          </div>
        )}
        {phone && (
          <div className="authoredDevice">
            <strong>R5CT1234</strong>
            <span className={"tag " + (phoneState === "device" ? "ok" : "warn")}>{phoneState}</span>
          </div>
        )}
        {!emulator && !phone && <small>No devices connected. Start the emulator or connect the phone.</small>}
      </div>
      <div className="authoredChips">
        <button type="button" className="sub" onClick={adbDevices}>adb devices</button>
        <button type="button" className="sub" onClick={logcat}>adb logcat -d</button>
        <button type="button" className="sub" onClick={reverse}>adb reverse tcp:8081 tcp:8081</button>
      </div>
      <div className="authoredTerminalOut" role="log" aria-label="adb output">
        {log.length ? (
          log.map((line, index) => <pre key={index}>{line}</pre>)
        ) : (
          <small>Run an adb command. Output is simulated for this lab.</small>
        )}
      </div>
      <MissionList
        items={[
          { label: "Start the emulator and confirm it as device", done: emulatorReady && did.includes("devices") },
          { label: "See the phone as unauthorized first", done: did.includes("devices") && phoneListed && !rsa },
          { label: "Accept RSA and get the phone to device", done: phoneListed && rsa && did.includes("devices") },
          { label: "Capture the error line with logcat", done: did.includes("logcat") && anyReady },
          { label: "Forward Metro port with adb reverse", done: did.includes("reverse") && anyReady },
        ]}
      />
    </DemoShell>
  );
}
