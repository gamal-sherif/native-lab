import type { ComponentType } from "react";
import type { AuthoredDemoKind } from "../../../content/authored/types";
import {
  LabMissionContext,
  type LabMissionProgress,
} from "./DemoShell";
import { TerminalDemo } from "./TerminalDemo";
import {
  PackageJsonDemo,
  SemverDemo,
  ToolchainDemo,
} from "./FoundationDemos";
import {
  AndroidSetupDemo,
  EmulatorAdbDemo,
  ExpoStructureDemo,
} from "./ProjectDemos";
import { BranchPrDemo, GitDemo } from "./GitDemos";
import { BuildModesDemo, DocsResearchDemo } from "./BuildDocsDemos";
import {
  JsOperatorsDemo,
  JsTruthinessDemo,
  JsTypesDemo,
} from "./JsDemos";
import {
  JsFunctionsDemo,
  JsReferencesDemo,
  JsScopeDemo,
} from "./JsDemos2";
import {
  JsDestructuringDemo,
  JsModulesDemo,
  JsSpreadDemo,
} from "./JsDemos3";
import {
  JsEventLoopDemo,
  JsJsonDemo,
  JsPromiseAllDemo,
} from "./JsDemos4";
import {
  JsDatesDemo,
  JsErrorsDemo,
  JsSetsMapsDemo,
} from "./JsDemos5";
import {
  JsCancellationDemo,
  JsComplexityDemo,
  JsStructuresDemo,
} from "./JsDemos6";
import {
  TsAliasesDemo,
  TsInterfacesDemo,
  TsUnknownDemo,
} from "./TsDemos";
import {
  TsApiResponsesDemo,
  TsGenericsDemo,
  TsUtilityTypesDemo,
} from "./TsDemos2";
import {
  TsCompositionDemo,
  TsGuardsDemo,
  TsInferenceDemo,
  TsUnionsDemo,
} from "./TsDemos3";
import {
  ReactCompositionDemo,
  ReactEffectCleanupDemo,
  ReactHookRulesDemo,
} from "./ReactDemos";

const registry: Record<AuthoredDemoKind, ComponentType> = {
  reactComposition: ReactCompositionDemo,
  reactHookRules: ReactHookRulesDemo,
  reactEffectCleanup: ReactEffectCleanupDemo,
  tsAliases: TsAliasesDemo,
  tsInterfaces: TsInterfacesDemo,
  tsUnknown: TsUnknownDemo,
  tsGenerics: TsGenericsDemo,
  tsApiResponses: TsApiResponsesDemo,
  tsUtilityTypes: TsUtilityTypesDemo,
  tsUnions: TsUnionsDemo,
  tsInference: TsInferenceDemo,
  tsComposition: TsCompositionDemo,
  tsGuards: TsGuardsDemo,
  jsTypes: JsTypesDemo,
  jsOperators: JsOperatorsDemo,
  jsTruthiness: JsTruthinessDemo,
  jsScope: JsScopeDemo,
  jsFunctions: JsFunctionsDemo,
  jsReferences: JsReferencesDemo,
  jsDestructuring: JsDestructuringDemo,
  jsSpread: JsSpreadDemo,
  jsModules: JsModulesDemo,
  jsJson: JsJsonDemo,
  jsEventLoop: JsEventLoopDemo,
  jsPromiseAll: JsPromiseAllDemo,
  jsErrors: JsErrorsDemo,
  jsSetsMaps: JsSetsMapsDemo,
  jsDates: JsDatesDemo,
  jsCancellation: JsCancellationDemo,
  jsComplexity: JsComplexityDemo,
  jsStructures: JsStructuresDemo,
  terminal: TerminalDemo,
  toolchain: ToolchainDemo,
  git: GitDemo,
  packageJson: PackageJsonDemo,
  semverLock: SemverDemo,
  expoStructure: ExpoStructureDemo,
  androidSetup: AndroidSetupDemo,
  emulatorAdb: EmulatorAdbDemo,
  buildModes: BuildModesDemo,
  branchPr: BranchPrDemo,
  docsResearch: DocsResearchDemo,
};

/**
 * Renders the lesson-specific interactive experience in the right-hand panel.
 * Each authored lesson declares exactly one demo kind; there is no generic
 * fallback inside this host. Mission progress is reported so the Practice tab
 * can show lab progress next to the authored exercises.
 */
export function DemoHost({
  kind,
  onProgress,
}: {
  kind: AuthoredDemoKind;
  onProgress?: (progress: LabMissionProgress) => void;
}) {
  const Demo = registry[kind];
  if (!Demo) return null;
  return (
    <LabMissionContext.Provider value={onProgress ?? null}>
      <div className="authoredDemoHost" data-demo-kind={kind}>
        <Demo />
      </div>
    </LabMissionContext.Provider>
  );
}
