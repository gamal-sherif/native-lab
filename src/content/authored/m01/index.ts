import type { AuthoredLesson } from "../types";
import { terminalWorkflow } from "./01-terminal";
import { nodeToolchain } from "./02-toolchain";
import { gitGithubBasics } from "./03-git-github";
import { npmPackageJson } from "./04-npm-package";
import { dependencyLockfiles } from "./05-dependency-lockfiles";
import { expoProjectStructure } from "./06-expo-structure";
import { androidSetup } from "./07-android-setup";
import { emulatorAdb } from "./08-emulator-adb";
import { buildModes } from "./09-build-modes";
import { gitBranches } from "./10-git-branches";
import { readingDocs } from "./11-reading-docs";

/**
 * Module m01 — Start Here. Every lesson is fully authored here and serves as
 * the quality benchmark for the remaining guided modules.
 */
export const m01Lessons: AuthoredLesson[] = [
  terminalWorkflow,
  nodeToolchain,
  gitGithubBasics,
  npmPackageJson,
  dependencyLockfiles,
  expoProjectStructure,
  androidSetup,
  emulatorAdb,
  buildModes,
  gitBranches,
  readingDocs,
];
