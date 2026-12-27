import { useState } from "react";
import { Smartphone } from "lucide-react";
import { DemoShell, MissionList } from "./DemoShell";

/* ------------------------------------------------------------------ */
/* Development vs production mode switcher                             */
/* ------------------------------------------------------------------ */
export function BuildModesDemo() {
  const [mode, setMode] = useState<"dev" | "prod">("dev");
  const [seen, setSeen] = useState<string[]>(["dev"]);
  const [built, setBuilt] = useState(false);
  const isDev = mode === "dev";

  function pick(next: "dev" | "prod") {
    setMode(next);
    setSeen((prev) => [...new Set([...prev, next])]);
    if (next === "dev") setBuilt(false);
  }

  const rows = [
    ["JavaScript source", isDev ? "Served live by Metro (port 8081)" : "Embedded minified bundle / Hermes bytecode"],
    ["__DEV__", isDev ? "true" : "false"],
    ["Fast Refresh & dev menu", isDev ? "Enabled" : "Disabled"],
    ["Warnings and redboxes", isDev ? "Yellow / red overlays" : "Hidden from users"],
    ["console.log", isDev ? "Visible in Metro / logcat" : "Stripped or invisible"],
    ["Signing", isDev ? "Debug keystore" : "Release keystore"],
    ["Store submission", isDev ? "Not suitable" : "Signed AAB for a release track"],
  ];

  return (
    <DemoShell
      kind="buildModes"
      title="Development vs production build switch"
      subtitle="Flip the build mode to see what changes inside the app, what disappears and what must be verified before shipping."
    >
      <div className="segments" role="group" aria-label="Build mode">
        <button
          type="button"
          aria-pressed={mode === "dev"}
          className={mode === "dev" ? "selected" : "sub"}
          onClick={() => pick("dev")}
        >
          Development
        </button>
        <button
          type="button"
          aria-pressed={mode === "prod"}
          className={mode === "prod" ? "selected" : "sub"}
          onClick={() => pick("prod")}
        >
          Production
        </button>
      </div>

      <div className="authoredPhoneMock" data-mode={mode} aria-label="Simulated app screen">
        <div className="authoredPhoneTop">
          <Smartphone size={15} aria-hidden="true" />
          <span>Recipe App · {isDev ? "development" : "production"}</span>
        </div>
        {isDev && (
          <div className="authoredDevBanner" role="status">
            Warning: Each child in a list should have a unique “key” prop.
          </div>
        )}
        <div className="authoredPhoneBody">
          <strong>Mode: {isDev ? "development" : "production"}</strong>
          <p>
            {isDev
              ? "Loaded from Metro. Edit a file and Fast Refresh updates this screen."
              : "Loaded from the embedded release bundle. Metro is not required."}
          </p>
          <span className={"tag " + (isDev ? "warn" : "ok")}>
            __DEV__ = {String(isDev)}
          </span>
        </div>
        {isDev && (
          <div className="authoredDevBanner subtle">Developer menu available · shake device or press m</div>
        )}
      </div>

      <table className="authoredTable">
        <thead>
          <tr>
            <th scope="col">Property</th>
            <th scope="col">{isDev ? "Development" : "Production"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <td>{label}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex wrap">
        <button
          type="button"
          className="primary"
          disabled={isDev}
          onClick={() => setBuilt(true)}
        >
          Simulate production AAB build
        </button>
        {built && (
          <span className="tag ok" role="status">
            Signed AAB ready · versionCode must increase on every upload
          </span>
        )}
      </div>

      <MissionList
        items={[
          { label: "Inspect both build modes", done: seen.includes("dev") && seen.includes("prod") },
          { label: "Confirm __DEV__ changes between modes", done: seen.includes("dev") && seen.includes("prod") },
          { label: "Simulate a production build in Production mode", done: built },
        ]}
      />
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* Official documentation triage                                       */
/* ------------------------------------------------------------------ */
type DocStep = {
  id: string;
  title: string;
  scenario: string;
  options: { label: string; correct?: boolean; feedback: string }[];
};

const docSteps: DocStep[] = [
  {
    id: "query",
    title: "1. Choose a precise search query",
    scenario:
      'Your Expo Router app fails to bundle with: Unable to resolve module expo-router from app/_layout.tsx. Installed versions: expo 54.x, expo-router 6.x.',
    options: [
      { label: '"app broken expo"', feedback: "Too vague. It will return generic setup videos and unrelated errors." },
      {
        label: '"Unable to resolve module expo-router" expo-router 6',
        correct: true,
        feedback: "Strong query: exact error in quotes, package name and installed major version. This surfaces the matching official troubleshooting section.",
      },
      { label: '"how to code react native"', feedback: "That is a learning query, not a debugging query. It cannot identify this error." },
    ],
  },
  {
    id: "source",
    title: "2. Pick the most authoritative result",
    scenario: "Search results show four pages. Which do you open first?",
    options: [
      { label: "A 2019 blog post about expo-cli", feedback: "Outdated: expo-cli is legacy and Expo Router did not exist in that form in 2019." },
      {
        label: "Official Expo Router docs page for SDK 54 (matching your version selector)",
        correct: true,
        feedback: "Primary source for the exact installed SDK. Check its setup section and install command before reading comments elsewhere.",
      },
      { label: "An AI answer with no links or version number", feedback: "Useful only as a hint. Without a source or version it cannot be trusted; verify against official docs." },
    ],
  },
  {
    id: "version",
    title: "3. Check version compatibility",
    scenario:
      "The docs page you opened is for SDK 54, but your package.json shows expo ~54.0.0 and expo-router was installed with plain npm at a version doctor flags as mismatched. What do you do?",
    options: [
      { label: "Run npm install everything@latest and ignore doctor", feedback: "Dangerous. Blind upgrades break native compatibility and exceed the SDK's tested range." },
      {
        label: "Stay on SDK 54 docs and run npx expo install expo-router (then expo-doctor)",
        correct: true,
        feedback: "Correct. Match the docs version to the project SDK and let Expo pick the compatible package version.",
      },
      { label: "Upgrade the whole Expo SDK immediately", feedback: "An SDK upgrade is planned work with native changes; it is not the first response to one mismatched package." },
    ],
  },
  {
    id: "repro",
    title: "4. Build the minimal reproduction",
    scenario: "You want to confirm the issue and share it if it persists. What is the best reproduction?",
    options: [
      { label: "Zip your entire app and say “it does not work”", feedback: "Too much noise. Nobody can tell which part causes the failure." },
      {
        label: "A fresh project with app/_layout.tsx, app/index.tsx, the expo-router import, exact versions and steps",
        correct: true,
        feedback: "Correct. One minimal route tree plus exact versions and commands isolates the problem and is easy to verify.",
      },
      { label: "A screenshot of the red error only", feedback: "Missing code, package.json versions and steps, so nobody can reproduce it." },
    ],
  },
];

export function DocsResearchDemo() {
  const [stepIndex, setStepIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [attempts, setAttempts] = useState<Record<string, number[]>>({});
  const [finished, setFinished] = useState(false);
  const step = docSteps[stepIndex];
  const selection = picked === null ? null : step.options[picked];
  const isCorrect = !!selection?.correct;

  function choose(index: number) {
    setPicked(index);
    setAttempts((prev) => ({
      ...prev,
      [step.id]: [...new Set([...(prev[step.id] ?? []), index])],
    }));
  }
  function next() {
    if (stepIndex + 1 >= docSteps.length) setFinished(true);
    else {
      setStepIndex((value) => value + 1);
      setPicked(null);
    }
  }
  function restart() {
    setStepIndex(0);
    setPicked(null);
    setFinished(false);
  }

  const allCorrect = docSteps.every((item) =>
    item.options.some((option, index) => option.correct && attempts[item.id]?.includes(index)),
  );

  return (
    <DemoShell
      kind="docsResearch"
      title="Documentation triage lab"
      subtitle="Make four research decisions for a real Expo Router error and see why each choice is stronger or weaker."
    >
      <div className="authoredProgressDots" aria-label="Research step progress">
        {docSteps.map((item, index) => (
          <span
            key={item.id}
            className={
              "authoredDot" +
              (index === stepIndex && !finished ? " current" : "") +
              (attempts[item.id]?.some((pick) => item.options[pick]?.correct) ? " done" : "")
            }
          >
            {index + 1}
          </span>
        ))}
      </div>

      {finished ? (
        <div className="authoredResultBox" role="status">
          <strong>Research walkthrough complete</strong>
          <p>
            You chose a precise query, preferred versioned official docs, aligned package versions with the SDK and produced a minimal reproduction. Repeat the lab to try the weaker options and read their feedback.
          </p>
          <button type="button" className="sub" onClick={restart}>
            Restart triage
          </button>
        </div>
      ) : (
        <div className="stack authoredDocStep" key={step.id}>
          <div>
            <small>{step.title}</small>
            <p>{step.scenario}</p>
          </div>
          <div className="stack">
            {step.options.map((option, index) => {
              const chosen = picked === index;
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={chosen}
                  className={
                    chosen
                      ? "selected answer" + (option.correct ? " answerCorrect" : " answerWrong")
                      : "sub answer"
                  }
                  onClick={() => choose(index)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {selection && (
            <p role="status" className={selection.correct ? "success" : "practiceMessage"}>
              {isCorrect ? "Correct choice. " : "Not the best choice. "}
              {selection.feedback}
            </p>
          )}
          <div className="flex wrap">
            <button type="button" className="primary" disabled={!isCorrect} onClick={next}>
              {stepIndex + 1 === docSteps.length ? "Finish walkthrough" : "Next decision"}
            </button>
            <button type="button" className="sub" onClick={restart}>
              Start over
            </button>
          </div>
        </div>
      )}

      <MissionList
        items={docSteps.map((item) => ({
          label: "Decide: " + item.title.replace(/^\d+\.\s*/, ""),
          done: item.options.some(
            (option, index) => option.correct && attempts[item.id]?.includes(index),
          ),
        }))}
      />
      {allCorrect && (
        <small className="success" role="status">
          All four triage decisions made correctly.
        </small>
      )}
    </DemoShell>
  );
}
