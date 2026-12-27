import { bi, type AuthoredLesson } from "../types";

export const buildModes: AuthoredLesson = {
  id: "m01-l04",
  moduleId: "m01",
  demo: "buildModes",
  cover: "buildModes",
  qualityVerified: true,
  overview: {
    hook: bi(
      `The same React Native code can produce a slow, chatty debugging app or a fast, signed app ready for Google Play. The difference is the build mode, and testing only the debug version hides bugs that users will see.`,
      `قد ينتج كود React Native نفسه تطبيق تصحيح بطيئاً وكثير الرسائل أو تطبيقاً سريعاً وموقّعاً جاهزاً لـ Google Play. الفرق هو وضع البناء، واختبار نسخة التصحيح فقط يخفي أخطاء سيراها المستخدمون.`,
    ),
    why: bi(
      `Development builds include Fast Refresh, developer menus, detailed warnings and unminified JavaScript so you can iterate quickly. Production builds strip those aids, minify code, compile to Hermes bytecode and are signed for distribution. Behavior differs: a bug that only appears in release (or only in development) is common.`,
      `تتضمن نسخ التطوير Fast Refresh وقوائم المطور وتحذيرات مفصلة وJavaScript غير مصغّر لتكرّر بسرعة. أما نسخ الإنتاج فتحذف هذه المساعدات وتصغّر الكود وتترجمه إلى شيفرة Hermes وتُوقّع للتوزيع. ويختلف السلوك: فالأخطاء التي تظهر في الإصدار فقط (أو في التطوير فقط) شائعة.`,
    ),
    useCases: [
      { title: bi("Daily coding", "البرمجة اليومية"), detail: bi("Use a development build with Fast Refresh and developer tools while implementing features.", "استخدم نسخة تطوير مع Fast Refresh وأدوات المطور أثناء تنفيذ الميزات.") },
      { title: bi("Pre-release QA", "فحص ما قبل الإصدار"), detail: bi("Install a preview release build on real phones to test performance, animations and permissions.", "ثبّت نسخة معاينة إصدار على هواتف حقيقية لاختبار الأداء والحركات والصلاحيات.") },
      { title: bi("Store submission", "إرسال المتجر"), detail: bi("Build a signed production AAB or APK from a clean tagged commit.", "ابنِ AAB أو APK إنتاجياً موقّعاً من commit نظيف موسوم.") },
    ],
    prerequisites: [
      bi("You can run the app in Expo Go or a development build on Android.", "تستطيع تشغيل التطبيق في Expo Go أو نسخة تطوير على Android."),
      bi("You can read terminal output and basic environment variables.", "تستطيع قراءة مخرجات الطرفية ومتغيرات البيئة الأساسية."),
    ],
    objectives: [
      bi("Compare development and production builds across tooling, bundle, signing and behavior.", "قارن بين نسخ التطوير والإنتاج في الأدوات والحزمة والتوقيع والسلوك."),
      bi("Explain what __DEV__ changes and where it is safe to use.", "اشرح ما يغيّره __DEV__ وأين يُستخدم بأمان."),
      bi("Produce and verify a preview/release Android build without confusing it with debug.", "أنتج وتحقق من بناء Android للمعاينة أو الإصدار دون الخلط مع التصحيح."),
    ],
    outcomes: [
      bi("A comparison table of development versus production builds with commands.", "جدول مقارنة بين نسخ التطوير والإنتاج مع الأوامر."),
      bi("You observed __DEV__ printing true in development and false in a release build.", "لاحظت أن __DEV__ يطبع true في التطوير وfalse في بناء الإصدار."),
      bi("You can explain why console.log and redboxes disappear in production.", "تستطيع شرح سبب اختفاء console.log والشاشات الحمراء في الإنتاج."),
    ],
  },
  concept: {
    intro: bi(
      `Build mode is not a preference; it changes the JavaScript bundle, the native packaging and what the runtime exposes. React Native exposes the boolean global __DEV__ so your code can branch between development-only checks and production behavior.`,
      `وضع البناء ليس تفضيلاً؛ بل يغيّر حزمة JavaScript والتغليف الأصلي وما يكشفه وقت التشغيل. يكشف React Native المتغير العام المنطقي __DEV__ ليفرّع كودك بين فحوص التطوير وسلوك الإنتاج.`,
    ),
    sections: [
      {
        id: "compare",
        heading: bi("What changes between the modes", "ما الذي يتغير بين الوضعين"),
        body: [
          bi(
            `A development build loads JavaScript from Metro (often on port 8081), keeps Fast Refresh, shows the developer menu and yellow/red boxes and does not minify code. It is signed with a debug keystore and is not meant for users.`,
            `تحمّل نسخة التطوير JavaScript من Metro (غالباً على المنفذ 8081) وتُبقي Fast Refresh وتعرض قائمة المطور والمربعات الصفراء والحمراء ولا تصغّر الكود. وتُوقّع بمخزن مفاتيح تصحيح وليست موجهة للمستخدمين.`,
          ),
          bi(
            `A production/release build embeds a minified JavaScript bundle (often compiled to Hermes bytecode), disables the developer menu and Fast Refresh, hides development warnings and is signed with your release keystore. It starts faster, uses less memory and is what stores accept.`,
            `تضمّن نسخة الإنتاج/الإصدار حزمة JavaScript مصغّرة (تُترجم غالباً إلى شيفرة Hermes) وتعطّل قائمة المطور وFast Refresh وتخفي تحذيرات التطوير وتُوقّع بمخزن مفاتيح الإصدار. تبدأ أسرع وتستهلك ذاكرة أقل وهي ما تقبله المتاجر.`,
          ),
        ],
        table: {
          headers: [bi("Property", "الخاصية"), bi("Development", "التطوير"), bi("Production", "الإنتاج")],
          rows: [
            [bi("JavaScript source", "مصدر JavaScript"), bi("Served live by Metro", "يُقدَّم حياً من Metro"), bi("Embedded minified bundle / Hermes bytecode", "حزمة مصغّرة مضمّنة / شيفرة Hermes")],
            [bi("__DEV__", "__DEV__"), bi("true", "true"), bi("false", "false")],
            [bi("Fast Refresh & dev menu", "Fast Refresh وقائمة المطور"), bi("Enabled", "مفعّلة"), bi("Disabled", "معطّلة")],
            [bi("Warnings and redboxes", "التحذيرات والمربعات الحمراء"), bi("Detailed overlays", "طبقات مفصلة"), bi("Not shown to users", "لا تظهر للمستخدمين")],
            [bi("Signing", "التوقيع"), bi("Debug keystore", "مخزن مفاتيح التصحيح"), bi("Release keystore", "مخزن مفاتيح الإصدار")],
            [bi("Typical command", "الأمر المعتاد"), bi("npx expo start / npx expo run:android", "npx expo start / npx expo run:android"), bi("eas build -p android --profile production (AAB)", "eas build -p android --profile production (AAB)")],
          ],
        },
      },
      {
        id: "dev-flag",
        heading: bi("Using __DEV__ responsibly", "__DEV__ والاستخدام المسؤول"),
        body: [
          bi(
            `__DEV__ is true in development and false in production bundles. Use it for diagnostics or expensive validation that should not run for users, for example logging render counts or showing a debug panel. Do not use it to hide broken features or to store secrets: everything in the JavaScript bundle is still on the device and can be inspected.`,
            `تكون __DEV__ بقيمة true في التطوير وfalse في حزم الإنتاج. استخدمها للتشخيص أو التحقق المكلف الذي لا يجب أن يعمل للمستخدمين، مثلاً تسجيل عدد إعادات العرض أو عرض لوحة تصحيح. لا تستخدمها لإخفاء ميزات معطوبة أو لتخزين أسرار: فكل ما في حزمة JavaScript يبقى على الجهاز ويمكن فحصه.`,
          ),
          bi(
            `A common pattern logs only in development: if (__DEV__) { console.log("render", count); }. Another guards a development-only menu. Keep production code paths clean and test both modes when behavior depends on the flag.`,
            `من الأنماط الشائعة التسجيل في التطوير فقط: if (__DEV__) { console.log("render", count); }. ونمط آخر يحمي قائمة خاصة بالتطوير. أبقِ مسارات كود الإنتاج نظيفة واختبر الوضعين عندما يعتمد السلوك على الراية.`,
          ),
        ],
        code: [
          {
            label: "App.tsx",
            language: "tsx",
            code: `import { Text, View } from "react-native";

export default function App() {
  if (__DEV__) {
    console.log("Development mode: verbose logging is on");
  }
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text>Mode: {__DEV__ ? "development" : "production"}</Text>
    </View>
  );
}`,
            output: "Development screen shows “Mode: development”; release build shows “Mode: production”.",
          },
        ],
      },
      {
        id: "expo-builds",
        heading: bi("Expo Go, development build, preview and production", "Expo Go ونسخة التطوير والمعاينة والإنتاج"),
        body: [
          bi(
            `Expo Go is a prebuilt sandbox, not your app. A development build is your app compiled in debug mode with a dev client. A preview build is a release-mode build signed with an internal distribution key for testers. A production build is optimized and signed for Google Play; it produces an Android App Bundle (.aab).`,
            `Expo Go صندوق رمل مبني مسبقاً وليس تطبيقك. ونسخة التطوير هي تطبيقك المُجمَّع بوضع التصحيح مع عميل تطوير. ونسخة المعاينة بناء بوضع الإصدار موقّع بمفتاح توزيع داخلي للمختبرين. ونسخة الإنتاج محسّنة وموقّعة لـ Google Play وتنتج حزمة Android App Bundle ‏(.aab).`,
          ),
          bi(
            `With EAS Build, profiles live in eas.json: development uses developmentClient, preview sets distribution: internal, production builds an AAB. Locally, npx expo run:android --variant release compiles a release build with your local Android toolchain. Always bump android.versionCode for every store upload.`,
            `مع EAS Build تعيش ملفات التعريف في eas.json: يستخدم development العميل developmentClient ويضبط preview القيمة distribution: internal ويبني production ملف AAB. ومحلياً يجمّع npx expo run:android --variant release بناء إصدار بسلسلة أدوات Android المحلية. وارفع android.versionCode دائماً مع كل رفع للمتجر.`,
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `# Development build (debug, connects to Metro)
npx expo run:android

# Local release build for testing
npx expo run:android --variant release

# Cloud builds with EAS profiles
eas build -p android --profile preview
eas build -p android --profile production`,
            output: "Preview installs directly on internal testers; production yields an AAB for the store track.",
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Debug logs are not a monitoring strategy", "سجلات التصحيح ليست استراتيجية مراقبة"),
          body: bi(
            "console.log output and redboxes are development aids. In production they are stripped or invisible; use a crash/error reporting service and proper logging for real diagnostics.",
            "مخرجات console.log والمربعات الحمراء مساعدات تطوير. في الإنتاج تُحذف أو لا تظهر؛ استخدم خدمة إبلاغ عن الأعطال وتسجيلاً مناسباً للتشخيص الحقيقي.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Rehearsal room versus concert hall", "غرفة التدريب مقابل قاعة الحفل"),
      body: bi(
        `Development is the rehearsal room: lights on, director shouting notes (warnings), you can stop and restart instantly. Production is the concert: no notes from the director, optimized sound and lighting, and the audience sees only the polished performance. Always rehearse the final show at least once.`,
        `التطوير غرفة التدريب: الأضواء مفتوحة والمخرج يصيح بالملاحظات (التحذيرات) ويمكنك التوقف وإعادة البداية فوراً. والإنتاج هو الحفل: لا ملاحظات من المخرج وصوت وإضاءة محسّنان والجمهور يرى الأداء المصقول فقط. تدرّب على العرض النهائي مرة واحدة على الأقل.`,
      ),
    },
    check: {
      prompt: bi("You add if (__DEV__) { console.log(...) } and build a production release. What happens to the log?", "أضفت if (__DEV__) { console.log(...) } وبنيت إصدار إنتاج. ماذا يحدث للسجل؟"),
      options: [
        { text: bi("It does not run because __DEV__ is false in production builds.", "لا يعمل لأن __DEV__ تكون false في بناءات الإنتاج."), correct: true, feedback: bi("Correct. Production bundles set __DEV__ to false and minifiers can drop the dead branch.", "صحيح. تضبط حزم الإنتاج __DEV__ على false ويمكن للمصغّرات حذف الفرع الميت.") },
        { text: bi("It prints to the user's screen as a red box.", "يطبع على شاشة المستخدم كمربع أحمر."), feedback: bi("Incorrect. Redboxes are a development overlay and are absent in production.", "غير صحيح. المربعات الحمراء طبقة تطوير ولا وجود لها في الإنتاج.") },
        { text: bi("It uploads the log to GitHub automatically.", "يرفع السجل إلى GitHub تلقائياً."), feedback: bi("Incorrect. Logging never uploads anything to GitHub.", "غير صحيح. التسجيل لا يرفع شيئاً إلى GitHub أبداً.") },
        { text: bi("__DEV__ throws an error in release builds.", "تطلق __DEV__ خطأً في بناءات الإصدار."), feedback: bi("Incorrect. __DEV__ is a normal boolean constant in every bundle.", "غير صحيح. __DEV__ ثابت منطقي عادي في كل حزمة.") }] },
  },
  walkthrough: {
    intro: bi("You will observe development behavior, then compare it with a release build. The simulator on the right lets you flip modes and see what changes before building on your machine.", "ستلاحظ سلوك التطوير ثم تقارنه ببناء إصدار. يتيح لك المحاكي على اليمين تبديل الوضعين ورؤية ما يتغير قبل البناء على جهازك."),
    steps: [
      { id: "dev-mode", title: bi("Inspect development mode", "افحص وضع التطوير"), goal: bi("See Metro, Fast Refresh, developer menu and __DEV__ in action.", "شاهد Metro وFast Refresh وقائمة المطور و__DEV__ أثناء العمل."), explanation: [bi("Run npx expo start and open the app on Android. Shake the device (or press m in the terminal) to open the developer menu. Add a temporary component that renders __DEV__ ? \"DEV\" : \"PROD\" and confirms DEV. Notice warnings appear as yellow boxes and errors as red screens.", "شغّل npx expo start وافتح التطبيق على Android. هزّ الجهاز (أو اضغط m في الطرفية) لفتح قائمة المطور. أضف مكوّناً مؤقتاً يعرض __DEV__ ? \"DEV\" : \"PROD\" ويتأكد من DEV. لاحظ ظهور التحذيرات كمربعات صفراء والأخطاء كشاشات حمراء.")], expected: bi("The screen shows DEV and the developer menu opens.", "تعرض الشاشة DEV وتُفتح قائمة المطور."), verify: bi("Press r in the Expo terminal to reload; the app reloads from Metro.", "اضغط r في طرفية Expo لإعادة التحميل؛ يعيد التطبيق التحميل من Metro.") },
      { id: "release-build", title: bi("Build and install a local release variant", "ابنِ وثبّت نسخة إصدار محلية"), goal: bi("Produce a release APK and observe the differences.", "أنتج APK إصدار ولاحظ الفروق."), explanation: [bi("With an emulator or phone connected, run npx expo run:android --variant release. The first build compiles native code and can take several minutes. When it launches, the screen shows PROD, the developer menu is gone, and JavaScript loads from the embedded bundle instead of Metro.", "مع محاكٍ أو هاتف موصول شغّل npx expo run:android --variant release. يجمّع البناء الأول الكود الأصلي وقد يستغرق دقائق. عند تشغيله تعرض الشاشة PROD وتختفي قائمة المطور وتُحمَّل JavaScript من الحزمة المضمّنة لا من Metro.")], code: [{ label: "Command Prompt", language: "text", code: `npx expo run:android --variant release\n# stop Metro first to prove the release build does not need it` }], expected: bi("The release app launches without Metro and shows PROD.", "يبدأ تطبيق الإصدار دون Metro ويعرض PROD."), verify: bi("Stop the Metro server, reopen the installed app from the launcher and confirm it still loads.", "أوقف خادم Metro وأعد فتح التطبيق المثبت من قائمة التطبيقات وتأكد من أنه ما زال يعمل."), troubleshoot: [{ problem: bi("Release build installs but shows a white screen", "يُثبَّت بناء الإصدار لكنه يعرض شاشة بيضاء"), fix: bi("Read adb logcat ReactNativeJS:V *:S and *:E for the first error; common causes are a missing native module in a development-only setup or a crash in code guarded by __DEV__.", "اقرأ adb logcat ReactNativeJS:V *:S و*:E لأول خطأ؛ من الأسباب الشائعة وحدة أصلية ناقصة في إعداد التطوير فقط أو انهيار في كود محمي بـ __DEV__.") }] },
      { id: "eas-profiles", title: bi("Inspect EAS build profiles", "افحص ملفات تعريف EAS"), goal: bi("Understand how a team produces preview and production builds consistently.", "افهم كيف ينتج الفريق بناءات المعاينة والإنتاج باستمرار."), explanation: [bi("If you use EAS, run eas build:configure once to create eas.json. Open it and identify the development, preview and production profiles: development uses a development client, preview distributes internally as an APK for testers, production produces an AAB signed for the store.", "إذا استخدمت EAS فشغّل eas build:configure مرة لإنشاء eas.json. افتحه وحدّد ملفات تعريف development وpreview وproduction: يستخدم development عميل تطوير، ويوزّع preview داخلياً كـ APK للمختبرين، وينتج production ملف AAB موقّعاً للمتجر.")], code: [{ label: "eas.json (abridged)", language: "json", code: `{
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview": { "distribution": "internal", "android": { "buildType": "apk" } },
    "production": { "android": { "buildType": "app-bundle" } }
  }
}` }], expected: bi("You can point to which profile produces an installable APK for testers and which produces the store AAB.", "تستطيع تحديد أي ملف تعريف ينتج APK قابلاً للتثبيت للمختبرين وأيهما ينتج AAB للمتجر."), verify: bi("Explain why preview and production must not share signing or version codes blindly.", "اشرح لماذا لا يجب أن يتشارك المعاينة والإنتاج التوقيع أو أرقام الإصدارات دون وعي.") },
      { id: "qa", title: bi("Check release behavior before shipping", "افحص سلوك الإصدار قبل الشحن"), goal: bi("Catch release-only bugs with a short verification pass.", "اكتشف أخطاء الإصدار فقط بجولة تحقق قصيرة."), explanation: [bi("On the release build, check cold start time, scrolling in long lists, image loading, keyboard behavior and one error path. Watch logcat *:E while you navigate. Anything that relies on console.log or developer overlays is now invisible, so note what real evidence you have.", "على بناء الإصدار افحص زمن البدء البارد والتمرير في القوائم الطويلة وتحميل الصور وسلوك لوحة المفاتيح ومسار خطأ واحداً. راقب logcat *:E أثناء التنقل. كل ما يعتمد على console.log أو طبقات المطور غير مرئي الآن، لذا دوّن الأدلة الحقيقية المتاحة.")], expected: bi("A short release QA note with one observed difference and one checked flow.", "ملاحظة فحص إصدار قصيرة فيها فرق ملاحظ واحد وتدفق متحقق منه."), verify: bi("Compare the same flow in development and release and record the difference in setup-notes.md.", "قارن التدفق نفسه في التطوير والإصدار وسجّل الفرق في setup-notes.md.") },
    ],
    finalResult: bi("You can explain and demonstrate the difference between development and production builds and have verified a release build without Metro.", "تستطيع شرح والبرهنة على الفرق بين بناءي التطوير والإنتاج وتحققّت من بناء إصدار دون Metro."),
  },
  pitfalls: {
    intro: bi("Build-mode mistakes range from minor confusion to shipping an unoptimized or insecure app. These three matter most for beginners.", "تتراوح أخطاء وضع البناء من ارتباك بسيط إلى شحن تطبيق غير محسّن أو غير آمن. هذه الثلاثة تهم المبتدئين أكثر."),
    items: [
      { id: "pitfall-only-expo-go", title: bi("Testing only in Expo Go", "الاختبار في Expo Go فقط"), wrong: { label: "Command Prompt", language: "text", code: `npx expo start\n# tested in Expo Go only, never built a release`, explanation: bi("Expo Go hides native build errors, splash/icon issues and release-only crashes.", "يخفي Expo Go أخطاء البناء الأصلي ومشاكل شاشة البداية والأيقونة وأعطال الإصدار فقط.") }, why: bi("Expo Go is a fixed sandbox with its own configuration. Your app's icon, splash screen, permissions, native modules and release signing are never exercised.", "Expo Go صندوق رمل ثابت بإعداداته الخاصة. لا تُختبر أيقونة تطبيقك وشاشة بدايته وصلاحياته ووحداته الأصلية وتوقيعه للإصدار إطلاقاً."), error: "Works in Expo Go; crashes or looks wrong in the installed APK/AAB.", fix: { label: "Command Prompt", language: "text", code: `npx expo run:android\n# then a release check:\nnpx expo run:android --variant release` }, fixExplanation: bi("Exercise a development build for native behavior and a preview/release build before any submission.", "اختبر نسخة تطوير للسلوك الأصلي ونسخة معاينة أو إصدار قبل أي إرسال.") },
      { id: "pitfall-debug-in-prod", title: bi("Building release with debug signing or a debug build type", "بناء الإصدار بتوقيع تصحيح أو نوع بناء تصحيح"), wrong: { label: "gradle / eas config", language: "json", code: `{ "build": { "production": { "android": { "buildType": "apk" } } } }\n# or shipping app-debug.apk to testers`, explanation: bi("A debug APK includes dev support and cannot be uploaded to Play; shipping it is a security and performance problem.", "يتضمن APK التصحيح دعم التطوير ولا يمكن رفعه إلى Play؛ وشحنه مشكلة أمنية وأداء.") }, why: bi("Google Play requires a release-signed Android App Bundle. Debug builds expose debugging interfaces and slow JavaScript execution.", "يتطلب Google Play حزمة Android App Bundle موقّعة للإصدار. وتكشف بناءات التصحيح واجهات التصحيح وتبطئ تنفيذ JavaScript."), error: "You uploaded an APK or Android App Bundle that was signed in debug mode.", fix: { label: "eas.json", language: "json", code: `{ "build": { "production": { "android": { "buildType": "app-bundle" } } } }` }, fixExplanation: bi("Use a production profile that outputs an app-bundle signed with a release keystore, and keep preview APKs for internal testing only.", "استخدم ملف تعريف إنتاج ينتج app-bundle موقّعاً بمخزن مفاتيح إصدار وأبقِ APK المعاينة للاختبار الداخلي فقط.") },
      { id: "pitfall-secret-in-bundle", title: bi("Hiding secrets behind __DEV__ or in the JS bundle", "إخفاء الأسرار خلف __DEV__ أو داخل حزمة JavaScript"), wrong: { label: "src/config.ts", language: "ts", code: `export const API_KEY = __DEV__ ? "dev-key" : "live-secret-key-123";`, explanation: bi("Both branches are shipped in the JavaScript bundle and can be extracted from the APK.", "يُشحن الفرعان في حزمة JavaScript ويمكن استخراجهما من APK.") }, why: bi("JavaScript is not compiled to native machine code; it remains inspectable even when minified. __DEV__ only selects a branch at runtime, it does not encrypt anything.", "لا تُترجم JavaScript إلى شيفرة آلة أصلية؛ بل تبقى قابلة للفحص حتى بعد التصغير. تختار __DEV__ فرعاً وقت التشغيل فقط ولا تشفّر شيئاً."), error: "Secret key found in app bundle during security review.", fix: { label: "Architecture", language: "text", code: `Keep secrets on your backend.
The app calls your API with a short-lived user token.
Store tokens in expo-secure-store, never in source files.` }, fixExplanation: bi("Treat every string in the JS bundle as public. Move privileged operations and long-lived secrets to a server you control.", "اعتبر كل نص في حزمة JS عاماً. انقل العمليات ذات الصلاحية والأسرار طويلة العمر إلى خادم تتحكم به.") },
    ],
  },
  practice: {
    intro: bi("Use your real project and device for these tasks. The simulator illustrates mode differences but does not build an APK.", "استخدم مشروعك وجهازك الحقيقيين لهذه المهام. يوضح المحاكي فروق الأوضاع لكنه لا يبني APK."),
    tasks: [
      { id: "practice-mode-table", kind: "simulator", title: bi("Complete the development vs production audit", "أكمل تدقيق التطوير مقابل الإنتاج"), instructions: [bi("In the simulator, switch between Development and Production and record what changes for bundle, __DEV__, developer menu, warnings, performance and signing.", "في المحاكي بدّل بين التطوير والإنتاج وسجّل ما يتغير في الحزمة و__DEV__ وقائمة المطور والتحذيرات والأداء والتوقيع."), bi("Then find the equivalent settings in your mobile-lab app.json (version, android.package, icon, splash) and list what a store build needs.", "ثم ابحث عن الإعدادات المكافئة في app.json في mobile-lab (version وandroid.package والأيقونة وشاشة البداية) واسرد ما يحتاجه بناء المتجر.")], hints: [bi("A store AAB needs a unique android.package and a versionCode that increases each upload.", "يحتاج AAB المتجر حزمة android.package فريدة وversionCode يتزايد مع كل رفع."), bi("Development logs disappear from overlays in production; they do not become a crash report.", "تختفي سجلات التطوير من الطبقات في الإنتاج ولا تتحول إلى تقرير أعطال.")], solution: { label: "Audit summary", language: "text", code: `Bundle:        Metro-served JS -> embedded minified/Hermes bundle
__DEV__:       true -> false
Dev menu:      available -> disabled
Warnings:      yellow/red overlays -> hidden
Signing:       debug keystore -> release keystore
Store output:  not suitable -> signed AAB with unique versionCode` }, expected: bi("A complete mode comparison and a store-readiness list for app.json.", "مقارنة أوضاع كاملة وقائمة جهوزية المتجر لـ app.json."), verify: bi("Run npx expo-doctor after checking app.json; configuration problems should be resolved before a release build.", "شغّل npx expo-doctor بعد فحص app.json؛ يجب حل مشاكل الإعداد قبل بناء الإصدار.") },
      { id: "practice-release-build", kind: "command", title: bi("Build and compare a local release app", "ابنِ وقارن تطبيق إصدار محلياً"), instructions: [bi("Run your Expo app in development, record what the __DEV__ label prints, then build with npx expo run:android --variant release and record the label again.", "شغّل تطبيق Expo في التطوير وسجّل ما تطبعه راية __DEV__ ثم ابنِ بـ npx expo run:android --variant release وسجّل الراية مجدداً."), bi("Stop Metro, reopen the release app, navigate two screens and save one logcat *:E excerpt (or state that it was empty).", "أوقف Metro وأعد فتح تطبيق الإصدار وتنقل بين شاشتين واحفظ مقتطف logcat *:E واحداً (أو اذكر أنه كان فارغاً).")], hints: [bi("If the release build fails, read the first Gradle error line; missing ANDROID_HOME or JDK mismatch are common.", "إذا فشل بناء الإصدار فاقرأ أول سطر خطأ من Gradle؛ غياب ANDROID_HOME أو تعارض JDK شائعان."), bi("Proof that release works offline from Metro is reopening it after stopping the dev server.", "إثبات عمل الإصدار دون Metro هو إعادة فتحه بعد إيقاف خادم التطوير.")], solution: { label: "Command Prompt", language: "text", code: `npx expo start            # dev label: DEV
# stop dev server
npx expo run:android --variant release   # label: PROD
adb logcat *:E` }, expected: bi("Two recorded labels (DEV then PROD), a release app that opens without Metro and a logcat observation.", "رايتان مسجلتان (DEV ثم PROD) وتطبيق إصدار يفتح دون Metro وملاحظة logcat."), verify: bi("Document the build command, build time and any warning you saw in setup-notes.md.", "وثّق أمر البناء وزمن البناء وأي تحذير رأيته في setup-notes.md.") },
    ],
    rubricIntro: bi("Attach your mode audit and release-build evidence, then tick the rubric below.", "أرفق تدقيق الأوضاع ودليل بناء الإصدار ثم حدّد معايير أدناه."),
  },
  review: {
    quiz: [
      { id: "quiz-dev-flag", kind: "mcq", prompt: bi("What is the value of __DEV__ in a production release bundle?", "ما قيمة __DEV__ في حزمة إنتاج؟"), options: [{ text: bi("false", "false"), correct: true, feedback: bi("Correct. Production bundles replace __DEV__ with false, allowing dead-code elimination.", "صحيح. تستبدل حزم الإنتاج __DEV__ بالقيمة false مما يتيح حذف الكود الميت.") }, { text: bi("true", "true"), feedback: bi("Incorrect. true is the development value.", "غير صحيح. true هي قيمة التطوير.") }, { text: bi("It is undefined and throws when read.", "غير معرّفة وتطلق خطأً عند قراءتها."), feedback: bi("Incorrect. It is always defined as a boolean in React Native bundles.", "غير صحيح. تُعرَّف دائماً كقيمة منطقية في حزم React Native.") }, { text: bi("It depends on the phone's Android version.", "تعتمد على إصدار Android في الهاتف."), feedback: bi("Incorrect. The build mode, not the device version, decides it.", "غير صحيح. وضع البناء هو ما يحددها لا إصدار الجهاز.") }] },
      { id: "quiz-release", kind: "mcq", prompt: bi("Which statement about an EAS production Android build is true?", "أي عبارة صحيحة عن بناء إنتاج Android عبر EAS؟"), options: [{ text: bi("It embeds the JS bundle, disables dev tooling and is signed for distribution as an AAB.", "تضمّن حزمة JS وتعطّل أدوات التطوير وتُوقّع للتوزيع كملف AAB."), correct: true, feedback: bi("Correct. Production builds are optimized release artifacts for store tracks.", "صحيح. بناءات الإنتاج نواتج إصدار محسّنة لمسارات المتجر.") }, { text: bi("It connects to Metro whenever the phone is on Wi-Fi.", "تتصل بـ Metro كلما كان الهاتف على Wi-Fi."), feedback: bi("Incorrect. Production builds do not need Metro; they load the embedded bundle.", "غير صحيح. لا تحتاج بناءات الإنتاج إلى Metro؛ بل تحمّل الحزمة المضمّنة.") }, { text: bi("It shows redboxes so QA can read errors on testers' phones.", "تعرض مربعات حمراء ليقرأ فريق الجودة الأخطاء على هواتف المختبرين."), feedback: bi("Incorrect. Redboxes are development UI and are stripped from release builds.", "غير صحيح. المربعات الحمراء واجهة تطوير وتُحذف من بناءات الإصدار.") }, { text: bi("It is signed with the debug keystore generated by Android Studio.", "تُوقّع بمخزن مفاتيح التصحيح الذي ينشئه Android Studio."), feedback: bi("Incorrect. Store builds require a release keystore; debug signing is rejected by Play.", "غير صحيح. تتطلب بناءات المتجر مخزن مفاتيح إصدار؛ ويرفض Play توقيع التصحيح.") }] },
      { id: "quiz-secret", kind: "mcq", prompt: bi("Where is the safest place for a long-lived API secret in a React Native app?", "أين المكان الأكثر أماناً لسر API طويل العمر في تطبيق React Native؟"), options: [{ text: bi("On your backend server; the app never contains it.", "على خادمك الخلفي؛ ولا يحتويه التطبيق إطلاقاً."), correct: true, feedback: bi("Correct. Anything in the app bundle can be extracted from the installed app.", "صحيح. أي شيء في حزمة التطبيق يمكن استخراجه من التطبيق المثبت.") }, { text: bi("In a __DEV__ branch inside the JS bundle.", "في فرع __DEV__ داخل حزمة JS."), feedback: bi("Incorrect. Both branches ship in the bundle regardless of __DEV__ at build time.", "غير صحيح. يُشحن الفرعان في الحزمة بغض النظر عن __DEV__ وقت البناء.") }, { text: bi("In app.json under extra.", "في app.json تحت extra."), feedback: bi("Incorrect. app.json is bundled with the app and readable in the binary.", "غير صحيح. app.json يُضمَّن مع التطبيق ويُقرأ في الثنائية.") }, { text: bi("Inside a minified function name.", "داخل اسم دالة مصغّر."), feedback: bi("Incorrect. Minification renames identifiers but does not encrypt string values.", "غير صحيح. التصغير يعيد تسمية المعرفات لكنه لا يشفّر قيم النصوص.") }] },
    ],
    interview: [
      { question: bi("Compare development and production builds in React Native.", "قارن بين بناءي التطوير والإنتاج في React Native."), answer: bi("Development builds load JS from Metro, keep Fast Refresh and developer menus, show warnings/redboxes, set __DEV__ to true and use debug signing. Production builds embed a minified or Hermes-compiled bundle, disable dev tooling, set __DEV__ to false, are optimized for startup and memory and are signed with a release keystore for APK/AAB distribution.", "تحمّل بناءات التطوير JS من Metro وتبقي Fast Refresh وقوائم المطور وتعرض التحذيرات والمربعات الحمراء وتضبط __DEV__ على true وتستخدم توقيع التصحيح. أما بناءات الإنتاج فتضمّن حزمة مصغّرة أو مترجمة بـ Hermes وتعطّل أدوات التطوير وتضبط __DEV__ على false وتُحسّن للبدء والذاكرة وتُوقّع بمخزن مفاتيح إصدار لتوزيع APK/AAB.") },
      { question: bi("A bug appears only in the release build. How do you investigate it?", "يظهر خطأ في بناء الإصدار فقط. كيف تحقّق فيه؟"), answer: bi("Reproduce on a release or preview build with adb connected, then run adb logcat *:E and adb logcat ReactNativeJS:V *:S while reproducing to capture native and JS errors. Check for code depending on __DEV__, differences in environment/config, minification-sensitive issues, missing native modules, or timing changes. Compare with a development build and add targeted logging or a crash reporter for the release path.", "أعد إنتاجه على بناء إصدار أو معاينة مع adb موصول ثم شغّل adb logcat *:E وadb logcat ReactNativeJS:V *:S أثناء إعادة الإنتاج لالتقاط أخطاء الكود الأصلي وJS. افحص الكود المعتمد على __DEV__ واختلافات البيئة/الإعداد ومشاكل التصغير والوحدات الأصلية المفقودة أو تغيرات التوقيت. قارن بنسخة تطوير وأضف تسجيلاً موجهاً أو مُبلّغ أعطال لمسار الإصدار.") },
    ],
    summary: [
      bi("Development builds use Metro, Fast Refresh, dev menus and __DEV__ = true; production builds embed optimized JS and set __DEV__ = false.", "تستخدم بناءات التطوير Metro وFast Refresh وقوائم المطور و__DEV__ = true؛ وتضمّن بناءات الإنتاج JS محسّناً وتضبط __DEV__ = false."),
      bi("Store releases require release signing and an Android App Bundle; debug APKs are for local testing only.", "تتطلب إصدارات المتجر توقيع إصدار وحزمة Android App Bundle؛ وAPK التصحيح للاختبار المحلي فقط."),
      bi("Expo Go, development build, preview build and production build are four different tools for four different stages.", "Expo Go ونسخة التطوير ونسخة المعاينة ونسخة الإنتاج أربع أدوات مختلفة لأربع مراحل مختلفة."),
      bi("Never put secrets in the JS bundle; __DEV__ is a branch flag, not encryption. Verify release builds before shipping.", "لا تضع أسراراً في حزمة JS؛ و__DEV__ راية تفريع لا تشفير. تحقق من بناءات الإصدار قبل الشحن."),
    ],
    mastery: [
      bi("I can fill a comparison table for development and production builds from memory.", "أستطيع ملء جدول مقارنة بين بناءي التطوير والإنتاج من الذاكرة."),
      bi("I built and opened a release variant without Metro and saw __DEV__ become false.", "بنيت نسخة إصدار وفتحتها دون Metro ورأيت __DEV__ تصبح false."),
      bi("I can explain debug vs release signing and APK vs AAB.", "أستطيع شرح توقيع التصحيح مقابل الإصدار وAPK مقابل AAB."),
      bi("I can explain why console.log, redboxes and secrets are unsafe assumptions in production.", "أستطيع شرح لماذا تُعد console.log والمربعات الحمراء والأسرار افتراضات غير آمنة في الإنتاج."),
    ],
  },
};
