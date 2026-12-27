import { Plate } from "../components/illustrations/Plate";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { MotionCase, MotionSpec } from "../content/lessonMotion";
import { InlineCode } from "../components/InlineCode";

const COLORS = {
  bg0: "#192745",
  bg1: "#0c1325",
  card: "#1a2440",
  card2: "#0c1020",
  border: "#485c87",
  text: "#f3f3fa",
  muted: "#bfcae5",
  accent: "#bcb0ff",
  blue: "#6fd8ff",
  green: "#60e0b8",
  amber: "#ffb286",
  pink: "#ff9ccd",
};

function wrap(text: string, max: number, maxLines = 2) {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur ? cur + " " : "").length + w.length > max) {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length === maxLines) break;
    } else cur = cur ? cur + " " + w : w;
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines.length ? lines : [""];
}

function pretty(raw: string) {
  try {
    const v = JSON.parse(raw);
    if (typeof v === "string") return v;
    if (typeof v === "number" || typeof v === "boolean") return String(v);
    return JSON.stringify(v);
  } catch {
    return raw;
  }
}

function parse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

function motionHeader(title: string, label: string, accent: string) {
  return (
    <g>
      <text
        x="34"
        y="34"
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2"
        fill={accent}
      >
        ANIMATED CONCEPT
      </text>
      <text
        x="34"
        y="62"
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="22"
        fontWeight="800"
        fill={COLORS.text}
      >
        {wrap(title, 42, 1)[0]}
      </text>
      <text
        x="866"
        y="36"
        textAnchor="end"
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="11"
        fill={COLORS.muted}
      >
        {wrap(label, 44, 2).map((line, j) => (
          <tspan key={j} x="866" dy={j === 0 ? 0 : 16}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function Arrow({
  x1,
  x2,
  y,
  color,
}: {
  x1: number;
  x2: number;
  y: number;
  color: string;
}) {
  const travel = x2 - x1 - 12;
  return (
    <g>
      <line
        x1={x1}
        y1={y}
        x2={x2 - 8}
        y2={y}
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d={`M${x2 - 14} ${y - 6} L${x2} ${y} L${x2 - 14} ${y + 6}`}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        className="motionArrowDot"
        r="4"
        cx={x1 + 6}
        cy={y}
        fill={color}
        style={{ "--travel": `${travel}px` } as CSSProperties}
      />
    </g>
  );
}

function DownArrow({
  x,
  y1,
  y2,
  color,
}: {
  x: number;
  y1: number;
  y2: number;
  color: string;
}) {
  return (
    <g>
      <line
        x1={x}
        y1={y1}
        x2={x}
        y2={y2 - 7}
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d={`M${x - 6} ${y2 - 13} L${x} ${y2} L${x + 6} ${y2 - 13}`}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function CardValue({
  x,
  y,
  w,
  h,
  label,
  lines,
  color,
  mono = false,
  center = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  lines: string[];
  color: string;
  mono?: boolean;
  center?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="16"
        fill={COLORS.card}
        stroke={COLORS.border}
      />
      <text
        x={x + 16}
        y={y + 25}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.6"
        fill={color}
      >
        {label}
      </text>
      {lines.slice(0, 3).map((line, i) => (
        <text
          key={i}
          x={center ? x + w / 2 : x + 16}
          y={y + 62 + i * 24}
          textAnchor={center ? "middle" : "start"}
          fontFamily={
            mono
              ? "JetBrains Mono, Consolas, monospace"
              : "Inter Variable, Arial, sans-serif"
          }
          fontSize={Math.min(
            center ? 23 : 15,
            (w - 33) / Math.max(1, line.length * (mono ? 0.63 : 0.64)),
          )}
          fontWeight={center ? "700" : "500"}
          fill={COLORS.text}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function FlowView({
  spec,
  i,
  accent,
  labels,
}: {
  spec: MotionSpec;
  i: number;
  accent: string;
  labels?: [string, string, string];
}) {
  const c = spec.cases?.[i] ?? {
    input: spec.values?.[i] ?? "",
    output: spec.values?.[0] ?? "",
  };
  const labs = labels ?? ["INPUT", "APPLY", "OUTPUT"];
  return (
    <g key={i} className="motionScene">
      <CardValue
        x={34}
        y={112}
        w={246}
        h={146}
        label={labs[0]}
        lines={wrap(pretty(c.input), 18, 2)}
        color={COLORS.blue}
        center
      />
      <CardValue
        x={326}
        y={112}
        w={248}
        h={146}
        label={labs[1]}
        lines={wrap(spec.expression ?? "", 22, 2)}
        color={accent}
        mono
      />
      <CardValue
        x={620}
        y={112}
        w={246}
        h={146}
        label={labs[2]}
        lines={wrap(pretty(c.output), 18, 2)}
        color={COLORS.green}
        center
      />
      <Arrow x1={284} x2={322} y={185} color={COLORS.blue} />
      <Arrow x1={578} x2={616} y={185} color={accent} />
      <rect
        x={326}
        y={268}
        width={248}
        height={28}
        rx="14"
        fill="#1c2140"
        stroke={COLORS.border}
      />
      <text
        x={450}
        y={286}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Consolas, monospace"
        fontSize="11"
        fill={COLORS.muted}
      >
        {wrap(spec.expression ?? "", 34, 1)[0]}
      </text>
    </g>
  );
}

function StringView({
  spec,
  i,
  accent,
}: {
  spec: MotionSpec;
  i: number;
  accent: string;
}) {
  const c = spec.cases?.[i] ?? { input: "", output: "" };
  const kind = spec.kind ?? "trim";
  const input = pretty(c.input);
  const output = pretty(c.output);
  const op =
    {
      trim: "trim()",
      lower: "trim().toLowerCase()",
      slice: "slice(0, 3)",
      split: "split(' ')",
      join: "join(' · ')",
    }[kind] ?? "transform";
  const note =
    {
      trim: "outer spaces removed",
      lower: "case folded",
      slice: "keep first 3 chars",
      split: "one string → word chips",
      join: "items → one string",
    }[kind] ?? "transform";
  const outParsed = parse(c.output);
  const inParsed = parse(c.input);
  const outputChips = Array.isArray(outParsed) ? outParsed.map(String) : null;
  const inputChips =
    kind === "join" && Array.isArray(inParsed) ? inParsed.map(String) : null;
  return (
    <g key={i} className="motionScene">
      <rect
        x={120}
        y={92}
        width={660}
        height={70}
        rx="16"
        fill={COLORS.card}
        stroke={COLORS.blue}
      />
      <text
        x={140}
        y={116}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="1.6"
        fill={COLORS.blue}
      >
        INPUT STRING
      </text>
      {inputChips ? (
        <Chips
          value={inputChips}
          y={124}
          color={COLORS.blue}
          xStart={140}
          maxWidth={620}
        />
      ) : (
        <text
          x={140}
          y={148}
          fontFamily="JetBrains Mono, Consolas, monospace"
          fontSize="19"
          fill={COLORS.text}
        >
          "{input}"
        </text>
      )}
      {kind === "trim" && !inputChips && (
        <>
          <rect
            x={134}
            y={126}
            width={
              8 + Math.min(4, input.length - input.trimStart().length) * 10
            }
            height={28}
            rx="5"
            fill={COLORS.amber}
            opacity="0.3"
          />
          <rect
            x={Math.max(300, 140 + input.length * 11)}
            y={126}
            width={10 + Math.min(4, input.length - input.trimEnd().length) * 10}
            height={28}
            rx="5"
            fill={COLORS.amber}
            opacity="0.3"
          />
        </>
      )}
      {kind === "slice" && !inputChips && (
        <rect
          x={136}
          y={124}
          width={Math.min(3, input.length) * 11.4 + 10}
          height={30}
          rx="6"
          fill={COLORS.green}
          opacity="0.24"
        />
      )}
      {kind === "lower" && (
        <text
          x={776}
          y={146}
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fill={COLORS.green}
        >
          Aa → aa
        </text>
      )}
      <rect
        x={300}
        y={178}
        width={300}
        height={30}
        rx="15"
        fill="#221f42"
        stroke={accent}
      />
      <text
        x={450}
        y={198}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Consolas, monospace"
        fontSize="12"
        fill={accent}
      >
        {op}
      </text>
      <text
        x={616}
        y={198}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="10.5"
        fill={COLORS.muted}
      >
        {note}
      </text>
      <DownArrow x={450} y1={210} y2={238} color={accent} />
      <rect
        x={120}
        y={242}
        width={660}
        height={62}
        rx="16"
        fill="#10251f"
        stroke={COLORS.green}
      />
      <text
        x={140}
        y={264}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="1.6"
        fill={COLORS.green}
      >
        OUTPUT
      </text>
      {outputChips ? (
        <Chips
          value={outputChips}
          y={256}
          color={COLORS.green}
          xStart={140}
          maxWidth={620}
        />
      ) : (
        <text
          x={140}
          y={292}
          fontFamily="JetBrains Mono, Consolas, monospace"
          fontSize="19"
          fill={COLORS.text}
        >
          "{output}"
        </text>
      )}
    </g>
  );
}

function Chips({
  value,
  y,
  color,
  xStart = 70,
  maxWidth = 760,
}: {
  value: unknown;
  y: number;
  color: string;
  xStart?: number;
  maxWidth?: number;
}) {
  const items = Array.isArray(value) ? value : [value];
  const texts = items
    .slice(0, 7)
    .map((v) => (typeof v === "string" ? v : JSON.stringify(v)));
  const chipW = Math.min(
    96,
    Math.floor((maxWidth - (texts.length - 1) * 8) / Math.max(1, texts.length)),
  );
  return (
    <g>
      {texts.map((text, j) => {
        const x = xStart + j * (chipW + 8);
        return (
          <g
            key={j}
            className="motionChip"
            style={{ animationDelay: `${j * 55}ms` }}
          >
            <rect
              x={x}
              y={y}
              width={chipW}
              height={40}
              rx="10"
              fill={COLORS.card}
              stroke={color}
            />
            <text
              x={x + chipW / 2}
              y={y + 25}
              textAnchor="middle"
              fontFamily="JetBrains Mono, Consolas, monospace"
              fontSize="13"
              fill={COLORS.text}
            >
              {wrap(text, 11, 1)[0]}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function ArrayView({
  spec,
  i,
  accent,
}: {
  spec: MotionSpec;
  i: number;
  accent: string;
}) {
  const c = spec.cases?.[i] ?? { input: "[]", output: "[]" };
  const input = parse(c.input);
  const output = parse(c.output);
  return (
    <g key={i} className="motionScene">
      <text
        x={64}
        y={108}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.6"
        fill={COLORS.blue}
      >
        INPUT ARRAY
      </text>
      <Chips
        value={input}
        y={122}
        color={COLORS.blue}
        xStart={64}
        maxWidth={770}
      />
      <rect
        className="motionScan"
        x={64}
        y={118}
        width={64}
        height={48}
        rx="12"
        fill="none"
        stroke={COLORS.green}
        strokeWidth="2.5"
      />
      <rect
        x={300}
        y={180}
        width={300}
        height={30}
        rx="15"
        fill="#221f42"
        stroke={accent}
      />
      <text
        x={450}
        y={200}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Consolas, monospace"
        fontSize="11.5"
        fill={accent}
      >
        {wrap(spec.expression ?? "", 34, 1)[0]}
      </text>
      <DownArrow x={450} y1={212} y2={238} color={accent} />
      <text
        x={64}
        y={252}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.6"
        fill={COLORS.green}
      >
        OUTPUT
      </text>
      {Array.isArray(output) ? (
        <Chips
          value={output}
          y={264}
          color={COLORS.green}
          xStart={64}
          maxWidth={770}
        />
      ) : (
        <g className="motionChip">
          <rect
            x={64}
            y={264}
            width={170}
            height={40}
            rx="10"
            fill="#10251f"
            stroke={COLORS.green}
          />
          <text
            x={149}
            y={289}
            textAnchor="middle"
            fontFamily="JetBrains Mono, Consolas, monospace"
            fontSize="14"
            fill={COLORS.text}
          >
            {String(output)}
          </text>
        </g>
      )}
    </g>
  );
}

function ObjectView({
  spec,
  i,
  accent,
}: {
  spec: MotionSpec;
  i: number;
  accent: string;
}) {
  const c = spec.cases?.[i] ?? { input: "{}", output: "{}" };
  const input = parse(c.input);
  const output = parse(c.output);
  const rows = (v: unknown) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.entries(v).map(([k, val]) => `${k}: ${JSON.stringify(val)}`)
      : [JSON.stringify(v)];
  const inputRows = rows(input);
  const outputRows = rows(output);
  return (
    <g key={i} className="motionScene">
      <rect
        x={70}
        y={96}
        width={260}
        height={170}
        rx="16"
        fill={COLORS.card}
        stroke={COLORS.blue}
      />
      <text
        x={88}
        y={122}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.6"
        fill={COLORS.blue}
      >
        INPUT OBJECT
      </text>
      {inputRows.slice(0, 5).map((r, j) => (
        <text
          key={r}
          x={88}
          y={150 + j * 24}
          fontFamily="JetBrains Mono, Consolas, monospace"
          fontSize="13"
          fill={COLORS.text}
        >
          {wrap(r, 26, 1)[0]}
        </text>
      ))}
      <Arrow x1={338} x2={392} y={182} color={accent} />
      <rect
        x={394}
        y={158}
        width={118}
        height={46}
        rx="12"
        fill="#221f42"
        stroke={accent}
      />
      <text
        x={453}
        y={186}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Consolas, monospace"
        fontSize="12"
        fill={accent}
      >
        {wrap(spec.expression ?? "", 14, 1)[0]}
      </text>
      <Arrow x1={518} x2={572} y={182} color={COLORS.green} />
      <rect
        x={578}
        y={96}
        width={252}
        height={170}
        rx="16"
        fill="#10251f"
        stroke={COLORS.green}
      />
      <text
        x={596}
        y={122}
        fontFamily="Inter Variable, Arial, sans-serif"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.6"
        fill={COLORS.green}
      >
        OUTPUT
      </text>
      {outputRows.slice(0, 5).map((r, j) => (
        <text
          key={r}
          x={596}
          y={150 + j * 24}
          fontFamily="JetBrains Mono, Consolas, monospace"
          fontSize="13"
          fill={COLORS.text}
        >
          {wrap(r, 25, 1)[0]}
        </text>
      ))}
    </g>
  );
}

function ComponentView({
  spec,
  i,
  accent,
}: {
  spec: MotionSpec;
  i: number;
  accent: string;
}) {
  const kind = spec.kind ?? "view";
  const label = spec.labels[i] ?? "";
  const value = spec.values?.[i] ?? "";
  const phone = (
    <g>
      <rect
        x={286}
        y={82}
        width={328}
        height={206}
        rx="24"
        fill="#0c0f1d"
        stroke={COLORS.border}
        strokeWidth="2"
      />
      <rect x={300} y={96} width={300} height={178} rx="18" fill="#12162a" />
    </g>
  );
  if (kind === "jsx") {
    return (
      <g key={i} className="motionScene">
        {phone}
        <rect
          x={318}
          y={114}
          width={264}
          height={142}
          rx="14"
          fill={COLORS.card}
          stroke={accent}
          strokeDasharray="5 5"
        />
        <text
          x={334}
          y={136}
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={accent}
        >
          &lt;View&gt;
        </text>
        {[0, 1].map((n) => (
          <g key={n}>
            <rect
              x={340 + n * 112}
              y={154}
              width={96}
              height={64}
              rx="12"
              fill="#221f42"
              stroke={i >= 1 ? COLORS.green : COLORS.border}
              strokeWidth={i === 1 ? 2 : 1}
            />
            <text
              x={388 + n * 112}
              y={178}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fill={COLORS.muted}
            >
              Greeting
            </text>
            <text
              x={388 + n * 112}
              y={201}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="15"
              fontWeight="700"
              fill={COLORS.text}
            >
              Hello
            </text>
          </g>
        ))}
        <text
          x={450}
          y={286}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          {i === 0
            ? "Parent container"
            : i === 1
              ? "Two component instances"
              : "Two Text outputs committed"}
        </text>
      </g>
    );
  }
  if (kind === "props") {
    return (
      <g key={i} className="motionScene">
        <rect
          x={60}
          y={128}
          width={168}
          height={94}
          rx="16"
          fill={COLORS.card}
          stroke={COLORS.blue}
        />
        <text
          x={144}
          y={154}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.blue}
        >
          PARENT
        </text>
        <text
          x={144}
          y={184}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
          fill={COLORS.text}
        >
          name="Omar"
        </text>
        <Arrow x1={236} x2={318} y={176} color={accent} />
        {phone}
        <text
          x={450}
          y={150}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.muted}
        >
          Hello receives {"{name}"}
        </text>
        <text
          x={450}
          y={200}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="24"
          fontWeight="800"
          fill={COLORS.text}
        >
          Hello Omar
        </text>
        <text
          x={450}
          y={258}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={i >= 2 ? COLORS.green : COLORS.muted}
        >
          {i === 0
            ? "prop passed"
            : i === 1
              ? "props object received"
              : "render committed"}
        </text>
        <text
          x={660}
          y={142}
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fill={COLORS.green}
        >
          {value}
        </text>
      </g>
    );
  }
  if (kind === "counter") {
    const count =
      spec.values
        ?.slice(0, i + 1)
        .reverse()
        .find((v) => /^\d+$/.test(v)) ?? "0";
    const pressed = value === "pressed";
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={450}
          y={128}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          useState(0)
        </text>
        <rect
          x={396}
          y={146}
          width={108}
          height={54}
          rx="14"
          fill="#221f42"
          stroke={accent}
        />
        <text
          x={450}
          y={184}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="32"
          fontWeight="800"
          fill={COLORS.text}
        >
          {count}
        </text>
        <g className={pressed ? "motionPress" : ""}>
          <rect x={408} y={218} width={84} height={34} rx="10" fill={accent} />
          <text
            x={450}
            y={240}
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="13"
            fontWeight="700"
            fill="#131323"
          >
            Add +1
          </text>
        </g>
        <text
          x={640}
          y={136}
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fill={COLORS.muted}
        >
          setCount(c =&gt; c + 1)
        </text>
        <text
          x={640}
          y={164}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={value === "queued" ? COLORS.amber : COLORS.green}
        >
          {label}
        </text>
      </g>
    );
  }
  if (kind === "effect") {
    const active = value;
    return (
      <g key={i} className="motionScene">
        {phone}
        {["General", "Tech"].map((room, j) => {
          const x = 322 + j * 132;
          const on = active === room && i !== 1 && i !== 2;
          return (
            <g key={room}>
              <rect
                x={x}
                y={150}
                width={112}
                height={72}
                rx="14"
                fill={on ? "#1d3a33" : COLORS.card}
                stroke={on ? COLORS.green : COLORS.border}
                strokeWidth={on ? 2 : 1}
              />
              <text
                x={x + 56}
                y={178}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fill={COLORS.muted}
              >
                ROOM
              </text>
              <text
                x={x + 56}
                y={202}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="16"
                fontWeight="700"
                fill={COLORS.text}
              >
                {room}
              </text>
            </g>
          );
        })}
        <text
          x={450}
          y={256}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fill={COLORS.green}
        >
          {i === 0
            ? "connect(General)"
            : i === 1
              ? "room changes → cleanup runs first"
              : i === 2
                ? "disconnect(General)"
                : "connect(Tech)"}
        </text>
      </g>
    );
  }
  if (kind === "view") {
    const pad = [16, 28, 16, 16][i] ?? 16;
    return (
      <g key={i} className="motionScene">
        {phone}
        <rect
          x={322}
          y={122}
          width={256}
          height={126}
          rx="14"
          fill={COLORS.card}
          stroke={COLORS.blue}
          strokeDasharray="6 5"
        />
        <text
          x={334}
          y={140}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          fill={COLORS.blue}
        >
          &lt;View style={"{{padding: " + pad + "}}"}&gt;
        </text>
        <rect
          x={322 + pad}
          y={122 + pad}
          width={256 - pad * 2}
          height={126 - pad * 2}
          rx="10"
          fill="#27214b"
          stroke={COLORS.green}
        />
        <text
          x={450}
          y={194}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="17"
          fontWeight="700"
          fill={COLORS.text}
        >
          Hello world
        </text>
        <text
          x={600}
          y={142}
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.green}
        >
          &lt;Text&gt;
        </text>
      </g>
    );
  }
  if (kind === "input" || kind === "countdown") {
    const textValue = value;
    const left =
      kind === "countdown" ? Math.max(0, 10 - textValue.length) : null;
    return (
      <g key={i} className="motionScene">
        {phone}
        <rect
          x={322}
          y={132}
          width={256}
          height={50}
          rx="12"
          fill="#0c1020"
          stroke={accent}
          strokeWidth="1.5"
        />
        <text
          x={338}
          y={160}
          fontFamily="JetBrains Mono, monospace"
          fontSize="16"
          fill={COLORS.text}
        >
          {textValue}
          <tspan className="motionCaret" fill={accent}>
            ▏
          </tspan>
        </text>
        <text
          x={338}
          y={206}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          {kind === "countdown"
            ? `characters remaining: ${left}`
            : `onChangeText · ${textValue.length} chars`}
        </text>
        {kind === "countdown" ? (
          <>
            <rect
              x={322}
              y={224}
              width={256}
              height={12}
              rx="6"
              fill="#222745"
            />
            <rect
              x={322}
              y={224}
              width={Math.max(8, (256 * Math.min(10, textValue.length)) / 10)}
              height={12}
              rx="6"
              fill={accent}
              className="motionBar"
            />
            <text
              x={450}
              y={260}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="12"
              fill={left === 0 ? COLORS.amber : COLORS.green}
            >
              {left === 0 ? "Clamped at 0" : "10 - value.length"}
            </text>
          </>
        ) : (
          <text
            x={600}
            y={160}
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fill={COLORS.green}
          >
            value = state
          </text>
        )}
      </g>
    );
  }
  if (kind === "press" || kind === "feedback") {
    const stateName = value || "Idle";
    const pressed = stateName === "Pressed" || stateName === "pressed";
    return (
      <g key={i} className="motionScene">
        <rect
          x={194}
          y={128}
          width={512}
          height={142}
          rx="22"
          fill={COLORS.card}
          stroke={COLORS.border}
        />
        <text
          x={220}
          y={156}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.6"
          fill={COLORS.muted}
        >
          PRESSABLE
        </text>
        <g
          className={pressed ? "motionPress" : ""}
          style={{ transformOrigin: "450px 190px" }}
        >
          <rect x={330} y={166} width={240} height={58} rx="16" fill={accent} />
          <text
            x={450}
            y={202}
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="18"
            fontWeight="800"
            fill="#141323"
          >
            {stateName === "pressed" ? "Pressed" : stateName}
          </text>
        </g>
        {pressed && (
          <circle
            cx="540"
            cy="180"
            r="12"
            fill="#fff"
            opacity="0.35"
            className="motionRipple"
          />
        )}
        <text
          x={450}
          y={252}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.muted}
        >
          onPress → setOn(!on)
        </text>
      </g>
    );
  }
  if (kind === "flatlist" || kind === "window") {
    const rowIndexes =
      kind === "window"
        ? (spec.values?.[i] ?? "1-4").split("-").map(Number)
        : null;
    const selected = kind === "flatlist" ? Number(value) - 1 : -1;
    return (
      <g key={i} className="motionScene">
        {phone}
        {[1, 2, 3, 4].map((n) => {
          const y = 108 + (n - 1) * 39;
          const inWindow = rowIndexes
            ? n >= rowIndexes[0] && n <= rowIndexes[1]
            : false;
          const active = kind === "window" ? inWindow : n - 1 === selected;
          return (
            <g key={n}>
              <rect
                x={318}
                y={y}
                width={264}
                height={32}
                rx="9"
                fill={active ? "#2a2552" : COLORS.card}
                stroke={active ? accent : COLORS.border}
                className="motionRow"
              />
              <circle
                cx={336}
                cy={y + 16}
                r="8"
                fill={active ? accent : "#2d3354"}
              />
              <text
                x={352}
                y={y + 20}
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fill={COLORS.text}
              >
                Task {n}
              </text>
              <text
                x={568}
                y={y + 20}
                textAnchor="end"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
                fill={COLORS.muted}
              >
                key-{n}
              </text>
            </g>
          );
        })}
        <text
          x={628}
          y={136}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.green}
        >
          {kind === "window" ? `window ${value}` : `highlight row ${value}`}
        </text>
      </g>
    );
  }
  if (kind === "nav" || kind === "route") {
    const topVisible = kind === "route" || i === 1 || i === 2;
    return (
      <g key={i} className="motionScene">
        {phone}
        <rect
          x={318}
          y={112}
          width={118}
          height={136}
          rx="14"
          fill={COLORS.card}
          stroke={COLORS.border}
        />
        <text
          x={331}
          y={134}
          fontFamily="Inter, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          fill={value === "Home" ? COLORS.green : COLORS.muted}
        >
          HOME
        </text>
        <text
          x={331}
          y={168}
          fontFamily="Inter, sans-serif"
          fontSize="17"
          fontWeight="700"
          fill={COLORS.text}
        >
          Home
        </text>
        <rect
          x={440}
          y={kind === "nav" && i === 2 ? 136 : i === 1 ? 122 : 122}
          width={146}
          height={112}
          rx="14"
          fill={kind === "route" || i === 1 ? "#242048" : COLORS.card}
          stroke={
            kind === "route" || i === 1 || i === 2 ? accent : COLORS.border
          }
          opacity={topVisible ? 1 : 0.25}
          className="motionFloat"
        />
        <text
          x={454}
          y={146}
          fontFamily="Inter, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          fill={accent}
        >
          {kind === "route" ? "MOVIE DETAIL" : "TOP OF STACK"}
        </text>
        <text
          x={454}
          y={184}
          fontFamily="Inter, sans-serif"
          fontSize={kind === "route" ? "20" : "18"}
          fontWeight="700"
          fill={COLORS.text}
        >
          {kind === "route" ? "Movie" : "Details"}
        </text>
        {kind === "route" && (
          <text
            x={454}
            y={212}
            fontFamily="JetBrains Mono, monospace"
            fontSize="12"
            fill={COLORS.green}
          >
            id = {value}
          </text>
        )}
        {kind === "nav" && (
          <Arrow
            x1={394}
            x2={434}
            y={180}
            color={i >= 1 ? accent : COLORS.border}
          />
        )}
        <text
          x={620}
          y={146}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          {kind === "route" ? "route params" : "push ↑ · pop ↓"}
        </text>
      </g>
    );
  }
  if (kind === "storage" || kind === "draft") {
    return (
      <g key={i} className="motionScene">
        {[
          { x: 66, t: "ARRAY / DRAFT", v: value },
          { x: 336, t: "JSON STRING", v: i >= 1 ? "stringify" : "…" },
          { x: 606, t: "ASYNC STORAGE", v: i >= 2 ? "saved" : "waiting" },
        ].map((b, j) => (
          <g key={b.t}>
            <rect
              x={b.x}
              y={128}
              width={228}
              height={110}
              rx="16"
              fill={
                j === (i >= 2 ? 2 : i >= 1 ? 1 : 0) ? "#1d2a3a" : COLORS.card
              }
              stroke={
                j === (i >= 2 ? 2 : i >= 1 ? 1 : 0)
                  ? COLORS.blue
                  : COLORS.border
              }
            />
            <text
              x={b.x + 16}
              y={154}
              fontFamily="Inter, sans-serif"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.4"
              fill={COLORS.blue}
            >
              {b.t}
            </text>
            <text
              x={b.x + 16}
              y={192}
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fill={COLORS.text}
            >
              {wrap(b.v, 24, 2)[0]}
            </text>
            <text
              x={b.x + 16}
              y={218}
              fontFamily="Inter, sans-serif"
              fontSize="10.5"
              fill={COLORS.muted}
            >
              {wrap(i >= 3 && j === 2 ? "getItem → JSON.parse" : b.v, 28, 1)[0]}
            </text>
          </g>
        ))}
        <Arrow x1={300} x2={332} y={183} color={COLORS.blue} />
        <Arrow x1={570} x2={602} y={183} color={COLORS.green} />
      </g>
    );
  }
  if (kind === "architecture") {
    return (
      <g key={i} className="motionScene">
        {["SERVICE", "FORMATTER", "VIEW"].map((t, j) => {
          const x = 54 + j * 272;
          const active = j === i;
          return (
            <g key={t}>
              <rect
                x={x}
                y={126}
                width={220}
                height={118}
                rx="18"
                fill={active ? "#26204a" : COLORS.card}
                stroke={active ? accent : COLORS.border}
                strokeWidth={active ? 2 : 1}
              />
              <text
                x={x + 18}
                y={154}
                fontFamily="Inter, sans-serif"
                fontSize="10"
                fontWeight="700"
                letterSpacing="1.5"
                fill={active ? accent : COLORS.muted}
              >
                {t}
              </text>
              <text
                x={x + 18}
                y={200}
                fontFamily="JetBrains Mono, monospace"
                fontSize="18"
                fill={COLORS.text}
              >
                {spec.values?.[j] ?? ""}
              </text>
              {j < 2 && (
                <Arrow
                  x1={x + 226}
                  x2={x + 266}
                  y={185}
                  color={active ? accent : COLORS.muted}
                />
              )}
            </g>
          );
        })}
      </g>
    );
  }
  if (kind === "labels") {
    const count = Number(value || 0);
    const spoken = count === 1 ? "1 message" : `${count} messages`;
    return (
      <g key={i} className="motionScene">
        {phone}
        <circle cx={404} cy={164} r="34" fill={accent} />
        <text
          x={404}
          y={175}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="28"
          fontWeight="800"
          fill="#141323"
        >
          {count}
        </text>
        <text
          x={454}
          y={170}
          fontFamily="Inter, sans-serif"
          fontSize="18"
          fontWeight="700"
          fill={COLORS.text}
        >
          {spoken}
        </text>
        <text
          x={334}
          y={224}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          accessibilityLabel
        </text>
        <text
          x={334}
          y={246}
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fill={COLORS.green}
        >
          "{spoken}"
        </text>
      </g>
    );
  }
  if (kind === "offset") {
    const offset = Number(value || 0);
    return (
      <g key={i} className="motionScene">
        {[0, 1, 2, 3].map((n) => (
          <g key={n}>
            <rect
              x={256}
              y={98 + n * 42}
              width={388}
              height={34}
              rx="9"
              fill={n === Math.round(offset / 56) ? "#282352" : COLORS.card}
              stroke={n === Math.round(offset / 56) ? accent : COLORS.border}
            />
            <text
              x={276}
              y={120 + n * 42}
              fontFamily="Inter, sans-serif"
              fontSize="12"
              fill={COLORS.text}
            >
              Row {n}
            </text>
          </g>
        ))}
        <rect
          x={220}
          y={98 + (offset / 56) * 42}
          width={8}
          height={34}
          rx="4"
          fill={COLORS.green}
          className="motionOffset"
        />
        <text
          x={680}
          y={144}
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fill={COLORS.green}
        >
          offset = {offset}
        </text>
        <text
          x={680}
          y={168}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          index × 56
        </text>
      </g>
    );
  }
  if (kind === "loadmore") {
    const pages = Number(value || 0);
    const items = Math.min(9, pages * 4);
    return (
      <g key={i} className="motionScene">
        {Array.from({ length: 9 }, (_, n) => {
          const x = 190 + (n % 3) * 128;
          const y = 104 + Math.floor(n / 3) * 46;
          const shown = n < items;
          return (
            <g
              key={n}
              className={shown ? "motionChip" : ""}
              style={{ animationDelay: `${n * 40}ms` }}
            >
              <rect
                x={x}
                y={y}
                width={112}
                height={34}
                rx="10"
                fill={COLORS.card}
                stroke={shown ? COLORS.green : COLORS.border}
                opacity={shown ? 1 : 0.25}
              />
              <text
                x={x + 56}
                y={y + 22}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fill={COLORS.text}
              >
                Item {n + 1}
              </text>
            </g>
          );
        })}
        <text
          x={660}
          y={142}
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fill={COLORS.green}
        >
          {items} items → {pages} page{pages === 1 ? "" : "s"}
        </text>
        <text
          x={660}
          y={166}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          ceil(items / 4)
        </text>
      </g>
    );
  }
  if (kind === "queue") {
    const queued = i === 0 ? 0 : i === 1 ? 1 : 2;
    const applied = i >= 3;
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={450}
          y={112}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.5"
          fill={COLORS.muted}
        >
          STATE
        </text>
        <rect
          x={390}
          y={122}
          width={120}
          height={62}
          rx="16"
          fill="#221f42"
          stroke={accent}
          strokeWidth="2"
        />
        <text
          x={450}
          y={164}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="32"
          fontWeight="800"
          fill={COLORS.text}
        >
          {applied ? "2" : "0"}
        </text>
        {[0, 1].map((n) => {
          const on = n < queued;
          return (
            <g
              key={n}
              className={on && !applied ? "motionChip" : ""}
              style={{ animationDelay: `${n * 80}ms` }}
            >
              <rect
                x={322 + n * 140}
                y={198}
                width={128}
                height={36}
                rx="10"
                fill={on ? "#26204a" : COLORS.card}
                stroke={on ? accent : COLORS.border}
                strokeDasharray={on ? undefined : "4 4"}
              />
              <text
                x={386 + n * 140}
                y={221}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
                fill={on ? COLORS.text : COLORS.muted}
              >
                {on ? (applied ? "applied +1" : "queued +1") : "empty slot"}
              </text>
            </g>
          );
        })}
        <text
          x={450}
          y={264}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.green}
        >
          {i === 0
            ? "Press twice before React re-renders"
            : applied
              ? "Both updaters used the previous value"
              : "Each updater runs in order: v => v + 1"}
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          FUNCTIONAL UPDATES
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.text}
        >
          setCount(v =&gt; v + 1)
        </text>
        <text
          x={636}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Queue two updates,
        </text>
        <text
          x={636}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          then render once.
        </text>
      </g>
    );
  }
  if (kind === "snapshot") {
    const committed = i >= 3;
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={450}
          y={112}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.5"
          fill={COLORS.muted}
        >
          RENDER STATE
        </text>
        <rect
          x={390}
          y={122}
          width={120}
          height={58}
          rx="16"
          fill="#221f42"
          stroke={accent}
          strokeWidth="2"
        />
        <text
          x={450}
          y={162}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="32"
          fontWeight="800"
          fill={COLORS.text}
        >
          {committed ? "4" : "3"}
        </text>
        <rect
          x={322}
          y={194}
          width={256}
          height={42}
          rx="12"
          fill={i >= 1 ? "#26204a" : COLORS.card}
          stroke={i >= 1 ? COLORS.blue : COLORS.border}
        />
        <text
          x={338}
          y={220}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.text}
        >
          {i >= 1 ? "handler captured: 3" : "handler not called yet"}
        </text>
        <text
          x={450}
          y={262}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.green}
        >
          {i === 0
            ? "This render created the handler"
            : i === 1
              ? "The closure still sees 3"
              : i === 2
                ? "Queue 3 + 1 without mutating 3"
                : "Fresh render displays 4"}
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          STATE SNAPSHOT
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.text}
        >
          setCount(3 + 1)
        </text>
        <text
          x={636}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          One render = one
        </text>
        <text
          x={636}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          fixed snapshot.
        </text>
      </g>
    );
  }
  if (kind === "toggle") {
    const picked = value.split(",").filter(Boolean);
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={116}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          SELECTED IDS
        </text>
        {picked.map((v, j) => (
          <g
            key={v}
            className="motionChip"
            style={{ animationDelay: `${j * 60}ms` }}
          >
            <rect
              x={326 + j * 82}
              y={132}
              width={68}
              height={48}
              rx="12"
              fill={v === "4" ? "#2f265e" : COLORS.card}
              stroke={v === "4" ? accent : COLORS.border}
              strokeWidth={v === "4" ? 2 : 1}
            />
            <text
              x={360 + j * 82}
              y={162}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="16"
              fill={COLORS.text}
            >
              {v}
            </text>
          </g>
        ))}
        {picked.length < 3 && (
          <g>
            <rect
              x={490}
              y={132}
              width={68}
              height={48}
              rx="12"
              fill="none"
              stroke={COLORS.muted}
              strokeDasharray="5 4"
            />
            <text
              x={524}
              y={161}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="10"
              fill={COLORS.muted}
            >
              off
            </text>
          </g>
        )}
        <text
          x={450}
          y={220}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.green}
        >
          x.includes(4) ? x.filter(n =&gt; n !== 4) : [...x, 4]
        </text>
        <text
          x={450}
          y={250}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          {picked.includes("4")
            ? "4 is selected: tapping removes it"
            : "4 is missing: tapping appends it"}
        </text>
        <text
          x={640}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          TOGGLE MEMBERSHIP
        </text>
        <text
          x={640}
          y={168}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          present -&gt; filter it out
        </text>
        <text
          x={640}
          y={190}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          missing -&gt; append it
        </text>
        <text
          x={640}
          y={212}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.green}
        >
          always a new array
        </text>
      </g>
    );
  }
  if (kind === "immutable-edit") {
    const items = value.split(",").filter(Boolean);
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={116}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={i >= 2 ? COLORS.green : COLORS.muted}
        >
          {i >= 2 ? "NEW COPY" : "ORIGINAL ARRAY"}
        </text>
        {items.map((v, j) => {
          const replaced = v === "40";
          const matched = i === 1 && v === "4";
          return (
            <g
              key={j}
              className={replaced ? "motionChip" : ""}
              style={{ animationDelay: `${j * 60}ms` }}
            >
              <rect
                x={326 + j * 84}
                y={132}
                width={70}
                height={48}
                rx="12"
                fill={replaced ? "#17342c" : matched ? "#332b26" : COLORS.card}
                stroke={
                  replaced
                    ? COLORS.green
                    : matched
                      ? COLORS.amber
                      : COLORS.border
                }
                strokeWidth={replaced || matched ? 2 : 1}
              />
              <text
                x={361 + j * 84}
                y={162}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="16"
                fill={COLORS.text}
              >
                {v}
              </text>
            </g>
          );
        })}
        <text
          x={450}
          y={212}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          {i >= 2
            ? "original is still [2, 4, 6]"
            : i === 1
              ? "4 matches -> return 40"
              : "Read the current list"}
        </text>
        <text
          x={450}
          y={252}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.green}
        >
          {i === 0
            ? "Render the original array"
            : i === 1
              ? "Map checks every entry"
              : "Map committed a fresh array"}
        </text>
        <text
          x={640}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          IMMUTABLE EDIT
        </text>
        <text
          x={640}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.text}
        >
          x.map(n =&gt; n === 4 ? 40 : n)
        </text>
        <text
          x={640}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Never edit the old
        </text>
        <text
          x={640}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          array in place.
        </text>
      </g>
    );
  }
  if (kind === "remove-index") {
    const removed = i >= 1;
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={112}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          ROWS BY POSITION
        </text>
        {["A", "B", "C"].map((v, j) => {
          const dropping = removed && !(i >= 3 && v === "B");
          return (
            <g key={v}>
              <rect
                x={322}
                y={124 + j * 48}
                width={256}
                height={38}
                rx="10"
                fill={dropping && v === "B" ? "#2b1f32" : COLORS.card}
                stroke={dropping && v === "B" ? COLORS.pink : COLORS.border}
                strokeDasharray={dropping && v === "B" ? "5 4" : undefined}
              />
              <text
                x={338}
                y={148 + j * 48}
                fontFamily="JetBrains Mono, monospace"
                fontSize="12"
                fill={COLORS.text}
              >
                [{j}] {v}
              </text>
              {dropping && v === "B" && (
                <text
                  x={562}
                  y={148 + j * 48}
                  textAnchor="end"
                  fontFamily="Inter, sans-serif"
                  fontSize="10"
                  fill={COLORS.pink}
                >
                  filtered out
                </text>
              )}
            </g>
          );
        })}
        <text
          x={450}
          y={278}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10.5"
          fill={COLORS.green}
        >
          {i >= 3 ? "Result: A, C" : "filter skips index 1, keeps the others"}
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          REMOVE BY POSITION
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.text}
        >
          x.filter((_, i) =&gt; i !== 1)
        </text>
        <text
          x={636}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Use stable IDs when
        </text>
        <text
          x={636}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          rows can reorder.
        </text>
      </g>
    );
  }
  if (kind === "default-props") {
    const propText =
      i <= 1 ? "undefined" : value === "" ? '""' : JSON.stringify(value);
    const shown = i <= 1 ? "Guest" : value === "" ? '""' : value;
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={114}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          PROP VALUE
        </text>
        <rect
          x={322}
          y={124}
          width={256}
          height={44}
          rx="12"
          fill="#0c1020"
          stroke={i >= 2 ? accent : COLORS.border}
        />
        <text
          x={338}
          y={152}
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
          fill={COLORS.text}
        >
          name = {propText}
        </text>
        <text
          x={322}
          y={198}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          RENDERED GREETING
        </text>
        <rect
          x={322}
          y={208}
          width={256}
          height={46}
          rx="12"
          fill="#17342c"
          stroke={COLORS.green}
        />
        <text
          x={450}
          y={238}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="17"
          fontWeight="700"
          fill={COLORS.text}
        >
          Hello, {shown}
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          DEFAULT PROPS
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.text}
        >
          name === undefined
        </text>
        <text
          x={636}
          y={186}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.text}
        >
          ? &quot;Guest&quot; : name
        </text>
        <text
          x={636}
          y={212}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Empty string is real.
        </text>
      </g>
    );
  }
  if (kind === "derived") {
    const items = value.split(",").filter(Boolean);
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={114}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          SOURCE ITEMS
        </text>
        {items.map((v, j) => {
          const over = Number(v) > 3;
          return (
            <g
              key={v}
              className={i >= 1 && over ? "motionChip" : ""}
              style={{ animationDelay: `${j * 55}ms` }}
            >
              <rect
                x={326 + j * 60}
                y={126}
                width={52}
                height={44}
                rx="10"
                fill={i >= 1 && over ? "#17342c" : COLORS.card}
                stroke={i >= 1 && over ? COLORS.green : COLORS.border}
              />
              <text
                x={352 + j * 60}
                y={154}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="14"
                fill={COLORS.text}
              >
                {v}
              </text>
            </g>
          );
        })}
        <circle
          cx={566}
          cy={176}
          r="28"
          fill={i >= 2 ? accent : COLORS.card}
          stroke={i >= 2 ? accent : COLORS.border}
        />
        <text
          x={566}
          y={184}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize={i >= 2 ? "20" : "13"}
          fontWeight="800"
          fill={i >= 2 ? "#141323" : COLORS.muted}
        >
          {i >= 2 ? "3" : "?"}
        </text>
        <text
          x={322}
          y={184}
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fontWeight="700"
          fill={COLORS.green}
        >
          Badge = visible.length
        </text>
        <text
          x={322}
          y={204}
          fontFamily="Inter, sans-serif"
          fontSize="10.5"
          fill={COLORS.muted}
        >
          shown only when above 3
        </text>
        <text
          x={450}
          y={260}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.green}
        >
          items.filter(n =&gt; n &gt; 3).length
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          DERIVED STATE
        </text>
        <text
          x={636}
          y={168}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Compute the badge
        </text>
        <text
          x={636}
          y={188}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          during render. No
        </text>
        <text
          x={636}
          y={208}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          extra useState.
        </text>
      </g>
    );
  }
  if (kind === "conditional") {
    const showList = i >= 2;
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={112}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          {showList ? "<List />" : "<EmptyState />"}
        </text>
        {showList ? (
          [0, 1].map((n) => (
            <g
              key={n}
              className="motionChip"
              style={{ animationDelay: `${n * 70}ms` }}
            >
              <rect
                x={322}
                y={126 + n * 46}
                width={256}
                height={36}
                rx="10"
                fill="#242046"
                stroke={accent}
              />
              <circle cx={342} cy={144 + n * 46} r="8" fill={accent} />
              <text
                x={358}
                y={148 + n * 46}
                fontFamily="Inter, sans-serif"
                fontSize="12"
                fill={COLORS.text}
              >
                Task {n + 1}
              </text>
            </g>
          ))
        ) : (
          <>
            <circle
              cx={450}
              cy={170}
              r="34"
              fill={COLORS.card}
              stroke={COLORS.border}
              strokeDasharray="5 4"
            />
            <text
              x={450}
              y={177}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="20"
              fill={COLORS.muted}
            >
              0
            </text>
            <text
              x={450}
              y={226}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="12"
              fill={COLORS.muted}
            >
              Nothing to show yet
            </text>
          </>
        )}
        <text
          x={450}
          y={252}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.green}
        >
          count &gt; 0 ? &lt;List /&gt; : &lt;EmptyState /&gt;
        </text>
        <text
          x={640}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          CONDITIONAL RENDER
        </text>
        <text
          x={640}
          y={168}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          The ternary picks
        </text>
        <text
          x={640}
          y={188}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          exactly one UI
        </text>
        <text
          x={640}
          y={208}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          branch per render.
        </text>
      </g>
    );
  }
  if (kind === "keys") {
    const ids = value.split(",").filter(Boolean);
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={112}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          ROWS KEYED BY TASK ID
        </text>
        {ids.map((id, j) => {
          const moved = i >= 1 && id === "102";
          return (
            <g key={id}>
              <rect
                x={322}
                y={124 + j * 46}
                width={256}
                height={36}
                rx="10"
                fill={moved ? "#242046" : COLORS.card}
                stroke={moved ? accent : COLORS.border}
                strokeWidth={moved ? 2 : 1}
              />
              <text
                x={338}
                y={147 + j * 46}
                fontFamily="Inter, sans-serif"
                fontSize="12"
                fill={COLORS.text}
              >
                Task {id}
              </text>
              <text
                x={562}
                y={147 + j * 46}
                textAnchor="end"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                fill={moved ? accent : COLORS.muted}
              >
                key=&quot;task-{id}&quot;
              </text>
            </g>
          );
        })}
        <text
          x={450}
          y={270}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10.5"
          fill={COLORS.green}
        >
          {i === 0
            ? "Original order"
            : "Task 102 moved while its key stayed with it"}
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          STABLE LIST KEYS
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.text}
        >
          key=&#123;task.id&#125;
        </text>
        <text
          x={636}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Never use array
        </text>
        <text
          x={636}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          index as a key.
        </text>
      </g>
    );
  }
  if (kind === "controlled-limit") {
    const raw = i === 0 ? "N" : "Native";
    const pct = Math.min(1, value.length / 5);
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={114}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          CONTROLLED TEXTINPUT
        </text>
        <rect
          x={322}
          y={124}
          width={256}
          height={46}
          rx="12"
          fill="#0c1020"
          stroke={accent}
          strokeWidth="1.5"
        />
        <text
          x={338}
          y={154}
          fontFamily="JetBrains Mono, monospace"
          fontSize="17"
          fill={COLORS.text}
        >
          {value}
          <tspan fill={accent}>|</tspan>
        </text>
        <text
          x={322}
          y={194}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          raw input: &quot;{raw}&quot;
        </text>
        <rect x={322} y={206} width={256} height={12} rx="6" fill="#222745" />
        <rect
          x={322}
          y={206}
          width={Math.max(8, 256 * pct)}
          height={12}
          rx="6"
          fill={pct >= 1 ? COLORS.amber : COLORS.green}
          className="motionBar"
        />
        <text
          x={450}
          y={240}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={pct >= 1 ? COLORS.amber : COLORS.green}
        >
          {value.length} / 5 characters {pct >= 1 ? "· capped" : ""}
        </text>
        <text
          x={450}
          y={264}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10.5"
          fill={COLORS.muted}
        >
          onChangeText =&gt; setText(next.slice(0, 5))
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          CONTROLLED LIMIT
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.text}
        >
          value.slice(0, 5)
        </text>
        <text
          x={636}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          State and field
        </text>
        <text
          x={636}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          always agree.
        </text>
      </g>
    );
  }
  if (kind === "effect-deps") {
    const runs = i === 0 || i === 2;
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={450}
          y={112}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.5"
          fill={COLORS.muted}
        >
          DEPENDENCY
        </text>
        <rect
          x={378}
          y={122}
          width={144}
          height={42}
          rx="12"
          fill="#221f42"
          stroke={accent}
        />
        <text
          x={450}
          y={150}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fill={COLORS.text}
        >
          count = {value}
        </text>
        <rect
          x={322}
          y={182}
          width={256}
          height={42}
          rx="12"
          fill={runs ? "#17342c" : COLORS.card}
          stroke={runs ? COLORS.green : COLORS.border}
          strokeDasharray={runs ? undefined : "5 4"}
          className={runs ? "motionChip" : ""}
        />
        <text
          x={450}
          y={208}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fontWeight="700"
          fill={runs ? COLORS.green : COLORS.muted}
        >
          {runs ? "useEffect runs" : "useEffect skipped"}
        </text>
        <text
          x={450}
          y={250}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          {i === 0
            ? "Mount: run once"
            : i === 1
              ? "Same value: Object.is(prev, next) is true"
              : i === 2
                ? "Dependency changed: clean up and run again"
                : "Same value again: nothing to clean up"}
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          EFFECT DEPS
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={COLORS.text}
        >
          useEffect(fn, [count])
        </text>
        <text
          x={636}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Mount plus each
        </text>
        <text
          x={636}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          real change.
        </text>
      </g>
    );
  }
  if (kind === "validation") {
    const valid = value.trim().length > 0;
    const blank = value.trim().length === 0;
    return (
      <g key={i} className="motionScene">
        {phone}
        <text
          x={322}
          y={114}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          CONTROLLED FIELD
        </text>
        <rect
          x={322}
          y={124}
          width={256}
          height={44}
          rx="12"
          fill="#0c1020"
          stroke={valid ? COLORS.green : COLORS.border}
          strokeWidth="1.5"
        />
        <text
          x={338}
          y={153}
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fill={COLORS.text}
        >
          {blank ? 'raw: "   "' : `raw: "${value}"`}
        </text>
        <text
          x={322}
          y={194}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          trimmed: {valid ? `"${value.trim()}"` : '""'}
        </text>
        <rect
          x={322}
          y={210}
          width={256}
          height={44}
          rx="12"
          fill={valid ? "#17342c" : "#222745"}
          stroke={valid ? COLORS.green : COLORS.border}
        />
        <text
          x={450}
          y={238}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="13"
          fontWeight="700"
          fill={valid ? COLORS.text : COLORS.muted}
        >
          {valid ? "Submit" : "Submit (disabled)"}
        </text>
        <text
          x={450}
          y={276}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10.5"
          fill={valid ? COLORS.green : COLORS.amber}
        >
          {valid
            ? "Meaningful text unlocks submit"
            : "Trim removes every space, so submit stays off"}
        </text>
        <text
          x={636}
          y={140}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.blue}
        >
          INPUT VALIDATION
        </text>
        <text
          x={636}
          y={166}
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fill={COLORS.text}
        >
          text.trim().length &gt; 0
        </text>
        <text
          x={636}
          y={196}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          Never let spaces
        </text>
        <text
          x={636}
          y={214}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          enable a button.
        </text>
      </g>
    );
  }
  if (kind === "sections") {
    const even = i >= 1 ? ["2", "4", "6"] : [];
    const odd = i >= 2 ? ["1"] : [];
    return (
      <g key={i} className="motionScene">
        <text
          x={64}
          y={102}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.4"
          fill={COLORS.muted}
        >
          MIXED ITEMS
        </text>
        {["2", "4", "6", "1"].map((v, j) => (
          <g key={v}>
            <rect
              x={64 + j * 68}
              y={114}
              width={54}
              height={36}
              rx="9"
              fill="#1b2140"
              stroke={COLORS.border}
            />
            <text
              x={91 + j * 68}
              y={138}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="14"
              fill={COLORS.text}
            >
              {v}
            </text>
          </g>
        ))}
        <rect
          x={64}
          y={178}
          width={350}
          height={90}
          rx="14"
          fill={COLORS.card}
          stroke={COLORS.border}
        />
        <text
          x={82}
          y={202}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          fill={COLORS.green}
        >
          EVEN SECTION
        </text>
        {even.map((v, j) => (
          <g key={v} className="motionChip">
            <rect
              x={82 + j * 74}
              y={214}
              width={62}
              height={34}
              rx="9"
              fill="#17342c"
              stroke={COLORS.green}
            />
            <text
              x={113 + j * 74}
              y={236}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fill={COLORS.text}
            >
              {v}
            </text>
          </g>
        ))}
        <rect
          x={470}
          y={178}
          width={300}
          height={90}
          rx="14"
          fill={COLORS.card}
          stroke={COLORS.border}
        />
        <text
          x={488}
          y={202}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          fill={COLORS.pink}
        >
          ODD SECTION
        </text>
        {odd.map((v) => (
          <g key={v} className="motionChip">
            <rect
              x={488}
              y={214}
              width={62}
              height={34}
              rx="9"
              fill="#3b263d"
              stroke={COLORS.pink}
            />
            <text
              x={519}
              y={236}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fill={COLORS.text}
            >
              {v}
            </text>
          </g>
        ))}
      </g>
    );
  }
  return (
    <g key={i} className="motionScene">
      {phone}
      <text
        x={450}
        y={176}
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="24"
        fontWeight="700"
        fill={COLORS.text}
      >
        {wrap(label, 22, 2)[0]}
      </text>
    </g>
  );
}

