import { Plate } from "./Plate";
import { useId, type ReactNode } from "react";
import type { OutlineKind, OutlineSpec } from "./outlineSpecs";
import {
  Arrow,
  Box,
  CARD,
  CARD2,
  CheckDot,
  Chip,
  CodeBars,
  Curve,
  INK,
  LINE,
  MUTED,
  Phone,
  SvgText,
  TERM,
  TONES,
  Window,
  type AccentTone,
} from "./primitives";

type Tone = (typeof TONES)[AccentTone];
type Render = (l: string[], t: Tone, spec: OutlineSpec) => ReactNode;

const W = 480;
const H = 270;

/* ---------------------------------------------------------------- */
/* React + hooks                                                     */
/* ---------------------------------------------------------------- */
const hookPipeline: Render = (l, t) => {
  const [hook = "", a = "", b = "", c = ""] = l;
  return (
    <g>
      <Box x={26} y={82} w={142} h={92} fill={t.soft} stroke={t.a} rx={14} />
      <Chip x={97} y={96} label={hook} color={t.a} center filled size={11} />
      <SvgText x={97} y={146} anchor="middle" size={10} fill={MUTED} mono>
        custom hook
      </SvgText>
      <Arrow x1={170} y1={128} x2={208} y2={128} color={t.a} />
      {[a, b, c].map((item, i) => (
        <g key={i}>
          <Box
            x={212}
            y={48 + i * 58}
            w={110}
            h={42}
            fill={CARD}
            stroke={t.b + "aa"}
            rx={9}
          />
          <circle
            cx={228}
            cy={69 + i * 58}
            r={8}
            fill={t.a + "22"}
            stroke={t.a}
          />
          <SvgText
            x={228}
            y={73 + i * 58}
            anchor="middle"
            size={9}
            fill={t.a}
            mono
          >
            {i + 1}
          </SvgText>
          <SvgText x={244} y={73 + i * 58} size={10} fill={INK} mono>
            {item}
          </SvgText>
        </g>
      ))}
      <Curve
        d="M322 186 C356 186 366 150 366 128 C366 100 350 92 330 92"
        color={t.c}
        dashed
        end={[326, 92]}
      />
      <Chip x={338} y={56} label="same order" color={t.c} size={9} />
      <Arrow x1={267} y1={140} x2={267} y2={150} color={MUTED} head={false} />
      <SvgText x={374} y={212} size={9.5} fill={MUTED} mono>
        every render
      </SvgText>
    </g>
  );
};

const providerTree: Render = (l, t) => {
  const [root = "", a = "", b = "", c = ""] = l;
  const kids = [a, b, c];
  return (
    <g>
      <Box x={150} y={34} w={180} h={54} fill={t.soft} stroke={t.a} rx={13} />
      <Chip x={240} y={47} label={root} color={t.a} center filled size={10.5} />
      <path
        d="M240 88 V118 M78 118 H402 M78 118 V148 M240 118 V148 M402 118 V148"
        fill="none"
        stroke={t.b}
        strokeWidth="1.8"
      />
      {kids.map((item, i) => (
        <g key={i}>
          <Box
            x={26 + i * 162}
            y={148}
            w={126}
            h={76}
            fill={CARD}
            stroke={t.b + "88"}
            rx={11}
          />
          <rect
            x={40 + i * 162}
            y={162}
            width={30}
            height={22}
            rx={6}
            fill={t.a + "26"}
            stroke={t.a}
          />
          <SvgText
            x={55 + i * 162}
            y={177}
            anchor="middle"
            size={10}
            fill={t.a}
            mono
          >
            {String(i + 1).padStart(2, "0")}
          </SvgText>
          <SvgText x={80 + i * 162} y={178} size={10.5} fill={INK} mono>
            {item}
          </SvgText>
          <CodeBars
            x={44 + i * 162}
            y={196}
            widths={[64, 84]}
            color={t.a}
            gap={11}
          />
        </g>
      ))}
      <circle cx={240} cy={118} r={4} fill={t.c} />
    </g>
  );
};

const refBox: Render = (l, t) => {
  const [ref = "", current = "", noRender = ""] = l;
  return (
    <g>
      <Chip x={36} y={36} label={ref} color={t.a} size={11} />
      <Box x={44} y={86} w={150} h={100} fill={CARD} stroke={t.a} rx={13} />
      <SvgText x={62} y={112} size={10} fill={MUTED} mono>
        ref object
      </SvgText>
      <Box
        x={62}
        y={124}
        w={114}
        h={42}
        fill={t.soft}
        stroke={t.a + "88"}
        rx={8}
      />
      <SvgText x={76} y={150} size={13} fill={t.a} mono>
        .{current}
      </SvgText>
      <Arrow x1={194} y1={136} x2={248} y2={136} color={t.b} dashed />
      <Box
        x={252}
        y={92}
        w={190}
        h={88}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={12}
      />
      <SvgText x={270} y={118} size={10} fill={MUTED} mono>
        render()
      </SvgText>
      <CodeBars x={270} y={132} widths={[92, 130, 72]} color={t.b} />
      <Chip x={252} y={198} label={noRender} color={t.c} size={10} />
      <CheckDot x={424} y={213} color={t.c} />
      <path d="M252 226 H432" stroke={LINE} strokeDasharray="4 5" />
      <SvgText x={36} y={224} size={9.5} fill={MUTED} mono>
        mutable box · stable across renders
      </SvgText>
    </g>
  );
};

const reducerFlow: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l : ["action", "reducer", "next state", "view"];
  return (
    <g>
      {labels.slice(0, 4).map((item, i) => (
        <g key={i}>
          <Box
            x={20 + i * 113}
            y={96}
            w={98}
            h={70}
            fill={i === 1 ? t.soft : CARD}
            stroke={i === 1 ? t.a : t.b + "88"}
            rx={11}
          />
          <circle
            cx={69 + i * 113}
            cy={118}
            r={10}
            fill={t.a + "22"}
            stroke={t.a}
          />
          <SvgText
            x={69 + i * 113}
            y={122}
            anchor="middle"
            size={9}
            fill={t.a}
            mono
          >
            {i + 1}
          </SvgText>
          <SvgText
            x={69 + i * 113}
            y={148}
            anchor="middle"
            size={9.5}
            fill={INK}
            mono
          >
            {item}
          </SvgText>
          {i < 3 && (
            <Arrow
              x1={120 + i * 113}
              y1={131}
              x2={131 + i * 113}
              y2={131}
              color={t.c}
            />
          )}
        </g>
      ))}
      <Curve
        d="M426 166 C426 210 69 210 69 168"
        color={t.c}
        dashed
        end={[69, 171]}
      />
      <Chip
        x={240}
        y={38}
        label="pure transition"
        color={t.c}
        center
        size={10}
      />
      <SvgText x={240} y={228} anchor="middle" size={9.5} fill={MUTED} mono>
        next = reducer(current, action)
      </SvgText>
    </g>
  );
};

const treeDiff: Render = (l, t) => {
  const [prev = "", match = "", patch = "", commit = ""] = l;
  const node = (
    x: number,
    y: number,
    w: number,
    c: string,
    labelText?: string,
    fill?: string,
  ) => (
    <g>
      <Box x={x} y={y} w={w} h={28} fill={fill ?? CARD} stroke={c} rx={8} />
      {labelText && (
        <SvgText
          x={x + w / 2}
          y={y + 18}
          anchor="middle"
          size={9}
          fill={INK}
          mono
        >
          {labelText}
        </SvgText>
      )}
    </g>
  );
  return (
    <g>
      <Chip x={26} y={28} label={prev} color={t.a} size={10} />
      <Chip x={328} y={28} label={commit} color={t.c} size={10} />
      {[0, 1].map((col) => (
        <g key={col}>
          {node(
            52 + col * 302,
            80,
            74,
            t.a,
            col === 0 ? "root" : "root",
            t.soft,
          )}
          <path
            d={`M${89 + col * 302} 108 V132 M${40 + col * 302} 132 H${138 + col * 302} M${40 + col * 302} 132 V148 M${138 + col * 302} 132 V148`}
            stroke={t.b}
            fill="none"
          />
          {node(
            22 + col * 302,
            148,
            70,
            col === 0 ? t.b : t.c,
            col === 0 ? "key a" : "key a",
          )}
          {node(
            106 + col * 302,
            148,
            70,
            col === 0 ? t.b : "#e5b95a",
            col === 0 ? "key b" : "patch",
          )}
          {col === 1 && node(120 + col * 302, 190, 56, t.c, "new", t.soft)}
        </g>
      ))}
      <Arrow x1={190} y1={112} x2={252} y2={112} color={t.c} />
      <SvgText x={221} y={102} anchor="middle" size={9} fill={t.c} mono>
        {match}
      </SvgText>
      <Arrow x1={204} y1={164} x2={246} y2={164} color="#e5b95a" dashed />
      <Chip x={200} y={194} label={patch} color="#e5b95a" center size={9.5} />
    </g>
  );
};

const shield: Render = (l, t) => {
  const [heading = "", bad = "", fallback = ""] = l;
  return (
    <g>
      <path
        d="M240 42 L318 72 V136 C318 184 282 214 240 230 C198 214 162 184 162 136 V72 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2.4"
      />
      <path
        d="M240 66 L296 88 V136 C296 172 270 196 240 208 C210 196 184 172 184 136 V88 Z"
        fill="none"
        stroke={t.b}
        strokeWidth="1.2"
        strokeDasharray="4 5"
      />
      <CheckDot x={240} y={134} color={t.c} r={22} />
      <SvgText x={240} y={60} anchor="middle" size={10} fill={INK} mono>
        {heading}
      </SvgText>
      <Box
        x={22}
        y={94}
        w={116}
        h={64}
        fill={CARD}
        stroke="#ed747e88"
        rx={10}
      />
      <CheckDot x={42} y={114} color="#ed747e" ok={false} r={7} />
      <SvgText x={56} y={118} size={9.5} fill={INK} mono>
        {bad}
      </SvgText>
      <CodeBars x={38} y={132} widths={[54, 72]} color="#ed747e" gap={11} />
      <Box
        x={342}
        y={94}
        w={116}
        h={64}
        fill={CARD}
        stroke={t.c + "88"}
        rx={10}
      />
      <CheckDot x={362} y={114} color={t.c} r={7} />
      <SvgText x={376} y={118} size={9.5} fill={INK} mono>
        {fallback}
      </SvgText>
      <CodeBars x={358} y={132} widths={[62, 48]} color={t.c} gap={11} />
      <Arrow x1={140} y1={126} x2={158} y2={126} color="#ed747e" />
      <Arrow x1={322} y1={126} x2={340} y2={126} color={t.c} />
    </g>
  );
};

const memoCache: Render = (l, t) => {
  const [props = "", memo = "", same = "", skip = ""] = l;
  return (
    <g>
      <Box
        x={22}
        y={92}
        w={104}
        h={82}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <SvgText x={74} y={118} anchor="middle" size={10} fill={MUTED} mono>
        {props}
      </SvgText>
      <CodeBars x={42} y={132} widths={[58, 40, 52]} color={t.a} gap={11} />
      <Arrow x1={128} y1={132} x2={166} y2={132} color={t.b} />
      <path
        d="M196 86 L246 114 V150 L196 178 L146 150 V114 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2"
      />
      <SvgText
        x={196}
        y={138}
        anchor="middle"
        size={12}
        fill={t.a}
        mono
        weight={700}
      >
        {memo}
      </SvgText>
      <SvgText x={196} y={153} anchor="middle" size={8.5} fill={MUTED} mono>
        {same}
      </SvgText>
      <Arrow x1={248} y1={110} x2={318} y2={92} color={t.c} />
      <Arrow x1={248} y1={154} x2={318} y2={178} color={MUTED} dashed />
      <Box
        x={322}
        y={64}
        w={134}
        h={54}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={10}
      />
      <CheckDot x={342} y={91} color={t.c} r={9} />
      <SvgText x={358} y={95} size={10} fill={INK} mono>
        render()
      </SvgText>
      <Box
        x={322}
        y={158}
        w={134}
        h={54}
        fill={CARD}
        stroke={LINE}
        rx={10}
        dash="4 4"
      />
      <SvgText x={338} y={188} size={10} fill={MUTED} mono>
        {skip}
      </SvgText>
      <Chip
        x={196}
        y={208}
        label="referential equality"
        color={t.c}
        center
        size={9}
      />
    </g>
  );
};

const keyedSlots: Render = (l, t) => {
  const [keyA = "", keyB = "", reset = "", preserve = ""] = l;
  const row = (
    x: number,
    y: number,
    color: string,
    keyLabel: string,
    name: string,
  ) => (
    <g>
      <Box
        x={x}
        y={y}
        w={152}
        h={38}
        fill={CARD}
        stroke={color + "88"}
        rx={9}
      />
      <Chip x={x + 10} y={y + 8} label={keyLabel} color={color} size={9} />
      <SvgText x={x + 142} y={y + 24} anchor="end" size={9.5} fill={INK} mono>
        {name}
      </SvgText>
    </g>
  );
  return (
    <g>
      <SvgText x={102} y={34} anchor="middle" size={10} fill={MUTED} mono>
        before
      </SvgText>
      <SvgText x={378} y={34} anchor="middle" size={10} fill={MUTED} mono>
        after
      </SvgText>
      {row(26, 48, t.a, keyA, "state")}
      {row(26, 96, t.b, keyB, "state")}
      {row(302, 48, t.a, keyA, "kept")}
      {row(302, 96, t.c, keyB, "new")}
      <Arrow x1={184} y1={70} x2={296} y2={70} color={t.c} dashed />
      <CheckDot x={240} y={70} color={t.c} r={9} />
      <Chip x={26} y={168} label={preserve} color={t.c} size={10} />
      <Chip x={302} y={168} label={reset} color="#e5b95a" size={10} />
      <Curve
        d="M378 160 C378 136 350 136 332 134"
        color="#e5b95a"
        dashed
        end={[336, 134]}
      />
      <path d="M226 150 V204" stroke={LINE} strokeDasharray="4 4" />
      <SvgText x={240} y={224} anchor="middle" size={9.5} fill={MUTED} mono>
        same position + key = preserved state
      </SvgText>
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* React Native core + layout                                        */
/* ---------------------------------------------------------------- */
const keyboardLayout: Render = (l, t) => {
  const [input = "", wrap = "", insets = ""] = l;
  return (
    <g>
      <Phone x={178} y={28} w={124} h={208} color={t.a} />
      <g transform="translate(178 28)">
        <rect
          x={12}
          y={22}
          width={100}
          height={28}
          rx={7}
          fill={CARD}
          stroke={t.a}
        />
        <SvgText x={20} y={40} size={8.5} fill={INK} mono>
          {input}
        </SvgText>
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={11 + col * 17}
              y={122 + row * 16}
              width={14}
              height={12}
              rx={3}
              fill={row === 3 && col === 0 ? t.a + "55" : CARD2}
              stroke={LINE}
            />
          )),
        )}
      </g>
      <Curve
        d="M304 196 C336 196 332 150 306 150"
        color={t.c}
        end={[300, 150]}
      />
      <Chip x={322} y={104} label={wrap} color={t.c} size={9.5} />
      <Chip x={24} y={62} label={insets} color={t.a} size={10} />
      <Arrow x1={118} y1={78} x2={166} y2={104} color={t.a} dashed />
      <CodeBars x={28} y={166} widths={[72, 54, 86]} color={t.b} gap={13} />
      <SvgText x={28} y={230} size={9} fill={MUTED} mono>
        input stays visible
      </SvgText>
    </g>
  );
};

const mediaAssets =
  (variant = 0): Render =>
  (l, t) => {
    const [req = "", asset = "", resize = "", cache = ""] = l;
    return (
      <g>
        <Box
          x={22}
          y={74}
          w={116}
          h={98}
          fill={CARD}
          stroke={t.a + "88"}
          rx={11}
        />
        <rect
          x={34}
          y={86}
          width={92}
          height={52}
          rx={7}
          fill={t.soft}
          stroke={t.a}
        />
        <circle cx={104} cy={100} r={6} fill={t.c} />
        <path
          d="M34 132 L62 110 L80 124 L96 114 L126 134 V138 H34 Z"
          fill={t.b + "aa"}
        />
        <SvgText x={80} y={158} anchor="middle" size={9.5} fill={INK} mono>
          {asset}
        </SvgText>
        {variant === 0 && (
          <Chip x={22} y={38} label={req} color={t.a} size={9.5} />
        )}
        <Arrow x1={142} y1={122} x2={176} y2={122} color={t.b} />
        <Box
          x={180}
          y={86}
          w={98}
          h={76}
          fill={CARD2}
          stroke={t.b + "88"}
          rx={10}
        />
        <rect
          x={194}
          y={98}
          width={70}
          height={34}
          rx={6}
          fill={t.a + "1c"}
          stroke={t.a}
          strokeDasharray="3 4"
        />
        <SvgText x={229} y={120} anchor="middle" size={8.5} fill={t.a} mono>
          2x / 3x
        </SvgText>
        <SvgText x={229} y={150} anchor="middle" size={9.5} fill={INK} mono>
          {resize}
        </SvgText>
        <Arrow x1={282} y1={122} x2={316} y2={122} color={t.c} />
        <ellipse cx={366} cy={94} rx={38} ry={10} fill={t.soft} stroke={t.a} />
        <path
          d="M328 94 V152 C328 160 404 160 404 152 V94"
          fill={CARD}
          stroke={t.a + "88"}
        />
        <ellipse
          cx={366}
          cy={128}
          rx={38}
          ry={10}
          fill="none"
          stroke={t.a + "66"}
        />
        <SvgText x={366} y={132} anchor="middle" size={9.5} fill={INK} mono>
          {cache}
        </SvgText>
        <Chip
          x={238}
          y={200}
          label="optimized bundle"
          color={t.c}
          center
          size={9}
        />
      </g>
    );
  };

const platformCompare: Render = (l, t) => {
  const [ios = "", android = "", back = ""] = l;
  return (
    <g>
      <Phone x={54} y={38} w={112} h={178} color={t.a} label={ios} />
      <Phone x={314} y={38} w={112} h={178} color={t.b} label={android} />
      <g transform="translate(54 38)">
        <rect
          x={14}
          y={26}
          width={84}
          height={22}
          rx={6}
          fill={CARD}
          stroke={t.a}
        />
        <SvgText x={56} y={41} anchor="middle" size={8.5} fill={INK} mono>
          {"<View>"}
        </SvgText>
        <rect
          x={12}
          y={158}
          width={88}
          height={4}
          rx={2}
          fill={t.a}
          opacity=".7"
        />
      </g>
      <g transform="translate(314 38)">
        <rect
          x={14}
          y={26}
          width={84}
          height={22}
          rx={6}
          fill={CARD}
          stroke={t.b}
        />
        <SvgText x={56} y={41} anchor="middle" size={8.5} fill={INK} mono>
          {"<View>"}
        </SvgText>
        <path
          d="M56 160 H74 M66 152 L74 160 L66 168"
          stroke={t.b}
          strokeWidth="1.8"
          fill="none"
        />
      </g>
      <Chip x={240} y={96} label={back} color={t.c} center size={10} />
      <Arrow x1={226} y1={128} x2={174} y2={128} color={t.c} dashed />
      <Arrow x1={254} y1={128} x2={306} y2={128} color={t.c} dashed />
      <SvgText x={240} y={176} anchor="middle" size={9.5} fill={MUTED} mono>
        Platform.select()
      </SvgText>
      <SvgText x={240} y={194} anchor="middle" size={9.5} fill={MUTED} mono>
        one UI · two behaviors
      </SvgText>
    </g>
  );
};

const scrollSelect: Render = (l, t) => {
  const [scroll = "", selected = "", row = ""] = l;
  return (
    <g>
      <Phone x={44} y={32} w={122} h={200} color={t.a} />
      <g transform="translate(44 32)">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect
              x={12}
              y={26 + i * 28}
              width={98}
              height={22}
              rx={6}
              fill={i === 2 ? t.soft : CARD}
              stroke={i === 2 ? t.a : LINE}
            />
            <circle
              cx={24}
              cy={37 + i * 28}
              r={5}
              fill={i === 2 ? t.a : "none"}
              stroke={i === 2 ? t.a : LINE}
            />
            <rect
              x={36}
              y={34 + i * 28}
              width={52 + (i % 2) * 14}
              height={5}
              rx={2.5}
              fill={i === 2 ? t.a : MUTED}
              opacity={i === 2 ? 0.9 : 0.5}
            />
          </g>
        ))}
      </g>
      <Chip x={28} y={44} label={scroll} color={t.a} size={9} />
      <Arrow x1={174} y1={122} x2={246} y2={122} color={t.c} dashed />
      <Box
        x={250}
        y={70}
        w={204}
        h={112}
        fill={CARD2}
        stroke={t.a + "88"}
        rx={12}
      />
      <CheckDot x={278} y={104} color={t.c} r={10} />
      <SvgText x={296} y={108} size={10.5} fill={INK} mono>
        {selected}
      </SvgText>
      <SvgText x={270} y={140} size={9.5} fill={MUTED} mono>
        {row}
      </SvgText>
      <CodeBars x={270} y={152} widths={[124, 88]} color={t.b} gap={13} />
      <Chip
        x={254}
        y={202}
        label="single source of truth"
        color={t.c}
        size={9}
      />
    </g>
  );
};

const modalStack: Render = (l, t) => {
  const [modal = "", visible = "", close = ""] = l;
  return (
    <g>
      <Phone x={38} y={28} w={128} h={204} color={t.b}>
        <rect
          x={10}
          y={24}
          width={108}
          height={168}
          rx={8}
          fill={CARD}
          opacity=".55"
        />
      </Phone>
      <Phone x={176} y={30} w={128} h={204} color={t.a}>
        <rect
          x={10}
          y={24}
          width={108}
          height={168}
          rx={8}
          fill={CARD}
          opacity=".35"
        />
        <rect
          x={18}
          y={72}
          width={92}
          height={94}
          rx={10}
          fill={CARD2}
          stroke={t.a}
          strokeWidth="1.6"
        />
        <Chip x={64} y={82} label={modal} color={t.a} center filled size={9} />
        <CodeBars x={34} y={118} widths={[60, 46, 52]} color={t.b} gap={11} />
        <rect
          x={34}
          y={146}
          width={60}
          height={12}
          rx={6}
          fill={t.a}
          opacity=".8"
        />
      </Phone>
      <Arrow x1={298} y1={118} x2={342} y2={118} color={t.a} />
      <Chip x={346} y={82} label={visible} color={t.a} size={9.5} />
      <Chip x={346} y={126} label={close} color={t.c} size={9.5} />
      <SvgText x={240} y={254} anchor="middle" size={9.5} fill={MUTED} mono>
        render · overlay · dismiss
      </SvgText>
    </g>
  );
};

