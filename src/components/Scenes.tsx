import { Plate } from "./illustrations/Plate";
import { useId } from "react";
import { course } from "../content/course";
import { flows } from "../content/builds";
import { projects, byId, lessonCode, type Lesson } from "../content/catalog";
import { LessonIllustration } from "./illustrations/LessonIllustration";
const colors = [
  "#a997ff",
  "#60d5fa",
  "#ffa885",
  "#fcd565",
  "#f996bd",
  "#56e4c0",
];
const nights = [
  "#3e337b",
  "#15486e",
  "#693747",
  "#624027",
  "#62294d",
  "#144951",
];
const names = [
  "Today",
  "Forecast",
  "Sign in",
  "Notebook",
  "Watchlist",
  "Studio chat",
];
const ink = "#242444",
  paper = "#f9f9ff",
  soft = "#e4e6f5";
function box(x: number, y: number, w: number, h: number, c: string, r = 4) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />;
}
function dot(x: number, y: number, r: number, c: string) {
  return <circle cx={x} cy={y} r={r} fill={c} />;
}
function txt(x: number, y: number, s: string, size = 9, c = ink) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontFamily="Inter Variable, sans-serif"
      fontWeight={700}
      fill={c}
    >
      {s}
    </text>
  );
}
function Portrait({ accent: a }: { accent: string }) {
  return (
    <g>
      <path
        fill="#131632"
        d="M2 186Q6 118 40 110Q27 92 37 74C19 62 36 39 52 48C65 23 105 36 105 62L84 111L102 183Z"
      />
      <path fill="#f19170" d="M54 84L76 79L81 119L49 122Z" />
      <path
        fill="#ffba8e"
        d="M55 76Q50 59 73 51Q75 70 99 66L104 81L99 82Q98 112 78 104L60 94Q43 94 47 82Q48 76 55 76Z"
      />
      <path
        d="M83 92q6 4 9-1M80 73h7"
        fill="none"
        stroke={ink}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {dot(86, 79, 2, ink)}
      {dot(73, 87, 4, "#f0957c")}
      <path d="M49 73Q53 31 93 55" stroke={a} strokeWidth={5} fill="none" />
      {box(39, 67, 20, 30, a, 9)}
      {box(39, 72, 11, 20, paper, 5)}
      <path
        fill={a}
        d="M16 186L23 132Q25 116 50 110Q69 123 80 110Q102 111 117 185Z"
      />
      <path fill="#57438e" opacity=".42" d="M49 136L78 169L91 182H44Z" />
      <path fill="#ffba8e" d="M37 172H88Q111 157 121 173H135V184H42Z" />
      <path
        fill="#e6e5ff"
        d="M90 177L107 124Q108 121 113 121H177L157 184H66L66 177Z"
      />
      {dot(133, 152, 6, "#9689ed")}
      <path stroke={ink} strokeWidth={7} strokeLinecap="round" d="M8 187H181" />
    </g>
  );
}
function Screen({ p, step }: { p: number; step: number }) {
  const a = colors[p];
  return (
    <g>
      {box(-4, -4, 126, 206, "#11142c", 18)}
      {box(0, 0, 118, 198, paper, 15)}
      {box(42, 5, 34, 5, ink, 3)}
      {txt(10, 29, names[p], 13)}
      {p === 0 ? (
        <>
          {box(9, 40, 100, 20, soft)}
          {txt(14, 53, "New task…", 8)}
          {dot(98, 50, 7, a)}
          {txt(95, 53, "+")}
          {["Read the docs", "Try a hook", "Ship a demo"].map((s, i) => (
            <g key={s}>
              {box(9, 71 + i * 30, 100, 25, i === 0 ? a : soft)}
              {dot(20, 83 + i * 30, 5, i === 0 ? ink : paper)}
              {txt(30, 86 + i * 30, s, 8)}
            </g>
          ))}
          {box(10, 172, 98, 6, soft)}
          {box(10, 172, step >= 2 ? 70 : 34, 6, "#7756ef")}
        </>
      ) : p === 1 ? (
        <>
          {box(9, 40, 100, 20, soft)}
          {txt(16, 53, "Cairo", 9)}
          {box(9, 67, 100, 85, "#4549a5", 10)}
          {dot(66, 93, 16, "#ffda72")}
          {dot(46, 100, 10, paper)}
          {dot(57, 104, 8, paper)}
          {box(31, 101, 36, 11, paper, 6)}
          {txt(36, 140, "25°", 26, paper)}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {box(9 + 35 * i, 158, 29, 24, soft)}
              {txt(16 + 35 * i, 173, ["24°", "27°", "22°"][i], 9)}
            </g>
          ))}
        </>
      ) : p === 2 ? (
        <>
          {dot(59, 60, 24, "#ffe3ce")}
          {dot(59, 55, 8, "#d76950")}
          <path d="M45 75q14-23 28 0" fill="#d76950" />
          {box(9, 91, 100, 21, soft)}
          {txt(15, 104, "Alex")}
          {box(9, 118, 100, 21, soft)}
          {txt(15, 132, "• • • •")}
          {box(9, 149, 100, 25, a, 9)}
          {txt(36, 165, step >= 2 ? "Welcome" : "Sign in")}
        </>
      ) : p === 3 ? (
        <>
          {box(9, 39, 100, 20, soft)}
          {txt(15, 52, "Search notes", 8)}
          {["Ideas", "Reading list", "This week"].map((s, i) => (
            <g key={s}>
              {box(9, 66 + 40 * i, 100, 35, [a, "#c4bcff", "#acedd6"][i], 6)}
              {txt(15, 80 + 40 * i, s)}
              {box(15, 87 + 40 * i, 54 + 8 * i, 3, ink)}
            </g>
          ))}
        </>
      ) : p === 4 ? (
        <>
          {box(9, 40, 100, 86, "#33284f", 9)}
          {dot(73, 68, 17, "#ffbb7e")}
          <path fill="#926fe1" d="M9 103L37 64L65 88L84 76L109 103Z" />
          {txt(16, 117, "Quiet Sky", 11, paper)}
          {[0, 1].map((i) => (
            <g key={i}>
              {box(9 + 52 * i, 134, 48, 46, i ? a : "#77ccd6")}
              {dot(33 + 52 * i, 156, 13, ink)}
              <path d={`M${30 + 52 * i} 149v14l10-7Z`} fill={paper} />
            </g>
          ))}
        </>
      ) : (
        <>
          {box(30, 42, 80, 24, soft, 11)}
          {txt(40, 57, "Build an app?", 8)}
          {dot(16, 82, 8, "#168168")}
          {txt(12, 85, "✦", 10, paper)}
          {txt(29, 85, "Let’s start with", 8)}
          {txt(29, 97, "a component.", 8)}
          {box(26, 106, 80, 32, ink)}
          {txt(33, 119, "<View>", 8, a)}
          {txt(41, 131, "<Text />", 8, paper)}
          {box(8, 154, 102, 30, soft, 15)}
          {txt(17, 173, step === 3 ? "Clear chat" : "Message", 8)}
          {dot(96, 169, 10, ink)}
          {txt(92, 173, "↑", 12, paper)}
        </>
      )}
      {step >= 0 && (
        <rect
          x={6}
          y={
            [
              [37, 68, 98, 128, 165],
              [64, 37, 155, 64],
              [88, 115, 145, 35],
              [36, 63, 36, 103],
              [38, 133, 38, 133],
              [39, 151, 72, 151],
            ][p][step]
          }
          width={106}
          height={
            [
              [26, 31, 31, 31, 20],
              [91, 26, 31, 91],
              [27, 27, 32, 51],
              [26, 41, 26, 41],
              [90, 49, 90, 49],
              [31, 36, 69, 36],
            ][p][step]
          }
          rx={8}
          stroke="#7355dc"
          strokeDasharray="4 3"
          strokeWidth={2}
          fill="none"
        />
      )}
    </g>
  );
}
const pages: Record<string, [number, string, string]> = {
  assistant: [
    5,
    "Native Assistant",
    "Search the local library for a lesson or project.",
  ],
  profile: [0, "Your progress", "Review your course and bookmarks."],
  settings: [2, "Preferences", "Theme, translations and backup."],
  overview: [
    5,
    "Inspect props",
    "Explore component properties with an interactive example.",
  ],
  roadmap: [
    0,
    "Follow the path",
    "Choose a concept to see what to learn first and where to go next.",
  ],
  library: [
    3,
    "Browse the course",
    "Find a lesson, run the starter and check your understanding.",
  ],
  visual: [
    4,
    "Explore a concept",
    "Change an input and follow its effect on the output.",
  ],
  api: [
    1,
    "Trace a request",
    "Send a mock request and test how the interface handles each response.",
  ],
  anatomy: [
    2,
    "Inspect props",
    "Select a property, inspect an example and compare its values.",
  ],
  toolkit: [
    5,
    "Developer tools",
    "Look up a component, repair a bug or explore project files.",
  ],
  challenges: [
    3,
    "Practice today",
    "Solve a daily question and track your milestones.",
  ],
  saved: [
    4,
    "Your collection",
    "Return to bookmarked lessons and pick up your notes.",
  ],
  projects: [
    0,
    "Build a working app",
    "Plan the layout, run the code and test each checkpoint.",
  ],
};
const words: Record<string, string[]> = {
  assistant: ["Ask", "Search", "Learn"],
  profile: ["Learn", "Practice", "Save"],
  settings: ["Theme", "Language", "Backup"],
  roadmap: ["Start", "Learn", "Build"],
  library: ["JavaScript", "React", "Styling"],
  visual: ["Input", "Function", "Output"],
  api: ["GET /city", "200 OK", "JSON"],
  anatomy: ["Text", "Input", "Button"],
  toolkit: ["Props", "Debug", "Files"],
  challenges: ["Read", "Solve", "Review"],
  saved: ["Saved", "Notes", "Resume"],
  overview: ["Text", "Input", "Button"],
  projects: ["Plan", "Code", "Test"],
};
export function Scene({
  p = 0,
  step = -1,
  section,
  lesson,
  phase = 0,
}: {
  phase?: number;
  p?: number;
  step?: number;
  section?: string;
  lesson?: number | Lesson;
}) {
  const key = useId();
  if (lesson !== undefined && !section) {
    const resolved = typeof lesson === "number" ? byId(lesson) : lesson;
    return resolved ? <LessonIllustration lesson={resolved} group={p} /> : null;
  }
  const legacyLessonId = typeof lesson === "number" ? lesson : undefined;
  const page = section && pages[section],
    isLesson = legacyLessonId !== undefined;
  if (page) p = page[0];
  const a = colors[p],
    n = nights[p];
  const sample = course.find((r) => r.id === legacyLessonId);
  const basics = [
    "",
    "const price|let count|price * count",
    "double|return n * 2|double(4)",
    "Cairo|Riyadh|Dubai",
    "user|name|city",
    "[1,2,3]|map|[2,4,6]",
    "Promise|await|Resolve",
    "name|: string|Type check",
    "Greeting|JSX|Render",
    "Hello|props.name|Text",
    "count|setCount|Render",
    "Effect|Cleanup|Repeat",
    "View|Text|Layout",
    "value|onChangeText|setValue",
    "Pressable|onPress|Toggle",
    "data|renderItem|FlatList",
    "Direction|Justify|Align",
    "Margin|Border|Padding",
    "Width|Height|Radius",
    "fetch|response.ok|json()",
    "Loading|Empty|Error",
    "Start|Test|Increment",
    "Home|Details|Back",
    "Encode|Store|Restore",
    "Service|Format|View",
  ];
  const brief = (s: string) => (s.length > 15 ? s.slice(0, 14) + "…" : s);
  const labels = sample
    ? [brief(sample.cases[0].input), brief(sample.expression), "Predict output"]
    : legacyLessonId !== undefined
      ? basics[legacyLessonId].split("|")
      : section
        ? words[section]
        : [];
  const title = page
    ? page[1]
    : isLesson
      ? (byId(legacyLessonId!)?.group ?? "") +
        " · " +
        lessonCode(byId(legacyLessonId!)!)
      : projects[p].name;
  return (
    <svg
      className="scene"
      role="img"
      aria-label={title + " illustration"}
      viewBox="0 0 410 226"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={key} x2="1" y2=".6">
          <stop stopColor={n} />
          <stop offset="1" stopColor="#19192d" />
        </linearGradient>
      </defs>
      {box(0, 0, 410, 226, `url(#${key})`, 0)}
      <Plate w={410} h={226} tone={a} />
      <circle cx="230" cy="110" r="102" fill={a} opacity=".13" />
      <ellipse
        cx="210"
        cy="120"
        rx="184"
        ry="69"
        transform="rotate(-16 210 120)"
        fill="none"
        stroke={a}
        opacity=".38"
        strokeDasharray="5 6"
      />
      {[
        [28, 36],
        [144, 29],
        [369, 128],
        [328, 40],
        [186, 159],
        [48, 119],
        [160, 199],
      ].map(([x, y], i) => (
        <path
          key={i}
          fill={i % 2 ? a : paper}
          transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 1 : 0.6})`}
          d="M0 -9Q0 0 9 0Q0 0 0 9Q0 0 -9 0Q0 0 0 -9"
        />
      ))}
      <g transform="translate(5 9)" className="motifArt">
        <Motif
          kind={
            section ||
            (isLesson
              ? ["visual", "library", "overview", "anatomy", "toolkit", "api"][
                  p
                ]
              : projects[p].id)
          }
          a={a}
        />
      </g>
      {section || isLesson ? (
        <g transform="translate(156 43)">
          {box(0, 0, 206, 141, ink, 12)}
          {box(3, 3, 200, 135, paper, 10)}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {dot(15 + i * 10, 14, 3, ["#ff9589", "#ffd15b", "#4ac4a1"][i])}
            </g>
          ))}
          {txt(12, 38, title, 11)}
          {labels.map((s, i) => (
            <g key={i}>
              {box(
                12,
                48 + i * 28,
                105,
                23,
                i === (legacyLessonId || 0) % 3 ? a : soft,
              )}
              {txt(20, 63 + i * 28, s, 10)}
            </g>
          ))}
          <g transform="translate(124 -9) scale(.8)">
            <Screen p={p} step={-1} />
          </g>
        </g>
      ) : (
        <g transform="translate(203 14)">
          <Screen p={p} step={step} />
        </g>
      )}
      {step >= 0 && (
        <g key={phase} className="flowtag" transform="translate(18 185)">
          {box(0, 0, 161, 31, paper, 12)}
          {dot(16, 15, 10, a)}
          {txt(13, 19, String(phase + 1), 11)}
          {txt(33, 19, flows[p][step].split("|")[phase], 12)}
        </g>
      )}
      <g
        transform={
          section || isLesson
            ? "translate(359 40) rotate(9) scale(.78)"
            : "translate(340 58) rotate(9)"
        }
      >
        {box(-5, -7, 57, 47, a, 11)}
        {txt(
          2,
          23,
          section === "api"
            ? "{}"
            : isLesson
              ? lessonCode(byId(legacyLessonId!)!).split("L").pop()!
              : "</>",
          20,
        )}
      </g>
      <g transform="translate(362 165) rotate(-8) scale(.78)">
        {box(0, 0, 48, 39, paper, 10)}
        <path
          d="M12 19l8 8 16-17"
          stroke="#218268"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
export function Banner({ section }: { section: string }) {
  const page = pages[section];
  if (!page) return null;
  return (
    <div className="illustrated panel">
      <div>
        <strong>{page[1]}</strong>
        <p>{page[2]}</p>
        {section === "overview" && (
          <a href="#anatomy" className="link">
            Open component anatomy →
          </a>
        )}
      </div>
      <Scene section={section} />
    </div>
  );
}

// A different full-size motif on each page keeps the artwork legible on small screens.
function Motif({ kind, a }: { kind: string; a: string }) {
  const white = paper,
    purple = "#6451b1",
    yellow = "#ffd274",
    sea = "#63d7be";
  if (kind === "roadmap")
    return (
      <g>
        <path
          d="M14 71L61 45L115 70L163 42V162L115 190L61 164L14 191Z"
          fill={white}
        />
        <path d="M61 45L115 70V190L61 164Z" fill="#c4bfee" />
        <path
          d="M29 149Q59 74 92 131T144 92"
          fill="none"
          stroke={purple}
          strokeDasharray="6 5"
          strokeWidth={4}
        />
        {dot(29, 149, 9, sea)}
        <path d="M144 109Q91 51 144 43Q194 52 144 109" fill="#ff9772" />
        {dot(144, 66, 10, white)}
      </g>
    );
  if (kind === "library" || kind === "saved")
    return (
      <g transform="rotate(-9 85 105)">
        {[yellow, sea, a].map((c, i) => (
          <g key={i} transform={`translate(${(i % 2) * 12} ${-i * 32})`}>
            {box(18, 149, 140, 35, c, 10)}
            {box(37, 155, 121, 22, white, 6)}
            {box(41, 164, 109, 3, soft)}
          </g>
        ))}
        <path
          d="M51 85V19H125V85L88 60Z"
          fill={kind === "saved" ? "#ff93ad" : purple}
        />
        <path d="M74 40l9 9 18-20" fill="none" stroke={white} strokeWidth={6} />
      </g>
    );
  if (kind === "api")
    return (
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(19 ${73 + i * 38})`}>
            {box(0, 0, 135, 33, i === 1 ? a : white, 7)}
            {dot(17, 16, 6, purple)}
            {dot(33, 16, 5, sea)}
            {box(88, 13, 35, 6, ink)}
          </g>
        ))}
        {dot(75, 48, 27, a)}
        {dot(50, 57, 20, a)}
        {dot(103, 56, 19, a)}
        {box(33, 52, 86, 25, a, 11)}
        <path
          d="M61 65V41L50 51M90 43V65L100 55"
          stroke={ink}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
      </g>
    );
  if (kind === "challenges")
    return (
      <g>
        <path
          d="M48 56H15Q22 117 78 109M119 56H155Q149 117 95 109"
          fill="none"
          stroke={yellow}
          strokeWidth={10}
        />
        <path
          d="M39 36H131Q127 120 94 126L98 152H118V168H52V152H72L76 126Q42 119 39 36"
          fill={a}
        />
        {box(35, 162, 104, 21, ink)}
        <path
          fill={paper}
          d="M85 51L93 70L113 72L98 86L103 106L85 96L67 106L72 86L57 72L77 70Z"
        />
      </g>
    );
  if (kind === "anatomy" || kind === "toolkit")
    return (
      <g transform="rotate(-8 90 105)">
        {[purple, sea, white].map((c, i) => (
          <path
            key={i}
            fill={c}
            transform={`translate(0 ${-i * 34})`}
            d="M12 144L84 105L158 144L84 184Z"
          />
        ))}
        <path
          fill={a}
          stroke={ink}
          strokeWidth="4"
          d="M86 78L100 154L113 136L135 164L148 154L128 126L152 119Z"
        />
      </g>
    );
  if (kind === "visual")
    return (
      <g>
        <path
          d="M63 36H108M70 37V87L26 159Q18 179 44 179H131Q154 179 144 158L101 87V37"
          stroke={paper}
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M57 121Q76 112 115 123L139 162Q142 171 134 171H38Q30 171 36 161Z"
          fill={a}
        />
        {dot(86, 108, 9, sea)}
        {dot(78, 146, 10, paper)}
        {dot(116, 157, 6, purple)}
        {dot(109, 14, 7, sea)}
      </g>
    );
  if (kind === "movies")
    return (
      <g transform="rotate(-8 85 103)">
        {box(17, 72, 142, 105, ink, 8)}
        {box(17, 72, 142, 22, white)}
        <g transform="rotate(-13 17 72)">
          {box(17, 48, 142, 21, a)}
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${32 + 33 * i} 48l-13 21h16l13-21Z`}
              fill={ink}
            />
          ))}
        </g>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${22 + 33 * i} 72l12 22h16l-12-22Z`} fill={ink} />
        ))}
        <path fill={a} d="M72 110V159L116 135Z" />
      </g>
    );
  if (kind === "login")
    return (
      <g>
        <path
          d="M47 100V70C47 18 127 18 127 70V100"
          fill="none"
          stroke={soft}
          strokeWidth="17"
        />
        {box(21, 81, 132, 101, a, 19)}
        {dot(87, 120, 15, ink)}
        {box(80, 120, 14, 37, ink)}
        {dot(137, 167, 24, sea)}
        <path d="M125 166l9 9 15-17" fill="none" stroke={ink} strokeWidth={5} />
      </g>
    );
  if (kind === "weather")
    return (
      <g>
        {dot(73, 82, 44, yellow)}
        {Array.from({ length: 10 }, (_, j) => (
          <path
            key={j}
            transform={`rotate(${j * 36} 73 82)`}
            stroke={yellow}
            strokeWidth="6"
            strokeLinecap="round"
            d="M73 25v-8"
          />
        ))}
        {dot(95, 120, 41, white)}
        {dot(53, 130, 28, white)}
        {dot(134, 132, 26, white)}
        {box(40, 118, 110, 40, white, 16)}
        {[0, 1, 2].map((j) => (
          <path
            key={j}
            stroke={a}
            strokeWidth="9"
            strokeLinecap="round"
            d={`M${59 + 32 * j} 170l-8 13`}
          />
        ))}
      </g>
    );
  if (kind === "notes" || kind === "todo")
    return (
      <g transform="rotate(-10 85 103)">
        {box(28, 31, 119, 158, a, 12)}
        {box(37, 42, 102, 138, white, 6)}
        {box(59, 22, 58, 31, ink, 10)}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(49 ${69 + 33 * i})`}>
            {box(0, 0, 18, 18, i === 0 ? sea : soft)}
            {box(27, 6, i === 2 ? 33 : 50, 6, purple)}
          </g>
        ))}
        <path fill="#ff9b66" d="M103 157l51-74 15 11-51 74-22 10Z" />
        <path fill={ink} d="M103 157l15 11-22 10Z" />
      </g>
    );
  return <Portrait accent={a} />;
}