function StyleView({
  spec,
  i,
  accent,
}: {
  spec: MotionSpec;
  i: number;
  accent: string;
}) {
  const kind = spec.kind ?? "flex";
  const v = spec.values?.[i] ?? "";
  const label = spec.labels[i] ?? "";
  const num = Number(v);
  const frame = (
    <rect
      x={294}
      y={84}
      width={312}
      height={190}
      rx="20"
      fill="#0d1020"
      stroke={COLORS.border}
      strokeWidth="2"
    />
  );
  if (kind === "flex") {
    const row = v !== "column";
    return (
      <g key={i} className="motionScene">
        {frame}
        {[0, 1, 2].map((n) => {
          const x = row ? 328 + n * 84 : 430;
          const y = row ? 166 : 106 + n * 48;
          return (
            <rect
              key={n}
              x={x}
              y={y}
              width={64}
              height={38}
              rx="10"
              fill={[accent, COLORS.green, COLORS.pink][n]}
              className="motionTile"
            />
          );
        })}
        <line
          x1={row ? 320 : 310}
          y1={row ? 266 : 96}
          x2={row ? 574 : 310}
          y2={row ? 266 : 266}
          stroke={COLORS.text}
          strokeWidth="2.5"
        />
        <path
          d={row ? "M566 259 L578 266 L566 273" : "M303 258 L310 269 L317 258"}
          fill="none"
          stroke={COLORS.text}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text
          x={632}
          y={144}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={accent}
        >
          {row ? "flexDirection: row" : "flexDirection: column"}
        </text>
        <text
          x={632}
          y={168}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          justifyContent: center
        </text>
        <text
          x={632}
          y={192}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          alignItems: center
        </text>
        <text
          x={632}
          y={228}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.green}
        >
          {row ? "main = horizontal" : "main = vertical"}
        </text>
      </g>
    );
  }
  if (kind === "spacing") {
    const margin = v === "margin" || v === "both" ? 32 : 12;
    const padding = v === "padding" || v === "both" ? 34 : 16;
    return (
      <g key={i} className="motionScene">
        <rect
          x={310}
          y={98}
          width={280}
          height={160}
          rx="14"
          fill="none"
          stroke={COLORS.muted}
          strokeDasharray="6 5"
        />
        <rect
          x={310 + margin}
          y={98 + margin}
          width={280 - margin * 2}
          height={160 - margin * 2}
          rx="14"
          fill="#26214a"
          stroke={accent}
          strokeWidth="2"
          className="motionTile"
        />
        <rect
          x={310 + margin + padding}
          y={98 + margin + padding}
          width={280 - (margin + padding) * 2}
          height={160 - (margin + padding) * 2}
          rx="10"
          fill={accent}
        />
        <text
          x={450}
          y={180}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="15"
          fontWeight="700"
          fill="#141323"
        >
          Content
        </text>
        <text
          x={632}
          y={132}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          margin: {margin} (outside)
        </text>
        <text
          x={632}
          y={158}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          padding: {padding} (inside)
        </text>
        <text
          x={632}
          y={190}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.green}
        >
          {label}
        </text>
      </g>
    );
  }
  if (kind === "radius") {
    return (
      <g key={i} className="motionScene">
        <rect
          x={365}
          y={98}
          width={160}
          height={160}
          rx={num}
          fill={accent}
          className="motionRadius"
        />
        <text
          x={445}
          y={188}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="14"
          fontWeight="700"
          fill="#141323"
        >
          borderRadius {num}
        </text>
        <text
          x={620}
          y={152}
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fill={COLORS.muted}
        >
          128 × 128 square
        </text>
        <text
          x={620}
          y={180}
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fill={num === 64 ? COLORS.green : COLORS.muted}
        >
          {num === 64 ? "64 = half side → circle" : "rounded corners"}
        </text>
      </g>
    );
  }
  if (kind === "opacity") {
    const op = Math.max(0, Math.min(1, num));
    return (
      <g key={i} className="motionScene">
        {[1, 0.65, 0.3].map((base, j) => (
          <rect
            key={j}
            x={318 + j * 88}
            y={112}
            width={64}
            height={132}
            rx="12"
            fill={accent}
            opacity={Math.min(1, op * base + 0.08)}
            className="motionTile"
          />
        ))}
        <text
          x={680}
          y={164}
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fill={COLORS.green}
        >
          opacity = {op}
        </text>
        <text
          x={680}
          y={190}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          clamped 0 → 1
        </text>
      </g>
    );
  }
  if (
    kind === "columns" ||
    kind === "flexRatio" ||
    kind === "center" ||
    kind === "responsive" ||
    kind === "maxWidth"
  ) {
    const cols =
      kind === "flexRatio"
        ? 2
        : kind === "responsive"
          ? Math.max(1, Math.round(num))
          : kind === "columns"
            ? 2
            : 1;
    const ratio = kind === "flexRatio" ? [1, 3] : Array(cols).fill(1);
    const total = ratio.reduce((a, b) => a + b, 0);
    const innerW = kind === "flexRatio" ? 252 : 252;
    const gap = 10;
    let cursor = 324;
    const widths = ratio.map((r) => ((innerW - gap * (cols - 1)) * r) / total);
    if (kind === "center") {
      const margin = Math.min(90, Math.max(4, num * 0.44));
      cursor = 310 + margin;
    }
    if (kind === "maxWidth") {
      const maxCap = Math.min(252, (num / 560) * 252);
      widths.splice(0, widths.length, maxCap);
    }
    return (
      <g key={i} className="motionScene">
        {frame}
        {widths.map((w, j) => {
          const x = cursor;
          cursor += w + gap;
          return (
            <g key={j}>
              <rect
                x={x}
                y={124}
                width={w}
                height={102}
                rx="12"
                fill={j === 0 ? "#282352" : COLORS.card}
                stroke={accent}
                className="motionTile"
              />
              <text
                x={x + w / 2}
                y={180}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="12"
                fill={COLORS.text}
              >
                {kind === "columns"
                  ? `${v}w`
                  : kind === "flexRatio"
                    ? ratio[j]
                    : `Col ${j + 1}`}
              </text>
            </g>
          );
        })}
        <text
          x={628}
          y={142}
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fill={COLORS.green}
        >
          {label}
        </text>
        <text
          x={628}
          y={168}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          {kind === "flexRatio"
            ? "flex: 1 + flex: 3"
            : kind === "center"
              ? "equal margins each side"
              : kind === "maxWidth"
                ? "maxWidth: 560"
                : kind === "responsive"
                  ? "columns from width"
                  : "width - padding - gap"}
        </text>
      </g>
    );
  }
  if (kind === "pill") {
    const h = i === 0 ? 32 : i === 1 ? 36 : 44;
    return (
      <g key={i} className="motionScene">
        <rect
          x={336}
          y={164 - h / 2}
          width={228}
          height={h}
          rx={num}
          fill={accent}
          className="motionTile"
        />
        <text
          x={450}
          y={170}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="13"
          fontWeight="700"
          fill="#141323"
        >
          Save changes
        </text>
        <text
          x={620}
          y={152}
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fill={COLORS.green}
        >
          height {h} → radius {num}
        </text>
        <text
          x={620}
          y={178}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          radius = height / 2
        </text>
      </g>
    );
  }
  if (kind === "aspect") {
    const width = Number(v);
    const h = Math.round(width * 0.56);
    return (
      <g key={i} className="motionScene">
        <rect
          x={450 - width / 2}
          y={142 - h / 2}
          width={width}
          height={h}
          rx="12"
          fill="#22203e"
          stroke={accent}
          strokeWidth="2"
          className="motionTile"
        />
        <polygon
          points={`${438 - width / 2},${132 - h / 2} ${438 - width / 2},${162 - h / 2} ${468 - width / 2},${147 - h / 2}`}
          fill={accent}
        />
        <text
          x={640}
          y={142}
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fill={COLORS.green}
        >
          width {width} → h {Math.round((width * 9) / 16)}
        </text>
        <text
          x={640}
          y={166}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          aspectRatio 16 : 9
        </text>
      </g>
    );
  }
  if (kind === "wrap") {
    const rows = Math.round(num);
    const count = rows === 0 ? 0 : rows === 1 ? 3 : 4;
    return (
      <g key={i} className="motionScene">
        {Array.from({ length: count }, (_, n) => {
          const x = 320 + (n % 3) * 88;
          const y = 112 + Math.floor(n / 3) * 68;
          return (
            <g key={n} className="motionChip">
              <rect
                x={x}
                y={y}
                width={72}
                height={50}
                rx="12"
                fill={accent}
                opacity={0.85}
              />
              <text
                x={x + 36}
                y={y + 31}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="13"
                fontWeight="700"
                fill="#141323"
              >
                {n + 1}
              </text>
            </g>
          );
        })}
        <text
          x={650}
          y={142}
          fontFamily="Inter, sans-serif"
          fontSize="12"
          fill={COLORS.green}
        >
          {rows} row{rows === 1 ? "" : "s"} · {count} tiles
        </text>
        <text
          x={650}
          y={166}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          ceil(tiles / 3)
        </text>
      </g>
    );
  }
  if (kind === "safeArea") {
    const inset = Number(v);
    return (
      <g key={i} className="motionScene">
        <rect
          x={330}
          y={84}
          width={240}
          height={190}
          rx="24"
          fill="#0d1020"
          stroke={COLORS.border}
          strokeWidth="2"
        />
        <rect x={346} y={100} width={208} height={130} rx="14" fill="#22203e" />
        <text
          x={450}
          y={174}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="14"
          fill={COLORS.text}
        >
          content
        </text>
        <rect
          x={346}
          y={256 - inset}
          width={208}
          height={26}
          rx="9"
          fill={accent}
          className="motionTile"
        />
        <text
          x={450}
          y={273 - inset}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          fill="#141323"
        >
          bottom action bar
        </text>
        <text
          x={628}
          y={152}
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
          fill={COLORS.green}
        >
          safe spacing {inset}
        </text>
        <text
          x={628}
          y={176}
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill={COLORS.muted}
        >
          max(8, inset)
        </text>
      </g>
    );
  }
  // scale
  return (
    <g key={i} className="motionScene">
      {[0, 1, 2, 3, 4].map((n) => {
        const gap = num === 12 ? 8 : num === 4 ? 18 : 26;
        const x = 290 + n * (52 + gap);
        return (
          <g key={n}>
            <rect
              x={x}
              y={132}
              width={52}
              height={52}
              rx="12"
              fill={accent}
              className="motionTile"
            />
            <text
              x={x + 26}
              y={164}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="13"
              fontWeight="700"
              fill="#141323"
            >
              {n + 1}
            </text>
          </g>
        );
      })}
      <text
        x={640}
        y={142}
        fontFamily="Inter, sans-serif"
        fontSize="12"
        fill={COLORS.green}
      >
        spacing step = {num}
      </text>
      <text
        x={640}
        y={166}
        fontFamily="Inter, sans-serif"
        fontSize="11"
        fill={COLORS.muted}
      >
        step × 4
      </text>
      <text
        x={450}
        y={236}
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="11"
        fill={COLORS.muted}
      >
        {label}
      </text>
    </g>
  );
}

