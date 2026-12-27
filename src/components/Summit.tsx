import { useEffect, useRef } from "react";

// Draw on a small integer grid. The panorama scales without network assets.
export function Summit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (typeof CanvasRenderingContext2D === "undefined") return;
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    let seed = 807;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const box = (x: number, y: number, w: number, h: number, color: string) => {
      c.fillStyle = color;
      c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
    };
    const grad = c.createLinearGradient(0, 0, 0, 182);
    ["#24265e", "#5e56b9", "#ad84eb", "#ffae99", "#ffdfa3"].forEach((v, i) =>
      grad.addColorStop(i / 4, v),
    );
    c.fillStyle = grad;
    c.fillRect(0, 0, 480, 240);
    for (let i = 0; i < 200; i++) {
      const x = rand() * 480,
        y = rand() * 116;
      box(x, y, 1, 1, "#ffffff90");
      if (i % 19 === 0) {
        box(x - 1, y, 3, 1, "#fff5c8");
        box(x, y - 2, 1, 5, "#fff5c8");
      }
    }
    for (let r = 55; r >= 27; r -= 7)
      for (let y = -r; y <= r; y++) {
        const w = Math.sqrt(r * r - y * y);
        box(303 - w, 86 + y, w * 2, 1, r === 27 ? "#fff4c5" : "#ffb88717");
      }
    for (let i = 0; i < 24; i++) {
      const x = rand() * 480,
        y = 65 + rand() * 75;
      for (let k = 0; k < 7; k++)
        box(
          x + rand() * 42,
          y + rand() * 5,
          rand() * 35 + 8,
          1 + rand() * 2,
          "#ffcbca68",
        );
    }
    const ridge = (points: number[][], color: string, snow: string) => {
      let wobble = 0;
      for (let i = 1; i < points.length; i++) {
        const [a, b] = points[i - 1],
          [d, e] = points[i];
        for (let x = a; x < d; x++) {
          wobble = wobble * 0.75 + rand() * 3 - 1.5;
          const y = b + ((e - b) * (x - a)) / (d - a) + wobble;
          box(x, y, 1, 190 - y, color);
          if (y < 126 && snow)
            box(x, y, 1, (126 - y) * (b > e ? 0.74 : 0.24) + rand() * 4, snow);
        }
      }
    };
    ridge(
      [
        [0, 126],
        [112, 133],
        [176, 75],
        [202, 106],
        [215, 99],
        [246, 128],
        [268, 116],
        [300, 143],
        [340, 101],
        [353, 112],
        [401, 61],
        [451, 105],
        [480, 89],
      ],
      "#7564bc",
      "#ebc6eb",
    );
    ridge(
      [
        [0, 105],
        [92, 141],
        [134, 112],
        [155, 128],
        [178, 119],
        [208, 147],
        [240, 141],
        [278, 167],
        [355, 133],
        [384, 105],
        [396, 124],
        [437, 93],
        [480, 124],
      ],
      "#504897",
      "#9b8cd6",
    );
    const pine = (x: number, y: number, h: number, color: string) => {
      box(x, y - h, 1, h, color);
      for (let j = 2; j < h * 0.91; j++) {
        const w =
          j * (0.11 + (0.08 * (j % (h * 0.21))) / (h * 0.21)) + rand() * 1.6;
        box(x - w, y - h + j, w * 2, 1, color);
      }
    };
    for (let x = 0; x < 480; x++) {
      const y =
        177 -
        55 * Math.pow(Math.abs(x - 278) / 236, 1.4) +
        Math.sin(x / 13) * 3;
      box(x, y, 1, 190 - y, "#333978");
      if (rand() < 0.39) pine(x, y + 2, 4 + rand() * 12, "#333978");
    }
    for (let y = 180; y < 240; y++) {
      box(0, y, 480, 1, y < 186 ? "#b8a0e0" : y < 200 ? "#8978c9" : "#585aa6");
      for (let k = 0; k < 21; k++)
        box(rand() * 480, y, rand() * 22, 1, "#433b933d");
      box(294 + rand() * 18 - (y - 180) * 0.24, y, rand() * 24, 1, "#ffdfadad");
    }
    for (let x = 0; x < 480; x++) {
      const y =
        222 -
        70 * Math.pow(Math.abs(x - 265) / 235, 1.6) +
        Math.sin(x / 18) * 4;
      box(x, y, 1, 245 - y, "#1a2255");
      if ((x < 194 || x > 399) && rand() < 0.21)
        pine(x, y + 3, 14 + rand() * 42, "#1a2255");
    }
    // Fire lookout, windows, railings and antenna.
    const ink = "#141c45",
      lit = "#ffd288";
    for (let i = 0; i < 55; i++) {
      box(351 - i * 0.2, 132 + i, 4, 1, ink);
      box(376 + i * 0.2, 132 + i, 4, 1, ink);
      box(351 + i * 0.62, 134 + i, 2, 1, ink);
      box(379 - i * 0.62, 134 + i, 2, 1, ink);
    }
    box(343, 104, 43, 29, ink);
    box(340, 129, 50, 4, ink);
    for (let i = 0; i < 5; i++) {
      box(346 + i * 8, 109, 6, 12, i < 3 ? lit : "#f28f7d");
      box(346 + i * 8, 111, 6, 1, "#fff1ac");
    }
    for (let i = 0; i < 14; i++)
      box(339 + i * 1.65, 106 - i, 51 - i * 3.3, 1, i < 4 ? ink : "#282857");
    box(366, 76, 1, 21, ink);
    box(364, 75, 5, 2, "#ff967e");
    for (let i = 0; i < 12; i++) box(335 + i * 5, 122, 1, 10, ink);
    box(335, 122, 56, 1, ink);
    box(335, 132, 57, 2, ink);
    for (let i = 0; i < 30; i++) {
      pine(330 + rand() * 132, 193 + rand() * 9, 13 + rand() * 28, ink);
    }
    for (let x = 0; x < 480; x++) {
      const y = 247 - Math.abs(x - 248) * 0.33 + Math.sin(x / 14) * 4;
      box(x, y, 1, Math.max(0, 242 - y), ink);
    }
    for (const [x, h] of [
      [18, 144],
      [45, 130],
      [60, 118],
      [108, 85],
      [135, 55],
      [152, 40],
      [420, 88],
      [443, 117],
      [475, 160],
    ])
      pine(x, 232, h, "#101637");
  }, []);
  return (
    <canvas
      ref={canvas}
      width="480"
      height="240"
      className="summit"
      aria-hidden="true"
    />
  );
}
