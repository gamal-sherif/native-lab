import { useId } from "react";
import { labData } from "../content/labData";
import { lessonPaths } from "../content/lessonPaths";
import { Plate } from "../components/illustrations/Plate";
type TraceProps = {
  id: string;
  step: number;
  sample?: number;
  ar?: boolean;
  custom?: string[];
};
const mint = "#6de5c0",
  violet = "#c1a8ff",
  peach = "#ffb284",
  ice = "#89d5ff";
function Value({
  value,
  x,
  y,
  limit,
  color,
}: {
  value: string;
  x: number;
  y: number;
  limit: number;
  color: string;
}) {
  const rows = Array.from(value).reduce<string[]>((acc, c, i) => {
    const k = Math.floor(i / limit);
    acc[k] = (acc[k] ?? "") + c;
    return acc;
  }, []);
  const visible = rows.slice(0, 3);
  return (
    <text
      textAnchor="middle"
      fill={color}
      fontSize="15"
      fontWeight="600"
      fontFamily="JetBrains Mono, monospace"
    >
      <title>{value}</title>
      {visible.map((row, i) => (
        <tspan key={i} x={x} y={y + 18 * (i - (visible.length - 1) / 2)}>
          {i === 2 && rows.length > 3 ? row.slice(0, -1) + "…" : row}
        </tspan>
      ))}
    </text>
  );
}
export function TraceSvg({
  id,
  step,
  sample = 0,
  ar = false,
  custom,
}: TraceProps) {
  const uid = useId().replace(/:/g, "");
  const lab = labData[id];
  const path = lessonPaths[id];
  const items =
    custom ??
    (lab
      ? [
          JSON.stringify(lab.inputs[sample]),
          lab.before[sample],
          lab.after[sample],
        ]
      : path);
  const titles = lab
    ? ar
      ? ["المدخل", "قبل الإصلاح", "بعد الإصلاح", "المقارنة"]
      : ["Input", "Before", "After", "Compare"]
    : ar
      ? ["البداية", "الخطوة الأولى", "الخطوة الثانية", "النتيجة"]
      : ["Start", "Step 1", "Step 2", "Result"];
  const colors = [ice, lab ? peach : violet, mint, lab ? violet : mint];
  const positions = lab
    ? [
        [114, 163],
        [416, 102],
        [416, 228],
      ]
    : [
        [146, 98],
        [433, 98],
        [433, 228],
        [146, 228],
      ];
  const wires = lab
    ? ["M210 163 C266 163 242 102 276 102", "M210 163 C266 163 242 228 276 228"]
    : ["M264 98H315", "M433 149V177", "M315 228H264"];
  const active = lab && step === 3 ? [1, 2] : [step];
  const desc =
    titles[step] +
    " · " +
    (step === 3 && lab ? items[1] + " → " + items[2] : items[step]);
  return (
    <svg
      viewBox="0 0 580 322"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={desc}
      className="traceSvg"
    >
      <title>{desc}</title>
      <desc>{items.join(" → ")}</desc>
      <defs>
        <linearGradient id={uid + "base"} x2=".95" y2="1">
          <stop stopColor="#22294f" />
          <stop offset="1" stopColor="#10182c" />
        </linearGradient>
      </defs>
      <rect width="580" height="322" rx="18" fill={"url(#" + uid + "base)"} />
      <Plate w={580} h={322} tone={colors[step]} />
      {wires.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="#616e9c" strokeWidth="3" fill="none" />
          <path
            className="traceWire"
            d={d}
            stroke={colors[i + 1]}
            strokeWidth="3"
            fill="none"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={step > i ? 0 : 1}
          />
        </g>
      ))}
      {positions.map(([x, y], i) => {
        const w = lab ? (i ? 276 : 192) : 236;
        const on = active.includes(i),
          color = colors[i];
        return (
          <g key={i} opacity={i > step ? 0.78 : 1}>
            {on && (
              <rect
                x={x - w / 2 - 5}
                y={y - 57}
                width={w + 10}
                height="114"
                fill={color}
                opacity=".13"
                rx="18"
              />
            )}
            <rect
              x={x - w / 2}
              y={y - 52}
              width={w}
              height={104}
              rx="14"
              fill={on ? "#202b4a" : "#121b34"}
              stroke={on ? color : "#4b5c87"}
              strokeWidth={on ? 2 : 1}
            />
            <circle cx={x - w / 2 + 18} cy={y - 31} r={4} fill={color} />
            <text
              x={x}
              y={y - 26}
              textAnchor="middle"
              fontFamily="Arial,sans-serif"
              fontWeight="bold"
              fontSize="14"
              fill={color}
            >
              {titles[i]}
            </text>
            <Value
              x={x}
              y={y + 15}
              limit={Math.floor((w - 23) / 10)}
              value={items[i]}
              color="#f3f7ff"
            />
          </g>
        );
      })}
      <g transform="translate(30 299)">
        {titles.map((name, i) => (
          <rect
            key={name}
            x={i * 40}
            y={-5}
            width="34"
            height="5"
            rx="2.5"
            fill={step >= i ? colors[i] : "#435276"}
          />
        ))}
        <text x="518" y="0" fontSize="14" textAnchor="end" fill="#ebefff">
          {lab
            ? step === 3
              ? items[1] === items[2]
                ? ar
                  ? "النتيجة متطابقة"
                  : "Same result"
                : ar
                  ? "تغيّرت النتيجة"
                  : "Result changed"
              : titles[step]
            : items[4]}
        </text>
      </g>
    </svg>
  );
}
