import type { Lesson } from "../../content/catalog";
import { AuthoredCoverArt } from "../../features/authored/AuthoredCover";
import { LessonCover } from "../LessonCover";
import { OutlineScene } from "./OutlineScene";
import { illustrationRegistry, lessonForIllustration } from "./registry";

export function LessonIllustration({
  lesson,
  id,
  group = 0,
  className,
  decorative = false,
}: {
  lesson?: Lesson;
  id?: string;
  group?: number;
  className?: string;
  decorative?: boolean;
}) {
  const resolved = lesson ?? lessonForIllustration(id);
  if (!resolved) return null;
  const entry = illustrationRegistry[resolved.id];
  if (!entry) return null;
  if (entry.system === "legacy") {
    return (
      <LessonCover
        lesson={resolved}
        group={group}
        className={className ?? "scene lessonCover lessonIllustration"}
        decorative={decorative}
      />
    );
  }
  if (entry.system === "authored") {
    return (
      <AuthoredCoverArt
        kind={entry.kind}
        title={resolved.name}
        className={className ?? "scene lessonCover lessonIllustration"}
        decorative={decorative}
      />
    );
  }
  return (
    <OutlineScene
      spec={entry.spec}
      label={resolved.name}
      className={className ?? "scene lessonCover lessonIllustration"}
      decorative={decorative}
    />
  );
}