function NetworkView({
  spec,
  i,
  accent,
}: {
  spec: MotionSpec;
  i: number;
  accent: string;
}) {
  const kind = spec.kind ?? "fetch";
  if (kind === "states") {
    const states = [
      { t: "Loading", c: COLORS.blue },
      { t: "Success", c: COLORS.green },
      { t: "Empty", c: COLORS.amber },
      { t: "Error", c: COLORS.pink },
    ];
    return (
      <g key={i} className="motionScene">
        <rect
          x={118}
          y={104}
          width={664}
          height={166}
          rx="20"
          fill="#0d1020"
          stroke={COLORS.border}
          strokeWidth="2"
        />
        <text
          x={144}
          y={132}
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.5"
          fill={COLORS.muted}
        >
          SCREEN STATES
        </text>
        {states.map((st, j) => (
          <g key={st.t} className={j === i ? "motionStateOn" : ""}>
            <rect
              x={150 + j * 154}
              y={152}
              width={136}
              height={82}
              rx="14"
              fill={j === i ? "#242046" : COLORS.card}
              stroke={j === i ? st.c : COLORS.border}
              strokeWidth={j === i ? 2 : 1}
            />
            <text
              x={218 + j * 154}
              y={186}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="11"
              fontWeight="700"
              fill={j === i ? st.c : COLORS.muted}
            >
              {st.t}
            </text>
            <text
              x={218 + j * 154}
              y={212}
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="11"
              fill={COLORS.text}
            >
              {j === i ? (spec.values?.[i] ?? "") : "…"}
            </text>
            {j === 0 && i === 0 && (
              <circle
                className="motionSpinner"
                cx={218}
                cy={197}
                r="8"
                fill="none"
                stroke={COLORS.blue}
                strokeWidth="2"
                strokeDasharray="28 16"
              />
            )}
          </g>
        ))}
      </g>
    );
  }
  const c: MotionCase = spec.cases?.[i] ?? {
    input: spec.labels[i] ?? "",
    output: spec.values?.[i] ?? "",
  };
  const leftLines = c.input
    ? wrap(pretty(c.input), 20, 2)
    : wrap(pretty(c.output), 20, 2);
  const rightLines = c.output
    ? wrap(pretty(c.output), 20, 2)
    : wrap(spec.values?.[i] ?? "", 20, 2);
  const middleLines = wrap(spec.expression ?? kind, 24, 2);
  return (
    <g key={i} className="motionScene">
      <CardValue
        x={34}
        y={112}
        w={236}
        h={142}
        label="REQUEST / INPUT"
        lines={leftLines}
        color={COLORS.blue}
        mono
      />
      <CardValue
        x={326}
        y={112}
        w={248}
        h={142}
        label={kind === "fetch" ? "RESPONSE / CHECK" : "PROCESS / STATUS"}
        lines={middleLines}
        color={accent}
        mono
      />
      <CardValue
        x={620}
        y={112}
        w={246}
        h={142}
        label="RESULT / UI"
        lines={rightLines}
        color={COLORS.green}
        center
      />
      <Arrow x1={276} x2={320} y={184} color={COLORS.blue} />
      <Arrow x1={580} x2={614} y={184} color={accent} />
      <g className="motionPacket">
        <rect x="276" y="92" width="30" height="14" rx="7" fill={COLORS.blue} />
        <circle cx="300" cy="99" r="2" fill="#0d1020" />
      </g>
      {kind === "stale" && (
        <g className="motionPacket motionPacketDelay">
          <rect
            x="276"
            y="74"
            width="30"
            height="14"
            rx="7"
            fill={COLORS.pink}
          />
          <circle cx="300" cy="81" r="2" fill="#0d1020" />
        </g>
      )}
      <circle
        cx={304}
        cy={164}
        r="4"
        fill={COLORS.green}
        className="motionPulse"
      />
      <text
        x={450}
        y={286}
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="11"
        fill={COLORS.muted}
      >
        {kind === "fetch"
          ? "fetch → response.ok → response.json()"
          : kind === "empty"
            ? "204 has no body: skip JSON parsing"
            : kind === "retry"
              ? "retry 429 / 503 with backoff"
              : (spec.labels[i] ?? "")}
      </text>
    </g>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    try {
      return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(mq.matches);
    mq.addEventListener?.("change", change);
    return () => mq.removeEventListener?.("change", change);
  }, []);
  return reduced;
}

