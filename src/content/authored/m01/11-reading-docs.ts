import { bi, type AuthoredLesson } from "../types";

export const readingDocs: AuthoredLesson = {
  id: "m01-v5-01",
  moduleId: "m01",
  demo: "docsResearch",
  cover: "docs",
  qualityVerified: true,
  overview: {
    hook: bi(
      `No developer memorises every React Native prop, Expo config field or Android command. The skill that separates confident developers from stuck ones is knowing where the authoritative answer lives, checking that it matches your versions, and proving it with a small experiment.`,
      `لا يحفظ أي مطور كل خاصية React Native أو حقل إعداد Expo أو أمر Android. المهارة التي تفصل المطور الواثق عن المتعثر هي معرفة أين توجد الإجابة الموثوقة، والتحقق من مطابقتها لإصداراتك، وإثباتها بتجربة صغيرة.`,
    ),
    why: bi(
      `AI answers, blog posts and old Stack Overflow threads are often correct for a different library version. Official documentation, release notes and package changelogs are maintained by the people who build the tool. Reading them carefully prevents hours of debugging code copied from an incompatible tutorial.`,
      `كثيراً ما تكون إجابات الذكاء الاصطناعي والمدونات وخيوط Stack Overflow القديمة صحيحة لإصدار مكتبة مختلف. أما الوثائق الرسمية وملاحظات الإصدار وسجلات تغييرات الحزم فيصونها من بنوا الأداة. وقراءتها بعناية تمنع ساعات من تصحيح كود منسوخ من شرح غير متوافق.`,
    ),
    useCases: [
      { title: bi("Checking a component prop", "التحقق من خاصية مكوّن"), detail: bi("Read the React Native API reference for FlatList or TextInput to confirm prop names, types and platform support.", "اقرأ مرجع React Native API لـ FlatList أو TextInput لتأكيد أسماء الخصائص وأنواعها ودعم المنصات.") },
      { title: bi("Fixing a version error", "إصلاح خطأ إصدار"), detail: bi("Search the exact error text and check the Expo SDK changelog for the breaking change.", "ابحث عن نص الخطأ الدقيق وافحص سجل تغييرات Expo SDK للتغيير الكاسر.") },
      { title: bi("Choosing the right install command", "اختيار أمر التثبيت الصحيح"), detail: bi("Expo docs tell you whether to use npx expo install or npm install for a library.", "تخبرك وثائق Expo هل تستخدم npx expo install أو npm install لمكتبة.") },
    ],
    prerequisites: [
      bi("You know how to read package.json and run Node/npm commands.", "تعرف كيف تقرأ package.json وتشغّل أوامر Node/npm."),
      bi("You can search the web and open a browser tab.", "تستطيع البحث في الويب وفتح تبويب في المتصفح."),
    ],
    objectives: [
      bi("Rank sources by authority and choose official documentation first.", "رتّب المصادر حسب الموثوقية واختر الوثائق الرسمية أولاً."),
      bi("Check SDK and package versions before following an example.", "تحقق من إصدارات SDK والحزم قبل اتباع أي مثال."),
      bi("Turn a vague problem into a minimal reproduction and a precise docs query.", "حوّل مشكلة غامضة إلى إعادة إنتاج مصغّرة واستعلام دقيق في الوثائق."),
    ],
    outcomes: [
      bi("A documented research note with source URL, version checked and verified result.", "ملاحظة بحث موثقة فيها رابط المصدر والإصدار المتحقق منه والنتيجة المؤكدة."),
      bi("A minimal reproduction file or Snack that isolates one behavior.", "ملف إعادة إنتاج مصغّر أو Snack يعزل سلوكاً واحداً."),
      bi("You can explain why an older tutorial failed against your current Expo SDK.", "تستطيع شرح سبب فشل شرح قديم مع إصدار Expo SDK الحالي."),
    ],
  },
  concept: {
    intro: bi(
      `“Official documentation” is not one website. React Native, Expo, React, TypeScript, Android and every third-party library each publish their own docs. The goal is not to read more pages; it is to find the page that matches the exact tool and version you have installed.`,
      `«الوثائق الرسمية» ليست موقعاً واحداً. React Native وExpo وReact وTypeScript وAndroid وكل مكتبة خارجية تنشر وثائقها الخاصة. الهدف ليس قراءة صفحات أكثر؛ بل إيجاد الصفحة التي تطابق الأداة والإصدار المثبتين لديك بالضبط.`,
    ),
    sections: [
      {
        id: "sources",
        heading: bi("A hierarchy of sources you can trust", "هرم المصادر الموثوقة"),
        body: [
          bi(
            `Start with the primary source: official documentation from the team that owns the API (reactnative.dev, docs.expo.dev, react.dev, typescriptlang.org/docs, developer.android.com). Next, package READMEs and changelogs on npm or GitHub, because they document the exact version you installed. Then release notes and GitHub discussions where maintainers respond.`,
            `ابدأ بالمصدر الأساسي: الوثائق الرسمية من الفريق الذي يملك الواجهة (reactnative.dev وdocs.expo.dev وreact.dev وtypescriptlang.org/docs وdeveloper.android.com). ثم ملفات README وسجلات التغييرات للحزم على npm أو GitHub لأنها توثّق الإصدار المثبت لديك بالضبط. ثم ملاحظات الإصدار ونقاشات GitHub حيث يرد المشرفون.`,
          ),
          bi(
            `Blogs, YouTube tutorials, Stack Overflow answers and AI summaries are secondary. They are useful for intuition and real-world examples, but treat every code snippet as a hypothesis: check it against the primary source and your installed versions before trusting it. A 2019 answer about class components or old React Navigation can compile incorrectly or mislead you completely.`,
            `المدونات وشروحات YouTube وإجابات Stack Overflow وملخصات الذكاء الاصطناعي مصادر ثانوية. تفيد في الحدس والأمثلة الواقعية، لكن اعتبر كل مقتطف كود فرضية: تحقق منه مقابل المصدر الأساسي وإصداراتك المثبتة قبل الثقة به. قد لا يُترجم جواب من 2019 عن مكونات الأصناف أو React Navigation القديم بشكل صحيح أو قد يضللك تماماً.`,
          ),
        ],
        table: {
          headers: [bi("Source", "المصدر"), bi("Use it for", "استخدمه في")],
          rows: [
            [bi("Official docs (reactnative.dev, docs.expo.dev)", "الوثائق الرسمية (reactnative.dev, docs.expo.dev)"), bi("Component props, Expo config, routing, build concepts, SDK guides.", "خصائص المكونات وإعداد Expo والتوجيه ومفاهيم البناء وأدلة SDK.")],
            [bi("Package README / CHANGELOG on npm/GitHub", "README / CHANGELOG للحزمة على npm/GitHub"), bi("Exact API of the installed version, breaking changes and migration notes.", "واجهة الإصدار المثبت بدقة والتغييرات الكاسرة وملاحظات الترحيل.")],
            [bi("Release notes / GitHub issues", "ملاحظات الإصدار / قضايا GitHub"), bi("Known bugs, workarounds and version-specific regressions.", "الأخطاء المعروفة والحلول المؤقتة والانحدارات الخاصة بالإصدار.")],
            [bi("Blogs, videos, forums, AI chat", "المدونات والفيديوهات والمنتديات ومحادثات الذكاء الاصطناعي"), bi("Ideas and explanations only — verify every API and command.", "أفكار وشرح فقط — وتحقق من كل واجهة وأمر.")],
          ],
        },
      },
      {
        id: "version-check",
        heading: bi("Check versions before you copy code", "تحقق من الإصدارات قبل نسخ الكود"),
        body: [
          bi(
            `Expo SDK releases pin compatible versions of React Native, React and Expo Router. A docs page for the latest SDK may describe APIs that do not exist in your installed version. Use the docs version selector (for example “SDK 54” or “React Native 0.81”) and compare it with your project's package.json and npm ls output.`,
            `تربط إصدارات Expo SDK نسخاً متوافقة من React Native وReact وExpo Router. قد تصف صفحة وثائق لأحدث SDK واجهات لا توجد في إصدارك المثبت. استخدم محدد الإصدار في الوثائق (مثلاً «SDK 54» أو «React Native 0.81») وقارنه بملف package.json للمشروع وبمخرجات npm ls.`,
          ),
          bi(
            `When the docs say “install with npx expo install expo-camera”, that command is part of the instruction, not decoration: it chooses the version tested with your SDK. If a tutorial says “npm install expo-camera@latest”, check the package changelog and Expo SDK notes before ignoring the Expo-aware command.`,
            `عندما تقول الوثائق «ثبّت عبر npx expo install expo-camera» فإن ذلك الأمر جزء من التعليمة لا زينة: فهو يختار الإصدار المجرَّب مع SDK لديك. وإذا قال شرح «npm install expo-camera@latest» فافحص سجل تغييرات الحزمة وملاحظات Expo SDK قبل تجاهل الأمر المتوافق مع Expo.`,
          ),
        ],
        code: [
          { label: "Check what is actually installed", language: "text", code: `npm ls expo react-native react expo-router --depth=0
npx expo config --type public
type package.json`, output: "Read the versions printed here before trusting any snippet on the internet." },
        ],
      },
      {
        id: "minimal-repro",
        heading: bi("Search precisely and build a minimal reproduction", "ابحث بدقة وابنِ إعادة إنتاج مصغّرة"),
        body: [
          bi(
            `Vague searches (“app broken”, “expo error”) return noise. Search the exact error line in quotes, without your file paths or personal data, plus the library and version: for example “Unable to resolve module expo-router” expo. Then read the first result from the official domain before scrolling to forums.`,
            `البحث الغامض («التطبيق معطل» أو «خطأ expo») يعيد ضجيجاً. ابحث عن سطر الخطأ الدقيق بين علامتي اقتباس دون مسارات ملفاتك أو بياناتك الشخصية مع المكتبة والإصدار: مثلاً “Unable to resolve module expo-router” expo. ثم اقرأ أول نتيجة من النطاق الرسمي قبل التمرير إلى المنتديات.`,
          ),
          bi(
            `A minimal reproduction is the smallest project or Snack that still shows the problem: one screen, one component, one failing call, exact versions and exact steps. It proves whether the bug is in the library or in your surrounding code, and it is what maintainers ask for in issue templates. Create it in a separate folder so you can delete experiments safely.`,
            `إعادة الإنتاج المصغّرة أصغر مشروع أو Snack ما زال يُظهر المشكلة: شاشة واحدة ومكوّن واحد واستدعاء فاشل واحد وإصدارات دقيقة وخطوات دقيقة. تثبت هل الخطأ في المكتبة أم في كودك المحيط، وهي ما يطلبه المشرفون في قوالب القضايا. أنشئها في مجلد منفصل لتتمكن من حذف التجارب بأمان.`,
          ),
        ],
        bullets: [
          bi("State the expected behavior and the actual behavior in one sentence each.", "اذكر السلوك المتوقع والسلوك الفعلي في جملة لكل منهما."),
          bi("Include exact versions and commands you ran.", "ضمّن الإصدارات الدقيقة والأوامر التي شغّلتها."),
          bi("Remove everything unrelated until the problem disappears — the last removed piece is the clue.", "أزل كل ما هو غير ذي صلة حتى تختفي المشكلة — وآخر قطعة أزلتها هي الدليل."),
          bi("Record the source URL and what you verified, so future-you does not repeat the search.", "سجّل رابط المصدر وما تحققت منه كي لا تكرر البحث مستقبلاً."),
        ],
      },
    ],
    mentalModel: {
      title: bi("A court of evidence, not a popularity contest", "محكمة أدلة لا مسابقة شعبية"),
      body: bi(
        `A code snippet is a witness. Official docs and the installed package source are primary evidence; blogs and forums are hearsay. Your small verification experiment is the judge's test. Never convict your codebase based on hearsay alone.`,
        `مقتطف الكود شاهد. الوثائق الرسمية ومصدر الحزمة المثبت دليل أولي؛ والمدونات والمنتديات سماع. وتجربة التحقق الصغيرة هي اختبار القاضي. لا تُدِن مشروعك بناءً على السماع وحده.`,
      ),
    },
    check: {
      prompt: bi("You find a tutorial that fixes your error with npm install some-package@latest. What should you check first?", "وجدت شرحاً يصلح خطأك بـ npm install some-package@latest. ماذا تفحص أولاً؟"),
      options: [
        { text: bi("Whether the package is Expo-managed and which version matches your installed SDK, using the official Expo docs and package changelog.", "هل تدير Expo الحزمة وأي إصدار يطابق SDK المثبت، عبر وثائق Expo الرسمية وسجل تغييرات الحزمة."), correct: true, feedback: bi("Correct. The latest release may target a newer SDK and break native compatibility.", "صحيح. قد يستهدف أحدث إصدار SDK أحدث ويكسر التوافق الأصلي.") },
        { text: bi("Nothing; tutorials are always tested against your exact versions.", "لا شيء؛ فالشروحات تُختبر دائماً على إصداراتك الدقيقة."), feedback: bi("Incorrect. Tutorials age quickly and rarely state your SDK version.", "غير صحيح. تقدم الشروحات بسرعة ونادراً ما تذكر إصدار SDK لديك.") },
        { text: bi("Whether the blog has many ads.", "هل تحتوي المدونة إعلانات كثيرة."), feedback: bi("Incorrect. Ads are irrelevant to technical compatibility.", "غير صحيح. الإعلانات لا علاقة لها بالتوافق التقني.") },
        { text: bi("The author's follower count.", "عدد متابعي الكاتب."), feedback: bi("Incorrect. Popularity does not prove compatibility with your installed stack.", "غير صحيح. الشعبية لا تثبت التوافق مع حزمك المثبتة.") }] },
    },
  walkthrough: {
    intro: bi("You will answer one real technical question end to end: identify a need, check versions, read the official source, test a minimal reproduction and write a short verified note. The right-hand panel lets you practice the same triage decisions.", "ستجيب عن سؤال تقني حقيقي من البداية إلى النهاية: حدّد الحاجة وتحقق من الإصدارات واقرأ المصدر الرسمي واختبر إعادة إنتاج مصغّرة واكتب ملاحظة موثقة قصيرة. تتيح لك اللوحة اليمنى التدرب على قرارات الفرز نفسها."),
    steps: [
      { id: "question", title: bi("Turn a vague problem into a precise question", "حوّل مشكلة غامضة إلى سؤال دقيق"), goal: bi("Write what you expected, what happened and the exact error.", "اكتب ما توقعت وما حدث والخطأ الدقيق."), explanation: [bi("Suppose a link from your home screen opens a blank screen. Write: “Tapping Link href=/recipe/42 renders nothing on Android. Expected RecipeDetail with id 42. Expo Router version X, Expo SDK Y.” A precise question tells you which docs page and which search terms to use.", "افترض أن رابطاً من الشاشة الرئيسية يفتح شاشة فارغة. اكتب: «الضغط على Link href=/recipe/42 لا يعرض شيئاً على Android. المتوقع RecipeDetail بالمعرف 42. إصدار Expo Router X وExpo SDK Y». السؤال الدقيق يخبرك أي صفحة وثائق وأي كلمات بحث تستخدم.")], expected: bi("A two-line problem statement with expected vs actual behavior and versions.", "بيان مشكلة من سطرين فيه السلوك المتوقع مقابل الفعلي والإصدارات."), verify: bi("Someone who has never seen your project can understand the question.", "شخص لم ير مشروعك قط يستطيع فهم السؤال.") },
      { id: "versions", title: bi("Identify your exact versions", "حدّد إصداراتك الدقيقة"), goal: bi("Know which docs version selector matches your project.", "اعرف أي محدد إصدار في الوثائق يطابق مشروعك."), explanation: [bi("Run npm ls expo react-native react expo-router --depth=0 and npx expo-doctor. Note the Expo SDK major, React Native minor and expo-router major. Those numbers decide whether you read the current docs, an older SDK branch or a migration guide.", "شغّل npm ls expo react-native react expo-router --depth=0 وnpx expo-doctor. دوّن رقم Expo SDK الرئيسي ورقم React Native الثانوي ورقم expo-router الرئيسي. هذه الأرقام تحدد هل تقرأ الوثائق الحالية أم فرع SDK أقدم أم دليل ترحيل.")], code: [{ label: "Command Prompt", language: "text", code: `npm ls expo react-native react expo-router --depth=0\nnpx expo-doctor`, output: "expo@54.x\nreact-native@0.81.x\nexpo-router@6.x" }], expected: bi("A short version list you can quote in your research note.", "قائمة إصدارات قصيرة تستطيع اقتباسها في ملاحظة البحث."), verify: bi("Open docs.expo.dev and switch its SDK selector to the major version printed by npm ls.", "افتح docs.expo.dev وبدّل محدد SDK إلى الإصدار الرئيسي الذي طبعه npm ls.") },
      { id: "read", title: bi("Read the matching official page and check the API", "اقرأ الصفحة الرسمية المطابقة وافحص الواجهة"), goal: bi("Find the documented prop or behavior instead of guessing from snippets.", "اعثر على الخاصية أو السلوك الموثق بدلاً من التخمين من المقتطفات."), explanation: [bi("Use the docs search with the component name and the word you need (for example “expo-router Link href”). Read the signature, prop table, platform notes and linked examples. Check whether the page is for your SDK version and whether the prop is marked Android/iOS/web.", "استخدم بحث الوثائق باسم المكوّن والكلمة التي تحتاجها (مثلاً “expo-router Link href”). اقرأ التوقيع وجدول الخصائص وملاحظات المنصات والأمثلة المرتبطة. تحقق هل الصفحة لإصدار SDK لديك وهل الخاصية معلمة Android/iOS/web."), bi("If the docs show a TypeScript type or default value, compare it with what your editor autocompletes from the installed package. Official docs and local types should agree; if they do not, your installed version differs from the docs version.", "إذا عرضت الوثائق نوع TypeScript أو قيمة افتراضية فقارنها بما يكمله محررك تلقائياً من الحزمة المثبتة. يجب أن تتفق الوثائق الرسمية والأنواع المحلية؛ وإذا اختلفتا فإصدارك المثبت يختلف عن إصدار الوثائق.")], expected: bi("A quoted fact from the matching official page, not a guess.", "حقيقة مقتبسة من الصفحة الرسمية المطابقة لا تخمين."), verify: bi("You can point to the exact docs section and explain how it applies to your version.", "تستطيع الإشارة إلى قسم الوثائق الدقيق وشرح كيف ينطبق على إصدارك.") },
      { id: "repro", title: bi("Build a minimal reproduction and record the result", "ابنِ إعادة إنتاج مصغّرة وسجّل النتيجة"), goal: bi("Prove the behavior in a tiny isolated project and write the verified note.", "أثبت السلوك في مشروع صغير معزول واكتب الملاحظة الموثقة."), explanation: [bi("In a fresh folder or an Expo Snack, include only the failing component and its imports. Add one change at a time until the behavior matches your app. Then write the research note: question, versions, docs URL, what you tried, observed output and the final decision with one sentence explaining why.", "في مجلد جديد أو Expo Snack ضمّن المكوّن الفاشل واستيراداته فقط. أضف تغييراً واحداً في كل مرة حتى يطابق السلوك تطبيقك. ثم اكتب ملاحظة البحث: السؤال والإصدارات ورابط الوثائق وما جربته والمخرجات الملاحظة والقرار النهائي مع جملة تشرح السبب.")], code: [{ label: "research-note.md", language: "text", code: `# Research note: Link to /recipe/42 renders blank

Question: tapping Link href="/recipe/42" renders nothing on Android.
Versions: expo 54.x, expo-router 6.x, react-native 0.81.x
Source: docs.expo.dev (SDK 54) -> Expo Router -> Link / Stack
Finding: the route file must be app/recipe/[id].tsx with export default.
Checked: adb logcat ReactNativeJS:V *:S showed no route match.
Decision: fixed the file location and reloaded; /recipe/42 renders "Recipe number 42".
Why: Expo Router only registers files inside app/.` }], expected: bi("A note another learner can use to solve the same problem without asking you.", "ملاحظة يستطيع متعلم آخر استخدامها لحل المشكلة نفسها دون سؤالك."), verify: bi("Delete the temporary repro project or Snack after recording; the note is the lasting artifact.", "احذف مشروع الإعادة المؤقت أو Snack بعد التسجيل؛ فالملاحظة هي الأثر الدائم.") },
    ],
    finalResult: bi("You turned a vague bug into a precise question, matched docs to your versions, isolated the cause with a minimal reproduction and wrote a verified note.", "حوّلت خطأً غامضاً إلى سؤال دقيق وطابقت الوثائق مع إصداراتك وعزلت السبب بإعادة إنتاج مصغّرة وكتبت ملاحظة موثقة."),
  },
  pitfalls: {
    intro: bi("Bad research wastes more time than it saves. These are the most common traps when reading documentation and answers.", "يهدر البحث السيئ وقتاً أكثر مما يوفر. هذه أشهر الفخاخ عند قراءة الوثائق والإجابات."),
    items: [
      { id: "pitfall-old-blog", title: bi("Copying from an outdated tutorial or answer", "النسخ من شرح أو جواب قديم"), wrong: { label: "Old tutorial", language: "tsx", code: `// 2019 blog post
import { createStackNavigator } from "react-navigation";
const AppNavigator = createStackNavigator({ Home: { screen: Home } });`, explanation: bi("React Navigation 4 and earlier are incompatible with current Expo Router and React Navigation 6/7 APIs.", "إصدارات React Navigation 4 وما قبلها غير متوافقة مع Expo Router وواجهات React Navigation 6/7 الحالية.") }, why: bi("Navigation, component names and config files change across majors. Code from an older tutorial may install an unmaintained package that conflicts with React Native and Expo SDK versions in your project.", "يتغير التنقل وأسماء المكوّنات وملفات الإعداد بين الإصدارات الرئيسية. وقد يثبّت كود من شرح قديم حزمة بلا صيانة تتعارض مع إصدارات React Native وExpo SDK في مشروعك."), error: "Unable to resolve module react-navigation from node_modules", fix: { label: "Current Expo Router", language: "tsx", code: `import { Stack } from "expo-router";
export default function RootLayout() {
  return <Stack />;
}` }, fixExplanation: bi("Prefer the current official Expo Router docs for your SDK version; check the library's major version and install date before copying code.", "فضّل وثائق Expo Router الرسمية الحالية لإصدار SDK لديك؛ وتحقّق من الإصدار الرئيسي للمكتبة وتاريخ نشرها قبل نسخ الكود.") },
      { id: "pitfall-no-version", title: bi("Following a docs page for a different SDK version", "اتباع صفحة وثائق لإصدار SDK مختلف"), wrong: { label: "Docs mismatch", language: "text", code: `# Docs show SDK 54 command and config field
npx expo install some-package
# Your project is on an older SDK where the prop/config differs
# Result: warning or "unknown field" / version mismatch`, explanation: bi("Docs default to the latest SDK; your project may still be on an older release.", "تفترض الوثائق أحدث SDK افتراضياً؛ وقد يكون مشروعك على إصدار أقدم.") }, why: bi("The docs website shows one version at a time. Following the latest page against an older installed SDK produces missing APIs, changed config schema or expo-doctor mismatches.", "يعرض موقع الوثائق إصداراً واحداً في كل مرة. اتباع أحدث صفحة مع SDK أقدم مثبت ينتج واجهات مفقودة أو مخطط إعداد متغيراً أو تعارضات expo-doctor."), error: "Unknown config field or expo-doctor version mismatch warning.", fix: { label: "Command Prompt", language: "text", code: `npx expo config --type public\n# click the SDK version selector on docs.expo.dev and pick the installed major\nnpx expo install --check` }, fixExplanation: bi("Match the docs version selector to your installed SDK, then verify the result with expo-doctor and the local TypeScript types.", "طابق محدد إصدار الوثائق مع SDK المثبت ثم تحقق من النتيجة بـ expo-doctor وأنواع TypeScript المحلية.") },
      { id: "pitfall-no-repro", title: bi("Debugging inside the whole app with no minimal reproduction", "التصحيح داخل التطبيق كله دون إعادة إنتاج مصغّرة"), wrong: { label: "Notebook", language: "text", code: `"My app doesn't work. I changed 6 files and copied 3 snippets. The error is somewhere in there."`, explanation: bi("Too many unknowns at once make it impossible to tell which change caused the failure.", "التجهيلات الكثيرة معاً تجعل تحديد التغيير المسبب للفشل مستحيلاً.") }, why: bi("When five variables change together, you cannot attribute the result. A minimal reproduction removes everything except the one behavior in question, so the cause becomes obvious and shareable.", "عندما تتغير خمسة متغيرات معاً لا تستطيع عزو النتيجة. تزيل إعادة الإنتاج المصغّرة كل شيء عدا السلوك المعني فيصبح السبب واضحاً وقابلاً للمشاركة."), error: "Cannot isolate the bug; helpers cannot reproduce it from your description.", fix: { label: "Method", language: "text", code: `1. Create an empty project or Snack.
2. Add only the failing component and its imports.
3. Confirm the bug still happens.
4. Reintroduce one piece of your app at a time.
5. Record versions, steps and output.` }, fixExplanation: bi("Reduce the problem before asking for help; the reduced case is also the best GitHub issue or learning artifact.", "قلّص المشكلة قبل طلب المساعدة؛ فالحالة المصغّرة أفضل قضية GitHub أو أثر تعلمي أيضاً.") },
    ],
  },
  practice: {
    intro: bi("These tasks need internet access for official docs. The offline simulator lets you rehearse triage decisions, but your real evidence must cite a real page and a real test.", "تحتاج هذه المهام إنترنت للوثائق الرسمية. يتيح المحاكي دون اتصال التدرب على قرارات الفرز، لكن دليلك الحقيقي يجب أن يستشهد بصفحة حقيقية واختبار حقيقي."),
    tasks: [
      { id: "practice-research", kind: "document", title: bi("Write one verified research note", "اكتب ملاحظة بحث موثقة واحدة"), instructions: [bi("Pick a real question from your project, such as “How do I pass a typed param to a dynamic Expo Router route?” or “Which command installs a camera library for my SDK?”.", "اختر سؤالاً حقيقياً من مشروعك مثل «كيف أمرّر معطىً بنوعه إلى مسار ديناميكي في Expo Router؟» أو «أي أمر يثبّت مكتبة كاميرا لإصدار SDK لدي؟»."), bi("Write a note containing: question, installed versions (npm ls), the official docs URL and version selector, the answer, a minimal reproduction or command you ran, observed output and your decision.", "اكتب ملاحظة تحتوي: السؤال والإصدارات المثبتة (npm ls) ورابط الوثائق الرسمية ومحدد الإصدار والإجابة وإعادة إنتاج مصغّرة أو أمراً شغّلته والمخرجات الملاحظة وقرارك.")], hints: [bi("Quote the exact error or API name in your search.", "اقتبس الخطأ الدقيق أو اسم الواجهة في بحثك."), bi("A note without a URL and a version is not verified.", "الملاحظة بلا رابط وإصدار غير موثقة.")], solution: { label: "research-note.md template", language: "text", code: `# Research note: <question>

Installed versions: expo X, react-native Y, <library> Z (from npm ls)
Official source: <url> (docs version selector: <SDK/version>)
Answer: <what the docs say>
Experiment: <command or minimal Snack steps>
Observed: <real output / behavior>
Decision: <what you changed and why it is safe for these versions>` }, expected: bi("A complete note with a real official URL, matching version and observed result.", "ملاحظة كاملة برابط رسمي حقيقي وإصدار مطابق ونتيجة ملاحظة."), verify: bi("Ask a peer to open your URL and reproduce your experiment from the note alone.", "اطلب من زميل فتح رابطك وإعادة تجربة إنتاجك من الملاحظة وحدها.") },
      { id: "practice-repro", kind: "code", title: bi("Create a minimal reproduction Snack", "أنشئ Snack لإعادة إنتاج مصغّرة"), instructions: [bi("Reproduce one component behavior from your app in a minimal Snack or a fresh Expo project with only the imports needed.", "أعد إنتاج سلوك مكوّن واحد من تطبيقك في Snack مصغّر أو مشروع Expo جديد فيه الاستيرادات اللازمة فقط."), bi("Document what you removed, what remained, the versions and whether the behavior matched your app.", "وثّق ما أزلته وما بقي والإصدارات وهل طابق السلوك تطبيقك.")], hints: [bi("If the bug disappears when you remove a provider or wrapper, that wrapper is the next suspect.", "إذا اختفى الخطأ عند إزالة مزوّد أو غلاف فذلك الغلاف هو المشتبه التالي."), bi("Keep the Snack link in your notes; it will help you or a reviewer later.", "أبقِ رابط Snack في ملاحظاتك؛ سيساعدك أو يساعد مراجعاً لاحقاً.")], solution: { label: "Minimal Snack (illustrative)", language: "tsx", code: `import { Text, View } from "react-native";

export default function Repro() {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text>Expected: recipe 42 renders here</Text>
    </View>
  );
}` }, expected: bi("A minimal Snack or project and a short note proving the issue still reproduces.", "Snack أو مشروع مصغّر وملاحظة قصيرة تثبت استمرار ظهور المشكلة."), verify: bi("Have someone else open the minimal link and follow your steps without extra guidance.", "دع شخصاً آخر يفتح الرابط المصغّر ويتبع خطواتك دون إرشاد إضافي.") },
    ],
    rubricIntro: bi("Attach your research note and minimal reproduction link, then tick the rubric below.", "أرفق ملاحظة البحث ورابط إعادة الإنتاج المصغّرة ثم حدّد معايير أدناه."),
  },
  review: {
    quiz: [
      { id: "quiz-source", kind: "mcq", prompt: bi("Which source is most reliable for the exact props of FlatList in your installed React Native version?", "أي مصدر أكثر موثوقية لخصائص FlatList الدقيقة في إصدار React Native المثبت لديك؟"), options: [{ text: bi("The React Native API reference for your installed version, cross-checked with local TypeScript types.", "مرجع React Native API لإصدارك المثبت مع التحقق من أنواع TypeScript المحلية."), correct: true, feedback: bi("Correct. Official versioned API docs plus local types describe what is actually installed.", "صحيح. وثائق API الرسمية حسب الإصدار مع الأنواع المحلية تصف المثبت فعلاً.") }, { text: bi("A 2018 blog post with many likes.", "مقالة مدونة من 2018 بإعجابات كثيرة."), feedback: bi("Incorrect. Popularity does not make an old API current.", "غير صحيح. الشعبية لا تجعل واجهة قديمة حالية.") }, { text: bi("An AI answer with no cited source.", "إجابة ذكاء اصطناعي دون مصدر مذكور."), feedback: bi("Incorrect. Uncited answers may hallucinate props or apply to another version.", "غير صحيح. الإجابات بلا مصدر قد تختلق خصائص أو تنطبق على إصدار آخر.") }, { text: bi("The first Stack Overflow question you find.", "أول سؤال Stack Overflow تجده."), feedback: bi("Incorrect. Forum answers vary by version and are often outdated or about edge cases.", "غير صحيح. تختلف إجابات المنتديات حسب الإصدار وغالباً ما تكون قديمة أو عن حالات خاصة.") }] },
      { id: "quiz-version", kind: "mcq", prompt: bi("The docs page you opened shows SDK 54 but your package.json has Expo SDK 53. What should you do?", "تعرض صفحة الوثائق SDK 54 لكن package.json لديك يحتوي Expo SDK 53. ماذا تفعل؟"), options: [{ text: bi("Use the docs version selector to switch to SDK 53 and re-read the API before coding.", "استخدم محدد إصدار الوثائق للتبديل إلى SDK 53 وأعد قراءة الواجهة قبل البرمجة."), correct: true, feedback: bi("Correct. APIs and config schemas can change between SDK majors.", "صحيح. قد تتغير الواجهات ومخططات الإعداد بين الإصدارات الرئيسية لـ SDK.") }, { text: bi("Copy the SDK 54 code exactly; version differences never matter.", "انسخ كود SDK 54 تماماً؛ فروق الإصدارات لا تهم أبداً."), feedback: bi("Incorrect. Minor and major changes frequently rename props or fields.", "غير صحيح. التغييرات الثانوية والرئيسية غالباً تعيد تسمية الخصائص أو الحقول.") }, { text: bi("Upgrade your SDK immediately because the docs are newer.", "رقِّ SDK فوراً لأن الوثائق أحدث."), feedback: bi("Incorrect. Upgrading the SDK is planned work with native and dependency impacts, not an automatic reaction to a docs page.", "غير صحيح. ترقية SDK عمل مخطط له بتأثيرات أصلية وتبعيات وليست رد فعل تلقائياً على صفحة وثائق.") }, { text: bi("Ignore the docs and guess.", "تجاهل الوثائق وخمّن."), feedback: bi("Incorrect. Switch the docs to your version; guessing wastes time.", "غير صحيح. بدّل الوثائق إلى إصدارك؛ التخمين يهدر الوقت.") }] },
      { id: "quiz-repro", kind: "mcq", prompt: bi("What makes a good minimal reproduction?", "ما الذي يجعل إعادة الإنتاج المصغّرة جيدة؟"), options: [{ text: bi("The smallest isolated project that still shows the problem, with exact versions and steps.", "أصغر مشروع معزول ما زال يُظهر المشكلة مع الإصدارات والخطوات الدقيقة."), correct: true, feedback: bi("Correct. It isolates the cause and lets others reproduce it quickly.", "صحيح. تعزل السبب وتتيح للآخرين إعادة إنتاجه سريعاً.") }, { text: bi("A ZIP of your entire app with no instructions.", "ملف ZIP لتطبيقك كله دون تعليمات."), feedback: bi("Incorrect. Clutter hides the cause and makes reproduction slow.", "غير صحيح. الفوضى تخفي السبب وتبطئ إعادة الإنتاج.") }, { text: bi("A screenshot of red text without versions.", "لقطة شاشة لنص أحمر دون إصدارات."), feedback: bi("Incorrect. A screenshot misses the code, versions and stack details needed to reproduce.", "غير صحيح. اللقطة تفقد الكود والإصدارات وتفاصيل الحزمة اللازمة لإعادة الإنتاج.") }, { text: bi("A description that says “it does not work” with no expected result.", "وصف يقول «لا يعمل» دون نتيجة متوقعة."), feedback: bi("Incorrect. Expected versus actual behavior is essential context.", "غير صحيح. السلوك المتوقع مقابل الفعلي سياق أساسي.") }] },
    ],
    interview: [
      { question: bi("How do you evaluate an unfamiliar technical answer you found online?", "كيف تقيّم إجابة تقنية غير مألوفة وجدتها على الإنترنت؟"), answer: bi("I check the source and date, identify the library versions it targets, compare the API with official docs for my installed versions and local TypeScript types, and test the smallest relevant example in an isolated project. If the answer contradicts the official docs or my package source, I trust primary sources and my verified experiment; I also record the source and result for later.", "أفحص المصدر والتاريخ وأحدد إصدارات المكتبات التي يستهدفها وأقارن الواجهة بالوثائق الرسمية لإصداراتي المثبتة وأنواع TypeScript المحلية وأختبر أصغر مثال ذي صلة في مشروع معزول. وإذا تعارضت الإجابة مع الوثائق الرسمية أو مصدر الحزمة أثق بالمصادر الأولية وتجربتي المتحقق منها؛ وأسجّل المصدر والنتيجة لاحقاً.") },
      { question: bi("What is a minimal reproduction and why do maintainers insist on one?", "ما هي إعادة الإنتاج المصغّرة ولماذا يصر المشرفون عليها؟"), answer: bi("It is the smallest self-contained example that still demonstrates the bug, with exact versions and steps. It removes project-specific noise, proves whether the issue is in the library or surrounding code, gives maintainers a fast way to verify a fix and becomes a regression test once fixed.", "هي أصغر مثال مكتفٍ ذاتياً ما زال يوضح الخطأ مع الإصدارات والخطوات الدقيقة. تزيل ضجيج المشروع وتثبت هل المشكلة في المكتبة أم الكود المحيط وتمنح المشرفين طريقة سريعة للتحقق من الإصلاح وتصبح اختبار انحدار بعد الإصلاح.") },
    ],
    summary: [
      bi("Prefer primary sources: official versioned docs, package READMEs/changelogs and maintainer release notes.", "فضّل المصادر الأولية: الوثائق الرسمية حسب الإصدار وملفات README/سجلات تغييرات الحزم وملاحظات إصدار المشرفين."),
      bi("Check installed versions (package.json, npm ls, expo-doctor) before applying any snippet; match the docs version selector.", "تحقق من الإصدارات المثبتة (package.json وnpm ls وexpo-doctor) قبل تطبيق أي مقتطف؛ وطابق محدد إصدار الوثائق."),
      bi("Search exact error text, read the matching API section and build a minimal reproduction to test the behavior.", "ابحث عن نص الخطأ الدقيق واقرأ قسم الواجهة المطابق وابنِ إعادة إنتاج مصغّرة لاختبار السلوك."),
      bi("Record question, versions, source, experiment and decision in a short verified research note.", "سجّل السؤال والإصدارات والمصدر والتجربة والقرار في ملاحظة بحث موثقة قصيرة."),
    ],
    mastery: [
      bi("I can rank documentation sources and explain why official versioned docs are primary.", "أستطيع ترتيب مصادر التوثيق وشرح لماذا الوثائق الرسمية حسب الإصدار أولية."),
      bi("I checked my project's installed versions and matched the docs version selector.", "تحققت من إصدارات مشروعي المثبتة وطابقت محدد إصدار الوثائق."),
      bi("I wrote a verified research note with a real URL, version, experiment and observed output.", "كتبت ملاحظة بحث موثقة برابط حقيقي وإصدار وتجربة ومخرجات ملاحظة."),
      bi("I built a minimal reproduction that isolates one behavior without the whole app.", "بنيت إعادة إنتاج مصغّرة تعزل سلوكاً واحداً دون التطبيق كله."),
    ],
  },
};
