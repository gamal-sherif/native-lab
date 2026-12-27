import type { PracticeTask } from "../content/practice";
import { createRunner, type TraceFrame } from "./runtime";

export type GradeCheck = { name: string; ok: boolean; expected: string; actual?: string; detail?: string };
export type GradeResult = { ok: boolean; checks: GradeCheck[]; logs: string[]; events: string[]; frames: TraceFrame[] };
export type ExtraCheck = { name: string; test: string; expected?: string };
/** Grading uses a trusted result callback, separate from student-owned console messages.
 * This is offline formative assessment. Client-side answers are inspectable. */
export async function gradePractice(source: string, task: PracticeTask, additional: ExtraCheck[] = []): Promise<GradeResult> {
  const checks: GradeCheck[] = [];
  let logs: string[] = [], events: string[] = [], frames: TraceFrame[] = [];
  for (const [index, check] of [{name:"Core cases",test:task.test,expected:task.expected},...additional].entries()) {
    let actual: string | undefined, expected = check.expected;
    let detail: string | undefined;
    let run: Awaited<ReturnType<typeof createRunner>> | undefined;
    try {
      if (expected === undefined) {
        const ref = await createRunner(task.solution);
        try { expected = ref.evaluate(check.test).value; } finally { ref.dispose(); }
      }
      run = await createRunner(source);
      const result = run.evaluate(check.test);
      actual = result.value;
      if (index === 0) {
        logs = result.packet.logs; events = result.packet.events; frames = result.packet.frames;
      }
    } catch (e) {
      detail = e instanceof Error ? e.message : String(e);
    } finally { run?.dispose(); }
    checks.push({name:check.name,ok:actual!==undefined && actual===expected,actual,expected:expected ?? "(unavailable)",detail});
  }
  return {ok:checks.length>0 && checks.every(c=>c.ok),checks,logs,events,frames};
}
