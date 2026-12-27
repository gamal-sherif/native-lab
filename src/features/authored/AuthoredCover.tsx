import { Plate } from "../../components/illustrations/Plate";
import { useId } from "react";

/**
 * Topic-specific cover illustrations for authored lessons. Each cover is a
 * lightweight 16:9 inline SVG drawn with the app's existing palette so it stays
 * sharp offline. Lesson titles stay in HTML below the illustration instead of
 * covering the diagram.
 */
export function AuthoredCoverArt({
  kind,
  title,
  className = "authoredCoverArt",
  decorative = false,
}: {
  kind: string;
  title: string;
  className?: string;
  decorative?: boolean;
}) {
  const tone = ["#9b8cff", "#4ccefc", "#6ef6cb", "#ffb064", "#fb87c1"][
    Array.from(kind).reduce((sum, k) => sum + k.charCodeAt(0), 0) % 5
  ];
  const gradientId = useId().replace(/:/g, "");
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": title + " cover illustration" };
  return (
    <svg
      className={className}
      viewBox="0 0 560 315"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      data-illustration="authored"
      {...a11y}
    >
      {!decorative && <title>{`${title} cover illustration`}</title>}
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tone} stopOpacity=".52" />
          <stop offset="55%" stopColor="#171e39" />
          <stop offset="100%" stopColor="#27254b" />
        </linearGradient>
      </defs>
      <rect width="560" height="315" fill={`url(#${gradientId})`} />
      <Plate w={560} h={315} tone={tone} />
      <g className="diagramSubject">
        <g transform="translate(0 37.5)">{art(kind)}</g>
      </g>
    </svg>
  );
}

export function AuthoredCover({
  kind,
  title,
}: {
  kind: string;
  title: string;
}) {
  return (
    <figure className="authoredCover" data-cover={kind}>
      <AuthoredCoverArt kind={kind} title={title} />
      <figcaption className="authoredCoverCaption">
        <span>Concept diagram</span>
        <strong>{title}</strong>
      </figcaption>
    </figure>
  );
}

