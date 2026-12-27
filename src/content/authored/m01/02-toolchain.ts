import { bi, type AuthoredLesson } from "../types";

export const nodeToolchain: AuthoredLesson = {
  id: "m01-v4-01",
  moduleId: "m01",
  demo: "toolchain",
  cover: "toolchain",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Your phone will run the app, but your computer runs the factory that builds it. Node.js, npm and the Expo command-line tools are that factory.`,
      `هاتفك سيشغّل التطبيق، لكن حاسوبك يدير المصنع الذي يبنيه. Node.js وnpm وأدوات Expo الطرفية هي ذلك المصنع.`,
    ),
    why: bi(
      `React Native code is written in JavaScript and TypeScript, so you need a JavaScript runtime outside the browser for developer tools. Node.js provides that runtime. npm installs packages, and npx runs project tools such as Expo without polluting your whole computer.`,
      `يُكتب كود React Native بلغة JavaScript وTypeScript، لذا تحتاج إلى بيئة تشغيل JavaScript خارج المتصفح لأدوات المطور. يوفّر Node.js هذه البيئة. ويثبّت npm الحزم، بينما يشغّل npx أدوات المشروع مثل Expo دون إفساد جهازك كله.`,
    ),
    useCases: [
      {
        title: bi("Creating a project", "إنشاء مشروع"),
        detail: bi(
          "npx create-expo-app@latest downloads the template and installs its packages.",
          "يقوم npx create-expo-app@latest بتنزيل القالب وتثبيت حزمه.",
        ),
      },
      {
        title: bi("Starting the dev server", "تشغيل خادم التطوير"),
        detail: bi(
          "npx expo start launches Metro, which bundles your code for Expo Go or a development build.",
          "يشغّل npx expo start حزمة Metro التي تجهّز كودك لتطبيق Expo Go أو نسخة التطوير.",
        ),
      },
      {
        title: bi("Checking project health", "فحص سلامة المشروع"),
        detail: bi(
          "npx expo-doctor compares installed packages with the versions your Expo SDK expects.",
          "يقارن npx expo-doctor الحزم المثبتة بالإصدارات التي يتوقعها إصدار Expo SDK لديك.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can open Command Prompt, check your folder with cd and create folders with mkdir.",
        "تستطيع فتح Command Prompt وفحص مجلدك بـ cd وإنشاء المجلدات بـ mkdir.",
      ),
      bi(
        "You know that commands return output and an exit code.",
        "تعرف أن الأوامر تعيد مخرجات ورمز خروج.",
      ),
    ],
    objectives: [
      bi(
        "Explain what Node.js, npm and npx each do.",
        "اشرح وظيفة كل من Node.js وnpm وnpx.",
      ),
      bi(
        "Install or select a current Node.js LTS release and verify node and npm.",
        "ثبّت أو اختر إصدار Node.js LTS الحالي وتحقق من node وnpm.",
      ),
      bi(
        "Run the Expo CLI through npx and interpret npx expo-doctor results.",
        "شغّل Expo CLI عبر npx وفسّر نتائج npx expo-doctor.",
      ),
    ],
    outcomes: [
      bi(
        "node -v and npm -v return versions from an active LTS line.",
        "يعيد الأمران node -v وnpm -v إصدارين من خط LTS نشط.",
      ),
      bi(
        "You can create an Expo project and run Expo commands inside it.",
        "تستطيع إنشاء مشروع Expo وتشغيل أوامر Expo داخله.",
      ),
      bi(
        "You can explain a failing expo-doctor check and the command that fixes it.",
        "تستطيع شرح فحص expo-doctor الفاشل والأمر الذي يصلحه.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Three names appear in almost every command you will type: Node.js, npm and npx. They are related but not interchangeable. Keeping their roles clear makes error messages much easier to understand.`,
      `تظهر ثلاثة أسماء في معظم الأوامر التي ستكتبها: Node.js وnpm وnpx. هي مترابطة لكنها ليست مترادفة. وضوح أدوارها يجعل رسائل الخطأ أسهل بكثير في الفهم.`,
    ),
    sections: [
      {
        id: "node-runtime",
        heading: bi("Node.js is a JavaScript runtime", "Node.js هي بيئة تشغيل JavaScript"),
        body: [
          bi(
            `JavaScript originally ran only inside web browsers. Node.js is a program that runs JavaScript on your computer, outside a browser, so it can read files, start servers and power command-line tools. Expo's dev server and npm itself depend on it.`,
            `كان JavaScript يعمل في البداية داخل متصفحات الويب فقط. أما Node.js فهو برنامج يشغّل JavaScript على حاسوبك خارج المتصفح، ليتمكن من قراءة الملفات وتشغيل الخوادم ودعم الأدوات الطرفية. يعتمد خادم Expo التطويري وnpm نفسه عليه.`,
          ),
          bi(
            `Node uses “Long Term Support” (LTS) releases for production work. Even-numbered major versions move to LTS after an initial stabilization period; odd-numbered versions are short-lived experiments. For learning and real projects, choose the current Active LTS or Maintenance LTS line instead of the newest bleeding-edge release.`,
            `يستخدم Node إصدارات «الدعم الطويل» (LTS) للعمل الجاد. تنتقل الإصدارات الرئيسية الزوجية إلى LTS بعد فترة استقرار أولية؛ أما الإصدارات الفردية فهي تجارب قصيرة العمر. للتعلّم والمشاريع الحقيقية اختر خط LTS النشط أو خط الصيانة بدلاً من أحدث إصدار تجريبي.`,
          ),
        ],
        terms: [
          {
            term: "Runtime",
            definition: bi(
              "The environment that executes code. Node.js is a JavaScript runtime for your computer.",
              "البيئة التي تنفّذ الكود. Node.js هي بيئة تشغيل JavaScript على حاسوبك.",
            ),
          },
          {
            term: "LTS",
            definition: bi(
              "Long Term Support: a stable Node.js release line that receives fixes for an extended period.",
              "دعم طويل المدى: خط إصدار مستقر من Node.js يتلقى الإصلاحات لفترة ممتدة.",
            ),
          },
        ],
        code: [
          {
            label: "Checking Node.js",
            language: "text",
            code: `node -v
# v24.11.0 (example of an LTS version)
npm -v
# 11.6.0`,
            explanation: bi(
              "The exact numbers depend on the release you installed. What matters is that both commands answer and that the Node major version is a supported LTS line.",
              "تعتمد الأرقام الدقيقة على الإصدار الذي ثبّته. المهم أن يجيب الأمران وأن يكون رقم Node الرئيسي من خط LTS مدعوم.",
            ),
          },
        ],
      },
      {
        id: "npm-npx",
        heading: bi("npm installs packages; npx runs them", "npm يثبّت الحزم وnpx يشغّلها"),
        body: [
          bi(
            `npm (Node Package Manager) ships with Node.js. It downloads libraries from the npm registry into a project's node_modules folder and records them in package.json and package-lock.json. npm itself is a command-line tool running on Node.`,
            `يأتي npm (مدير حزم Node) مع Node.js. ينزّل المكتبات من سجل npm إلى مجلد node_modules داخل المشروع ويسجّلها في package.json وpackage-lock.json. وnpm نفسه أداة طرفية تعمل على Node.`,
          ),
          bi(
            `npx runs a package binary. Inside an Expo project, npx expo start finds the local expo package and runs its command, so every project can use the version it installed. If the package is missing, npx may offer to download it temporarily. That is convenient for project generators such as create-expo-app@latest, but it means running npx expo outside a project is not a meaningful health check.`,
            `يشغّل npx برنامجاً من حزمة. داخل مشروع Expo يجد npx expo start حزمة expo المحلية ويشغّل أمرها، فيستخدم كل مشروع الإصدار الذي ثبّته. وإذا كانت الحزمة مفقودة قد يعرض npx تنزيلها مؤقتاً. هذا مناسب لمولّدات المشاريع مثل create-expo-app@latest، لكنه يعني أن تشغيل npx expo خارج مشروع ليس فحصاً حقيقياً.`,
          ),
        ],
        terms: [
          {
            term: "npm",
            definition: bi(
              "The package manager bundled with Node.js: installs dependencies and runs package scripts.",
              "مدير الحزم المرفق مع Node.js: يثبّت التبعيات ويشغّل سكربتات الحزمة.",
            ),
          },
          {
            term: "npx",
            definition: bi(
              "A tool bundled with npm that executes a package binary, preferring the project's local copy.",
              "أداة مرفقة مع npm تنفّذ برنامج حزمة، وتفضّل النسخة المحلية للمشروع.",
            ),
          },
          {
            term: "Expo CLI",
            definition: bi(
              "The expo package's command-line interface, normally invoked as npx expo <command> inside a project.",
              "واجهة أوامر حزمة expo، وتُستدعى عادةً كـ npx expo <command> داخل المشروع.",
            ),
          },
        ],
        code: [
          {
            label: "Local tooling",
            language: "text",
            code: `npx expo --version
npx expo --help
npx expo-doctor`,
            explanation: bi(
              "expo --version and --help inspect the local CLI. expo-doctor is a separate diagnostic package that checks whether installed packages match the Expo SDK; current documentation recommends npx expo-doctor, while older tutorials may say npx expo doctor.",
              "يفحص expo --version و--help أداة CLI المحلية. أما expo-doctor فهي حزمة تشخيص منفصلة تتحقق من توافق الحزم المثبتة مع Expo SDK؛ توصي الوثائق الحالية بـ npx expo-doctor بينما قد تقول شروحات أقدم npx expo doctor.",
            ),
          },
        ],
      },
      {
        id: "doctor",
        heading: bi("Health checks with expo-doctor", "فحوص السلامة عبر expo-doctor"),
        body: [
          bi(
            `A React Native project is a graph of packages that must agree with one another: React, React Native, Expo, navigation, TypeScript and native modules. expo-doctor reads your package.json and configuration, then reports checks such as mismatched package versions, duplicate dependencies or missing config fields.`,
            `مشروع React Native شبكة من الحزم التي يجب أن تتوافق معاً: React وReact Native وExpo والتنقّل وTypeScript والوحدات الأصلية. يقرأ expo-doctor ملف package.json وإعداداتك ثم يبلّغ عن فحوص مثل عدم تطابق إصدارات الحزم أو التبعيات المكررة أو حقول الإعداد الناقصة.`,
          ),
          bi(
            `Read doctor output from the bottom up: the failing check name tells you the category, and the suggested command tells you the fix. A common result is a package version that does not match the installed SDK; the Expo-friendly fix is usually npx expo install <package>, which chooses a compatible version, rather than blindly upgrading everything.`,
            `اقرأ مخرجات doctor من الأسفل إلى الأعلى: يخبرك اسم الفحص الفاشل بالفئة، ويخبرك الأمر المقترح بالحل. من النتائج الشائعة عدم توافق إصدار حزمة مع SDK المثبت؛ والحل المناسب لـ Expo عادةً هو npx expo install <package> الذي يختار إصداراً متوافقاً بدلاً من ترقية كل شيء عشوائياً.`,
          ),
        ],
        table: {
          headers: [bi("Symptom", "العرض"), bi("Likely cause and first check", "السبب المحتمل والفحص الأول")],
          rows: [
            [
              bi("node: command not found", "node: command not found"),
              bi(
                "Node is not installed or its folder is not on PATH. Reopen the terminal, run node -v, then reinstall LTS if needed.",
                "Node غير مثبت أو مجلده ليس في PATH. أعد فتح الطرفية وشغّل node -v ثم أعد تثبيت LTS عند الحاجة.",
              ),
            ],
            [
              bi("npx expo: could not determine executable", "npx expo: could not determine executable"),
              bi(
                "You are probably outside an Expo project or dependencies are not installed. cd into the project and run npm install.",
                "الأرجح أنك خارج مشروع Expo أو أن التبعيات غير مثبتة. ادخل المشروع بـ cd وشغّل npm install.",
              ),
            ],
            [
              bi("expo-doctor reports version mismatches", "expo-doctor يبلّغ عن تعارض إصدارات"),
              bi(
                "Packages were installed with plain npm install at mismatched versions. Use npx expo install for Expo-managed packages.",
                "ثُبتت الحزم بـ npm install العادي بإصدارات غير متوافقة. استخدم npx expo install لحزم Expo المُدارة.",
              ),
            ],
          ],
        },
        callout: {
          tone: "warning",
          title: bi("Do not install the old global expo-cli", "لا تثبّت expo-cli العالمي القديم"),
          body: bi(
            `Many older tutorials say npm install -g expo-cli. Modern Expo projects use the local expo package through npx expo. Installing an old global CLI can create confusing version conflicts.`,
            `تقول شروحات قديمة كثيرة npm install -g expo-cli. مشاريع Expo الحديثة تستخدم حزمة expo المحلية عبر npx expo. تثبيت CLI عالمي قديم قد يسبب تعارضات إصدارات مربكة.`,
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Kitchen, pantry and recipe card", "المطبخ والمخزن وبطاقة الوصفة"),
      body: bi(
        `Node.js is the kitchen that can execute recipes. npm is the pantry service that downloads ingredients into your project. npx is the instruction “use the tool stored in this project's pantry”. Expo is the recipe card that tells the kitchen how to assemble a React Native app.`,
        `Node.js هو المطبخ الذي ينفّذ الوصفات. وnpm خدمة المخزن التي تنزّل المكوّنات إلى مشروعك. وnpx تعني «استخدم الأداة الموجودة في مخزن هذا المشروع». وExpo بطاقة الوصفة التي تخبر المطبخ كيف يجمّع تطبيق React Native.`,
      ),
    },
    check: {
      prompt: bi(
        "You are in your home folder and run npx expo --version. What is the most likely problem?",
        "أنت في مجلد المنزل وتشغّل npx expo --version. ما المشكلة الأرجح؟",
      ),
      options: [
        {
          text: bi(
            "Nothing is wrong; Expo always works from any folder.",
            "لا مشكلة؛ Expo يعمل دائماً من أي مجلد.",
          ),
          feedback: bi(
            "Incorrect. The expo package belongs to a project. Outside a project npx may download a temporary copy or fail, so the result does not reflect your app's toolchain.",
            "غير صحيح. حزمة expo تخص المشروع. خارج المشروع قد ينزّل npx نسخة مؤقتة أو يفشل، لذا لا تعكس النتيجة أدوات تطبيقك.",
          ),
        },
        {
          text: bi(
            "You are outside an Expo project, so there may be no local expo package and npx may download a temporary copy or fail.",
            "أنت خارج مشروع Expo، لذا قد لا توجد حزمة expo محلية وينزّل npx نسخة مؤقتة أو يفشل.",
          ),
          correct: true,
          feedback: bi(
            "Correct. Run Expo commands from inside the project folder after dependencies are installed.",
            "صحيح. شغّل أوامر Expo من داخل مجلد المشروع بعد تثبيت التبعيات.",
          ),
        },
        {
          text: bi(
            "Node.js is not installed, so no npx command can exist.",
            "Node.js غير مثبت، لذا لا يمكن أن يوجد أمر npx.",
          ),
          feedback: bi(
            "Incorrect. If Node is installed, npx exists globally; the question is which expo package it finds.",
            "غير صحيح. إذا كان Node مثبتاً فـ npx متوفر عالمياً؛ السؤال هو أي حزمة expo يجدها.",
          ),
        },
        {
          text: bi(
            "You must run npm install -g expo-cli first.",
            "يجب تشغيل npm install -g expo-cli أولاً.",
          ),
          feedback: bi(
            "Incorrect. Modern Expo CLI is project-local through npx expo; a global legacy CLI is not required and can conflict.",
            "غير صحيح. Expo CLI الحديثة محلية للمشروع عبر npx expo؛ ولا حاجة إلى CLI عالمي قديم قد يتعارض.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      `You will check the tools already on your computer, install a current LTS Node.js if needed, create one Expo project and read a health report. The simulator on the right lets you test the same diagnostic sequence safely.`,
      `ستفحص الأدوات الموجودة على حاسوبك، وتثبّت Node.js LTS حالياً عند الحاجة، وتنشئ مشروع Expo واحداً، وتقرأ تقرير سلامة. يتيح لك المحاكي على اليمين اختبار تسلسل التشخيص نفسه بأمان.`,
    ),
    steps: [
      {
        id: "step-check",
        title: bi("Check what is installed", "افحص ما هو مثبت"),
        goal: bi(
          "Find out whether Node and npm already exist and which versions they are.",
          "اعرف إن كان Node وnpm موجودين وما إصدار كل منهما.",
        ),
        explanation: [
          bi(
            "Open a fresh terminal and run node -v, npm -v and npx -v. If all three print version numbers, Node and npm are on PATH. If you see “command not found”, Node is missing or PATH is not configured.",
            "افتح طرفية جديدة وشغّل node -v وnpm -v وnpx -v. إذا طبعت الأوامر الثلاثة أرقام إصدارات فـ Node وnpm موجودان في PATH. وإذا ظهر «command not found» فـ Node مفقود أو PATH غير مهيأ.",
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `node -v
npm -v
npx -v`,
            output: `v24.11.0
11.6.0
11.6.0`,
          },
        ],
        expected: bi(
          "Three version numbers, with Node on an even-numbered LTS major version.",
          "ثلاثة أرقام إصدارات، مع Node على رقم رئيسي زوجي من LTS.",
        ),
        verify: bi(
          "Compare node -v with the Node.js releases page: the major version should be marked Active LTS or Maintenance LTS.",
          "قارن node -v بصفحة إصدارات Node.js: يجب أن يحمل الإصدار الرئيسي علامة Active LTS أو Maintenance LTS.",
        ),
      },
      {
        id: "step-install-node",
        title: bi("Install Node.js LTS the clean way", "ثبّت Node.js LTS بطريقة نظيفة"),
        goal: bi(
          "Get one supported Node.js release on PATH and be able to switch versions later.",
          "احصل على إصدار Node.js مدعوم واحد في PATH وتمكّن من تبديل الإصدارات لاحقاً.",
        ),
        explanation: [
          bi(
            "On Windows, install the LTS Windows installer from nodejs.org, or use a version manager such as fnm or nvm-windows when you need several Node versions. If you use fnm, run fnm install --lts and fnm use --lts (or the equivalent nvm-windows commands). Do not mix a system installer and a version manager for the same shell without knowing which one wins on PATH.",
            "على Windows ثبّت مثبّت LTS من nodejs.org، أو استخدم مدير إصدارات مثل fnm أو nvm-windows عندما تحتاج عدة إصدارات من Node. وإذا استخدمت fnm فشغّل fnm install --lts وfnm use --lts (أو أوامر nvm-windows المكافئة). ولا تخلط مثبّت النظام مع مدير إصدارات في الصدفة نفسها دون أن تعرف أيهما يتقدّم في PATH.",
          ),
          bi(
            "Close and reopen the terminal after installation. The new PATH is read when a terminal starts, so an old window may keep reporting the previous version.",
            "أغلق الطرفية وأعد فتحها بعد التثبيت. يُقرأ PATH الجديد عند بدء الطرفية، لذا قد تستمر النافذة القديمة في إظهار الإصدار السابق.",
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `node -v
npm -v
where node`,
            output:
              "v24.11.0\n11.6.0\nC:\\Program Files\\nodejs\\node.exe",
          },
        ],
        expected: bi(
          "A current LTS Node is active and where node points inside the official Node.js install folder (or your version manager) rather than an unrelated old copy.",
          "يصبح Node LTS حالي نشطاً ويشير where node إلى داخل مجلد تثبيت Node.js الرسمي (أو مدير الإصدارات) وليس إلى نسخة قديمة غير ذات صلة.",
        ),
        verify: bi(
          "Open a brand-new terminal and run node -v again. The version is unchanged and still a supported LTS line.",
          "افتح طرفية جديدة تماماً وشغّل node -v مجدداً. الإصدار نفسه ولم يتغير وما زال خط LTS مدعوماً.",
        ),
      },
      {
        id: "step-create-project",
        title: bi("Create a project and inspect Expo CLI", "أنشئ مشروعاً وافحص Expo CLI"),
        goal: bi(
          "Create an Expo project in your workspace and run the local expo command.",
          "أنشئ مشروع Expo في مساحة عملك وشغّل أمر expo المحلي.",
        ),
        explanation: [
          bi(
            "From your projects folder, run npx create-expo-app@latest mobile-lab. The generator downloads the current default template and installs dependencies. The @latest tag is intentional: you want the latest generator, not a cached old one.",
            "من مجلد مشاريعك شغّل npx create-expo-app@latest mobile-lab. ينزّل المولّد القالب الافتراضي الحالي ويثبّت التبعيات. علامة @latest مقصودة: تريد أحدث مولّد لا نسخة قديمة مخزنة.",
          ),
          bi(
            "Enter the new folder and run npx expo --version and npx expo --help. These confirm that the local expo package exists and show the available commands before you rely on them.",
            "ادخل المجلد الجديد وشغّل npx expo --version وnpx expo --help. يؤكد ذلك وجود حزمة expo المحلية ويعرض الأوامر المتاحة قبل الاعتماد عليها.",
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `cd "%USERPROFILE%\\native-lab-projects"
npx create-expo-app@latest mobile-lab
cd mobile-lab
npx expo --version
npx expo --help`,
            output: "The generator prints progress, then the CLI prints its version and command list.",
          },
        ],
        expected: bi(
          "A mobile-lab folder with package.json, app/ and node_modules exists, and expo --version/--help answer from inside it.",
          "يوجد مجلد mobile-lab يحتوي package.json وapp/ وnode_modules، ويجيب expo --version/--help من داخله.",
        ),
        verify: bi(
          "Run cd; it must end in mobile-lab. Then run npx expo --version again in the same folder.",
          "شغّل cd؛ يجب أن ينتهي بـ mobile-lab. ثم شغّل npx expo --version مجدداً في المجلد نفسه.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "npm error EACCES or permission errors while creating the project",
              "خطأ npm error EACCES أو أخطاء صلاحيات أثناء إنشاء المشروع",
            ),
            fix: bi(
              "You are probably inside a protected folder or using an administrator-owned global install. Create projects under your home folder and avoid running npm install -g from an elevated Command Prompt window.",
              "الأرجح أنك داخل مجلد محمي أو تستخدم تثبيتاً عالمياً مملوكاً للمسؤول. أنشئ المشاريع تحت مجلد المنزل وتجنّب تشغيل npm install -g من نافذة Command Prompt مرفوعة الصلاحيات.",
            ),
          },
          {
            problem: bi(
              "npx expo --version offers to install expo",
              "يعرض npx expo --version تثبيت expo",
            ),
            fix: bi(
              "You are not inside the project or npm install did not finish. Run cd mobile-lab and npm install, then retry.",
              "أنت لست داخل المشروع أو لم يكتمل npm install. شغّل cd mobile-lab ثم npm install وأعد المحاولة.",
            ),
          },
        ],
      },
      {
        id: "step-doctor",
        title: bi("Run expo-doctor and read one failure", "شغّل expo-doctor واقرأ فشلاً واحداً"),
        goal: bi(
          "Learn to read project diagnostics and choose the Expo-aware fix.",
          "تعلّم قراءة تشخيص المشروع واختيار الحل المناسب لـ Expo.",
        ),
        explanation: [
          bi(
            "Run npx expo-doctor inside mobile-lab. It performs a series of checks and ends with a summary such as “No issues detected” or a list of failing checks. Do not panic at a long report; find the first failing check and read its suggested command.",
            "شغّل npx expo-doctor داخل mobile-lab. يجري سلسلة فحوص وينتهي بملخص مثل «No issues detected» أو قائمة فحوص فاشلة. لا تفزع من تقرير طويل؛ ابحث عن أول فحص فاشل واقرأ الأمر المقترح فيه.",
          ),
          bi(
            "If doctor reports package version mismatches, try npx expo install --check first. It checks whether dependencies match the SDK and offers to install compatible versions. Use npx expo install <package> when adding or fixing individual Expo-managed libraries.",
            "إذا أبلغ doctor عن تعارض إصدارات الحزم فجرّب npx expo install --check أولاً. يتحقق من توافق التبعيات مع SDK ويعرض تثبيت إصدارات متوافقة. واستخدم npx expo install <package> عند إضافة أو إصلاح مكتبة فردية تديرها Expo.",
          ),
        ],
        code: [
          {
            label: "Healthy project",
            language: "text",
            code: `npx expo-doctor
# ✔ Check that packages match versions required by installed Expo SDK
# ✔ Check for issues with Metro config
# ...
# All checks passed. Your project looks healthy.
# (The exact number of checks varies by SDK and project setup.)`,
          },
          {
            label: "Mismatch fix",
            language: "text",
            code: `npx expo install --check
npx expo install expo-router`,
            output: "Installs versions compatible with the project's installed Expo SDK.",
          },
        ],
        expected: bi(
          "You can name one check that passed, one check that failed (if any) and the exact command that addresses it.",
          "تستطيع تسمية فحص ناجح وآخر فاشل (إن وُجد) والأمر الدقيق الذي يعالجه.",
        ),
        verify: bi(
          "Record the Node, npm and Expo CLI versions and the final doctor summary in setup-notes.md.",
          "دوّن إصدارات Node وnpm وExpo CLI وملخص doctor النهائي في setup-notes.md.",
        ),
      },
    ],
    finalResult: bi(
      "You can verify a complete Node.js LTS toolchain, create an Expo project and read the project's health report without guessing. The simulator on the right mirrors the same checks, including a deliberately outdated Node.",
      "أصبحت تستطيع التحقق من سلسلة أدوات Node.js LTS كاملة، وإنشاء مشروع Expo، وقراءة تقرير سلامة المشروع دون تخمين. يحاكي المحاكي على اليمين الفحوص نفسها، بما فيها إصدار Node قديم متعمد.",
    ),
  },
  pitfalls: {
    intro: bi(
      "Toolchain problems usually come from mixed installations, old tutorials or mismatched package versions. These three are the most common.",
      "تنشأ مشاكل سلسلة الأدوات عادةً من تثبيتات مختلطة أو شروحات قديمة أو تعارض إصدارات الحزم. هذه الثلاثة هي الأكثر شيوعاً.",
    ),
    items: [
      {
        id: "pitfall-mixed-node",
        title: bi("Mixing a system Node with a version manager", "خلط Node النظام مع مدير إصدارات"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `node -v
# v16.20.2
node -v
# still v16.20.2
npm install -g expo-cli`,
        },
        why: bi(
          `If an older Node was installed with a system installer, it may appear earlier on PATH than the LTS you installed with nvm or fnm. Global packages then install under the wrong Node, and commands behave inconsistently between terminal windows.`,
          `إذا ثُبّت Node أقدم بمثبّت النظام فقد يظهر في PATH قبل LTS الذي ثبّته بـ nvm أو fnm. عندها تُثبَّت الحزم العالمية تحت Node الخاطئ وتتصرف الأوامر بشكل غير متسق بين نوافذ الطرفية.`,
        ),
        error: "The terminal still reports an old Node version after nvm use --lts.",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `which node
# /usr/local/bin/node  <- system copy wins
nvm use --lts
which node
# /home/you/.nvm/versions/node/v24.11.0/bin/node`,
        },
        fixExplanation: bi(
          "Check which executable actually runs, align PATH so the version manager's Node comes first, remove or ignore the old global CLI, and open a new terminal. Do not install expo-cli globally for modern Expo projects.",
          "افحص أي ملف تنفيذي يعمل فعلاً، ووحّد PATH ليتقدّم Node الخاص بمدير الإصدارات، وأزل CLI العالمي القديم أو تجاهله، وافتح طرفية جديدة. لا تثبّت expo-cli عالمياً لمشاريع Expo الحديثة.",
        ),
      },
      {
        id: "pitfall-old-cli",
        title: bi("Following an obsolete global Expo CLI tutorial", "اتباع شرح قديم لـ Expo CLI العالمية"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `npm install -g expo-cli
expo start`,
        },
        why: bi(
          `Older Expo tutorials install a global expo-cli. Modern Expo projects ship the expo package locally and are driven with npx expo. A old global CLI can print deprecation warnings, target an unsupported SDK or disagree with the project's version.`,
          `تثبّت شروحات Expo القديمة حزمة expo-cli عالمية. أما مشاريع Expo الحديثة فتحتوي حزمة expo محلياً وتُدار بـ npx expo. قد تطبع CLI العالمية القديمة تحذيرات إهمال أو تستهدف SDK غير مدعوم أو تختلف مع إصدار المشروع.`,
        ),
        error: "Deprecated global expo-cli warning or “expo: command not found” after switching Node.",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `cd mobile-lab
npx expo --version
npx expo start`,
        },
        fixExplanation: bi(
          "Run Expo from inside the project with npx expo. The project's package.json decides which Expo version is used, so every teammate and CI run gets the same tooling.",
          "شغّل Expo من داخل المشروع عبر npx expo. يحدد package.json الخاص بالمشروع إصدار Expo المستخدم، فيحصل كل زميل وخط CI على الأدوات نفسها.",
        ),
      },
      {
        id: "pitfall-doctor-ignore",
        title: bi("Ignoring expo-doctor version warnings", "تجاهل تحذيرات إصدارات expo-doctor"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `npm install react-native-gesture-handler
# later...
npx expo-doctor
# ✖ Check that packages match versions required by installed Expo SDK
# Advice: Use npx expo install --check to fix.`,
        },
        why: bi(
          `Plain npm install picks the latest package version, which may target a newer React Native or Expo SDK than the one in your project. The app may bundle until a gesture or native call fails at runtime on Android.`,
          `يختار npm install العادي أحدث إصدار للحزمة، وقد يستهدف React Native أو Expo SDK أحدث من الموجود في مشروعك. قد يُحزَّم التطبيق حتى يفشل إيماء أو استدعاء أصلي عند التشغيل على Android.`,
        ),
        error: "✖ Check that packages match versions required by installed Expo SDK",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `npx expo install react-native-gesture-handler
npx expo-doctor`,
        },
        fixExplanation: bi(
          "Use npx expo install for Expo-managed packages so the CLI selects the version tested with your SDK. Re-run doctor after every dependency change.",
          "استخدم npx expo install لحزم Expo المُدارة ليختار CLI الإصدار المجرَّب مع SDK لديك. أعد تشغيل doctor بعد كل تغيير في التبعيات.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Do these on your own computer and record the evidence in setup-notes.md. The simulator is for practice only; real versions and doctor output come from your machine.",
      "أنجز هذه المهام على حاسوبك وسجّل الأدلة في setup-notes.md. المحاكي للتدريب فقط؛ الإصدارات الحقيقية ومخرجات doctor تأتي من جهازك.",
    ),
    tasks: [
      {
        id: "practice-toolchain",
        kind: "command",
        title: bi("Verify and record your toolchain", "تحقق من سلسلة أدواتك وسجّلها"),
        instructions: [
          bi(
            "Run node -v, npm -v, npx -v and where node in Command Prompt.",
            "شغّل node -v وnpm -v وnpx -v وwhere node في Command Prompt.",
          ),
          bi(
            "Record the output in setup-notes.md and state whether the Node major version is Active LTS or Maintenance LTS.",
            "سجّل المخرجات في setup-notes.md وبيّن هل إصدار Node الرئيسي Active LTS أم Maintenance LTS.",
          ),
        ],
        hints: [
          bi(
            "Open a brand-new terminal before trusting the versions.",
            "افتح طرفية جديدة تماماً قبل الوثوق بالإصدارات.",
          ),
          bi(
            "If which/where prints more than one path, PATH order decides which Node runs first.",
            "إذا طبع which/where أكثر من مسار فترتيب PATH يحدد أي Node يعمل أولاً.",
          ),
        ],
        solution: {
          label: "Recorded evidence (example)",
          language: "text",
          code: `node -v     # v24.11.0  (Active LTS line)
npm -v      # 11.6.0
npx -v      # 11.6.0
which node  # /home/you/.nvm/versions/node/v24.11.0/bin/node`,
        },
        expected: bi(
          "Four real outputs and a one-line LTS classification.",
          "أربع مخرجات حقيقية وتصنيف LTS من سطر واحد.",
        ),
        verify: bi(
          "Close the terminal, open it again and check that the same Node path is returned.",
          "أغلق الطرفية وافتحها مجدداً وتحقق من ظهور مسار Node نفسه.",
        ),
      },
      {
        id: "practice-doctor",
        kind: "simulator",
        title: bi("Create a project, inspect the CLI and run doctor", "أنشئ مشروعاً وافحص CLI وشغّل doctor"),
        instructions: [
          bi(
            "Create mobile-lab with npx create-expo-app@latest mobile-lab, enter it and run npx expo --version, npx expo --help and npx expo-doctor.",
            "أنشئ mobile-lab عبر npx create-expo-app@latest mobile-lab، وادخله، وشغّل npx expo --version وnpx expo --help وnpx expo-doctor.",
          ),
          bi(
            "Save the doctor summary and one failing check (or “No issues detected”) in your notes. If something fails, run the suggested expo install command and re-run doctor.",
            "احفظ ملخص doctor وفقهاً فاشلاً واحداً (أو «No issues detected») في ملاحظاتك. إذا فشل شيء فشغّل أمر expo install المقترح ثم أعد تشغيل doctor.",
          ),
        ],
        hints: [
          bi(
            "Run doctor only after cd mobile-lab and after dependencies are installed.",
            "شغّل doctor فقط بعد cd mobile-lab وبعد تثبيت التبعيات.",
          ),
          bi(
            "Read the check name first, then the Advice line underneath it.",
            "اقرأ اسم الفحص أولاً ثم سطر النصيحة أسفله.",
          ),
        ],
        solution: {
          label: "Expo project checks",
          language: "text",
          code: `npx create-expo-app@latest mobile-lab
cd mobile-lab
npx expo --version
npx expo --help
npx expo-doctor`,
        },
        expected: bi(
          "A created project and a recorded CLI version plus doctor summary.",
          "مشروع منشأ وإصدار CLI وملخص doctor مسجّلان.",
        ),
        verify: bi(
          "In the simulator, run all four commands for both the Healthy setup and the Outdated Node scenario. In real life, your doctor output is the evidence.",
          "في المحاكي شغّل الأوامر الأربعة في وضعي الإعداد السليم وNode القديم. وفي الحياة الواقعية تكون مخرجات doctor لديك هي الدليل.",
        ),
      },
    ],
    rubricIntro: bi(
      "The rubric below records your toolchain evidence. Complete it only after running the commands on your real machine.",
      "تسجّل معايير أدناه أدلة سلسلة أدواتك. أكملها فقط بعد تشغيل الأوامر على جهازك الحقيقي.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-roles",
        kind: "mcq",
        prompt: bi(
          "Which option correctly matches each tool with its job?",
          "أي خيار يطابق كل أداة بوظيفتها بشكل صحيح؟",
        ),
        options: [
          {
            text: bi(
              "Node.js runs JavaScript outside the browser; npm installs packages; npx runs a package binary such as expo.",
              "Node.js تشغّل JavaScript خارج المتصفح؛ وnpm يثبّت الحزم؛ وnpx يشغّل برنامج حزمة مثل expo.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Those are the three distinct roles you will use every day.",
              "صحيح. هذه هي الأدوار الثلاثة المختلفة التي ستستخدمها يومياً.",
            ),
          },
          {
            text: bi(
              "Node.js installs packages; npm runs JavaScript; npx edits package.json.",
              "Node.js تثبّت الحزم؛ وnpm تشغّل JavaScript؛ وnpx يعدّل package.json.",
            ),
            feedback: bi(
              "Incorrect. npm is the package manager, Node.js is the runtime, and package.json is edited by you or by npm commands.",
              "غير صحيح. npm هو مدير الحزم وNode.js بيئة التشغيل، وpackage.json تعدّله أنت أو أوامر npm.",
            ),
          },
          {
            text: bi(
              "npx is the runtime; Node.js is the package registry; npm is the Expo CLI.",
              "npx هي بيئة التشغيل؛ وNode.js سجل الحزم؛ وnpm هي Expo CLI.",
            ),
            feedback: bi(
              "Incorrect. The npm registry is a website/service, npx is a runner, and Expo CLI is the expo package.",
              "غير صحيح. سجل npm موقع/خدمة، وnpx مشغّل، وExpo CLI هي حزمة expo.",
            ),
          },
          {
            text: bi(
              "All three are names for the same bundled command.",
              "الثلاثة أسماء للأمر المرفق نفسه.",
            ),
            feedback: bi(
              "Incorrect. They ship together but do different jobs and upgrade on different schedules.",
              "غير صحيح. تأتي معاً لكنها تؤدي مهاماً مختلفة وتُحدَّث وفق جداول مختلفة.",
            ),
          },
        ],
      },
      {
        id: "quiz-doctor",
        kind: "mcq",
        prompt: bi(
          "expo-doctor reports that installed packages do not match the Expo SDK. What is the best first action?",
          "يبلّغ expo-doctor أن الحزم المثبتة لا تطابق Expo SDK. ما أفضل إجراء أول؟",
        ),
        options: [
          {
            text: bi(
              "Run npx expo install --check and apply the compatible versions it offers.",
              "شغّل npx expo install --check وطبّق الإصدارات المتوافقة التي يعرضها.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The Expo CLI knows which package versions match your installed SDK.",
              "صحيح. تعرف Expo CLI أي إصدارات حزم تتوافق مع SDK المثبت لديك.",
            ),
          },
          {
            text: bi(
              "Delete package-lock.json and node_modules, then run npm install with no flags.",
              "احذف package-lock.json وnode_modules ثم شغّل npm install دون خيارات.",
            ),
            feedback: bi(
              "Incorrect. That discards pinned versions and still lets npm pick latest packages that may be incompatible.",
              "غير صحيح. هذا يتجاهل الإصدارات المثبّتة ويترك npm يختار أحدث الحزم التي قد تكون غير متوافقة.",
            ),
          },
          {
            text: bi(
              "Upgrade every dependency to @latest manually.",
              "رقِّ كل التبعيات يدوياً إلى @latest.",
            ),
            feedback: bi(
              "Incorrect. Blind upgrades can break native code and move packages beyond the SDK's tested range.",
              "غير صحيح. الترقيات العشوائية قد تكسر الكود الأصلي وتنقل الحزم خارج النطاق المجرَّب لـ SDK.",
            ),
          },
          {
            text: bi(
              "Ignore it because doctor warnings never affect Android builds.",
              "تجاهله لأن تحذيرات doctor لا تؤثر أبداً في بناء Android.",
            ),
            feedback: bi(
              "Incorrect. Version mismatches frequently surface as runtime crashes or native build failures.",
              "غير صحيح. غالباً ما تظهر تعارضات الإصدارات كأعطال وقت التشغيل أو فشل في البناء الأصلي.",
            ),
          },
        ],
      },
      {
        id: "quiz-lts",
        kind: "mcq",
        prompt: bi(
          "Why does the course ask for Node.js LTS instead of the newest Current release?",
          "لماذا تطلب الدورة Node.js LTS بدلاً من أحدث إصدار Current؟",
        ),
        options: [
          {
            text: bi(
              "LTS releases stay on an even-numbered major line and receive long-term fixes, so tools and native builds are tested against them.",
              "تبقى إصدارات LTS على خط رئيسي زوجي وتتلقى إصلاحات طويلة المدى، لذا تُختبر الأدوات والبناءات الأصلية عليها.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Stability and ecosystem support are why Expo and React Native recommend LTS lines.",
              "صحيح. الاستقرار ودعم النظام البيئي هما سبب توصية Expo وReact Native بخطوط LTS.",
            ),
          },
          {
            text: bi(
              "Current releases cannot run npm.",
              "إصدارات Current لا تستطيع تشغيل npm.",
            ),
            feedback: bi(
              "Incorrect. Current releases run npm fine; the issue is short support life and less ecosystem testing.",
              "غير صحيح. إصدارات Current تشغّل npm جيداً؛ المشكلة قصر مدة الدعم واختبار أقل من النظام البيئي.",
            ),
          },
          {
            text: bi(
              "LTS is the only version that includes npx.",
              "LTS هي النسخة الوحيدة التي تتضمن npx.",
            ),
            feedback: bi(
              "Incorrect. npx ships with npm in all supported Node releases.",
              "غير صحيح. يأتي npx مع npm في جميع إصدارات Node المدعومة.",
            ),
          },
          {
            text: bi(
              "LTS versions are older than every Current version and therefore contain no bugs.",
              "إصدارات LTS أقدم من كل إصدارات Current ولذلك لا تحتوي على أخطاء.",
            ),
            feedback: bi(
              "Incorrect. LTS versions still have bugs, but they are stabilized and patched for longer; they are not bug-free.",
              "غير صحيح. إصدارات LTS ما زالت تحتوي أخطاءً، لكنها أكثر استقراراً وتُصلَح لفترة أطول؛ وليست خالية من الأخطاء.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is the difference between npm install and npx?",
          "ما الفرق بين npm install وnpx؟",
        ),
        answer: bi(
          `npm install downloads packages into node_modules and updates package.json / package-lock.json. npx runs a command exposed by a package. Inside a project, npx prefers the locally installed binary, which is why npx expo uses the exact Expo version recorded in the project instead of a random global copy.`,
          `يقوم npm install بتنزيل الحزم إلى node_modules وتحديث package.json / package-lock.json. أما npx فيشغّل أمراً توفره حزمة. داخل المشروع يفضّل npx الملف التنفيذي المحلي، ولهذا يستخدم npx expo إصدار Expo المسجّل في المشروع بدقة بدلاً من نسخة عالمية عشوائية.`,
        ),
      },
      {
        question: bi(
          "A teammate cloned your Expo project and sees npx expo --version offer to install expo. How do you debug it?",
          "استنسخ زميل مشروع Expo الخاص بك ورأى أن npx expo --version يعرض تثبيت expo. كيف تشخّصها؟",
        ),
        answer: bi(
          `First check that they are inside the project folder: cd should end in the project name and package.json should contain the expo dependency. Then confirm dependencies were installed with npm install or npm ci so node_modules exists. Finally check that the lockfile was committed and their Node version is a supported LTS.`,
          `تحقق أولاً من وجوده داخل مجلد المشروع: يجب أن تنتهي cd باسم المشروع وأن يحتوي package.json على تبعية expo. ثم تأكد من تثبيت التبعيات عبر npm install أو npm ci لوجود node_modules. وأخيراً تحقق من أن ملف القفل كان مُلتزماً وأن إصدار Node لديه LTS مدعوم.`,
        ),
      },
    ],
    summary: [
      bi(
        "Node.js executes JavaScript outside a browser; use a current Active or Maintenance LTS release.",
        "تشغّل Node.js كود JavaScript خارج المتصفح؛ استخدم إصدار LTS نشطاً أو تحت الصيانة.",
      ),
      bi(
        "npm manages packages and lockfiles; npx runs package binaries such as expo from inside the project.",
        "يدير npm الحزم وملفات القفل؛ ويشغّل npx برامج الحزم مثل expo من داخل المشروع.",
      ),
      bi(
        "Check versions with node -v, npm -v and npx expo --version; create projects with npx create-expo-app@latest.",
        "افحص الإصدارات بـ node -v وnpm -v وnpx expo --version؛ وأنشئ المشاريع بـ npx create-expo-app@latest.",
      ),
      bi(
        "Run npx expo-doctor after dependency changes and fix mismatches with npx expo install rather than global legacy CLIs.",
        "شغّل npx expo-doctor بعد تغيير التبعيات وأصلح التعارضات بـ npx expo install بدلاً من واجهات CLI العالمية القديمة.",
      ),
    ],
    mastery: [
      bi(
        "I can explain the roles of Node.js, npm, npx and Expo CLI in one sentence each.",
        "أستطيع شرح دور Node.js وnpm وnpx وExpo CLI في جملة لكل منها.",
      ),
      bi(
        "I verified and recorded my Node LTS, npm and npx versions.",
        "تحققت من إصدارات Node LTS وnpm وnpx وسجّلتها.",
      ),
      bi(
        "I created an Expo project and ran expo --version, expo --help and expo-doctor inside it.",
        "أنشأت مشروع Expo وشغّلت expo --version وexpo --help وexpo-doctor داخله.",
      ),
      bi(
        "I can explain what a version mismatch means and use expo install to fix it.",
        "أستطيع شرح معنى تعارض الإصدارات واستخدام expo install لإصلاحه.",
      ),
    ],
  },
};
