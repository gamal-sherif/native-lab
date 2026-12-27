import { useEffect, useRef } from "react";
export function Vista() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    let seed = 128;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const rect = (x: number, y: number, w: number, h: number, c: string) => {
      g.fillStyle = c;
      g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };
    const grad = g.createLinearGradient(0, 0, 0, 146);
    [
      "#211955",
      "#4b309e",
      "#9a54df",
      "#fc84b3",
      "#ffb597",
      "#9452bb",
      "#382379",
    ].forEach((v, i) =>
      grad.addColorStop([0, 0.27, 0.48, 0.62, 0.68, 0.72, 1][i], v),
    );
    g.fillStyle = grad;
    g.fillRect(0, 0, 580, 146);
    const sun = 424;
    for (let i = 0; i < 155; i++) {
      const x = rand() * 580,
        y = rand() * 68;
      rect(x, y, 1, 1, "#f3d8ff90");
      if (i % 14 === 0) {
        rect(x - 1, y, 3, 1, "#fff8eb");
        rect(x, y - 1, 1, 3, "#fff8eb");
      }
    }
    for (let i = 0; i < 6; i++) rect(360 + i, 18 - i, 2, 1, "#fff4fd");
    const glow = g.createRadialGradient(sun, 76, 10, sun, 76, 87);
    glow.addColorStop(0, "#ffad87d0");
    glow.addColorStop(1, "#ff60a000");
    g.fillStyle = glow;
    g.fillRect(330, 0, 190, 106);
    for (let y = -24; y <= 24; y++) {
      const w = Math.round(Math.sqrt(585 - y * y));
      rect(
        sun - w,
        73 + y,
        w * 2,
        1,
        y > 14 ? "#ffcf97" : y > 6 ? "#ffe199" : "#fff0bf",
      );
    }
    for (let i = 0; i < 27; i++) {
      const x = rand() * 580,
        y = 35 + rand() * 52;
      const w = rand() * 54;
      if (Math.abs(x - sun) < 48 && y < 69) continue;
      for (let j = 0; j < 5; j++)
        rect(
          x + rand() * w * 0.7,
          y - j * 1.5,
          w * (1 - j / 6),
          2,
          j === 0 ? "#ffb2c699" : "#eca0f142",
        );
    }
    function ridge(
      points: number[][],
      shade: string,
      lit: string,
      rough: number,
    ) {
      let a = 0,
        noise = 0;
      for (let x = 0; x < 580; x++) {
        if (x > points[a + 1][0]) a++;
        const [l, h] = points[a],
          [r, k] = points[a + 1];
        noise = 0.76 * noise + (rand() - 0.5) * rough;
        const y = h + ((x - l) / (r - l)) * (k - h) + noise;
        rect(x, y, 1, 104 - Math.round(y), shade);
        if (k > h === x < sun) rect(x, y, 1, rand() * 5 + 1, lit);
      }
    }
    ridge(
      [
        [0, 53],
        [280, 55],
        [335, 79],
        [360, 65],
        [389, 85],
        [406, 81],
        [428, 95],
        [470, 70],
        [482, 75],
        [509, 48],
        [542, 65],
        [580, 41],
      ],
      "#914db5",
      "#d575cf",
      3,
    );
    ridge(
      [
        [0, 54],
        [227, 73],
        [301, 39],
        [360, 90],
        [383, 85],
        [419, 103],
        [453, 93],
        [494, 70],
        [513, 77],
        [565, 50],
        [580, 60],
      ],
      "#663cb0",
      "#aa61ce",
      3,
    );
    ridge(
      [
        [0, 48],
        [245, 55],
        [323, 93],
        [350, 88],
        [400, 104],
        [436, 104],
        [475, 93],
        [525, 73],
        [580, 61],
      ],
      "#392a85",
      "#6e46b7",
      2,
    );
    for (let i = 0; i < 330; i++) {
      const y = 104 + rand() * 42,
        x = rand() * 580;
      rect(x, y, rand() * 16, 1, "#ed8cd749");
      if (i % 4 === 0)
        rect(
          sun + (rand() - 0.5) * (12 + (y - 103) * 1.3),
          y,
          rand() * 11,
          1,
          rand() < 0.5 ? "#ffd899" : "#f996c8",
        );
    }
    function pine(x: number, y: number, h: number, c: string) {
      rect(x, y - h, 1, h, c);
      for (let i = 2; i < h * 0.89; i++) {
        const w = Math.round(
          ((i % Math.ceil(h / 6)) * 0.35 + i * 0.11) * (0.6 + rand() * 0.6),
        );
        rect(x - w, y - h + i, w * 2 + 1, 1, c);
      }
    }
    for (let x = 0; x < 580; x++) {
      const d = Math.abs(x - 415);
      if (d < 56) continue;
      const y = 109 - (d - 56) * 0.16 + Math.sin(x * 0.11) * 2;
      rect(x, y, 1, 112 - y, "#291e68");
      if (rand() < 0.55) pine(x, y, rand() * (d - 50) * 0.15 + 2, "#291e68");
    }
    for (let x = 0; x < 580; x++) {
      if (x > 364 && x < 440) continue;
      let y = x < 364 ? 119 + (x - 320) * 0.28 : 128 - (x - 440) * 0.23;
      y += Math.floor(Math.sin(x * 0.09) * 2) + rand() * 2;
      rect(x, y, 1, 150 - y, "#141138");
      rect(x, y, 1, rand() * 3, "#6640a8");
      if ((x < 326 || x > 510) && rand() < 0.27)
        pine(x, y + 2, 8 + rand() * 28, "#15113c");
    }
    [
      [310, 115, 68],
      [330, 122, 35],
      [535, 113, 51],
      [557, 106, 84],
      [578, 105, 68],
      [282, 105, 86],
      [518, 115, 30],
    ].forEach(([x, y, h]) => pine(x, y, h, "#120e32"));
    // Pixel explorer with a glass visor, pack and flowing scarf
    const sprite = [
      "      ooooooo",
      "    ooyyyyyywoo",
      "   oywwwwwwwwppo",
      "  oywwwwwwwppppo",
      "  oyybbbbbwpppvo",
      " oybbbccbbbwppvo",
      " oybccbbbbbwppvo",
      " oybbbbbbbbwpvvo",
      "  oybbbbbbwpvvo",
      "   oyywwwpppvo",
      "    orrrrrrroo   rr",
      "    oorrrooorrrrrr rrr",
      "   oywwwpppoo  rr",
      "   oywwywpvooo",
      "  oywppywppopvo",
      "  oypvoyppvopvo",
      "  ooooovvvvooo",
      "    obbbbbbo",
      "    oyppowpo",
      "    oyppowpo",
      "   oppvooppvo",
      "   oooo ooooo",
    ];
    const colors: Record<string, string> = {
      o: "#170f38",
      b: "#342261",
      c: "#6ef9ff",
      y: "#ffddac",
      w: "#fdf5ff",
      p: "#b9a6ff",
      v: "#7052b8",
      r: "#ff686b",
    };
    sprite.forEach((line, i) =>
      [...line].forEach((s, j) => {
        if (colors[s]) rect(465 + j, 101 + i, 1, 1, colors[s]);
      }),
    );
  }, []);
  return <canvas ref={ref} width="580" height="146" aria-hidden="true" />;
}
export function Pixel({ type }: { type: number }) {
  const art = [
    [
      "      ww   ww",
      "     wppwwwppw",
      "     wpbbbbbppw",
      "    wpbbbbbbbpw",
      "    wpbcbbbcbpw",
      "    wpbcbbbcbpw",
      "     wpppppppw",
      "    pwwwwwwwwwp",
      "    pwpppppppwp",
      "    ppwpppppwpp",
      "      ww   ww",
    ],
    [
      "       ww",
      "      wppw",
      "     wppppw",
      "    wppccppw",
      "   wppccccppw",
      "  wppccccccppw",
      " wppccccccccppw",
      "wppccccccccccppw",
      " wwppccccccppww",
      " bbwwppccppwwbb",
      " pbbwwppppwwbbp",
      "  ppbbwwwwbbpp",
      "    ppbbbbpp",
      "      pppp",
    ],
    [
      " wwwwwwwwwwwwww",
      "wppppppppppppppw",
      "wpbbbbbbbbbbbbpw",
      "wpbwwbbbbbbbbbpw",
      "wpbbbwwbbbbbbbpw",
      "wpbbbbbwwbbbbbpw",
      "wpbbbwwbbbbbbbpw",
      "wpbwwbbbbbbbbbpw",
      "wpbbbbbbwwwwbbpw",
      "wpbbbbbbbbbbbbpw",
      "wppppppppppppppw",
      " wwwwwwwwwwwwww",
    ],
    [
      "  wwwww",
      " wyyyyywwwwww",
      " wyyyyyyyyyyyw",
      " wpppppppppppw",
      " wpwwwwwwwwwwwww",
      " wpwyyyyyyyyyyw",
      " wpwyyyyyyyyyyw",
      " wpyyyyyyyyyyw",
      " wpyyyyyyyyyyw",
      " wyyyyyyyyyyw",
      " wwwwwwwwwww",
    ],
  ][type];
  const cells = art.flatMap((line, y) =>
    [...line].map((s, x) => ({ s, x, y })).filter((cell) => cell.s !== " "),
  );
  const xs = cells.map((cell) => cell.x);
  const ys = cells.map((cell) => cell.y);
  const minX = Math.min(...xs),
    maxX = Math.max(...xs),
    minY = Math.min(...ys),
    maxY = Math.max(...ys);
  const width = maxX - minX + 1;
  const height = maxY - minY + 1;
  const c = [
    ["#eeeaff", "#9983ff", "#29235c", "#7df7ff"],
    ["#f0e5ff", "#b49aff", "#7052dd", "#bca9ff"],
    ["#bcfff3", "#5ee3cd", "#184345", "#60d7cb"],
    ["#ffedc4", "#f09961", "#a06731", "#f4b469"],
  ][type];
  return (
    <svg
      viewBox={`${minX} ${minY} ${width} ${height}`}
      width="64"
      shapeRendering="crispEdges"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {cells.map(({ s, x, y }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill={c["wpbcy".indexOf(s)] || c[3]}
        />
      ))}
    </svg>
  );
}
