import { bi, type AuthoredLesson } from "../types";

export const dependencyLockfiles: AuthoredLesson = {
  id: "m01-v3-02",
  moduleId: "m01",
  demo: "semverLock",
  cover: "semver",
  qualityVerified: true,
  overview: {
    hook: bi(
      `A React Native app depends on hundreds of packages, including packages that other packages depend on. Version numbers are how everyone agrees on exactly which code is allowed to run.`,
      `يعتمد تطبيق React Native على مئات الحزم، بما فيها حزم تعتمد عليها حزم أخرى. أرقام الإصدارات هي الطريقة التي يتفق بها الجميع على الكود المسموح بتشغيله بالضبط.`,
    ),
    why: bi(
      `“It works on my machine” usually means two computers resolved different package versions. Semantic versioning expresses compatibility rules, package-lock.json records the exact resolution and npm ci reproduces it faithfully. Understanding this prevents mysterious build breaks after a fresh install.`,
      `عبارة «يعمل على جهازي» تعني عادةً أن حاسوبين حلّا إصدارات حزم مختلفة. يعبّر الإصدار الدلالي عن قواعد التوافق، ويسجّل package-lock.json الحل الدقيق، ويعيد npm ci إنتاجه بأمانة. فهم ذلك يمنع أعطال البناء الغامضة بعد التثبيت الجديد.`,
    ),
    useCases: [
      { title: bi("Safe bug-fix updates", "تحديثات إصلاح آمنة"), detail: bi("A caret range accepts compatible minor and patch releases while refusing a new major version.", "يقبل نطاق علامة الإقحام إصدارات ثانوية ومرقّعة متوافقة ويرفض إصداراً رئيسياً جديداً.") },
      { title: bi("Repeatable CI builds", "بناءات CI متكررة"), detail: bi("npm ci installs exactly the lockfile tree, so CI and production get identical dependencies.", "يثبّت npm ci شجرة القفل بالضبط، فتحصل CI والإنتاج على تبعيات متطابقة.") },
      { title: bi("Expo SDK alignment", "مواءمة Expo SDK"), detail: bi("npx expo install --check repairs packages that drifted away from the SDK's tested versions.", "يصلح npx expo install --check الحزم التي ابتعدت عن الإصدارات المجرَّبة لـ SDK.") },
    ],
    prerequisites: [
      bi("You can read package.json and run npm scripts.", "تستطيع قراءة package.json وتشغيل سكربتات npm."),
      bi("You have created a project with package-lock.json.", "أنشأت مشروعاً يحتوي package-lock.json."),
    ],
    objectives: [
      bi("Decode major.minor.patch and compare version ranges.", "فكّك major.minor.patch وقارن نطاقات الإصدارات."),
      bi("Explain what package-lock.json pins, including transitive dependencies.", "اشرح ما يثبّته package-lock.json بما فيه التبعيات غير المباشرة."),
      bi("Choose between npm install, npm ci and npx expo install --check.", "اختر بين npm install وnpm ci وnpx expo install --check."),
    ],
    outcomes: [
      bi("You can predict which versions satisfy ^, ~, x and comparison ranges.", "تستطيع توقع الإصدارات التي تحقق نطاقات ^ و~ وx والمقارنات."),
      bi("You can reproduce an exact install with npm ci and explain why it refuses a missing lockfile.", "تستطيع إعادة تثبيت دقيق عبر npm ci وشرح سبب رفضه عند غياب ملف القفل."),
      bi("You can update a project safely and re-run expo-doctor to verify.", "تستطيع تحديث مشروع بأمان وإعادة expo-doctor للتحقق."),
    ],
  },
  concept: {
    intro: bi(
      `Semantic Versioning (SemVer) numbers releases MAJOR.MINOR.PATCH: 2.5.1 means major 2, minor 5, patch 1. The three numbers communicate what kind of change happened and which upgrades are supposed to be safe.`,
      `يرقّم الإصدار الدلالي (SemVer) الإصدارات بالشكل MAJOR.MINOR.PATCH: الرقم 2.5.1 يعني رئيسي 2 وثانوي 5 ومرقّع 1. الأرقام الثلاثة توضح نوع التغيير وأي الترقيات يُفترض أن تكون آمنة.`,
    ),
    sections: [
      {
        id: "semver-rules",
        heading: bi("Reading MAJOR.MINOR.PATCH", "قراءة MAJOR.MINOR.PATCH"),
        body: [
          bi(
            `MAJOR increments for breaking changes, MINOR for backwards-compatible features and PATCH for backwards-compatible bug fixes. A version below 1.0.0 is considered initial development: 0.x minor releases may break compatibility.`,
            `يزيد MAJOR عند التغييرات الكاسرة، وMINOR عند الميزات المتوافقة مع السابق، وPATCH عند إصلاحات الأخطاء المتوافقة مع السابق. الإصدار الأقل من 1.0.0 يُعد تطويراً أولياً: فقد تكسر إصدارات 0.x الثانوية التوافق.`,
          ),
          bi(
            `A range in package.json is a rule, not a single version. npm resolves it to the highest published version that satisfies the rule when you run npm install. That resolution is written into package-lock.json so the next person gets the same result.`,
            `النطاق في package.json قاعدة وليس إصداراً واحداً. يحلّه npm إلى أعلى إصدار منشور يحقق القاعدة عند تشغيل npm install. وتُكتب النتيجة في package-lock.json ليحصل الشخص التالي على النتيجة نفسها.`,
          ),
        ],
        table: {
          caption: bi("Range syntax for base version 1.4.2", "صياغة النطاقات للإصدار الأساسي 1.4.2"),
          headers: [bi("Range", "النطاق"), bi("Allows", "يسمح بـ")],
          rows: [
            [bi("1.4.2", "1.4.2"), bi("Only exactly 1.4.2.", "1.4.2 بالضبط فقط.")],
            [bi("~1.4.2", "~1.4.2"), bi("Patch updates: >=1.4.2 <1.5.0 (1.4.x).", "تحديثات المرقّع: >=1.4.2 <1.5.0 (أي 1.4.x).")],
            [bi("^1.4.2", "^1.4.2"), bi("Minor and patch updates below the next major: >=1.4.2 <2.0.0.", "التحديثات الثانوية والمرقّعة دون الرئيسي التالي: >=1.4.2 <2.0.0.")],
            [bi("^0.2.3", "^0.2.3"), bi("For 0.x, caret stays inside 0.2: >=0.2.3 <0.3.0.", "في 0.x تبقى علامة الإقحام داخل 0.2: >=0.2.3 <0.3.0.")],
            [bi("1.4.x", "1.4.x"), bi("Any patch of minor 1.4.", "أي إصدار مرقّع من الثانوي 1.4.")],
            [bi(">=1.4.2 <2.0.0", ">=1.4.2 <2.0.0"), bi("Any version in that explicit interval.", "أي إصدار ضمن هذا المجال الصريح.")],
          ],
        },
        callout: {
          tone: "warning",
          title: bi("Caret is not “same major” below 1.0.0", "علامة الإقحام ليست «نفس الرئيسي» تحت 1.0.0"),
          body: bi(
            "Many developers assume ^ always allows every 0.x version. npm treats ^0.2.3 as >=0.2.3 <0.3.0 because a 0.x minor bump may break compatibility.",
            "يفترض كثير من المطورين أن ^ تسمح دائماً بكل إصدارات 0.x. يعامل npm النطاق ^0.2.3 كـ >=0.2.3 <0.3.0 لأن رفع الرقم الثانوي في 0.x قد يكسر التوافق.",
          ),
        },
      },
      {
        id: "lockfile",
        heading: bi("Lockfiles pin the whole tree", "ملفات القفل تثبّت الشجرة كلها"),
        body: [
          bi(
            `Your package.json lists direct dependencies, but each package pulls in its own dependencies. package-lock.json records every direct and transitive package with its exact resolved version, download URL and integrity hash. A hash is a cryptographic fingerprint that lets npm verify the downloaded tarball was not corrupted or replaced.`,
            `يسرد package.json تبعياتك المباشرة، لكن كل حزمة تجلب تبعياتها الخاصة. يسجّل package-lock.json كل حزمة مباشرة وغير مباشرة بإصدارها المحلول الدقيق ورابط تنزيلها وبصمة سلامتها. البصمة هي أثر تشفيري يتيح لـ npm التحقق من عدم تلف الشيفرة المنزّلة أو استبدالها.`,
          ),
          bi(
            `Because the exact tree is fixed, npm install can reuse it and only re-resolve when package.json and the lockfile disagree. npm ci is stricter: it deletes node_modules, requires package-lock.json, installs exactly the locked tree and fails instead of rewriting the lockfile. That is why CI pipelines use npm ci.`,
            `لأن الشجرة الدقيقة مثبّتة يستطيع npm install إعادة استخدامها ولا يعيد الحل إلا عند اختلاف package.json عن ملف القفل. أما npm ci فأكثر صرامة: يحذف node_modules ويتطلب package-lock.json ويثبّت الشجرة المقفلة بالضبط ويفشل بدلاً من إعادة كتابة القفل. لهذا تستخدم خطوط CI الأمر npm ci.`,
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `npm install
# reads package.json ranges, consults package-lock.json, updates it if needed
npm ci
# requires package-lock.json, deletes node_modules, installs exact locked versions

npx expo install --check
# reports Expo-managed packages whose versions do not match the installed SDK`,
            output: "If package-lock.json is missing or out of sync, npm ci stops with an error instead of guessing versions.",
          },
        ],
      },
      {
        id: "safe-updates",
        heading: bi("Updating dependencies without breaking the app", "تحديث التبعيات دون كسر التطبيق"),
        body: [
          bi(
            `Avoid upgrading every package blindly. Treat major upgrades as planned work: read the package changelog, update one dependency at a time, run tests and check the app on Android. For Expo-managed libraries, start with npx expo install --check so versions stay inside the SDK's tested set.`,
            `تجنّب ترقية كل الحزم عشوائياً. تعامل مع الترقيات الرئيسية كعمل مخطط: اقرأ سجل تغييرات الحزمة وحدّث تبعية واحدة كل مرة وشغّل الاختبارات وافحص التطبيق على Android. وللمكتبات التي تديرها Expo ابدأ بـ npx expo install --check لتبقى الإصدارات ضمن المجموعة المجرَّبة لـ SDK.`,
          ),
          bi(
            `When a package has a bug fix you need, you can update just that package with npm update <package> (within its declared range) or install an explicit compatible version with npx expo install <package>. The lockfile diff then shows exactly what changed, which makes review easy.`,
            `عندما تحتاج إصلاح خطأ في حزمة يمكنك تحديث تلك الحزمة فقط عبر npm update <package> (داخل نطاقها المعلن) أو تثبيت إصدار متوافق صريح عبر npx expo install <package>. ويُظهر فرق ملف القفل ما تغير بالضبط فيسهل المراجعة.`,
          ),
        ],
        callout: {
          tone: "tip",
          title: bi("Read lockfile diffs during review", "اقرأ فروق ملف القفل أثناء المراجعة"),
          body: bi(
            "A pull request that says “update one package” should not silently change fifty unrelated versions. Review the lockfile diff and ask why each major change is needed.",
            "طلب السحب الذي يقول «حدّث حزمة واحدة» لا يجب أن يغيّر بصمت خمسين إصداراً غير ذي صلة. راجع فرق ملف القفل واسأل عن سبب كل تغيير رئيسي.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("A wish list and a signed parcel receipt", "قائمة رغبات وإيصال شحنة موقّع"),
      body: bi(
        `package.json is a wish list: “any 1.x version above 1.4.2”. package-lock.json is the signed receipt saying “exactly 1.4.9 from this URL with this fingerprint”. npm install re-reads the wish list; npm ci follows the receipt to the letter.`,
        `package.json قائمة رغبات: «أي إصدار 1.x فوق 1.4.2». وpackage-lock.json إيصال موقّع يقول «الإصدار 1.4.9 بالضبط من هذا الرابط وبهذه البصمة». يعيد npm install قراءة قائمة الرغبات؛ ويتبع npm ci الإيصال حرفياً.`,
      ),
    },
    check: {
      prompt: bi("Which versions satisfy the range ^1.2.3?", "أي إصدارات تحقق النطاق ^1.2.3؟"),
      options: [
        { text: bi("1.2.3, 1.2.9 and 1.9.0", "1.2.3 و1.2.9 و1.9.0"), correct: true, feedback: bi("Correct. Caret allows minor and patch updates below 2.0.0.", "صحيح. تسمح علامة الإقحام بالتحديثات الثانوية والمرقّعة دون 2.0.0.") },
        { text: bi("1.2.3 and 1.2.9 only (patch updates)", "1.2.3 و1.2.9 فقط (تحديثات مرقّعة)"), feedback: bi("Incorrect. That is the behavior of ~1.2.3, not ^1.2.3.", "غير صحيح. هذا سلوك ~1.2.3 وليس ^1.2.3.") },
        { text: bi("1.2.3, 1.9.0 and 2.0.0", "1.2.3 و1.9.0 و2.0.0"), feedback: bi("Incorrect. 2.0.0 is a new major version and is excluded by caret.", "غير صحيح. 2.0.0 إصدار رئيسي جديد وتستبعده علامة الإقحام.") },
        { text: bi("Only 1.2.3", "1.2.3 فقط"), feedback: bi("Incorrect. An exact pin would be written without a prefix.", "غير صحيح. التثبيت الدقيق يُكتب دون بادئة.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("In a scratch folder called semver-lab you will watch ranges resolve to versions, compare npm install with npm ci, and verify a project's dependency health with Expo. Use the simulator on the right for every experiment.", "في مجلد تجريبي اسمه semver-lab ستشاهد النطاقات تُحلّ إلى إصدارات، وتقارن npm install بـ npm ci، وتتحقق من سلامة التبعيات مع Expo. استخدم المحاكي على اليمين في كل تجربة."),
    steps: [
      {
        id: "range-lab",
        title: bi("Resolve ranges against real versions", "حلّل النطاقات مقابل إصدارات حقيقية"),
        goal: bi("Predict which version npm installs for ^, ~ and 0.x ranges.", "توقّع أي إصدار يثبّته npm لنطاقات ^ و~ و0.x."),
        explanation: [
          bi("Open the dependency range simulator on the right. Start with ^1.4.2 and the available versions 1.4.2, 1.4.9, 1.5.0 and 2.0.0. Only 1.4.2, 1.4.9 and 1.5.0 satisfy it, so npm install chooses 1.5.0.", "افتح محاكي نطاقات التبعيات على اليمين. ابدأ بـ ^1.4.2 والإصدارات المتاحة 1.4.2 و1.4.9 و1.5.0 و2.0.0. لا يحققها إلا 1.4.2 و1.4.9 و1.5.0 لذا يختار npm install الإصدار 1.5.0."),
          bi("Switch to ~1.4.2: only 1.4.2 and 1.4.9 remain, so npm install chooses 1.4.9. Then try ^0.2.3 with versions 0.2.3 and 0.3.0: carets below 1.0.0 stay in 0.2, so 0.3.0 is rejected.", "بدّل إلى ~1.4.2: لا يبقى إلا 1.4.2 و1.4.9 لذا يختار npm install الإصدار 1.4.9. ثم جرّب ^0.2.3 مع الإصدارين 0.2.3 و0.3.0: علامة الإقحام تحت 1.0.0 تبقى في 0.2 لذا يُرفض 0.3.0."),
        ],
        expected: bi("You can list satisfying versions before running npm install in the simulator.", "تستطيع سرد الإصدارات المحققة قبل تشغيل npm install في المحاكي."),
        verify: bi("Say aloud why ^1.4.2 excludes 2.0.0 while accepting 1.5.0.", "اشرح بصوت عالٍ لماذا يستبعد ^1.4.2 الإصدار 2.0.0 ويقبل 1.5.0."),
      },
      {
        id: "install-ci",
        title: bi("Compare npm install and npm ci in the simulator", "قارن npm install وnpm ci في المحاكي"),
        goal: bi("See that npm ci keeps the locked version while npm install may update it.", "لاحظ أن npm ci يحافظ على الإصدار المقفل بينما قد يحدّثه npm install."),
        explanation: [
          bi("In the simulator, choose ^1.4.2, click npm install once to create a lockfile at 1.5.0. Publish an imaginary newer release or change the range to ~1.4.2: npm install rewrites the lockfile, whereas npm ci keeps installing whatever version the lockfile currently pins.", "في المحاكي اختر ^1.4.2 وانقر npm install مرة لإنشاء ملف قفل عند 1.5.0. ثم غيّر النطاق إلى ~1.4.2: يعيد npm install كتابة ملف القفل، بينما يستمر npm ci في تثبيت الإصدار الذي يثبّته ملف القفل حالياً."),
          bi("This is why a teammate who runs npm ci gets your exact versions, even if a newer minor version was published this morning.", "لهذا يحصل الزميل الذي يشغّل npm ci على إصداراتك الدقيقة حتى لو نُشر إصدار ثانوي أحدث هذا الصباح."),
        ],
        expected: bi("npm ci output always matches the lockfile version; npm install may move within the allowed range.", "تطابق مخرجات npm ci دائماً إصدار ملف القفل؛ وقد يتحرك npm install ضمن النطاق المسموح."),
        verify: bi("Write one sentence explaining when you would use each command.", "اكتب جملة واحدة تشرح متى تستخدم كل أمر."),
      },
      {
        id: "real-project",
        title: bi("Reproduce an exact install on your machine", "أعد إنتاج تثبيت دقيق على جهازك"),
        goal: bi("Run npm ci in a real project and read the lockfile.", "شغّل npm ci في مشروع حقيقي واقرأ ملف القفل."),
        explanation: [
          bi("In mobile-lab run npm ci. It deletes node_modules and reinstalls exactly the versions recorded in package-lock.json. Open package-lock.json and search for \"expo\"; you will see its version, resolved URL and integrity hash.", "في mobile-lab شغّل npm ci. يحذف node_modules ويعيد تثبيت الإصدارات المسجلة بالضبط في package-lock.json. افتح package-lock.json وابحث عن \"expo\"؛ سترى إصداره ورابطه المحلول وبصمة سلامته."),
          bi("Then run npx expo-doctor and npx expo install --check. If check reports mismatches, apply the suggested expo install command and re-run both checks.", "ثم شغّل npx expo-doctor وnpx expo install --check. إذا أبلغ check عن تعارضات فطبّق أمر expo install المقترح وأعد الفحصين."),
        ],
        code: [
          { label: "Command Prompt", language: "text", code: `cd "%USERPROFILE%\\native-lab-projects\\mobile-lab"
npm ci
npx expo-doctor
npx expo install --check`, output: "added 000 packages in 12s\nAll checks passed. Your project looks healthy.\nDependencies are up to date." },
        ],
        expected: bi("npm ci completes and both Expo checks report a healthy dependency set.", "يكتمل npm ci ويبلغ فحصا Expo عن مجموعة تبعيات سليمة."),
        verify: bi("Run git status; node_modules should not appear as a change, and package-lock.json should only change if you intentionally changed dependencies.", "شغّل git status؛ لا يجب أن يظهر node_modules كتغيير، ولا يتغير package-lock.json إلا إذا غيّرت التبعيات عمداً."),
      },
    ],
    finalResult: bi("You can read semver ranges, explain lockfile pinning and pick the right install command for local work, CI and Expo upgrades.", "تستطيع قراءة نطاقات semver وشرح تثبيت ملف القفل واختيار أمر التثبيت المناسب للعمل المحلي وCI وترقيات Expo."),
  },
  pitfalls: {
    intro: bi("Dependency mistakes often appear only on another computer or in CI. These are the three most common causes.", "غالباً لا تظهر أخطاء التبعيات إلا على حاسوب آخر أو في CI. هذه أشهر ثلاثة أسباب."),
    items: [
      {
        id: "pitfall-delete-lock",
        title: bi("Deleting package-lock.json to “fix” an install", "حذف package-lock.json «لإصلاح» التثبيت"),
        wrong: { label: "Command Prompt", language: "text", code: `del package-lock.json
rmdir /s /q node_modules
npm install`, explanation: bi("This resolves every range again and can silently upgrade dozens of packages.", "يعيد هذا حل كل النطاقات ويمكنه ترقية عشرات الحزم بصمت.") },
        why: bi("The lockfile is the only record of the exact tree that worked. Without it npm picks the newest matching version for every range, including transitive dependencies you never chose.", "ملف القفل هو السجل الوحيد للشجرة الدقيقة التي عملت. بدونه يختار npm أحدث إصدار مطابق لكل نطاق، بما في ذلك تبعيات غير مباشرة لم تخترها."),
        error: "Unexpected breaking changes after a fresh install; large unrelated diff in package-lock.json.",
        fix: { label: "Command Prompt", language: "text", code: `git restore package-lock.json
npm ci
# fix only the package that is actually broken:
npx expo install <package>`, explanation: bi("Restore the committed lockfile and change one dependency deliberately.", "استعد ملف القفل المعتمد وغيّر تبعية واحدة عمداً.") },
        fixExplanation: bi("Keep the lockfile in Git, restore it when experiments go wrong, and make targeted dependency changes only.", "أبقِ ملف القفل في Git واستعده عندما تسوء التجارب وأجرِ تغييرات تبعيات موجهة فقط."),
      },
      {
        id: "pitfall-ci-missing-lock",
        title: bi("Running npm ci without a lockfile", "تشغيل npm ci دون ملف قفل"),
        wrong: { label: "CI log", language: "text", code: `npm ci
# npm error \`npm ci\` can only install packages when your package.json and package-lock.json are in sync.`, explanation: bi("npm ci refuses to guess a dependency tree.", "يرفض npm ci تخمين شجرة التبعيات.") },
        why: bi("npm ci requires an existing lockfile that exactly matches package.json. A missing lockfile, or a lockfile committed before a dependency was added, makes it stop.", "يتطلب npm ci ملف قفل موجوداً يطابق package.json تماماً. غياب الملف أو كونه معتمداً قبل إضافة تبعية يجعله يتوقف."),
        error: "npm error `npm ci` can only install packages when your package.json and package-lock.json are in sync.",
        fix: { label: "Command Prompt", language: "text", code: `npm install
git add package.json package-lock.json
git commit -m "Sync lockfile with dependencies"
npm ci` },
        fixExplanation: bi("Run npm install locally to regenerate the matching lockfile, commit both files and let CI run npm ci.", "شغّل npm install محلياً لإعادة توليد ملف القفل المطابق واعتمد الملفين ودع CI يشغّل npm ci."),
      },
      {
        id: "pitfall-expo-latest",
        title: bi("Installing Expo packages with plain @latest", "تثبيت حزم Expo بـ @latest مباشرة"),
        wrong: { label: "Command Prompt", language: "text", code: `npm install expo-camera@latest
npx expo-doctor
# ✖ Check that packages match versions required by installed Expo SDK`, explanation: bi("The newest release may target a newer Expo SDK than your project uses.", "قد يستهدف أحدث إصدار Expo SDK أحدث من الذي يستخدمه مشروعك.") },
        why: bi("Expo SDK versions are tested together as a set. A package released for the next SDK can rely on native code your current development build does not contain.", "تُختبر إصدارات Expo SDK معاً كمجموعة. الحزمة المنشورة لـ SDK التالي قد تعتمد على كود أصلي لا يحتويه بناء التطوير الحالي."),
        error: "✖ Check that packages match versions required by installed Expo SDK",
        fix: { label: "Command Prompt", language: "text", code: `npx expo install expo-camera
npx expo-doctor` },
        fixExplanation: bi("Use npx expo install so Expo selects the package version compatible with your SDK.", "استخدم npx expo install ليختار Expo إصدار الحزمة المتوافق مع SDK لديك."),
      },
    ],
  },
  practice: {
    intro: bi("Complete the worksheet and the real install check. The simulator is a model, not your project's lockfile.", "أكمل ورقة العمل وفحص التثبيت الحقيقي. المحاكي نموذج وليس ملف قفل مشروعك."),
    tasks: [
      {
        id: "practice-semver",
        kind: "simulator",
        title: bi("Build a semver comparison table", "أنشئ جدول مقارنة semver"),
        instructions: [
          bi("Using the simulator, record which of 1.4.2, 1.4.9, 1.5.0, 2.0.0 and 1.3.9 satisfy each range: 1.4.2, ~1.4.2, ^1.4.2, 1.4.x and >=1.4.2 <2.0.0.", "باستخدام المحاكي سجّل أي الإصدارات 1.4.2 و1.4.9 و1.5.0 و2.0.0 و1.3.9 تحقق كل نطاق: 1.4.2 و~1.4.2 و^1.4.2 و1.4.x و>=1.4.2 <2.0.0."),
          bi("Add one row for ^0.2.3 with 0.2.3, 0.2.9 and 0.3.0 and explain the result.", "أضف صفاً لـ ^0.2.3 مع 0.2.3 و0.2.9 و0.3.0 واشرح النتيجة."),
        ],
        hints: [
          bi("~ locks the major and minor numbers.", "تثبّت ~ الرقمين الرئيسي والثانوي."),
          bi("Caret follows the left-most non-zero number.", "تتبع علامة الإقحام أول رقم غير صفري من اليسار."),
        ],
        solution: { label: "Comparison table", language: "text", code: `1.4.2        -> 1.4.2 only
~1.4.2       -> 1.4.2, 1.4.9
^1.4.2       -> 1.4.2, 1.4.9, 1.5.0
1.4.x        -> 1.4.2, 1.4.9
>=1.4.2 <2.0 -> 1.4.2, 1.4.9, 1.5.0
^0.2.3       -> 0.2.3, 0.2.9  (0.3.0 excluded: minor bump below 1.0.0)` },
        expected: bi("A table that correctly lists satisfying versions for all six ranges.", "جدول يسرد الإصدارات المحققة بشكل صحيح للنطاقات الستة."),
        verify: bi("Check each row in the simulator until your table and the simulator agree.", "تحقق من كل صف في المحاكي حتى يتفق جدولك والمحاكي."),
      },
      {
        id: "practice-lock",
        kind: "command",
        title: bi("Run npm ci and audit a real lockfile", "شغّل npm ci وافحص ملف قفل حقيقي"),
        instructions: [
          bi("In a small npm-practice project (not your Expo app), install a package with a caret range, copy package-lock.json, run npm ci and compare the installed version in npm ls with the lockfile version.", "في مشروع npm-practice صغير (وليس تطبيق Expo) ثبّت حزمة بنطاق إقحام وانسخ package-lock.json وشغّل npm ci وقارن الإصدار المثبت في npm ls بإصدار ملف القفل."),
          bi("Delete package-lock.json temporarily, run npm ci and record the exact error, then restore the file with git restore or your copy.", "احذف package-lock.json مؤقتاً وشغّل npm ci وسجّل الخطأ الدقيق ثم استعد الملف عبر git restore أو نسختك."),
        ],
        hints: [
          bi("npm ls --depth=0 prints the installed version next to the package name.", "يطبع npm ls --depth=0 الإصدار المثبت بجوار اسم الحزمة."),
          bi("Expect npm ci to fail without a lockfile; that failure is the lesson.", "توقع فشل npm ci دون ملف قفل؛ هذا الفشل هو الدرس."),
        ],
        solution: { label: "Command Prompt", language: "text", code: `cd npm-practice
npm install is-number
findstr "is-number" package.json package-lock.json
npm ci
npm ls --depth=0
del package-lock.json
npm ci   # must fail with the sync error
git restore package-lock.json  # or copy your backup back` },
        expected: bi("npm ci installs the locked version and refuses to run when the lockfile is missing.", "يثبّت npm ci الإصدار المقفل ويرفض العمل عند غياب ملف القفل."),
        verify: bi("After restoring, run npm ci once more and confirm it succeeds with the same version.", "بعد الاستعادة شغّل npm ci مرة أخرى وتأكد من نجاحه بالإصدار نفسه."),
      },
    ],
    rubricIntro: bi("Attach your comparison table and npm ci evidence, then tick the rubric below.", "أرفق جدول المقارنة وأدلة npm ci ثم حدّد معايير أدناه."),
  },
  review: {
    quiz: [
      {
        id: "quiz-caret",
        kind: "mcq",
        prompt: bi("Which range allows 2.1.0 but rejects 3.0.0 when the base version is 2.0.5?", "أي نطاق يسمح بـ 2.1.0 ويرفض 3.0.0 إذا كان الإصدار الأساسي 2.0.5؟"),
        options: [
          { text: bi("^2.0.5", "^2.0.5"), correct: true, feedback: bi("Correct. Caret allows minor and patch releases below the next major (3.0.0).", "صحيح. تسمح علامة الإقحام بالإصدارات الثانوية والمرقّعة دون الرئيسي التالي (3.0.0).") },
          { text: bi("~2.0.5", "~2.0.5"), feedback: bi("Incorrect. Tilde stays on 2.0.x and rejects 2.1.0.", "غير صحيح. تبقى التلدة على 2.0.x وترفض 2.1.0.") },
          { text: bi("2.0.5", "2.0.5"), feedback: bi("Incorrect. That pins one exact version.", "غير صحيح. هذا يثبّت إصداراً واحداً بدقة.") },
          { text: bi(">=2.0.5", ">=2.0.5"), feedback: bi("Incorrect. An open-ended range also accepts 3.0.0 and future majors.", "غير صحيح. النطاق المفتوح يقبل أيضاً 3.0.0 والإصدارات الرئيسية المستقبلية.") },
        ],
      },
      {
        id: "quiz-ci",
        kind: "mcq",
        prompt: bi("Why do CI systems normally run npm ci instead of npm install?", "لماذا تشغّل أنظمة CI عادةً npm ci بدلاً من npm install؟"),
        options: [
          { text: bi("It installs the exact lockfile tree and fails if package.json and the lockfile disagree.", "يثبّت شجرة ملف القفل بدقة ويفشل إذا اختلف package.json عن ملف القفل."), correct: true, feedback: bi("Correct. Deterministic, fail-fast installs make builds reproducible.", "صحيح. التثبيت الحتمي سريع الفشل يجعل البناءات قابلة للتكرار.") },
          { text: bi("It upgrades all packages to their latest major versions.", "يرقّي كل الحزم إلى أحدث إصداراتها الرئيسية."), feedback: bi("Incorrect. npm ci never upgrades; it follows the lockfile exactly.", "غير صحيح. لا يرقّي npm ci أبداً؛ بل يتبع ملف القفل بدقة.") },
          { text: bi("It skips installing devDependencies.", "يتجاهل تثبيت devDependencies."), feedback: bi("Incorrect. npm ci installs devDependencies too unless NODE_ENV or --omit=dev says otherwise.", "غير صحيح. يثبّت npm ci تبعيات التطوير أيضاً ما لم يحدد NODE_ENV أو --omit=dev خلاف ذلك.") },
          { text: bi("It works without package-lock.json by reading package.json only.", "يعمل دون package-lock.json بقراءة package.json فقط."), feedback: bi("Incorrect. The opposite is true: npm ci requires the lockfile and stops without it.", "غير صحيح. العكس صحيح: يتطلب npm ci ملف القفل ويتوقف بدونه.") },
        ],
      },
      {
        id: "quiz-doctor",
        kind: "code-reading",
        prompt: bi("A teammate runs npm install expo-camera@latest and expo-doctor reports a version mismatch. What is the best fix?", "شغّل زميل npm install expo-camera@latest فأبلغ expo-doctor عن تعارض إصدار. ما أفضل حل؟"),
        options: [
          { text: bi("Run npx expo install expo-camera, then re-run npx expo-doctor.", "شغّل npx expo install expo-camera ثم أعد npx expo-doctor."), correct: true, feedback: bi("Correct. Expo installs the version compatible with the project's SDK.", "صحيح. يثبّت Expo الإصدار المتوافق مع SDK المشروع.") },
          { text: bi("Delete package-lock.json and reinstall everything.", "احذف package-lock.json وأعد تثبيت كل شيء."), feedback: bi("Incorrect. That widens the problem instead of aligning one package with the SDK.", "غير صحيح. يوسّع ذلك المشكلة بدلاً من مواءمة حزمة واحدة مع SDK.") },
          { text: bi("Ignore it because expo-camera only runs in development.", "تجاهله لأن expo-camera يعمل في التطوير فقط."), feedback: bi("Incorrect. A native module mismatch can crash the app or fail the Android build in any build type.", "غير صحيح. تعارض وحدة أصلية قد يعطّل التطبيق أو يفشل بناء Android في أي نوع بناء.") },
          { text: bi("Run npm install expo-camera@latest again.", "شغّل npm install expo-camera@latest مجدداً."), feedback: bi("Incorrect. It would install the same incompatible latest version again.", "غير صحيح. سيثبّت النسخة الأحدث غير المتوافقة نفسها مرة أخرى.") },
        ],
      },
    ],
    interview: [
      { question: bi("What is the difference between npm install and npm ci?", "ما الفرق بين npm install وnpm ci؟"), answer: bi("npm install reads package.json, may update package-lock.json to a newer satisfying version and works even without a lockfile. npm ci requires a lockfile that matches package.json, deletes node_modules and installs the exact locked versions, failing instead of rewriting the lockfile. Use npm ci in CI and when you want an exact reproduction.", "يقرأ npm install ملف package.json وقد يحدّث package-lock.json إلى إصدار أحدث مطابق ويعمل حتى دون ملف قفل. أما npm ci فيتطلب ملف قفل يطابق package.json ويحذف node_modules ويثبّت الإصدارات المقفلة بدقة ويفشل بدلاً من إعادة كتابة القفل. استخدم npm ci في CI وعندما تريد إعادة إنتاج دقيقة.") },
      { question: bi("Explain how ^, ~ and exact versions differ, including 0.x behavior.", "اشرح الفرق بين ^ و~ والإصدارات الدقيقة بما فيه سلوك 0.x."), answer: bi("An exact version installs only that version. Tilde allows patch updates in the same minor line (~1.4.2 means >=1.4.2 <1.5.0). Caret allows minor and patch updates below the next major (^1.4.2 means >=1.4.2 <2.0.0). Below 1.0.0 caret is stricter: ^0.2.3 means >=0.2.3 <0.3.0 because a 0.x minor release may be breaking.", "يثبّت الإصدار الدقيق ذلك الإصدار فقط. تسمح التلدة بتحديثات المرقّع في الخط الثانوي نفسه (~1.4.2 تعني >=1.4.2 <1.5.0). وتسمح علامة الإقحام بالتحديثات الثانوية والمرقّعة دون الرئيسي التالي (^1.4.2 تعني >=1.4.2 <2.0.0). وتحت 1.0.0 تكون علامة الإقحام أشد: ^0.2.3 تعني >=0.2.3 <0.3.0 لأن الإصدار الثانوي في 0.x قد يكون كاسراً.") },
    ],
    summary: [
      bi("SemVer numbers MAJOR.MINOR.PATCH communicate breaking changes, features and fixes.", "ترقّم SemVer الإصدارات MAJOR.MINOR.PATCH وتوضح التغييرات الكاسرة والميزات والإصلاحات."),
      bi("Exact versions, ~, ^ and x ranges resolve differently; below 1.0.0 caret stays within the same 0.x minor.", "تُحلّ الإصدارات الدقيقة و~ و^ ونطاقات x بشكل مختلف؛ وتحت 1.0.0 تبقى علامة الإقحام ضمن الثانوي نفسه 0.x."),
      bi("package-lock.json pins direct and transitive packages with exact versions, URLs and integrity hashes.", "يثبّت package-lock.json الحزم المباشرة وغير المباشرة بإصدارات دقيقة وروابط وبصمات سلامة."),
      bi("npm install can update the lockfile; npm ci reproduces it exactly; npx expo install --check keeps Expo packages aligned.", "يمكن أن يحدّث npm install ملف القفل؛ ويعيد npm ci إنتاجه بدقة؛ ويبقي npx expo install --check حزم Expo متوافقة."),
    ],
    mastery: [
      bi("I can decode any SemVer range and list the versions that satisfy it.", "أستطيع فكّ أي نطاق SemVer وسرد الإصدارات التي تحققه."),
      bi("I can explain the 0.x caret rule and why major upgrades are planned work.", "أستطيع شرح قاعدة الإقحام في 0.x ولماذا الترقيات الرئيسية عمل مخطط."),
      bi("I ran npm ci, reproduced its missing-lockfile failure and restored the lockfile.", "شغّلت npm ci وأعدت إنتاج فشله عند غياب ملف القفل واستعدت ملف القفل."),
      bi("I used expo-doctor and expo install --check to verify dependency alignment.", "استخدمت expo-doctor وexpo install --check للتحقق من توافق التبعيات."),
    ],
  },
};
