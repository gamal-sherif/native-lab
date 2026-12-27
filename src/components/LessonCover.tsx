import { Plate } from "./illustrations/Plate";
import { lessonCode } from "../content/catalog";
import { useId, type ReactNode } from "react";
import { byId, type Lesson } from "../content/catalog";

type Palette = {
  from: string;
  to: string;
  a: string;
  b: string;
  c: string;
};

const PALETTES: Palette[] = [
  { from: "#3d307f", to: "#15172f", a: "#b1a2ff", b: "#65d8ff", c: "#ffd15b" },
  { from: "#124b72", to: "#10182c", a: "#67d6ff", b: "#5be7c5", c: "#ffb58c" },
  { from: "#713a4c", to: "#211726", a: "#ff9ca6", b: "#ffd66e", c: "#8fe2ff" },
  { from: "#68432a", to: "#231a16", a: "#ffb98b", b: "#ffe18a", c: "#7ce5c7" },
  { from: "#602c57", to: "#201526", a: "#f9a0c7", b: "#c5adff", c: "#7ce7d1" },
  { from: "#13525b", to: "#101c24", a: "#5ce7c2", b: "#80d5ff", c: "#ffd680" },
  { from: "#34473e", to: "#121b1b", a: "#92e8ad", b: "#f9d873", c: "#9ebcff" },
  { from: "#3a3d80", to: "#15162a", a: "#a3b5ff", b: "#f6afd4", c: "#80e7d6" },
  { from: "#1d5867", to: "#121b25", a: "#79ece6", b: "#facd81", c: "#c7acff" },
  { from: "#5d3340", to: "#1d1620", a: "#ffa18f", b: "#8edbff", c: "#ffd581" },
  { from: "#45542a", to: "#171d12", a: "#c9eb70", b: "#84e0bd", c: "#ffc394" },
  { from: "#2d2f68", to: "#131529", a: "#b9acff", b: "#74d9ff", c: "#ffc482" },
];

const SANS = "Inter, Inter Variable, Arial, sans-serif";
const MONO = "JetBrains Mono, Consolas, monospace";
const INK = "#14162b";
const PAPER = "#f7f7ff";
const SOFT = "#e8e9f6";

export type CoverSpec = { kind: string; token: string };

export const lessonCoverSpecs: Record<number, CoverSpec> = {
  1: { kind: "var", token: "const / let" },
  2: { kind: "fn", token: "return n * 2" },
  3: { kind: "array", token: "cities[0..2]" },
  4: { kind: "object", token: "user.city" },
  5: { kind: "transform", token: "map / filter" },
  6: { kind: "promise", token: "await promise" },
  7: { kind: "type", token: ": number" },
  8: { kind: "jsx", token: "<Greeting />" },
  9: { kind: "props", token: "props.name" },
  10: { kind: "state", token: "useState(0)" },
  11: { kind: "effect", token: "useEffect + cleanup" },
  12: { kind: "phone", token: "<View><Text>" },
  13: { kind: "input", token: "onChangeText" },
  14: { kind: "press", token: "onPress" },
  15: { kind: "list", token: "FlatList" },
  16: { kind: "layout", token: "flexDirection" },
  17: { kind: "spacing", token: "margin + padding" },
  18: { kind: "radius", token: "borderRadius" },
  19: { kind: "network", token: "fetch() → JSON" },
  20: { kind: "status", token: "loading / error" },
  21: { kind: "loop", token: "for (i = 1..n)" },
  22: { kind: "stack", token: "push / pop" },
  23: { kind: "storage", token: "JSON.stringify" },
  24: { kind: "blocks", token: "service → format" },
  25: { kind: "logic", token: "x % 2" },
  26: { kind: "logic", token: "x === 3" },
  27: { kind: "logic", token: "x >= 2 && x < 7" },
  28: { kind: "branch", token: "count === 0 ? 'Empty'" },
  29: { kind: "branch", token: "x ?? 'Unknown'" },
  30: { kind: "link", token: "user?.name" },
  31: { kind: "string", token: "trim()" },
  32: { kind: "string", token: "toLowerCase()" },
  33: { kind: "string", token: "slice(0, 3)" },
  34: { kind: "array", token: "split(' ')" },
  35: { kind: "string", token: "join(' · ')" },
  36: { kind: "array", token: "list[length - 1]" },
  37: { kind: "array", token: "[0, ...x]" },
  38: { kind: "array", token: "includes(4)" },
  39: { kind: "search", token: "find(n => n > 3)" },
  40: { kind: "search", token: "findIndex(odd)" },
  41: { kind: "check", token: "some(n > 5)" },
  42: { kind: "check", token: "every(n > 2)" },
  43: { kind: "loop", token: "reduce(total + n)" },
  44: { kind: "sort", token: "sort((a,b) => a-b)" },
  45: { kind: "set", token: "new Set(x)" },
  46: { kind: "object", token: "{ ...x, active }" },
  47: { kind: "object", token: "Object.keys(x)" },
  48: { kind: "fn", token: "closure: base + n" },
  49: { kind: "type", token: "string | number" },
  50: { kind: "timer", token: "minutes × 60" },
  51: { kind: "type", token: "number[]" },
  52: { kind: "type", token: "name?: string" },
  53: { kind: "type", token: "[number, number]" },
  54: { kind: "logic", token: "status >= 400" },
  55: { kind: "lock", token: "readonly number[]" },
  56: { kind: "object", token: "Record<read, write>" },
  57: { kind: "state", token: "setCount(v => v + 1)" },
  58: { kind: "state", token: "snapshot 3 → 4" },
  59: { kind: "toggle", token: "toggle id 4" },
  60: { kind: "array", token: "map 4 → 40" },
  61: { kind: "array", token: "remove index 1" },
  62: { kind: "props", token: "name = 'Guest'" },
  63: { kind: "logic", token: "filter(...).length" },
  64: { kind: "branch", token: "count > 0 ?" },
  65: { kind: "key", token: "key={task.id}" },
  66: { kind: "input", token: "slice(0, 5)" },
  67: { kind: "effect", token: "[count] deps" },
  68: { kind: "check", token: "text.trim().length > 0" },
  69: { kind: "timer", token: "10 - text.length" },
  70: { kind: "press", token: "press → Held" },
  71: { kind: "access", token: "1 message" },
  72: { kind: "list", token: "window rows 2–3" },
  73: { kind: "ruler", token: "index × 56" },
  74: { kind: "list", token: "load 4 more" },
  75: { kind: "stack", token: "Back pops top" },
  76: { kind: "route", token: "Movie?id=3" },
  77: { kind: "draft", token: "draft: 'Write'" },
  78: { kind: "list", token: "SectionList" },
  79: { kind: "grid", token: "equal columns" },
  80: { kind: "layout", token: "flex: 1 : 3" },
  81: { kind: "spacing", token: "step × 4" },
  82: { kind: "radius", token: "pill radius" },
  83: { kind: "grid", token: "responsive cols" },
  84: { kind: "ratio", token: "16 : 9" },
  85: { kind: "layout", token: "center 280" },
  86: { kind: "layout", token: "maxWidth 560" },
  87: { kind: "grid", token: "wrap rows" },
  88: { kind: "layers", token: "opacity 0…1" },
  89: { kind: "phone", token: "safe area" },
  90: { kind: "status", token: "200–299 → ok" },
  91: { kind: "status", token: "2xx / 4xx / 5xx" },
  92: { kind: "status", token: "204: no body" },
  93: { kind: "string", token: "encodeURIComponent" },
  94: { kind: "string", token: "city-slug" },
  95: { kind: "ruler", token: "page × 20" },
  96: { kind: "status", token: "429 / 503 → retry" },
  97: { kind: "timer", token: "500ms × 2^n" },
  98: { kind: "timer", token: "fresh < 5 min" },
  99: { kind: "branch", token: "stale? ignore" },
  100: { kind: "check", token: "payload valid" },
};