const componentGallery: Render = (l, t) => {
  const [a = "", b = "", c = ""] = l;
  return (
    <g>
      <Box
        x={22}
        y={48}
        w={136}
        h={156}
        fill={CARD}
        stroke={t.a + "88"}
        rx={13}
      />
      <SvgText x={90} y={74} anchor="middle" size={10} fill={INK} mono>
        {a}
      </SvgText>
      <rect
        x={56}
        y={102}
        width={68}
        height={32}
        rx={16}
        fill={t.a}
        opacity=".85"
      />
      <circle cx={108} cy={118} r={14} fill="#0d1020" />
      <SvgText x={90} y={180} anchor="middle" size={9} fill={MUTED} mono>
        onValueChange
      </SvgText>

      <Box
        x={172}
        y={48}
        w={136}
        h={156}
        fill={CARD}
        stroke={t.b + "88"}
        rx={13}
      />
      <SvgText x={240} y={74} anchor="middle" size={10} fill={INK} mono>
        {b}
      </SvgText>
      <Box x={204} y={96} w={72} h={54} fill={CARD2} stroke={t.b} rx={9} />
      <path
        d="M240 104 L258 134 H222 Z"
        fill="none"
        stroke="#e5b95a"
        strokeWidth="1.8"
      />
      <path
        d="M240 114 V123 M240 128 V130"
        stroke="#e5b95a"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <SvgText x={240} y={180} anchor="middle" size={9} fill={MUTED} mono>
        Alert.alert()
      </SvgText>

      <Box
        x={322}
        y={48}
        w={136}
        h={156}
        fill={CARD}
        stroke={t.c + "88"}
        rx={13}
      />
      <SvgText x={390} y={74} anchor="middle" size={10} fill={INK} mono>
        {c}
      </SvgText>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={342 + i * 13}
          y={126 - i * 8}
          width={8}
          height={20 + i * 8}
          rx={3}
          fill={i < 3 ? t.c : t.c + "44"}
        />
      ))}
      <SvgText x={406} y={128} size={9} fill={t.c} mono>
        5G
      </SvgText>
      <SvgText x={390} y={180} anchor="middle" size={9} fill={MUTED} mono>
        StatusBar
      </SvgText>
      <SvgText x={240} y={236} anchor="middle" size={9.5} fill={MUTED} mono>
        native controls · platform events
      </SvgText>
    </g>
  );
};

const windowedList: Render = (l, t) => {
  const [win = "", key = "", more = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={36}
        w={196}
        h={198}
        fill={CARD}
        stroke={t.a + "88"}
        rx={13}
      />
      <SvgText x={42} y={60} size={10} fill={INK} mono>
        FlatList
      </SvgText>
      <rect
        x={42}
        y={72}
        width={160}
        height={30}
        rx={7}
        fill={t.a + "18"}
        stroke={t.a + "88"}
        strokeDasharray="4 4"
      />
      {[0, 1, 2, 3, 4].map((i) => {
        const visible = i >= 1 && i <= 3;
        const base = i === 0 ? 78 : 104 + (i - 1) * 28;
        return (
          <g key={i} opacity={visible ? 1 : 0.35}>
            <rect
              x={50}
              y={base + (i === 0 ? -6 : 4)}
              width={144}
              height={22}
              rx={6}
              fill={visible ? t.soft : CARD2}
              stroke={visible ? t.a : LINE}
            />
            <SvgText
              x={62}
              y={base + (i === 0 ? 9 : 19)}
              size={9}
              fill={visible ? INK : MUTED}
              mono
            >
              item {i + 1}
            </SvgText>
          </g>
        );
      })}
      <Chip x={40} y={38} label={win} color={t.a} size={9} />
      <Arrow x1={226} y1={122} x2={274} y2={122} color={t.c} dashed />
      <Box
        x={278}
        y={62}
        w={178}
        h={62}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={10}
      />
      <SvgText x={294} y={86} size={10} fill={INK} mono>
        {key}
      </SvgText>
      <CodeBars x={294} y={98} widths={[104, 70]} color={t.c} gap={11} />
      <Box
        x={278}
        y={140}
        w={178}
        h={62}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={10}
      />
      <SvgText x={294} y={164} size={10} fill={INK} mono>
        {more}
      </SvgText>
      <CodeBars x={294} y={176} widths={[80, 120]} color={t.b} gap={11} />
      <SvgText x={278} y={228} size={9.5} fill={MUTED} mono>
        virtualized window · getItemLayout
      </SvgText>
    </g>
  );
};

const a11yFocus: Render = (l, t) => {
  const [role = "", labelText = "", focus = "", reader = ""] = l;
  return (
    <g>
      <Phone x={42} y={30} w={128} h={204} color={t.a} />
      <g transform="translate(42 30)">
        <rect
          x={12}
          y={26}
          width={104}
          height={22}
          rx={6}
          fill={CARD}
          stroke={LINE}
        />
        <rect
          x={12}
          y={62}
          width={104}
          height={34}
          rx={8}
          fill={t.soft}
          stroke={t.a}
          strokeWidth="2"
        />
        <rect
          x={8}
          y={58}
          width={112}
          height={42}
          rx={11}
          fill="none"
          stroke={t.c}
          strokeWidth="1.4"
          strokeDasharray="5 4"
        />
        <SvgText x={64} y={83} anchor="middle" size={9} fill={INK} mono>
          {role}
        </SvgText>
        <rect
          x={12}
          y={122}
          width={104}
          height={28}
          rx={7}
          fill={CARD}
          stroke={LINE}
        />
      </g>
      {[0, 1, 2].map((i) => (
        <Curve
          key={i}
          d={`M268 ${86 + i * 26} C300 ${86 + i * 26} 300 ${76 + i * 20} 330 ${72 + i * 22}`}
          color={t.c}
          width={1.4}
          end={[332, 72 + i * 22]}
        />
      ))}
      <Chip x={338} y={92} label={labelText} color={t.c} size={9.5} />
      <Box
        x={266}
        y={148}
        w={190}
        h={74}
        fill={CARD2}
        stroke={t.a + "88"}
        rx={11}
      />
      <CheckDot x={288} y={172} color={t.a} r={8} />
      <SvgText x={304} y={176} size={10} fill={INK} mono>
        {focus}
      </SvgText>
      <SvgText x={282} y={202} size={9.5} fill={MUTED} mono>
        {reader}
      </SvgText>
    </g>
  );
};

const formFlow: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["input", "validate", "submit", "disabled"];
  return (
    <g>
      <Box
        x={22}
        y={68}
        w={174}
        h={112}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <SvgText x={38} y={92} size={9.5} fill={MUTED} mono>
        {labels[0]}
      </SvgText>
      <rect
        x={38}
        y={102}
        width={142}
        height={28}
        rx={7}
        fill={TERM}
        stroke={t.a}
      />
      <SvgText x={48} y={120} size={9} fill={INK} mono>
        name@example.com
      </SvgText>
      {[0, 1].map((i) => (
        <g key={i}>
          <CheckDot
            x={48}
            y={150 + i * 0}
            color={i === 0 ? t.c : "#e5b95a"}
            ok={i === 0}
            r={7}
          />
          <SvgText x={62} y={154} size={9} fill={MUTED} mono>
            {i === 0 ? labels[1] : labels[3]}
          </SvgText>
        </g>
      ))}
      <Arrow x1={200} y1={124} x2={242} y2={124} color={t.c} />
      <Box
        x={246}
        y={68}
        w={210}
        h={112}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={12}
      />
      <rect
        x={266}
        y={92}
        width={170}
        height={28}
        rx={7}
        fill={CARD}
        stroke={LINE}
      />
      <SvgText x={278} y={110} size={9.5} fill={INK} mono>
        Keyboard type
      </SvgText>
      <rect
        x={266}
        y={130}
        width={170}
        height={28}
        rx={7}
        fill={t.a}
        opacity=".9"
      />
      <SvgText
        x={351}
        y={148}
        anchor="middle"
        size={9.5}
        fill="#10121f"
        mono
        weight={700}
      >
        {labels[2]}
      </SvgText>
      <Chip
        x={240}
        y={206}
        label="focus · validate · submit state"
        color={t.c}
        center
        size={9.5}
      />
    </g>
  );
};

const tokenGrid: Render = (l, t) => {
  const [colors = "", space = "", type = "", radius = ""] = l;
  return (
    <g>
      <Box
        x={22}
        y={42}
        w={204}
        h={92}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <SvgText x={38} y={64} size={10} fill={INK} mono>
        {colors}
      </SvgText>
      {["#ad99ff", "#65d8ff", "#56e4c0", "#ffd166", "#ff8fa3"].map((c, i) => (
        <circle
          key={c}
          cx={48 + i * 34}
          cy={96}
          r={13}
          fill={c}
          opacity={0.9 - i * 0.06}
        />
      ))}
      <Box
        x={240}
        y={42}
        w={216}
        h={92}
        fill={CARD}
        stroke={t.b + "88"}
        rx={12}
      />
      <SvgText x={256} y={64} size={10} fill={INK} mono>
        {space}
      </SvgText>
      {[4, 8, 16, 24, 32].map((n, i) => (
        <g key={n}>
          <rect
            x={256}
            y={78 + i * 9}
            width={n * 4.2}
            height={5}
            rx={2.5}
            fill={t.b}
            opacity={0.45 + i * 0.1}
          />
          <SvgText x={400} y={83 + i * 9} size={8} fill={MUTED} mono>
            {n}
          </SvgText>
        </g>
      ))}
      <Box
        x={22}
        y={148}
        w={204}
        h={86}
        fill={CARD}
        stroke={t.c + "88"}
        rx={12}
      />
      <SvgText x={38} y={170} size={10} fill={INK} mono>
        {type}
      </SvgText>
      <SvgText x={42} y={214} size={36} fill={t.c} weight={700}>
        Aa
      </SvgText>
      <CodeBars x={118} y={184} widths={[76, 58, 64]} color={t.c} gap={11} />
      <Box
        x={240}
        y={148}
        w={216}
        h={86}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <SvgText x={256} y={170} size={10} fill={INK} mono>
        {radius}
      </SvgText>
      {[4, 10, 18, 28].map((r, i) => (
        <rect
          key={r}
          x={258 + i * 48}
          y={186}
          width={34}
          height={34}
          rx={r}
          fill={t.soft}
          stroke={t.a}
        />
      ))}
    </g>
  );
};

const zLayers: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["base", "card", "modal", "toast"];
  const offsets = [
    [36, 112],
    [82, 92],
    [128, 72],
    [174, 52],
  ];
  const cols = [t.b, t.a, t.c, "#ff8fa3"];
  return (
    <g>
      {labels.map((item, i) => (
        <g key={i}>
          <Box
            x={offsets[i][0]}
            y={offsets[i][1]}
            w={210}
            h={92}
            fill={i === 3 ? "#2a1c35" : CARD2}
            stroke={cols[i]}
            rx={12}
            opacity={0.96}
          />
          <SvgText
            x={offsets[i][0] + 16}
            y={offsets[i][1] + 24}
            size={10}
            fill={cols[i]}
            mono
            weight={700}
          >
            {item}
          </SvgText>
          <CodeBars
            x={offsets[i][0] + 16}
            y={offsets[i][1] + 40}
            widths={[92, 130, 72]}
            color={cols[i]}
          />
        </g>
      ))}
      <path d="M346 50 V214" stroke={LINE} strokeDasharray="4 4" />
      <SvgText x={362} y={72} size={10} fill={MUTED} mono>
        z axis
      </SvgText>
      <Arrow x1={360} y1={80} x2={360} y2={204} color={t.c} />
      <Chip x={366} y={146} label="stacking order" color={t.c} size={9} />
    </g>
  );
};

const scaleType: Render = (l, t) => {
  const [small = "", large = "", wrap = "", minH = ""] = l;
  return (
    <g>
      <Box
        x={28}
        y={34}
        w={204}
        h={202}
        fill={CARD}
        stroke={t.a + "88"}
        rx={14}
      />
      <Chip x={44} y={48} label={small} color={t.a} size={9} />
      <SvgText x={46} y={98} size={13} fill={INK}>
        Scale with the system
      </SvgText>
      <CodeBars x={46} y={112} widths={[150, 126]} color={t.a} gap={12} />
      <Chip x={44} y={142} label={large} color={t.c} size={12} />
      <SvgText x={46} y={192} size={16} fill={INK} weight={650}>
        Scale with the system
      </SvgText>
      <path
        d="M228 168 H252 M242 160 L252 168 L242 176"
        stroke={t.c}
        strokeWidth="2"
        fill="none"
      />
      <Box
        x={258}
        y={50}
        w={196}
        h={168}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={12}
      />
      <SvgText x={276} y={78} size={10} fill={t.b} mono>
        {wrap}
      </SvgText>
      <CodeBars x={276} y={92} widths={[150, 120, 160, 84]} color={t.b} />
      <Chip x={276} y={164} label={minH} color={t.c} size={9.5} />
      <SvgText x={276} y={202} size={9.5} fill={MUTED} mono>
        no fixed-height clipping
      </SvgText>
    </g>
  );
};

const themeSplit: Render = (l, t) => {
  const [dark = "", light = "", hook = ""] = l;
  return (
    <g>
      <path d="M28 44 H240 V228 H28 Z" fill="#131528" stroke="#6b5bd0" />
      <path d="M240 44 H452 V228 H240 Z" fill="#f2f3fb" stroke="#c9cbe0" />
      <circle
        cx={240}
        cy={136}
        r={22}
        fill={t.a}
        stroke={CARD}
        strokeWidth="3"
      />
      <path
        d="M240 124 A12 12 0 1 0 252 140 A10 10 0 0 1 240 124 Z"
        fill="#111326"
      />
      <SvgText x={50} y={76} size={10} fill={t.a} mono>
        {dark}
      </SvgText>
      <CodeBars x={50} y={94} widths={[140, 108, 124]} color={t.a} />
      <rect
        x={50}
        y={164}
        width={150}
        height={36}
        rx={9}
        fill={t.c}
        opacity=".85"
      />
      <SvgText x={262} y={76} size={10} fill="#4e3bb0" mono>
        {light}
      </SvgText>
      <CodeBars x={262} y={94} widths={[140, 108, 124]} color="#7c5cff" />
      <rect x={262} y={164} width={150} height={36} rx={9} fill="#6241c4" />
      <Chip x={240} y={214} label={hook} color={t.c} center size={9.5} />
    </g>
  );
};

const rtlFlow: Render = (l, t) => {
  const [ltr = "", rtl = "", start = "", end = ""] = l;
  return (
    <g>
      <Box
        x={28}
        y={46}
        w={424}
        h={76}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <Chip x={44} y={58} label={ltr} color={t.a} size={10} />
      <Box x={116} y={68} w={88} h={34} fill={t.soft} stroke={t.a} rx={8} />
      <SvgText x={160} y={90} anchor="middle" size={10} fill={INK} mono>
        {start}
      </SvgText>
      <Arrow x1={286} y1={85} x2={390} y2={85} color={t.c} />
      <SvgText x={338} y={74} anchor="middle" size={9} fill={MUTED} mono>
        inline axis
      </SvgText>
      <Box x={410} y={68} w={30} h={34} fill={t.c + "22"} stroke={t.c} rx={8} />
      <Box
        x={28}
        y={140}
        w={424}
        h={76}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={12}
      />
      <Chip x={386} y={152} label={rtl} color={t.c} size={10} />
      <Arrow x1={176} y1={179} x2={70} y2={179} color={t.a} />
      <Box
        x={284}
        y={162}
        w={30}
        h={34}
        fill={t.a + "22"}
        stroke={t.a}
        rx={8}
      />
      <Box
        x={190}
        y={162}
        w={78}
        h={34}
        fill={t.c + "22"}
        stroke={t.c}
        rx={8}
      />
      <SvgText x={229} y={184} anchor="middle" size={10} fill={INK} mono>
        {end}
      </SvgText>
      <SvgText x={50} y={180} size={10} fill={MUTED} mono>
        {start}
      </SvgText>
      <Arrow x1={360} y1={179} x2={334} y2={179} color={t.c} />
      <SvgText x={240} y={246} anchor="middle" size={9.5} fill={MUTED} mono>
        start / end · flexDirection follows direction
      </SvgText>
    </g>
  );
};

const touchTarget: Render = (l, t) => {
  const [target = "", contrast = "", hit = ""] = l;
  return (
    <g>
      <rect
        x={76}
        y={74}
        width={104}
        height={104}
        rx={16}
        fill="none"
        stroke={t.c}
        strokeDasharray="6 5"
      />
      <rect
        x={102}
        y={100}
        width={52}
        height={52}
        rx={12}
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2"
      />
      <circle cx={128} cy={126} r={10} fill={t.a} opacity=".65" />
      <circle cx={128} cy={126} r={22} fill="none" stroke={t.a} opacity=".35" />
      <circle cx={128} cy={126} r={34} fill="none" stroke={t.a} opacity=".18" />
      <SvgText x={128} y={54} anchor="middle" size={10} fill={t.c} mono>
        {target}
      </SvgText>
      <SvgText x={128} y={202} anchor="middle" size={9.5} fill={MUTED} mono>
        {hit}
      </SvgText>
      <Box
        x={238}
        y={64}
        w={216}
        h={136}
        fill={CARD}
        stroke={t.b + "88"}
        rx={13}
      />
      <SvgText x={256} y={92} size={10} fill={t.b} mono>
        {contrast}
      </SvgText>
      <rect x={256} y={106} width={180} height={38} rx={9} fill="#f3f3fa" />
      <SvgText x={270} y={131} size={14} fill="#16182c" weight={700}>
        Readable label
      </SvgText>
      <rect x={256} y={154} width={80} height={28} rx={8} fill={t.a} />
      <rect
        x={346}
        y={154}
        width={90}
        height={28}
        rx={8}
        fill={CARD2}
        stroke={t.a}
      />
      <CheckDot x={276} y={176} color={t.c} r={7} />
      <SvgText x={366} y={172} anchor="middle" size={9} fill={t.a} mono>
        AA
      </SvgText>
    </g>
  );
};

const responsiveFrames: Render = (l, t) => {
  const [portrait = "", landscape = "", hook = ""] = l;
  return (
    <g>
      <Box x={36} y={38} w={96} h={176} fill={CARD} stroke={t.a} rx={15} />
      <rect
        x={50}
        y={58}
        width={68}
        height={40}
        rx={7}
        fill={t.soft}
        stroke={t.a}
      />
      <CodeBars x={50} y={110} widths={[60, 44, 56]} color={t.a} />
      <SvgText x={84} y={204} anchor="middle" size={9} fill={MUTED} mono>
        {portrait}
      </SvgText>
      <path d="M148 128 H182" stroke={t.c} strokeWidth="2" />
      <path
        d="M172 120 L182 128 L172 136 M160 120 L150 128 L160 136"
        stroke={t.c}
        strokeWidth="1.8"
        fill="none"
      />
      <Box x={196} y={74} w={244} h={116} fill={CARD2} stroke={t.b} rx={15} />
      <rect
        x={214}
        y={88}
        width={98}
        height={38}
        rx={7}
        fill={t.soft}
        stroke={t.a}
      />
      <CodeBars x={214} y={140} widths={[170, 120, 148]} color={t.b} />
      <SvgText x={318} y={210} anchor="middle" size={9} fill={MUTED} mono>
        {landscape}
      </SvgText>
      <Chip x={318} y={24} label={hook} color={t.c} center size={9.5} />
      <path
        d="M252 44 C252 62 330 62 330 88"
        fill="none"
        stroke={t.c}
        strokeDasharray="4 4"
      />
      <path
        d="M180 164 C180 184 304 174 304 192"
        fill="none"
        stroke={t.c}
        strokeDasharray="4 4"
      />
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Navigation & state                                                */
/* ---------------------------------------------------------------- */
const fileRoutes: Render = (l, t) => {
  const [root = "", layout = "", index = "", settings = ""] = l;
  const files = [layout, index, settings];
  return (
    <g>
      <Box
        x={24}
        y={36}
        w={190}
        h={198}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <path d="M42 48 H76 L84 58 H42 Z" fill={t.a} opacity=".8" />
      <SvgText x={54} y={56} size={8.5} fill="#111326" mono weight={700}>
        {root.replace("/", "")}
      </SvgText>
      <path
        d="M52 78 V198 M52 98 H68 M52 132 H68 M52 166 H68"
        stroke={t.b}
        strokeWidth="1.5"
        fill="none"
      />
      {files.map((file, i) => (
        <g key={i}>
          <rect
            x={72}
            y={86 + i * 34}
            width={124}
            height={26}
            rx={6}
            fill={i === 1 ? t.soft : CARD2}
            stroke={i === 1 ? t.a : LINE}
          />
          <SvgText x={84} y={103 + i * 34} size={9.5} fill={INK} mono>
            {file}
          </SvgText>
        </g>
      ))}
      <Arrow x1={218} y1={134} x2={262} y2={134} color={t.c} />
      <SvgText x={240} y={124} anchor="middle" size={8.5} fill={t.c} mono>
        route
      </SvgText>
      {["/", "/settings", "/[id]"].map((route, i) => (
        <g key={route}>
          <Box
            x={266}
            y={68 + i * 56}
            w={188}
            h={42}
            fill={i === 1 ? t.soft : CARD2}
            stroke={i === 1 ? t.a : t.b + "88"}
            rx={9}
          />
          <circle
            cx={284}
            cy={89 + i * 56}
            r={7}
            fill={i === 1 ? t.a : "none"}
            stroke={t.a}
          />
          <SvgText x={300} y={93 + i * 56} size={11} fill={INK} mono>
            {route}
          </SvgText>
        </g>
      ))}
      <SvgText x={360} y={188} anchor="middle" size={9} fill={MUTED} mono>
        file → URL
      </SvgText>
    </g>
  );
};

const stackTabs: Render = (l, t) => {
  const [tabs = "", stack = "", push = "", pop = ""] = l;
  return (
    <g>
      <Phone x={40} y={30} w={126} h={204} color={t.a} />
      <g transform="translate(40 30)">
        <rect
          x={12}
          y={24}
          width={102}
          height={138}
          rx={8}
          fill={CARD}
          stroke={LINE}
        />
        <rect
          x={22}
          y={44}
          width={82}
          height={104}
          rx={8}
          fill={t.soft}
          stroke={t.a}
        />
        <SvgText x={63} y={98} anchor="middle" size={10} fill={t.a} mono>
          {tabs}
        </SvgText>
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={38 + i * 25}
            cy={176}
            r={i === 0 ? 5 : 3.5}
            fill={i === 0 ? t.a : MUTED}
          />
        ))}
      </g>
      <Arrow x1={178} y1={124} x2={228} y2={124} color={t.c} />
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box
              x={240 + (2 - i) * 18}
              y={58 + i * 18}
              w={188}
              h={108}
              fill={i === 2 ? CARD2 : CARD}
              stroke={i === 2 ? t.a : t.b + "77"}
              rx={12}
            />
            {i === 2 && (
              <>
                <SvgText
                  x={338}
                  y={102}
                  anchor="middle"
                  size={11}
                  fill={t.a}
                  mono
                >
                  {stack}
                </SvgText>
                <SvgText
                  x={338}
                  y={128}
                  anchor="middle"
                  size={10}
                  fill={MUTED}
                  mono
                >
                  screen C
                </SvgText>
              </>
            )}
          </g>
        ))}
      </g>
      <Arrow x1={352} y1={180} x2={446} y2={180} color={t.b} dashed />
      <SvgText x={398} y={197} anchor="middle" size={9} fill={t.b} mono>
        {push}
      </SvgText>
      <Curve
        d="M446 210 C458 230 302 236 292 170"
        color={t.c}
        dashed
        end={[292, 174]}
      />
      <Chip x={386} y={224} label={pop} color={t.c} size={9} />
    </g>
  );
};

