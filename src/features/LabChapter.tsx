import { deeperLabs } from "../content/deeperLabs";
import { useState, type ReactNode } from "react";
import type { Lesson } from "../content/catalog";
import { caseStudies } from "../content/cases";
import { labData } from "../content/labData";
import { asFunction } from "../content/labTasks";
import { nativePatterns } from "../content/nativePatterns";
import { CodeSampleView } from "./authored/AuthoredBlocks";
import { Scene } from "../components/Scenes";
import { LessonFlashcards } from "./LessonTools";
const extensions: Record<string, string[]> = {
  m04: [
    "Trace ownership, identity and lifetime separately. A parent render can call a child again while preserving its state. Changing a key remounts that subtree and reruns its setup.",
    "افصل ملكية الحالة وهويتها وعمرها. إعادة رسم الأب قد تستدعي الابن مع الاحتفاظ بحالته. تغيير المفتاح يعيد إنشاء الفرع وتشغيل التهيئة.",
  ],
  m05: [
    "Observe the native event as well as the React state it changes. When input is delayed, compare event arrival with the next committed frame before tuning layout.",
    "راقب الحدث الأصلي وحالة المكوّن التي يغيرها. عند تأخر الاستجابة قارن وقت الحدث بأول إطار معروض بعده قبل تعديل التخطيط.",
  ],
  m06: [
    "Change window width, font scale and direction one at a time. Then combine the two most restrictive settings. A layout can pass each isolated test and still clip when constraints combine.",
    "غيّر العرض وحجم الخط والاتجاه كلًا على حدة، ثم اجمع أشد إعدادين تقييدًا. قد ينجح كل اختبار منفردًا ويظهر القص عند الجمع.",
  ],
  m07: [
    "Distinguish screen history from data ownership. A screen may still be mounted after it loses focus, and a link can enter the stack without visiting its usual parent screen.",
    "ميّز سجل التنقل عن ملكية البيانات. قد تبقى الشاشة موجودة بعد فقدان التركيز وقد يفتح الرابط وجهة دون المرور بالشاشة المعتادة.",
  ],
  m08: [
    "Test a failed response, a delayed success and a duplicate request separately. A stale success can overwrite newer state even when both HTTP responses are valid.",
    "اختبر الفشل وتأخر النجاح وتكرار الطلب على حدة. قد تكتب استجابة ناجحة قديمة فوق بيانات أحدث رغم صحة الردين.",
  ],
  m13: [
    "Stop the app between each pair of writes and reopen it. Record what survives and whether repeating the operation creates duplicates. Durable intermediate state is part of the design.",
    "أوقف التطبيق بين كل عمليتي كتابة ثم أعد فتحه. سجّل ما بقي وهل ينتج عن التكرار سجلات مكررة. صمّم الحالة الوسيطة لتتحمل الانقطاع.",
  ],
  m09: [
    "Compare a clean install, an interrupted session and a return from system settings. Refresh permission and resource state after returning because the OS may have changed either.",
    "قارن التثبيت الجديد والجلسة المنقطعة والعودة من الإعدادات. أعد قراءة حالة الصلاحية والمورد بعد العودة لاحتمال تغيّرهما خارج التطبيق.",
  ],
  m14: [
    "Track gesture start, continuous movement and completion independently. Keep per-frame work small, then commit the final semantic action once. Test interruption midway.",
    "افصل بدء الإيماءة عن الحركة المستمرة والنهاية. خفّف العمل لكل إطار ثم نفّذ الإجراء النهائي مرة واحدة واختبر المقاطعة في المنتصف.",
  ],
  m15: [
    "Ask which module must change if the backend or UI changes. Keep platform details at the edges so the business rule can be tested with ordinary values.",
    "حدّد الوحدة التي تتغير عند تعديل الخادم أو الواجهة. اعزل تفاصيل المنصة لتتمكن من اختبار قاعدة العمل بقيم بسيطة.",
  ],
  m10: [
    "Run the same reproduction on a known broken build first. If it passes there, the check cannot yet detect the regression. Keep the device, input and starting state fixed.",
    "نفّذ الاختبار أولًا على نسخة تعرف أن بها الخطأ. إذا نجح فلن يكشف التراجع بعد. ثبّت الجهاز والمدخل والحالة الابتدائية.",
  ],
  m11: [
    "Keep the app identifier, build number, runtime version and source revision with the artifact. Reproduce failures on that exact build before comparing a new one.",
    "سجّل معرّف التطبيق ورقم البناء وإصدار التشغيل ومراجعة المصدر مع الملف. أعد إنتاج الخطأ على البناء نفسه قبل مقارنته ببناء جديد.",
  ],
};
export function LabChapter({
  lesson: l,
  section,
  ar,
}: {
  lesson: Lesson;
  section: string;
  ar: boolean;
}) {
  const [choice, set] = useState<string>();
  const deep = deeperLabs[l.id];
  const b = labData[l.id],
    c = caseStudies[l.id],
    tr = (en: string, arabic: string) => (ar ? arabic : en);
  const issue = tr(c.issue, b.issue),
    fix = tr(c.fix, b.fix),
    trap = tr(c.trap, b.trap),
    verify = tr(c.check, b.verify),
    rule = tr(b.rule, b.ruleAr),
    why = tr(c.check.split(". ")[0] + ".", c.ar);
  const i = b.before.findIndex((v, k) => v !== b.after[k]),
    x = JSON.stringify(b.inputs[i]),
    before = b.before[i],
    after = b.after[i];
  const demo = (raw: string) => (
    <div className="labCode" dir="ltr">
      <code>{raw}</code>
    </div>
  );
  const native = nativePatterns[l.id];
  const cards = [
    { q: issue, a: fix + " · " + why },
    {
      q: tr("Which example exposes the defect?", "أي مثال يكشف العيب؟"),
      a: x + " → " + before + " / " + after,
    },
    { q: tr("How would you verify the fix?", "كيف تختبر الإصلاح؟"), a: verify },
  ];
  let content: ReactNode;
  switch (section) {
    case "overview":
      content = (
        <>
          <div className="eyebrow">{tr("Field lab", "مختبر تطبيقي")}</div>
          <h3>{issue}</h3>
          <p>{why}</p>
          <div className="labPrompt">
            <strong>{tr("Your task", "مهمتك")}</strong>
            <p>{rule}</p>
          </div>
          <h3>{tr("When you are done", "بعد الانتهاء")}</h3>
          <p>{verify}</p>
          {l.resources.officialDocs.length > 0 && (
            <details>
              <summary>{tr("Official references", "المراجع الرسمية")}</summary>
              {l.resources.officialDocs.map((r, j) => (
                <p key={j}>
                  <a
                    className="link"
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {r.scope || r.url}
                  </a>
                </p>
              ))}
            </details>
          )}
        </>
      );
      break;
    case "concept":
      content = (
        <>
          <h3>{tr("How it works", "كيف تعمل الفكرة؟")}</h3>
          <p>{why}</p>
          <p>{tr(deep.concept,deep.conceptAr)}</p>
          <p>{rule}</p>
          <h3>{tr("Predict the corrected output", "توقّع الناتج الصحيح")}</h3>
          {demo("solve(" + x + ")")}
          {(l.index % 2 ? [before, after] : [after, before]).map((v) => (
            <button
              className="sub labChoice"
              dir="ltr"
              aria-pressed={choice === v}
              key={v}
              onClick={() => set(v)}
            >
              {v}
            </button>
          ))}
          {choice && (
            <div role="status" className="labPrompt">
              {choice === after
                ? tr("Correct. ", "إجابة صحيحة. ")
                : tr(
                    "That is the original result. ",
                    "هذه نتيجة النسخة الأولى. ",
                  )}
              {fix}
            </div>
          )}
          <h3>{tr("A production consideration", "عند التطبيق الفعلي")}</h3>
          <p>{extensions[l.moduleId][ar ? 1 : 0]}</p>
        </>
      );
      break;
    case "walkthrough":
      content = (
        <>
          <h3>{tr("1 · Reproduce the problem", "١ · إعادة إنتاج المشكلة")}</h3>
          <p>{issue}</p>
          {demo("solve(" + x + ") → " + before)}
          <h3>{tr("2 · Change one decision", "٢ · تغيير قرار واحد")}</h3>
          <p>
            {fix}. {why}
          </p>
          {demo(asFunction(b.right))}
          <h3>{tr("3 · Trace the results", "٣ · تتبّع النتائج")}</h3>
          <p>{rule}</p>
          {b.inputs.map((v, k) => (
            <div key={k}>
              <small>
                {tr("Case", "مثال")} {k + 1}
              </small>
              {demo("solve(" + JSON.stringify(v) + ") → " + b.after[k])}
            </div>
          ))}
          <h3>{tr("4 · Apply it in the project", "٤ · التطبيق في المشروع")}</h3>
          <p>
            {tr(
              "Integration sketch. Adapt the imports, helpers and surrounding project to your environment.",
              "مقتطف للتطبيق. عدّل الاستيرادات والدوال المساعدة وسياق المشروع حسب بيئتك.",
            )}
          </p>
          <div dir="ltr">
            <CodeSampleView
              sample={{ code: native, label: l.name, language: "text" }}
            />
          </div>
          <p>{verify}</p>
          <div className="labPrompt"><strong>{tr("On a real project","في مشروع حقيقي")}</strong><p>{tr(deep.exercise,deep.exerciseAr)}</p></div>
        </>
      );
      break;
    case "pitfalls":
      content = (
        <>
          <h3>{tr("What goes wrong", "سبب الخطأ")}</h3>
          <p>{trap}</p>
          <div className="failure">{demo(asFunction(b.wrong))}</div>
          <p>
            {issue} {why}
          </p>
          <h3>{tr("A focused correction", "تصحيح محدد")}</h3>
          <p>{fix}</p>
          {demo(asFunction(b.right))}
          <h3>{tr("A regression check", "اختبار لمنع عودة الخطأ")}</h3>
          {demo(
            "const result = solve(" +
              x +
              ")\nconsole.assert(JSON.stringify(result) === " +
              JSON.stringify(after) +
              ")",
          )}
          <p>{verify}</p>
        </>
      );
      break;
    case "practice":
      content = (
        <>
          <h3>{tr("Repair the function", "أصلح الدالة")}</h3>
          <p>{rule}</p>
          <p>
            {tr(
              "Edit the starter and run it against every sample. Then test the project separately with the evidence checklist.",
              "عدّل الدالة وشغّلها على كل الأمثلة ثم اختبر المشروع بصورة مستقلة باستخدام قائمة التحقق.",
            )}
          </p>
          <h3>{tr("Levels of practice","مستويات التدريب")}</h3>
          <ol className="labLevels">
            <li><strong>{tr("Beginner","مبتدئ")}</strong> {tr("Predict the first example before running it.","توقع المثال الأول قبل التشغيل.")} {demo("solve("+x+")")}</li>
            <li><strong>{tr("Intermediate","متوسط")}</strong> {tr("Repair the function, then predict this additional case.","أصلح الدالة ثم توقع الحالة الإضافية.")} {demo("solve("+JSON.stringify(deep.challenge)+")")}</li>
            <li><strong>{tr("Advanced · device or project","متقدم · جهاز أو مشروع")}</strong> {tr(deep.exercise,deep.exerciseAr)}</li>
          </ol>
          <details>
            <summary>{tr("Hint", "تلميح")}</summary>
            <p>{why}</p>
            {demo(x + " → " + after)}
          </details>
        </>
      );
      break;
    default:
      content = (
        <>
          <h3>{tr("Interview practice", "تدريب المقابلات")}</h3>
          <details>
            <summary>
              {issue} {tr("How would you diagnose this?", "كيف تشخّص المشكلة؟")}
            </summary>
            <p>
              {why} {fix}. {rule}
            </p>
          </details>
          <details>
            <summary>
              {tr(
                "What test would catch the failure?",
                "ما الاختبار الذي يكشف الخطأ؟",
              )}
            </summary>
            <p>{verify}</p>
            {demo("x = " + x + "\n" + before + " → " + after)}
          </details>
          <details>
            <summary>
              {tr(
                "What changes in a real deployment?",
                "ماذا يتغير في التطبيق الفعلي؟",
              )}
            </summary>
            <p>{tr(deep.concept,deep.conceptAr)}</p><p>{tr(deep.exercise,deep.exerciseAr)}</p>
          </details>
          <h3>{tr("Mastery check", "مراجعة الإتقان")}</h3>
          <p>
            {tr(
              "Explain why the first version fails, predict one new input, then verify the change without looking at the solution.",
              "اشرح سبب فشل النسخة الأولى وتوقّع ناتج مدخل جديد ثم تحقّق من التغيير دون النظر للحل.",
            )}
          </p>
          <LessonFlashcards ar={ar} lesson={l} cards={cards} />
        </>
      );
  }
  return (
    <>
      {section === "overview" && (
        <div className="lessonArt">
          <Scene p={l.g} lesson={l} />
        </div>
      )}
      <section
        dir={ar ? "rtl" : "ltr"}
        lang={ar ? "ar" : "en"}
        className="panel padded stack labSection"
      >
        {content}
      </section>
    </>
  );
}