export function LessonAnimation({
  id,
  spec,
  initialStep = 0,
}: {
  id: number;
  initialStep?: number;
  spec: MotionSpec;
}) {
  const uid = useId().replace(/:/g, "");
  const [zoom, setZoom] = useState(false);
  const total = spec.labels.length;
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(initialStep);
  const [playing, setPlaying] = useState(!reduced);
  const [speed, setSpeed] = useState(1);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() =>
    typeof document === "undefined" ? true : !document.hidden,
  );
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setIndex(reduced ? total - 1 : initialStep);
    setPlaying(!reduced);
  }, [id, reduced, total, initialStep]);
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver !== "function") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const change = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  const interval = Math.round((spec.interval ?? 2400) / speed);
  const active = playing && inView && pageVisible && total > 1;
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(
      () => setIndex((x) => (x + 1) % total),
      interval,
    );
    return () => window.clearInterval(timer);
  }, [active, total, interval]);
  const go = (delta: number) => {
    setPlaying(false);
    setIndex((x) => (x + delta + total) % total);
  };
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    if (target.closest("button, select, input, textarea")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === " ") {
      e.preventDefault();
      setPlaying((x) => !x);
    }
  }
  const i = Math.min(index, total - 1);
  const accent =
    spec.template === "network"
      ? COLORS.blue
      : spec.template === "style"
        ? COLORS.pink
        : COLORS.accent;
  let body: ReactNode;
  if (spec.template === "flow")
    body = <FlowView spec={spec} i={i} accent={accent} />;
  else if (spec.template === "type")
    body = (
      <FlowView
        spec={spec}
        i={i}
        accent={COLORS.blue}
        labels={["VALUE", "TYPE CHECK", "RESULT"]}
      />
    );
  else if (spec.template === "react")
    body = (
      <FlowView
        spec={spec}
        i={i}
        accent={COLORS.green}
        labels={["STATE / INPUT", "UPDATE", "NEXT RENDER"]}
      />
    );
  else if (spec.template === "string")
    body = <StringView spec={spec} i={i} accent={accent} />;
  else if (spec.template === "array")
    body = <ArrayView spec={spec} i={i} accent={accent} />;
  else if (spec.template === "object")
    body = <ObjectView spec={spec} i={i} accent={accent} />;
  else if (spec.template === "component")
    body = <ComponentView spec={spec} i={i} accent={accent} />;
  else if (spec.template === "style")
    body = <StyleView spec={spec} i={i} accent={accent} />;
  else body = <NetworkView spec={spec} i={i} accent={accent} />;
  const stepLabel = spec.labels[i] ?? "";
  const example = spec.cases?.[i];
  const statusText =
    reduced && !playing
      ? "Static mode — use Next and Previous to explore steps"
      : playing
        ? active
          ? "Playing"
          : "Paused while off-screen or tab hidden"
        : "Paused";
  return (
    <div
      className="lessonAnimation"
      data-active={active}
      data-zoom={zoom}
      ref={containerRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label={`${spec.title} animated demo. Use left and right arrow keys to change steps, space to play or pause.`}
    >
      <div className="motionWindow">
        <svg
          className="lessonAnimationSvg"
          viewBox="0 0 900 330"
          role="img"
          aria-label={`${spec.aria} Click to advance to the next step.`}
          aria-describedby={`motion-desc-${uid}`}
          xmlns="http://www.w3.org/2000/svg"
          onClick={() => go(1)}
        >
          <title>{`Lesson ${id}: ${spec.title} — animated visual`}</title>
          <desc id={`motion-desc-${uid}`}>
            {`${spec.aria} Current step ${i + 1} of ${total}: ${stepLabel}.`}
          </desc>
          <defs>
            <linearGradient id={`motion-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={COLORS.bg0} />
              <stop offset="1" stopColor={COLORS.bg1} />
            </linearGradient>
          </defs>
          <rect width="900" height="330" fill={`url(#motion-bg-${uid})`} />
          <Plate w={900} h={330} tone={accent} />
          <rect x="28" y="76" width="844" height="2" rx="1" fill="#ffffff19" />
          <rect
            x="28"
            y="76"
            width={(844 * (i + 1)) / total}
            height="2"
            rx="1"
            fill={accent}
            className="stepRuler"
          />
          {motionHeader(spec.title, stepLabel, accent)}
          {body}
        </svg>
      </div>
      {!reduced && (
        <div className="lessonMotionProgress" aria-hidden="true">
          <div
            key={`${i}-${playing}-${speed}-${active}`}
            style={{
              animationDuration: `${interval}ms`,
              animationPlayState: active ? "running" : "paused",
            }}
          />
        </div>
      )}
      {example && (
        <dl className="motionReadout" aria-label="Current example">
          <dt>Input</dt>
          <dd>
            <code>{example.input}</code>
          </dd>
          {spec.expression && (
            <>
              <dt>Apply</dt>
              <dd>
                <code>{spec.expression}</code>
              </dd>
            </>
          )}
          <dt>Result</dt>
          <dd>
            <code>{example.output}</code>
          </dd>
        </dl>
      )}
      <div className="lessonMotionControls">
        <input
          type="range"
          className="motionScrubber"
          aria-label="Animation timeline"
          min={0}
          max={total - 1}
          value={i}
          onChange={(e) => {
            setPlaying(false);
            setIndex(Number(e.target.value));
          }}
        />
        <div className="flex wrap">
          <button
            className="icon"
            type="button"
            aria-label="Previous animation step"
            disabled={total < 2}
            onClick={() => go(-1)}
          >
            <SkipBack />
          </button>
          <button
            className="sub"
            type="button"
            aria-label={playing ? "Pause animation" : "Play animation"}
            onClick={() => setPlaying((x) => !x)}
          >
            {playing ? <Pause /> : <Play />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            className="icon"
            type="button"
            aria-label="Next animation step"
            disabled={total < 2}
            onClick={() => go(1)}
          >
            <SkipForward />
          </button>
          <button
            className="sub"
            type="button"
            aria-label="Replay animation"
            onClick={() => {
              setIndex(0);
              setPlaying(true);
            }}
          >
            <RotateCcw />
            Replay
          </button>
          <select
            className="motionSpeed"
            aria-label="Animation speed"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          >
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={1.25}>1.25×</option>
            <option value={1.5}>1.5×</option>
          </select>
          <button
            className="sub"
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? "Fit diagram" : "Zoom in"}
          </button>
        </div>
        <div className="lessonMotionSteps">
          <span>
            {i + 1} / {total}
          </span>
          <div className="lessonMotionDots">
            {spec.labels.map((label, j) => (
              <button
                key={j}
                type="button"
                className={j === i ? "selected" : ""}
                aria-label={`Show animation step ${j + 1}: ${label}`}
                aria-current={j === i ? "step" : undefined}
                onClick={() => {
                  setPlaying(false);
                  setIndex(j);
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div
        className="lessonMotionCaption"
        role="status"
        aria-live={active ? "off" : "polite"}
      >
        <strong>
          Step {i + 1} of {total}
        </strong>
        <span>
          <InlineCode text={stepLabel} />
        </span>
        <small>{statusText} · click the diagram to advance</small>
      </div>
      <details className="lessonMotionTranscript">
        <summary>Text version of this animation</summary>
        <ol>
          {spec.labels.map((label, j) => (
            <li key={j} aria-current={j === i ? "step" : undefined}>
              <InlineCode text={label} />
              {spec.cases?.[j] && (
                <div className="motionExample">
                  <code>{spec.cases[j].input}</code> →{" "}
                  {spec.expression && (
                    <>
                      <code>{spec.expression}</code> →{" "}
                    </>
                  )}
                  <code>{spec.cases[j].output}</code>
                </div>
              )}
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
