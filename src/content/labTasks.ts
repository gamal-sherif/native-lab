import { labData, type LabData } from "./labData";
import type { PracticeTask } from "./practice";
export const asFunction = (expr: string) =>
  "function solve(x) {\n  return " + expr + ";\n}";
export function labTask(lab: LabData): PracticeTask {
  const hints = lab.inputs
    .slice(0, 2)
    .map((x, i) => JSON.stringify(x) + " → " + lab.after[i])
    .join("\n");
  return {
    prompt: lab.rule + "\n" + hints,
    arabicPrompt: lab.ruleAr,
    starter: asFunction(lab.wrong),
    solution: asFunction(lab.right),
    test:
      "console.log(JSON.stringify(" +
      JSON.stringify(lab.inputs) +
      ".map(value=>solve(value))))",
    expected: "[" + lab.after.join(",") + "]",
  };
}
export const labTasks: Record<string, PracticeTask> = Object.fromEntries(
  Object.entries(labData).map(([id, data]) => [id, labTask(data)]),
);
