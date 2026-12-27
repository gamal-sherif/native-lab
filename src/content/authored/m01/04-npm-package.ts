import { bi, type AuthoredLesson } from "../types";

export const npmPackageJson: AuthoredLesson = {
  id: "m01-l02",
  moduleId: "m01",
  demo: "packageJson",
  cover: "package",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Open any JavaScript or React Native project and the first file you will see is package.json. It is the project's identity card, instruction manual and shopping list rolled into one.`,
      `افتح أي مشروع JavaScript أو React Native وسترى أول ملف هو package.json. إنه بطاقة هوية المشروع ودليل تعليماته وقائمة مشترياته في ملف واحد.`,
    ),
    why: bi(
      `Commands such as npm start, npm test and npx expo read package.json to know what to run and which library versions to load. When a teammate clones your app, this file plus the lockfile is how their computer recreates the same environment.`,
      `تقرأ أوامر مثل npm start وnpm test وnpx expo ملف package.json لتعرف ماذا تشغّل وأي إصدارات مكتبات تحمّل. وعندما يستنسخ زميل تطبيقك فإن هذا الملف مع ملف القفل هما وسيلة حاسوبه لإعادة إنشاء البيئة نفسها.`,
    ),
    useCases: [
      { title: bi("Project metadata", "بيانات المشروع"), detail: bi("name, version and private flag identify the package and prevent accidental publishing.", "name وversion وراية private تعرّف الحزمة وتمنع نشرها بالخطأ.") },
      { title: bi("One-command workflows", "سير عمل بأمر واحد"), detail: bi("scripts turn long commands into npm start, npm run android or npm test.", "تحوّل scripts الأوامر الطويلة إلى npm start أو npm run android أو npm test.") },
      { title: bi("Reproducible installs", "تثبيت قابل للتكرار"), detail: bi("dependencies, devDependencies and package-lock.json pin the exact package tree.", "تثبّت dependencies وdevDependencies وpackage-lock.json شجرة الحزم بدقة.") },
    ],
    prerequisites: [
      bi("You can run npm -v and read command output.", "تستطيع تشغيل npm -v وقراءة مخرجات الأوامر."),
      bi("You completed the terminal workflow lesson and know what a folder is.", "أكملت درس الطرفية وتعرف ما هو المجلد."),
    ],
    objectives: [
      bi("Read and explain the main fields of package.json.", "اقرأ واشرح الحقول الرئيسية في package.json."),
      bi("Add dependencies and devDependencies with npm and explain the difference.", "أضف dependencies وdevDependencies عبر npm واشرح الفرق."),
      bi("Create, run and debug npm scripts.", "أنشئ سكربتات npm وشغّلها واصلح أعطالها."),
    ],
    outcomes: [
      bi("A practice package.json with one custom script and one dev dependency.", "ملف package.json تدريبي فيه سكربت مخصص واحد وتبعية تطوير واحدة."),
      bi("You can run npm run to list available scripts and execute one with arguments.", "تستطيع تشغيل npm run لعرض السكربتات وتنفيذ أحدها مع معطيات."),
      bi("You can explain why node_modules is not committed to Git.", "تستطيع شرح سبب عدم اعتماد node_modules في Git."),
    ],
  },
  concept: {
    intro: bi(
      `package.json is JSON: plain text made of keys and values. npm reads it for every command, so a missing comma can stop your tooling before any app code runs.`,
      `ملف package.json هو JSON: نص عادي من مفاتيح وقيم. يقرأه npm في كل أمر، لذا قد توقف فاصلة ناقصة أدواتك قبل تشغيل أي كود للتطبيق.`,
    ),
    sections: [
      {
        id: "manifest",
        heading: bi("What lives inside package.json", "ما يوجد داخل package.json"),
        body: [
          bi(
            `The essential fields are name (lowercase, hyphenated), version (semantic version such as 1.0.0), private (true for apps so npm refuses to publish them), scripts (named commands), dependencies (libraries your app needs at runtime) and devDependencies (tools used only while developing or testing).`,
            `الحقول الأساسية هي name (أحرف صغيرة وشرطات) وversion (إصدار دلالي مثل 1.0.0) وprivate (قيمتها true للتطبيقات كي يرفض npm نشرها) وscripts (أوامر مسماة) وdependencies (مكتبات يحتاجها تطبيقك وقت التشغيل) وdevDependencies (أدوات تُستخدم أثناء التطوير والاختبار فقط).`,
          ),
          bi(
            `Every dependency is written as a package name mapped to a version range, for example "expo": "~54.0.0" or "typescript": "^5.9.0". The range is a request, not always the exact version installed; package-lock.json records the exact resolved version.`,
            `تُكتب كل تبعية كاسم حزمة يقابله نطاق إصدار، مثل "expo": "~54.0.0" أو "typescript": "^5.9.0". النطاق طلب وليس دائماً الإصدار المثبت بدقة؛ ويسجّل package-lock.json الإصدار المحلول بدقة.`,
          ),
        ],
        code: [
          {
            label: "package.json (illustrative Expo app)",
            language: "json",
            code: `{
  "name": "recipe-app",
  "version": "1.0.0",
  "private": true,
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "lint": "expo lint"
  },
  "dependencies": {
    "expo": "~54.0.0",
    "expo-router": "~6.0.0",
    "react": "19.1.0",
    "react-native": "0.81.4"
  },
  "devDependencies": {
    "typescript": "~5.9.2"
  }
}`,
            output: "Versions above are examples; always let npx create-expo-app and npx expo install choose the matching versions for your SDK.",
            outputLabel: "Important",
          },
        ],
        terms: [
          { term: "dependencies", definition: bi("Packages that must be present when the app runs.", "حزم يجب توفرها عند تشغيل التطبيق.") },
          { term: "devDependencies", definition: bi("Tools needed only for development, linting, testing or building.", "أدوات مطلوبة فقط للتطوير أو الفحص أو الاختبار أو البناء.") },
          { term: "scripts", definition: bi("Short names that map to shell commands run by npm run.", "أسماء قصيرة تقابل أوامر صدفة يشغّلها npm run.") },
        ],
      },
      {
        id: "install",
        heading: bi("Installing dependencies correctly", "تثبيت التبعيات بشكل صحيح"),
        body: [
          bi(
            `npm install packs every declared dependency into node_modules and creates or updates package-lock.json. Inside an Expo project, prefer npx expo install <package> for libraries managed by Expo: it picks the version tested with your SDK instead of the newest release on the registry.`,
            `يجمع npm install كل تبعية معلنة في node_modules وينشئ أو يحدّث package-lock.json. داخل مشروع Expo فضّل npx expo install <package> للمكتبات التي تديرها Expo: فهو يختار الإصدار المجرَّب مع SDK لديك بدلاً من أحدث إصدار في السجل.`,
          ),
          bi(
            `Use npm install <package> for runtime libraries and npm install --save-dev <package> for command-line tools such as a test runner or linter. Both flags are recorded in package.json so the next npm ci or npm install rebuilds the same set. node_modules itself is large and machine-specific: add it to .gitignore.`,
            `استخدم npm install <package> لمكتبات التشغيل وnpm install --save-dev <package> لأدوات الطرفية مثل مشغّل الاختبارات أو الفاحص. تُسجَّل الرايتان في package.json ليعيد npm ci أو npm install التالي بناء المجموعة نفسها. أما node_modules فكبير وخاص بالجهاز: أضفه إلى .gitignore.`,
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `npm install --save-dev typescript
# package.json now lists "typescript" under devDependencies
npm install
# installs everything declared in package.json, using versions from package-lock.json
npm ci
# clean install from the lockfile only; deletes node_modules first`,
            explanation: bi(
              "npm install can update the lockfile when package.json and the lockfile disagree. npm ci is stricter: it requires a lockfile and installs exactly what it says, which is ideal for CI.",
              "يمكن أن يحدّث npm install ملف القفل عند اختلاف package.json عنه. أما npm ci فأكثر صرامة: يتطلب ملف قفل ويثبّت ما فيه بالضبط، وهو مثالي لأنظمة CI.",
            ),
          },
        ],
        callout: {
          tone: "tip",
          title: bi("Never edit node_modules", "لا تعدّل node_modules أبداً"),
          body: bi(
            `node_modules is generated output. Edit package.json or source files instead. Running npm install again can overwrite any manual change inside a package.`,
            `مجلد node_modules ناتج مُولَّد. عدّل package.json أو ملفات المصدر بدلاً منه. تشغيل npm install مجدداً قد يمحو أي تغيير يدوي داخل حزمة.`,
          ),
        },
      },
      {
        id: "scripts",
        heading: bi("npm scripts and local binaries", "سكربتات npm والبرامج المحلية"),
        body: [
          bi(
            `A script is simply a named command. Running npm run lint starts a shell in the project folder with node_modules/.bin on PATH, so the script can call locally installed tools without global installs. npm start and npm test are shortcuts for npm run start and npm run test when those scripts exist.`,
            `السكربت مجرد أمر مسمّى. تشغيل npm run lint يبدأ صدفة في مجلد المشروع مع node_modules/.bin في PATH، فيستطيع السكربت استدعاء الأدوات المثبتة محلياً دون تثبيت عالمي. وnpm start وnpm test اختصاران لـ npm run start وnpm run test عند وجودهما.`,
          ),
          bi(
            `To pass arguments through npm to the underlying tool, add -- after the script name: npm run lint -- --fix. Running npm run with no script name lists every available script.`,
            `لمرور المعطيات عبر npm إلى الأداة الأساسية أضف -- بعد اسم السكربت: npm run lint -- --fix. وتشغيل npm run دون اسم سكربت يعرض كل السكربتات المتاحة.`,
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `npm run
# Lifecycle scripts / available via 'npm run':
#   start -> expo start
#   android -> expo start --android
#   lint -> expo lint
npm run lint -- --fix
npm run android`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("A recipe card and a sealed ingredient box", "بطاقة وصفة وصندوق مكوّنات مغلق"),
      body: bi(
        `package.json is the recipe card: ingredients and instructions. package-lock.json is the sealed receipt for the exact boxes of ingredients that were delivered. node_modules is the open pantry where those boxes were unpacked.`,
        `package.json بطاقة الوصفة: المكوّنات والتعليمات. وpackage-lock.json إيصال مغلق لصناديق المكوّنات الدقيقة التي سُلّمت. أما node_modules فهو المخزن المفتوح حيث فُتحت تلك الصناديق.`,
      ),
    },
    check: {
      prompt: bi("You installed a test runner that is only used during development. Where should it appear?", "ثبّت مشغّل اختبارات يُستخدم أثناء التطوير فقط. أين يجب أن يظهر؟"),
      options: [
        { text: bi("devDependencies, using npm install --save-dev <package>", "في devDependencies عبر npm install --save-dev <package>"), correct: true, feedback: bi("Correct. It is not shipped in the app runtime, so it belongs to development tooling.", "صحيح. لا يُشحن مع وقت تشغيل التطبيق لذا ينتمي إلى أدوات التطوير.") },
        { text: bi("dependencies, so it is always available", "في dependencies ليكون متاحاً دائماً"), feedback: bi("Incorrect. Runtime dependencies are installed with the app; a test runner is a development tool.", "غير صحيح. تُثبّت تبعيات التشغيل مع التطبيق؛ ومشغّل الاختبارات أداة تطوير.") },
        { text: bi("Inside node_modules only", "في node_modules فقط"), feedback: bi("Incorrect. node_modules is generated and not committed; the dependency must be declared in package.json.", "غير صحيح. node_modules مُولَّد وغير معتمد؛ ويجب إعلان التبعية في package.json.") },
        { text: bi("In a README file", "في ملف README"), feedback: bi("Incorrect. Documentation is useful, but npm only reads declarations from package.json and the lockfile.", "غير صحيح. التوثيق مفيد، لكن npm يقرأ الإعلانات من package.json وملف القفل فقط.") },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "You will create a small Node practice package, add a custom script, run it, and install a development-only package so you can see exactly how package.json and the lockfile change.",
      "ستنشئ حزمة Node تدريبية صغيرة، وتضيف سكربتاً مخصصاً وتشغّله، وتثبّت حزمة للتطوير فقط لترى كيف يتغير package.json وملف القفل بالضبط.",
    ),
    steps: [
      {
        id: "init",
        title: bi("Create a practice package", "أنشئ حزمة تدريبية"),
        goal: bi("Generate a minimal package.json and inspect its defaults.", "ولّد package.json بسيطاً وافحص قيمه الافتراضية."),
        explanation: [
          bi("Create an empty folder named npm-practice and run npm init -y. The -y flag accepts the defaults so npm does not ask questions. Open package.json and find name, version, main, scripts and keywords.", "أنشئ مجلداً فارغاً اسمه npm-practice وشغّل npm init -y. تقبل الراية -y القيم الافتراضية فلا يسأل npm أسئلة. افتح package.json وابحث عن name وversion وmain وscripts وkeywords."),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `mkdir npm-practice
cd npm-practice
npm init -y
type package.json`,
            output: `{
  "name": "npm-practice",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": { "test": "echo \\"Error: no test specified\\" && exit 1" },
  ...
}`,
          },
        ],
        expected: bi("A valid package.json exists in npm-practice.", "يوجد package.json صالح في npm-practice."),
        verify: bi("Run npm pkg get name version and check the answers.", "شغّل npm pkg get name version وتحقق من الإجابتين."),
      },
      {
        id: "script",
        title: bi("Add and run a custom script", "أضف سكربتاً مخصصاً وشغّله"),
        goal: bi("Run a command through npm run and pass an argument with --.", "شغّل أمراً عبر npm run ومرّر معطى باستخدام --."),
        explanation: [
          bi("Edit the scripts object in package.json to add \"greet\": \"node -e \\\"console.log('Hello from npm scripts')\\\"\" and \"args\": \"node -e \\\"console.log(process.argv.slice(1).join(' '))\\\"\". Then run npm run, npm run greet and npm run args -- mobile lab.", "عدّل كائن scripts في package.json لتضيف \"greet\": \"node -e \\\"console.log('Hello from npm scripts')\\\"\" و\"args\": \"node -e \\\"console.log(process.argv.slice(1).join(' '))\\\"\". ثم شغّل npm run وnpm run greet وnpm run args -- mobile lab."),
          bi("If you forget to save the file or misspell the script name, npm answers with a “Missing script” error listing the scripts it did find. Edit package.json in your editor, not through a shell redirect, so JSON stays valid.", "إذا نسيت الحفظ أو أخطأت في اسم السكربت أجاب npm بخطأ «Missing script» مع ذكر السكربتات التي وجدها. عدّل package.json في محررك لا عبر إعادة توجيه الصدفة، ليبقى JSON صالحاً."),
        ],
        code: [
          {
            label: "package.json scripts",
            language: "json",
            code: `"scripts": {
  "test": "echo \\"Error: no test specified\\" && exit 1",
  "greet": "node -e \\"console.log('Hello from npm scripts')\\"",
  "args": "node -e \\"console.log(process.argv.slice(1).join(' '))\\""
}`,
          },
          {
            label: "Command Prompt",
            language: "text",
            code: `npm run
npm run greet
npm run args -- mobile lab`,
            output: `Hello from npm scripts
mobile lab`,
          },
        ],
        expected: bi("greet prints one line and args prints the two words passed after --.", "يطبع greet سطراً واحداً ويطبع args الكلمتين اللتين مُرّرتما بعد --."),
        verify: bi("Run npm run with no arguments; all three scripts are listed.", "شغّل npm run دون معطيات؛ تُعرض السكربتات الثلاثة كلها."),
      },
      {
        id: "dev-dep",
        title: bi("Install a development-only package and observe the files", "ثبّت حزمة تطوير ولاحظ الملفات"),
        goal: bi("See package.json, package-lock.json and node_modules change together.", "شاهد package.json وpackage-lock.json وnode_modules تتغير معاً."),
        explanation: [
          bi("Run npm install --save-dev is-number (a tiny package with no dependencies) so the effect is easy to inspect. Look at package.json: a devDependencies section now appears. Look at package-lock.json: it records the exact version and a resolved download URL.", "شغّل npm install --save-dev is-number (حزمة صغيرة بلا تبعيات) ليكون الأثر سهلاً في الفحص. انظر إلى package.json: ظهر قسم devDependencies الآن. وانظر إلى package-lock.json: يسجّل الإصدار الدقيق ورابط التنزيل المحلول."),
          bi("Run npm install again; nothing new downloads because everything already matches. Commit package.json and package-lock.json to Git, but keep node_modules out with .gitignore.", "شغّل npm install مجدداً؛ لا يُنزَّل شيء جديد لأن كل شيء مطابق. اعتمد package.json وpackage-lock.json في Git، لكن أبقِ node_modules خارجها عبر .gitignore."),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `npm install --save-dev is-number
npm pkg get devDependencies
dir
# node_modules  package-lock.json  package.json
npm install`,
            output: `{ "is-number": "^7.0.0" }
node_modules
package-lock.json
package.json
up to date in 1s`,
          },
        ],
        expected: bi("devDependencies contains is-number and package-lock.json exists.", "يحتوي devDependencies على is-number ويوجد package-lock.json."),
        verify: bi("Run npm ls --depth=0; it lists is-number and reports no missing or invalid packages.", "شغّل npm ls --depth=0؛ يعرض is-number ولا يبلّغ عن حزم مفقودة أو غير صالحة."),
        troubleshoot: [
          { problem: bi("npm ERR! code EJSONPARSE", "npm ERR! code EJSONPARSE"), fix: bi("package.json has invalid JSON, often a trailing comma or missing quote. Run npm pkg fix or correct the comma in your editor.", "يحتوي package.json على JSON غير صالح، غالباً فاصلة زائدة أو علامة اقتباس ناقصة. شغّل npm pkg fix أو صحّح الفاصلة في محررك.") },
        ],
      },
    ],
    finalResult: bi("You created a package, added scripts, installed a devDependency and can explain every file npm touched.", "أنشأت حزمة وأضفت سكربتات وثبّتت تبعية تطوير وتستطيع شرح كل ملف لمسه npm."),
  },
  pitfalls: {
    intro: bi("Most package.json problems are caused by editing the wrong file, putting tools in the wrong section or ignoring the lockfile.", "تنشأ معظم مشاكل package.json من تعديل الملف الخاطئ أو وضع الأدوات في القسم الخاطئ أو تجاهل ملف القفل."),
    items: [
      {
        id: "pitfall-edit-node-modules",
        title: bi("Editing a file inside node_modules", "تعديل ملف داخل node_modules"),
        wrong: { label: "Command Prompt", language: "text", code: `# quick fix inside a dependency
nano node_modules/some-library/index.js
# then later...
npm install\n# the manual edit is gone`, explanation: bi("node_modules is generated. Any direct edit disappears on the next install and never reaches teammates.", "مجلد node_modules مُولَّد. أي تعديل مباشر يختفي عند التثبيت التالي ولا يصل إلى الزملاء.") },
        why: bi("npm owns node_modules and may replace packages whenever it installs, updates or runs npm ci. Changes there are invisible in Git because the folder is ignored.", "يملك npm مجلد node_modules وقد يستبدل الحزم عند التثبيت أو التحديث أو npm ci. التغييرات هناك غير مرئية في Git لأن المجلد مستثنى."),
        fix: { label: "Command Prompt", language: "text", code: `npm install some-library@latest
# or patch the library properly with a patch tool (advanced)\n# report the bug upstream if needed`, explanation: bi("Prefer a newer version or an official workaround. If a patch is truly required, use a patch tool that records the change in the repo.", "فضّل إصداراً أحدث أو حلاً رسمياً. وإذا كان الترقيع ضرورياً فعلاً فاستخدم أداة ترقيع تسجّل التغيير في المستودع.") },
        fixExplanation: bi("Fix the dependency at its declared version or upstream instead of editing generated output.", "أصلح التبعية عبر إصدارها المعلن أو عند مصدرها بدلاً من تعديل الناتج المُولَّد."),
      },
      {
        id: "pitfall-script-missing",
        title: bi("Running a script that is not declared", "تشغيل سكربت غير مُعلن"),
        wrong: { label: "Command Prompt", language: "text", code: `npm run android\n# npm error Missing script: "android"`, explanation: bi("npm only knows script names present in package.json.", "لا يعرف npm إلا أسماء السكربتات الموجودة في package.json.") },
        why: bi("Tutorials often assume a script exists. If you initialized the project manually, it has no android script; if you are in the parent folder, npm reads a different package.json or none.", "تفترض الشروحات غالباً وجود سكربت. إذا هيّأت المشروع يدوياً فلا يحتوي سكربت android؛ وإذا كنت في المجلد الأب قرأ npm ملف package.json مختلفاً أو لم يجد شيئاً."),
        error: "npm error Missing script: \"android\"",
        fix: { label: "package.json", language: "json", code: `"scripts": {
  "android": "expo start --android"
}` },
        fixExplanation: bi("Check the right folder with cd, run npm run to list real script names, and add the missing script in package.json if it genuinely belongs to this project.", "تحقق من المجلد الصحيح بـ cd، وشغّل npm run لعرض الأسماء الحقيقية، وأضف السكربت الناقص في package.json إذا كان يخص المشروع فعلاً."),
      },
      {
        id: "pitfall-args",
        title: bi("Forgetting -- when passing arguments", "نسيان -- عند تمرير المعطيات"),
        wrong: { label: "Command Prompt", language: "text", code: `npm run lint --fix\n# npm treats --fix as an npm option, not a script argument`, explanation: bi("npm consumes options it recognises before the script runs.", "يستهلك npm الخيارات التي يعرفها قبل تشغيل السكربت.") },
        why: bi("npm parses the whole command line. Anything meant for the underlying tool must come after the separator -- so npm stops parsing and forwards it.", "يحلل npm سطر الأوامر كله. وما يُقصد به الأداة الأساسية يجب أن يأتي بعد الفاصل -- ليتوقف npm عن التحليل ويمرّره."),
        error: "npm warn Unknown cli config \"--fix\". This will stop working in the next major version of npm.",
        fix: { label: "Command Prompt", language: "text", code: `npm run lint -- --fix` },
        fixExplanation: bi("The extra -- tells npm to forward --fix to the lint script.", "تخبر -- الإضافية npm بتمرير --fix إلى سكربت lint."),
      },
    ],
  },
  practice: {
    intro: bi("Use a scratch folder or your Expo project. Record real command output as evidence; the simulator demonstrates script execution only.", "استخدم مجلداً تجريبياً أو مشروع Expo. سجّل مخرجات الأوامر الحقيقية كدليل؛ والمحاكي يعرض تشغيل السكربتات فقط."),
    tasks: [
      {
        id: "practice-scripts",
        kind: "code",
        title: bi("Add a check script and a dev dependency", "أضف سكربت تحقق وتبعية تطوير"),
        instructions: [
          bi("In a new npm-practice folder, run npm init -y, add a script named check that prints \"checks passed\", and run it.", "في مجلد npm-practice جديد شغّل npm init -y وأضف سكربتاً اسمه check يطبع \"checks passed\" وشغّله."),
          bi("Install a development-only package with npm install --save-dev is-number, then show where it appears in package.json and in package-lock.json.", "ثبّت حزمة للتطوير فقط عبر npm install --save-dev is-number ثم بيّن أين تظهر في package.json وفي package-lock.json."),
        ],
        hints: [
          bi("Edit scripts in package.json with an editor and keep valid JSON.", "عدّل scripts في package.json بمحرر وحافظ على JSON صالح."),
          bi("Use npm run check and npm pkg get scripts devDependencies to verify.", "استخدم npm run check وnpm pkg get scripts devDependencies للتحقق."),
        ],
        solution: {
          label: "package.json scripts",
          language: "json",
          code: `"scripts": {
  "check": "node -e \\"console.log('checks passed')\\""
}`,
        },
        expected: bi("npm run check prints checks passed; devDependencies lists is-number; package-lock.json exists.", "يطبع npm run check العبارة checks passed؛ ويعرض devDependencies الحزمة is-number؛ ويوجد package-lock.json."),
        verify: bi("Run npm ls --depth=0 and npm run; both must complete without errors or warnings.", "شغّل npm ls --depth=0 وnpm run؛ يجب أن يكتمل الأمران بلا أخطاء أو تحذيرات."),
      },
      {
        id: "practice-audit",
        kind: "manual",
        title: bi("Audit your Expo project's package.json", "افحص package.json في مشروع Expo"),
        instructions: [
          bi("Open mobile-lab/package.json and list its name, private flag, scripts, runtime dependencies and devDependencies.", "افتح mobile-lab/package.json واذكر name وراية private وscripts وتبعيات التشغيل وdevDependencies."),
          bi("Explain in two sentences why node_modules is ignored by Git and why package-lock.json is committed.", "اشرح في جملتين لماذا يُستثنى node_modules من Git ولماذا يُعتمد package-lock.json."),
        ],
        hints: [
          bi("Look for scripts named start, android and lint.", "ابحث عن سكربتات باسم start وandroid وlint."),
          bi("If a version has a ~ or ^ prefix, it is a range rather than an exact pin.", "إذا كان الإصدار يبدأ بـ ~ أو ^ فهو نطاق وليس تثبيتاً دقيقاً."),
        ],
        solution: {
          label: "Example explanation",
          language: "text",
          code: `node_modules is generated from package.json + package-lock.json and can be rebuilt with npm ci; committing it bloats the repo and differs by platform.
package-lock.json records the exact resolved versions of every direct and transitive dependency, so every machine installs the same tree.`,
        },
        expected: bi("A correct inventory plus a clear two-sentence explanation.", "جرد صحيح مع شرح واضح من جملتين."),
        verify: bi("Run npm run and confirmed the script names you listed actually appear.", "شغّل npm run وتأكد من ظهور أسماء السكربتات التي ذكرتها."),
      },
    ],
    rubricIntro: bi("Record your package.json evidence and tick the rubric below when complete.", "سجّل أدلة package.json وحدّد معايير أدناه عند الاكتمال."),
  },
  review: {
    quiz: [
      {
        id: "quiz-deps",
        kind: "mcq",
        prompt: bi("Which command adds a linter that is only needed during development?", "أي أمر يضيف فاحصاً مطلوباً أثناء التطوير فقط؟"),
        options: [
          { text: bi("npm install --save-dev eslint", "npm install --save-dev eslint"), correct: true, feedback: bi("Correct. --save-dev records it in devDependencies.", "صحيح. تسجّله --save-dev في devDependencies.") },
          { text: bi("npm install eslint", "npm install eslint"), feedback: bi("Incorrect. That records it in dependencies as if the app needed it at runtime.", "غير صحيح. يسجّله في dependencies كأن التطبيق يحتاجه وقت التشغيل.") },
          { text: bi("npm run eslint", "npm run eslint"), feedback: bi("Incorrect. npm run executes a script; it does not install packages.", "غير صحيح. npm run ينفّذ سكربتاً ولا يثبّت الحزم.") },
          { text: bi("npm init eslint", "npm init eslint"), feedback: bi("Incorrect. npm init creates package.json; the old npm init <package> shortcut is unrelated to dependency management.", "غير صحيح. npm init ينشئ package.json؛ والاختصار القديم لا علاقة له بإدارة التبعيات.") },
        ],
      },
      {
        id: "quiz-scripts",
        kind: "code-reading",
        prompt: bi("What does npm run lint -- --fix do?", "ماذا يفعل npm run lint -- --fix؟"),
        options: [
          { text: bi("Runs the lint script and forwards --fix to the tool inside that script.", "يشغّل سكربت lint ويمرّر --fix إلى الأداة داخل السكربت."), correct: true, feedback: bi("Correct. The -- separator ends npm's own option parsing.", "صحيح. الفاصل -- ينهي تحليل npm لخياراته.") },
          { text: bi("Installs a package named --fix.", "يثبّت حزمة باسم --fix."), feedback: bi("Incorrect. No installation happens; the command only runs a script.", "غير صحيح. لا يحدث تثبيت؛ الأمر يشغّل سكربتاً فقط.") },
          { text: bi("Renames the lint script to --fix.", "يعيد تسمية سكربت lint إلى --fix."), feedback: bi("Incorrect. Script names come from package.json; npm does not rename them.", "غير صحيح. أسماء السكربتات تأتي من package.json ولا يعيد npm تسميتها.") },
          { text: bi("Runs expo doctor.", "يشغّل expo doctor."), feedback: bi("Incorrect. This executes whatever command the lint script defines, with --fix appended.", "غير صحيح. ينفّذ الأمر المعرّف في سكربت lint مع إضافة --fix.") },
        ],
      },
      {
        id: "quiz-lock",
        kind: "mcq",
        prompt: bi("Why should package-lock.json be committed to Git?", "لماذا يجب اعتماد package-lock.json في Git؟"),
        options: [
          { text: bi("It records exact resolved versions so every machine and CI installs the same dependency tree.", "يسجّل الإصدارات المحلولة بدقة لتثبّت كل الآلات وCI شجرة التبعيات نفسها."), correct: true, feedback: bi("Correct. Ranges in package.json can resolve differently over time; the lockfile pins the result.", "صحيح. النطاقات في package.json قد تُحلّ بشكل مختلف مع الوقت؛ وملف القفل يثبّت النتيجة.") },
          { text: bi("It stores copies of the source code of every dependency.", "يخزّن نسخاً من كود كل تبعية."), feedback: bi("Incorrect. It stores versions, resolved URLs and integrity hashes, not source code.", "غير صحيح. يخزّن الإصدارات والروابط المحلولة وبصمات السلامة لا الكود المصدري.") },
          { text: bi("It replaces node_modules so no install is needed.", "يستبدل node_modules فلا حاجة إلى تثبيت."), feedback: bi("Incorrect. You still need npm ci or npm install to populate node_modules.", "غير صحيح. ما زلت تحتاج npm ci أو npm install لملء node_modules.") },
          { text: bi("It makes npm run scripts faster.", "يجعل سكربتات npm run أسرع."), feedback: bi("Incorrect. Script speed is unrelated; the lockfile exists for deterministic dependency resolution.", "غير صحيح. سرعة السكربتات غير ذات صلة؛ ملف القفل موجود لحل التبعيات بشكل حتمي.") },
        ],
      },
    ],
    interview: [
      { question: bi("What is the difference between dependencies and devDependencies?", "ما الفرق بين dependencies وdevDependencies؟"), answer: bi("dependencies are packages the app needs at runtime, such as React and Expo. devDependencies are tools used while developing, testing or building, such as TypeScript or a linter; they are not part of the shipped app bundle. npm install --save-dev adds to the second group.", "dependencies حزم يحتاجها التطبيق وقت التشغيل مثل React وExpo. وdevDependencies أدوات تُستخدم أثناء التطوير والاختبار والبناء مثل TypeScript أو الفاحص؛ ولا تكون جزءاً من حزمة التطبيق المشحونة. ويضيف npm install --save-dev إلى المجموعة الثانية.") },
      { question: bi("How does npm run find a tool that was installed only in this project?", "كيف يجد npm run أداة ثُبّتت في هذا المشروع فقط؟"), answer: bi("npm prepends node_modules/.bin to PATH for the script's shell, so command names resolve to local binaries before any global ones. That is why scripts work without global installs and why the version matches the project's lockfile.", "يضيف npm المسار node_modules/.bin في بداية PATH لصدفة السكربت، فتُحلّ أسماء الأوامر إلى البرامج المحلية قبل أي برامج عالمية. لهذا تعمل السكربتات دون تثبيت عالمي ولماذا يطابق الإصدار ملف قفل المشروع.") },
    ],
    summary: [
      bi("package.json holds project metadata, scripts, dependencies and devDependencies; treat it as valid JSON.", "يحتوي package.json على بيانات المشروع والسكربتات والتبعيات؛ وتعامل معه كـ JSON صالح."),
      bi("Use npx expo install for Expo-managed libraries and npm install --save-dev for development tools.", "استخدم npx expo install لمكتبات Expo المُدارة وnpm install --save-dev لأدوات التطوير."),
      bi("Commit package.json and package-lock.json; ignore node_modules and never edit it by hand.", "اعتمد package.json وpackage-lock.json؛ واستثنِ node_modules ولا تعدّله يدوياً."),
      bi("Run scripts with npm run, list them with bare npm run, and forward arguments after --.", "شغّل السكربتات بـ npm run واعرضها بـ npm run وحده ومرّر المعطيات بعد --."),
    ],
    mastery: [
      bi("I can explain what package.json, package-lock.json and node_modules each contribute.", "أستطيع شرح مساهمة package.json وpackage-lock.json وnode_modules كل منها."),
      bi("I added a script, ran it and passed an argument through npm run.", "أضفت سكربتاً وشغّلته ومرّرت معطى عبر npm run."),
      bi("I installed a devDependency and verified it appears only under devDependencies.", "ثبّتت تبعية تطوير وتحققت من ظهورها في devDependencies فقط."),
      bi("I can diagnose EJSONPARSE, Missing script and unknown option warnings.", "أستطيع تشخيص EJSONPARSE وMissing script وتحذيرات الخيارات المجهولة."),
    ],
  },
};