function T({
  x,
  y,
  children,
  size = 10,
  fill = PAPER,
  anchor = "start",
  mono = false,
  weight = 700,
  opacity = 1,
}: {
  x: number | string;
  y: number | string;
  children: ReactNode;
  size?: number | string;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
  weight?: number | string;
  opacity?: number | string;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      fontFamily={mono ? MONO : SANS}
      fontWeight={weight}
      opacity={opacity}
    >
      {children}
    </text>
  );
}

function TokenTag({
  token,
  fill,
  color = INK,
  center,
  x = 36,
  y = 168,
  size = 11,
}: {
  token: string;
  fill: string;
  color?: string;
  center?: number;
  x?: number;
  y?: number;
  size?: number;
}) {
  const w = Math.min(336, Math.max(72, token.length * size * 0.62 + 26));
  const left = center === undefined ? x : center - w / 2;
  return (
    <g>
      <rect x={left} y={y} width={w} height={28} rx={14} fill={fill} />
      <T
        x={left + w / 2}
        y={y + 18.5}
        anchor="middle"
        mono
        size={size}
        fill={color}
      >
        {token}
      </T>
    </g>
  );
}

function Backdrop({ id, c }: { id: number; c: Palette }) {
  const variant = (id - 1) % 6;
  const stars = [0, 1, 2, 3].map((i) => ({
    x: 34 + ((id * 43 + i * 91) % 342),
    y: 48 + ((id * 29 + i * 53) % 150),
    s: i % 2 === 0 ? 1 : 0.65,
    fill: i % 2 ? c.a : PAPER,
  }));
  return (
    <g>
      <circle
        cx={332 - (id % 3) * 18}
        cy={46 + (id % 4) * 8}
        r={62 + (id % 5) * 6}
        fill={c.a}
        opacity=".1"
      />
      <circle cx="54" cy="196" r="56" fill={c.b} opacity=".08" />
      {variant === 0 && (
        <>
          <circle
            cx="322"
            cy="104"
            r="88"
            fill="none"
            stroke={c.b}
            strokeWidth="2"
            strokeDasharray="5 8"
            opacity=".28"
          />
          <circle
            cx="322"
            cy="104"
            r="54"
            fill="none"
            stroke={c.a}
            strokeWidth="2"
            opacity=".2"
          />
        </>
      )}
      {variant === 1 &&
        [0, 1, 2].map((i) => (
          <rect
            key={i}
            x={-40 + i * 150}
            y="-40"
            width="52"
            height="340"
            fill={i === 1 ? c.b : c.a}
            opacity={i === 1 ? ".1" : ".07"}
            transform="rotate(-24 205 113)"
          />
        ))}
      {variant === 2 && (
        <g opacity=".24">
          {Array.from({ length: 5 }, (_, row) =>
            Array.from({ length: 8 }, (_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={252 + col * 18}
                cy={48 + row * 18}
                r={row === id % 5 ? 2.8 : 1.7}
                fill={row === id % 5 ? c.c : c.a}
              />
            )),
          )}
        </g>
      )}
      {variant === 3 && (
        <g fill="none" stroke={c.a} opacity=".22">
          <circle cx="330" cy="70" r="28" strokeWidth="2" />
          <circle cx="330" cy="70" r="52" strokeWidth="2" />
          <circle cx="330" cy="70" r="76" strokeWidth="2" />
        </g>
      )}
      {variant === 4 && (
        <g transform="rotate(-14 320 110)" opacity=".12">
          <rect x="242" y="44" width="92" height="62" rx="18" fill={c.a} />
          <rect x="282" y="96" width="92" height="62" rx="18" fill={c.b} />
          <rect x="218" y="126" width="84" height="52" rx="16" fill={PAPER} />
        </g>
      )}
      {variant === 5 && (
        <>
          <path
            d="M-10 170Q58 112 122 156T256 144T420 162"
            fill="none"
            stroke={c.b}
            strokeWidth="10"
            opacity=".12"
          />
          <path
            d="M-10 190Q64 132 128 176T262 164T420 182"
            fill="none"
            stroke={c.a}
            strokeWidth="3"
            strokeDasharray="5 7"
            opacity=".34"
          />
        </>
      )}
      {stars.map((s, i) => (
        <path
          key={i}
          fill={s.fill}
          opacity=".42"
          transform={`translate(${s.x} ${s.y}) scale(${s.s})`}
          d="M0 -7Q0 0 7 0Q0 0 0 7Q0 0 -7 0Q0 0 0 -7"
        />
      ))}
    </g>
  );
}

