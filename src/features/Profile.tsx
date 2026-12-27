import { lessonRoute } from "../content/v7/catalog";
import { useContext, type CSSProperties } from "react";
import { Language } from "../locales/Translation";
import { tr } from "../locales/ui";
import { Check, ChevronRight, GraduationCap, MapPinned } from "lucide-react";
import {
  capstoneIds,
  deviceLabs,
  lessons,
  masteryGates,
  moduleProjects,
  modules,
} from "../content/catalog";
import { courseSummary, nextLesson } from "../content/v7/requirements";
import { certificateCriteria } from "../engines/certificate";
import type { Progress } from "../storage/progress";
import { Pixel } from "../components/Art";
import { InlineCode } from "../components/InlineCode";
import { currentStage, NameEditor, stageSummary } from "./Course";

export function Profile({
  p,
  update,
  close,
}: {
  p: Progress;
  update: (patch: Partial<Progress>) => void;
  close: () => void;
}) {
  const language = useContext(Language);
  const t = (en: string, ar: string) => tr(language, en, ar);
  const summary = courseSummary(p, modules, {
    labs: deviceLabs,
    projects: moduleProjects,
    gates: masteryGates,
    checkIds: capstoneIds,
  });
  const doneCount = summary.lessonsDone;
  const percent = summary.percent;
  const next = nextLesson(p, modules) ?? lessons[0];
  const stage = currentStage(p);
  const stageInfo = stageSummary(p, stage);
  const criteria = certificateCriteria(p).filter(
    (criterion) => !criterion.fullCompletion,
  );
  const criteriaMet = criteria.filter((criterion) => criterion.met).length;
  const quizzes = summary.quizzesPassed;
  const bookmarks = p.saved.length;
  const cert = p.certificate;
  const stats = [
    [
      t("Lessons complete", "الدروس المكتملة"),
      `${doneCount}/${summary.lessonsTotal}`,
    ],
    [
      t("Required lessons", "الدروس المطلوبة"),
      `${summary.requiredLessonsDone}/${summary.requiredLessonsTotal}`,
    ],
    [
      t("Quizzes passed", "الاختبارات المجتازة"),
      `${quizzes}/${summary.lessonsTotal}`,
    ],
    [
      t("Practice complete", "التدريب المكتمل"),
      `${summary.practiceDone}/${summary.lessonsTotal}`,
    ],
    [
      t("Device labs", "مختبرات الأجهزة"),
      `${summary.labsDone}/${summary.labsTotal}`,
    ],
    [
      t("Module projects", "مشاريع الوحدات"),
      `${summary.projectsDone}/${summary.projectsTotal}`,
    ],
    [
      t("Mastery gates", "بوابات الإتقان"),
      `${summary.gatesDone}/${summary.gatesTotal}`,
    ],
    [t("Bookmarks", "المحفوظات"), String(bookmarks)],
    [
      cert ? t("Certificate", "الشهادة") : t("Checklist", "قائمة التحقق"),
      cert ? t("Issued", "صادرة") : `${criteriaMet}/${criteria.length}`,
    ],
  ];
  return (
    <div className="stack profilePanel">
      <section className="panel padded profileHero">
        <div className="profileAvatar" aria-hidden="true">
          <Pixel type={0} />
        </div>
        <div className="grow stack profileIdentity">
          <div className="eyebrow">
            <GraduationCap size={16} /> {t("Learner profile", "ملف المتعلم")}
          </div>
          <h3>{p.name}</h3>
          <p>React Native Developer — Android</p>
          <div className="flex wrap">
            <span className="statusPill met">
              <MapPinned size={13} /> {t("Current module:", "الوحدة الحالية:")}{" "}
              {stage.title}
            </span>
            {cert && (
              <span className="statusPill met">
                {t("Certificate issued", "تم إصدار الشهادة")}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="panel padded profileProgress">
        <div
          className="profileRing"
          style={{ "--value": `${percent * 3.6}deg` } as CSSProperties}
          aria-label={`${percent}% of the course complete`}
          role="img"
        >
          <div>
            <strong>{percent}%</strong>
            <span>{t("complete", "مكتمل")}</span>
          </div>
        </div>
        <div className="grow stack profileProgressBody">
          <div className="flex wrap">
            <strong className="grow">
              {doneCount} of {summary.lessonsTotal} lessons complete ·{" "}
              {summary.modulesDone} of {summary.modulesTotal} modules
            </strong>
            <small>
              {stage.title} · {stageInfo.percent}%
            </small>
          </div>
          <div className="progress">
            <div style={{ width: percent + "%" }} />
          </div>
          <small>
            {t("Next up:", "التالي:")} <InlineCode text={next.name} /> —{" "}
            {next.group} · {next.time} min
          </small>
          <div className="flex wrap">
            <a
              className="primary"
              href={"#lesson/" + lessonRoute(next.id)}
              onClick={close}
            >
              Continue learning <ChevronRight size={16} />
            </a>
            <a className="sub" href="#roadmap" onClick={close}>
              View roadmap
            </a>
            <a className="sub" href={"#path/" + stage.id} onClick={close}>
              Current module
            </a>
          </div>
        </div>
      </section>

      <div className="profileStats">
        {stats.map(([label, value]) => (
          <div className="panel profileStat" key={label}>
            <strong>{value}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>

      <section className="panel padded stack profileNamePanel">
        <div className="flex wrap">
          <div className="grow">
            <h3>{t("Certificate name", "اسم الشهادة")}</h3>
            <small>
              This exact name appears on your completion certificate and in
              workspace backups.
            </small>
          </div>
          {cert && (
            <span className="statusPill met">
              <Check size={13} /> Locked after issue
            </span>
          )}
        </div>
        <NameEditor
          name={p.name}
          locked={!!cert}
          onSave={(name) => update({ name })}
        />
      </section>

      <nav
        className="profileLinks"
        aria-label={t("Profile shortcuts", "اختصارات الملف الشخصي")}
      >
        {[
          [
            t("Study path", "مسار الدراسة"),
            "#path",
            "15 modules in roadmap order",
          ],
          ["Learning roadmap", "#roadmap", "Full knowledge map"],
          ["Projects", "#projects", "Module projects and portfolio"],
          [
            t("Certificate", "الشهادة"),
            "#certificate",
            "checklist and certificate",
          ],
          [
            t("Saved lessons", "الدروس المحفوظة"),
            "#saved",
            "Bookmarks and notes",
          ],
        ].map(([label, href, hint]) => (
          <a
            key={href}
            className="panel profileLink"
            href={href}
            onClick={close}
          >
            <span>
              <strong>{label}</strong>
              <small>{hint}</small>
            </span>
            <ChevronRight size={16} />
          </a>
        ))}
      </nav>
    </div>
  );
}
