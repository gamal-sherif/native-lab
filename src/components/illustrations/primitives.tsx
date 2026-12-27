import type { ReactNode } from "react";

export type AccentTone =
  | "purple"
  | "cyan"
  | "mint"
  | "amber"
  | "rose"
  | "blue";

export const TONES: Record<
  AccentTone,
  { a: string; b: string; c: string; bg1: string; bg2: string; soft: string }
> = {
  purple: {
    a: "#ad99ff",
    b: "#7c5cff",
    c: "#56e4c0",
    bg1: "#261f55",
    bg2: "#111326",
    soft: "#ad99ff22",
  },
  cyan: {
    a: "#65d8ff",
    b: "#3f9dff",
    c: "#ad99ff",
    bg1: "#123653",
    bg2: "#0f1526",
    soft: "#65d8ff22",
  },
  mint: {
    a: "#56e4c0",
    b: "#2bb596",
    c: "#ffd166",
    bg1: "#0f3b3c",
    bg2: "#101627",
    soft: "#56e4c022",
  },
  amber: {
    a: "#ffd166",
    b: "#f0a33c",
    c: "#ad99ff",
    bg1: "#432f19",
    bg2: "#191526",
    soft: "#ffd16622",
  },
  rose: {
    a: "#ff8fa3",
    b: "#e55c7a",
    c: "#65d8ff",
    bg1: "#421f35",
    bg2: "#171324",
    soft: "#ff8fa322",
  },
  blue: {
    a: "#8fb4ff",
    b: "#5d7bf0",
    c: "#56e4c0",
    bg1: "#1a2c5c",
    bg2: "#101326",
    soft: "#8fb4ff22",
  },
};

export const INK = "#f4f4fb";
export const MUTED = "#b3b6ce";
export const CARD = "#15182b";
export const CARD2 = "#1c2139";
export const LINE = "#3d4468";
export const TERM = "#0c0e19";

export function SvgText({
  x,
  y,
  children,
  size = 11,
  fill = INK,
  anchor = "start",
  mono = false,
  weight = 600,
  opacity = 1,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
  weight?: number;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      fontFamily={
        mono
          ? "'JetBrains Mono', Consolas, monospace"
          : "'Inter Variable', 'Inter', sans-serif"
      }
      fontWeight={weight}
      opacity={opacity}
    >
      {children}
    </text>
  );
}

export function Box({
  x,
  y,
  w,
  h,
  fill = CARD,
  stroke = LINE,
  rx = 10,
  sw = 1.5,
  dash,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
  rx?: number;
  sw?: number;
  dash?: string;
  opacity?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      fill={fill}
      stroke={stroke}
      strokeWidth={sw}
      strokeDasharray={dash}
      opacity={opacity}
    />
  );
}

export function chipWidth(label: string, size = 10) {
  return Math.min(190, Math.max(42, label.length * size * 0.62 + 20));
}

