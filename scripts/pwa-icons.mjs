import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const name = Buffer.from(type);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([len, name, data, crc]);
}
function icon(size) {
  const px = Buffer.alloc((size * 4 + 1) * size);
  const cx = size / 2;
  const cy = size / 2;
  const hex = (x, y) => {
    // Simple layered diamond matching the brand mark.
    const dx = Math.abs(x - cx);
    const dy = Math.abs(y - cy);
    const d = dx + dy;
    if (d < size * 0.34) return [188, 172, 255];
    if (d < size * 0.42) return [112, 80, 238];
    if (d < size * 0.48) return [148, 118, 255];
    return [16, 17, 22];
  };
  let p = 0;
  for (let y = 0; y < size; y++) {
    px[p++] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b] = hex(x, y);
      px[p++] = r;
      px[p++] = g;
      px[p++] = b;
      px[p++] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(px, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  return png;
}
mkdirSync("public", { recursive: true });
for (const size of [192, 512])
  writeFileSync(`public/icon-${size}.png`, icon(size));
console.log("Generated PWA icons");
