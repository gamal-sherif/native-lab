import { bi, type AuthoredLesson } from "../types";

export const terminalWorkflow: AuthoredLesson = {
  id: "m01-v3-01",
  moduleId: "m01",
  demo: "terminal",
  cover: "terminal",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Every React Native project starts in the same place: a terminal window. On Windows that terminal runs Command Prompt, and four commands — cd, dir, type and mkdir — give you control over where you are and what you create before you install a single package.`,
      `يبدأ كل مشروع React Native من نافذة الطرفية (Terminal). على Windows تستخدم Command Prompt، وأربعة أوامر هي cd وdir وmkdir وtype تتيح لك معرفة موقعك وإنشاء المجلدات وقراءة الملفات قبل تثبيت أي حزمة.`,
    ),
    why: bi(
      `Buttons in a graphical app hide the real work. Commands are reproducible: you can paste them into notes, run them again on another Windows machine, and hand them to a teammate. When a build fails, the error message appears here first, so reading Command Prompt output and its success signals is a core developer skill rather than an optional extra.`,
      `الأزرار في التطبيقات الرسومية تخفي العمل الحقيقي. الأوامر قابلة للتكرار: يمكنك حفظها في ملاحظاتك، وتشغيلها مجدداً على جهاز Windows آخر، ومشاركتها مع زميل. وعندما يفشل البناء تظهر رسالة الخطأ هنا أولاً، لذا فإن قراءة مخرجات Command Prompt وإشارات نجاحه مهارة أساسية للمطور وليست إضافة اختيارية.`,
    ),
    useCases: [
      {
        title: bi("Running your app", "تشغيل تطبيقك"),
        detail: bi(
          `Commands such as npx expo start launch the development server that sends your JavaScript to an Android device or emulator.`,
          `أوامر مثل npx expo start تشغّل خادم التطوير الذي يرسل كود JavaScript إلى جهاز Android أو المحاكي.`,
        ),
      },
      {
        title: bi("Installing tools and packages", "تثبيت الأدوات والحزم"),
        detail: bi(
          `Node.js, npm, Git and Expo are all driven from Command Prompt. Later you will run npm install and npx expo install to add libraries.`,
          `تُدار Node.js وnpm وGit وExpo كلها من Command Prompt. لاحقاً ستشغّل npm install وnpx expo install لإضافة المكتبات.`,
        ),
      },
      {
        title: bi("Diagnosing failures", "تشخيص الأعطال"),
        detail: bi(
          `A red error in your app, a missing SDK or an Android device that is not detected all produce text output that tells you where to look next.`,
          `الخطأ الأحمر في تطبيقك، أو حزمة SDK المفقودة، أو جهاز Android غير المكتشف، كلها تنتج مخرجات نصية تخبرك أين تبحث بعد ذلك.`,
        ),
      },
    ],
    prerequisites: [
      bi(
        "No programming experience is needed. You only need to recognize files and folders.",
        "لا تحتاج إلى خبرة برمجية. يكفي أن تتعرف على الملفات والمجلدات.",
      ),
      bi(
        "Know how to open an application and use a keyboard.",
        "اعرف كيفية فتح تطبيق واستخدام لوحة المفاتيح.",
      ),
      bi(
        "Have administrator access to your own Windows computer so you can install tools later.",
        "امتلك صلاحية المسؤول على جهاز Windows الخاص بك لتتمكن من تثبيت الأدوات لاحقاً.",
      ),
    ],
    objectives: [
      bi(
        "Explain what a terminal, Command Prompt, a command and a prompt are.",
        "اشرح ما هي الطرفية وCommand Prompt والأمر والمحث (Prompt).",
      ),
      bi(
        "Read Windows absolute and relative paths and move around folders confidently with cd.",
        "اقرأ مسارات Windows المطلقة والنسبية وتنقّل بين المجلدات بثقة باستخدام cd.",
      ),
      bi(
        "Create a project folder, inspect results and diagnose failed commands using echo %ERRORLEVEL%.",
        "أنشئ مجلد مشروع وافحص النتائج وشخّص الأوامر الفاشلة باستخدام echo %ERRORLEVEL%.",
      ),
    ],
    outcomes: [
      bi(
        "You can create and navigate a Native Lab workspace from Command Prompt.",
        "تستطيع إنشاء مساحة عمل Native Lab والتنقل فيها من Command Prompt.",
      ),
      bi(
        "You can tell the difference between a successful command and a failed one using echo %ERRORLEVEL%.",
        "تستطيع التمييز بين أمر ناجح وآخر فاشل باستخدام echo %ERRORLEVEL%.",
      ),
      bi(
        "You can record the exact Command Prompt commands you used as reproducible evidence.",
        "تستطيع تدوين أوامر Command Prompt التي استخدمتها بدقة كدليل قابل للتكرار.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `A terminal is a text interface for your computer. You type a command, the shell interprets it, and the result is printed back to you. On Windows the standard shell is Command Prompt, whose commands are called commands and follow a naming style such as cd or mkdir.`,
      `الطرفية (Terminal) واجهة نصية لجهازك. تكتب أمراً فيفسّره برنامج الصدفة (Shell) ثم تظهر النتيجة أمامك. على Windows نستخدم Command Prompt، وأوامره كلمات قصيرة مثل cd وdir وmkdir.`,
    ),
    sections: [
      {
        id: "terminal-shell-command",
        heading: bi(
          "Terminal, Command Prompt, prompt and command",
          "الطرفية وCommand Prompt والمحث والأمر",
        ),
        body: [
          bi(
            `The terminal is only the window that displays text and accepts typing. The shell is the program inside it: on Windows that is Command Prompt , available in Windows Terminal and the integrated terminal in Visual Studio Code. The shell reads your line, runs the command or program, and prints its output.`,
            `الطرفية مجرد نافذة تعرض النص وتستقبل الكتابة، أما الصدفة فهي البرنامج الذي يعمل داخلها. على Windows نستخدم Command Prompt، وهو متاح في Windows Terminal وفي الطرفية المدمجة في Visual Studio Code.`,
          ),
          bi(
            `A command is a name followed by what it should act on, separated by spaces. In mkdir mobile-lab, mkdir is the command and mobile-lab is the folder to create. Switches such as /a change how a command behaves, as in dir /a.`,
            `يتكون الأمر من اسم يليه ما يعمل عليه، وتفصل بينهما مسافات. في mkdir mobile-lab يكون mkdir هو الأمر وmobile-lab هو المجلد المطلوب إنشاؤه. والمفاتيح مثل /a تغيّر سلوك الأمر كما في dir /a.`,
          ),
        ],
        terms: [
          {
            term: "Terminal",
            definition: bi(
              "The window that displays text and sends what you type to the shell.",
              "النافذة التي تعرض النص وترسل ما تكتبه إلى الصدفة.",
            ),
          },
          {
            term: "Command Prompt",
            definition: bi(
              "The default Windows shell whose commands are built-in commands such as cd and dir.",
              "برنامج الصدفة على Windows الذي تكتب فيه أوامر مثل cd وdir.",
            ),
          },
          {
            term: "Cmdlet",
            definition: bi(
              "A built-in Command Prompt command such as mkdir or dir.",
              "أمر مدمج في Command Prompt مثل mkdir أو dir.",
            ),
          },
          {
            term: "Prompt",
            definition: bi(
              "The text before your cursor showing Command Prompt is ready and which folder is current, such as C:\\Users\\you\\projects>.",
              "النص قبل المؤشر الذي يوضح أن Command Prompt مستعد والمجلد الحالي مثل C:\\Users\\you\\projects>.",
            ),
          },
        ],
        code: [
          {
            label: "Command Prompt prompt (illustrative)",
            language: "text",
            code: `C:\\Users\\you\\projects> mkdir mobile-lab
C:\\Users\\you\\projects> cd mobile-lab
C:\\Users\\you\\projects\\mobile-lab> cd

C:\\Users\\you\\projects\\mobile-lab`,
            explanation: bi(
              "The prompt shows the current folder. You do not type the prompt or the > sign; they mark where your command begins. mkdir prints nothing when it succeeds.",
              "يعرض المحث المجلد الحالي وينتهي بالعلامة >. لا تكتب المحث ولا العلامة، فهما يحددان بداية أمرك. ولا يطبع mkdir شيئاً عند نجاحه.",
            ),
          },
        ],
      },
      {
        id: "paths",
        heading: bi("Windows paths: absolute, relative and home", "مسارات Windows: المطلق والنسبي والمنزل"),
        body: [
          bi(
            `A path is the address of a file or folder. A Windows absolute path starts with a drive letter and backslash, such as C:\\Users\\you\\projects. A relative path starts from your current folder, such as notes.txt or ..\\recipes. Since Command Prompt commands can change drives, always check which drive letter cd prints.`,
            `المسار هو عنوان الملف أو المجلد. يبدأ مسار Windows المطلق بحرف محرك أقراص وشرطة مائلة عكسية مثل C:\\Users\\you\\projects. أما المسار النسبي فيبدأ من مجلدك الحالي مثل notes.txt أو ..\\recipes. ولأن أوامر Command Prompt قد تغيّر محرك الأقراص فتحقق دائماً من حرف المحرك الذي يطبعه cd.`,
          ),
          bi(
            `Two symbols appear constantly: . means this folder and .. means the parent folder. %USERPROFILE% holds the path of your home folder, usually C:\\Users\\your-name. The backslash \\ separates folders on Windows. To move to another drive, use cd /d.`,
            `يتكرر رمزان دائماً: النقطة . تعني هذا المجلد، والنقطتان .. تعنيان المجلد الأب. ويحمل %USERPROFILE% مسار مجلد المستخدم، وعادةً C:\\Users\\اسمك. وتفصل الشرطة المائلة العكسية \\ بين المجلدات. وللانتقال إلى محرك أقراص آخر استخدم cd /d.`,
          ),
        ],
        code: [
          {
            label: "Path examples",
            language: "text",
            code: `# Starting folder: C:\\Users\\you\\projects\\mobile-lab
.                 -> C:\\Users\\you\\projects\\mobile-lab
..                -> C:\\Users\\you\\projects
..\\recipes       -> C:\\Users\\you\\projects\\recipes
%USERPROFILE%\\notes.txt      -> C:\\Users\\you\\notes.txt
C:\\               -> drive root (absolute)`,
            output:
              "cd .. moves up one level; cd ..\\recipes moves up one level and then into recipes.",
            outputLabel: "Mental check",
          },
        ],
        callout: {
          tone: "tip",
          title: bi("Run cd before you guess", "شغّل cd قبل أن تخمّن"),
          body: bi(
            `If a command says a file is missing, print your current folder first. Most “missing file” errors are really “wrong folder” errors.`,
            `إذا قال أمر إن الملف مفقود فاطبع مجلدك الحالي أولاً. معظم أخطاء «الملف مفقود» هي في الحقيقة أخطاء «مجلد خاطئ».`,
          ),
        },
      },
      {
        id: "output-exit-codes",
        heading: bi(
          "Standard output, errors, echo %ERRORLEVEL%",
          "المخرجات والأخطاء وecho %ERRORLEVEL%",
        ),
        body: [
          bi(
            `Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.`,
            `اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.`,
          ),
          bi(
            `Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.`,
            `اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.`,
          ),
        ],
        table: {
          caption: bi(
            "What a failed command usually tells you in Command Prompt",
            "ما يخبرك به الأمر الفاشل عادة في Command Prompt",
          ),
          headers: [bi("Output", "المخرجات"), bi("Meaning", "المعنى")],
          rows: [
            [
              bi(
                "'...' is not recognized as an internal or external command",
                "'...' is not recognized as an internal or external command",
              ),
              bi(
                "Command Prompt cannot find that command or program on PATH. The tool is not installed or PATH is not configured.",
                "لا يجد Command Prompt تلك الأداة أو البرنامج في PATH. الأداة غير مثبتة أو أن PATH غير مهيأ.",
              ),
            ],
            [
              bi(
                "Cannot find path '...' because it does not exist.",
                "Cannot find path '...' because it does not exist.",
              ),
              bi(
                "The path is wrong for your current folder, or the file or folder was never created.",
                "المسار خاطئ بالنسبة لمجلدك الحالي أو أن الملف أو المجلد لم يُنشأ أصلاً.",
              ),
            ],
            [
              bi(
                "Access to the path '...' is denied.",
                "Access to the path '...' is denied.",
              ),
              bi(
                "Your user cannot write to that folder, or administrator permission is required.",
                "لا يستطيع مستخدمك الكتابة في ذلك المجلد أو أن صلاحية المسؤول مطلوبة.",
              ),
            ],
          ],
        },
        code: [
          {
            label: "Reading echo %ERRORLEVEL%",
            language: "text",
            code: `C:\\Users\\you\\native-lab-projects> mkdir reports
C:\\Users\\you\\native-lab-projects> echo %ERRORLEVEL%
0
C:\\Users\\you\\native-lab-projects> mkdir reports
A subdirectory or file C:\\Users\\you\\native-lab-projects\\reports already exists.
C:\\Users\\you\\native-lab-projects> echo %ERRORLEVEL%
1
C:\\Users\\you\\native-lab-projects> node missing-file.js
Error: Cannot find module 'C:\\Users\\you\\native-lab-projects\\missing-file.js'
C:\\Users\\you\\native-lab-projects> echo %ERRORLEVEL%
1`,
            explanation: bi(
              "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
              "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
            ),
          },
        ],
      },
      {
        id: "developer-workflow",
        heading: bi(
          "Where Command Prompt fits in a React Native workflow",
          "أين يقع Command Prompt في سير عمل React Native",
        ),
        body: [
          bi(
            `You will repeat one loop hundreds of times: start the development server with npx expo start, open the app on Android, edit a file, save it, and watch Fast Refresh update the screen. Command Prompt is where you start that server and where warnings, bundler errors and device logs appear.`,
            `ستكرر حلقة واحدة مئات المرات: شغّل خادم التطوير بـ npx expo start وافتح التطبيق على Android وعدّل ملفاً واحفظه وشاهد Fast Refresh يحدّث الشاشة. ومن Command Prompt تشغّل ذلك الخادم وفيه تظهر التحذيرات وأخطاء الحزم وسجلات الجهاز.`,
          ),
          bi(
            `Installing tools, managing dependencies, running Git and building release files also happen through Command Prompt. That is why this lesson comes before Node.js, Git and Expo: every later tool assumes you can open Windows Terminal or the VS Code integrated terminal, check where you are and read its output.`,
            `تثبيت الأدوات وإدارة الحزم وتشغيل Git وبناء ملفات الإصدار تحدث أيضاً عبر Command Prompt. لهذا يسبق هذا الدرس أدوات Node.js وGit وExpo: فكل أداة لاحقة تفترض أنك تستطيع فتح Windows Terminal أو الطرفية المدمجة في VS Code ومعرفة موقعك وقراءة مخرجاتها.`,
          ),
        ],
        bullets: [
          bi(
            "Install once: Node.js LTS, Git, and Android Studio when you need native builds.",
            "ثبّت مرة واحدة: Node.js LTS وGit وAndroid Studio عندما تحتاج إلى البناء الأصلي.",
          ),
          bi(
            "Create and enter a project folder, then run npx expo start from inside it.",
            "أنشئ مجلد المشروع وادخله ثم شغّل npx expo start من داخله.",
          ),
          bi(
            "Keep the server running, edit code in your editor and read new output after every save.",
            "أبقِ الخادم قيد التشغيل وعدّل الكود في محررك واقرأ المخرجات الجديدة بعد كل حفظ.",
          ),
          bi(
            "Use Ctrl+C to stop a running server, and read the last lines before you scroll away.",
            "استخدم Ctrl+C لإيقاف خادم قيد التشغيل واقرأ الأسطر الأخيرة قبل أن تمرر الشاشة بعيداً.",
          ),
        ],
        callout: {
          tone: "info",
          title: bi("Simulation versus your real computer", "المحاكاة مقابل جهازك الحقيقي"),
          body: bi(
            `The Command Prompt window in the right-hand panel is a safe browser simulation. It teaches the commands and feedback loop, but it does not touch your real files. Later, run the same commands in Windows Terminal and record the real output.`,
            `نافذة Command Prompt في اللوحة اليمنى محاكاة آمنة داخل المتصفح. تعلّمك الأدوات وحلقة التغذية الراجعة لكنها لا تلمس ملفاتك الحقيقية. لاحقاً شغّل الأوامر نفسها في Windows Terminal وسجّل المخرجات الفعلية.`,
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("A worker with one desk", "عامل بمكتب واحد"),
      body: bi(
        `Think of Command Prompt as a worker sitting at one desk in one folder. Every relative path you type is read from that desk, and cd is what moves the worker. cd asks where the desk is, dir looks around it, and mkdir puts something new on it.`,
        `تخيّل Command Prompt عاملاً يجلس على مكتب واحد داخل مجلد واحد. كل مسار نسبي تكتبه يُقرأ من ذلك المكتب وcd هو ما ينقل العامل. وcd يسأل أين المكتب وdir ينظر حوله وmkdir يضع شيئاً جديداً عليه.`,
      ),
    },
    check: {
      prompt: bi(
        `You are in C:\\Users\\you\\projects\\mobile-lab and run cd ..\\recipes. Where are you now?`,
        `أنت في C:\\Users\\you\\projects\\mobile-lab وتشغّل cd ..\\recipes. أين أصبحت الآن؟`,
      ),
      options: [
        {
          text: bi(
            "C:\\Users\\you\\projects\\mobile-lab\\recipes",
            "C:\\Users\\you\\projects\\mobile-lab\\recipes",
          ),
          feedback: bi(
            "That would be cd recipes. The .. segment moves you up one level first.",
            "هذا هو cd recipes. المكوّن .. ينقلك أولاً إلى مستوى أعلى.",
          ),
        },
        {
          text: bi(
            "C:\\Users\\you\\projects\\recipes",
            "C:\\Users\\you\\projects\\recipes",
          ),
          correct: true,
          feedback: bi(
            "Correct. .. moves from mobile-lab to projects, then recipes enters the sibling folder.",
            "صحيح. تنقلك .. من mobile-lab إلى projects ثم يدخل recipes المجلد الشقيق.",
          ),
        },
        {
          text: bi("C:\\Users\\you\\recipes", "C:\\Users\\you\\recipes"),
          feedback: bi(
            "That would be cd ..\\..\\recipes. Only one .. was used, so you move up one level.",
            "هذا هو cd ..\\..\\recipes. استُخدمت .. مرة واحدة فقط لذا تتحرك مستوى واحداً للأعلى.",
          ),
        },
        {
          text: bi(
            "C:\\Users\\you\\projects\\mobile-lab",
            "C:\\Users\\you\\projects\\mobile-lab",
          ),
          feedback: bi(
            "That is where you started. cd changes the working folder.",
            "هذا هو مجلد البداية. الأمر cd يغيّر مجلد العمل.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      `In this walkthrough you will create a workspace folder, inspect it, deliberately cause failures and write down reproducible Command Prompt commands. Use the simulated Command Prompt window in the right-hand panel while you read, then repeat every step in Windows Terminal or the VS Code integrated terminal.`,
      `في هذا الشرح العملي ستنشئ مجلد مساحة عمل وتفحصه وتسبّب فشلاً متعمداً وتدوّن أوامر Command Prompt قابلة للتكرار. استخدم نافذة Command Prompt المحاكاة في اللوحة اليمنى أثناء القراءة ثم أعد كل خطوة في Windows Terminal أو الطرفية المدمجة في VS Code.`,
    ),
    steps: [
      {
        id: "step-open",
        title: bi("Open Command Prompt and ask where you are", "افتح Command Prompt واسأل عن موقعك"),
        goal: bi(
          "Start from a known folder instead of guessing.",
          "ابدأ من مجلد معروف بدلاً من التخمين.",
        ),
        explanation: [
          bi(
            `Open Windows Terminal and pick the Command Prompt or Command Prompt profile, or open Terminal in VS Code with Ctrl+backtick. Run cd; it prints the current folder.`,
            `افتح Windows Terminal واختر ملف Command Prompt أو Command Prompt أو افتح الطرفية في VS Code بالاختصار Ctrl+backtick. شغّل cd ليطبع المجلد الحالي.`,
          ),
          bi(
            "The result should be your home folder, for example C:\\Users\\you. If it points somewhere else, run cd /d %USERPROFILE% to return home first.",
            "يجب أن تكون النتيجة مجلد المنزل مثلاً C:\\Users\\you. وإذا أشار إلى مكان آخر فشغّل cd /d %USERPROFILE% للعودة إلى المنزل أولاً.",
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `cd
# C:\\Users\\you`,
          },
        ],
        expected: bi(
          "The output is a path to your home folder, such as C:\\Users\\you.",
          "المخرجات مسار يؤدي إلى مجلد المنزل مثل C:\\Users\\you.",
        ),
        verify: bi(
          "Read the path aloud and confirm it starts with C:\\Users\\ followed by your Windows user name.",
          "اقرأ المسار بصوت عالٍ وتأكد من أنه يبدأ بـ C:\\Users\\ متبوعاً باسم مستخدم Windows الخاص بك.",
        ),
      },
      {
        id: "step-create",
        title: bi("Create and enter a workspace folder", "أنشئ مجلد مساحة العمل وادخله"),
        goal: bi(
          "Make an empty, predictable home for all course projects.",
          "أنشئ مكاناً فارغاً ومحدداً لكل مشاريع الدورة.",
        ),
        explanation: [
          bi(
            "Create a folder for course work in your home directory, then create and enter one project folder inside it. mkdir creates missing parent folders. If the requested folder already exists, Command Prompt reports that it exists.",
            "أنشئ مجلداً للعمل في مجلد المنزل ثم أنشئ مجلد مشروع واحداً بداخله وادخله. ينشئ mkdir المجلدات الأب المفقودة، ويعرض رسالة إذا كان المجلد المطلوب موجودًا بالفعل.",
          ),
          bi(
            "Run cd after cd until this habit feels automatic. The prompt should now start with PS and end with mobile-lab.",
            "شغّل cd بعد cd حتى تصبح هذه العادة تلقائية. يجب أن يبدأ المحث الآن بـ PS وينتهي بـ mobile-lab.",
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `mkdir "%USERPROFILE%\\native-lab-projects\\mobile-lab"
cd "%USERPROFILE%\\native-lab-projects\\mobile-lab"
cd
# C:\\Users\\you\\native-lab-projects\\mobile-lab`,
          },
        ],
        expected: bi(
          "A new mobile-lab folder exists inside native-lab-projects and is now your working folder.",
          "يوجد مجلد mobile-lab جديد داخل native-lab-projects وهو الآن مجلد عملك.",
        ),
        verify: bi(
          "Run cd. The last path segment must be mobile-lab and the folder must sit inside C:\\Users\\your-name\\native-lab-projects.",
          "شغّل cd. يجب أن يكون آخر مقطع في المسار هو mobile-lab وأن يقع المجلد داخل C:\\Users\\اسمك\\native-lab-projects.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "Access is denied.",
              "Access is denied.",
            ),
            fix: bi(
              "You are probably in a protected folder. Run cd /d %USERPROFILE% first and create the folder inside your home directory.",
              "الأرجح أنك داخل مجلد محمي. شغّل cd /d %USERPROFILE% أولاً وأنشئ المجلد داخل مجلد المنزل.",
            ),
          },
        ],
      },
      {
        id: "step-inspect",
        title: bi("Inspect the folder and create a notes file", "افحص المجلد وأنشئ ملف ملاحظات"),
        goal: bi(
          "Confirm the folder is empty, add one file and see how a file appears in the listing.",
          "تأكد أن المجلد فارغ وأضف ملفاً واحداً ولاحظ كيف يظهر في القائمة.",
        ),
        explanation: [
          bi(
            "dir lists the entries in the current folder; adding /a also shows hidden items such as .git later in the course. type nul > setup-notes.md creates an empty file, echo > writes your first line and type reads it back.",
            "يعرض dir العناصر في المجلد الحالي؛ وإضافة /a تعرض أيضاً العناصر المخفية مثل .git لاحقاً في الدورة. وينشئ type nul > setup-notes.md ملفاً فارغاً ويكتب echo > أول سطر فيه ويقرأه type مجدداً.",
          ),
          bi(
            "The .md extension means Markdown, a plain-text format you can open in any editor and commit to Git later. Listing the folder before and after creating the file shows exactly how the new entry appears.",
            "الامتداد .md يعني Markdown وهو نص عادي يمكنك فتحه في أي محرر وحفظه في Git لاحقاً. وعرض المجلد قبل إنشاء الملف وبعده يُظهر بدقة كيف يظهر المدخل الجديد.",
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `dir /a
type nul > setup-notes.md
echo # Terminal workflow notes> setup-notes.md
dir /a
# Mode   Name
# ----   ----
# -a---  setup-notes.md
type setup-notes.md
# # Terminal workflow notes`,
          },
        ],
        expected: bi(
          "setup-notes.md appears in the listing as a file, and type prints the heading # Terminal workflow notes.",
          "يظهر setup-notes.md في القائمة كملف ويطبع type العنوان # Terminal workflow notes.",
        ),
        verify: bi(
          "Run dir /a and type setup-notes.md; the file name and the heading must match exactly.",
          "شغّل dir /a وtype setup-notes.md؛ ويجب أن يطابق اسم الملف والعنوان تماماً.",
        ),
      },
      {
        id: "step-failure",
        title: bi("Cause failures on purpose and read the signals", "سبّب فشلاً متعمداً واقرأ الإشارات"),
        goal: bi(
          "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
          "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
        ),
        explanation: [
          bi(
            "Run cd missing-folder. Command Prompt prints an error because no such directory exists in the current folder. Immediately run echo %ERRORLEVEL%; it prints 1. Nothing moved; you are still in mobile-lab.",
            "شغّل cd missing-folder. يطبع Command Prompt خطأً لأنه لا يوجد مجلد بهذا الاسم في المجلد الحالي. شغّل echo %ERRORLEVEL% فوراً وستطبع 1. لم ينتقل شيء؛ ما زلت في mobile-lab.",
          ),
          bi(
            "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
            "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
          ),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `cd missing-folder
# cd: Cannot find path 'C:\\Users\\you\\native-lab-projects\\mobile-lab\\missing-folder' because it does not exist.
%ERRORLEVEL%
# 1
node missing-file.js
# Error: Cannot find module 'C:\\Users\\you\\native-lab-projects\\mobile-lab\\missing-file.js'
echo %ERRORLEVEL%
# 1
%ERRORLEVEL%
# 1
cd
# C:\\Users\\you\\native-lab-projects\\mobile-lab`,
          },
        ],
        expected: bi(
          "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
          "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
        ),
        verify: bi(
          "Your notes record three things for each failure: the exact command, the error line and the signal value from echo %ERRORLEVEL%.",
          "توضح ملاحظاتك ثلاثة أشياء لكل فشل: الأمر الدقيق وسطر الخطأ وقيمة الإشارة من echo %ERRORLEVEL%.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "%ERRORLEVEL% prints 0 after a failed command",
              "تطبع %ERRORLEVEL% القيمة 0 بعد أمر فاشل",
            ),
            fix: bi(
              "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
              "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
            ),
          },
        ],
      },
      {
        id: "step-document",
        title: bi("Document the session as reproducible evidence", "دوّن الجلسة كدليل قابل للتكرار"),
        goal: bi(
          "Turn your commands into notes another person (or future you) can replay.",
          "حوّل أوامرك إلى ملاحظات يستطيع شخص آخر (أو أنت لاحقاً) إعادة تشغيلها.",
        ),
        explanation: [
          bi(
            "Open setup-notes.md in your editor and write the Command Prompt commands you actually ran, the expected output and one failure you reproduced. A good note starts with the prerequisites and the exact Windows folder where the commands run.",
            "افتح setup-notes.md في محررك واكتب أوامر Command Prompt التي شغّلتها فعلاً والمخرجات المتوقعة وفشلاً واحداً أعدت إنتاجه. تبدأ الملاحظة الجيدة بالمتطلبات ومجلد Windows الدقيق الذي تُشغَّل فيه الأوامر.",
          ),
          bi(
            "The simulator's mission checklist tracks the same sequence: locate, create, enter, fail and inspect the signal. In real Command Prompt, doskey /history lists the commands you typed in the current session.",
            "تتابع قائمة مهام المحاكي التسلسل نفسه: حدّد موقعك وأنشئ وادخل وافشل وافحص الإشارة. وفي Command Prompt الحقيقي يعرض doskey /history الأوامر التي كتبتها في الجلسة الحالية.",
          ),
        ],
        code: [
          {
            label: "setup-notes.md",
            language: "text",
            code: `# Terminal workflow notes

Folder: C:\\Users\\you\\native-lab-projects\\mobile-lab

## Commands that worked
mkdir "%USERPROFILE%\\native-lab-projects\\mobile-lab"
cd "%USERPROFILE%\\native-lab-projects\\mobile-lab"
cd

## Expected output
C:\\Users\\you\\native-lab-projects\\mobile-lab

## Failures I reproduced
cd missing-folder -> Cannot find path ..., %ERRORLEVEL% 1
node missing-file.js -> Error: Cannot find module ..., echo %ERRORLEVEL% 1`,
          },
        ],
        expected: bi(
          "A markdown note containing real Command Prompt commands, expected output and documented failures with their signals.",
          "ملاحظة Markdown تحتوي أوامر Command Prompt حقيقية ومخرجات متوقعة وفشلاً موثقاً مع إشاراته.",
        ),
        verify: bi(
          "Hand the note to someone else. They should be able to reproduce the folder in Command Prompt without asking you a question.",
          "أعطِ الملاحظة لشخص آخر. يجب أن يتمكن من إعادة إنشاء المجلد في Command Prompt دون أن يسألك.",
        ),
      },
    ],
    finalResult: bi(
      "You have a Native Lab workspace created from Command Prompt, a notes file, a reproducible command log and first-hand experience reading command errors, echo %ERRORLEVEL%.",
      "أصبح لديك مساحة عمل Native Lab أُنشئت من Command Prompt وملف ملاحظات وسجل أوامر قابل للتكرار وخبرة مباشرة في قراءة أخطاء الأدوات وecho %ERRORLEVEL%.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These are the mistakes beginners make most often in their first Command Prompt session. Each one shows the exact failure so you can recognize it next time.",
      "هذه هي الأخطاء التي يقع فيها المبتدئون غالباً في أول جلسة Command Prompt. يعرض كل منها الفشل الدقيق لتتعرف عليه في المرة القادمة.",
    ),
    items: [
      {
        id: "pitfall-wrong-folder",
        title: bi("Running a command from the wrong folder", "تشغيل الأمر من المجلد الخاطئ"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `cd "%USERPROFILE%\\native-lab-projects"
mkdir mobile-lab
mkdir mobile-lab
# A subdirectory or file C:\\Users\\you\\native-lab-projects\\mobile-lab already exists.`,
        },
        why: bi(
          `The second mkdir fails because the folder already exists, but the more common beginner problem is creating a second project folder in the wrong parent because cd was never checked. If your editor shows a new folder in the wrong place, you were probably one level too high.`,
          `يفشل أمر mkdir الثاني لأن المجلد موجود بالفعل، لكن مشكلة المبتدئ الأكثر شيوعاً هي إنشاء مجلد مشروع ثانٍ في المكان الأب الخاطئ لأن cd لم يُفحص. إذا أظهر محررك مجلداً جديداً في المكان الخطأ فالأرجح أنك كنت مستوى واحداً أعلى.`,
        ),
        error:
          "A subdirectory or file C:\\Users\\you\\native-lab-projects\\mobile-lab already exists.",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `cd
mkdir mobile-lab
cd mobile-lab
cd`,
        },
        fixExplanation: bi(
          "Check where you are, use when you want a create command that is safe to repeat, and enter the folder immediately so later commands run in the right place.",
          "تحقق من موقعك واستخدم عندما تريد أمر إنشاء آمناً عند التكرار وادخل المجلد فوراً لتُشغَّل الأوامر اللاحقة في المكان الصحيح.",
        ),
      },
      {
        id: "pitfall-unix-commands",
        title: bi(
          "Pasting Unix or macOS commands into Command Prompt",
          "لصق أوامر Unix أو macOS في Command Prompt",
        ),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `touch setup-notes.md
# 'touch' is not recognized as an internal or external command`,
        },
        why: bi(
          `touch comes from macOS and Linux, so Command Prompt does not have it. Use type nul > setup-notes.md to create an empty file.`,
          `الأمر touch من macOS وLinux ولا يوجد في Command Prompt. استخدم type nul > setup-notes.md لإنشاء ملف فارغ.`,
        ),
        error:
          "'touch' is not recognized as an internal or external command",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `type nul > setup-notes.md
echo # Notes> setup-notes.md
dir`,
        },
        fixExplanation: bi(
          "mkdir creates files and folders, echo > writes text and dir lists results. Translate any tutorial command to its Command Prompt command before running it.",
          "ينشئ mkdir الملفات والمجلدات ويكتب echo > النص ويعرض dir النتائج. ترجم أي أمر من شرح خارجي إلى أداة Command Prompt المقابلة قبل تشغيله.",
        ),
      },
      {
        id: "pitfall-spaces",
        title: bi("Unquoted spaces split one path into two arguments", "المسافات غير المحاطة بعلامات اقتباس تقسم المسار إلى معطيين"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `mkdir My Projects
# mkdir: A positional parameter cannot be found that accepts argument 'Projects'.`,
        },
        why: bi(
          `Command Prompt splits on spaces before the command sees the line, so it receives My as the path and Projects as an extra positional argument it cannot accept. Paths containing spaces must be wrapped in double quotes.`,
          `يقسم Command Prompt السطر عند المسافات قبل أن تراه الأداة فتستلم My كمسار وProjects كمعطى موضعي إضافي لا يمكن قبوله. يجب وضع المسارات التي تحتوي مسافات بين علامتي اقتباس مزدوجة.`,
        ),
        error:
          "mkdir: A positional parameter cannot be found that accepts argument 'Projects'.",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `mkdir "My Projects"
cd "My Projects"
cd`,
        },
        fixExplanation: bi(
          "Double quotes keep the whole path as one argument. Prefer lowercase folder names with hyphens for projects, such as my-projects, to avoid the problem altogether.",
          "تحافظ علامات الاقتباس المزدوجة على المسار كاملاً كمعطى واحد. فضّل أسماء المجلدات بحروف صغيرة وشرطات مثل my-projects لمشاريعك لتجنب المشكلة تماماً.",
        ),
      },
      {
        id: "pitfall-late-signal",
        title: bi("Checking %ERRORLEVEL% after running another command", "فحص %ERRORLEVEL% بعد تشغيل أمر آخر"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `node missing-file.js
# Error: Cannot find module 'C:\\Users\\you\\mobile-lab\\missing-file.js'
cd
# C:\\Users\\you\\mobile-lab
%ERRORLEVEL%
# 0 — the cd success replaced the node failure`,
        },
        why: bi(
          "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
          "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
        ),
        error: "%ERRORLEVEL% reports 0 even though node failed",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `node missing-file.js
%ERRORLEVEL%
# 1
echo %ERRORLEVEL%
# 1
cd`,
        },
        fixExplanation: bi(
          "Read echo %ERRORLEVEL% immediately after the command you are testing. Save the values in your notes before running the next command.",
          "اقرأ echo %ERRORLEVEL% فوراً بعد الأمر الذي تختبره. واحفظ القيم في ملاحظاتك قبل تشغيل الأمر التالي.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Complete both tasks in your real Command Prompt terminal. The rubric below must also be ticked before you mark the lesson practice complete.",
      "أنجز المهمتين في طرفية Command Prompt الحقيقية. يجب أيضاً تحديد معايير أدناه قبل أن تعتمد اكتمال تدريب الدرس.",
    ),
    tasks: [
      {
        id: "practice-workspace",
        kind: "command",
        title: bi("Build your workspace from scratch in Command Prompt", "أنشئ مساحة عملك من الصفر في Command Prompt"),
        instructions: [
          bi(
            "Open a new Command Prompt terminal, go to your home folder and create native-lab-projects\\mobile-lab using only Command Prompt commands.",
            "افتح طرفية Command Prompt جديدة واذهب إلى مجلد المنزل وأنشئ native-lab-projects\\mobile-lab باستخدام أوامر Command Prompt فقط.",
          ),
          bi(
            "Create an empty setup-notes.md inside mobile-lab, write one line into it, then print your current path and the folder contents.",
            "أنشئ ملف setup-notes.md فارغاً داخل mobile-lab واكتب فيه سطراً واحداً ثم اطبع مسارك الحالي ومحتويات المجلد.",
          ),
        ],
        hints: [
          bi("Run cd first.", "شغّل cd أولاً."),
          bi(
            "Use double quotes around the full path if it contains spaces, or cd into each folder one step at a time.",
            "استخدم علامات الاقتباس المزدوجة حول المسار الكامل إذا احتوى مسافات أو استخدم cd للدخول إلى كل مجلد خطوة بخطوة.",
          ),
        ],
        solution: {
          label: "Command Prompt",
          language: "text",
          code: `cd /d %USERPROFILE%
mkdir "%USERPROFILE%\\native-lab-projects\\mobile-lab"
cd "%USERPROFILE%\\native-lab-projects\\mobile-lab"
type nul > setup-notes.md
echo Terminal workflow notes> setup-notes.md
cd
dir /a`,
        },
        expected: bi(
          "cd prints a path ending in native-lab-projects\\mobile-lab and dir lists setup-notes.md.",
          "يطبع cd مساراً ينتهي بـ native-lab-projects\\mobile-lab ويعرض dir الملف setup-notes.md.",
        ),
        verify: bi(
          "Open a brand-new Command Prompt window, run cd and dir on the same folder; the folder and notes file are still there.",
          "افتح نافذة Command Prompt جديدة تماماً وشغّل cd وdir على المجلد نفسه؛ يظل المجلد وملف الملاحظات موجودين.",
        ),
      },
      {
        id: "practice-failure-report",
        kind: "manual",
        title: bi("Write a failure report from real Command Prompt output", "اكتب تقرير فشل من مخرجات Command Prompt حقيقية"),
        instructions: [
          bi(
            "Trigger two different failures in Command Prompt: a missing folder with cd does-not-exist and a wrong command name with definitelynotacommand.",
            "سبّب فشلين مختلفين في Command Prompt: مجلد مفقود عبر cd does-not-exist واسم أمر خاطئ عبر definitelynotacommand.",
          ),
          bi(
            "For each failure record the command, the exact error line, the value of one sentence explaining the cause.",
            "لكل فشل دوّن الأمر وسطر الخطأ الدقيق وقيمة جملة واحدة تشرح السبب.",
          ),
        ],
        steps: [
          bi("Paste both reports into setup-notes.md.", "ألصق التقريرين في setup-notes.md."),
          bi("Keep the error text exactly as printed; do not paraphrase it.", "أبقِ نص الخطأ كما طُبع تماماً؛ لا تعِد صياغته."),
        ],
        hints: [
          bi(
            "A missing command prints The term '...' is not recognized... and makes %ERRORLEVEL% 1; a missing folder prints Cannot find path....",
            "تطبع الأداة المفقودة The term '...' is not recognized... وتجعل %ERRORLEVEL% بقيمة 1؛ والمجلد المفقود يطبع Cannot find path....",
          ),
          bi(
            "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
            "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
          ),
        ],
        solution: {
          label: "Example report",
          language: "text",
          code: `Command: cd does-not-exist
Error: cd: Cannot find path 'C:\\Users\\you\\does-not-exist' because it does not exist.
%ERRORLEVEL%: 1
Cause: no folder named does-not-exist exists inside the current directory.

Command: definitelynotacommand
Error: definitelynotacommand: 'definitelynotacommand' is not recognized as an internal or external command
%ERRORLEVEL%: 1
Cause: Command Prompt searched PATH and found no command or program with that name.`,
        },
        expected: bi(
          "Two complete reports with the real error text, %ERRORLEVEL% 1 for both failures and correct causes.",
          "تقريران كاملان بنص الخطأ الحقيقي و%ERRORLEVEL% بقيمة 1 للفشلين وأسباب صحيحة.",
        ),
        verify: bi(
          "A reader can reproduce both failures from your note and predict that %ERRORLEVEL% prints 1 before running them.",
          "يستطيع القارئ إعادة إنتاج الفشلين من ملاحظتك ويتوقع أن تطبع %ERRORLEVEL% القيمة 1 قبل تشغيلهما.",
        ),
      },
    ],
    rubricIntro: bi(
      "The evidence rubric below is part of this lesson's completion record. Tick each criterion only after you have produced the real evidence in Command Prompt.",
      "معايير الأدلة الخاصة بـ أدناه جزء من سجل إكمال هذا الدرس. حدّد كل معيار فقط بعد أن تنتج الدليل الحقيقي في Command Prompt.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-shell",
        kind: "mcq",
        prompt: bi(
          "Which statement best describes the difference between a terminal and Command Prompt?",
          "أي عبارة تصف الفرق بين الطرفية وCommand Prompt بدقة؟",
        ),
        options: [
          {
            text: bi(
              "The terminal is the window that handles text; Command Prompt is the shell program that interprets commands inside it.",
              "الطرفية هي النافذة التي تتعامل مع النص؛ وCommand Prompt هو برنامج الصدفة الذي يفسّر الأوامر بداخلها.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The window and the interpreter are separate layers; Windows Terminal can host Command Prompt, Command Prompt or other shells.",
              "صحيح. النافذة والمفسّر طبقتان منفصلتان؛ فيستطيع Windows Terminal استضافة Command Prompt أو Command Prompt أو صدفات أخرى.",
            ),
          },
          {
            text: bi(
              "The terminal stores your project files; Command Prompt uploads them to GitHub.",
              "الطرفية تخزّن ملفات مشروعك؛ وCommand Prompt يرفعها إلى GitHub.",
            ),
            feedback: bi(
              "Incorrect. The file system stores files; Git and GitHub are separate tools introduced later.",
              "غير صحيح. نظام الملفات هو الذي يخزّن الملفات؛ وGit وGitHub أدوات منفصلة تُقدَّم لاحقاً.",
            ),
          },
          {
            text: bi(
              "Command Prompt is the C:\\> prompt and the terminal is the command you type.",
              "Command Prompt هو المحث C:\\> والطرفية هي أداة الأوامر التي تكتبها.",
            ),
            feedback: bi(
              "Incorrect. The prompt is just text printed by Command Prompt to show it is ready; neither the prompt nor the command is the shell itself.",
              "غير صحيح. المحث مجرد نص تطبعه Command Prompt لتُظهر استعدادها؛ لا المحث ولا أداة الأوامر هو الصدفة نفسها.",
            ),
          },
          {
            text: bi(
              "They are two names for the same program and cannot be separated.",
              "هما اسمان للبرنامج نفسه ولا يمكن فصلهما.",
            ),
            feedback: bi(
              "Incorrect. You can run different shells inside the same terminal window.",
              "غير صحيح. يمكنك تشغيل صدفات مختلفة داخل نافذة الطرفية نفسها.",
            ),
          },
        ],
      },
      {
        id: "quiz-exit-code",
        kind: "output-prediction",
        prompt: bi(
          "A Command Prompt session prints the following output. What does it tell you?",
          "تطبع جلسة Command Prompt المخرجات التالية. ماذا تخبرك؟",
        ),
        code: {
          label: "Command Prompt",
          language: "text",
          code: `C:\\Users\\you\\native-lab-projects> mkdir reports
C:\\Users\\you\\native-lab-projects> echo %ERRORLEVEL%
0
C:\\Users\\you\\native-lab-projects> mkdir reports
A subdirectory or file C:\\Users\\you\\native-lab-projects\\reports already exists.
C:\\Users\\you\\native-lab-projects> echo %ERRORLEVEL%
1`,
        },
        options: [
          {
            text: bi(
              "The first mkdir succeeded and the second failed because reports already existed.",
              "نجح أمر mkdir الأول وفشل الثاني لأن المجلد reports كان موجوداً بالفعل.",
            ),
            correct: true,
            feedback: bi(
              "Correct. %ERRORLEVEL% was 0 after the first command and 1 after the second, which printed an already-exists error.",
              "صحيح. كانت %ERRORLEVEL% بقيمة 0 بعد الأمر الأول وبقيمة 1 بعد الثاني الذي طبع خطأ وجود العنصر مسبقاً.",
            ),
          },
          {
            text: bi(
              "Both mkdir commands failed because the output shows an error line.",
              "فشل أمرا mkdir كلاهما لأن المخرجات تعرض سطر خطأ.",
            ),
            feedback: bi(
              "Incorrect. Only the second attempt printed an error; the first returned %ERRORLEVEL% 0.",
              "غير صحيح. المحاولة الثانية فقط هي التي طبعت خطأً؛ الأولى أعادت %ERRORLEVEL% بقيمة 0.",
            ),
          },
          {
            text: bi(
              "The second command succeeded because the folder already existed.",
              "نجح الأمر الثاني لأن المجلد كان موجوداً بالفعل.",
            ),
            feedback: bi(
              "Incorrect. mkdir reports the existing item as an error and %ERRORLEVEL% becomes 1.",
              "غير صحيح. يبلّغ mkdir عن العنصر الموجود كخطأ وتصبح %ERRORLEVEL% بقيمة 1.",
            ),
          },
          {
            text: bi(
              "%ERRORLEVEL% 1 means the mkdir command was not found on PATH.",
              "%ERRORLEVEL% بقيمة 1 تعني أن أداة mkdir غير موجودة في PATH.",
            ),
            feedback: bi(
              "Incorrect. A missing command prints The term ... is not recognized; here mkdir ran and reported a failure.",
              "غير صحيح. الأداة المفقودة تطبع The term ... is not recognized؛ وهنا عمل mkdir وأبلغ عن فشل.",
            ),
          },
        ],
      },
      {
        id: "quiz-relative-path",
        kind: "code-reading",
        prompt: bi(
          "Your prompt is C:\\Users\\you\\projects\\mobile-lab>. Which command moves you into the sibling folder C:\\Users\\you\\projects\\recipes?",
          "محثك هو C:\\Users\\you\\projects\\mobile-lab>. أي أمر ينقلك إلى المجلد الشقيق C:\\Users\\you\\projects\\recipes؟",
        ),
        options: [
          {
            text: bi("cd recipes", "cd recipes"),
            feedback: bi(
              "Incorrect. recipes is looked up inside mobile-lab, where it does not exist. You need to move up first.",
              "غير صحيح. يُبحث عن recipes داخل mobile-lab حيث لا يوجد. تحتاج إلى الصعود أولاً.",
            ),
          },
          {
            text: bi("cd ..\\recipes", "cd ..\\recipes"),
            correct: true,
            feedback: bi(
              "Correct. .. moves to C:\\Users\\you\\projects, then recipes enters the sibling folder.",
              "صحيح. تنقلك .. إلى C:\\Users\\you\\projects ثم يدخل recipes المجلد الشقيق.",
            ),
          },
          {
            text: bi(
              "cd %USERPROFILE%\\mobile-lab\\..\\recipes",
              "cd %USERPROFILE%\\mobile-lab\\..\\recipes",
            ),
            feedback: bi(
              "Incorrect. C:\\Users\\you\\mobile-lab does not exist; mobile-lab lives under projects, not directly under your home folder.",
              "غير صحيح. لا يوجد C:\\Users\\you\\mobile-lab؛ فـ mobile-lab يقع تحت projects وليس مباشرة تحت مجلد المنزل.",
            ),
          },
          {
            text: bi("cd .\\recipes\\..", "cd .\\recipes\\.."),
            feedback: bi(
              "Incorrect. This tries to enter .\\recipes first, which fails, and would otherwise return you to the same folder.",
              "غير صحيح. يحاول هذا الأمر دخول .\\recipes أولاً فيفشل وإن نجح فسيعيدك إلى المجلد نفسه.",
            ),
          },
        ],
      },
      {
        id: "quiz-native-code",
        kind: "mcq",
        prompt: bi(
          "After node missing-file.js fails, which command prints the numeric exit code 1?",
          "بعد فشل node missing-file.js أي أمر يطبع رمز الخروج الرقمي 1؟",
        ),
        options: [
          {
            text: bi("echo %ERRORLEVEL%", "echo %ERRORLEVEL%"),
            correct: true,
            feedback: bi(
              "Correct. Native programs such as node and git set echo %ERRORLEVEL% to their numeric exit code.",
              "صحيح. تضبط البرامج الأصلية مثل node وgit القيمة echo %ERRORLEVEL% على رمز خروجها الرقمي.",
            ),
          },
          {
            text: bi("%ERRORLEVEL%", "%ERRORLEVEL%"),
            feedback: bi(
              "Incorrect. %ERRORLEVEL% prints 0 or 1, not a number; after the failure it prints 1.",
              "غير صحيح. تطبع %ERRORLEVEL% القيمة 0 أو 1 لا رقماً؛ وبعد الفشل تطبع 1.",
            ),
          },
          {
            text: bi("cd", "cd"),
            feedback: bi(
              "Incorrect. cd prints the current folder path.",
              "غير صحيح. يطبع cd مسار المجلد الحالي.",
            ),
          },
          {
            text: bi("doskey /history", "doskey /history"),
            feedback: bi(
              "Incorrect. doskey /history lists commands from the session, not exit codes.",
              "غير صحيح. يعرض doskey /history أوامر الجلسة لا رموز الخروج.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is PATH, and why does a command sometimes answer “The term ... is not recognized”?",
          "ما هو PATH ولماذا يجيب الأمر أحياناً بـ The term ... is not recognized؟",
        ),
        answer: bi(
          `PATH is an environment variable that stores a list of folders Command Prompt searches whenever you type a command or program name. If the program's folder is not in that list, Command Prompt reports that the term is not recognized. On Windows the fix is to install the tool, add its folder to PATH through System Properties or the installer's option, and then open a new terminal so the updated environment is loaded. where or where.exe can confirm which executable Command Prompt is finding.`,
          `PATH متغير بيئة يخزّن قائمة مجلدات يبحث فيها Command Prompt عند كتابة اسم أداة أو برنامج. وإذا لم يكن مجلد البرنامج في القائمة أبلغ Command Prompt أن المصطلح غير معروف. والحل على Windows تثبيت الأداة وإضافة مجلدها إلى PATH عبر خصائص النظام أو خيار المثبّت ثم فتح طرفية جديدة لتحميل البيئة المحدّثة. ويمكن لـ where أو where.exe تأكيد أي ملف تنفيذي يجده Command Prompt.`,
        ),
        followUp: bi(
          "Why is opening a new terminal often required after changing PATH?",
          "لماذا يلزم غالباً فتح طرفية جديدة بعد تغيير PATH؟",
        ),
      },
      {
        question: bi(
          "How would you explain a failed command to a teammate who says “the command printed something, so it worked”?",
          "كيف تشرح أمراً فاشلاً لزميل يقول «طبع الأمر شيئاً ما، إذن نجح»؟",
        ),
        answer: bi(
          `Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.`,
          `اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.`,
        ),
        followUp: bi(
          "How do you print the success flag and the native exit code in Command Prompt?",
          "كيف تطبع راية النجاح ورمز الخروج الأصلي في Command Prompt؟",
        ),
      },
    ],
    summary: [
      bi(
        "The terminal is the window; Command Prompt is the Windows shell that interprets commands; the prompt  shows your current folder.",
        "الطرفية هي النافذة؛ وCommand Prompt هي صدفة Windows التي تفسّر الأوامر؛ وينتهي المحث بالعلامة > ويعرض مجلدك الحالي.",
      ),
      bi(
        "Windows absolute paths start at a drive such as C:\\, relative paths start at your current folder, . is here, .. is the parent and %USERPROFILE% is your home folder.",
        "تبدأ مسارات Windows المطلقة من محرك مثل C:\\ وتبدأ النسبية من مجلدك الحالي والنقطة . تعني هنا والنقطتان .. تعنيان الأب والمدّة %USERPROFILE% تعني مجلد المنزل.",
      ),
      bi(
        "Use cd to print the folder, cd to move, dir to list, mkdir to create folders or files and echo > to write text.",
        "استخدم cd لطباعة المجلد وcd للانتقال وdir للعرض وmkdir لإنشاء المجلدات أو الملفات وecho > لكتابة النص.",
      ),
      bi(
        "Read %ERRORLEVEL% right after the command you care about: 0 means success, any other number means failure, and later commands can overwrite it.",
        "اقرأ %ERRORLEVEL% مباشرة بعد الأمر الذي يهمك: القيمة 0 تعني النجاح وأي رقم آخر يعني الفشل، وقد تستبدلها الأوامر اللاحقة.",
      ),
    ],
    mastery: [
      bi(
        "I can open Command Prompt, find my current folder with cd and create a nested workspace with mkdir.",
        "أستطيع فتح Command Prompt وإيجاد مجلدي الحالي بـ cd وإنشاء مساحة عمل متداخلة بـ mkdir.",
      ),
      bi(
        "I can explain Windows absolute and relative paths, including ., .., %USERPROFILE% and drive letters.",
        "أستطيع شرح مسارات Windows المطلقة والنسبية بما فيها . و.. و~ وحروف محركات الأقراص.",
      ),
      bi(
        "I can trigger a failing command and a failing native command and read echo %ERRORLEVEL% correctly.",
        "أستطيع إحداث أداة فاشلة وأمر أصلي فاشل وقراءة echo %ERRORLEVEL% بشكل صحيح.",
      ),
      bi(
        "I can record reproducible Command Prompt commands and expected output in a notes file.",
        "أستطيع تدوين أوامر Command Prompt قابلة للتكرار ومخرجات متوقعة في ملف ملاحظات.",
      ),
    ],
  },
};