const dynamicLink: Render = (l, t) => {
  const [url = "", route = "", params = ""] = l;
  return (
    <g>
      <Box x={66} y={34} w={348} h={42} fill={CARD} stroke={t.a} rx={21} />
      <circle cx={90} cy={55} r={6} fill={t.c} />
      <SvgText x={106} y={60} size={11} fill={INK} mono>
        {url}
      </SvgText>
      <path d="M240 76 V112" stroke={t.a} strokeDasharray="5 4" />
      <path d="M232 104 L240 112 L248 104" fill={t.a} />
      <Box
        x={54}
        y={116}
        w={172}
        h={116}
        fill={CARD2}
        stroke={t.a + "88"}
        rx={12}
      />
      <rect
        x={68}
        y={130}
        width={144}
        height={18}
        rx={9}
        fill={t.soft}
        stroke={t.a + "66"}
      />
      <SvgText x={78} y={143} size={9} fill={t.a} mono>
        {route}
      </SvgText>
      <CodeBars x={72} y={164} widths={[112, 86, 100]} color={t.a} gap={12} />
      <Arrow x1={234} y1={170} x2={290} y2={170} color={t.c} />
      <Box
        x={296}
        y={116}
        w={130}
        h={116}
        fill={CARD}
        stroke={t.c + "88"}
        rx={12}
      />
      <Chip x={312} y={130} label={params} color={t.c} size={9.5} />
      <CodeBars x={312} y={166} widths={[86, 64, 96]} color={t.c} gap={12} />
      <SvgText x={240} y={252} anchor="middle" size={9.5} fill={MUTED} mono>
        URL → route → params → screen
      </SvgText>
    </g>
  );
};

const routeGuard: Render = (l, t) => {
  const [session = "", redirect = "", priv = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={84}
        w={120}
        h={102}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <SvgText x={84} y={112} anchor="middle" size={10} fill={INK} mono>
        {priv}
      </SvgText>
      <CodeBars x={42} y={128} widths={[72, 54, 66]} color={t.a} gap={12} />
      <path
        d="M196 86 H258 C270 86 276 96 276 108 V154 C276 166 270 176 258 176 H196 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2"
      />
      <rect x={210} y={118} width={34} height={30} rx={7} fill={t.a} />
      <path
        d="M218 118 V108 C218 94 236 94 236 108 V118"
        fill="none"
        stroke={t.a}
        strokeWidth="3"
      />
      <circle cx={227} cy={132} r={4} fill="#111326" />
      <Chip x={236} y={34} label={session} color={t.c} size={10} />
      <Arrow x1={148} y1={134} x2={190} y2={134} color={t.c} dashed />
      <Arrow x1={276} y1={104} x2={336} y2={70} color={t.a} />
      <Box x={340} y={46} w={114} h={56} fill={CARD2} stroke={t.a} rx={10} />
      <SvgText x={397} y={79} anchor="middle" size={9.5} fill={INK} mono>
        {redirect}
      </SvgText>
      <Curve
        d="M280 160 C310 210 372 196 374 172"
        color={t.c}
        dashed
        end={[374, 170]}
      />
      <CheckDot x={397} y={150} color={t.c} r={10} />
      <SvgText x={240} y={240} anchor="middle" size={9.5} fill={MUTED} mono>
        guard before the private screen renders
      </SvgText>
    </g>
  );
};

const storeBox: Render = (l, t) => {
  const [create = "", store = "", selector = "", subscribe = ""] = l;
  return (
    <g>
      <Chip x={26} y={50} label={create} color={t.b} size={10} />
      <Arrow x1={92} y1={76} x2={170} y2={112} color={t.b} />
      <Box x={176} y={76} w={128} h={118} fill={CARD2} stroke={t.a} rx={14} />
      <path
        d="M204 108 H276 L292 128 V166 H204 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="1.6"
      />
      <path d="M276 108 V128 H292" fill="none" stroke={t.a} strokeWidth="1.6" />
      <SvgText
        x={240}
        y={146}
        anchor="middle"
        size={11}
        fill={t.a}
        mono
        weight={700}
      >
        {store}
      </SvgText>
      <CodeBars x={214} y={164} widths={[46, 34]} color={t.a} gap={0} />
      <Arrow x1={306} y1={114} x2={350} y2={94} color={t.c} />
      <Box
        x={354}
        y={62}
        w={102}
        h={64}
        fill={CARD}
        stroke={t.c + "88"}
        rx={10}
      />
      <CheckDot x={374} y={84} color={t.c} r={7} />
      <SvgText x={388} y={88} size={10} fill={INK} mono>
        view
      </SvgText>
      <SvgText x={370} y={112} size={9.5} fill={t.c} mono>
        {selector}
      </SvgText>
      <Curve
        d="M354 160 C300 214 220 210 210 166"
        color={t.a}
        dashed
        end={[212, 164]}
      />
      <Chip x={288} y={196} label={subscribe} color={t.a} center size={9.5} />
      <Arrow x1={308} y1={132} x2={350} y2={132} color={t.a} head={false} />
      <SvgText x={240} y={234} anchor="middle" size={9.5} fill={MUTED} mono>
        external store · subscribe · select slice
      </SvgText>
    </g>
  );
};

const selectorFunnel: Render = (l, t) => {
  const [state = "", select = "", render = "", same = ""] = l;
  return (
    <g>
      <SvgText x={42} y={40} size={10} fill={MUTED} mono>
        {state}
      </SvgText>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={30 + (i % 2) * 78}
            y={54 + Math.floor(i / 2) * 72}
            width={64}
            height={54}
            rx={9}
            fill={i === 1 ? t.soft : CARD}
            stroke={i === 1 ? t.a : LINE}
          />
          <SvgText
            x={62 + (i % 2) * 78}
            y={86 + Math.floor(i / 2) * 72}
            anchor="middle"
            size={9}
            fill={i === 1 ? t.a : MUTED}
            mono
          >
            slice {i + 1}
          </SvgText>
        </g>
      ))}
      <path
        d="M202 44 L288 94 V176 L202 226 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="1.8"
      />
      <SvgText x={232} y={138} anchor="middle" size={10} fill={t.a} mono>
        {select}
      </SvgText>
      <Arrow x1={160} y1={126} x2={198} y2={130} color={t.a} />
      <Arrow x1={290} y1={134} x2={334} y2={134} color={t.c} />
      <Box
        x={338}
        y={98}
        w={116}
        h={74}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <CheckDot x={358} y={120} color={t.c} r={7} />
      <SvgText x={372} y={124} size={10} fill={INK} mono>
        {render}
      </SvgText>
      <CodeBars x={354} y={140} widths={[72, 48]} color={t.c} gap={9} />
      <Chip x={338} y={194} label={same} color={t.c} size={9} />
      <Curve
        d="M396 194 C396 208 396 210 396 214"
        color={t.c}
        dashed
        end={[396, 216]}
      />
      <SvgText x={240} y={252} anchor="middle" size={9.5} fill={MUTED} mono>
        selector output · re-render only on change
      </SvgText>
    </g>
  );
};

const nestedRoutes: Render = (l, t) => {
  const [tabs = "", auth = "", modal = "", stack = ""] = l;
  const child = (
    x: number,
    y: number,
    w: number,
    h: number,
    labelText: string,
    color: string,
    fill: string,
  ) => (
    <g>
      <Box x={x} y={y} w={w} h={h} fill={fill} stroke={color} rx={11} />
      <SvgText
        x={x + w / 2}
        y={y + 26}
        anchor="middle"
        size={10}
        fill={color}
        mono
        weight={700}
      >
        {labelText}
      </SvgText>
    </g>
  );
  return (
    <g>
      <Box
        x={26}
        y={26}
        w={428}
        h={218}
        fill={CARD}
        stroke={t.a + "88"}
        rx={15}
      />
      <SvgText x={44} y={50} size={10} fill={MUTED} mono>
        {stack}
      </SvgText>
      {child(50, 68, 166, 148, tabs, t.a, t.soft)}
      {child(232, 68, 95, 70, "(home)", t.b, CARD2)}
      {child(338, 68, 94, 70, "(profile)", t.b, CARD2)}
      {child(232, 152, 200, 64, modal, t.c, CARD2)}
      <path
        d="M136 156 H200 M300 140 V150"
        stroke={t.b}
        strokeDasharray="4 4"
        fill="none"
      />
      <Chip x={54} y={92} label={auth} color={t.a} size={9} />
      <CodeBars x={62} y={128} widths={[124, 92, 112]} color={t.a} gap={13} />
      <SvgText x={240} y={232} anchor="middle" size={9} fill={MUTED} mono>
        shared layout wraps every child route
      </SvgText>
    </g>
  );
};

const lifecycleLinks: Render = (l, t) => {
  const [focus = "", blur = "", linking = "", notFound = ""] = l;
  return (
    <g>
      <line x1={44} y1={136} x2={436} y2={136} stroke={LINE} strokeWidth="2" />
      {[focus, blur, linking, notFound].map((item, i) => (
        <g key={i}>
          <circle
            cx={72 + i * 112}
            cy={136}
            r={i === 0 ? 10 : 8}
            fill={i === 0 ? t.a : i === 2 ? t.c : CARD}
            stroke={i === 0 ? t.a : i === 2 ? t.c : t.b}
            strokeWidth="2"
          />
          {i === 0 && (
            <circle
              cx={72}
              cy={136}
              r={17}
              fill="none"
              stroke={t.a}
              opacity=".4"
            />
          )}
          <Box
            x={34 + i * 112}
            y={i % 2 === 0 ? 56 : 166}
            w={80}
            h={42}
            fill={CARD2}
            stroke={i === 2 ? t.c : t.b + "88"}
            rx={9}
          />
          <SvgText
            x={74 + i * 112}
            y={i % 2 === 0 ? 82 : 192}
            anchor="middle"
            size={9}
            fill={INK}
            mono
          >
            {item}
          </SvgText>
          <line
            x1={72 + i * 112}
            y1={i % 2 === 0 ? 98 : 136}
            x2={72 + i * 112}
            y2={i % 2 === 0 ? 128 : 166}
            stroke={t.b}
            strokeDasharray="3 3"
          />
        </g>
      ))}
      <Chip
        x={240}
        y={24}
        label="navigation lifecycle"
        color={t.a}
        center
        size={9.5}
      />
      <Arrow x1={414} y1={112} x2={446} y2={112} color={t.c} dashed />
    </g>
  );
};

const route404: Render = (l, t) => {
  const [file = "", invalid = "", redirect = ""] = l;
  return (
    <g>
      <Window x={26} y={34} w={284} h={198} title={file} color={t.a}>
        <SvgText
          x={142}
          y={112}
          anchor="middle"
          size={54}
          fill={t.a}
          weight={750}
        >
          404
        </SvgText>
        <rect
          x={58}
          y={132}
          width={168}
          height={26}
          rx={13}
          fill={t.soft}
          stroke={t.a + "88"}
        />
        <SvgText x={142} y={149} anchor="middle" size={9.5} fill={INK} mono>
          {invalid}
        </SvgText>
        <CodeBars x={70} y={174} widths={[128, 90]} color={t.b} gap={12} />
      </Window>
      <Arrow x1={316} y1={134} x2={354} y2={134} color={t.c} />
      <Box
        x={358}
        y={92}
        w={98}
        h={86}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <path
        d="M384 138 H428 M414 124 L428 138 L414 152"
        fill="none"
        stroke={t.c}
        strokeWidth="2"
      />
      <SvgText x={407} y={164} anchor="middle" size={9.5} fill={INK} mono>
        {redirect}
      </SvgText>
      <SvgText x={407} y={62} anchor="middle" size={9} fill={MUTED} mono>
        fallback route
      </SvgText>
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Networking, auth and caching                                      */
/* ---------------------------------------------------------------- */
const httpContract: Render = (l, t, spec) => {
  const [req = "", status = "", schema = "", headers = ""] = l;
  const mock = spec.variant === 1;
  return (
    <g>
      <Box
        x={24}
        y={96}
        w={98}
        h={72}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <SvgText x={73} y={126} anchor="middle" size={10} fill={INK} mono>
        client
      </SvgText>
      <CodeBars x={42} y={138} widths={[58, 42]} color={t.a} gap={10} />
      <Box
        x={358}
        y={96}
        w={98}
        h={72}
        fill={mock ? t.soft : CARD2}
        stroke={mock ? t.a : t.b + "88"}
        rx={11}
      />
      <SvgText x={407} y={126} anchor="middle" size={10} fill={INK} mono>
        {mock ? "mock API" : "server"}
      </SvgText>
      <CheckDot x={392} y={144} color={t.c} r={7} />
      <Arrow x1={128} y1={112} x2={350} y2={112} color={t.c} />
      <Chip x={240} y={92} label={req} color={t.c} center size={9.5} />
      <Arrow x1={358} y1={150} x2={128} y2={150} color={t.a} dashed />
      <Chip x={240} y={142} label={status} color={t.a} center size={9.5} />
      <Box
        x={112}
        y={184}
        w={256}
        h={52}
        fill={CARD}
        stroke={t.b + "88"}
        rx={10}
      />
      <SvgText x={128} y={206} size={9.5} fill={t.b} mono>
        {headers}
      </SvgText>
      <SvgText x={128} y={222} size={9.5} fill={INK} mono>
        {schema}
      </SvgText>
      <Chip x={258} y={194} label="one contract" color={t.c} size={8.5} />
    </g>
  );
};

const envVars: Render = (l, t) => {
  const [key = "", file = "", when = ""] = l;
  return (
    <g>
      <Window x={24} y={42} w={188} h={176} title={file} color={t.a}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <SvgText x={18} y={58 + i * 34} size={9} fill={MUTED} mono>
              {String(i + 1).padStart(2, "0")}
            </SvgText>
            <rect
              x={38}
              y={44 + i * 34}
              width={132}
              height={24}
              rx={6}
              fill={i === 0 ? t.soft : CARD}
              stroke={i === 0 ? t.a : LINE}
            />
            <SvgText
              x={48}
              y={60 + i * 34}
              size={9}
              fill={i === 0 ? t.a : INK}
              mono
            >
              {i === 0 ? key : i === 1 ? "API_URL=..." : "DEBUG=false"}
            </SvgText>
          </g>
        ))}
      </Window>
      <Arrow x1={218} y1={130} x2={258} y2={130} color={t.b} />
      <Box x={262} y={90} w={92} h={82} fill={t.soft} stroke={t.a} rx={12} />
      <path
        d="M286 112 H330 M286 128 H320 M286 144 H330"
        stroke={t.a}
        strokeWidth="2"
      />
      <SvgText x={308} y={164} anchor="middle" size={9.5} fill={INK} mono>
        {when}
      </SvgText>
      <Arrow x1={358} y1={130} x2={392} y2={130} color={t.c} />
      <Phone x={392} y={52} w={62} h={132} color={t.c} />
      <g transform="translate(392 52)">
        <rect x={9} y={20} width={44} height={12} rx={3} fill={t.c + "55"} />
        <CodeBars x={10} y={42} widths={[36, 28, 32]} color={t.c} gap={11} />
      </g>
      <SvgText x={240} y={240} anchor="middle" size={9.5} fill={MUTED} mono>
        public config only · secrets stay on the server
      </SvgText>
    </g>
  );
};

const httpMethods: Render = (l, t) => {
  const methods =
    l.length >= 4 ? l.slice(0, 4) : ["POST", "PUT", "PATCH", "DELETE"];
  const colors = [t.c, t.a, "#ffd166", "#ff8fa3"];
  return (
    <g>
      {methods.map((m, i) => (
        <g key={m + i}>
          <Box
            x={20 + i * 112}
            y={62}
            w={98}
            h={146}
            fill={CARD}
            stroke={colors[i] + "88"}
            rx={12}
          />
          <Chip
            x={69 + i * 112}
            y={78}
            label={m}
            color={colors[i]}
            center
            filled
            size={10}
          />
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <rect
                x={38 + i * 112}
                y={126 + row * 20}
                width={62}
                height={7}
                rx={3.5}
                fill={row === 0 ? colors[i] : MUTED}
                opacity={row === 0 ? 0.85 : 0.42}
              />
            </g>
          ))}
          <SvgText
            x={69 + i * 112}
            y={190}
            anchor="middle"
            size={8.5}
            fill={MUTED}
            mono
          >
            {["create", "replace", "modify", "remove"][i]}
          </SvgText>
        </g>
      ))}
      <SvgText x={240} y={36} anchor="middle" size={10} fill={INK} mono>
        one resource · four verbs
      </SvgText>
      <path d="M36 228 H444" stroke={LINE} strokeDasharray="4 5" />
    </g>
  );
};

const authFlow: Render = (l, t, spec) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["request", "verify", "token", "session"];
  const fill = [t.soft, CARD, CARD2, t.soft];
  return (
    <g>
      {labels.map((item, i) => (
        <g key={i}>
          <Box
            x={18 + i * 115}
            y={98}
            w={100}
            h={70}
            fill={fill[i]}
            stroke={i === 1 ? t.a : t.b + "88"}
            rx={12}
          />
          <circle
            cx={68 + i * 115}
            cy={120}
            r={10}
            fill={t.a + "22"}
            stroke={t.a}
          />
          <SvgText
            x={68 + i * 115}
            y={124}
            anchor="middle"
            size={8.5}
            fill={t.a}
            mono
          >
            {i + 1}
          </SvgText>
          <SvgText
            x={68 + i * 115}
            y={150}
            anchor="middle"
            size={9}
            fill={INK}
            mono
          >
            {item}
          </SvgText>
          {i < 3 && (
            <Arrow
              x1={120 + i * 115}
              y1={133}
              x2={131 + i * 115}
              y2={133}
              color={t.c}
            />
          )}
        </g>
      ))}
      {(spec.variant ?? 0) >= 1 && (
        <>
          <Curve
            d="M408 168 C420 218 66 218 68 170"
            color="#ffd166"
            dashed
            end={[68, 172]}
          />
          <Chip
            x={198}
            y={196}
            label="expired? refresh"
            color="#ffd166"
            size={9}
          />
        </>
      )}
      <path
        d="M214 60 H266 V84 C266 98 254 106 240 112 C226 106 214 98 214 84 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="1.6"
      />
      <rect x={233} y={78} width={14} height={12} rx={3} fill={t.a} />
      <path
        d="M236 78 V73 C236 66 244 66 244 73 V78"
        fill="none"
        stroke={t.a}
        strokeWidth="2"
      />
      <SvgText x={240} y={44} anchor="middle" size={9.5} fill={MUTED} mono>
        {spec.variant === 3
          ? "OAuth 2.0 + PKCE"
          : spec.variant === 1
            ? "token lifecycle"
            : spec.variant === 2
              ? "refresh once"
              : "auth flow"}
      </SvgText>
    </g>
  );
};

const queryCache: Render = (l, t, spec) => {
  const [key = "", cache = "", stale = "", refetch = ""] = l;
  const mutation = spec.variant === 1;
  return (
    <g>
      <Box
        x={24}
        y={84}
        w={96}
        h={86}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <SvgText x={72} y={118} anchor="middle" size={10} fill={INK} mono>
        {mutation ? "mutation" : "query"}
      </SvgText>
      <Chip x={72} y={132} label={key} color={t.a} center size={8} />
      <Arrow x1={126} y1={112} x2={172} y2={112} color={t.c} />
      <Arrow x1={172} y1={144} x2={126} y2={144} color={t.a} dashed />
      <ellipse cx={220} cy={78} rx={48} ry={13} fill={t.soft} stroke={t.a} />
      <path
        d="M172 78 V162 C172 172 268 172 268 162 V78"
        fill={CARD}
        stroke={t.a + "99"}
      />
      <ellipse
        cx={220}
        cy={120}
        rx={48}
        ry={13}
        fill="none"
        stroke={t.a + "66"}
      />
      <SvgText x={220} y={114} anchor="middle" size={10} fill={INK} mono>
        {cache}
      </SvgText>
      <Chip x={178} y={138} label={stale} color="#ffd166" size={8} />
      <Arrow x1={288} y1={110} x2={336} y2={94} color={t.c} />
      <Box
        x={340}
        y={64}
        w={114}
        h={62}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={10}
      />
      <SvgText x={397} y={90} anchor="middle" size={10} fill={t.b} mono>
        server
      </SvgText>
      <CheckDot x={382} y={106} color={t.c} r={7} />
      <SvgText x={396} y={110} size={9} fill={INK} mono>
        fresh
      </SvgText>
      <Curve
        d="M340 160 C300 206 176 206 150 168"
        color={t.c}
        dashed
        end={[152, 168]}
      />
      <Chip x={230} y={196} label={refetch} color={t.c} center size={9} />
      {mutation && (
        <Chip
          x={340}
          y={140}
          label="invalidate / rollback"
          color="#ffd166"
          size={8}
        />
      )}
      <SvgText x={72} y={200} anchor="middle" size={9} fill={MUTED} mono>
        server state
      </SvgText>
    </g>
  );
};

