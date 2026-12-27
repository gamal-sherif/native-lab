import { useId } from "react";
export function Plate({ w, h, tone }: { w: number; h: number; tone: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <g aria-hidden="true" pointerEvents="none">
      <defs>
        <pattern
          id={id + "dots"}
          width="17"
          height="17"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="4" cy="4" r=".95" fill="#e2e4ff" opacity=".19" />
        </pattern>
        <radialGradient id={id + "halo"} cx=".19" cy=".1" r=".94">
          <stop stopColor={tone} stopOpacity=".29" />
          <stop offset="1" stopColor={tone} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill="#080e24" opacity=".34" />
      <rect width={w} height={h} fill={"url(#" + id + "halo)"} />
      <rect width={w} height={h} fill={"url(#" + id + "dots)"} />
      <path
        fill="none"
        stroke={tone}
        strokeOpacity=".6"
        strokeWidth="1.6"
        d={`M13 31V13h18 M${w - 31} 13h18v18 M13 ${h - 31}v18h18 M${w - 31} ${h - 13}h18v-18`}
      />
    </g>
  );
}
