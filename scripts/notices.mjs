import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
const notices = [
  "Native Lab | Third-party notices",
  "Licenses for runtime packages, fonts, and bundled development tools. Some packages are used only while building or are removed by the bundler.",
];
for (const [folder, info] of Object.entries(lock.packages)) {
  if (
    !folder ||
    info.optional ||
    (info.dev &&
      ![
        "node_modules/typescript",
        "node_modules/prettier",
        "node_modules/vite",
      ].includes(folder))
  )
    continue;
  const name = folder.split("node_modules/").at(-1);
  const files = readdirSync(folder).filter((file) =>
    /^(LICENSE|COPYING|NOTICE|ThirdPartyNoticeText)(\.(txt|md))?$/i.test(file),
  );
  if (!files.length) throw Error("Missing license in " + name);
  notices.push(
    "=".repeat(72) +
      "\n" +
      name +
      " @ " +
      info.version +
      " (" +
      info.license +
      ")",
  );
  for (const file of files.sort())
    notices.push(
      readFileSync(join(folder, file), "utf8").trim().replaceAll("\r\n", "\n"),
    );
}
writeFileSync(
  "public/THIRD_PARTY_NOTICES.txt",
  notices.join("\n\n").replace(/[ \t]+$/gm, "") + "\n",
);
