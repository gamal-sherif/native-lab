import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Toolchain doctor                                                    */
/* ------------------------------------------------------------------ */
export function ToolchainDemo() {
  const [node, setNode] = useState<"lts" | "old">("lts");
  const [project, setProject] = useState(true);
  const [deps, setDeps] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  const [ran, setRan] = useState<string[]>([]);

  function run(cmd: string) {
    setRan((prev) => [...new Set([...prev, cmd])]);
    let out = "";
    if (cmd === "node -v") out = node === "lts" ? "v24.11.0  (Active LTS)" : "v16.20.2  (legacy line — upgrade to LTS)";
    else if (cmd === "npm -v") out = node === "lts" ? "11.6.0" : "8.19.4  (ships with legacy Node)";
    else if (cmd === "npx expo --version") {
      out = !project
        ? "npm error could not determine executable to run\nReason: you are outside an Expo project, so no local expo package exists."
        : !deps
          ? "expo package found in package.json but node_modules is missing.\nRun npm install inside the project first."
          : "0.24.17  (simulated version from the project's local expo package)";
    } else if (cmd === "npx expo-doctor") {
      out = !project
        ? "Error: not inside an Expo project directory."
        : !deps
          ? "Cannot check dependencies: node_modules is missing. Run npm install."
          : node === "old"
            ? "✖ Check that packages match versions required by installed Expo SDK\n✖ Node.js version 16 is too old for this SDK. Install current LTS.\nSimulated result: some checks failed."
            : "✔ Check that packages match versions required by installed Expo SDK\n✔ Check for issues with Metro config\nSimulated result: all checks passed. Your project looks healthy.";
    }
    setLines((prev) => [...prev, `$ ${cmd}\n${out}`]);
  }

  function reset() {
    setNode("lts");
    setProject(true);
    setDeps(true);
    setLines([]);
    setRan([]);
  }

  return (
    <DemoShell
      kind="toolchain"
      title="Toolchain doctor"
      subtitle="Change the machine state, then run the same checks you will run on your computer."
    >
      <div className="authoredControlsGrid">
        <label>
          Node.js version
          <select
            aria-label="Simulated Node version"
            value={node}
            onChange={(event) => setNode(event.target.value as "lts" | "old")}
          >
            <option value="lts">Current LTS (v24)</option>
            <option value="old">Legacy v16</option>
          </select>
        </label>
        <label>
          <span>Project folder</span>
          <span className="authoredCheck">
            <input
              type="checkbox"
              checked={project}
              onChange={(event) => setProject(event.target.checked)}
            />
            Inside an Expo project
          </span>
        </label>
        <label>
          <span>Dependencies</span>
          <span className="authoredCheck">
            <input
              type="checkbox"
              checked={deps}
              onChange={(event) => setDeps(event.target.checked)}
            />
            node_modules installed
          </span>
        </label>
      </div>
      <div className="authoredChips">
        {["node -v", "npm -v", "npx expo --version", "npx expo-doctor"].map((cmd) => (
          <button type="button" className="sub" key={cmd} onClick={() => run(cmd)}>
            <Play size={13} aria-hidden="true" /> {cmd}
          </button>
        ))}
        <button type="button" className="sub" onClick={reset}>
          <RotateCcw size={13} aria-hidden="true" /> Reset
        </button>
      </div>
      <div className="authoredTerminalOut" role="log" aria-label="Toolchain check output">
        {lines.length ? (
          lines.map((line, index) => (
            <div className="authoredTerminalLine" key={index}>
              <pre>{line}</pre>
            </div>
          ))
        ) : (
          <small>Run a check above. The output is simulated, not read from your machine.</small>
        )}
      </div>
      <MissionList
        items={[
          { label: "Check Node and npm versions", done: ran.includes("node -v") && ran.includes("npm -v") },
          { label: "Inspect the project-local Expo CLI", done: ran.includes("npx expo --version") },
          { label: "Run expo-doctor on a healthy project", done: ran.includes("npx expo-doctor") && node === "lts" && project && deps },
          { label: "Reproduce an outdated Node failure", done: ran.includes("npx expo-doctor") && node === "old" },
          { label: "Reproduce running Expo outside a project", done: ran.includes("npx expo --version") && !project },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* package.json explorer                                               */
/* ------------------------------------------------------------------ */
const packageFields: Record<string, { value: string; note: string }> = {
  name: {
    value: '"recipe-app"',
    note: "Lowercase, hyphenated package name. It identifies the project, not the Android app name shown to users.",
  },
  version: {
    value: '"1.0.0"',
    note: "The package's own semantic version. Mobile app store versions live in app.json / android.versionCode.",
  },
  private: {
    value: "true",
    note: "Prevents accidental publishing of a private app to the npm registry. Keep it true for apps.",
  },
  scripts: {
    value: '{ "start": "expo start", "android": "expo start --android", "lint": "expo lint" }',
    note: "Named commands run with npm run <name>. npm start and npm test are shortcuts for start and test.",
  },
  dependencies: {
    value: '{ "expo": "~54.0.0", "react": "19.1.0", "react-native": "0.81.x" }',
    note: "Libraries the app needs at runtime. In Expo projects install these with npx expo install so versions match the SDK.",
  },
  devDependencies: {
    value: '{ "typescript": "~5.9.2", "eslint": "^9.0.0" }',
    note: "Tools used only for development, linting or testing. They are not part of the shipped app bundle.",
  },
};

export function PackageJsonDemo() {
  const [field, setField] = useState("scripts");
  const [output, setOutput] = useState("Run a script to see what npm would execute.");
  const [ran, setRan] = useState<string[]>([]);
  const selected = packageFields[field] ?? packageFields.scripts;

  function runScript(name: string) {
    setRan((prev) => [...new Set([...prev, name])]);
    const outputs: Record<string, string> = {
      start: "> recipe-app@1.0.0 start\n> expo start\n\nStarting Metro… (simulated)\nPress a for Android, r to reload, m for dev menu.",
      android: "> recipe-app@1.0.0 android\n> expo start --android\n\nOpening on Android emulator… (simulated)",
      lint: "> recipe-app@1.0.0 lint\n> expo lint\n\n✔ 0 errors, 0 warnings (simulated)",
    };
    setOutput(outputs[name] ?? "No output configured.");
  }

  return (
    <DemoShell
      kind="packageJson"
      title="package.json explorer"
      subtitle="Inspect each field of a manifest and run its npm scripts to see which command maps to which workflow."
    >
      <div className="authoredFieldTabs" role="group" aria-label="package.json fields">
        {Object.keys(packageFields).map((key) => (
          <button
            key={key}
            type="button"
            className={field === key ? "selected" : "sub"}
            aria-pressed={field === key}
            onClick={() => setField(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="authoredJsonView" aria-label="package.json field value">
        <small>{field}</small>
        <pre tabIndex={0}>
          <code>{selected.value}</code>
        </pre>
        <p>{selected.note}</p>
      </div>
      <div className="authoredChips" aria-label="Script runner">
        <small>Run a script:</small>
        {["start", "android", "lint"].map((name) => (
          <button type="button" className="sub" key={name} onClick={() => runScript(name)}>
            <Play size={13} aria-hidden="true" /> npm run {name}
          </button>
        ))}
      </div>
      <div className="authoredTerminalOut" role="log" aria-label="Script output">
        <pre>{output}</pre>
      </div>
      <MissionList
        items={[
          { label: "Inspect dependencies vs devDependencies", done: ran.length > 0 },
          { label: "Run a script through npm run", done: ran.length > 0 },
          { label: "Explain the private flag", done: field === "private" },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* SemVer + lockfile resolver                                          */
/* ------------------------------------------------------------------ */
const RANGES = ["^1.4.2", "~1.4.2", "1.4.2", "1.4.x", ">=1.4.2 <2.0.0", "^0.2.3", "^0.0.3"];
const VERSIONS = ["1.4.2", "1.4.9", "1.5.0", "2.0.0", "0.2.3", "0.2.9", "0.3.0", "0.0.3", "0.0.4"];

function parse(version: string) {
  const [major, minor, patch] = version.split(".").map(Number);
  return { major, minor, patch };
}
function compare(a: string, b: string) {
  const pa = parse(a);
  const pb = parse(b);
  return pa.major - pb.major || pa.minor - pb.minor || pa.patch - pb.patch;
}
function satisfies(version: string, range: string) {
  const v = parse(version);
  if (range === "*") return true;
  if (range.startsWith(">=")) {
    const [lower, upper] = range.split(/\s+/);
    const low = lower.slice(2);
    const high = upper?.replace("<", "") ?? "999.0.0";
    return compare(version, low) >= 0 && compare(version, high) < 0;
  }
  if (range.endsWith(".x")) {
    const base = parse(range.replace(".x", ".0"));
    return v.major === base.major && v.minor === base.minor;
  }
  if (range.startsWith("^")) {
    const base = parse(range.slice(1));
    if (compare(version, range.slice(1)) < 0) return false;
    if (base.major > 0) return v.major === base.major;
    if (base.minor > 0) return v.major === 0 && v.minor === base.minor;
    return v.major === 0 && v.minor === 0 && v.patch === base.patch;
  }
  if (range.startsWith("~")) {
    const base = parse(range.slice(1));
    return (
      compare(version, range.slice(1)) >= 0 &&
      v.major === base.major &&
      v.minor === base.minor
    );
  }
  return version === range;
}

export function SemverDemo() {
  const [range, setRange] = useState("^1.4.2");
  const [lock, setLock] = useState("1.4.2");
  const [log, setLog] = useState<string[]>([
    "Lockfile starts at 1.4.2. Change the range and compare npm install with npm ci.",
  ]);
  const [installed, setInstalled] = useState("1.4.2");
  const [did, setDid] = useState<string[]>([]);

  const matching = VERSIONS.filter((version) => satisfies(version, range)).sort(compare);
  const latest = matching[matching.length - 1];
  const lockInSync = satisfies(lock, range);

  function append(line: string) {
    setLog((prev) => [...prev, line]);
  }
  function install() {
    setDid((prev) => [...new Set([...prev, "install"])]);
    if (!latest) {
      append(`PS> npm install\nnpm error ETARGET No matching version found for range ${range}`);
      return;
    }
    setLock(latest);
    setInstalled(latest);
    append(`PS> npm install\nResolved ${range} → ${latest}\nnode_modules updated; package-lock.json pinned to ${latest}.`);
  }
  function ci() {
    setDid((prev) => [...new Set([...prev, "ci"])]);
    if (!lockInSync) {
      append(`PS> npm ci\nnpm error \`npm ci\` can only install packages when package.json and package-lock.json are in sync.\nLockfile pins ${lock}, which does not satisfy ${range}. Run npm install and commit the lockfile.`);
      return;
    }
    setInstalled(lock);
    append(`PS> npm ci\nRemoved node_modules\nInstalled exact lockfile version ${lock}. Lockfile unchanged.`);
  }
  function reset() {
    setRange("^1.4.2");
    setLock("1.4.2");
    setInstalled("1.4.2");
    setLog(["Lockfile starts at 1.4.2. Change the range and compare npm install with npm ci."]);
    setDid([]);
  }

  return (
    <DemoShell
      kind="semverLock"
      title="SemVer & lockfile lab"
      subtitle="See how a range resolves, how npm ci follows the lockfile, and why a mismatched lockfile is rejected."
    >
      <div className="authoredControlsGrid">
        <label>
          Range in package.json
          <select
            aria-label="Dependency range"
            value={range}
            onChange={(event) => {
              setRange(event.target.value);
              setDid((prev) => [...new Set([...prev, "range:" + event.target.value])]);
            }}
          >
            {RANGES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <div className="authoredStat">
          <small>Versions in this lab</small>
          <span>{VERSIONS.join(", ")}</span>
        </div>
      </div>
      <div className="authoredTwoCol">
        <div className="authoredJsonView">
          <small>package.json</small>
          <pre><code>{`"example-pkg": "${range}"`}</code></pre>
          <p>Satisfied by {matching.length ? matching.join(", ") : "nothing"}. npm install would choose {latest ?? "—"}.</p>
        </div>
        <div className="authoredJsonView">
          <small>package-lock.json</small>
          <pre><code>{`"example-pkg": { "version": "${lock}" }`}</code></pre>
          <p>
            Currently installed: {installed}.{" "}
            {lockInSync ? "Lockfile satisfies the range." : "Lockfile is out of sync with the range."}
          </p>
        </div>
      </div>
      <div className="authoredChips">
        <button type="button" className="primary" onClick={install}>
          npm install
        </button>
        <button type="button" className="sub" onClick={ci}>
          npm ci
        </button>
        <button type="button" className="sub" onClick={reset}>
          <RotateCcw size={13} aria-hidden="true" /> Reset lab
        </button>
      </div>
      <div className="authoredTerminalOut" role="log" aria-label="SemVer lab output">
        {log.map((line, index) => (
          <pre key={index}>{line}</pre>
        ))}
      </div>
      <MissionList
        items={[
          { label: "Compare npm install with npm ci", done: did.includes("install") && did.includes("ci") },
          { label: "Make the lockfile out of sync, then see npm ci reject it", done: !lockInSync },
          { label: "Inspect the ^0.2.3 range", done: did.includes("range:^0.2.3") },
        ]}
      />
    </DemoShell>
  );
}