const formSchema: Render = (l, t) => {
  const [form = "", schema = "", valid = "", submit = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={52}
        w={170}
        h={164}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <SvgText x={42} y={78} size={10} fill={t.a} mono>
        {form}
      </SvgText>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={40}
            y={92 + i * 34}
            width={136}
            height={24}
            rx={6}
            fill={TERM}
            stroke={i === 2 ? "#ff8fa3" : t.a + "77"}
          />
          <SvgText
            x={50}
            y={108 + i * 34}
            size={8.5}
            fill={i === 2 ? "#ff8fa3" : INK}
            mono
          >
            {i === 0 ? "email" : i === 1 ? "password" : "invalid field"}
          </SvgText>
        </g>
      ))}
      <Arrow x1={200} y1={132} x2={240} y2={132} color={t.b} />
      <path
        d="M240 86 H304 V130 C304 164 284 184 272 192 C260 184 240 164 240 130 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="1.8"
      />
      <SvgText x={272} y={132} anchor="middle" size={10} fill={t.a} mono>
        {schema}
      </SvgText>
      <Arrow x1={308} y1={132} x2={340} y2={132} color={t.c} />
      <Box
        x={344}
        y={90}
        w={110}
        h={84}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <CheckDot x={368} y={116} color={t.c} r={8} />
      <SvgText x={382} y={120} size={9.5} fill={INK} mono>
        {valid}
      </SvgText>
      <rect x={360} y={136} width={78} height={24} rx={7} fill={t.c} />
      <SvgText
        x={399}
        y={152}
        anchor="middle"
        size={9}
        fill="#10121f"
        mono
        weight={700}
      >
        {submit}
      </SvgText>
    </g>
  );
};

const cancelTimeout: Render = (l, t) => {
  const [controller = "", timeout = "", abort = "", ignored = ""] = l;
  return (
    <g>
      <Chip x={24} y={42} label={controller} color={t.a} size={10} />
      <Box
        x={24}
        y={92}
        w={118}
        h={74}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <CodeBars x={40} y={108} widths={[74, 58, 82]} color={t.a} gap={12} />
      <SvgText x={83} y={184} anchor="middle" size={9} fill={MUTED} mono>
        request #1
      </SvgText>
      <Arrow x1={148} y1={128} x2={196} y2={128} color={t.b} />
      <circle
        cx={230}
        cy={90}
        r={26}
        fill={CARD2}
        stroke={t.b}
        strokeWidth="2"
      />
      <path
        d="M230 74 V90 L242 98"
        fill="none"
        stroke={t.b}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <SvgText x={230} y={140} anchor="middle" size={9.5} fill={t.b} mono>
        {timeout}
      </SvgText>
      <Arrow x1={262} y1={116} x2={304} y2={96} color="#ff8fa3" />
      <Chip x={306} y={78} label={abort} color="#ff8fa3" size={9.5} />
      <Box
        x={306}
        y={132}
        w={148}
        h={62}
        fill={CARD}
        stroke={LINE}
        rx={11}
        dash="5 4"
      />
      <SvgText x={322} y={158} size={10} fill={MUTED} mono>
        {ignored}
      </SvgText>
      <CodeBars x={322} y={168} widths={[74, 46]} color={MUTED} gap={10} />
      <Chip x={230} y={168} label="AbortError" color={t.c} size={8.5} />
      <SvgText x={230} y={222} anchor="middle" size={9.5} fill={MUTED} mono>
        signal aborts · stale result ignored
      </SvgText>
    </g>
  );
};

const wsStream: Render = (l, t) => {
  const [connect = "", heartbeat = "", message = "", reconnect = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={78}
        w={96}
        h={78}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <SvgText x={72} y={112} anchor="middle" size={10} fill={INK} mono>
        client
      </SvgText>
      <Chip x={72} y={126} label={connect} color={t.a} center size={8.5} />
      <Box
        x={360}
        y={78}
        w={96}
        h={78}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={11}
      />
      <SvgText x={408} y={112} anchor="middle" size={10} fill={INK} mono>
        server
      </SvgText>
      <CheckDot x={392} y={132} color={t.c} r={7} />
      <path
        d="M124 118 C162 78 188 158 224 118 C260 78 286 158 322 118 C342 98 350 110 358 118"
        fill="none"
        stroke={t.a}
        strokeWidth="2.2"
      />
      {[160, 240, 318].map((x, i) => (
        <rect
          key={x}
          x={x - 10}
          y={i === 1 ? 96 : 122}
          width={20}
          height={9}
          rx={4}
          fill={i === 1 ? t.c : t.b}
        />
      ))}
      <Chip x={222} y={38} label={heartbeat} color={t.c} center size={9.5} />
      <Chip x={222} y={168} label={message} color={t.a} center size={9.5} />
      <Curve
        d="M360 178 C372 224 108 228 94 162"
        color="#ffd166"
        dashed
        end={[96, 164]}
      />
      <Chip x={222} y={204} label={reconnect} color="#ffd166" center size={9} />
    </g>
  );
};

const uploadProgress: Render = (l, t) => {
  const [multipart = "", progress = "", cancel = "", meta = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={64}
        w={98}
        h={112}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <path
        d="M48 84 H90 L100 94 V146 H48 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="1.6"
      />
      <path d="M90 84 V94 H100" fill="none" stroke={t.a} strokeWidth="1.6" />
      <SvgText x={73} y={124} anchor="middle" size={10} fill={t.a} mono>
        {multipart}
      </SvgText>
      <Arrow x1={128} y1={118} x2={170} y2={118} color={t.b} />
      <Box
        x={174}
        y={76}
        w={172}
        h={86}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={11}
      />
      <SvgText x={190} y={102} size={10} fill={MUTED} mono>
        upload
      </SvgText>
      <SvgText
        x={330}
        y={106}
        anchor="end"
        size={16}
        fill={t.c}
        mono
        weight={700}
      >
        {progress}
      </SvgText>
      <rect
        x={190}
        y={118}
        width={140}
        height={10}
        rx={5}
        fill={TERM}
        stroke={LINE}
      />
      <rect x={190} y={118} width={69} height={10} rx={5} fill={t.c} />
      <rect
        x={190}
        y={138}
        width={62}
        height={14}
        rx={7}
        fill="#ff8fa322"
        stroke="#ff8fa3"
      />
      <SvgText x={221} y={149} anchor="middle" size={8} fill="#ff8fa3" mono>
        {cancel}
      </SvgText>
      <Box
        x={362}
        y={82}
        w={94}
        h={74}
        fill={CARD}
        stroke={t.c + "88"}
        rx={11}
      />
      <path
        d="M384 132 H434 A8 8 0 0 0 446 124 A14 14 0 0 0 420 112 A20 20 0 0 0 384 120 Z"
        fill={t.soft}
        stroke={t.c}
        strokeWidth="1.6"
      />
      <Arrow x1={338} y1={156} x2={404} y2={168} color={t.c} dashed />
      <Chip x={190} y={190} label={meta} color={t.a} size={9} />
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Storage, SQLite and offline sync                                  */
/* ---------------------------------------------------------------- */
const storagePicker: Render = (l, t) => {
  const options =
    l.length >= 4
      ? l.slice(0, 4)
      : ["AsyncStorage", "SQLite", "SecureStore", "files"];
  const colors = [t.a, t.b, t.c, "#ffd166"];
  return (
    <g>
      {options.map((item, i) => {
        const x = 24 + (i % 2) * 224;
        const y = 38 + Math.floor(i / 2) * 110;
        return (
          <g key={item}>
            <Box
              x={x}
              y={y}
              w={208}
              h={92}
              fill={i === 1 ? t.soft : CARD}
              stroke={colors[i] + "88"}
              rx={12}
            />
            <circle
              cx={x + 34}
              cy={y + 34}
              r={15}
              fill={colors[i] + "22"}
              stroke={colors[i]}
            />
            {i === 0 && (
              <rect
                x={x + 26}
                y={y + 28}
                width={16}
                height={12}
                rx={3}
                fill="none"
                stroke={colors[i]}
                strokeWidth="1.6"
              />
            )}
            {i === 1 && (
              <>
                <ellipse
                  cx={x + 34}
                  cy={y + 28}
                  rx={9}
                  ry={4}
                  fill="none"
                  stroke={colors[i]}
                  strokeWidth="1.6"
                />
                <path
                  d={`M${x + 25} ${y + 28} V${y + 42} C${x + 25} ${y + 47} ${x + 43} ${y + 47} ${x + 43} ${y + 42} V${y + 28}`}
                  fill="none"
                  stroke={colors[i]}
                  strokeWidth="1.6"
                />
              </>
            )}
            {i === 2 && (
              <>
                <rect
                  x={x + 27}
                  y={y + 32}
                  width={14}
                  height={10}
                  rx={2}
                  fill={colors[i]}
                />
                <path
                  d={`M${x + 30} ${y + 32} V${y + 28} C${x + 30} ${y + 21} ${x + 38} ${y + 21} ${x + 38} ${y + 28} V${y + 32}`}
                  fill="none"
                  stroke={colors[i]}
                  strokeWidth="1.8"
                />
              </>
            )}
            {i === 3 && (
              <path
                d={`M${x + 24} ${y + 31} H${x + 34} L${x + 38} ${y + 35} H${x + 46} V${y + 42} H${x + 24} Z`}
                fill="none"
                stroke={colors[i]}
                strokeWidth="1.6"
              />
            )}
            <SvgText x={x + 60} y={y + 39} size={11} fill={INK} mono>
              {item}
            </SvgText>
            <CodeBars
              x={x + 22}
              y={y + 62}
              widths={[122, 86]}
              color={colors[i]}
              gap={11}
            />
          </g>
        );
      })}
      <Chip
        x={240}
        y={242}
        label="pick by size and query needs"
        color={t.c}
        center
        size={8.5}
      />
    </g>
  );
};

const secureVault: Render = (l, t) => {
  const [store = "", enc = "", chain = "", token = ""] = l;
  return (
    <g>
      <rect
        x={148}
        y={52}
        width={184}
        height={166}
        rx={20}
        fill={CARD}
        stroke={t.a}
        strokeWidth="2.4"
      />
      <rect
        x={168}
        y={72}
        width={144}
        height={126}
        rx={14}
        fill={t.soft}
        stroke={t.a + "88"}
      />
      <circle
        cx={240}
        cy={128}
        r={32}
        fill={t.a + "26"}
        stroke={t.a}
        strokeWidth="2"
      />
      <circle cx={240} cy={128} r={10} fill={t.a} />
      <path
        d="M240 138 V160 M222 112 H258 M226 160 H254"
        stroke={t.a}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Chip
        x={240}
        y={24}
        label={store}
        color={t.c}
        center
        filled
        size={10.5}
      />
      <Chip x={24} y={76} label={enc} color={t.a} size={9.5} />
      <Chip x={24} y={132} label={chain} color={t.b} size={9.5} />
      <Chip x={24} y={188} label={token} color={t.c} size={9.5} />
      <Arrow x1={116} y1={88} x2={146} y2={100} color={t.a} dashed />
      <Arrow x1={124} y1={144} x2={146} y2={136} color={t.b} dashed />
      <Arrow x1={106} y1={198} x2={166} y2={182} color={t.c} dashed />
      <SvgText x={408} y={106} size={9.5} fill={MUTED} mono>
        no plain
      </SvgText>
      <SvgText x={408} y={122} size={9.5} fill={MUTED} mono>
        secrets
      </SvgText>
      <SvgText x={408} y={158} size={9.5} fill={MUTED} mono>
        in logs
      </SvgText>
      <CheckDot x={420} y={190} color={t.c} r={11} />
    </g>
  );
};

const dbSchema: Render = (l, t) => {
  const [v1 = "", migrate = "", sql = "", cols = ""] = l;
  const table = (x: number, title: string, rows: string[], color: string) => (
    <g>
      <Box
        x={x}
        y={62}
        w={156}
        h={148}
        fill={CARD}
        stroke={color + "99"}
        rx={11}
      />
      <rect x={x} y={62} width={156} height={32} rx={11} fill={color + "26"} />
      <SvgText x={x + 16} y={83} size={10} fill={color} mono weight={700}>
        {title}
      </SvgText>
      {rows.map((row, i) => (
        <g key={row}>
          <SvgText x={x + 16} y={116 + i * 24} size={9.5} fill={INK} mono>
            {row}
          </SvgText>
          <line
            x1={x + 12}
            y1={124 + i * 24}
            x2={x + 144}
            y2={124 + i * 24}
            stroke={LINE}
          />
        </g>
      ))}
    </g>
  );
  return (
    <g>
      {table(22, v1, ["id  INTEGER", "title TEXT", "done INTEGER"], t.b)}
      <Arrow x1={184} y1={132} x2={240} y2={132} color={t.a} />
      <Chip x={212} y={90} label={migrate} color={t.a} center size={8.5} />
      <Chip x={176} y={144} label={sql} color={t.c} center size={7.5} />
      {table(
        250,
        "v2",
        ["id  INTEGER", "title TEXT", "due_at TEXT", "+ index"],
        t.a,
      )}
      <path
        d="M300 210 V232 M348 210 V232"
        stroke={t.c}
        strokeDasharray="4 4"
      />
      <Chip x={324} y={228} label={cols} color={t.c} center size={8.5} />
    </g>
  );
};

const dbQuery: Render = (l, t) => {
  const [select = "", params = "", rows = "", commit = ""] = l;
  return (
    <g>
      <Window x={24} y={34} w={174} h={112} title="sql" color={t.a}>
        <SvgText x={18} y={54} size={11} fill={t.c} mono weight={700}>
          {select}
        </SvgText>
        <SvgText x={18} y={76} size={9.5} fill={MUTED} mono>
          FROM tasks
        </SvgText>
        <Chip x={18} y={86} label={params} color="#ffd166" size={9} />
      </Window>
      <Arrow x1={202} y1={92} x2={236} y2={92} color={t.b} />
      <Box
        x={240}
        y={34}
        w={216}
        h={146}
        fill={CARD}
        stroke={t.b + "88"}
        rx={11}
      />
      <SvgText x={256} y={58} size={9.5} fill={t.b} mono>
        {rows}
      </SvgText>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={254}
            y={68 + i * 24}
            width={188}
            height={18}
            rx={5}
            fill={i === 1 ? t.soft : CARD2}
            stroke={i === 1 ? t.a : "none"}
          />
          <SvgText
            x={264}
            y={81 + i * 24}
            size={8.5}
            fill={i === 1 ? t.a : MUTED}
            mono
          >
            {i === 0
              ? "id   title        done"
              : `0${i}   task ${i}       ${i % 2 === 0 ? "0" : "1"}`}
          </SvgText>
        </g>
      ))}
      <Arrow x1={346} y1={184} x2={346} y2={210} color={t.c} />
      <Chip x={346} y={210} label={commit} color={t.c} center size={9.5} />
      <Chip
        x={28}
        y={186}
        label="bind params · no string concat"
        color={t.c}
        size={8.5}
      />
    </g>
  );
};

const dbIndex: Render = (l, t) => {
  const [join = "", group = "", index = "", explain = ""] = l;
  return (
    <g>
      <Box
        x={22}
        y={42}
        w={88}
        h={68}
        fill={CARD}
        stroke={t.a + "88"}
        rx={10}
      />
      <SvgText x={66} y={68} anchor="middle" size={10} fill={t.a} mono>
        tasks
      </SvgText>
      <CodeBars x={38} y={80} widths={[52, 38]} color={t.a} gap={10} />
      <Box
        x={22}
        y={142}
        w={88}
        h={68}
        fill={CARD}
        stroke={t.b + "88"}
        rx={10}
      />
      <SvgText x={66} y={168} anchor="middle" size={10} fill={t.b} mono>
        projects
      </SvgText>
      <CodeBars x={38} y={180} widths={[52, 38]} color={t.b} gap={10} />
      <Arrow x1={114} y1={76} x2={150} y2={108} color={t.c} />
      <Arrow x1={114} y1={176} x2={150} y2={144} color={t.c} />
      <Chip x={122} y={26} label={join} color={t.c} center size={9.5} />
      <Box x={154} y={88} w={112} h={74} fill={t.soft} stroke={t.a} rx={11} />
      <SvgText x={210} y={114} anchor="middle" size={10} fill={INK} mono>
        {group}
      </SvgText>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={170 + i * 22}
          y={146 - (i + 1) * 6}
          width={12}
          height={(i + 1) * 6 + 8}
          rx={3}
          fill={i === 2 ? t.c : t.a}
          opacity={0.55 + i * 0.1}
        />
      ))}
      <Arrow x1={270} y1={124} x2={300} y2={124} color={t.b} />
      <Box
        x={304}
        y={82}
        w={150}
        h={88}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={11}
      />
      <SvgText x={320} y={106} size={9.5} fill={t.b} mono>
        {explain}
      </SvgText>
      <SvgText x={320} y={130} size={9.5} fill={t.c} mono>
        {index}
      </SvgText>
      <path
        d="M320 144 H398 M320 154 H374"
        stroke={t.b}
        strokeDasharray="4 4"
      />
      <Chip
        x={240}
        y={216}
        label="fewer rows scanned · stable plan"
        color={t.c}
        center
        size={9}
      />
    </g>
  );
};

const persistCycle: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["hydrate", "ready", "logout", "retention"];
  const pos = [
    [240, 46],
    [390, 134],
    [240, 218],
    [90, 134],
  ];
  return (
    <g>
      <circle
        cx={240}
        cy={134}
        r={74}
        fill={t.soft}
        stroke={t.a + "66"}
        strokeDasharray="5 5"
      />
      <SvgText x={240} y={130} anchor="middle" size={11} fill={t.a} mono>
        app state
      </SvgText>
      <SvgText x={240} y={148} anchor="middle" size={9} fill={MUTED} mono>
        single owner
      </SvgText>
      {labels.map((item, i) => (
        <g key={i}>
          <Box
            x={pos[i][0] - 52}
            y={pos[i][1] - 18}
            w={104}
            h={36}
            fill={CARD2}
            stroke={i === 0 ? t.a : i === 2 ? "#ffd166" : t.b + "88"}
            rx={10}
          />
          <SvgText
            x={pos[i][0]}
            y={pos[i][1] + 4}
            anchor="middle"
            size={9.5}
            fill={INK}
            mono
          >
            {item}
          </SvgText>
        </g>
      ))}
      <Curve d="M290 54 C346 64 382 92 390 112" color={t.c} end={[390, 114]} />
      <Curve
        d="M390 158 C382 190 330 214 294 218"
        color="#ffd166"
        end={[292, 218]}
      />
      <Curve d="M188 218 C140 214 96 188 90 158" color={t.b} end={[90, 156]} />
      <Curve d="M90 110 C98 86 132 56 186 48" color={t.a} end={[188, 48]} />
    </g>
  );
};

const connectivitySync: Render = (l, t) => {
  const [online = "", foreground = "", queue = "", sync = ""] = l;
  return (
    <g>
      <Phone x={36} y={42} w={108} h={184} color={t.a} />
      <g transform="translate(36 42)">
        <rect
          x={12}
          y={24}
          width={84}
          height={22}
          rx={6}
          fill={t.soft}
          stroke={t.a}
        />
        <SvgText x={54} y={39} anchor="middle" size={8.5} fill={t.c} mono>
          {online}
        </SvgText>
        <CodeBars x={16} y={68} widths={[72, 56, 64]} color={t.a} gap={13} />
      </g>
      <path
        d="M166 128 C190 108 208 108 232 128 C208 148 190 148 166 128 Z"
        fill={t.soft}
        stroke={t.b}
        strokeWidth="1.8"
      />
      <circle cx={199} cy={128} r={9} fill={t.b} />
      <Arrow x1={260} y1={116} x2={306} y2={98} color={t.c} />
      <Arrow x1={306} y1={150} x2={260} y2={138} color={t.a} dashed />
      <Box
        x={310}
        y={54}
        w={148}
        h={62}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <SvgText x={326} y={80} size={10} fill={t.c} mono>
        {sync}
      </SvgText>
      <CodeBars x={326} y={92} widths={[92, 66]} color={t.c} gap={10} />
      {[foreground, queue, sync].map((item, i) => (
        <g key={i}>
          <circle cx={184 + i * 54} cy={210} r={5} fill={i === 2 ? t.c : t.a} />
          {i < 2 && (
            <line
              x1={190 + i * 54}
              y1={210}
              x2={230 + i * 54}
              y2={210}
              stroke={t.a}
            />
          )}
          <SvgText
            x={184 + i * 54}
            y={236}
            anchor="middle"
            size={8.5}
            fill={MUTED}
            mono
          >
            {item}
          </SvgText>
        </g>
      ))}
      <SvgText x={384} y={142} size={9} fill={MUTED} mono>
        triggers
      </SvgText>
      <Chip x={384} y={156} label="retry queue" color={t.a} center size={8.5} />
    </g>
  );
};

const offlineSync: Render = (l, t) => {
  const [write = "", outbox = "", server = "", ack = ""] = l;
  const node = (x: number, labelText: string, color: string, fill: string) => (
    <g>
      <Box
        x={x}
        y={102}
        w={94}
        h={66}
        fill={fill}
        stroke={color + "aa"}
        rx={11}
      />
      <SvgText x={x + 47} y={140} anchor="middle" size={9.5} fill={INK} mono>
        {labelText}
      </SvgText>
    </g>
  );
  return (
    <g>
      {node(16, write, t.a, CARD)}
      <Arrow x1={112} y1={126} x2={140} y2={126} color={t.c} />
      {node(142, outbox, t.a, t.soft)}
      <Arrow x1={238} y1={126} x2={282} y2={126} color={t.c} />
      {node(284, server, t.b, CARD2)}
      <Arrow x1={378} y1={140} x2={424} y2={140} color={t.b} />
      <Box
        x={426}
        y={118}
        w={38}
        h={44}
        fill={t.c + "1c"}
        stroke={t.c}
        rx={9}
      />
      <CheckDot x={445} y={140} color={t.c} r={9} />
      <Curve
        d="M420 168 C400 220 66 228 64 170"
        color={t.c}
        dashed
        end={[64, 172]}
      />
      <Chip x={240} y={202} label={ack} color={t.c} center size={9.5} />
      <circle cx={396} cy={54} r={18} fill="#ffd16622" stroke="#ffd166" />
      <path d="M382 68 L410 40" stroke="#ffd166" strokeWidth="2" />
      <SvgText x={396} y={88} anchor="middle" size={8.5} fill="#ffd166" mono>
        offline ok
      </SvgText>
      <SvgText x={142} y={64} anchor="middle" size={9} fill={MUTED} mono>
        durable queue
      </SvgText>
    </g>
  );
};

