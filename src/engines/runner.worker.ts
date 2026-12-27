import { assessProject } from "./assessment";
import { gradePractice } from "./grading";
import { createRunner } from "./runtime";
let runner: Awaited<ReturnType<typeof createRunner>> | undefined;
self.onmessage = async ({ data }) => {
  try {
    if (data.studio) {
      const { studioProjects, checkStudio } = await import("./projectStudio");
      const project = studioProjects.find((p) => p.id === data.studio.id);
      if (!project) throw Error("Unknown project.");
      self.postMessage({
        studio: await checkStudio(project, data.studio.files),
      });
      return;
    }
    if (data.grade) {
      self.postMessage({
        grade: await gradePractice(
          data.source,
          data.grade.task,
          data.grade.additional,
        ),
      });
      return;
    }
    if (data.assessment) {
      self.postMessage({
        assessment: await assessProject(
          data.assessment.p,
          data.assessment.n,
          data.source,
        ),
      });
      return;
    }
    if (data.source !== undefined) {
      runner?.dispose();
      runner = undefined;
      runner = await createRunner(data.source, data.files);
      self.postMessage(runner.initial);
    } else self.postMessage(runner?.refresh(data));
  } catch (e) {
    self.postMessage({
      error: String(e),
      events: (e as any)?.events,
      frames: (e as any)?.frames,
    });
  }
};