function art(kind: string) {
  switch (kind) {
    case "terminal":
      return (
        <g>
          <rect
            x="58"
            y="36"
            width="404"
            height="170"
            rx="12"
            fill="#0b1226"
            stroke="#9b8dff"
          />
          <circle cx="82" cy="58" r="5" fill="#ed747e" />
          <circle cx="100" cy="58" r="5" fill="#e5b95a" />
          <circle cx="118" cy="58" r="5" fill="#34b692" />
          <text
            x="86"
            y="98"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="13"
          >
            {"C:\\Users\\you\\native-lab-projects>"}
          </text>
          <text
            x="86"
            y="126"
            fill="#e8e6ff"
            fontFamily="monospace"
            fontSize="15"
          >
            mkdir mobile-lab
          </text>
          <text
            x="86"
            y="152"
            fill="#e8e6ff"
            fontFamily="monospace"
            fontSize="15"
          >
            cd mobile-lab
          </text>
          <text
            x="86"
            y="178"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="15"
          >
            cd
          </text>
          <rect
            x="404"
            y="86"
            width="126"
            height="98"
            rx="10"
            fill="#1c1a35"
            stroke="#34b69266"
          />
          <text
            x="424"
            y="112"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="12"
          >
            EXIT CODE
          </text>
          <text
            x="450"
            y="162"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="38"
          >
            0
          </text>
        </g>
      );
    case "toolchain":
      return (
        <g>
          {[
            ["Node LTS", 70, "#56e4c0"],
            ["npm", 210, "#ed747e"],
            ["npx expo", 350, "#ad99ff"],
          ].map(([label, x, color]) => (
            <g key={String(label)}>
              <rect
                x={Number(x)}
                y="72"
                width="128"
                height="96"
                rx="16"
                fill="#191b2c"
                stroke={String(color)}
                strokeWidth="2"
              />
              <circle
                cx={Number(x) + 64}
                cy="110"
                r="22"
                fill={String(color) + "22"}
                stroke={String(color)}
              />
              <text
                x={Number(x) + 64}
                y="116"
                textAnchor="middle"
                fill={String(color)}
                fontFamily="monospace"
                fontSize="18"
              >
                ✓
              </text>
              <text
                x={Number(x) + 64}
                y="152"
                textAnchor="middle"
                fill="#f3f3fa"
                fontFamily="monospace"
                fontSize="13"
              >
                {label}
              </text>
            </g>
          ))}
          <path
            d="M198 120 H210 M338 120 H350"
            stroke="#a3a4b6"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <text
            x="280"
            y="200"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="12"
          >
            version → verify → doctor
          </text>
        </g>
      );
    case "git":
    case "branchPr":
      return (
        <g
          fontFamily="monospace"
          textAnchor="middle"
          transform="translate(0 48)"
        >
          <text x="30" y="62" fill="#a3a4b6" fontSize="13" textAnchor="start">
            main
          </text>
          <text x="30" y="170" fill="#ad99ff" fontSize="13" textAnchor="start">
            feature
          </text>
          <path d="M70 90 H520" fill="none" stroke="#a3a4b6" strokeWidth="4" />
          <path
            d="M175 90 C215 90 210 165 250 165 H350"
            fill="none"
            stroke="#ad99ff"
            strokeWidth="4"
          />
          <path
            d="M350 165 C410 165 405 90 455 90"
            fill="none"
            stroke="#34b692"
            strokeWidth="4"
          />
          {[
            [95, 90, "#a3a4b6", "init", 62],
            [175, 90, "#a3a4b6", "commit", 62],
            [455, 90, "#34b692", "merge", 120],
            [260, 165, "#ad99ff", "new code", 198],
            [345, 165, "#ad99ff", "fix", 198],
            [404, 127, "#e5b95a", "", 0],
          ].map(([x, y, color, label, textY]) => (
            <g key={`${x}-${y}`}>
              <circle
                cx={Number(x)}
                cy={Number(y)}
                r="12"
                fill="#12141f"
                stroke={String(color)}
                strokeWidth="4"
              />
              <text
                x={Number(x)}
                y={Number(textY)}
                fill="#f3f3fa"
                fontSize="14"
              >
                {label}
              </text>
            </g>
          ))}
          <text x="426" y="148" fill="#e5b95a" fontSize="14" textAnchor="start">
            PR review
          </text>
          <rect
            x="392"
            y="18"
            width="132"
            height="34"
            rx="17"
            fill="#13251f"
            stroke="#2c9f82"
          />
          <text x="458" y="40" fill="#56e4c0" fontSize="13">
            main ✓ merged
          </text>
        </g>
      );
    case "package":
      return (
        <g>
          <rect
            x="70"
            y="34"
            width="250"
            height="176"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
          />
          <text
            x="88"
            y="62"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="14"
          >
            package.json
          </text>
          {[
            '"name": "recipe-app"',
            '"private": true',
            '"scripts": { "start": ... }',
            '"dependencies": {',
            '  "expo": "~54.0.0"',
            '  "react-native": "0.81.x"',
            "}",
          ].map((line, i) => (
            <text
              key={i}
              x="88"
              y={88 + i * 17}
              fill={i > 3 ? "#56e4c0" : "#c9c6e6"}
              fontFamily="monospace"
              fontSize="11"
            >
              {line}
            </text>
          ))}
          {[
            ["scripts", 362, 60],
            ["dependencies", 362, 116],
            ["devDependencies", 362, 172],
          ].map(([label, x, y]) => (
            <g key={String(label)}>
              <rect
                x={Number(x)}
                y={Number(y)}
                width="136"
                height="38"
                rx="8"
                fill="#1c1a35"
                stroke="#4d437c"
              />
              <text
                x={Number(x) + 12}
                y={Number(y) + 24}
                fill="#f3f3fa"
                fontFamily="monospace"
                fontSize="12"
              >
                {label}
              </text>
            </g>
          ))}
        </g>
      );
    case "semver":
    case "buildModes":
      return (
        <g>
          <rect
            x="36"
            y="42"
            width="228"
            height="154"
            rx="12"
            fill="#141c29"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="58"
            y="68"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            DEVELOPMENT BUILD
          </text>
          {[
            "Metro + Fast Refresh",
            "Dev client · debug JS",
            "Readable stack traces",
          ].map((line, i) => (
            <g key={line}>
              <circle cx="64" cy={92 + i * 28} r="4" fill="#56e4c0" />
              <text
                x="78"
                y={96 + i * 28}
                fill="#e8e6ff"
                fontFamily="monospace"
                fontSize="11"
              >
                {line}
              </text>
            </g>
          ))}
          <text
            x="58"
            y="180"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            iterate quickly · never ship
          </text>

          <path
            d="M272 120 H292 M284 112 L292 120 L284 128"
            fill="none"
            stroke="#ad99ff"
            strokeWidth="2"
          />

          <rect
            x="300"
            y="42"
            width="228"
            height="154"
            rx="12"
            fill="#1c1b2e"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="322"
            y="68"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            PRODUCTION BUILD
          </text>
          {["Hermes bytecode", "Minified · optimized", "Signed APK / AAB"].map(
            (line, i) => (
              <g key={line}>
                <circle cx="328" cy={92 + i * 28} r="4" fill="#e5b95a" />
                <text
                  x="342"
                  y={96 + i * 28}
                  fill="#e8e6ff"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  {line}
                </text>
              </g>
            ),
          )}
          <text
            x="322"
            y="180"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            verified · profiled · signed
          </text>

          <text
            x="282"
            y="222"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            fast iteration → tested release
          </text>
        </g>
      );
    case "folderTree":
      return (
        <g>
          <rect
            x="52"
            y="34"
            width="208"
            height="176"
            rx="12"
            fill="#12141f"
            stroke="#4d437c"
          />
          {[
            "recipe-app/",
            "  app/",
            "    _layout.tsx",
            "    index.tsx",
            "    (tabs)/",
            "    recipe/[id].tsx",
            "  assets/",
            "  app.json",
          ].map((line, i) => (
            <text
              key={line}
              x={68}
              y={64 + i * 18}
              fill={
                line.includes("tsx")
                  ? "#ad99ff"
                  : line.includes("app/")
                    ? "#56e4c0"
                    : "#d7d5ee"
              }
              fontFamily="monospace"
              fontSize="12"
            >
              {line}
            </text>
          ))}
          <rect
            x="312"
            y="62"
            width="184"
            height="52"
            rx="10"
            fill="#1d1a35"
            stroke="#56e4c0"
          />
          <text
            x="330"
            y="82"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            /recipe/42
          </text>
          <text
            x="330"
            y="100"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            → app/recipe/[id].tsx
          </text>
          <path
            d="M262 114 C290 114 286 88 308 88"
            fill="none"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <text
            x="404"
            y="152"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            file → route → screen
          </text>
        </g>
      );
    case "androidSetup":
      return (
        <g>
          <rect
            x="68"
            y="34"
            width="188"
            height="176"
            rx="12"
            fill="#12141f"
            stroke="#4d437c"
          />
          <text
            x="86"
            y="62"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="13"
          >
            Android SDK
          </text>
          {[
            "Platform",
            "Build-Tools",
            "Platform-Tools",
            "Emulator",
            "System image",
          ].map((line, i) => (
            <g key={line}>
              <rect
                x="84"
                y={76 + i * 24}
                width="156"
                height="18"
                rx="5"
                fill="#1a1c2c"
              />
              <text
                x="94"
                y={89 + i * 24}
                fill="#56e4c0"
                fontFamily="monospace"
                fontSize="10"
              >
                ✓ {line}
              </text>
            </g>
          ))}
          <line
            x1="144"
            y1="34"
            x2="144"
            y2="210"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <circle
            cx="356"
            cy="110"
            r="46"
            fill="#1a2a2e"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <circle cx="340" cy="100" r="5" fill="#56e4c0" />
          <circle cx="372" cy="100" r="5" fill="#56e4c0" />
          <rect x="334" y="122" width="44" height="8" rx="4" fill="#56e4c0" />
          <path
            d="M326 60 L314 44 M386 60 L398 44"
            stroke="#56e4c0"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text
            x="356"
            y="184"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            SDK + AVD ready
          </text>
        </g>
      );
    case "adb":
      return (
        <g>
          <rect
            x="52"
            y="46"
            width="170"
            height="148"
            rx="14"
            fill="#12141f"
            stroke="#ad99ff"
          />
          <text
            x="68"
            y="74"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            $ adb devices
          </text>
          <text
            x="68"
            y="102"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            List of devices
          </text>
          <text
            x="68"
            y="132"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            emulator-5554
          </text>
          <text
            x="168"
            y="132"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            device
          </text>
          <text
            x="68"
            y="158"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="12"
          >
            R5CT1234
          </text>
          <text
            x="158"
            y="158"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="12"
          >
            device
          </text>
          <path
            d="M232 120 H298"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <rect
            x="306"
            y="54"
            width="190"
            height="132"
            rx="18"
            fill="#171a2b"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <rect x="330" y="74" width="142" height="28" rx="6" fill="#0d0f18" />
          <text
            x="340"
            y="93"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            logcat stream
          </text>
          {[118, 134, 150, 166].map((y, i) => (
            <rect
              key={y}
              x="330"
              y={y}
              width={i === 1 ? 118 : 138}
              height="6"
              rx="3"
              fill={i === 1 ? "#ed747e" : "#3a3760"}
            />
          ))}
          <text
            x="406"
            y="210"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            USB / emulator bridge
          </text>
        </g>
      );
    case "docs":
      return (
        <g>
          <rect
            x="64"
            y="34"
            width="174"
            height="172"
            rx="10"
            fill="#f1efff"
            opacity="0.94"
          />
          <rect x="82" y="54" width="102" height="14" rx="4" fill="#ad99ff" />
          {[84, 102, 120, 138, 156, 174].map((y, i) => (
            <rect
              key={y}
              x="82"
              y={y}
              width={i % 3 === 0 ? 118 : 138}
              height="7"
              rx="3"
              fill="#b9b6d8"
            />
          ))}
          <rect
            x="254"
            y="52"
            width="250"
            height="46"
            rx="23"
            fill="#12141f"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="280"
            y="80"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            “exact error” docs.expo.dev
          </text>
          <rect
            x="254"
            y="116"
            width="250"
            height="90"
            rx="10"
            fill="#1b1d33"
            stroke="#4d437c"
          />
          <text
            x="272"
            y="140"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            CHECK VERSION FIRST
          </text>
          <text
            x="272"
            y="162"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            expo SDK 54 · RN 0.81
          </text>
          <text
            x="272"
            y="184"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            minimal reproduction ✓
          </text>
        </g>
      );
    case "jsTypes":
      return (
        <g>
          {[
            ["string", 70, "#56e4c0", '"hello"'],
            ["number", 190, "#ad99ff", "42"],
            ["boolean", 310, "#e5b95a", "true"],
            ["null", 430, "#ed747e", "null"],
          ].map(([label, x, color, sample]) => (
            <g key={String(label)}>
              <rect
                x={Number(x)}
                y="62"
                width="104"
                height="104"
                rx="14"
                fill="#171a2b"
                stroke={String(color)}
                strokeWidth="2"
              />
              <text
                x={Number(x) + 52}
                y="92"
                textAnchor="middle"
                fill={String(color)}
                fontFamily="monospace"
                fontSize="12"
              >
                {label}
              </text>
              <text
                x={Number(x) + 52}
                y="124"
                textAnchor="middle"
                fill="#f3f3fa"
                fontFamily="monospace"
                fontSize="14"
              >
                {sample}
              </text>
              <text
                x={Number(x) + 52}
                y="148"
                textAnchor="middle"
                fill="#a3a4b6"
                fontFamily="monospace"
                fontSize="10"
              >
                typeof
              </text>
            </g>
          ))}
          <text
            x="280"
            y="204"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="12"
          >
            primitives are copied by value · objects by reference
          </text>
        </g>
      );
    case "jsOperators":
      return (
        <g>
          <rect
            x="62"
            y="54"
            width="214"
            height="132"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
          />
          <text
            x="80"
            y="84"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="14"
          >
            2 + 3 * 4
          </text>
          <text
            x="80"
            y="114"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            * before +
          </text>
          <text
            x="80"
            y="146"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="26"
          >
            = 14
          </text>
          <path
            d="M276 120 H318"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="326"
            y="54"
            width="180"
            height="60"
            rx="10"
            fill="#1d1a35"
            stroke="#56e4c0"
          />
          <text
            x="342"
            y="78"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            if / else
          </text>
          <text
            x="342"
            y="98"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            choose one branch
          </text>
          <rect
            x="326"
            y="126"
            width="180"
            height="60"
            rx="10"
            fill="#1d1a35"
            stroke="#e5b95a"
          />
          <text
            x="342"
            y="150"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            for / while
          </text>
          <text
            x="342"
            y="170"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            repeat until stop
          </text>
        </g>
      );
    case "jsTruthiness":
      return (
        <g>
          <rect
            x="72"
            y="48"
            width="160"
            height="140"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="152"
            y="78"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="13"
          >
            TRUTHY
          </text>
          {['"0"', '"false"', "[]", "{}"].map((v, i) => (
            <text
              key={v}
              x="152"
              y={104 + i * 20}
              textAnchor="middle"
              fill="#f3f3fa"
              fontFamily="monospace"
              fontSize="12"
            >
              {v}
            </text>
          ))}
          <rect
            x="326"
            y="48"
            width="160"
            height="140"
            rx="12"
            fill="#2b1418"
            stroke="#ed747e"
            strokeWidth="2"
          />
          <text
            x="406"
            y="78"
            textAnchor="middle"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="13"
          >
            FALSY
          </text>
          {["false", "0", '""', "null", "undefined", "NaN"].map((v, i) => (
            <text
              key={v}
              x="406"
              y={98 + i * 15}
              textAnchor="middle"
              fill="#f3f3fa"
              fontFamily="monospace"
              fontSize="11"
            >
              {v}
            </text>
          ))}
          <path
            d="M242 118 H318"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        </g>
      );
    case "jsScope":
      return (
        <g>
          <rect
            x="58"
            y="34"
            width="200"
            height="172"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="78"
            y="62"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="13"
          >
            FUNCTION SCOPE
          </text>
          <rect
            x="88"
            y="84"
            width="146"
            height="104"
            rx="10"
            fill="#12141f"
            stroke="#ad99ff"
          />
          <text
            x="106"
            y="110"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            BLOCK {}
          </text>
          <text
            x="106"
            y="138"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="12"
          >
            let / const
          </text>
          <text
            x="106"
            y="162"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            stays inside
          </text>
          <path
            d="M276 120 H330"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="340"
            y="62"
            width="160"
            height="64"
            rx="10"
            fill="#1d1a35"
            stroke="#e5b95a"
          />
          <text
            x="356"
            y="88"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="12"
          >
            var
          </text>
          <text
            x="356"
            y="110"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            escapes blocks
          </text>
          <rect
            x="340"
            y="140"
            width="160"
            height="64"
            rx="10"
            fill="#1d1a35"
            stroke="#56e4c0"
          />
          <text
            x="356"
            y="166"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            hoisting
          </text>
          <text
            x="356"
            y="188"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            TDZ before let
          </text>
        </g>
      );
    case "jsFunctions":
      return (
        <g>
          <rect
            x="62"
            y="50"
            width="190"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
          />
          <text
            x="82"
            y="80"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="13"
          >
            x =&gt; x * 2
          </text>
          <text
            x="82"
            y="108"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            arrow value
          </text>
          <text
            x="82"
            y="142"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="12"
          >
            (x) =&gt; (&#123; ok: true &#125;)
          </text>
          <text
            x="82"
            y="168"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            object needs ( )
          </text>
          <path
            d="M258 120 H320"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="330"
            y="58"
            width="170"
            height="56"
            rx="10"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="346"
            y="82"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            map / filter
          </text>
          <text
            x="346"
            y="102"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            callback per item
          </text>
          <rect
            x="330"
            y="126"
            width="170"
            height="56"
            rx="10"
            fill="#1d1a35"
            stroke="#e5b95a"
          />
          <text
            x="346"
            y="150"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            onPress
          </text>
          <text
            x="346"
            y="170"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            pass, don't call
          </text>
        </g>
      );
    case "jsReferences":
      return (
        <g>
          <rect
            x="68"
            y="54"
            width="180"
            height="128"
            rx="12"
            fill="#12141f"
            stroke="#56e4c0"
          />
          <text
            x="86"
            y="82"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            PRIMITIVE
          </text>
          <text
            x="86"
            y="112"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="13"
          >
            a = 5
          </text>
          <text
            x="86"
            y="136"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="13"
          >
            b = 5
          </text>
          <text
            x="86"
            y="162"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            copied by value
          </text>
          <rect
            x="310"
            y="54"
            width="180"
            height="128"
            rx="12"
            fill="#1b1526"
            stroke="#ed747e"
          />
          <text
            x="328"
            y="82"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="12"
          >
            OBJECT
          </text>
          <text
            x="328"
            y="112"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="13"
          >
            a ─┐
          </text>
          <text
            x="328"
            y="136"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="13"
          >
            b ─┴─▶ {"{ n: 1 }"}
          </text>
          <text
            x="328"
            y="162"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            same reference
          </text>
        </g>
      );
    case "jsDestructuring":
      return (
        <g>
          <rect
            x="44"
            y="36"
            width="228"
            height="168"
            rx="12"
            fill="#12141f"
            stroke="#4d437c"
          />
          <text
            x="62"
            y="62"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            data
          </text>
          {[
            "{",
            "  id: 7,",
            '  name: "Alex",',
            '  role: "student",',
            '  address: { city: "Cairo" }',
            "}",
          ].map((line, i) => (
            <text
              key={i}
              x="62"
              y={86 + i * 19}
              fill="#d7d5ee"
              fontFamily="monospace"
              fontSize="12"
            >
              {line}
            </text>
          ))}
          <path
            d="M280 120 H304"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="312"
            y="36"
            width="204"
            height="168"
            rx="12"
            fill="#1b1d33"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="330"
            y="62"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            stencil pattern
          </text>
          {[
            "const {",
            "  name,",
            '  role = "guest",',
            "  address: { city }",
            "} = user;",
          ].map((line, i) => (
            <text
              key={i}
              x="330"
              y={86 + i * 18}
              fill="#f3f3fa"
              fontFamily="monospace"
              fontSize="11"
            >
              {line}
            </text>
          ))}
          <text
            x="330"
            y="190"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="10"
          >
            name → Alex · city → Cairo
          </text>
        </g>
      );
    case "jsSpread":
      return (
        <g>
          <rect
            x="40"
            y="32"
            width="216"
            height="104"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="58"
            y="56"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            SPREAD expands
          </text>
          <text
            x="58"
            y="82"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="13"
          >
            [4, 6, 8]
          </text>
          <text
            x="128"
            y="82"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="12"
          >
            →
          </text>
          {[
            ["4", 148],
            ["6", 178],
            ["8", 208],
          ].map(([value, x]) => (
            <g key={String(value)}>
              <rect
                x={Number(x)}
                y="66"
                width="24"
                height="24"
                rx="6"
                fill="#12141f"
                stroke="#34b692"
              />
              <text
                x={Number(x) + 12}
                y="83"
                textAnchor="middle"
                fill="#56e4c0"
                fontFamily="monospace"
                fontSize="12"
              >
                {value}
              </text>
            </g>
          ))}
          <text
            x="58"
            y="118"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            one array → separate values
          </text>
          <rect
            x="304"
            y="32"
            width="216"
            height="104"
            rx="12"
            fill="#1b1526"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="322"
            y="56"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            REST collects
          </text>
          {[
            ["4", 322],
            ["6", 352],
            ["8", 382],
          ].map(([value, x]) => (
            <g key={String(value)}>
              <rect
                x={Number(x)}
                y="66"
                width="24"
                height="24"
                rx="6"
                fill="#12141f"
                stroke="#ad99ff"
              />
              <text
                x={Number(x) + 12}
                y="83"
                textAnchor="middle"
                fill="#f3f3fa"
                fontFamily="monospace"
                fontSize="12"
              >
                {value}
              </text>
            </g>
          ))}
          <text
            x="418"
            y="83"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="12"
          >
            →
          </text>
          <text
            x="322"
            y="118"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="12"
          >
            sum(...numbers) → [4, 6, 8]
          </text>
          <text
            x="404"
            y="164"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            later keys win
          </text>
          <text
            x="404"
            y="186"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            {"{ ...defaults, ...overrides }"}
          </text>
        </g>
      );
    case "jsModules":
      return (
        <g>
          <path
            d="M148 104 C168 92 196 86 224 84"
            fill="none"
            stroke="#56e4c0"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <path
            d="M412 104 C392 92 364 86 336 84"
            fill="none"
            stroke="#e5b95a"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <text
            x="280"
            y="101"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            imports
          </text>
          <rect
            x="184"
            y="16"
            width="192"
            height="68"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="200"
            y="38"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            app.mjs
          </text>
          <text
            x="200"
            y="56"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            import Card, &#123; RecipeMeta &#125;
          </text>
          <text
            x="200"
            y="72"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            import &#123; formatPrice, withTax &#125;
          </text>
          <rect
            x="34"
            y="104"
            width="188"
            height="68"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="50"
            y="124"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            format.mjs
          </text>
          <text
            x="50"
            y="142"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="10"
          >
            export const TAX_RATE
          </text>
          <text
            x="50"
            y="158"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="10"
          >
            export function formatPrice
          </text>
          <rect
            x="338"
            y="104"
            width="188"
            height="68"
            rx="12"
            fill="#2a2313"
            stroke="#e5b95a"
          />
          <text
            x="354"
            y="124"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="12"
          >
            card.mjs
          </text>
          <text
            x="354"
            y="142"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="10"
          >
            export default function Card
          </text>
          <text
            x="354"
            y="158"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="10"
          >
            export function RecipeMeta
          </text>
          <text
            x="404"
            y="206"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            named exports · default + named
          </text>
        </g>
      );
    case "jsJson":
      return (
        <g>
          <rect
            x="44"
            y="34"
            width="222"
            height="132"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="62"
            y="58"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            runtime object
          </text>
          {[
            'id: 7, name: "Tea",',
            "price: 25,",
            "note: undefined,",
            "createdAt: Date,",
          ].map((line, i) => (
            <text
              key={line}
              x="62"
              y={82 + i * 18}
              fill="#d7d5ee"
              fontFamily="monospace"
              fontSize="11"
            >
              {line}
            </text>
          ))}
          <text
            x="283"
            y="106"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="16"
          >
            ⇄
          </text>
          <rect
            x="300"
            y="34"
            width="216"
            height="132"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="318"
            y="58"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            JSON text
          </text>
          {[
            '{ "id": 7,',
            '  "name": "Tea",',
            '  "price": 25,',
            '  "createdAt": "2026-01-15"',
          ].map((line, i) => (
            <text
              key={line}
              x="318"
              y={82 + i * 18}
              fill="#f3f3fa"
              fontFamily="monospace"
              fontSize="10"
            >
              {line}
            </text>
          ))}
          <text
            x="404"
            y="190"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            stringify → text
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            parse → runtime data
          </text>
        </g>
      );
    case "jsEventLoop":
      return (
        <g>
          <rect
            x="36"
            y="32"
            width="150"
            height="112"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="111"
            y="56"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            CALL STACK
          </text>
          <text
            x="111"
            y="96"
            textAnchor="middle"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="20"
          >
            A
          </text>
          <text
            x="111"
            y="122"
            textAnchor="middle"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="20"
          >
            D
          </text>
          <text
            x="197"
            y="96"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="13"
          >
            →
          </text>
          <rect
            x="205"
            y="32"
            width="150"
            height="112"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="280"
            y="56"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            MICROTASKS
          </text>
          <text
            x="280"
            y="110"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="22"
          >
            C
          </text>
          <text
            x="366"
            y="96"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="13"
          >
            →
          </text>
          <rect
            x="374"
            y="32"
            width="150"
            height="112"
            rx="12"
            fill="#2a2313"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="449"
            y="56"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            TIMERS
          </text>
          <text
            x="449"
            y="110"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="22"
          >
            B
          </text>
          <text
            x="404"
            y="180"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            sync → microtasks → timers
          </text>
          <text
            x="404"
            y="200"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            microtasks always run first
          </text>
        </g>
      );
    case "jsPromiseAll":
      return (
        <g>
          {[
            ["A · 300 ms", "#ad99ff", 160, 44],
            ["B · 120 ms", "#56e4c0", 64, 78],
            ["C · 220 ms", "#e5b95a", 112, 112],
          ].map(([label, color, width, y]) => (
            <g key={String(label)}>
              <text
                x="44"
                y={Number(y)}
                fill="#d7d5ee"
                fontFamily="monospace"
                fontSize="11"
              >
                {label}
              </text>
              <rect
                x="44"
                y={Number(y) + 6}
                width={Number(width)}
                height="10"
                rx="5"
                fill={String(color)}
                opacity="0.8"
              />
            </g>
          ))}
          <path
            d="M232 90 H288"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="296"
            y="34"
            width="220"
            height="126"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="314"
            y="58"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            Promise.all([...])
          </text>
          {['wait(300, "A"),', 'wait(120, "B"),', 'wait(220, "C")'].map(
            (line, i) => (
              <text
                key={line}
                x="314"
                y={80 + i * 17}
                fill="#d7d5ee"
                fontFamily="monospace"
                fontSize="10"
              >
                {line}
              </text>
            ),
          )}
          <text
            x="314"
            y="142"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            {'→ ["A", "B", "C"]'}
          </text>
          <text
            x="404"
            y="182"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="10"
          >
            completion: B → C → A
          </text>
          <text
            x="404"
            y="202"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            result order: A → B → C
          </text>
        </g>
      );
    case "jsErrors":
      return (
        <g>
          <rect
            x="36"
            y="32"
            width="150"
            height="104"
            rx="12"
            fill="#2a2313"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="111"
            y="58"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="13"
          >
            try
          </text>
          <text
            x="111"
            y="92"
            textAnchor="middle"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            risky()
          </text>
          <text
            x="197"
            y="90"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="13"
          >
            →
          </text>
          <rect
            x="205"
            y="32"
            width="150"
            height="104"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="280"
            y="58"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="13"
          >
            catch
          </text>
          <text
            x="280"
            y="92"
            textAnchor="middle"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            handle(error)
          </text>
          <text
            x="366"
            y="90"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="13"
          >
            →
          </text>
          <rect
            x="374"
            y="32"
            width="150"
            height="104"
            rx="12"
            fill="#1b1526"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="449"
            y="58"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="13"
          >
            finally
          </text>
          <text
            x="449"
            y="92"
            textAnchor="middle"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            cleanup()
          </text>
          <text
            x="404"
            y="172"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            finally always runs
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            clear loading flags there
          </text>
        </g>
      );
    case "jsSetsMaps":
      return (
        <g>
          <rect
            x="36"
            y="32"
            width="222"
            height="126"
            rx="12"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="54"
            y="56"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            Set · unique values
          </text>
          <text
            x="54"
            y="82"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            ["a1","b2","a1","c3"]
          </text>
          <text
            x="54"
            y="106"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            → a1 b2 c3 · size 3
          </text>
          <text
            x="54"
            y="134"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="11"
          >
            has("b2") → true
          </text>
          <rect
            x="298"
            y="32"
            width="222"
            height="126"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="316"
            y="56"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            Map · any key type
          </text>
          <text
            x="316"
            y="80"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            u1 → Alex
          </text>
          <text
            x="316"
            y="98"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            u2 → Sara
          </text>
          <text
            x="316"
            y="116"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            u9 → undefined
          </text>
          <text
            x="316"
            y="138"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            object keys match by reference
          </text>
          <text
            x="404"
            y="182"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            Set: dedupe + has()
          </text>
          <text
            x="404"
            y="202"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="10"
          >
            Map: index + get()
          </text>
        </g>
      );
    case "jsDates":
      return (
        <g>
          <rect
            x="38"
            y="36"
            width="206"
            height="122"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="56"
            y="60"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            ONE UTC INSTANT
          </text>
          <text
            x="56"
            y="88"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="14"
          >
            2026-01-15
          </text>
          <text
            x="56"
            y="110"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="14"
          >
            22:30:00Z
          </text>
          <text
            x="56"
            y="138"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            same moment everywhere
          </text>
          <path
            d="M254 98 H288"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="296"
            y="34"
            width="228"
            height="62"
            rx="10"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="312"
            y="56"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            Africa/Cairo · UTC+2
          </text>
          <text
            x="312"
            y="80"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="12"
          >
            Jan 16, 2026 · 00:30
          </text>
          <rect
            x="296"
            y="106"
            width="228"
            height="62"
            rx="10"
            fill="#2a2313"
            stroke="#e5b95a"
          />
          <text
            x="312"
            y="128"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            America/New_York · UTC-5
          </text>
          <text
            x="312"
            y="152"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="12"
          >
            Jan 15, 2026 · 17:30
          </text>
          <text
            x="404"
            y="190"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            {"Intl.DateTimeFormat(locale, { timeZone })"}
          </text>
          <text
            x="404"
            y="208"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            one instant · many local dates
          </text>
        </g>
      );
    case "jsCancellation":
      return (
        <g>
          <rect
            x="36"
            y="30"
            width="150"
            height="58"
            rx="10"
            fill="#2b1418"
            stroke="#ed747e"
          />
          <text
            x="52"
            y="52"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="11"
          >
            #1 "te" · slow
          </text>
          <text
            x="52"
            y="72"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            abort() ⊘ stale
          </text>
          <rect
            x="36"
            y="98"
            width="150"
            height="58"
            rx="10"
            fill="#13251f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="52"
            y="120"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            #2 "tea" · fast
          </text>
          <text
            x="52"
            y="140"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            id 2 === latest ✓
          </text>
          <path
            d="M192 94 H232"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="240"
            y="46"
            width="282"
            height="96"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="258"
            y="72"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            LATEST REQUEST WINS
          </text>
          <text
            x="258"
            y="98"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="13"
          >
            {'render: "tea"'}
          </text>
          <text
            x="258"
            y="122"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            AbortController · signal · request id
          </text>
          <text
            x="404"
            y="180"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            allSettled reports ok · failed · cancelled
          </text>
          <text
            x="404"
            y="200"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            Promise.race does not cancel the slow task
          </text>
        </g>
      );
    case "jsComplexity":
      return (
        <g>
          <rect
            x="38"
            y="34"
            width="216"
            height="126"
            rx="12"
            fill="#12141f"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="56"
            y="58"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            LINEAR SCAN · O(n)
          </text>
          <text
            x="56"
            y="82"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="11"
          >
            100 lookups × scan
          </text>
          <text
            x="56"
            y="102"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="12"
          >
            O(n · m)
          </text>
          <text
            x="56"
            y="128"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            MAP INDEX
          </text>
          <text
            x="56"
            y="148"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            build O(n) + get O(1)
          </text>
          <rect
            x="296"
            y="34"
            width="220"
            height="126"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="314"
            y="58"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            GROWTH CLASSES
          </text>
          {[
            ["O(1) · constant", "#56e4c0", 82],
            ["O(log n) · halving", "#56e4c0", 100],
            ["O(n) · one loop", "#e5b95a", 118],
            ["O(n log n) · sorting", "#e5b95a", 136],
            ["O(n²) · nested loops", "#ff9aa3", 154],
          ].map(([label, color, y]) => (
            <text
              key={String(label)}
              x="314"
              y={Number(y)}
              fill={String(color)}
              fontFamily="monospace"
              fontSize="10"
            >
              {label}
            </text>
          ))}
          <text
            x="404"
            y="184"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            pseudocode → trace → Big O → test
          </text>
          <text
            x="404"
            y="204"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            measure before optimizing
          </text>
        </g>
      );
    case "jsStructures":
      return (
        <g>
          {[
            {
              x: 38,
              title: "STACK · LIFO",
              color: "#ad99ff",
              fill: "#1b1d33",
              line1: "push C · pop C",
              line2: "undo / back",
            },
            {
              x: 205,
              title: "QUEUE · FIFO",
              color: "#56e4c0",
              fill: "#13251f",
              line1: "back in · front out",
              line2: "sync / uploads",
            },
            {
              x: 372,
              title: "BINARY SEARCH",
              color: "#e5b95a",
              fill: "#2a2313",
              line1: "sorted · mid → half",
              line2: "O(log n)",
            },
          ].map((panel) => (
            <g key={panel.title}>
              <rect
                x={panel.x}
                y="34"
                width="150"
                height="112"
                rx="12"
                fill={panel.fill}
                stroke={panel.color}
                strokeWidth="2"
              />
              <text
                x={panel.x + 75}
                y="58"
                textAnchor="middle"
                fill={panel.color}
                fontFamily="monospace"
                fontSize="10"
              >
                {panel.title}
              </text>
              <text
                x={panel.x + 75}
                y="92"
                textAnchor="middle"
                fill="#f3f3fa"
                fontFamily="monospace"
                fontSize="9"
              >
                {panel.line1}
              </text>
              <text
                x={panel.x + 75}
                y="122"
                textAnchor="middle"
                fill="#a3a4b6"
                fontFamily="monospace"
                fontSize="10"
              >
                {panel.line2}
              </text>
            </g>
          ))}
          <text
            x="404"
            y="180"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            Stack · Queue · Map · Set · Binary search
          </text>
          <text
            x="404"
            y="200"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            LIFO · FIFO · O(1) lookup · O(log n)
          </text>
        </g>
      );
    case "tsAliases":
      return (
        <g>
          <rect
            x="36"
            y="30"
            width="222"
            height="142"
            rx="12"
            fill="#12141f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="54"
            y="54"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            type alias
          </text>
          <text
            x="54"
            y="80"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            type Status =
          </text>
          <text
            x="54"
            y="99"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            {'"idle" | "loading"'}
          </text>
          <text
            x="54"
            y="117"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            {'"success" | "error";'}
          </text>
          <text
            x="54"
            y="142"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            type OrderId = string;
          </text>
          <text
            x="54"
            y="158"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            names any type
          </text>
          <rect
            x="294"
            y="30"
            width="222"
            height="142"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="312"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            interface Order
          </text>
          <text
            x="312"
            y="78"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"id: OrderId;"}
          </text>
          <text
            x="312"
            y="95"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"status: Status;"}
          </text>
          <text
            x="312"
            y="112"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"total: number;"}
          </text>
          <text
            x="312"
            y="129"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="10"
          >
            {"note?: string;"}
          </text>
          <text
            x="312"
            y="146"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            {"readonly createdAt: Date;"}
          </text>
          <text
            x="312"
            y="162"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            object contract
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            alias → unions · interface → extends
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            both are erased at compile time
          </text>
        </g>
      );
    case "tsInterfaces":
      return (
        <g>
          <rect
            x="36"
            y="30"
            width="200"
            height="142"
            rx="12"
            fill="#12141f"
            stroke="#34b692"
            strokeWidth="2"
          />
          <text
            x="54"
            y="54"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            interface Task
          </text>
          {[
            "id: string ✓",
            "title: string ✓",
            "done: boolean ✓",
            "toggle(): void ✓",
            "dueDate?: Date ?",
          ].map((line, i) => (
            <text
              key={line}
              x="54"
              y={80 + i * 19}
              fill={i === 4 ? "#e5b95a" : "#d7d5ee"}
              fontFamily="monospace"
              fontSize="10"
            >
              {line}
            </text>
          ))}
          <path
            d="M246 100 H262"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="272"
            y="30"
            width="248"
            height="142"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="290"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            class BasicTask implements Task
          </text>
          <text
            x="290"
            y="80"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"id: string;"}
          </text>
          <text
            x="290"
            y="97"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"title: string;"}
          </text>
          <text
            x="290"
            y="114"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"toggle(): void { ... }"}
          </text>
          <text
            x="290"
            y="138"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            {"implements → verified ✓"}
          </text>
          <text
            x="290"
            y="158"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            missing member → TS2420
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            extends copies members
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            implements checks them
          </text>
        </g>
      );
    case "tsUnknown":
      return (
        <g>
          <rect
            x="36"
            y="30"
            width="182"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="54"
            y="54"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="12"
          >
            unknown
          </text>
          <text
            x="54"
            y="80"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="12"
          >
            {"value: ???"}
          </text>
          <text
            x="54"
            y="106"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="10"
          >
            value.length ✗
          </text>
          <text
            x="54"
            y="130"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            sealed until proven
          </text>
          <text
            x="54"
            y="152"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            no any shortcut
          </text>
          <path
            d="M226 100 H242"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="250"
            y="30"
            width="270"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="268"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            narrow first, then use
          </text>
          {[
            ['typeof value === "string"', "→ string", "#56e4c0"],
            ["value === null", "→ null", "#56e4c0"],
            ["Array.isArray(value)", "→ array", "#56e4c0"],
            ["isTask(value)", "→ Task", "#56e4c0"],
          ].map(([left, right, color], i) => (
            <g key={String(left)}>
              <text
                x="268"
                y={80 + i * 19}
                fill="#d7d5ee"
                fontFamily="monospace"
                fontSize="10"
              >
                {left}
              </text>
              <text
                x="428"
                y={80 + i * 19}
                fill={String(color)}
                fontFamily="monospace"
                fontSize="10"
              >
                {right}
              </text>
            </g>
          ))}
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            unknown → prove the type → safe access
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="10"
          >
            any → the compiler stops checking
          </text>
        </g>
      );
    case "tsGenerics":
      return (
        <g>
          <rect
            x="36"
            y="30"
            width="224"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="54"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            generic wrapper
          </text>
          <text
            x="54"
            y="80"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            {"type Result<T, E> ="}
          </text>
          <text
            x="54"
            y="99"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"  | { ok: true; value: T }"}
          </text>
          <text
            x="54"
            y="117"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"  | { ok: false; error: E };"}
          </text>
          <text
            x="54"
            y="142"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            map · unwrapOr · ok · err
          </text>
          <text
            x="54"
            y="158"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            T and E stay linked
          </text>
          <path
            d="M266 100 H280"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="288"
            y="30"
            width="236"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="306"
            y="54"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            {"Result<number, string>"}
          </text>
          <rect
            x="306"
            y="68"
            width="200"
            height="34"
            rx="7"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="320"
            y="90"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            {"Ok(25) → map → Ok(50)"}
          </text>
          <rect
            x="306"
            y="112"
            width="200"
            height="34"
            rx="7"
            fill="#2b1418"
            stroke="#d76b75"
          />
          <text
            x="320"
            y="134"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="10"
          >
            {'Err("Network down") → Err'}
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            generics preserve exact types
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            constraints guard what T can do
          </text>
        </g>
      );
    case "tsApiResponses":
      return (
        <g>
          <rect
            x="36"
            y="30"
            width="188"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="54"
            y="54"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            network boundary
          </text>
          <text
            x="54"
            y="80"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"fetch → response.json()"}
          </text>
          <text
            x="54"
            y="102"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="11"
          >
            {"payload: unknown"}
          </text>
          <text
            x="54"
            y="126"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="10"
          >
            {"as ApiResponse ✗"}
          </text>
          <text
            x="54"
            y="148"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            {"runtime guard ✓"}
          </text>
          <path
            d="M230 100 H244"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="252"
            y="30"
            width="272"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="270"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            {"ApiResponse<T>"}
          </text>
          <rect
            x="270"
            y="66"
            width="236"
            height="34"
            rx="7"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="282"
            y="87"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            {"ok: true → status, data: T"}
          </text>
          <rect
            x="270"
            y="110"
            width="236"
            height="42"
            rx="7"
            fill="#2b1418"
            stroke="#d76b75"
          />
          <text
            x="282"
            y="127"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="10"
          >
            {"ok: false → status, error"}
          </text>
          <text
            x="282"
            y="143"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            {"code: NOT_FOUND · SERVER_ERROR"}
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            static types are erased at runtime
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            guards protect the boundary
          </text>
        </g>
      );
    case "tsUtilityTypes":
      return (
        <g>
          <rect
            x="34"
            y="30"
            width="174"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="52"
            y="54"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            interface Task
          </text>
          <text
            x="52"
            y="79"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"id · title · done"}
          </text>
          <text
            x="52"
            y="98"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            {"priority · dueDate?"}
          </text>
          <text
            x="52"
            y="117"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="10"
          >
            {"readonly createdAt"}
          </text>
          <text
            x="52"
            y="146"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            one source of truth
          </text>
          <rect
            x="222"
            y="38"
            width="82"
            height="24"
            rx="6"
            fill="#171a2b"
            stroke="#34b692"
          />
          <text
            x="263"
            y="54"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            Pick
          </text>
          <rect
            x="222"
            y="68"
            width="82"
            height="24"
            rx="6"
            fill="#171a2b"
            stroke="#34b692"
          />
          <text
            x="263"
            y="84"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            Omit
          </text>
          <rect
            x="222"
            y="98"
            width="82"
            height="24"
            rx="6"
            fill="#171a2b"
            stroke="#ad99ff"
          />
          <text
            x="263"
            y="114"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="10"
          >
            Partial
          </text>
          <rect
            x="222"
            y="128"
            width="82"
            height="24"
            rx="6"
            fill="#171a2b"
            stroke="#e5b95a"
          />
          <text
            x="263"
            y="144"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="10"
          >
            Required
          </text>
          <path
            d="M308 100 H320"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="328"
            y="30"
            width="196"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="344"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            derived types
          </text>
          <text
            x="344"
            y="78"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            {"TaskPatch ="}
          </text>
          <text
            x="344"
            y="94"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="9"
          >
            {"Partial<Omit<Task,"}
          </text>
          <text
            x="344"
            y="109"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="9"
          >
            {'  "id" | "createdAt">>'}
          </text>
          <text
            x="344"
            y="132"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            {"TaskForm ="}
          </text>
          <text
            x="344"
            y="147"
            fill="#f3f3fa"
            fontFamily="monospace"
            fontSize="9"
          >
            {"Required<Pick<Task, ...>>"}
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            one source of truth → derived views
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="10"
          >
            utility types erase at runtime
          </text>
        </g>
      );
    case "tsUnions":
      return (
        <g>
          <rect
            x="34"
            y="30"
            width="190"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="52"
            y="54"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            {"RequestState<T>"}
          </text>
          <rect
            x="50"
            y="66"
            width="158"
            height="26"
            rx="6"
            fill="#1b1d33"
            stroke="#4d437c"
          />
          <text
            x="62"
            y="83"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="10"
          >
            {"loading"}
          </text>
          <rect
            x="50"
            y="98"
            width="158"
            height="26"
            rx="6"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="62"
            y="115"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            {"success { data: T }"}
          </text>
          <rect
            x="50"
            y="130"
            width="158"
            height="26"
            rx="6"
            fill="#2b1418"
            stroke="#d76b75"
          />
          <text
            x="62"
            y="147"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="10"
          >
            {"error { message }"}
          </text>
          <path
            d="M230 100 H246"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="254"
            y="30"
            width="270"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="272"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            switch (state.status)
          </text>
          <text
            x="272"
            y="78"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            case "loading": no data read
          </text>
          <text
            x="272"
            y="96"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            case "success": state.data: Task[]
          </text>
          <text
            x="272"
            y="114"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="9"
          >
            case "error": state.message: string
          </text>
          <text
            x="272"
            y="138"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            default: assertNever(state) ✓
          </text>
          <text
            x="272"
            y="156"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="8"
          >
            all variants handled → state is never
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            one discriminant: status
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            exhaustive switch checks every branch
          </text>
        </g>
      );
    case "tsInference":
      return (
        <g>
          <rect
            x="34"
            y="30"
            width="232"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="52"
            y="54"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            inference
          </text>
          <text
            x="52"
            y="78"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            {'const mode = "dark"'}
          </text>
          <text
            x="198"
            y="78"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            {'→ "dark"'}
          </text>
          <text
            x="52"
            y="98"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            {'let mode = "dark"'}
          </text>
          <text
            x="198"
            y="98"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            → string
          </text>
          <text
            x="52"
            y="118"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            const settings = {"{ ... }"}
          </text>
          <text
            x="198"
            y="118"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            → widened
          </text>
          <text
            x="52"
            y="140"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            const frozen = {"{ ... }"} as const
          </text>
          <text
            x="52"
            y="156"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            → readonly literals
          </text>
          <rect
            x="276"
            y="30"
            width="248"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="294"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            structural typing
          </text>
          <text
            x="294"
            y="78"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            {"{ theme, notifications, pageSize } ✓"}
          </text>
          <text
            x="294"
            y="96"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            + volume via variable ✓ hidden
          </text>
          <text
            x="294"
            y="114"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="9"
          >
            + volume fresh literal ✗ TS2353
          </text>
          <text
            x="294"
            y="136"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="9"
          >
            null → number ✗ TS2322
          </text>
          <text
            x="294"
            y="156"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="8"
          >
            strictNullChecks makes absence visible
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            inference widens with context
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            structural typing checks required members
          </text>
        </g>
      );
    case "tsComposition":
      return (
        <g>
          <rect
            x="34"
            y="30"
            width="178"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="52"
            y="54"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            Entity &amp; Audit
          </text>
          <text
            x="52"
            y="78"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            &amp; TaskDetails
          </text>
          <text
            x="52"
            y="106"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="12"
          >
            = Task
          </text>
          <text
            x="52"
            y="134"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            one composed object
          </text>
          <text
            x="52"
            y="152"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            contract
          </text>
          <rect
            x="226"
            y="36"
            width="88"
            height="26"
            rx="6"
            fill="#171a2b"
            stroke="#34b692"
          />
          <text
            x="270"
            y="53"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            keyof
          </text>
          <rect
            x="226"
            y="70"
            width="88"
            height="26"
            rx="6"
            fill="#171a2b"
            stroke="#e5b95a"
          />
          <text
            x="270"
            y="87"
            textAnchor="middle"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            typeof
          </text>
          <rect
            x="226"
            y="104"
            width="88"
            height="26"
            rx="6"
            fill="#171a2b"
            stroke="#ad99ff"
          />
          <text
            x="270"
            y="121"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="9"
          >
            T[K]
          </text>
          <rect
            x="226"
            y="138"
            width="88"
            height="26"
            rx="6"
            fill="#171a2b"
            stroke="#ed747e"
          />
          <text
            x="270"
            y="155"
            textAnchor="middle"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="9"
          >
            mapped
          </text>
          <rect
            x="328"
            y="30"
            width="198"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="344"
            y="54"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="10"
          >
            type Flags&lt;T&gt; = {"{"}
          </text>
          <text
            x="356"
            y="70"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            [K in keyof T]:
          </text>
          <text
            x="368"
            y="85"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            boolean {"}"}
          </text>
          <text
            x="344"
            y="108"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            title: boolean
          </text>
          <text
            x="344"
            y="124"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            done: boolean
          </text>
          <text
            x="344"
            y="140"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            dueDate?: boolean
          </text>
          <text
            x="344"
            y="158"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="8"
          >
            optional modifier preserved
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            compose types, not runtime values
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            keyof · indexed access · mapped types
          </text>
        </g>
      );
    case "tsGuards":
      return (
        <g>
          <rect
            x="34"
            y="30"
            width="190"
            height="140"
            rx="12"
            fill="#12141f"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="52"
            y="54"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            unknown payload
          </text>
          <text
            x="52"
            y="78"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            isRecord(value)
          </text>
          <text
            x="52"
            y="96"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            typeof id / title
          </text>
          <text
            x="52"
            y="114"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            Array.isArray(items)
          </text>
          <text
            x="52"
            y="136"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            isTask(v): v is Task ✓
          </text>
          <text
            x="52"
            y="156"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            honest checks only
          </text>
          <rect
            x="240"
            y="30"
            width="286"
            height="140"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <rect
            x="256"
            y="40"
            width="122"
            height="40"
            rx="7"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="268"
            y="56"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            predicate
          </text>
          <text
            x="268"
            y="70"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            value is Task → boolean
          </text>
          <rect
            x="388"
            y="40"
            width="122"
            height="40"
            rx="7"
            fill="#2a2313"
            stroke="#e5b95a"
          />
          <text
            x="400"
            y="56"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            assertion
          </text>
          <text
            x="400"
            y="70"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            throws on invalid
          </text>
          <text
            x="268"
            y="102"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            parseOrder(payload) → paths
          </text>
          <text
            x="268"
            y="120"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            customer.name · items[1].quantity
          </text>
          <rect
            x="256"
            y="132"
            width="254"
            height="28"
            rx="7"
            fill="#12141f"
            stroke="#56e4c0"
          />
          <text
            x="270"
            y="150"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            Task validated ✓ LEARN GUARDS
          </text>
          <text
            x="404"
            y="192"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            predicates branch safely
          </text>
          <text
            x="404"
            y="210"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            assertions throw and narrow the caller
          </text>
        </g>
      );
    case "reactComposition":
      return (
        <g>
          <rect
            x="36"
            y="28"
            width="216"
            height="146"
            rx="12"
            fill="#12141f"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="54"
            y="52"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="12"
          >
            {'<Panel title="Today">'}
          </text>
          <rect
            x="52"
            y="64"
            width="184"
            height="56"
            rx="8"
            fill="#1b1d33"
            stroke="#ad99ff"
          />
          <text
            x="66"
            y="86"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="10"
          >
            children
          </text>
          <text
            x="66"
            y="104"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            {"<TaskList /> · <Empty />"}
          </text>
          <rect
            x="52"
            y="130"
            width="184"
            height="30"
            rx="7"
            fill="#171a2b"
            stroke="#4d437c"
          />
          <text
            x="66"
            y="149"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            footer?: string
          </text>
          <path
            d="M258 100 H274"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="282"
            y="28"
            width="244"
            height="146"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="300"
            y="52"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            TaskEditor · lifted state
          </text>
          <rect
            x="300"
            y="64"
            width="90"
            height="28"
            rx="7"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="312"
            y="82"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            TitleField
          </text>
          <text
            x="404"
            y="82"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            ◀ value
          </text>
          <rect
            x="300"
            y="102"
            width="90"
            height="28"
            rx="7"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="312"
            y="120"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            Preview
          </text>
          <text
            x="404"
            y="120"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            ◀ same state
          </text>
          <text
            x="300"
            y="154"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            onChange → setTitle ↑
          </text>
          <text
            x="404"
            y="196"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            children is a content slot
          </text>
          <text
            x="404"
            y="214"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            lift state to the closest common parent
          </text>
        </g>
      );
    case "reactHookRules":
      return (
        <g>
          <rect
            x="36"
            y="28"
            width="220"
            height="146"
            rx="12"
            fill="#12141f"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="54"
            y="52"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            hook order · same every render
          </text>
          {[
            ["1", "useState(theme)"],
            ["2", "useState(status)"],
            ["3", "useEffect(sync)"],
          ].map(([n, hook], i) => (
            <g key={hook}>
              <rect
                x="54"
                y={64 + i * 32}
                width="184"
                height="26"
                rx="6"
                fill="#1b1d33"
                stroke="#4d437c"
              />
              <text
                x="66"
                y={81 + i * 32}
                fill="#e5b95a"
                fontFamily="monospace"
                fontSize="10"
              >
                {n}
              </text>
              <text
                x="82"
                y={81 + i * 32}
                fill="#d7d5ee"
                fontFamily="monospace"
                fontSize="10"
              >
                {hook}
              </text>
            </g>
          ))}
          <text
            x="54"
            y="166"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="9"
          >
            if (user) useState() ✗ shifts slots
          </text>
          <path
            d="M262 100 H278"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="286"
            y="28"
            width="240"
            height="146"
            rx="12"
            fill="#1b1d33"
            stroke="#e5b95a"
            strokeWidth="2"
          />
          <text
            x="304"
            y="52"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="11"
          >
            StrictMode · development
          </text>
          <text
            x="304"
            y="78"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            render ×2 → purity check
          </text>
          <text
            x="304"
            y="100"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="10"
          >
            setup → cleanup → setup
          </text>
          <text
            x="304"
            y="122"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            1 active subscription ✓
          </text>
          <text
            x="304"
            y="146"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            production: no extra calls
          </text>
          <text
            x="404"
            y="196"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            hooks run in the same order every render
          </text>
          <text
            x="404"
            y="214"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            StrictMode verifies purity and cleanup
          </text>
        </g>
      );
    case "reactEffectCleanup":
      return (
        <g>
          <rect
            x="34"
            y="28"
            width="216"
            height="146"
            rx="12"
            fill="#12141f"
            stroke="#56e4c0"
            strokeWidth="2"
          />
          <text
            x="52"
            y="52"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="11"
          >
            effect lifecycle
          </text>
          <text
            x="52"
            y="76"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            mount → setup subscribe(room)
          </text>
          <text
            x="52"
            y="96"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            room change → cleanup old
          </text>
          <text
            x="52"
            y="114"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            {" "}
            → setup new
          </text>
          <text
            x="52"
            y="136"
            fill="#d7d5ee"
            fontFamily="monospace"
            fontSize="9"
          >
            unmount → cleanup last
          </text>
          <text
            x="52"
            y="158"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            lease → return → lease again
          </text>
          <path
            d="M258 100 H274"
            stroke="#ad99ff"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <rect
            x="282"
            y="28"
            width="244"
            height="146"
            rx="12"
            fill="#1b1d33"
            stroke="#ad99ff"
            strokeWidth="2"
          />
          <text
            x="300"
            y="52"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="11"
          >
            async race: latest wins
          </text>
          <rect
            x="300"
            y="62"
            width="208"
            height="26"
            rx="6"
            fill="#2b1418"
            stroke="#d76b75"
          />
          <text
            x="312"
            y="79"
            fill="#ff9aa3"
            fontFamily="monospace"
            fontSize="9"
          >
            #1 "te" slow · aborted
          </text>
          <rect
            x="300"
            y="94"
            width="208"
            height="26"
            rx="6"
            fill="#13251f"
            stroke="#34b692"
          />
          <text
            x="312"
            y="111"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="9"
          >
            #2 "tea" fast · render ✓
          </text>
          <text
            x="300"
            y="140"
            fill="#e5b95a"
            fontFamily="monospace"
            fontSize="9"
          >
            cleanup: ignore = true
          </text>
          <text
            x="300"
            y="158"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="9"
          >
            late #1 result ignored
          </text>
          <text
            x="404"
            y="196"
            textAnchor="middle"
            fill="#a3a4b6"
            fontFamily="monospace"
            fontSize="10"
          >
            cleanup runs before next effect and on unmount
          </text>
          <text
            x="404"
            y="214"
            textAnchor="middle"
            fill="#56e4c0"
            fontFamily="monospace"
            fontSize="10"
          >
            ignore stale responses with cleanup or abort
          </text>
        </g>
      );
    default:
      return (
        <g>
          <rect
            x="170"
            y="60"
            width="220"
            height="120"
            rx="18"
            fill="#1b1d33"
            stroke="#ad99ff"
          />
          <text
            x="280"
            y="130"
            textAnchor="middle"
            fill="#ad99ff"
            fontFamily="monospace"
            fontSize="16"
          >
            {kind}
          </text>
        </g>
      );
  }
}