const outboxQueue: Render = (l, t) => {
  const [outbox = "", key = "", conflict = "", merge = ""] = l;
  return (
    <g>
      <Chip x={24} y={34} label={outbox} color={t.a} size={10} />
      <Box
        x={24}
        y={74}
        w={162}
        h={122}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <path
        d="M44 90 H166 M44 90 V184 M166 90 V184"
        fill="none"
        stroke={t.a + "66"}
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={42 + i * 38}
          y={102 + i * 6}
          width={32}
          height={70}
          rx={7}
          fill={t.soft}
          stroke={t.a}
        />
      ))}
      <Chip x={40} y={136} label="01001" color={t.c} size={7.5} />
      <Arrow x1={190} y1={132} x2={230} y2={132} color={t.c} />
      <path
        d="M230 92 H294 V126 C294 152 274 168 262 176 C250 168 230 152 230 126 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="1.8"
      />
      <SvgText x={262} y={132} anchor="middle" size={9} fill={t.a} mono>
        {key}
      </SvgText>
      <path
        d="M216 200 H292 M262 192 V208"
        stroke={t.b}
        strokeDasharray="3 3"
      />
      <Arrow x1={298} y1={132} x2={332} y2={132} color="#ffd166" />
      <path
        d="M374 90 L426 132 L374 174 L322 132 Z"
        fill={CARD2}
        stroke="#ffd166"
        strokeWidth="1.8"
      />
      <SvgText x={374} y={136} anchor="middle" size={9.5} fill="#ffd166" mono>
        {conflict}
      </SvgText>
      <Arrow x1={430} y1={150} x2={448} y2={182} color={t.c} />
      <Chip x={366} y={196} label={merge} color={t.c} size={9.5} />
      <SvgText x={126} y={230} anchor="middle" size={9} fill={MUTED} mono>
        retry safely · exactly once
      </SvgText>
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Native device features                                            */
/* ---------------------------------------------------------------- */
const permissions: Render = (l, t) => {
  const [request = "", granted = "", denied = "", settings = ""] = l;
  return (
    <g>
      <Phone x={44} y={32} w={122} h={204} color={t.a} />
      <g transform="translate(44 32)">
        <rect
          x={10}
          y={24}
          width={102}
          height={164}
          rx={9}
          fill={CARD}
          opacity=".55"
        />
        <rect
          x={16}
          y={68}
          width={90}
          height={86}
          rx={10}
          fill={CARD2}
          stroke={t.a}
        />
        <circle cx={61} cy={94} r={12} fill={t.a + "22"} stroke={t.a} />
        <SvgText x={61} y={119} anchor="middle" size={9} fill={INK} mono>
          {request}
        </SvgText>
        <rect
          x={26}
          y={128}
          width={32}
          height={16}
          rx={8}
          fill={CARD}
          stroke={LINE}
        />
        <rect x={64} y={128} width={32} height={16} rx={8} fill={t.c} />
      </g>
      <path
        d="M184 86 H286 M200 78 L184 86 L200 94 M270 110 L286 118 L270 126"
        stroke={t.b}
        strokeWidth="1.8"
        fill="none"
      />
      <Box
        x={292}
        y={42}
        w={164}
        h={64}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <CheckDot x={314} y={68} color={t.c} r={9} />
      <SvgText x={330} y={72} size={10} fill={INK} mono>
        {granted}
      </SvgText>
      <CodeBars x={330} y={84} widths={[88, 60]} color={t.c} gap={10} />
      <Box
        x={292}
        y={120}
        w={164}
        h={60}
        fill={CARD}
        stroke="#ff8fa388"
        rx={11}
      />
      <CheckDot x={314} y={144} color="#ff8fa3" ok={false} r={9} />
      <SvgText x={330} y={148} size={10} fill={INK} mono>
        {denied}
      </SvgText>
      <Chip x={292} y={198} label={settings} color={t.a} size={9.5} />
      <Arrow x1={356} y1={230} x2={356} y2={190} color={t.a} dashed />
    </g>
  );
};

const cameraPicker: Render = (l, t) => {
  const [launch = "", gallery = "", uri = "", perm = ""] = l;
  return (
    <g>
      <Phone x={38} y={30} w={130} h={204} color={t.a} />
      <g transform="translate(38 30)">
        <rect
          x={10}
          y={24}
          width={110}
          height={130}
          rx={8}
          fill="#0a0c15"
          stroke={t.a + "88"}
        />
        <path
          d="M18 36 H32 M18 36 V50 M112 36 H98 M112 36 V50 M18 142 H32 M18 142 V130 M112 142 H98 M112 142 V130"
          stroke={t.c}
          strokeWidth="2"
          fill="none"
        />
        <circle cx={65} cy={88} r={24} fill={t.soft} stroke={t.a} />
        <circle cx={65} cy={88} r={10} fill={t.a + "88"} />
        <circle cx={65} cy={162} r={10} fill={t.a} />
        <circle
          cx={65}
          cy={162}
          r={15}
          fill="none"
          stroke={t.a}
          opacity=".45"
        />
      </g>
      <Chip x={184} y={42} label={perm} color={t.a} size={9.5} />
      <Arrow x1={184} y1={72} x2={226} y2={96} color={t.b} />
      <Box
        x={230}
        y={68}
        w={102}
        h={90}
        fill={CARD}
        stroke={t.b + "88"}
        rx={11}
      />
      <rect
        x={244}
        y={82}
        width={74}
        height={44}
        rx={6}
        fill={t.soft}
        stroke={t.b}
      />
      <path
        d="M250 118 L268 100 L280 110 L292 102 L312 120 V122 H250 Z"
        fill={t.b + "99"}
      />
      <circle cx={300} cy={94} r={5} fill={t.c} />
      <SvgText x={281} y={146} anchor="middle" size={9} fill={INK} mono>
        {gallery}
      </SvgText>
      <Arrow x1={336} y1={112} x2={370} y2={112} color={t.c} />
      <Box x={374} y={78} w={84} h={68} fill={t.soft} stroke={t.a} rx={10} />
      <path
        d="M398 98 H434 L440 104 V132 H398 Z"
        fill="none"
        stroke={t.a}
        strokeWidth="1.6"
      />
      <SvgText x={416} y={122} anchor="middle" size={9} fill={t.a} mono>
        {uri}
      </SvgText>
      <Chip x={336} y={170} label={launch} color={t.c} size={9} />
      <SvgText x={240} y={228} anchor="middle" size={9.5} fill={MUTED} mono>
        permission → pick → cacheable file URI
      </SvgText>
    </g>
  );
};

const hapticWave: Render = (l, t) => {
  const [tap = "", impact = "", style = "", done = ""] = l;
  return (
    <g>
      <Phone x={52} y={34} w={116} h={198} color={t.a} />
      <circle cx={110} cy={148} r={8} fill={t.a} />
      {[22, 36, 52, 70].map((r, i) => (
        <circle
          key={r}
          cx={110}
          cy={148}
          r={r}
          fill="none"
          stroke={t.a}
          strokeWidth="1.6"
          opacity={0.55 - i * 0.1}
        />
      ))}
      <CircleLabel x={110} y={148} text={tap} color={t.a} />
      <path
        d="M204 64 C246 94 246 142 204 174 M228 50 C282 92 282 150 228 190 M252 38 C318 88 318 154 252 202"
        fill="none"
        stroke={t.c}
        strokeWidth="2.2"
      />
      <path
        d="M278 52 V100 M278 84 L288 52 L296 100 M290 84 H302 M312 52 V100 L326 52 L326 100 M338 52 H358 M344 52 V100 M350 52 H362"
        fill="none"
        stroke={t.b}
        strokeWidth="1.6"
        opacity=".75"
      />
      <Chip x={286} y={124} label={impact} color={t.c} size={9.5} />
      <Chip x={300} y={160} label={style} color={t.a} size={9.5} />
      <Chip x={300} y={196} label={done} color={t.c} size={9.5} />
      <CheckDot x={424} y={210} color={t.c} r={10} />
    </g>
  );
};

function CircleLabel({
  x,
  y,
  text,
  color,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
}) {
  return (
    <g>
      <rect
        x={x - 36}
        y={y - 34}
        width={72}
        height={20}
        rx={10}
        fill={CARD}
        stroke={color + "88"}
      />
      <SvgText x={x} y={y - 20} anchor="middle" size={9} fill={color} mono>
        {text}
      </SvgText>
    </g>
  );
}

const notificationStack: Render = (l, t, spec) => {
  const [a = "", b = "", c = "", d = ""] = l;
  const push = spec.variant === 1;
  return (
    <g>
      <Phone x={174} y={26} w={128} h={216} color={t.a} />
      <g transform="translate(174 26)">
        <rect
          x={10}
          y={22}
          width={108}
          height={172}
          rx={9}
          fill={CARD}
          stroke={LINE}
        />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={16}
              y={32 + i * 42}
              width={96}
              height={34}
              rx={8}
              fill={i === 0 ? t.soft : CARD2}
              stroke={i === 0 ? t.a : LINE}
            />
            <circle
              cx={29}
              cy={49 + i * 42}
              r={6}
              fill={i === 0 ? t.a : t.b + "88"}
            />
            <rect
              x={42}
              y={43 + i * 42}
              width={52}
              height={4}
              rx={2}
              fill={i === 0 ? t.a : MUTED}
              opacity=".7"
            />
            <rect
              x={42}
              y={52 + i * 42}
              width={36}
              height={4}
              rx={2}
              fill={MUTED}
              opacity=".4"
            />
          </g>
        ))}
      </g>
      <path
        d="M122 122 C122 86 154 86 158 82 M122 122 C122 158 154 158 158 162"
        fill="none"
        stroke={t.a}
        strokeDasharray="4 4"
      />
      <Chip
        x={22}
        y={40}
        label={push ? "APNs / FCM" : a}
        color={t.a}
        size={9.5}
      />
      <Chip x={22} y={88} label={b} color={t.b} size={9.5} />
      <Chip x={22} y={136} label={c} color={t.c} size={9.5} />
      {d && <Chip x={312} y={118} label={d} color={t.c} size={9.5} />}
      <Arrow x1={316} y1={148} x2={300} y2={166} color={t.c} dashed />
      <CheckDot x={420} y={210} color={t.c} r={10} />
    </g>
  );
};

const lifecycleRing: Render = (l, t) => {
  const labels =
    l.length >= 4
      ? l.slice(0, 4)
      : ["active", "background", "inactive", "resume"];
  const pos = [
    [240, 42],
    [396, 134],
    [240, 226],
    [84, 134],
  ];
  return (
    <g>
      <circle
        cx={240}
        cy={134}
        r={72}
        fill={CARD}
        stroke={t.a + "88"}
        strokeWidth="1.8"
      />
      <rect
        x={218}
        y={112}
        width={44}
        height={44}
        rx={11}
        fill={t.soft}
        stroke={t.a}
      />
      <path d="M232 132 H248 M240 124 V140" stroke={t.a} strokeWidth="2.2" />
      <SvgText x={240} y={178} anchor="middle" size={8.5} fill={MUTED} mono>
        AppState
      </SvgText>
      {labels.map((item, i) => (
        <g key={i}>
          <Box
            x={pos[i][0] - 46}
            y={pos[i][1] - 16}
            w={92}
            h={32}
            fill={i === 0 ? t.soft : CARD2}
            stroke={i === 0 ? t.a : t.b + "88"}
            rx={16}
          />
          <SvgText
            x={pos[i][0]}
            y={pos[i][1] + 4}
            anchor="middle"
            size={9.5}
            fill={INK}
            mono
          >
            {item}
          </SvgText>
        </g>
      ))}
      <Curve d="M290 50 C340 62 372 92 382 108" color={t.a} end={[382, 110]} />
      <Curve
        d="M394 160 C382 188 342 214 292 222"
        color={t.b}
        end={[290, 222]}
      />
      <Curve d="M190 222 C140 212 102 188 92 162" color={t.c} end={[92, 160]} />
      <Curve d="M92 108 C102 82 140 56 188 46" color={t.c} end={[190, 46]} />
    </g>
  );
};

const locationPin: Render = (l, t) => {
  const [perm = "", gps = "", coords = "", privacy = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={42}
        w={290}
        h={190}
        fill={CARD}
        stroke={t.a + "88"}
        rx={14}
      />
      <path
        d="M24 110 H314 M24 168 H314 M110 42 V232 M206 42 V232"
        stroke={t.a + "33"}
        strokeWidth="1.2"
      />
      <path
        d="M24 86 C86 70 128 120 200 98 C248 84 278 100 314 92"
        fill="none"
        stroke={t.b}
        strokeWidth="3"
        opacity=".65"
      />
      <path
        d="M64 42 C80 112 150 140 136 232"
        fill="none"
        stroke={t.c + "88"}
        strokeWidth="2.4"
      />
      <circle
        cx={190}
        cy={126}
        r={44}
        fill={t.a + "16"}
        stroke={t.a + "55"}
        strokeDasharray="5 5"
      />
      <path
        d="M190 86 C170 86 156 101 156 120 C156 146 190 176 190 176 C190 176 224 146 224 120 C224 101 210 86 190 86 Z"
        fill={t.a}
      />
      <circle cx={190} cy={118} r={10} fill="#111326" />
      <Chip x={38} y={54} label={perm} color={t.c} size={9} />
      <Chip x={38} y={200} label={gps} color={t.a} size={9} />
      <Box
        x={330}
        y={62}
        w={128}
        h={146}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={12}
      />
      <SvgText x={348} y={88} size={10} fill={t.b} mono>
        {coords}
      </SvgText>
      <CodeBars x={348} y={104} widths={[40, 82, 58]} color={t.b} gap={13} />
      <Chip x={348} y={152} label={privacy} color={t.c} size={8.5} />
      <SvgText x={348} y={192} size={9} fill={MUTED} mono>
        just-in-time
      </SvgText>
    </g>
  );
};

const fileSystem: Render = (l, t) => {
  const [dir = "", write = "", read = "", cleanup = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={44}
        w={168}
        h={186}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <path d="M42 58 H78 L88 70 H42 Z" fill={t.a} opacity=".8" />
      <SvgText x={56} y={68} size={8.5} fill="#111326" mono weight={700}>
        {dir}
      </SvgText>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path
            d={`M48 ${100 + i * 30} H68 L74 ${106 + i * 30} V${120 + i * 30} H48 Z`}
            fill={i === 0 ? t.soft : "none"}
            stroke={i === 0 ? t.a : LINE}
            strokeWidth="1.4"
          />
          <rect
            x={84}
            y={102 + i * 30}
            width={72 - (i % 2) * 18}
            height={7}
            rx={3.5}
            fill={i === 0 ? t.a : MUTED}
            opacity={i === 0 ? 0.8 : 0.4}
          />
        </g>
      ))}
      <Arrow x1={198} y1={122} x2={236} y2={122} color={t.c} />
      <Box
        x={240}
        y={62}
        w={100}
        h={62}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={10}
      />
      <path
        d="M256 78 H300 M256 92 H292 M256 106 H280"
        stroke={t.c}
        strokeWidth="2"
      />
      <SvgText x={290} y={114} anchor="middle" size={9} fill={INK} mono>
        {write}
      </SvgText>
      <Box
        x={352}
        y={62}
        w={104}
        h={62}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={10}
      />
      <CheckDot x={370} y={84} color={t.b} r={7} />
      <SvgText x={384} y={88} size={9.5} fill={INK} mono>
        {read}
      </SvgText>
      <CodeBars x={370} y={102} widths={[62, 42]} color={t.b} gap={10} />
      <Box
        x={240}
        y={148}
        w={216}
        h={62}
        fill={CARD}
        stroke="#ffd16688"
        rx={10}
      />
      <path
        d="M262 166 V190 M253 172 L262 162 L271 172"
        stroke="#ffd166"
        strokeWidth="1.8"
        fill="none"
      />
      <SvgText x={284} y={182} size={10} fill={INK} mono>
        {cleanup}
      </SvgText>
      <SvgText x={284} y={198} size={8.5} fill={MUTED} mono>
        remove temp + orphan files
      </SvgText>
    </g>
  );
};

const backgroundTask: Render = (l, t) => {
  const [register = "", constraints = "", defer = "", stop = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={92}
        w={128}
        h={88}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <SvgText x={88} y={122} anchor="middle" size={10.5} fill={t.a} mono>
        {register}
      </SvgText>
      <CodeBars x={44} y={138} widths={[78, 58]} color={t.a} gap={12} />
      <Arrow x1={158} y1={136} x2={196} y2={136} color={t.b} />
      <circle
        cx={230}
        cy={102}
        r={24}
        fill={CARD2}
        stroke={t.b}
        strokeWidth="2"
      />
      <path
        d="M230 86 V102 L242 110"
        fill="none"
        stroke={t.b}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Chip x={184} y={146} label={constraints} color="#ffd166" size={9} />
      <Arrow x1={262} y1={136} x2={300} y2={112} color={t.c} dashed />
      <Box
        x={304}
        y={62}
        w={150}
        h={74}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <path
        d="M322 108 C332 78 344 78 354 108 C364 78 376 78 386 108 C396 78 408 78 418 108 C426 86 434 92 438 102"
        fill="none"
        stroke={t.c}
        strokeWidth="2"
      />
      <SvgText x={379} y={124} anchor="middle" size={9} fill={INK} mono>
        {defer}
      </SvgText>
      <Box x={304} y={164} w={150} h={48} fill={CARD} stroke={LINE} rx={10} />
      <rect x={320} y={180} width={14} height={14} rx={3} fill="#ff8fa3" />
      <SvgText x={344} y={193} size={9.5} fill={INK} mono>
        {stop}
      </SvgText>
      <Chip x={24} y={34} label="WorkManager / BGTask" color={t.c} size={9} />
      <SvgText x={240} y={248} anchor="middle" size={9} fill={MUTED} mono>
        OS decides when deferred work runs
      </SvgText>
    </g>
  );
};

const mediaPlayer: Render = (l, t) => {
  const [load = "", play = "", pause = "", release = ""] = l;
  return (
    <g>
      <Phone x={40} y={28} w={124} h={208} color={t.a} />
      <g transform="translate(40 28)">
        <rect
          x={12}
          y={24}
          width={100}
          height={92}
          rx={9}
          fill={t.soft}
          stroke={t.a}
        />
        <circle
          cx={62}
          cy={70}
          r={22}
          fill={t.a + "33"}
          stroke={t.a}
          strokeWidth="2"
        />
        <path d="M56 60 L74 70 L56 80 Z" fill={t.a} />
        <rect x={20} y={130} width={84} height={5} rx={2.5} fill={TERM} />
        <rect x={20} y={130} width={48} height={5} rx={2.5} fill={t.c} />
        <circle cx={68} cy={132} r={7} fill={t.c} />
        <path
          d="M38 156 V176 M52 150 V182 M66 156 V176"
          stroke={t.a}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect
          x={86}
          y={156}
          width={18}
          height={18}
          rx={4}
          fill="none"
          stroke={t.a}
        />
      </g>
      <Chip x={190} y={44} label={load} color={t.a} size={9.5} />
      <Chip x={190} y={88} label={play} color={t.c} size={9.5} />
      <Chip x={190} y={132} label={pause} color={t.b} size={9.5} />
      <Arrow x1={170} y1={104} x2={214} y2={174} color={t.c} />
      <Box
        x={286}
        y={150}
        w={164}
        h={70}
        fill={CARD}
        stroke="#ff8fa388"
        rx={11}
      />
      <path
        d="M304 178 H332 M304 192 H332 M326 178 L350 164 L326 150 M326 192 L350 206 L326 220"
        fill="none"
        stroke="#ff8fa3"
        strokeWidth="1.8"
      />
      <Chip x={306} y={160} label={release} color="#ff8fa3" size={9} />
      <CheckDot x={420} y={64} color={t.c} r={11} />
      <SvgText x={420} y={90} anchor="middle" size={8.5} fill={MUTED} mono>
        one player
      </SvgText>
    </g>
  );
};

