import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  studioProjects,
  studioFiles,
  expoSource,
  storeZip,
  checkStudio,
} from "../src/engines/projectStudio";
import { checkWorkspaceTypes } from "../src/engines/typecheck";
const output = process.argv[2];
if (!output) throw Error("Pass a directory for the six reference ZIPs.");
mkdirSync(output, { recursive: true });
for (const project of studioProjects) {
  const files = studioFiles(project, true),
    checks = await checkStudio(project, files),
    issues = checkWorkspaceTypes(files);
  if (checks.flat().some((c) => !c.ok) || issues.length)
    throw Error(project.id + " failed preflight.");
  writeFileSync(
    join(output, project.id + ".zip"),
    storeZip(expoSource(project, files)),
  );
  console.log(
    project.id +
      ": " +
      checks.flat().length +
      " runtime checks and TypeScript passed",
  );
}
