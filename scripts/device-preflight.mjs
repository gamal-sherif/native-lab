/** Optional, read-only Android readiness check on the learner's own computer.
 * No installation, reboot, root, or device state changes are performed. */
import { spawnSync } from "node:child_process";
const adb = process.env.ADB_PATH || "adb";
const list = spawnSync(adb, ["devices", "-l"], {
  encoding: "utf8",
  timeout: 10000,
});
if (list.error || list.status !== 0) {
  console.error(
    "ADB unavailable. Install Android platform-tools, connect your device and authorize USB debugging. No device was validated.",
  );
  process.exit(1);
}
const ready = list.stdout
  .split(/\r?\n/)
  .filter((l) => /^[^\s]+\s+device(?:\s|$)/.test(l))
  .map((l) => l.split(/\s+/)[0]);
if (!ready.length) {
  console.error(
    "No authorized Android device detected. Connect/unlock your device and approve the USB debugging prompt.",
  );
  process.exit(1);
}
const requested = process.env.ANDROID_SERIAL;
if (ready.length > 1 && !requested) {
  console.error(
    "Multiple authorized devices. Set ANDROID_SERIAL to select one explicitly.",
  );
  process.exit(1);
}
const serial = requested ?? ready[0];
if (!ready.includes(serial)) {
  console.error("Selected device is not authorized.");
  process.exit(1);
}
const properties = [
  "ro.product.manufacturer",
  "ro.product.model",
  "ro.build.version.release",
  "ro.build.version.sdk",
  "ro.product.cpu.abi",
];
const result = {};
for (const prop of properties) {
  const read = spawnSync(adb, ["-s", serial, "shell", "getprop", prop], {
    encoding: "utf8",
    timeout: 10000,
  });
  if (read.status !== 0) {
    console.error("Device property read failed:", prop);
    process.exit(1);
  }
  result[prop] = read.stdout.trim();
}
console.log(
  JSON.stringify(
    {
      status: "authorized-device-readiness-only",
      device: result,
      remaining:
        "Open an exported project on the device and follow docs/testing.md.",
    },
    null,
    2,
  ),
);