const shareIntents: Render = (l, t) => {
  const [sheet = "", uri = "", deep = "", back = ""] = l;
  return (
    <g>
      <Phone x={34} y={32} w={122} h={204} color={t.a} />
      <g transform="translate(34 32)">
        <rect
          x={10}
          y={24}
          width={102}
          height={164}
          rx={9}
          fill={CARD}
          opacity=".45"
        />
        <path
          d="M12 122 H110 V180 C110 187 104 190 96 190 H26 C18 190 12 187 12 180 Z"
          fill={CARD2}
          stroke={t.a}
        />
        <rect x={24} y={134} width={14} height={14} rx={4} fill={t.c} />
        <rect x={46} y={134} width={14} height={14} rx={4} fill={t.b} />
        <rect x={68} y={134} width={14} height={14} rx={4} fill={t.a} />
        <rect x={90} y={134} width={14} height={14} rx={4} fill="#ffd166" />
        <SvgText x={62} y={170} anchor="middle" size={9} fill={INK} mono>
          {sheet}
        </SvgText>
      </g>
      <Arrow x1={166} y1={128} x2={212} y2={128} color={t.c} />
      <Chip x={216} y={62} label={uri} color={t.c} size={9.5} />
      <Chip x={216} y={106} label={deep} color={t.a} size={9.5} />
      <Box
        x={216}
        y={154}
        w={110}
        h={70}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={11}
      />
      <path
        d="M238 186 H300 M270 172 V202 M282 176 L300 186 L282 196"
        stroke={t.b}
        strokeWidth="2"
        fill="none"
      />
      <Phone x={348} y={56} w={94} h={160} color={t.b} />
      <g transform="translate(348 56)">
        <rect
          x={12}
          y={24}
          width={70}
          height={40}
          rx={6}
          fill={t.soft}
          stroke={t.b}
        />
        <CodeBars x={14} y={82} widths={[62, 44, 54]} color={t.b} />
        <Chip x={45} y={130} label={back} color={t.c} center size={7.5} />
      </g>
      <Curve
        d="M360 176 C332 226 196 220 172 150"
        color={t.c}
        dashed
        end={[172, 150]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Animation, architecture and quality                               */
/* ---------------------------------------------------------------- */
const animCurve: Render = (l, t, spec) => {
  const [start = "", timing = "", easing = "", end = ""] = l;
  return (
    <g>
      <Box
        x={28}
        y={42}
        w={286}
        h={188}
        fill={CARD}
        stroke={t.a + "88"}
        rx={13}
      />
      <path
        d="M62 196 H290 M62 196 V66"
        stroke={LINE}
        strokeWidth="1.6"
        fill="none"
      />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line
            x1={62 + i * 57}
            y1={196}
            x2={62 + i * 57}
            y2={200}
            stroke={MUTED}
          />
          <line
            x1={58}
            y1={196 - i * 34}
            x2={62}
            y2={196 - i * 34}
            stroke={MUTED}
          />
        </g>
      ))}
      <path
        d="M62 196 C124 196 138 68 262 68"
        fill="none"
        stroke={t.a}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {spec.variant === 1 && (
        <path
          d="M62 196 C136 120 170 92 262 68"
          fill="none"
          stroke={t.c}
          strokeWidth="2"
          strokeDasharray="5 5"
        />
      )}
      {[0, 0.5, 1].map((v, i) => (
        <circle
          key={i}
          cx={62 + v * 200}
          cy={196 - (i === 1 ? 98 : i === 2 ? 128 : 0)}
          r={i === 0 ? 6 : 5}
          fill={i === 1 ? t.c : t.a}
          stroke={CARD}
          strokeWidth="2"
        />
      ))}
      <Chip x={44} y={206} label={start} color={t.a} size={9} />
      <Chip x={242} y={206} label={end} color={t.c} size={9} />
      <Box
        x={330}
        y={66}
        w={128}
        h={62}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <SvgText x={394} y={94} anchor="middle" size={10} fill={t.c} mono>
        {timing}
      </SvgText>
      <SvgText x={394} y={112} anchor="middle" size={8.5} fill={MUTED} mono>
        {easing}
      </SvgText>
      <path
        d="M348 162 C372 142 400 182 428 162"
        fill="none"
        stroke={t.b}
        strokeWidth="2"
      />
      <circle cx={388} cy={162} r={7} fill={t.b} />
      <Chip
        x={374}
        y={190}
        label={spec.variant === 1 ? "60 fps UI thread" : "eased motion"}
        color={t.b}
        center
        size={8.5}
      />
    </g>
  );
};

const gesturePad: Render = (l, t, spec) => {
  const [a = "", b = "", c = "", d = ""] = l;
  const reduced = spec.variant === 1;
  return (
    <g>
      <Box
        x={28}
        y={38}
        w={250}
        h={196}
        fill={CARD}
        stroke={t.a + "88"}
        rx={14}
      />
      <path
        d="M56 206 C96 94 192 84 250 54"
        fill="none"
        stroke={t.a}
        strokeWidth="2.6"
      />
      <polygon points="256,50 242,52 249,64" fill={t.a} />
      <circle
        cx={108}
        cy={152}
        r={22}
        fill={t.c + "22"}
        stroke={t.c}
        strokeWidth="2"
      />
      <circle cx={108} cy={152} r={6} fill={t.c} />
      <circle
        cx={206}
        cy={112}
        r={14}
        fill={t.b + "22"}
        stroke={t.b}
        strokeWidth="2"
      />
      <circle cx={206} cy={112} r={4} fill={t.b} />
      <Chip x={44} y={52} label={a} color={t.a} size={9.5} />
      <Chip x={164} y={148} label={b} color={t.b} size={9.5} />
      <path
        d="M72 98 C138 84 190 132 230 182"
        fill="none"
        stroke={t.c}
        strokeDasharray="4 5"
      />
      <Box
        x={300}
        y={70}
        w={156}
        h={62}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={11}
      />
      <SvgText x={378} y={96} anchor="middle" size={9.5} fill={t.c} mono>
        {c}
      </SvgText>
      <CodeBars x={326} y={108} widths={[94, 62]} color={t.c} gap={10} />
      {reduced ? (
        <>
          <Chip
            x={300}
            y={156}
            label="reduce motion"
            color="#ffd166"
            size={9}
          />
          <CheckDot x={428} y={170} color={t.c} r={10} />
          <SvgText x={378} y={200} anchor="middle" size={8.5} fill={MUTED} mono>
            label · cancel · accessible
          </SvgText>
        </>
      ) : (
        <>
          <Chip x={300} y={156} label={d} color={t.b} size={9} />
          <SvgText x={378} y={198} anchor="middle" size={8.5} fill={MUTED} mono>
            pan + tap composed
          </SvgText>
        </>
      )}
    </g>
  );
};

const workletThreads: Render = (l, t) => {
  const [js = "", ui = "", worklet = "", shared = ""] = l;
  return (
    <g>
      <Box
        x={26}
        y={48}
        w={184}
        h={174}
        fill={CARD}
        stroke={t.b + "99"}
        rx={13}
      />
      <SvgText
        x={118}
        y={74}
        anchor="middle"
        size={10}
        fill={t.b}
        mono
        weight={700}
      >
        {js}
      </SvgText>
      <CodeBars
        x={48}
        y={96}
        widths={[112, 84, 128, 70]}
        color={t.b}
        gap={17}
      />
      <Box
        x={270}
        y={48}
        w={184}
        h={174}
        fill={CARD}
        stroke={t.a + "99"}
        rx={13}
      />
      <SvgText
        x={362}
        y={74}
        anchor="middle"
        size={10}
        fill={t.a}
        mono
        weight={700}
      >
        {ui}
      </SvgText>
      <path
        d="M300 164 C340 112 390 120 410 164 C430 198 382 204 362 176"
        fill="none"
        stroke={t.a}
        strokeWidth="2.4"
      />
      <circle cx={362} cy={138} r={8} fill={t.a} />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={240}
          y1={66 + i * 36}
          x2={240}
          y2={82 + i * 36}
          stroke={t.c}
          strokeWidth="2"
        />
      ))}
      <rect
        x={202}
        y={116}
        width={76}
        height={34}
        rx={17}
        fill={t.soft}
        stroke={t.c}
        strokeWidth="1.8"
      />
      <SvgText x={240} y={138} anchor="middle" size={9} fill={t.c} mono>
        {worklet}
      </SvgText>
      <Chip x={240} y={196} label={shared} color={t.c} center size={9} />
      <SvgText x={240} y={244} anchor="middle" size={9} fill={MUTED} mono>
        UI thread stays responsive · shared values sync
      </SvgText>
    </g>
  );
};

const featureFolders: Render = (l, t, spec) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["features/", "tasks/", "auth/", "shared/"];
  const repo = spec.variant === 1;
  return (
    <g>
      <Box
        x={24}
        y={36}
        w={432}
        h={200}
        fill={CARD}
        stroke={t.a + "88"}
        rx={14}
      />
      <path d="M44 52 H86 L96 64 H44 Z" fill={t.a} opacity=".85" />
      <SvgText x={60} y={62} size={8.5} fill="#111326" mono weight={700}>
        {labels[0].replace("/", "")}
      </SvgText>
      <path
        d="M60 104 V190 M60 122 H82 M60 156 H82 M60 190 H82"
        stroke={t.b}
        strokeWidth="1.6"
        fill="none"
      />
      {labels.slice(1).map((item, i) => (
        <g key={i}>
          <rect
            x={88}
            y={98 + i * 34}
            width={122}
            height={44}
            rx={9}
            fill={i === 0 ? t.soft : CARD2}
            stroke={i === 0 ? t.a : LINE}
          />
          {repo ? (
            <path
              d={`M104 ${110 + i * 34} H122 L128 ${116 + i * 34} V${134 + i * 34} H104 Z`}
              fill="none"
              stroke={t.a}
              strokeWidth="1.5"
            />
          ) : (
            <rect
              x={104}
              y={112 + i * 34}
              width={16}
              height={16}
              rx={4}
              fill={t.a + "33"}
              stroke={t.a}
            />
          )}
          <SvgText x={134} y={126 + i * 34} size={9.5} fill={INK} mono>
            {item}
          </SvgText>
        </g>
      ))}
      <Arrow x1={220} y1={134} x2={258} y2={134} color={t.c} />
      <Box
        x={262}
        y={72}
        w={174}
        h={132}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={12}
      />
      <SvgText x={280} y={98} size={10} fill={t.c} mono>
        {repo ? "scoped change" : "feature module"}
      </SvgText>
      <CodeBars
        x={280}
        y={114}
        widths={[126, 86, 140, 72]}
        color={t.c}
        gap={15}
      />
      <Chip
        x={280}
        y={176}
        label={repo ? "small PR + test" : "UI · state · API"}
        color={t.a}
        size={9}
      />
    </g>
  );
};

const serviceBridge: Render = (l, t) => {
  const [screen = "", service = "", api = "", model = ""] = l;
  const card = (
    x: number,
    y: number,
    w: number,
    h: number,
    title: string,
    color: string,
    fill: string,
  ) => (
    <g>
      <Box x={x} y={y} w={w} h={h} fill={fill} stroke={color + "99"} rx={12} />
      <SvgText
        x={x + w / 2}
        y={y + 26}
        anchor="middle"
        size={10.5}
        fill={color}
        mono
        weight={700}
      >
        {title}
      </SvgText>
    </g>
  );
  return (
    <g>
      {card(22, 40, 112, 78, screen, t.a, CARD)}
      <CodeBars x={40} y={82} widths={[74, 54]} color={t.a} gap={11} />
      <Arrow x1={138} y1={80} x2={174} y2={80} color={t.c} />
      {card(178, 40, 124, 78, service, t.c, t.soft)}
      <CodeBars x={196} y={82} widths={[84, 62]} color={t.c} gap={11} />
      <Arrow x1={306} y1={80} x2={342} y2={80} color={t.b} />
      {card(346, 40, 112, 78, api, t.b, CARD2)}
      <CodeBars x={362} y={82} widths={[76, 48]} color={t.b} gap={11} />
      <Box
        x={178}
        y={164}
        w={280}
        h={62}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <path
        d="M208 182 L228 204 L208 194 L188 204 Z"
        fill="none"
        stroke={t.a}
        strokeWidth="1.6"
      />
      <SvgText x={244} y={192} size={10} fill={INK} mono>
        {model}
      </SvgText>
      <SvgText x={244} y={208} size={8.5} fill={MUTED} mono>
        typed domain entity
      </SvgText>
      <Arrow x1={240} y1={122} x2={240} y2={160} color={t.a} dashed />
      <Arrow x1={108} y1={122} x2={286} y2={160} color={t.c} dashed />
      <SvgText x={240} y={250} anchor="middle" size={9} fill={MUTED} mono>
        UI stays unaware of HTTP details
      </SvgText>
    </g>
  );
};

const configFlow: Render = (l, t) => {
  const [env = "", config = "", fail = "", fallback = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={92}
        w={108}
        h={70}
        fill={CARD}
        stroke={t.a + "88"}
        rx={11}
      />
      <SvgText x={78} y={120} anchor="middle" size={10.5} fill={t.a} mono>
        {env}
      </SvgText>
      <SvgText x={78} y={138} anchor="middle" size={8.5} fill={MUTED} mono>
        environment
      </SvgText>
      <Arrow x1={138} y1={126} x2={176} y2={126} color={t.b} />
      <Box x={180} y={86} w={118} h={82} fill={t.soft} stroke={t.a} rx={12} />
      <circle
        cx={239}
        cy={114}
        r={12}
        fill="none"
        stroke={t.a}
        strokeWidth="2"
      />
      <path
        d="M239 106 V114 L245 118"
        fill="none"
        stroke={t.a}
        strokeWidth="1.8"
      />
      <SvgText x={239} y={148} anchor="middle" size={10} fill={INK} mono>
        {config}
      </SvgText>
      <path
        d="M306 126 L348 92 M306 126 L348 164"
        stroke={t.b}
        strokeWidth="1.6"
        fill="none"
      />
      <Box
        x={352}
        y={62}
        w={106}
        h={58}
        fill={CARD}
        stroke="#ff8fa388"
        rx={10}
      />
      <SvgText x={405} y={86} anchor="middle" size={10} fill="#ff8fa3" mono>
        {fail}
      </SvgText>
      <CodeBars x={372} y={98} widths={[62, 42]} color="#ff8fa3" gap={10} />
      <Box
        x={352}
        y={132}
        w={106}
        h={66}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={10}
      />
      <CheckDot x={372} y={154} color={t.c} r={8} />
      <SvgText x={388} y={158} size={9.5} fill={INK} mono>
        {fallback}
      </SvgText>
      <Chip
        x={230}
        y={206}
        label="validate once at startup"
        color={t.c}
        center
        size={9.5}
      />
      <SvgText x={240} y={242} anchor="middle" size={9} fill={MUTED} mono>
        fail fast in dev · safe default in production
      </SvgText>
    </g>
  );
};

const layeredArch: Render = (l, t) => {
  const layers =
    l.length >= 4 ? l.slice(0, 4) : ["Screen", "domain", "repository", "DTO"];
  const colors = [t.a, t.c, t.b, "#ffd166"];
  return (
    <g>
      {layers.map((item, i) => (
        <g key={i}>
          <path
            d={`M240 ${34 + i * 50} L422 ${52 + i * 50} L240 ${70 + i * 50} L58 ${52 + i * 50} Z`}
            fill={i === 1 ? t.soft : CARD}
            stroke={colors[i]}
            strokeWidth="1.8"
          />
          <SvgText
            x={240}
            y={57 + i * 50}
            anchor="middle"
            size={10.5}
            fill={colors[i]}
            mono
            weight={700}
          >
            {item}
          </SvgText>
          {i > 0 && (
            <>
              <line
                x1={64}
                y1={34 + i * 50}
                x2={64}
                y2={34 + i * 50 + 10}
                stroke={colors[i]}
                strokeDasharray="3 3"
              />
              <line
                x1={416}
                y1={34 + i * 50}
                x2={416}
                y2={34 + i * 50 + 10}
                stroke={colors[i]}
                strokeDasharray="3 3"
              />
            </>
          )}
        </g>
      ))}
      <Arrow x1={456} y1={44} x2={456} y2={212} color={t.c} dashed />
      <SvgText x={40} y={238} size={8.5} fill={MUTED} mono>
        dependencies point inward
      </SvgText>
    </g>
  );
};

const threatModel: Render = (l, t) => {
  const [secret = "", logs = "", authz = "", threats = ""] = l;
  return (
    <g>
      <path
        d="M240 46 L318 78 V140 C318 186 284 216 240 234 C196 216 162 186 162 140 V78 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2.2"
      />
      <rect x={226} y={120} width={28} height={24} rx={6} fill={t.a} />
      <path
        d="M232 120 V110 C232 96 248 96 248 110 V120"
        fill="none"
        stroke={t.a}
        strokeWidth="2.8"
      />
      <Chip x={240} y={60} label="model" color={t.c} center size={8.5} />
      {[secret, logs, authz, threats].map((item, i) => (
        <g key={i}>
          <Box
            x={i % 2 === 0 ? 24 : 330}
            y={50 + Math.floor(i / 2) * 92}
            w={126}
            h={64}
            fill={CARD}
            stroke={(i === 3 ? "#ff8fa3" : [t.a, t.b, t.c][i]) + "88"}
            rx={11}
          />
          <SvgText
            x={(i % 2 === 0 ? 24 : 330) + 63}
            y={86 + Math.floor(i / 2) * 92}
            anchor="middle"
            size={9.5}
            fill={i === 3 ? "#ff8fa3" : [t.a, t.b, t.c][i]}
            mono
          >
            {item}
          </SvgText>
          <Arrow
            x1={i % 2 === 0 ? 152 : 328}
            y1={82 + Math.floor(i / 2) * 92}
            x2={i % 2 === 0 ? 176 : 304}
            y2={i === 0 ? 106 : i === 1 ? 136 : i === 2 ? 166 : 190}
            color={i === 3 ? "#ff8fa3" : [t.a, t.b, t.c][i]}
            dashed
          />
        </g>
      ))}
      <CheckDot x={240} y={206} color={t.c} r={11} />
      <SvgText x={240} y={252} anchor="middle" size={9} fill={MUTED} mono>
        trust boundary · least privilege
      </SvgText>
    </g>
  );
};

const reviewDiff: Render = (l, t) => {
  const [diff = "", naming = "", tests = "", adr = ""] = l;
  const check = (x: number, y: number, labelText: string, color: string) => (
    <g>
      <CheckDot x={x} y={y} color={color} r={8} />
      <SvgText x={x + 16} y={y + 4} size={9.5} fill={INK} mono>
        {labelText}
      </SvgText>
    </g>
  );
  return (
    <g>
      <Window x={24} y={34} w={272} h={196} title="pull request" color={t.a}>
        <rect x={14} y={38} width={244} height={20} rx={5} fill="#ff8fa322" />
        <SvgText x={24} y={52} size={9} fill="#ff8fa3" mono>
          - old duplicated branch
        </SvgText>
        <rect x={14} y={64} width={244} height={20} rx={5} fill={t.c + "22"} />
        <SvgText x={24} y={78} size={9} fill={t.c} mono>
          + extract small helper
        </SvgText>
        <rect x={14} y={90} width={190} height={20} rx={5} fill={t.c + "22"} />
        <SvgText x={24} y={104} size={9} fill={t.c} mono>
          + add regression test
        </SvgText>
        <CodeBars
          x={20}
          y={128}
          widths={[156, 118, 172, 92]}
          color={t.b}
          gap={12}
        />
      </Window>
      <Arrow x1={304} y1={132} x2={334} y2={132} color={t.b} />
      <Box
        x={338}
        y={54}
        w={118}
        h={158}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={12}
      />
      <Chip x={350} y={66} label={diff} color={t.c} size={9} />
      {check(356, 116, naming, t.a)}
      {check(356, 146, tests, t.c)}
      {check(356, 176, adr, t.b)}
      <SvgText x={240} y={252} anchor="middle" size={9.5} fill={MUTED} mono>
        small, reviewable change · recorded decision
      </SvgText>
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Testing and debugging                                             */
/* ---------------------------------------------------------------- */
const devtoolsPanel: Render = (l, t) => {
  const tabs =
    l.length >= 4
      ? l.slice(0, 4)
      : ["Components", "Profiler", "Network", "Console"];
  return (
    <g>
      <Window
        x={20}
        y={30}
        w={440}
        h={210}
        title="React Native DevTools"
        color={t.a}
        fill="#111424"
      >
        <rect x={0} y={25} width={112} height={185} fill={CARD} />
        {tabs.map((tab, i) => (
          <g key={tab}>
            <rect
              x={10}
              y={42 + i * 34}
              width={92}
              height={24}
              rx={6}
              fill={i === 0 ? t.soft : "none"}
              stroke={i === 0 ? t.a + "88" : "none"}
            />
            <circle
              cx={24}
              cy={54 + i * 34}
              r={4}
              fill={i === 0 ? t.a : MUTED}
            />
            <SvgText
              x={36}
              y={58 + i * 34}
              size={9.5}
              fill={i === 0 ? t.a : MUTED}
              mono
            >
              {tab}
            </SvgText>
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x={130 + i * 18}
              y={60 + i * 32}
              width={104 - i * 8}
              height={22}
              rx={6}
              fill={i === 0 ? t.soft : CARD2}
              stroke={i === 0 ? t.a : LINE}
            />
            <SvgText
              x={142 + i * 18}
              y={75 + i * 32}
              size={8.5}
              fill={i === 0 ? t.a : INK}
              mono
            >
              {["<App />", "<TaskList />", "<TaskRow />", "<Text />"][i]}
            </SvgText>
          </g>
        ))}
        <Box
          x={250}
          y={58}
          w={170}
          h={72}
          fill={CARD}
          stroke={t.b + "88"}
          rx={9}
        />
        <SvgText x={264} y={80} size={9} fill={t.b} mono>
          props · state · hooks
        </SvgText>
        <CodeBars x={264} y={94} widths={[126, 84, 110]} color={t.b} gap={11} />
        <Box
          x={250}
          y={144}
          w={170}
          h={54}
          fill={CARD}
          stroke={t.c + "88"}
          rx={9}
        />
        <SvgText x={264} y={166} size={9} fill={t.c} mono>
          component tree + render timing
        </SvgText>
        <rect
          x={264}
          y={176}
          width={100}
          height={7}
          rx={3.5}
          fill={t.c}
          opacity=".7"
        />
      </Window>
    </g>
  );
};

const errorTrace: Render = (l, t) => {
  const [err = "", frame = "", line = "", cause = ""] = l;
  return (
    <g>
      <Window x={22} y={32} w={270} h={206} title="console" color="#ff8fa3">
        <rect
          x={14}
          y={36}
          width={242}
          height={30}
          rx={7}
          fill="#ff8fa322"
          stroke="#ff8fa377"
        />
        <SvgText x={26} y={56} size={11} fill="#ff8fa3" mono weight={700}>
          {err}
        </SvgText>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <SvgText
              x={20}
              y={92 + i * 30}
              size={9}
              fill={i === 1 ? t.a : MUTED}
              mono
            >
              at {i === 0 ? "TaskList" : i === 1 ? frame : "render"} (App.tsx:
              {line.replace(/\D/g, "") || 42})
            </SvgText>
            {i === 1 && (
              <rect
                x={96}
                y={76}
                width={158}
                height={20}
                rx={5}
                fill={t.soft}
              />
            )}
          </g>
        ))}
      </Window>
      <Arrow x1={294} y1={108} x2={328} y2={108} color={t.a} />
      <Box x={332} y={68} w={124} h={86} fill={t.soft} stroke={t.a} rx={12} />
      <SvgText
        x={394}
        y={98}
        anchor="middle"
        size={15}
        fill={t.a}
        mono
        weight={700}
      >
        {line}
      </SvgText>
      <SvgText x={394} y={122} anchor="middle" size={9} fill={INK} mono>
        open in editor
      </SvgText>
      <Box
        x={302}
        y={176}
        w={154}
        h={52}
        fill={CARD}
        stroke={t.c + "88"}
        rx={10}
      />
      <CheckDot x={322} y={196} color={t.c} r={8} />
      <SvgText x={338} y={200} size={9.5} fill={INK} mono>
        {cause}
      </SvgText>
      <SvgText x={322} y={218} size={8.5} fill={MUTED} mono>
        reproduce · isolate · fix
      </SvgText>
    </g>
  );
};