export function Chip({
  x,
  y,
  label,
  color,
  filled = false,
  size = 10,
  width,
  center = false,
  mono = true,
}: {
  x: number;
  y: number;
  label: string;
  color: string;
  filled?: boolean;
  size?: number;
  width?: number;
  center?: boolean;
  mono?: boolean;
}) {
  const w = width ?? chipWidth(label, size);
  const left = center ? x - w / 2 : x;
  return (
    <g>
      <rect
        x={left}
        y={y}
        width={w}
        height={size + 14}
        rx={(size + 14) / 2}
        fill={filled ? color : color + "1f"}
        stroke={color}
        strokeWidth="1.2"
      />
      <SvgText
        x={left + w / 2}
        y={y + size + 4}
        anchor="middle"
        mono={mono}
        size={size}
        fill={filled ? "#111326" : color}
        weight={700}
      >
        {label}
      </SvgText>
    </g>
  );
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = MUTED,
  dashed = false,
  width = 1.8,
  head = true,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dashed?: boolean;
  width?: number;
  head?: boolean;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * 8;
  const by = y2 - uy * 8;
  const px = -uy * 4;
  const py = ux * 4;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={head ? bx : x2}
        y2={head ? by : y2}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "5 5" : undefined}
      />
      {head && (
        <polygon
          points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`}
          fill={color}
        />
      )}
    </g>
  );
}

export function Curve({
  d,
  color = MUTED,
  dashed = false,
  width = 1.8,
  end,
}: {
  d: string;
  color?: string;
  dashed?: boolean;
  width?: number;
  end?: [number, number];
}) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "5 5" : undefined}
      />
      {end && <circle cx={end[0]} cy={end[1]} r={3.2} fill={color} />}
    </g>
  );
}

export function Window({
  x,
  y,
  w,
  h,
  title,
  color,
  children,
  bar = 25,
  fill = TERM,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  color: string;
  children?: ReactNode;
  bar?: number;
  fill?: string;
}) {
  return (
    <g>
      <Box x={x} y={y} w={w} h={h} fill={fill} stroke={color + "77"} rx={11} />
      <path
        d={`M${x + 11} ${y + bar} H${x + w - 11} M${x + 11} ${y + bar} V${y + h - 11} M${x + w - 11} ${y + bar} V${y + h - 11}`}
        stroke="none"
      />
      <rect
        x={x + 1}
        y={y + 1}
        width={w - 2}
        height={bar - 1}
        rx={10}
        fill={color + "14"}
      />
      <line
        x1={x + 1}
        y1={y + bar}
        x2={x + w - 1}
        y2={y + bar}
        stroke={color + "44"}
      />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={x + 15 + i * 11}
          cy={y + bar / 2 + 0.5}
          r="3"
          fill={["#ed747e", "#e5b95a", "#34b692"][i]}
        />
      ))}
      {title && (
        <SvgText x={x + 51} y={y + bar / 2 + 4} size={10} fill={MUTED} mono>
          {title}
        </SvgText>
      )}
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}

export function Phone({
  x,
  y,
  w = 104,
  h = 186,
  color,
  children,
  label,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  color: string;
  children?: ReactNode;
  label?: string;
}) {
  return (
    <g>
      <Box x={x - 6} y={y - 5} w={w + 12} h={h + 10} fill="#1b1f36" stroke={color + "66"} rx={17} />
      <Box x={x} y={y} w={w} h={h} fill="#0d1020" stroke="#495179" rx={12} />
      <rect
        x={x + w / 2 - 16}
        y={y + 7}
        width="32"
        height="4.5"
        rx="2.2"
        fill="#2d3354"
      />
      <rect
        x={x + w / 2 - 17}
        y={y + h - 8}
        width="34"
        height="3"
        rx="1.5"
        fill={color}
        opacity=".55"
      />
      {label && (
        <SvgText x={x + w / 2} y={y + h + 14} size={9.5} fill={MUTED} anchor="middle" mono>
          {label}
        </SvgText>
      )}
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}

export function CodeBars({
  x,
  y,
  widths,
  color,
  gap = 13,
  h = 5,
}: {
  x: number;
  y: number;
  widths: number[];
  color: string;
  gap?: number;
  h?: number;
}) {
  return (
    <g>
      {widths.map((w, i) => (
        <rect
          key={i}
          x={x + (i % 3) * 12}
          y={y + i * gap}
          width={w}
          height={h}
          rx={h / 2}
          fill={i % 3 === 0 ? color : i % 3 === 1 ? MUTED : "#6b7395"}
          opacity={i % 3 === 0 ? 0.9 : 0.6}
        />
      ))}
    </g>
  );
}

export function CheckDot({
  x,
  y,
  color,
  ok = true,
  r = 8,
}: {
  x: number;
  y: number;
  color: string;
  ok?: boolean;
  r?: number;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color + "22"} stroke={color} strokeWidth="1.4" />
      {ok ? (
        <path
          d={`M${x - r * 0.42} ${y} l${r * 0.3} ${r * 0.32} l${r * 0.56} ${-r * 0.64}`}
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d={`M${x - r * 0.36} ${y - r * 0.36} l${r * 0.72} ${r * 0.72} M${x + r * 0.36} ${y - r * 0.36} l${-r * 0.72} ${r * 0.72}`}
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}