function LessonGlyph({
  spec,
  id,
  c,
}: {
  spec: CoverSpec;
  id: number;
  c: Palette;
}) {
  const { kind, token } = spec;
  const mid = 205;
  const arrow = (d: string, color = PAPER, width = 4) => (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  switch (kind) {
    case "var":
      return (
        <g>
          <rect
            x="68"
            y="50"
            width="230"
            height="106"
            rx="18"
            fill={INK}
            opacity=".3"
          />
          <rect x="62" y="44" width="230" height="106" rx="18" fill={PAPER} />
          {[
            "const price = 10",
            "let quantity = 2",
            "total = price * quantity",
          ].map((line, i) => (
            <g key={line}>
              <rect
                x="78"
                y={56 + i * 28}
                width="198"
                height="22"
                rx="7"
                fill={i === 1 ? c.a : i === 2 ? c.b : SOFT}
              />
              <T x="88" y={71 + i * 28} size={10.5} fill={INK} mono>
                {line}
              </T>
            </g>
          ))}
          <TokenTag token={token} fill={c.c} center={mid} />
        </g>
      );
    case "fn":
      return (
        <g>
          <circle cx="78" cy="112" r="30" fill={PAPER} />
          <T x="78" y="123" anchor="middle" size={22} fill={INK} mono>
            x
          </T>
          {arrow("M116 112H154", PAPER)}
          <path d="M154 105L166 112L154 119Z" fill={PAPER} />
          <rect x="170" y="68" width="104" height="88" rx="22" fill={c.a} />
          <T x="222" y="108" anchor="middle" size={18} fill={INK} mono>
            fn
          </T>
          <T x="222" y="130" anchor="middle" size={9.5} fill={INK}>
            transform
          </T>
          {arrow("M278 112H316", PAPER)}
          <path d="M316 105L328 112L316 119Z" fill={PAPER} />
          <circle cx="342" cy="112" r="30" fill={c.b} />
          <T x="342" y="123" anchor="middle" size={22} fill={INK} mono>
            out
          </T>
          <TokenTag token={token} fill={PAPER} center={mid} />
        </g>
      );
    case "array": {
      const active = id % 4;
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={62 + i * 72}
                y="76"
                width="58"
                height="58"
                rx="14"
                fill={i === active ? c.a : PAPER}
              />
              <T
                x={91 + i * 72}
                y="111"
                anchor="middle"
                size={18}
                fill={INK}
                mono
              >
                {["2", "4", "6", "1"][i]}
              </T>
              <T
                x={91 + i * 72}
                y="152"
                anchor="middle"
                size={10}
                fill={i === active ? c.b : PAPER}
                mono
              >
                [{i}]
              </T>
            </g>
          ))}
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    }
    case "object":
      return (
        <g>
          <rect x="70" y="44" width="224" height="112" rx="18" fill={PAPER} />
          <T x="88" y="70" size={19} fill={c.a} mono>
            {"{ }"}
          </T>
          {[
            ['"name"', '"Omar"'],
            ['"city"', '"Cairo"'],
            ['"age"', "24"],
          ].map(([k, v], i) => (
            <g key={k}>
              <rect
                x="88"
                y={80 + i * 23}
                width="70"
                height="18"
                rx="6"
                fill={i === 1 ? c.a : SOFT}
              />
              <T x="96" y={93 + i * 23} size={9} fill={INK} mono>
                {k}
              </T>
              <T x="170" y={93 + i * 23} size={9.5} fill={INK} mono>
                {v}
              </T>
            </g>
          ))}
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "transform":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x="42"
                y={78 + i * 25}
                width="66"
                height="18"
                rx="8"
                fill={PAPER}
                opacity={0.85 - i * 0.12}
              />
              <circle cx="54" cy={87 + i * 25} r="4" fill={c.a} />
            </g>
          ))}
          {arrow("M114 106H142", c.b)}
          <path d="M142 99L154 106L142 113Z" fill={c.b} />
          <rect x="160" y="72" width="116" height="78" rx="22" fill={c.a} />
          <T x="218" y="106" anchor="middle" size={14} fill={INK} mono>
            {token.includes("filter") ? "filter()" : "map()"}
          </T>
          <T x="218" y="126" anchor="middle" size={9} fill={INK}>
            one item at a time
          </T>
          {arrow("M282 106H310", c.b)}
          <path d="M310 99L322 106L310 113Z" fill={c.b} />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x="330"
              y={78 + i * 25}
              width="44"
              height="18"
              rx="8"
              fill={i === 0 ? c.b : PAPER}
            />
          ))}
          <TokenTag token={token} fill={PAPER} center={mid} />
        </g>
      );
    case "promise":
      return (
        <g>
          <path
            d="M128 48H236L188 100L236 152H128L176 100Z"
            fill={PAPER}
            stroke={c.a}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M140 60H224L186 98Z" fill={c.a} opacity=".75" />
          <path d="M142 140H222L186 106Z" fill={c.b} opacity=".85" />
          <circle cx="304" cy="94" r="28" fill={c.b} />
          <path
            d="M292 94l9 9 17-19"
            fill="none"
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <T x="304" y="145" anchor="middle" size={10} fill={PAPER}>
            resolved
          </T>
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "type":
      return (
        <g>
          <path
            d="M205 38L264 56V98C264 126 238 143 205 154C172 143 146 126 146 98V56Z"
            fill={PAPER}
          />
          <path
            d="M205 52L250 66V96C250 116 232 129 205 138C178 129 160 116 160 96V66Z"
            fill={c.a}
            opacity=".32"
          />
          <T x="205" y="104" anchor="middle" size={26} fill={c.a} mono>
            TS
          </T>
          <rect x="34" y="76" width="82" height="26" rx="13" fill={c.b} />
          <T x="75" y="93" anchor="middle" size={10.5} fill={INK} mono>
            string
          </T>
          <rect x="294" y="66" width="82" height="26" rx="13" fill={c.c} />
          <T x="335" y="83" anchor="middle" size={10.5} fill={INK} mono>
            number
          </T>
          <rect x="300" y="116" width="74" height="26" rx="13" fill={PAPER} />
          <T x="337" y="133" anchor="middle" size={10} fill={INK} mono>
            boolean
          </T>
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "jsx":
      return (
        <g>
          <path
            d="M96 76L60 112L96 148"
            fill="none"
            stroke={c.a}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M314 76L350 112L314 148"
            fill="none"
            stroke={c.b}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="126" y="82" width="158" height="60" rx="16" fill={PAPER} />
          <T x="205" y="108" anchor="middle" size={13} fill={INK} mono>
            &lt;Greeting /&gt;
          </T>
          <T x="205" y="128" anchor="middle" size={9.5} fill={INK}>
            returns one element
          </T>
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "props":
      return (
        <g>
          <rect x="46" y="72" width="106" height="76" rx="16" fill={PAPER} />
          <T x="99" y="101" anchor="middle" size={13} fill={INK}>
            Parent
          </T>
          <T x="99" y="119" anchor="middle" size={9.5} fill={INK} mono>
            name=&quot;Sara&quot;
          </T>
          {arrow("M160 108H228", c.b)}
          <path d="M228 100L240 108L228 116Z" fill={c.b} />
          <rect x="186" y="82" width="56" height="22" rx="11" fill={c.a} />
          <T x="214" y="97" anchor="middle" size={9.5} fill={INK} mono>
            props
          </T>
          <rect x="252" y="68" width="114" height="84" rx="18" fill={c.a} />
          <T x="309" y="100" anchor="middle" size={13} fill={INK}>
            Child
          </T>
          <T x="309" y="121" anchor="middle" size={12} fill={INK} mono>
            Hello Sara
          </T>
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "state":
      return (
        <g>
          <rect x="112" y="46" width="186" height="108" rx="22" fill={PAPER} />
          <T x="205" y="62" anchor="middle" size={9.5} fill={INK}>
            press to update
          </T>
          <T x="205" y="104" anchor="middle" size={36} fill={INK} weight={800}>
            {id >= 57 && id <= 58 ? "2" : "0"}
          </T>
          <rect x="154" y="120" width="102" height="24" rx="12" fill={c.a} />
          <T x="205" y="136" anchor="middle" size={11} fill={INK} mono>
            setCount(c + 1)
          </T>
          <circle cx="322" cy="72" r="24" fill={c.b} />
          <path
            d="M312 72a10 10 0 1 0 4-8"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M311 59l6 5-7 4Z" fill={INK} />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "effect":
      return (
        <g>
          <circle cx="126" cy="100" r="36" fill={PAPER} />
          <T x="126" y="104" anchor="middle" size={12} fill={INK}>
            setup
          </T>
          <T x="126" y="119" anchor="middle" size={9} fill={INK}>
            connect
          </T>
          <circle cx="286" cy="100" r="36" fill={c.a} />
          <T x="286" y="104" anchor="middle" size={12} fill={INK}>
            cleanup
          </T>
          <T x="286" y="119" anchor="middle" size={9} fill={INK}>
            return fn
          </T>
          <path
            d="M168 82Q206 46 244 82"
            fill="none"
            stroke={c.b}
            strokeWidth="4"
            strokeDasharray="5 5"
          />
          <path d="M244 74l8 12-14 1Z" fill={c.b} />
          <path
            d="M244 120Q206 156 168 120"
            fill="none"
            stroke={c.c}
            strokeWidth="4"
            strokeDasharray="5 5"
          />
          <path d="M168 128l-8-12 14-1Z" fill={c.c} />
          <TokenTag token={token} fill={PAPER} center={mid} />
        </g>
      );
    case "phone":
      return (
        <g>
          <rect x="154" y="36" width="104" height="130" rx="20" fill={INK} />
          <rect x="162" y="46" width="88" height="108" rx="13" fill={PAPER} />
          <rect
            x="170"
            y="55"
            width="36"
            height="5"
            rx="2.5"
            fill={INK}
            opacity=".35"
          />
          <rect
            x="170"
            y="70"
            width="72"
            height="42"
            rx="8"
            fill={c.a}
            opacity=".24"
            stroke={c.a}
          />
          <T x="206" y="85" anchor="middle" size={8.5} fill={c.b} mono>
            &lt;View&gt;
          </T>
          <rect x="178" y="91" width="56" height="16" rx="5" fill={c.a} />
          <T x="206" y="103" anchor="middle" size={8} fill={INK} mono>
            &lt;Text&gt;
          </T>
          <rect x="176" y="126" width="60" height="8" rx="4" fill={SOFT} />
          <rect x="176" y="140" width="42" height="6" rx="3" fill={SOFT} />
          <rect
            x="44"
            y="72"
            width="76"
            height="30"
            rx="10"
            fill={PAPER}
            opacity=".9"
          />
          <T x="82" y="91" anchor="middle" size={11} fill={INK} mono>
            View
          </T>
          <rect x="290" y="92" width="76" height="30" rx="10" fill={c.b} />
          <T x="328" y="111" anchor="middle" size={11} fill={INK} mono>
            Text
          </T>
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "input":
      return (
        <g>
          <rect x="44" y="72" width="322" height="58" rx="18" fill={PAPER} />
          <T x="64" y="110" size={21} fill={INK} mono>
            Hello
          </T>
          <rect x="130" y="88" width="3" height="28" rx="1.5" fill={c.a} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={68 + i * 48}
              y="140"
              width="34"
              height="16"
              rx="6"
              fill={PAPER}
              opacity=".28"
            />
          ))}
          <circle cx="326" cy="101" r="13" fill={c.b} />
          <T x="326" y="105" anchor="middle" size={11} fill={INK}>
            Aa
          </T>
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "press":
      return (
        <g>
          <circle
            cx="205"
            cy="96"
            r="80"
            fill="none"
            stroke={c.a}
            strokeWidth="2"
            opacity=".25"
            strokeDasharray="4 7"
          />
          <circle
            cx="205"
            cy="96"
            r="62"
            fill="none"
            stroke={c.b}
            strokeWidth="3"
            opacity=".45"
          />
          <circle cx="205" cy="96" r="42" fill={c.a} />
          <circle cx="205" cy="96" r="30" fill={c.a} opacity=".45" />
          <T x="205" y="101" anchor="middle" size={13} fill={INK}>
            Press
          </T>
          <circle cx="258" cy="55" r="9" fill={PAPER} opacity=".85" />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "list": {
      const active = id % 4;
      return (
        <g>
          <rect x="68" y="44" width="274" height="116" rx="18" fill={PAPER} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x="82"
                y={53 + i * 25}
                width="246"
                height="20"
                rx="6"
                fill={i === active ? c.a : SOFT}
              />
              <circle
                cx="94"
                cy={63 + i * 25}
                r="4"
                fill={i === active ? INK : c.b}
              />
              <T x="106" y={66 + i * 25} size={9.5} fill={INK}>
                Row {i + 1}
              </T>
              <T
                x="320"
                y={66 + i * 25}
                anchor="end"
                size={8.5}
                fill={INK}
                mono
              >
                key-{i + 1}
              </T>
            </g>
          ))}
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    }
    case "layout": {
      const row = id % 2 === 0;
      return (
        <g>
          <rect x="68" y="44" width="274" height="110" rx="18" fill={PAPER} />
          {[0, 1, 2].map((i) =>
            row ? (
              <rect
                key={i}
                x={90 + i * 76}
                y="72"
                width="58"
                height="42"
                rx="10"
                fill={[c.a, c.b, c.c][i]}
              />
            ) : (
              <rect
                key={i}
                x="152"
                y={56 + i * 28}
                width="106"
                height="22"
                rx="8"
                fill={[c.a, c.b, c.c][i]}
              />
            ),
          )}
          {row ? (
            <>
              {arrow("M92 132H312", c.a, 3)}
              <path d="M312 126l10 6-10 6Z" fill={c.a} />
              <T x="205" y="147" anchor="middle" size={8.5} fill={INK}>
                main axis
              </T>
            </>
          ) : (
            <>
              {arrow("M126 70V140", c.a, 3)}
              <path d="M120 140l6 10 6-10Z" fill={c.a} />
              <T x="110" y="108" anchor="end" size={8.5} fill={INK}>
                main
              </T>
            </>
          )}
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    }
    case "spacing":
      return (
        <g>
          <rect
            x="70"
            y="44"
            width="270"
            height="110"
            rx="16"
            fill="none"
            stroke={c.b}
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <rect
            x="104"
            y="64"
            width="202"
            height="70"
            rx="14"
            fill={c.a}
            opacity=".36"
          />
          <rect x="140" y="86" width="130" height="30" rx="10" fill={PAPER} />
          <T x="205" y="105" anchor="middle" size={11} fill={INK}>
            content
          </T>
          <T x="82" y="60" size={9} fill={c.b} mono>
            margin
          </T>
          <T x="112" y="79" size={9} fill={c.a} mono>
            padding
          </T>
          <TokenTag token={token} fill={PAPER} center={mid} />
        </g>
      );
    case "radius":
      return (
        <g>
          <rect x="112" y="40" width="118" height="118" rx="30" fill={c.a} />
          <path
            d="M112 74V56Q112 40 128 40H146"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <T x="156" y="102" anchor="middle" size={16} fill={INK} mono>
            r
          </T>
          <circle cx="302" cy="96" r="52" fill={c.b} />
          <circle
            cx="302"
            cy="96"
            r="31"
            fill="none"
            stroke={INK}
            strokeWidth="2.5"
            strokeDasharray="4 4"
            opacity=".5"
          />
          <path
            d="M240 96h18"
            stroke={PAPER}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M252 90l8 6-8 6Z" fill={PAPER} />
          <TokenTag token={token} fill={PAPER} center={mid} />
        </g>
      );
    case "network":
      return (
        <g>
          <circle cx="94" cy="104" r="43" fill={PAPER} />
          <ellipse
            cx="94"
            cy="104"
            rx="20"
            ry="43"
            fill="none"
            stroke={c.a}
            strokeWidth="2.5"
          />
          <path
            d="M53 92H135M53 116H135M60 78H128M60 130H128"
            stroke={c.a}
            strokeWidth="2"
            opacity=".65"
          />
          <circle cx="300" cy="92" r="36" fill={c.b} />
          <T x="300" y="98" anchor="middle" size={14} fill={INK} mono>
            200
          </T>
          <T x="300" y="113" anchor="middle" size={8.5} fill={INK}>
            OK
          </T>
          <path
            d="M142 108C186 62 236 64 270 82"
            fill="none"
            stroke={PAPER}
            strokeWidth="3"
            strokeDasharray="5 5"
          />
          <circle cx="200" cy="74" r="7" fill={c.c} />
          <circle cx="240" cy="70" r="5" fill={c.a} />
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "status": {
      const items: [string, string][] = [
        ["200 OK", c.b],
        ["Loading", c.a],
        ["Retry", c.c],
        ["Empty", PAPER],
      ];
      return (
        <g>
          {items.map(([label, fill], i) => (
            <g key={label}>
              <rect
                x={56 + (i % 2) * 160}
                y={46 + Math.floor(i / 2) * 58}
                width="138"
                height="42"
                rx="13"
                fill={fill}
              />
              <circle
                cx={76 + (i % 2) * 160}
                cy={67 + Math.floor(i / 2) * 58}
                r="5"
                fill={INK}
                opacity=".65"
              />
              <T
                x={88 + (i % 2) * 160}
                y={71 + Math.floor(i / 2) * 58}
                size={12}
                fill={INK}
              >
                {label}
              </T>
            </g>
          ))}
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    }
    case "loop":
      return (
        <g>
          <path
            d="M162 72A52 52 0 1 1 134 146"
            fill="none"
            stroke={c.a}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d="M138 58l24 14-26 8Z" fill={c.a} />
          <circle cx="205" cy="104" r="30" fill={PAPER} />
          <T x="205" y="110" anchor="middle" size={15} fill={INK} mono>
            i++
          </T>
          {[
            [252, 58, "1"],
            [286, 96, "2"],
            [258, 140, "3"],
          ].map(([x, y, n], i) => (
            <g key={i}>
              <circle
                cx={Number(x)}
                cy={Number(y)}
                r="14"
                fill={i === 1 ? c.b : c.c}
              />
              <T
                x={Number(x)}
                y={Number(y) + 4}
                anchor="middle"
                size={10}
                fill={INK}
              >
                {n}
              </T>
            </g>
          ))}
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "stack":
      return (
        <g>
          <rect
            x="108"
            y="68"
            width="148"
            height="86"
            rx="16"
            fill={c.b}
            opacity=".7"
            transform="rotate(-7 182 111)"
          />
          <rect
            x="138"
            y="56"
            width="148"
            height="88"
            rx="16"
            fill={c.a}
            transform="rotate(-2 212 100)"
          />
          <rect x="158" y="46" width="132" height="92" rx="16" fill={PAPER} />
          <T x="172" y="70" size={9} fill={INK} opacity=".55">
            TOP SCREEN
          </T>
          <T x="172" y="94" size={16} fill={INK}>
            Details
          </T>
          <rect x="172" y="106" width="80" height="8" rx="4" fill={SOFT} />
          <path
            d="M68 130Q94 168 144 148"
            fill="none"
            stroke={c.c}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d="M144 141l13 6-11 8Z" fill={c.c} />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "storage":
      return (
        <g>
          <ellipse cx="108" cy="72" rx="48" ry="17" fill={c.b} />
          <path d="M60 72V140C60 162 156 162 156 140V72Z" fill={c.a} />
          <ellipse cx="108" cy="72" rx="48" ry="17" fill={c.b} />
          <ellipse cx="108" cy="72" rx="28" ry="8" fill={INK} opacity=".25" />
          <rect x="194" y="58" width="164" height="84" rx="16" fill={PAPER} />
          <T x="210" y="82" size={17} fill={c.a} mono>
            {"{ }"}
          </T>
          <T x="210" y="104" size={10} fill={INK} mono>
            &quot;draft&quot;: &quot;Write&quot;
          </T>
          <T x="210" y="124" size={9} fill={INK} opacity=".58">
            saved as one string
          </T>
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "blocks":
      return (
        <g>
          {[
            { x: 34, label: "service", fill: PAPER },
            { x: 152, label: "format", fill: c.a },
            { x: 270, label: "view", fill: c.b },
          ].map((b, i) => (
            <g key={b.label}>
              <rect
                x={b.x}
                y="72"
                width="106"
                height="62"
                rx="16"
                fill={b.fill}
              />
              <circle cx={b.x + 20} cy="90" r="5" fill={INK} opacity=".55" />
              <T x={b.x + 20} y="118" size={12} fill={INK}>
                {b.label}
              </T>
              {i < 2 && (
                <>
                  {arrow(`M${b.x + 110} 103H${b.x + 132}`, PAPER, 3.5)}
                  <path d={`M${b.x + 132} 96l10 7-10 7Z`} fill={PAPER} />
                </>
              )}
            </g>
          ))}
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "branch":
      return (
        <g>
          <rect x="36" y="86" width="88" height="46" rx="14" fill={PAPER} />
          <T x="80" y="114" anchor="middle" size={11} fill={INK} mono>
            check
          </T>
          <path
            d="M126 109C164 109 164 66 204 66"
            fill="none"
            stroke={c.b}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d="M204 59l12 7-12 7Z" fill={c.b} />
          <path
            d="M126 109C164 109 164 142 204 142"
            fill="none"
            stroke={c.c}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d="M204 135l12 7-12 7Z" fill={c.c} />
          <rect x="220" y="44" width="152" height="42" rx="14" fill={c.b} />
          <T x="296" y="70" anchor="middle" size={12} fill={INK}>
            true branch
          </T>
          <rect x="220" y="122" width="152" height="42" rx="14" fill={c.c} />
          <T x="296" y="148" anchor="middle" size={12} fill={INK}>
            false branch
          </T>
          <TokenTag
            token={token}
            fill={c.a}
            center={mid}
            size={token.length > 20 ? 10 : 11}
          />
        </g>
      );
    case "logic": {
      const size = token.length > 20 ? 11 : token.length > 16 ? 12.5 : 15;
      return (
        <g>
          <rect x="68" y="62" width="274" height="76" rx="22" fill={PAPER} />
          <T x="205" y="87" anchor="middle" size={9} fill={INK} opacity=".55">
            evaluate
          </T>
          <T x="205" y="116" anchor="middle" size={size} fill={INK} mono>
            {token}
          </T>
          <circle cx="84" cy="158" r="17" fill={c.b} />
          <T x="84" y="163" anchor="middle" size={13} fill={INK} mono>
            T
          </T>
          <circle cx="326" cy="158" r="17" fill={c.c} />
          <T x="326" y="163" anchor="middle" size={13} fill={INK} mono>
            F
          </T>
          <path
            d="M108 158h168"
            stroke={PAPER}
            strokeWidth="2.5"
            strokeDasharray="4 6"
            opacity=".6"
          />
        </g>
      );
    }
    case "string": {
      const size = token.length > 17 ? 12 : token.length > 12 ? 15 : 18;
      return (
        <g>
          <rect x="54" y="56" width="302" height="92" rx="22" fill={PAPER} />
          <T x="74" y="84" size={36} fill={c.a} mono>
            &quot;
          </T>
          <T x="336" y="126" size={36} fill={c.b} mono anchor="end">
            &quot;
          </T>
          <T x="205" y="102" anchor="middle" size={9} fill={INK} opacity=".55">
            string method
          </T>
          <T x="205" y="126" anchor="middle" size={size} fill={INK} mono>
            {token}
          </T>
          <rect
            x="124"
            y="136"
            width="162"
            height="5"
            rx="2.5"
            fill={c.a}
            opacity=".55"
          />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    }
    case "search":
      return (
        <g>
          <circle cx="186" cy="94" r="47" fill={PAPER} opacity=".94" />
          <circle
            cx="186"
            cy="94"
            r="47"
            fill="none"
            stroke={c.a}
            strokeWidth="8"
          />
          <path
            d="M220 128L278 174"
            stroke={c.a}
            strokeWidth="13"
            strokeLinecap="round"
          />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={160 + i * 26}
                y="82"
                width="20"
                height="24"
                rx="6"
                fill={i === 1 ? c.b : SOFT}
              />
              <T
                x={170 + i * 26}
                y="98"
                anchor="middle"
                size={10}
                fill={INK}
                mono
              >
                {[2, 4, 6][i]}
              </T>
            </g>
          ))}
          <TokenTag
            token={token}
            fill={c.b}
            x={28}
            size={token.length > 18 ? 9.5 : 11}
          />
        </g>
      );
    case "check":
      return (
        <g>
          <rect x="86" y="42" width="238" height="118" rx="18" fill={PAPER} />
          <rect x="156" y="34" width="98" height="20" rx="8" fill={c.a} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle
                cx="112"
                cy={78 + i * 25}
                r="8"
                fill={i < 2 ? c.b : SOFT}
              />
              {i < 2 && (
                <path
                  d={`M108 ${78 + i * 25}l3 3 6-7`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              <rect
                x="130"
                y={73 + i * 25}
                width={110 - i * 18}
                height="9"
                rx="4.5"
                fill={SOFT}
              />
            </g>
          ))}
          <circle cx="304" cy="60" r="24" fill={c.c} />
          <path
            d="M293 60l8 8 15-17"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <TokenTag
            token={token}
            fill={c.b}
            center={mid}
            size={token.length > 20 ? 9.5 : 11}
          />
        </g>
      );
    case "sort":
      return (
        <g>
          {[38, 60, 82, 104].map((h, i) => (
            <g key={i}>
              <rect
                x={76 + i * 52}
                y={152 - h}
                width="34"
                height={h}
                rx="9"
                fill={[c.b, c.a, c.c, PAPER][i]}
              />
            </g>
          ))}
          <path
            d="M70 74Q194 30 328 74"
            fill="none"
            stroke={c.a}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d="M328 66l12 10-15 4Z" fill={c.a} />
          <TokenTag
            token={token}
            fill={c.b}
            center={mid}
            size={token.length > 18 ? 9.5 : 11}
          />
        </g>
      );
    case "set":
      return (
        <g>
          <circle cx="164" cy="100" r="50" fill={c.a} opacity=".58" />
          <circle cx="236" cy="100" r="50" fill={c.b} opacity=".58" />
          <circle cx="200" cy="76" r="44" fill={c.c} opacity=".42" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle
                cx={152 + (i % 2) * 86}
                cy={92 + Math.floor(i / 2) * 40}
                r="9"
                fill={PAPER}
              />
              <T
                x={152 + (i % 2) * 86}
                y={96 + Math.floor(i / 2) * 40}
                anchor="middle"
                size={8}
                fill={INK}
                mono
              >
                {[2, 4, 2, 4][i]}
              </T>
            </g>
          ))}
          <TokenTag token={token} fill={PAPER} center={mid} />
        </g>
      );
    case "timer":
      return (
        <g>
          <rect x="184" y="34" width="42" height="16" rx="6" fill={c.a} />
          <path
            d="M238 56l14-14"
            stroke={c.b}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle
            cx="204"
            cy="104"
            r="50"
            fill={PAPER}
            stroke={c.a}
            strokeWidth="6"
          />
          {[0, 90, 180, 270].map((deg) => (
            <line
              key={deg}
              x1="204"
              y1="64"
              x2="204"
              y2="70"
              stroke={INK}
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 204 104)`}
            />
          ))}
          <path
            d="M204 104V78M204 104l22 12"
            stroke={c.b}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="204" cy="104" r="5" fill={INK} />
          <T x="316" y="106" anchor="middle" size={17} fill={c.c} mono>
            ⏱
          </T>
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "grid": {
      const cols = id === 83 ? 3 : 2;
      return (
        <g>
          {Array.from({ length: cols }, (_, col) =>
            [0, 1].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={78 + col * (230 / cols)}
                y={52 + row * 54}
                width={230 / cols - 12}
                height="42"
                rx="10"
                fill={(col + row) % 2 === 0 ? c.a : PAPER}
              />
            )),
          )}
          <rect
            x="66"
            y="44"
            width="254"
            height="108"
            rx="14"
            fill="none"
            stroke={c.b}
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    }
    case "ratio":
      return (
        <g>
          <rect
            x="68"
            y="56"
            width="274"
            height="104"
            rx="16"
            fill={INK}
            opacity=".5"
          />
          <rect x="76" y="64" width="258" height="88" rx="11" fill={PAPER} />
          <path d="M193 82L193 134L238 108Z" fill={c.a} />
          <path
            d="M52 56v104"
            stroke={c.b}
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <T x="42" y="122" anchor="middle" size={11} fill={c.b} mono>
            9
          </T>
          <T x="205" y="48" anchor="middle" size={11} fill={PAPER} mono>
            16
          </T>
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "layers":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={112 + i * 34}
              y={40 + i * 18}
              width="132"
              height="68"
              rx="18"
              fill={[c.b, c.a, PAPER][i]}
              opacity={[0.35, 0.55, 0.88][i]}
            />
          ))}
          <circle
            cx="322"
            cy="92"
            r="28"
            fill="none"
            stroke={c.c}
            strokeWidth="5"
            opacity=".8"
          />
          <circle cx="322" cy="92" r="14" fill={c.c} opacity=".55" />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "draft":
      return (
        <g>
          <rect x="104" y="42" width="190" height="118" rx="16" fill={PAPER} />
          <rect x="140" y="34" width="82" height="18" rx="7" fill={c.a} />
          <T x="130" y="82" size={11} fill={INK} mono>
            draft
          </T>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x="130"
              y={96 + i * 17}
              width={i === 2 ? 86 : 132}
              height="7"
              rx="3.5"
              fill={SOFT}
            />
          ))}
          <path d="M286 138l38-54 14 10-38 54-20 8Z" fill={c.c} />
          <path d="M286 138l14 10-20 8Z" fill={INK} />
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "route":
      return (
        <g>
          <path
            d="M58 146C108 96 134 160 186 112S246 64 286 84"
            fill="none"
            stroke={c.b}
            strokeWidth="4"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle cx="58" cy="146" r="11" fill={c.a} />
          <path
            d="M286 64C262 64 244 82 244 106C244 137 286 168 286 168C286 168 328 137 328 106C328 82 310 64 286 64Z"
            fill={c.a}
          />
          <circle cx="286" cy="105" r="15" fill={PAPER} />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "lock":
      return (
        <g>
          <path
            d="M166 84V68C166 26 244 26 244 68V84"
            fill="none"
            stroke={c.b}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <rect x="140" y="78" width="130" height="82" rx="18" fill={c.a} />
          <circle cx="205" cy="108" r="11" fill={INK} />
          <rect x="200" y="114" width="10" height="24" rx="4" fill={INK} />
          <TokenTag
            token={token}
            fill={c.b}
            center={mid}
            size={token.length > 18 ? 9.5 : 11}
          />
        </g>
      );
    case "toggle":
      return (
        <g>
          <rect x="106" y="74" width="198" height="72" rx="36" fill={c.b} />
          <circle cx="268" cy="110" r="26" fill={PAPER} />
          <circle cx="268" cy="110" r="11" fill={c.a} />
          <T x="144" y="116" size={13} fill={INK} mono>
            ON
          </T>
          <path
            d="M86 110h-18M342 110h18"
            stroke={c.a}
            strokeWidth="3"
            strokeDasharray="4 4"
          />
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "access":
      return (
        <g>
          <path
            d="M94 64Q94 48 110 48H300Q318 48 318 66V124Q318 142 300 142H182L142 170L148 142H110Q94 142 94 126Z"
            fill={PAPER}
          />
          <circle cx="142" cy="95" r="24" fill={c.a} />
          <path
            d="M130 96l9 9 18-20"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <T x="186" y="88" size={14} fill={INK}>
            1 message
          </T>
          <T x="186" y="108" size={9.5} fill={INK} opacity=".6">
            accessibilityLabel
          </T>
          <path
            d="M180 124H284"
            stroke={SOFT}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "key":
      return (
        <g>
          <g transform="rotate(-8 205 102)">
            <rect x="116" y="66" width="178" height="72" rx="18" fill={c.a} />
            <circle cx="148" cy="102" r="14" fill={PAPER} />
            <circle cx="148" cy="102" r="6" fill={c.a} />
            <T x="174" y="108" size={16} fill={INK} mono>
              key
            </T>
          </g>
          <path
            d="M292 116h68"
            stroke={c.b}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M338 116v16M356 116v11"
            stroke={c.b}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    case "link":
      return (
        <g>
          <g transform="rotate(-18 170 110)">
            <rect
              x="106"
              y="86"
              width="82"
              height="48"
              rx="24"
              fill="none"
              stroke={c.a}
              strokeWidth="11"
            />
          </g>
          <g transform="rotate(-18 244 110)">
            <rect
              x="206"
              y="86"
              width="82"
              height="48"
              rx="24"
              fill="none"
              stroke={c.b}
              strokeWidth="11"
            />
          </g>
          <circle cx="205" cy="110" r="12" fill={PAPER} />
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
    case "ruler":
      return (
        <g>
          <rect
            x="66"
            y="72"
            width="278"
            height="52"
            rx="10"
            fill={PAPER}
            transform="rotate(-3 205 98)"
          />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={88 + i * 46}
              y1="78"
              x2={88 + i * 46}
              y2={i % 2 === 0 ? "98" : "91"}
              stroke={INK}
              strokeWidth="3"
              strokeLinecap="round"
              transform="rotate(-3 205 98)"
            />
          ))}
          <T x="205" y="113" anchor="middle" size={10} fill={INK} mono>
            {id === 73 ? "56dp" : "20 items"}
          </T>
          <path
            d="M72 142H334"
            stroke={c.a}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="5 5"
          />
          <path d="M334 134l14 8-14 8Z" fill={c.a} />
          <TokenTag token={token} fill={c.b} center={mid} />
        </g>
      );
    default:
      return (
        <g>
          <rect x="80" y="56" width="250" height="90" rx="20" fill={PAPER} />
          <T x="205" y="108" anchor="middle" size={16} fill={INK}>
            {token}
          </T>
          <TokenTag token={token} fill={c.a} center={mid} />
        </g>
      );
  }
}

export function LessonCover({
  lesson,
  id,
  group = 0,
  className = "scene lessonCover",
  decorative = false,
}: {
  lesson?: Lesson;
  id?: number;
  group?: number;
  className?: string;
  decorative?: boolean;
}) {
  const key = useId();
  const resolved = lesson ?? (id !== undefined ? byId(id) : undefined);
  const legacyId =
    resolved?.legacyId ?? (id !== undefined && id <= 100 ? id : undefined);
  if (legacyId === undefined) return null;
  const artId = legacyId;
  const name = resolved?.name ?? "Lesson " + artId;
  const spec = lessonCoverSpecs[artId] ?? {
    kind: "fallback",
    token: "Lesson " + artId,
  };
  const c = PALETTES[(artId - 1 + group * 2) % PALETTES.length];
  return (
    <svg
      className={className}
      {...(decorative
        ? { "aria-hidden": true as const }
        : { role: "img" as const, "aria-label": `${name} illustration` })}
      viewBox="0 0 410 230.625"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      data-illustration="legacy"
    >
      {!decorative && <title>{name}</title>}
      <defs>
        <linearGradient id={key} x1="0" y1="0" x2="1" y2="0.7">
          <stop stopColor={c.from} />
          <stop offset="1" stopColor={c.to} />
        </linearGradient>
      </defs>
      <rect width="410" height="230.625" fill={`url(#${key})`} />
      <Plate w={410} h={230.625} tone={c.a} />
      <Backdrop id={artId} c={c} />
      <g className="diagramSubject">
        <LessonGlyph spec={spec} id={artId} c={c} />
      </g>
      <g>
        <rect
          x="18"
          y="14"
          width={resolved ? 100 : 62}
          height="26"
          rx="13"
          fill="#0d1020"
          opacity=".38"
        />
        <circle cx="31" cy="27" r="4" fill={c.a} />
        <T x="41" y="31" size={11} fill={PAPER} mono>
          {resolved
            ? lessonCode(resolved)
            : `L${String(artId).padStart(2, "0")}`}
        </T>
      </g>
      <g transform="translate(362 186)">
        <path
          d="M0 -12Q0 0 12 0Q0 0 0 12Q0 0 -12 0Q0 0 0 -12"
          fill={c.c}
          opacity=".92"
        />
      </g>
    </svg>
  );
}