const networkInspector: Render = (l, t) => {
  const [request = "", headers = "", status = "", payload = ""] = l;
  return (
    <g>
      <Window
        x={20}
        y={30}
        w={440}
        h={210}
        title="Network"
        color={t.a}
        fill="#111424"
      >
        <rect x={0} y={25} width={166} height={185} fill={CARD} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x={8}
              y={40 + i * 34}
              width={150}
              height={26}
              rx={6}
              fill={i === 0 ? t.soft : "none"}
            />
            <SvgText
              x={18}
              y={57 + i * 34}
              size={8.5}
              fill={i === 0 ? t.a : MUTED}
              mono
            >
              {i === 0
                ? request
                : `GET /api/v1/${["tasks", "profile", "config"][i - 1]}`}
            </SvgText>
            <SvgText
              x={150}
              y={57 + i * 34}
              size={8}
              fill={i === 0 ? t.c : MUTED}
              anchor="end"
              mono
            >
              {i === 0 ? status : "200"}
            </SvgText>
          </g>
        ))}
        <SvgText x={184} y={52} size={9.5} fill={t.a} mono>
          {headers}
        </SvgText>
        <CodeBars
          x={184}
          y={64}
          widths={[196, 148, 172, 122]}
          color={t.a}
          gap={13}
        />
        <line x1={182} y1={124} x2={420} y2={124} stroke={LINE} />
        <SvgText x={184} y={148} size={9.5} fill={t.c} mono>
          {payload}
        </SvgText>
        <SvgText x={184} y={170} size={9} fill={MUTED} mono>
          {'{ "id": 42, "done": false }'}
        </SvgText>
        <Chip
          x={184}
          y={184}
          label="request → headers → body"
          color={t.b}
          size={8.5}
        />
      </Window>
    </g>
  );
};

const testRunner: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["describe()", "it()", "expect()", "PASS"];
  return (
    <g>
      <Window x={36} y={34} w={318} h={200} title="jest" color={t.a}>
        {labels.slice(0, 3).map((item, i) => (
          <g key={item}>
            <SvgText
              x={20 + i * 18}
              y={58 + i * 34}
              size={10}
              fill={[t.a, t.b, t.c][i]}
              mono
            >
              {item}
            </SvgText>
            <CodeBars
              x={38 + i * 18}
              y={66 + i * 34}
              widths={[112 - i * 14, 76]}
              color={[t.a, t.b, t.c][i]}
              gap={11}
            />
          </g>
        ))}
        <CheckDot x={26} y={158} color={t.c} r={9} />
        <SvgText x={44} y={162} size={10.5} fill={INK} mono>
          {labels[3]}
        </SvgText>
        <SvgText x={120} y={162} size={9} fill={MUTED} mono>
          4 tests · 0 failed
        </SvgText>
      </Window>
      <Arrow x1={358} y1={134} x2={396} y2={134} color={t.c} />
      <CheckDot x={424} y={134} color={t.c} r={22} />
      <SvgText x={420} y={60} anchor="middle" size={9} fill={MUTED} mono>
        deterministic
      </SvgText>
    </g>
  );
};

const componentTest: Render = (l, t) => {
  const labels =
    l.length >= 4
      ? l.slice(0, 4)
      : ["render()", "fireEvent", "getByRole", "PASS"];
  return (
    <g>
      <Phone x={36} y={30} w={112} h={200} color={t.a} />
      <g transform="translate(36 30)">
        <rect x={10} y={24} width={92} height={160} rx={8} fill={CARD} />
        <rect
          x={18}
          y={42}
          width={76}
          height={22}
          rx={6}
          fill={t.soft}
          stroke={t.a}
        />
        <SvgText x={56} y={57} anchor="middle" size={8.5} fill={t.a} mono>
          Add task
        </SvgText>
        <circle
          cx={56}
          cy={96}
          r={15}
          fill="none"
          stroke={t.c}
          strokeDasharray="4 4"
        />
        <path
          d="M50 96 L54 100 L63 91"
          fill="none"
          stroke={t.c}
          strokeWidth="1.8"
        />
      </g>
      <Arrow x1={160} y1={126} x2={198} y2={126} color={t.c} />
      <Window x={202} y={38} w={252} h={190} title="component test" color={t.b}>
        {labels.slice(0, 3).map((item, i) => (
          <g key={item}>
            <rect
              x={14}
              y={40 + i * 34}
              width={224}
              height={24}
              rx={6}
              fill={CARD}
              stroke={LINE}
            />
            <SvgText
              x={24}
              y={56 + i * 34}
              size={9.5}
              fill={[t.a, t.b, t.c][i]}
              mono
            >
              {item}
            </SvgText>
          </g>
        ))}
        <CheckDot x={28} y={160} color={t.c} r={9} />
        <SvgText x={46} y={164} size={10.5} fill={INK} mono>
          {labels[3]} · accessible name found
        </SvgText>
      </Window>
    </g>
  );
};

const renderProfiler: Render = (l, t, spec) => {
  const labels =
    l.length >= 4
      ? l.slice(0, 4)
      : ["render 1", "render 2", "memo", "commit ms"];
  const variant = spec.variant ?? 0;
  const bars =
    variant === 1 ? [22, 34, 28, 76, 40, 30, 26] : [34, 74, 26, 18, 12, 10];
  return (
    <g>
      <Box
        x={24}
        y={38}
        w={286}
        h={194}
        fill={CARD}
        stroke={t.a + "88"}
        rx={13}
      />
      <SvgText x={42} y={98} size={11} fill={t.b} mono>
        {variant === 1 ? "memory" : "render timeline"}
      </SvgText>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={44 + i * 35}
          y={200 - h}
          width={22}
          height={h}
          rx={4}
          fill={i === 3 && variant === 1 ? "#ff8fa3" : i === 1 ? t.a : t.b}
          opacity={i === 1 || (i === 3 && variant === 1) ? 0.95 : 0.55}
        />
      ))}
      <path d="M40 206 H294" stroke={LINE} />
      <Chip
        x={44}
        y={48}
        label={variant === 2 ? labels[0] : labels[0]}
        color={t.a}
        size={8.5}
      />
      <Chip x={44} y={206} label={labels[1]} color={t.b} size={8} />
      <Box x={326} y={62} w={132} h={68} fill={t.soft} stroke={t.a} rx={11} />
      <CheckDot x={346} y={86} color={t.c} r={8} />
      <SvgText x={362} y={90} size={10} fill={INK} mono>
        {labels[2]}
      </SvgText>
      <CodeBars x={342} y={102} widths={[84, 58]} color={t.a} gap={10} />
      <Chip x={326} y={150} label={labels[3]} color={t.c} size={9} />
      <SvgText x={392} y={206} anchor="middle" size={9} fill={MUTED} mono>
        {variant === 2
          ? "release build budget"
          : variant === 1
            ? "baseline vs spike"
            : "measure before optimizing"}
      </SvgText>
    </g>
  );
};

const e2eFlow: Render = (l, t, spec) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["launch", "tap", "assert", "PASS"];
  return (
    <g>
      <Phone x={30} y={34} w={116} h={198} color={t.a} />
      <g transform="translate(30 34)">
        <rect x={10} y={24} width={96} height={158} rx={8} fill={CARD} />
        <rect
          x={18}
          y={42}
          width={80}
          height={24}
          rx={6}
          fill={t.soft}
          stroke={t.a}
        />
        <SvgText x={58} y={58} anchor="middle" size={8.5} fill={t.a} mono>
          {spec.variant === 1 ? labels[1] : labels[1]}
        </SvgText>
        <rect
          x={24}
          y={88}
          width={68}
          height={22}
          rx={6}
          fill={t.c + "44"}
          stroke={t.c}
        />
        <circle
          cx={100}
          cy={158}
          r={8}
          fill="none"
          stroke={t.c}
          strokeWidth="1.6"
        />
        <circle cx={100} cy={158} r={3} fill={t.c} />
      </g>
      <Curve
        d="M114 190 C142 230 186 224 190 164"
        color={t.c}
        dashed
        end={[190, 160]}
      />
      <Box
        x={184}
        y={36}
        w={270}
        h={198}
        fill={CARD}
        stroke={t.b + "88"}
        rx={13}
      />
      <SvgText x={202} y={62} size={10} fill={t.b} mono>
        {spec.variant === 1 ? "Maestro flow" : "critical user journey"}
      </SvgText>
      {labels.map((item, i) => (
        <g key={i}>
          <circle
            cx={210}
            cy={88 + i * 34}
            r={10}
            fill={i === 3 ? t.c : t.soft}
            stroke={i === 3 ? t.c : t.a}
          />
          <SvgText
            x={210}
            y={92 + i * 34}
            anchor="middle"
            size={8.5}
            fill={i === 3 ? "#10121f" : t.a}
            mono
          >
            {i + 1}
          </SvgText>
          <SvgText x={230} y={92 + i * 34} size={10} fill={INK} mono>
            {item}
          </SvgText>
          {i < 3 && (
            <line
              x1={210}
              y1={99 + i * 34}
              x2={210}
              y2={113 + i * 34}
              stroke={t.a}
              strokeDasharray="3 3"
            />
          )}
        </g>
      ))}
      <CheckDot x={410} y={72} color={t.c} r={11} />
    </g>
  );
};

const lintCheck: Render = (l, t) => {
  const [tsc = "", eslint = "", ok = "", ci = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={40}
        w={198}
        h={150}
        fill={CARD}
        stroke={t.a + "88"}
        rx={12}
      />
      <SvgText x={42} y={68} size={11} fill={t.a} mono weight={700}>
        {tsc}
      </SvgText>
      <CodeBars
        x={42}
        y={84}
        widths={[128, 96, 142, 78]}
        color={t.a}
        gap={13}
      />
      <Box
        x={258}
        y={40}
        w={198}
        h={150}
        fill={CARD}
        stroke={t.b + "88"}
        rx={12}
      />
      <SvgText x={276} y={68} size={11} fill={t.b} mono weight={700}>
        {eslint}
      </SvgText>
      <CodeBars
        x={276}
        y={84}
        widths={[118, 142, 84, 110]}
        color={t.b}
        gap={13}
      />
      <CheckDot x={356} y={222} color={t.c} r={14} />
      <SvgText x={378} y={226} size={10.5} fill={INK} mono>
        {ok}
      </SvgText>
      <Arrow x1={240} y1={148} x2={256} y2={148} color={t.c} dashed />
      <Chip x={32} y={204} label={ci} color={t.c} size={9.5} />
      <Arrow x1={118} y1={220} x2={334} y2={220} color={t.c} dashed />
    </g>
  );
};

const mockTimer: Render = (l, t) => {
  const labels =
    l.length >= 4
      ? l.slice(0, 4)
      : ["jest.fn()", "fake timers", "advance(300)", "await"];
  return (
    <g>
      <Window x={22} y={36} w={264} h={194} title="async.test.ts" color={t.a}>
        {labels.slice(0, 3).map((item, i) => (
          <g key={item}>
            <SvgText
              x={20}
              y={62 + i * 32}
              size={9.5}
              fill={[t.b, t.a, t.c][i]}
              mono
            >
              {item}
            </SvgText>
            <CodeBars
              x={22}
              y={70 + i * 32}
              widths={[158, 110, 132]}
              color={[t.b, t.a, t.c][i]}
              gap={11}
            />
          </g>
        ))}
        <Chip x={20} y={148} label={labels[3]} color={t.c} size={9.5} />
        <CheckDot x={236} y={160} color={t.c} r={8} />
      </Window>
      <circle
        cx={366}
        cy={88}
        r={34}
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2"
      />
      <path
        d="M366 64 V88 L384 100"
        fill="none"
        stroke={t.a}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={366}
          y1={52}
          x2={366}
          y2={58}
          stroke={t.a}
          transform={`rotate(${i * 90} 366 88)`}
        />
      ))}
      <Chip x={328} y={142} label="0 ms real wait" color={t.c} size={9} />
      <Curve
        d="M398 120 C428 140 426 188 392 202 C370 210 352 198 344 182"
        color={t.c}
        dashed
        end={[344, 180]}
      />
      <Chip
        x={366}
        y={222}
        label="flush microtasks"
        color={t.b}
        center
        size={8.5}
      />
    </g>
  );
};

const deviceMatrix: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["small", "mid", "tablet", "Android 14"];
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box
            x={24 + i * 120}
            y={52}
            w={i === 2 ? 128 : 98}
            h={i === 2 ? 122 : 156}
            fill={CARD}
            stroke={t.a + "88"}
            rx={i === 2 ? 11 : 14}
          />
          <rect
            x={36 + i * 120}
            y={68}
            width={(i === 2 ? 128 : 98) - 24}
            height={i === 2 ? 64 : 88}
            rx={6}
            fill={t.soft}
            stroke={t.a + "55"}
          />
          <CodeBars
            x={42 + i * 120}
            y={i === 2 ? 144 : 168}
            widths={[i === 2 ? 70 : 50, i === 2 ? 44 : 38]}
            color={t.a}
            gap={11}
          />
          <SvgText
            x={(i === 2 ? 88 : 73) + i * 120}
            y={i === 2 ? 194 : 194}
            anchor="middle"
            size={9}
            fill={MUTED}
            mono
          >
            {labels[i]}
          </SvgText>
        </g>
      ))}
      <Box
        x={336}
        y={52}
        w={120}
        h={156}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={14}
      />
      <SvgText x={396} y={80} anchor="middle" size={10} fill={t.b} mono>
        {labels[3]}
      </SvgText>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <CheckDot x={356} y={102 + i * 26} color={t.c} r={7} />
          <SvgText x={370} y={106 + i * 26} size={8.5} fill={INK} mono>
            smoke {i + 1}
          </SvgText>
        </g>
      ))}
      <SvgText x={240} y={40} anchor="middle" size={9.5} fill={MUTED} mono>
        release regression · device matrix
      </SvgText>
      <SvgText x={240} y={238} anchor="middle" size={9.5} fill={MUTED} mono>
        every critical flow checked before shipping
      </SvgText>
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Build, release and career                                         */
/* ---------------------------------------------------------------- */
const appConfigFile: Render = (l, t, spec) => {
  const [a = "", b = "", c = "", d = ""] = l;
  const variant = spec.variant ?? 0;
  return (
    <g>
      <Window x={22} y={34} w={232} h={200} title="app.json" color={t.a}>
        {[a, b, c, d].map((item, i) => (
          <g key={i}>
            <rect
              x={16}
              y={42 + i * 34}
              width={200}
              height={24}
              rx={6}
              fill={i === 0 ? t.soft : CARD}
              stroke={i === 0 ? t.a : LINE}
            />
            <SvgText
              x={26}
              y={58 + i * 34}
              size={9.5}
              fill={i === 0 ? t.a : INK}
              mono
            >
              {i === 0
                ? `"${item}": {`
                : i === 3
                  ? `  "${item}"`
                  : `  "${item}": ...`}
            </SvgText>
          </g>
        ))}
      </Window>
      <Arrow x1={262} y1={134} x2={300} y2={134} color={t.c} />
      <Box
        x={304}
        y={64}
        w={154}
        h={140}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={12}
      />
      {variant === 0 && (
        <>
          <rect
            x={346}
            y={80}
            width={70}
            height={70}
            rx={16}
            fill={t.soft}
            stroke={t.a}
            strokeWidth="2"
          />
          <path
            d="M366 116 H396 M381 100 V132"
            stroke={t.a}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <SvgText x={381} y={178} anchor="middle" size={9} fill={MUTED} mono>
            config → build
          </SvgText>
        </>
      )}
      {variant === 1 && (
        <>
          <Chip x={322} y={80} label="com.acme.tasks" color={t.a} size={9} />
          <SvgText
            x={382}
            y={126}
            anchor="middle"
            size={17}
            fill={t.c}
            mono
            weight={700}
          >
            v1.4.0
          </SvgText>
          <SvgText x={382} y={150} anchor="middle" size={9} fill={MUTED} mono>
            unique applicationId
          </SvgText>
          <SvgText x={382} y={180} anchor="middle" size={9.5} fill={INK} mono>
            versionCode 14
          </SvgText>
        </>
      )}
      {variant === 2 && (
        <>
          <rect
            x={324}
            y={80}
            width={44}
            height={44}
            rx={11}
            fill={t.soft}
            stroke={t.a}
          />
          <rect
            x={376}
            y={80}
            width={64}
            height={44}
            rx={11}
            fill={t.a + "26"}
            stroke={t.a}
          />
          <circle cx={408} cy={102} r={10} fill={t.c} />
          <SvgText x={382} y={150} anchor="middle" size={9} fill={MUTED} mono>
            icon · splash · adaptive
          </SvgText>
          <CodeBars x={340} y={166} widths={[78, 58]} color={t.a} gap={11} />
        </>
      )}
      <SvgText x={240} y={250} anchor="middle" size={9} fill={MUTED} mono>
        app config drives native project generation
      </SvgText>
    </g>
  );
};

const signingKey: Render = (l, t) => {
  const [store = "", alias = "", sha = "", creds = ""] = l;
  return (
    <g>
      <Box
        x={28}
        y={50}
        w={174}
        h={170}
        fill={CARD}
        stroke={t.a + "88"}
        rx={13}
      />
      <rect x={102} y={82} width={26} height={24} rx={6} fill={t.a} />
      <path
        d="M108 82 V72 C108 58 122 58 122 72 V82"
        fill="none"
        stroke={t.a}
        strokeWidth="3"
      />
      <circle
        cx={115}
        cy={130}
        r={34}
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2"
      />
      <circle
        cx={115}
        cy={130}
        r={15}
        fill="none"
        stroke={t.a}
        strokeWidth="2"
      />
      <SvgText
        x={115}
        y={196}
        anchor="middle"
        size={10.5}
        fill={t.a}
        mono
        weight={700}
      >
        {store}
      </SvgText>
      <Arrow x1={210} y1={134} x2={250} y2={134} color={t.b} />
      <Box
        x={254}
        y={62}
        w={202}
        h={146}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={12}
      />
      <Chip x={272} y={76} label={alias} color={t.b} size={9.5} />
      <SvgText x={272} y={124} size={9.5} fill={INK} mono>
        {sha}
      </SvgText>
      <CodeBars x={272} y={136} widths={[156, 122, 142]} color={t.b} gap={12} />
      <CheckDot x={282} y={186} color={t.c} r={8} />
      <SvgText x={298} y={190} size={9.5} fill={INK} mono>
        {creds}
      </SvgText>
      <SvgText x={426} y={214} anchor="end" size={8.5} fill={MUTED} mono>
        keep out of git
      </SvgText>
    </g>
  );
};

const cloudBuild: Render = (l, t) => {
  const [cmd = "", profile = "", queue = "", artifact = ""] = l;
  return (
    <g>
      <Window x={20} y={72} w={128} h={104} title="terminal" color={t.a}>
        <SvgText x={16} y={56} size={11} fill={t.c} mono>
          {cmd}
        </SvgText>
        <CodeBars x={16} y={68} widths={[74, 56]} color={t.a} gap={12} />
      </Window>
      <Arrow x1={152} y1={126} x2={188} y2={126} color={t.b} />
      <path
        d="M224 150 C218 174 236 186 260 186 C284 186 302 174 296 150 C308 138 300 122 284 122 C278 100 250 94 238 112 C218 108 204 126 214 140 C212 144 214 148 224 150 Z"
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2"
      />
      <SvgText
        x={256}
        y={144}
        anchor="middle"
        size={10.5}
        fill={t.a}
        mono
        weight={700}
      >
        EAS Build
      </SvgText>
      <Chip x={256} y={196} label={profile} color={t.b} center size={9} />
      <Arrow x1={302} y1={140} x2={336} y2={140} color={t.c} />
      <Box
        x={340}
        y={72}
        w={118}
        h={128}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={12}
      />
      <SvgText x={399} y={98} anchor="middle" size={9.5} fill={t.c} mono>
        {queue}
      </SvgText>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={356}
            y={112 + i * 24}
            width={86}
            height={15}
            rx={5}
            fill={CARD}
            stroke={LINE}
          />
          <rect
            x={356}
            y={112 + i * 24}
            width={i === 0 ? 58 : i === 1 ? 36 : 14}
            height={15}
            rx={5}
            fill={i === 2 ? t.c : t.a}
            opacity={i === 2 ? 0.8 : 0.5}
          />
        </g>
      ))}
      <Chip x={360} y={220} label={artifact} color={t.c} size={8.5} />
      <SvgText x={256} y={40} anchor="middle" size={9.5} fill={MUTED} mono>
        local command → managed build → signed artifact
      </SvgText>
    </g>
  );
};

const artifactApk: Render = (l, t) => {
  const [apk = "", aab = "", install = "", upload = ""] = l;
  return (
    <g>
      <Box
        x={24}
        y={62}
        w={138}
        h={124}
        fill={CARD}
        stroke={t.a + "88"}
        rx={13}
      />
      <rect
        x={48}
        y={86}
        width={40}
        height={48}
        rx={8}
        fill={t.soft}
        stroke={t.a}
        strokeWidth="2"
      />
      <path d="M56 104 H80 M68 92 V124" stroke={t.a} strokeWidth="2.4" />
      <SvgText x={112} y={104} size={11} fill={t.a} mono weight={700}>
        {apk}
      </SvgText>
      <CodeBars x={100} y={116} widths={[42, 28]} color={t.a} gap={10} />
      <SvgText x={93} y={164} anchor="middle" size={9} fill={MUTED} mono>
        install · test
      </SvgText>
      <Box
        x={190}
        y={62}
        w={138}
        h={124}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={13}
      />
      <rect
        x={214}
        y={86}
        width={40}
        height={48}
        rx={8}
        fill={t.b + "22"}
        stroke={t.b}
        strokeWidth="2"
      />
      <path d="M226 104 H242 M234 96 V112" stroke={t.b} strokeWidth="2.4" />
      <SvgText x={278} y={104} size={11} fill={t.b} mono weight={700}>
        {aab}
      </SvgText>
      <CodeBars x={266} y={116} widths={[42, 28]} color={t.b} gap={10} />
      <SvgText x={259} y={164} anchor="middle" size={9} fill={MUTED} mono>
        upload · Play
      </SvgText>
      <Arrow x1={166} y1={162} x2={316} y2={106} color={t.c} dashed />
      <Box
        x={350}
        y={52}
        w={106}
        h={96}
        fill={CARD}
        stroke={t.c + "88"}
        rx={12}
      />
      <CheckDot x={374} y={80} color={t.c} r={10} />
      <SvgText x={390} y={84} size={10} fill={INK} mono>
        {install}
      </SvgText>
      <CodeBars x={372} y={104} widths={[62, 42]} color={t.c} gap={11} />
      <Arrow x1={404} y1={150} x2={404} y2={182} color={t.b} />
      <Chip x={360} y={184} label={upload} color={t.b} size={9} />
      <SvgText x={240} y={236} anchor="middle" size={9.5} fill={MUTED} mono>
        same build · testable package · store artifact
      </SvgText>
    </g>
  );
};

const versionChannels: Render = (l, t) => {
  const [version = "", code = "", runtime = "", channel = ""] = l;
  return (
    <g>
      <Box x={28} y={70} w={144} h={118} fill={t.soft} stroke={t.a} rx={14} />
      <SvgText
        x={100}
        y={112}
        anchor="middle"
        size={22}
        fill={t.a}
        mono
        weight={750}
      >
        {version}
      </SvgText>
      <SvgText x={100} y={140} anchor="middle" size={9.5} fill={INK} mono>
        {code}
      </SvgText>
      <Chip x={56} y={152} label={runtime} color={t.c} center size={8.5} />
      <Arrow x1={178} y1={128} x2={220} y2={128} color={t.b} />
      <Box
        x={224}
        y={62}
        w={110}
        h={56}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={11}
      />
      <SvgText x={279} y={94} anchor="middle" size={10} fill={t.b} mono>
        {channel}
      </SvgText>
      <Box
        x={224}
        y={140}
        w={110}
        h={56}
        fill={CARD}
        stroke={t.c + "88"}
        rx={11}
      />
      <CheckDot x={244} y={168} color={t.c} r={8} />
      <SvgText x={260} y={172} size={9.5} fill={INK} mono>
        compatible
      </SvgText>
      <Arrow x1={338} y1={92} x2={370} y2={92} color={t.b} />
      <Arrow x1={338} y1={168} x2={370} y2={168} color={t.c} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={376 + i * 28}
            y={74 + (i % 2) * 70}
            width={20}
            height={36}
            rx={5}
            fill={i === 2 ? t.c + "44" : CARD2}
            stroke={i === 2 ? t.c : t.b}
          />
          <circle
            cx={386 + i * 28}
            cy={106 + (i % 2) * 70}
            r={3}
            fill={i === 2 ? t.c : MUTED}
          />
        </g>
      ))}
      <SvgText x={240} y={232} anchor="middle" size={9.5} fill={MUTED} mono>
        native versionCode · OTA runtimeVersion · channel
      </SvgText>
    </g>
  );
};

const storeRelease: Render = (l, t) => {
  const stages =
    l.length >= 4
      ? l.slice(0, 4)
      : ["internal", "closed", "open", "production"];
  const colors = [t.b, t.a, t.c, "#ffd166"];
  return (
    <g>
      {stages.map((stage, i) => (
        <g key={i}>
          <Box
            x={20 + i * 113}
            y={72}
            w={98}
            h={122}
            fill={i === 3 ? t.soft : CARD}
            stroke={colors[i] + "99"}
            rx={12}
          />
          <circle
            cx={69 + i * 113}
            cy={106}
            r={20}
            fill={colors[i] + "22"}
            stroke={colors[i]}
            strokeWidth="2"
          />
          <SvgText
            x={69 + i * 113}
            y={110}
            anchor="middle"
            size={10}
            fill={colors[i]}
            mono
            weight={700}
          >
            {i + 1}
          </SvgText>
          <SvgText
            x={69 + i * 113}
            y={150}
            anchor="middle"
            size={10}
            fill={INK}
            mono
          >
            {stage}
          </SvgText>
          {[0, 1, 2, 3].map((j) => (
            <circle
              key={j}
              cx={52 + j * 11 + i * 113}
              cy={170}
              r={3}
              fill={j < i + 1 ? colors[i] : LINE}
            />
          ))}
          {i < 3 && (
            <Arrow
              x1={120 + i * 113}
              y1={132}
              x2={131 + i * 113}
              y2={132}
              color={colors[i]}
            />
          )}
        </g>
      ))}
      <SvgText x={240} y={38} anchor="middle" size={10} fill={MUTED} mono>
        smaller audience → safer rollout
      </SvgText>
      <Chip
        x={240}
        y={212}
        label="internal → closed → open → live"
        color={t.c}
        center
        size={9}
      />
    </g>
  );
};

const ciPipeline: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["lint", "test", "build", "deploy"];
  return (
    <g>
      <path
        d="M38 136 H442"
        stroke={t.a + "77"}
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      {labels.map((item, i) => (
        <g key={item}>
          <circle
            cx={78 + i * 108}
            cy={136}
            r={30}
            fill={i === 3 ? t.soft : CARD}
            stroke={i === 3 ? t.c : t.a}
            strokeWidth="2"
          />
          <CheckDot
            x={78 + i * 108}
            y={136}
            color={i === 3 ? t.c : t.a}
            r={13}
          />
          <SvgText
            x={78 + i * 108}
            y={192}
            anchor="middle"
            size={10}
            fill={INK}
            mono
          >
            {item}
          </SvgText>
          {i < 3 && (
            <Arrow
              x1={110 + i * 108}
              y1={136}
              x2={134 + i * 108}
              y2={136}
              color={t.c}
            />
          )}
        </g>
      ))}
      <Chip
        x={240}
        y={52}
        label="on every pull request"
        color={t.a}
        center
        size={9.5}
      />
      <SvgText x={240} y={242} anchor="middle" size={9.5} fill={MUTED} mono>
        deterministic pipeline · artifacts + checks
      </SvgText>
    </g>
  );
};

const crashSignal: Render = (l, t) => {
  const [crash = "", trace = "", release = "", alert = ""] = l;
  return (
    <g>
      <Phone x={28} y={40} w={104} h={184} color="#ff8fa3" />
      <g transform="translate(28 40)">
        <rect
          x={10}
          y={24}
          width={84}
          height={148}
          rx={8}
          fill="#1a1120"
          stroke="#ff8fa355"
        />
        <path
          d="M52 62 L38 96 H52 L44 128 L70 88 H55 L64 62 Z"
          fill="#ff8fa3"
        />
      </g>
      <Chip x={32} y={208} label={crash} color="#ff8fa3" size={8.5} />
      <Arrow x1={140} y1={130} x2={178} y2={130} color="#ff8fa3" />
      <Window
        x={182}
        y={62}
        w={148}
        h={136}
        title="crash report"
        color="#ff8fa3"
      >
        <SvgText x={16} y={54} size={9.5} fill="#ff8fa3" mono weight={700}>
          {trace}
        </SvgText>
        <CodeBars
          x={16}
          y={68}
          widths={[104, 78, 114, 62]}
          color="#ff8fa3"
          gap={13}
        />
      </Window>
      <Arrow x1={334} y1={130} x2={364} y2={130} color={t.a} />
      <Box x={366} y={86} w={90} h={88} fill={t.soft} stroke={t.a} rx={11} />
      <SvgText x={411} y={118} anchor="middle" size={9.5} fill={t.a} mono>
        {release}
      </SvgText>
      <CheckDot x={411} y={142} color={t.c} r={9} />
      <path
        d="M366 202 C330 238 196 238 152 218"
        fill="none"
        stroke={t.c}
        strokeDasharray="4 4"
      />
      <Chip x={220} y={212} label={alert} color={t.c} size={9} />
    </g>
  );
};

const releaseTracks: Render = (l, t) => {
  const labels =
    l.length >= 4
      ? l.slice(0, 4)
      : ["tracks", "data safety", "privacy", "rollout"];
  return (
    <g>
      <Box
        x={24}
        y={38}
        w={432}
        h={194}
        fill={CARD}
        stroke={t.a + "88"}
        rx={14}
      />
      <SvgText x={44} y={66} size={10} fill={t.a} mono>
        release channels
      </SvgText>
      {labels.map((item, i) => (
        <g key={item}>
          <circle cx={54} cy={98 + i * 34} r={7} fill={i === 3 ? t.c : t.a} />
          <SvgText x={72} y={102 + i * 34} size={9.5} fill={INK} mono>
            {item}
          </SvgText>
          <rect
            x={210}
            y={92 + i * 34}
            width={220}
            height={12}
            rx={6}
            fill={TERM}
            stroke={LINE}
          />
          <rect
            x={210}
            y={92 + i * 34}
            width={[168, 182, 142, 96][i]}
            height={12}
            rx={6}
            fill={i === 3 ? t.c : t.a}
            opacity={i === 3 ? 0.8 : 0.42 + i * 0.08}
          />
          <CheckDot x={432} y={98 + i * 34} color={t.c} r={6} />
        </g>
      ))}
      <SvgText x={240} y={218} anchor="middle" size={9} fill={MUTED} mono>
        privacy declarations match runtime behavior
      </SvgText>
    </g>
  );
};

const updateRollback: Render = (l, t) => {
  const [update = "", promote = "", rollback = "", republish = ""] = l;
  return (
    <g>
      <Phone x={194} y={34} w={116} h={196} color={t.a} />
      <g transform="translate(194 34)">
        <rect x={10} y={24} width={96} height={156} rx={8} fill={CARD} />
        <rect
          x={20}
          y={48}
          width={76}
          height={24}
          rx={6}
          fill={t.soft}
          stroke={t.a}
        />
        <SvgText x={58} y={64} anchor="middle" size={8.5} fill={t.a} mono>
          v1.5
        </SvgText>
        <CodeBars x={22} y={90} widths={[64, 48, 58]} color={t.a} gap={12} />
      </g>
      <Chip x={30} y={64} label={update} color={t.c} size={9.5} />
      <Arrow x1={118} y1={92} x2={184} y2={86} color={t.c} />
      <Chip x={30} y={130} label={promote} color={t.a} size={9.5} />
      <Arrow x1={184} y1={156} x2={118} y2={162} color="#ffd166" />
      <Chip x={330} y={70} label={rollback} color="#ffd166" size={9.5} />
      <Curve
        d="M334 96 C342 150 310 194 262 204"
        color="#ffd166"
        dashed
        end={[260, 204]}
      />
      <Chip x={330} y={154} label={republish} color={t.b} size={9.5} />
      <Curve
        d="M330 180 C304 218 214 234 172 206"
        color={t.b}
        dashed
        end={[172, 206]}
      />
      <CheckDot x={404} y={216} color={t.c} r={11} />
      <SvgText x={240} y={252} anchor="middle" size={9.5} fill={MUTED} mono>
        promote deliberately · rollback fast · republish fixed build
      </SvgText>
    </g>
  );
};

const nativeBridge: Render = (l, t) => {
  const labels =
    l.length >= 4 ? l.slice(0, 4) : ["JS", "bridge", "native", "modules"];
  return (
    <g>
      <Box
        x={24}
        y={48}
        w={174}
        h={168}
        fill={CARD}
        stroke={t.b + "99"}
        rx={13}
      />
      <SvgText
        x={111}
        y={76}
        anchor="middle"
        size={10}
        fill={t.b}
        mono
        weight={700}
      >
        JavaScript · {labels[0]}
      </SvgText>
      <CodeBars
        x={50}
        y={96}
        widths={[112, 86, 124, 70]}
        color={t.b}
        gap={16}
      />
      <Box
        x={282}
        y={48}
        w={174}
        h={168}
        fill={CARD}
        stroke={t.a + "99"}
        rx={13}
      />
      <SvgText
        x={369}
        y={76}
        anchor="middle"
        size={10}
        fill={t.a}
        mono
        weight={700}
      >
        {labels[2]}
      </SvgText>
      <path
        d="M318 110 C354 94 386 98 406 124 M406 124 V98 M406 124 H386"
        fill="none"
        stroke={t.a}
        strokeWidth="2"
      />
      <path
        d="M354 156 H318 M330 142 V176 M330 142 L318 154 M330 176 L318 164"
        fill="none"
        stroke={t.c}
        strokeWidth="2"
      />
      <rect
        x={198}
        y={102}
        width={84}
        height={38}
        rx={19}
        fill={t.soft}
        stroke={t.c}
        strokeWidth="1.8"
      />
      <SvgText x={240} y={126} anchor="middle" size={9.5} fill={t.c} mono>
        {labels[1]}
      </SvgText>
      <Chip x={48} y={196} label={labels[3]} color={t.b} size={9} />
      <Chip x={304} y={196} label="lifecycle" color={t.a} size={9} />
      <SvgText x={240} y={244} anchor="middle" size={9} fill={MUTED} mono>
        typed boundary · synchronous or async calls
      </SvgText>
    </g>
  );
};

const complianceCheck: Render = (l, t) => {
  const labels =
    l.length >= 4
      ? l.slice(0, 4)
      : ["data safety", "permissions", "target SDK", "staged rollout"];
  return (
    <g>
      <Box
        x={54}
        y={26}
        w={252}
        h={218}
        fill={CARD}
        stroke={t.a + "88"}
        rx={14}
      />
      <rect
        x={132}
        y={16}
        width={96}
        height={22}
        rx={11}
        fill={CARD2}
        stroke={t.a}
      />
      <SvgText x={180} y={31} anchor="middle" size={9} fill={t.a} mono>
        Play checklist
      </SvgText>
      {labels.map((item, i) => (
        <g key={item}>
          <CheckDot x={88} y={74 + i * 40} color={t.c} r={9} />
          <SvgText x={108} y={78 + i * 40} size={10} fill={INK} mono>
            {item}
          </SvgText>
          <line
            x1={106}
            y1={88 + i * 40}
            x2={278}
            y2={88 + i * 40}
            stroke={LINE}
            strokeDasharray="3 4"
          />
        </g>
      ))}
      <Arrow x1={312} y1={134} x2={346} y2={134} color={t.c} />
      <path
        d="M392 80 L446 102 V140 C446 176 422 200 392 212 C362 200 338 176 338 140 V102 Z"
        fill={t.soft}
        stroke={t.c}
        strokeWidth="2"
      />
      <CheckDot x={392} y={138} color={t.c} r={16} />
      <SvgText x={392} y={186} anchor="middle" size={9} fill={t.c} mono>
        release ready
      </SvgText>
    </g>
  );
};

const gradleTasks: Render = (l, t) => {
  const labels =
    l.length >= 4
      ? l.slice(0, 4)
      : ["gradlew", "assembleDebug", "logcat", "variant"];
  return (
    <g>
      <Window x={24} y={34} w={286} h={200} title="Android build" color={t.a}>
        {labels.slice(0, 2).map((item, i) => (
          <g key={item}>
            <SvgText
              x={18}
              y={58 + i * 36}
              size={11}
              fill={i === 0 ? t.c : t.a}
              mono
            >
              {i === 0 ? `PS> .\\${item}` : `   ${item}`}
            </SvgText>
            <CodeBars
              x={20}
              y={68 + i * 36}
              widths={[144, 108, 128]}
              color={i === 0 ? t.c : t.a}
              gap={11}
            />
          </g>
        ))}
        <CheckDot x={26} y={156} color={t.c} r={8} />
        <SvgText x={42} y={160} size={9.5} fill={INK} mono>
          BUILD SUCCESSFUL
        </SvgText>
        <Chip x={18} y={176} label={labels[3]} color={t.b} size={8.5} />
      </Window>
      <Arrow x1={314} y1={132} x2={344} y2={132} color={t.c} />
      <Box
        x={348}
        y={62}
        w={110}
        h={142}
        fill={CARD2}
        stroke={t.c + "88"}
        rx={12}
      />
      <SvgText x={403} y={88} anchor="middle" size={10} fill={t.c} mono>
        {labels[2]}
      </SvgText>
      <CodeBars
        x={366}
        y={104}
        widths={[72, 58, 68, 46, 62]}
        color={t.c}
        gap={13}
      />
      <SvgText x={403} y={190} anchor="middle" size={8.5} fill={MUTED} mono>
        device logs
      </SvgText>
    </g>
  );
};

const portfolioCard: Render = (l, t) => {
  const [readme = "", demo = "", tradeoffs = "", interview = ""] = l;
  return (
    <g>
      <Box
        x={22}
        y={34}
        w={196}
        h={196}
        fill={CARD}
        stroke={t.a + "88"}
        rx={13}
      />
      <rect
        x={38}
        y={50}
        width={164}
        height={12}
        rx={6}
        fill={t.a}
        opacity=".8"
      />
      <SvgText x={40} y={86} size={10.5} fill={t.a} mono weight={700}>
        {readme}
      </SvgText>
      <CodeBars
        x={40}
        y={100}
        widths={[132, 102, 144, 78]}
        color={t.a}
        gap={13}
      />
      <rect
        x={40}
        y={166}
        width={86}
        height={42}
        rx={9}
        fill={t.soft}
        stroke={t.a}
      />
      <circle cx={83} cy={187} r={12} fill={t.a + "33"} stroke={t.a} />
      <path d="M79 181 L91 187 L79 193 Z" fill={t.a} />
      <SvgText x={136} y={192} size={9} fill={INK} mono>
        {demo}
      </SvgText>
      <Arrow x1={224} y1={130} x2={254} y2={130} color={t.b} />
      <Box
        x={258}
        y={44}
        w={198}
        h={82}
        fill={CARD2}
        stroke={t.b + "88"}
        rx={12}
      />
      <path
        d="M276 78 L294 64 L312 78 L294 92 Z"
        fill="none"
        stroke={t.b}
        strokeWidth="1.8"
      />
      <path
        d="M276 64 V92 M294 56 V96 M312 64 V92"
        stroke={t.b}
        strokeWidth="1.4"
      />
      <SvgText x={326} y={72} size={9.5} fill={t.b} mono>
        {tradeoffs}
      </SvgText>
      <SvgText x={326} y={90} size={8.5} fill={MUTED} mono>
        why this design?
      </SvgText>
      <Box
        x={258}
        y={144}
        w={198}
        h={86}
        fill={t.soft}
        stroke={t.c + "88"}
        rx={12}
      />
      <rect
        x={272}
        y={160}
        width={80}
        height={22}
        rx={11}
        fill={t.c + "33"}
        stroke={t.c}
      />
      <SvgText x={312} y={175} anchor="middle" size={8.5} fill={t.c} mono>
        {interview}
      </SvgText>
      <rect
        x={348}
        y={190}
        width={86}
        height={22}
        rx={11}
        fill={t.b + "33"}
        stroke={t.b}
      />
      <SvgText x={391} y={205} anchor="middle" size={8.5} fill={t.b} mono>
        evidence
      </SvgText>
      <CheckDot x={416} y={62} color={t.c} r={10} />
    </g>
  );
};

/* ---------------------------------------------------------------- */
/* Export renderer                                                   */
/* ---------------------------------------------------------------- */
export function OutlineScene({
  spec,
  label,
  className = "scene lessonCover lessonIllustration",
  decorative = false,
}: {
  spec: OutlineSpec;
  label: string;
  className?: string;
  decorative?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const t = TONES[spec.accent];
  const render = SCENES[spec.kind];
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": `${label} illustration` };
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      data-illustration="outline"
      data-illustration-kind={spec.kind}
      {...a11y}
    >
      {!decorative && <title>{`${label} illustration`}</title>}
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.bg1} />
          <stop offset="1" stopColor={t.bg2} />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.82" cy="0.12" r="0.8">
          <stop offset="0" stopColor={t.a} stopOpacity="0.26" />
          <stop offset="0.55" stopColor={t.a} stopOpacity="0.05" />
          <stop offset="1" stopColor={t.a} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#bg-${id})`} />
      <rect width={W} height={H} fill={`url(#glow-${id})`} />
      <Plate w={W} h={H} tone={t.a} />
      <g className="diagramSubject">{render(spec.labels, t, spec)}</g>
      <rect
        x="0.75"
        y="0.75"
        width={W - 1.5}
        height={H - 1.5}
        rx="2"
        fill="none"
        stroke={t.a}
        strokeOpacity="0.18"
      />
    </svg>
  );
}

const SCENES: Record<OutlineKind, Render> = {
  hookPipeline,
  providerTree,
  refBox,
  reducerFlow,
  treeDiff,
  shield,
  memoCache,
  keyedSlots,
  keyboardLayout,
  mediaAssets: mediaAssets(0),
  platformCompare,
  scrollSelect,
  modalStack,
  componentGallery,
  windowedList,
  a11yFocus,
  formFlow,
  tokenGrid,
  zLayers,
  scaleType,
  themeSplit,
  rtlFlow,
  touchTarget,
  responsiveFrames,
  fileRoutes,
  stackTabs,
  dynamicLink,
  routeGuard,
  storeBox,
  selectorFunnel,
  nestedRoutes,
  lifecycleLinks,
  route404,
  httpContract,
  envVars,
  httpMethods,
  authFlow,
  queryCache,
  formSchema,
  cancelTimeout,
  wsStream,
  uploadProgress,
  storagePicker,
  secureVault,
  dbSchema,
  dbQuery,
  dbIndex,
  persistCycle,
  connectivitySync,
  offlineSync,
  outboxQueue,
  permissions,
  cameraPicker,
  hapticWave,
  notificationStack,
  lifecycleRing,
  locationPin,
  fileSystem,
  backgroundTask,
  mediaPlayer,
  shareIntents,
  animCurve,
  gesturePad,
  workletThreads,
  featureFolders,
  serviceBridge,
  configFlow,
  layeredArch,
  threatModel,
  reviewDiff,
  devtoolsPanel,
  errorTrace,
  networkInspector,
  testRunner,
  componentTest,
  renderProfiler,
  e2eFlow,
  lintCheck,
  mockTimer,
  deviceMatrix,
  appConfigFile,
  signingKey,
  cloudBuild,
  artifactApk,
  versionChannels,
  storeRelease,
  ciPipeline,
  crashSignal,
  releaseTracks,
  updateRollback,
  nativeBridge,
  complianceCheck,
  gradleTasks,
  portfolioCard,
};
