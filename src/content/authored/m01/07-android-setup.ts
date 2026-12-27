import { bi, type AuthoredLesson } from "../types";

export const androidSetup: AuthoredLesson = {
  id: "m01-l05",
  moduleId: "m01",
  demo: "androidSetup",
  cover: "androidSetup",
  qualityVerified: true,
  overview: {
    hook: bi(
      `To run and debug real Android builds you need an Android toolchain on your computer: a phone or emulator to display the app, plus the Android SDK that builds and installs it. Expo Go hides this step for pure JavaScript lessons, but native modules and release builds require the full setup.`,
      `لتشغيل وبناء تطبيقات Android الحقيقية وتصحيحها تحتاج سلسلة أدوات Android على حاسوبك: هاتف أو محاكي لعرض التطبيق، وحزمة Android SDK التي تبنيه وتثبّته. يخفي Expo Go هذه الخطوة في دروس JavaScript الخالصة، لكن الوحدات الأصلية وبناءات الإصدار تتطلب الإعداد الكامل.`,
    ),
    why: bi(
      `Many beginner errors such as “adb is not recognized”, “SDK location not found” or “no devices found” come from a missing SDK component or a missing PATH entry. Once you know the few pieces and how to verify each one, Android setup becomes a predictable checklist instead of a mystery.`,
      `تنشأ أخطاء المبتدئين مثل «adb غير معروف» أو «لم يُعثر على موقع SDK» أو «لم تُعثر أجهزة» من مكوّن SDK ناقص أو مدخل PATH مفقود. وبمجرد معرفة الأجزاء القليلة وكيفية التحقق من كل منها يصبح إعداد Android قائمة فحص متوقعة لا لغزاً.`,
    ),
    useCases: [
      { title: bi("Native modules", "الوحدات الأصلية"), detail: bi("Camera, notifications and SQLite need a development build compiled with the Android SDK.", "الكاميرا والإشعارات وSQLite تحتاج بناء تطوير مُجمّعاً بحزمة Android SDK.") },
      { title: bi("Emulator testing", "الاختبار على المحاكي"), detail: bi("Test gestures, permissions, rotation and API levels on emulated Android devices.", "اختبر الإيماءات والصلاحيات والتدوير ومستويات API على أجهزة Android محاكاة.") },
      { title: bi("Release builds", "بناءات الإصدار"), detail: bi("Gradle uses the same SDK and build tools to produce the APK or AAB you distribute.", "يستخدم Gradle حزمة SDK وأدوات البناء نفسها لإنتاج APK أو AAB الذي توزّعه.") },
    ],
    prerequisites: [
      bi("You can use a terminal and read error output.", "تستطيع استخدام الطرفية وقراءة مخرجات الأخطاء."),
      bi("You created an Expo project and ran npx expo-doctor.", "أنشأت مشروع Expo وشغّلت npx expo-doctor."),
    ],
    objectives: [
      bi("List the Android Studio, SDK, platform-tools and emulator components you need.", "اذكر مكوّنات Android Studio وSDK وplatform-tools والمحاكي التي تحتاجها."),
      bi("Configure ANDROID_HOME and PATH so adb, emulator and sdkmanager are found.", "اضبط ANDROID_HOME وPATH ليجد النظام adb وemulator وsdkmanager."),
      bi("Verify the toolchain with version commands and create a working virtual device.", "تحقق من سلسلة الأدوات بأوامر الإصدار وأنشئ جهازاً افتراضياً يعمل."),
    ],
    outcomes: [
      bi("adb --version, emulator -list-avds and sdkmanager --list answer in a fresh terminal.", "تجيب الأوامر adb --version وemulator -list-avds وsdkmanager --list في طرفية جديدة."),
      bi("At least one AVD is installed and boots to the Android home screen.", "يوجد جهاز AVD واحد على الأقل مثبّت ويقلع إلى شاشة Android الرئيسية."),
      bi("You can explain why Expo Go is not enough for a native module.", "تستطيع شرح لماذا لا يكفي Expo Go مع وحدة أصلية."),
    ],
  },
  concept: {
    intro: bi(
      `The Android toolchain is a set of separate programs. Android Studio is the graphical manager, but the command-line tools inside it are what Expo and Gradle actually call. You do not need to master Android Studio's editors to build a React Native app; you need the SDK, platform-tools and an emulator or device.`,
      `سلسلة أدوات Android مجموعة برامج منفصلة. Android Studio هو المدير الرسومي، لكن الأدوات الطرفية داخله هي ما تستدعيه Expo وGradle فعلاً. لا تحتاج إلى إتقان محررات Android Studio لبناء تطبيق React Native؛ بل تحتاج SDK وplatform-tools ومحاكياً أو جهازاً.`,
    ),
    sections: [
      {
        id: "components",
        heading: bi("What to install in Android Studio", "ماذا تثبّت في Android Studio"),
        body: [
          bi(
            `Install Android Studio and open SDK Manager (Settings → Languages & Frameworks → Android SDK). Under SDK Platforms choose a recent stable Android API (for example API 35 or the current stable shown in the SDK Manager). Under SDK Tools enable Android SDK Build-Tools, Android SDK Platform-Tools, Android Emulator and an x86_64 or arm64 system image matching your computer.`,
            `ثبّت Android Studio وافتح SDK Manager (الإعدادات ← اللغات والأطر ← Android SDK). تحت SDK Platforms اختر API حديثاً ومستقراً (مثل API 35 أو النسخة المستقرة الحالية في SDK Manager). وتحت SDK Tools فعّل Android SDK Build-Tools وAndroid SDK Platform-Tools وAndroid Emulator وصورة نظام x86_64 أو arm64 تطابق حاسوبك.`,
          ),
          bi(
            `Android Studio bundles a compatible JDK (currently JetBrains Runtime / OpenJDK 17 for recent React Native releases). Let Android Studio use its embedded JDK unless your project documentation asks for a specific version. Installing a random newer JDK and pointing Gradle at it is a common cause of “Unsupported class file major version” errors.`,
            `يجمع Android Studio نسخة JDK متوافقة (حالياً JetBrains Runtime / OpenJDK 17 لإصدارات React Native الحديثة). اترك Android Studio يستخدم JDK المضمّن إلا إذا طلبت وثائق مشروعك إصداراً محدداً. تثبيت JDK أحدث عشوائياً وتوجيه Gradle إليه سبب شائع لأخطاء «Unsupported class file major version».`,
          ),
        ],
        table: {
          headers: [bi("Component", "المكوّن"), bi("Why you need it", "سبب الحاجة إليه")],
          rows: [
            [bi("Android SDK Platform", "Android SDK Platform"), bi("Compile-time Android framework for the target API level.", "إطار Android وقت الترجمة لمستوى API المستهدف.")],
            [bi("Build-Tools", "Build-Tools"), bi("aapt2, D8/R8 and packaging tools used by Gradle builds.", "أدوات aapt2 وD8/R8 والحزم التي يستخدمها بناء Gradle.")],
            [bi("Platform-Tools", "Platform-Tools"), bi("Contains adb, the bridge that talks to emulators and USB phones.", "تحتوي adb الجسر الذي يتحدث إلى المحاكيات والهواتف عبر USB.")],
            [bi("Emulator + system image", "Emulator + system image"), bi("A virtual Android device you can boot without a physical phone.", "جهاز Android افتراضي يمكن إقلاعه دون هاتف حقيقي.")],
            [bi("Android Studio embedded JDK", "JDK المضمّن في Android Studio"), bi("Runs Gradle and the build toolchain with a tested Java version.", "يشغّل Gradle وسلسلة البناء بإصدار Java مجرَّب.")],
          ],
        },
      },
      {
        id: "env",
        heading: bi("ANDROID_HOME, PATH and where tools live", "ANDROID_HOME وPATH وأماكن الأدوات"),
        body: [
          bi(
            `The Android SDK is installed into a folder. On Windows the default is C:\\Users\\your-name\\AppData\\Local\\Android\\Sdk, and the Android Studio installer usually offers that location. Set ANDROID_HOME (and sometimes ANDROID_SDK_ROOT for older tools) to that folder so Gradle, Expo and native tools can find the SDK.`,
            `تُثبَّت حزمة Android SDK في مجلد. الافتراضي على Windows هو C:\\Users\\اسمك\\AppData\\Local\\Android\\Sdk وعادةً ما يقترح مثبّت Android Studio ذلك الموقع. اضبط ANDROID_HOME (وأحياناً ANDROID_SDK_ROOT للأدوات الأقدم) على ذلك المجلد ليجد Gradle وExpo والأدوات الأصلية حزمة SDK.`,
          ),
          bi(
            `adb lives in platform-tools/ and emulator lives in emulator/ inside the SDK. Add both folders to PATH, or use the full path while testing. After changing environment variables, close and reopen the terminal and your editor; running processes keep the old environment.`,
            `يوجد adb في platform-tools/ وemulator في emulator/ داخل SDK. أضف المجلدين إلى PATH أو استخدم المسار الكامل أثناء الاختبار. بعد تغيير متغيرات البيئة أغلق الطرفية ومحررك وأعد فتحهما؛ فالعمليات الجارية تحتفظ بالبيئة القديمة.`,
          ),
        ],
        code: [
          {
            label: "Command Prompt (current session)",
            language: "text",
            code: `set "ANDROID_HOME=%LOCALAPPDATA%\\Android\\Sdk"
set "Path=%Path%;%ANDROID_HOME%\\platform-tools;%ANDROID_HOME%\\emulator"
adb --version
emulator -list-avds
# persist for future sessions: setx ANDROID_HOME "%LOCALAPPDATA%\\Android\\Sdk"
# and add platform-tools and emulator to Path in System Properties -> Environment Variables`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Do not edit the SDK folder by hand", "لا تعدّل مجلد SDK يدوياً"),
          body: bi(
            "Use SDK Manager or sdkmanager to add or update packages. Manually renaming folders inside the SDK breaks package metadata and Gradle's lookups.",
            "استخدم SDK Manager أو sdkmanager لإضافة الحزم أو تحديثها. إعادة تسمية المجلدات داخل SDK يدوياً تكسر بيانات الحزم وبحث Gradle.",
          ),
        },
      },
      {
        id: "device-or-emulator",
        heading: bi("Emulator or physical phone, and Expo Go or development build", "المحاكي أو الهاتف، وExpo Go أو نسخة التطوير"),
        body: [
          bi(
            `For JavaScript-only lessons, Expo Go on a phone or an emulator can open your project by scanning the QR code from npx expo start. Expo Go is a prebuilt app that contains common Expo modules, so it is fast to start with but cannot load a custom native module you add later.`,
            `لدروس JavaScript فقط يمكن لتطبيق Expo Go على هاتف أو محاكي فتح مشروعك بمسح رمز QR من npx expo start. Expo Go تطبيق مبني مسبقاً يحتوي وحدات Expo الشائعة، لذا يبدأ سريعاً لكنه لا يستطيع تحميل وحدة أصلية مخصصة تضيفها لاحقاً.`,
          ),
          bi(
            `A development build is your own debug APK compiled by Gradle with your native modules. Run npx expo run:android with an emulator running or a USB phone connected; Expo prebuilds the android/ folder, builds and installs the app. For most of this module, check your setup with an emulator and Expo Go, then create a development build when a lesson needs native code.`,
            `نسخة التطوير هي APK التصحيح الخاصة بك المُجمّعة عبر Gradle مع وحداتك الأصلية. شغّل npx expo run:android مع محاكٍ يعمل أو هاتف موصول بـ USB؛ فيجهّز Expo مجلد android/ ويبني التطبيق ويثبّته. لمعظم هذا المقرر تحقق من إعدادك بمحاكٍ وExpo Go ثم أنشئ نسخة تطوير عندما يحتاج الدرس كوداً أصلياً.`,
          ),
        ],
      },
    ],
    mentalModel: {
      title: bi("A workshop with three benches", "ورشة بثلاث طاولات"),
      body: bi(
        `Android Studio is the workshop manager. The SDK is the tool cabinet (platform, build-tools, platform-tools, emulator images). The emulator is a test car on a lift, and Expo's build command is the mechanic that assembles your app using tools from the cabinet.`,
        `Android Studio مدير الورشة. وSDK خزانة الأدوات (المنصة وأدوات البناء وplatform-tools وصور المحاكي). والمحاكي سيارة اختبار على رافعة، وأمر بناء Expo هو الميكانيكي الذي يجمّع تطبيقك باستخدام أدوات من الخزانة.`,
      ),
    },
    check: {
      prompt: bi("Your Command Prompt window says “The term 'adb' is not recognized” after installing Android Studio. What is the most likely cause?", "تقول نافذة Command Prompt «The term 'adb' is not recognized» بعد تثبيت Android Studio. ما السبب الأرجح؟"),
      options: [
        { text: bi("The platform-tools folder is not on PATH, or Command Prompt was opened before PATH changed.", "مجلد platform-tools ليس في PATH أو فُتحت Command Prompt قبل تغيير PATH."), correct: true, feedback: bi("Correct. Locate platform-tools inside %ANDROID_HOME%, add it to PATH and reopen Command Prompt.", "صحيح. حدّد platform-tools داخل %ANDROID_HOME% وأضفه إلى PATH وأعد فتح Command Prompt.") },
        { text: bi("adb is a JavaScript package installed with npm.", "adb حزمة JavaScript تُثبّت عبر npm."), feedback: bi("Incorrect. adb is a native binary included in Android SDK Platform-Tools, not an npm package.", "غير صحيح. adb برنامج أصلي ضمن Android SDK Platform-Tools وليس حزمة npm.") },
        { text: bi("You must reinstall Node.js.", "يجب إعادة تثبيت Node.js."), feedback: bi("Incorrect. Node has nothing to do with finding adb on PATH.", "غير صحيح. لا علاقة لـ Node بالعثور على adb في PATH.") },
        { text: bi("Android Studio disables adb until Expo Go is installed.", "يعطّل Android Studio أداة adb حتى يُثبَّت Expo Go."), feedback: bi("Incorrect. Expo Go is optional for basic runs and does not control adb availability.", "غير صحيح. Expo Go اختياري للتشغيل الأساسي ولا يتحكم في توفر adb.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Follow this checklist on your computer. The right-hand panel models the same components and shows how a missing piece changes the diagnostic output.", "اتبع قائمة الفحص هذه على حاسوبك. تعرض اللوحة اليمنى المكوّنات نفسها وتوضح كيف يغيّر جزء ناقص مخرجات التشخيص."),
    steps: [
      { id: "studio", title: bi("Install Android Studio and the SDK packages", "ثبّت Android Studio وحزم SDK"), goal: bi("Get the editor, SDK manager and build tools installed.", "احصل على المحرر ومدير SDK وأدوات البناء."), explanation: [bi("Download Android Studio from developer.android.com/studio, run the installer with the standard options, and launch it once so it finishes downloading the default SDK. Then open SDK Manager and verify the packages listed in the concept table are ticked, especially Platform-Tools, Build-Tools, Emulator and one system image.", "نزّل Android Studio من developer.android.com/studio وشغّل المثبّت بالخيارات القياسية وافتحه مرة ليُكمل تنزيل SDK الافتراضي. ثم افتح SDK Manager وتأكد من تحديد الحزم المذكورة في جدول المفهوم، خاصة Platform-Tools وBuild-Tools وEmulator وصورة نظام واحدة.")], code: [{ label: "SDK Manager location", language: "text", code: "Android Studio → More Actions → SDK Manager\n(or Settings → Languages & Frameworks → Android SDK)" }], expected: bi("SDK Platform, Build-Tools, Platform-Tools, Emulator and a system image appear installed.", "تظهر SDK Platform وBuild-Tools وPlatform-Tools وEmulator وصورة نظام مثبتة."), verify: bi("The SDK Manager shows a non-zero installed size and the SDK path at the top of the window.", "يعرض SDK Manager حجماً مثبتاً أكبر من صفر ومسار SDK أعلى النافذة.") },
      { id: "env", title: bi("Set ANDROID_HOME and PATH", "اضبط ANDROID_HOME وPATH"), goal: bi("Make adb and emulator runnable from any folder.", "اجعل adb وemulator قابلين للتشغيل من أي مجلد."), explanation: [bi("Copy the Android SDK Location shown in SDK Manager. Set ANDROID_HOME to it and append its platform-tools and emulator folders to PATH using the Command Prompt commands from the concept section. Use setx for future sessions or edit Environment Variables in System Properties, then open a brand-new Command Prompt window.", "انسخ Android SDK Location المعروض في SDK Manager. اضبط ANDROID_HOME عليه وأضف مجلدَي platform-tools وemulator إلى PATH بأوامر Command Prompt من قسم المفهوم. استخدم setx للجلسات المستقبلية أو عدّل متغيرات البيئة في خصائص النظام ثم افتح نافذة Command Prompt جديدة تماماً.")], expected: bi("A fresh Command Prompt window prints the adb version and the emulator binary path.", "تطبع نافذة Command Prompt جديدة إصدار adb ومسار برنامج emulator."), verify: bi("Run adb --version, emulator -version and %ANDROID_HOME% in Command Prompt.", "شغّل adb --version وemulator -version و%ANDROID_HOME% في Command Prompt."), troubleshoot: [{ problem: bi("adb : The term 'adb' is not recognized as a name of a command.", "يظهر الخطأ adb : The term 'adb' is not recognized كاسم أداة أوامر."), fix: bi("Check the PATH entry points to platform-tools (not the SDK root) and that Command Prompt was reopened after editing PATH.", "تحقق من أن مدخل PATH يشير إلى platform-tools (لا جذر SDK) وأن Command Prompt أُعيد فتحه بعد تعديل PATH.") }] },
      { id: "avd", title: bi("Create and boot an Android Virtual Device", "أنشئ جهاز Android افتراضياً وأقلعه"), goal: bi("Have a working emulator target for running the app.", "احصل على هدف محاكي يعمل لتشغيل التطبيق."), explanation: [bi("Open Device Manager in Android Studio, click Create Device, choose a Pixel phone profile, select the downloaded system image and finish. Start the emulator once and wait until the home screen appears. The first boot takes longer while Android initializes.", "افتح Device Manager في Android Studio وانقر Create Device واختر هاتف Pixel وحدد صورة النظام المنزّلة وأكمل. شغّل المحاكي مرة وانتظر ظهور الشاشة الرئيسية. يستغرق الإقلاع الأول وقتاً أطول أثناء تهيئة Android."), bi("From a terminal, emulator -list-avds prints the AVD name (for example Pixel_8_API_35). You can start it with emulator -avd Pixel_8_API_35. Keep the emulator window open while you run the app.", "من الطرفية يطبع emulator -list-avds اسم الجهاز (مثل Pixel_8_API_35). يمكنك تشغيله بـ emulator -avd Pixel_8_API_35. أبقِ نافذة المحاكي مفتوحة أثناء تشغيل التطبيق.")], expected: bi("Device Manager lists one running/available AVD and emulator -list-avds prints its name.", "يعرض Device Manager جهاز AVD واحداً متاحاً أو قيد التشغيل ويطبع emulator -list-avds اسمه."), verify: bi("The emulator shows the Android home screen and responds to clicks.", "يعرض المحاكي شاشة Android الرئيسية ويستجيب للنقرات.") },
      { id: "verify-project", title: bi("Let Expo verify the Android environment", "دع Expo يتحقق من بيئة Android"), goal: bi("Confirm Expo can see the SDK and explain any warning.", "تأكد أن Expo يرى SDK ويفسّر أي تحذير."), explanation: [bi("In mobile-lab run npx expo-doctor. It checks package versions and may warn about Android environment variables. Then run npx expo start and press a while the emulator is open; Expo installs Expo Go on the emulator and opens your app.", "في mobile-lab شغّل npx expo-doctor. يفحص إصدارات الحزم وقد يحذّر من متغيرات بيئة Android. ثم شغّل npx expo start واضغط a بينما المحاكي مفتوح؛ يثبّت Expo تطبيق Expo Go على المحاكي ويفتح تطبيقك.")], code: [{ label: "Command Prompt", language: "text", code: `cd "%USERPROFILE%\\native-lab-projects\\mobile-lab"
npx expo-doctor
npx expo start
# press a to open on the running Android emulator` }], expected: bi("Expo Go opens your project on the emulator.", "يفتح Expo Go مشروعك على المحاكي."), verify: bi("The app screen is visible on the emulator and Metro logs show the bundle served without errors.", "تظهر شاشة التطبيق على المحاكي وتعرض سجلات Metro تقديم الحزمة دون أخطاء.") },
    ],
    finalResult: bi("You have a verified SDK, working adb/emulator commands and an emulator that can open your Expo app.", "أصبح لديك SDK متحقق منه وأوامر adb/emulator تعمل ومحاكٍ يفتح تطبيق Expo."),
  },
  pitfalls: {
    intro: bi("These setup errors account for most Android toolchain questions. Match the exact message before changing anything.", "تفسّر أخطاء الإعداد هذه معظم أسئلة سلسلة أدوات Android. طابق الرسالة الدقيقة قبل تغيير أي شيء."),
    items: [
      { id: "pitfall-adb-path", title: bi("Installing SDK but not adding platform-tools to PATH", "تثبيت SDK دون إضافة platform-tools إلى PATH"), wrong: { label: "Command Prompt", language: "text", code: `adb devices\n# adb : 'adb' is not recognized as an internal or external command`, explanation: bi("Android Studio can run adb from its own bundled path, but Command Prompt cannot find it.", "يستطيع Android Studio تشغيل adb من مساره المضمّن، لكن Command Prompt لا يجده.") }, why: bi("Expo, Gradle and debugging scripts call adb from your Command Prompt session. If platform-tools is not on PATH they fail even though the SDK is installed.", "تستدعي Expo وGradle وسكربتات التصحيح adb من جلسة Command Prompt. وإذا لم تكن platform-tools في PATH فشلت رغم تثبيت SDK."), error: "adb : 'adb' is not recognized as an internal or external command", fix: { label: "Command Prompt", language: "text", code: `set "Path=%Path%;%ANDROID_HOME%\\platform-tools"\n# persist via System Properties -> Environment Variables, then open a new Command Prompt window\nadb devices` }, fixExplanation: bi("Use the platform-tools directory, not the SDK root. Persist the change in Windows environment variables and reopen Command Prompt.", "استخدم مجلد platform-tools لا جذر SDK. احفظ التغيير في متغيرات بيئة Windows وأعد فتح Command Prompt.") },
      { id: "pitfall-jdk", title: bi("Pointing Gradle at an unsupported JDK", "توجيه Gradle إلى JDK غير مدعوم"), wrong: { label: "Command Prompt", language: "text", code: `set "JAVA_HOME=C:\\Program Files\\Java\\jdk-23"\ncd android\n.\\gradlew.bat assembleDebug\n# Unsupported class file major version 67`, explanation: bi("Recent React Native and Expo Gradle setups expect a specific JDK (commonly 17) and fail with a newer or older one.", "تتوقع إعدادات Gradle الحديثة لـ React Native وExpo إصدار JDK محدداً (غالباً 17) وتفشل مع إصدار أحدث أو أقدم.") }, why: bi("Gradle plugins and Android build tools compile against a tested Java bytecode level. A mismatched JDK produces class file version errors or obscure script failures before your app code is even compiled.", "تُترجم إضافات Gradle وأدوات بناء Android إلى مستوى Java مجرَّب. ينتج JDK غير المتوافق أخطاء إصدار ملفات الصنف أو أعطال سكربت غامضة قبل ترجمة كود تطبيقك أصلاً."), error: "Unsupported class file major version 67", fix: { label: "Command Prompt", language: "text", code: `set "JAVA_HOME=C:\\Program Files\\Android\\Android Studio\\jbr"\njava -version\n# openjdk version "17.0.x"` }, fixExplanation: bi("Use Android Studio's embedded JDK (JBR) or install the JDK version named in the current Expo/React Native documentation, set JAVA_HOME to it and reopen Command Prompt.", "استخدم JDK المضمّن في Android Studio (JBR) أو ثبّت إصدار JDK المذكور في وثائق Expo/React Native الحالية واضبط JAVA_HOME عليه وأعد فتح Command Prompt.") },
      { id: "pitfall-expo-go-native", title: bi("Expecting Expo Go to load a custom native module", "توقّع تحميل Expo Go وحدة أصلية مخصصة"), wrong: { label: "Expo Go", language: "tsx", code: `import { MyCustomNativeModule } from "my-custom-native-module";\n// Error: native module not found in Expo Go`, explanation: bi("Expo Go only contains a fixed set of native modules compiled into the store app.", "يحتوي Expo Go فقط مجموعة ثابتة من الوحدات الأصلية المضمّنة في تطبيق المتجر.") }, why: bi("JavaScript can only call native code that exists inside the installed app binary. Adding a new native module changes the binary, which Expo Go cannot do dynamically.", "يستطيع JavaScript استدعاء الكود الأصلي الموجود داخل ثنائية التطبيق المثبتة فقط. إضافة وحدة أصلية جديدة تغيّر الثنائية، وهو ما لا يستطيعه Expo Go ديناميكياً."), error: "Your project requires a development build because it uses native code not available in Expo Go.", fix: { label: "Command Prompt", language: "text", code: `npx expo run:android\n# or build a development client with EAS:\n# eas build --profile development --platform android` }, fixExplanation: bi("Create a development build so your native modules are compiled into the app. Use Expo Go only for JavaScript-only lessons.", "أنشئ نسخة تطوير لتُضمَّن وحداتك الأصلية في التطبيق. واستخدم Expo Go لدروس JavaScript فقط.") },
    ],
  },
  practice: {
    intro: bi("Perform these checks on your real computer and save the outputs. The simulator on the right is a model of the same components, not a substitute for the real SDK.", "نفّذ هذه الفحوص على حاسوبك الحقيقي واحفظ المخرجات. المحاكي على اليمين نموذج للمكوّنات نفسها وليس بديلاً عن SDK الحقيقي."),
    tasks: [
      { id: "practice-env", kind: "command", title: bi("Record a verified Android environment report", "سجّل تقرير بيئة Android متحققاً منه"), instructions: [bi("In a fresh terminal run adb --version, emulator -version, emulator -list-avds and java -version. Save the outputs under “Environment report” in setup-notes.md.", "في طرفية جديدة شغّل adb --version وemulator -version وemulator -list-avds وjava -version. احفظ المخرجات تحت «Environment report» في setup-notes.md."), bi("Also print %ANDROID_HOME% and state which JDK Gradle will use.", "واطبع %ANDROID_HOME% وبيّن أي JDK سيستخدمه Gradle.")], hints: [bi("If a command is not found, fix PATH before continuing and paste the fix you used.", "إذا لم يُعثر على أمر فأصلح PATH قبل المتابعة وألصق الإصلاح الذي استخدمته."), bi("Android Studio's JDK folder is named jbr.", "مجلد JDK في Android Studio اسمه jbr.")], solution: { label: "Example report", language: "text", code: `ANDROID_HOME=C:\\Users\\you\\AppData\\Local\\Android\\Sdk\nAndroid Debug Bridge version 1.0.41\nVersion 35.0.2-...\nInstalled AVDs: Pixel_8_API_35\nopenjdk version "17.0.x" (Android Studio JBR)\nemulator -list-avds -> Pixel_8_API_35` }, expected: bi("A complete report showing SDK path, adb, emulator, AVD and Java versions.", "تقرير كامل يعرض مسار SDK وadb وemulator وAVD وإصدارات Java."), verify: bi("A teammate could paste your report and spot which component is missing.", "يستطيع زميل قراءة تقريرك وتحديد المكوّن الناقص.") },
      { id: "practice-emulator", kind: "manual", title: bi("Boot an emulator and open the Expo app", "أقلع المحاكي وافتح تطبيق Expo"), instructions: [bi("Create one AVD if none exists, boot it, then run npx expo start in mobile-lab and press a to install/open Expo Go on the emulator.", "أنشئ جهاز AVD واحداً إن لم يوجد واقلعه ثم شغّل npx expo start في mobile-lab واضغط a لتثبيت/فتح Expo Go على المحاكي."), bi("If the app fails to open, capture the exact terminal output and the first red error shown in the emulator.", "إذا فشل فتح التطبيق فالتقط مخرجات الطرفية الدقيقة وأول خطأ أحمر يظهر في المحاكي.")], hints: [bi("Wait for the Android home screen before pressing a.", "انتظر ظهور شاشة Android الرئيسية قبل الضغط على a."), bi("If an AVD with an ARM image runs slowly or fails to boot on an Intel/AMD PC, install an x86_64 system image; on Windows ARM devices use an arm64 image.", "إذا كان AVD بصورة ARM بطيئاً أو يفشل إقلاعه على حاسوب Intel/AMD فثبّت صورة نظام x86_64؛ وعلى أجهزة Windows ARM استخدم صورة arm64.")], solution: { label: "Command Prompt", language: "text", code: `emulator -list-avds\nStart-Process emulator -ArgumentList "-avd", "Pixel_8_API_35"\ncd "%USERPROFILE%\\native-lab-projects\\mobile-lab"\nnpx expo start\n# press a` }, expected: bi("Your Expo project opens in Expo Go on the emulator.", "يفتح مشروع Expo في Expo Go على المحاكي."), verify: bi("Edit the home screen text, save, and watch Fast Refresh update inside the emulator.", "عدّل نص الشاشة الرئيسية واحفظ وشاهد Fast Refresh يحدّث المحاكي.") },
    ],
    rubricIntro: bi("Attach your environment report and emulator evidence, then tick the rubric below.", "أرفق تقرير البيئة ودليل المحاكي ثم حدّد معايير أدناه."),
  },
  review: {
    quiz: [
      { id: "quiz-components", kind: "mcq", prompt: bi("Which SDK package contains adb?", "أي حزمة SDK تحتوي adb؟"), options: [{ text: bi("Android SDK Platform-Tools", "Android SDK Platform-Tools"), correct: true, feedback: bi("Correct. Platform-Tools contains adb and fastboot.", "صحيح. تحتوي Platform-Tools على adb وfastboot.") }, { text: bi("Build-Tools", "Build-Tools"), feedback: bi("Incorrect. Build-Tools contains aapt2, D8/R8 and packaging tools.", "غير صحيح. تحتوي Build-Tools على aapt2 وD8/R8 وأدوات الحزم.") }, { text: bi("Android Emulator", "Android Emulator"), feedback: bi("Incorrect. The Emulator package contains the emulator binary, not adb.", "غير صحيح. حزمة Emulator تحتوي برنامج المحاكي لا adb.") }, { text: bi("a system image", "صورة النظام"), feedback: bi("Incorrect. A system image contains the Android OS that runs inside an AVD.", "غير صحيح. صورة النظام تحتوي نظام Android الذي يعمل داخل AVD.") }] },
      { id: "quiz-env", kind: "mcq", prompt: bi("What does ANDROID_HOME point to?", "إلى ماذا يشير ANDROID_HOME؟"), options: [{ text: bi("The root folder of the installed Android SDK.", "المجلد الجذر لحزمة Android SDK المثبتة."), correct: true, feedback: bi("Correct. Platform-tools and emulator are subfolders inside it.", "صحيح. platform-tools وemulator مجلدان فرعيان بداخله.") }, { text: bi("The Android Studio application folder.", "مجلد تطبيق Android Studio."), feedback: bi("Incorrect. Android Studio is the IDE; ANDROID_HOME points to the SDK it manages.", "غير صحيح. Android Studio هو بيئة التطوير؛ وANDROID_HOME يشير إلى SDK الذي يديره.") }, { text: bi("The project's android/ source folder.", "مجلد android/ المصدري للمشروع."), feedback: bi("Incorrect. That folder is generated inside the project; ANDROID_HOME is machine-wide.", "غير صحيح. ذلك المجلد يُولَّد داخل المشروع؛ وANDROID_HOME على مستوى الجهاز.") }, { text: bi("The emulator's virtual disk file.", "ملف القرص الافتراضي للمحاكي."), feedback: bi("Incorrect. AVD disk images live in the user's .android folder, not ANDROID_HOME.", "غير صحيح. صور أقراص AVD تعيش في مجلد .android للمستخدم لا ANDROID_HOME.") }] },
      { id: "quiz-expo-go", kind: "mcq", prompt: bi("When is Expo Go not enough?", "متى لا يكفي Expo Go؟"), options: [{ text: bi("When your app imports a custom native module not compiled into Expo Go.", "عندما يستورد تطبيقك وحدة أصلية مخصصة غير مضمّنة في Expo Go."), correct: true, feedback: bi("Correct. You need a development build that compiles the native module into the app binary.", "صحيح. تحتاج نسخة تطوير تجمع الوحدة الأصلية في ثنائية التطبيق.") }, { text: bi("Whenever you edit a .tsx file.", "عندما تعدّل ملف .tsx."), feedback: bi("Incorrect. Fast Refresh in Expo Go handles ordinary JS/TS edits.", "غير صحيح. يتعامل Fast Refresh في Expo Go مع تعديلات JS/TS العادية.") }, { text: bi("Whenever you use a core React Native component like View.", "عندما تستخدم مكوّناً أساسياً مثل View."), feedback: bi("Incorrect. Core components are bundled into Expo Go.", "غير صحيح. المكوّنات الأساسية مضمّنة في Expo Go.") }, { text: bi("When you want to push code to GitHub.", "عندما تريد دفع الكود إلى GitHub."), feedback: bi("Incorrect. Git and Expo Go are unrelated.", "غير صحيح. Git وExpo Go غير مترابطين.") }] },
    ],
    interview: [
      { question: bi("Walk through setting up an Android build environment from a fresh computer.", "اشرح إعداد بيئة بناء Android من حاسوب جديد."), answer: bi("Install Android Studio, accept the default SDK, then in SDK Manager install Build-Tools, Platform-Tools, Emulator and a matching system image. Set ANDROID_HOME to the SDK folder and add platform-tools and emulator to PATH, then reopen the terminal. Verify adb --version, emulator -list-avds and java -version (using Android Studio's embedded JDK). Create an AVD in Device Manager, boot it, then run npx expo-doctor and npx expo start in the project.", "ثبّت Android Studio واقبل SDK الافتراضي، ثم ثبّت من SDK Manager أدوات Build-Tools وPlatform-Tools وEmulator وصورة نظام مناسبة. اضبط ANDROID_HOME على مجلد SDK وأضف platform-tools وemulator إلى PATH ثم أعد فتح الطرفية. تحقق من adb --version وemulator -list-avds وjava -version (باستخدام JDK المضمّن في Android Studio). أنشئ AVD في Device Manager واقلعه ثم شغّل npx expo-doctor وnpx expo start في المشروع.") },
      { question: bi("Why does Gradle fail with “Unsupported class file major version 67” and how do you fix it?", "لماذا يفشل Gradle برسالة «Unsupported class file major version 67» وكيف تصلحه؟"), answer: bi("The message means Gradle is running on Java 23 (class file 67) while the Android Gradle Plugin and React Native version in the project were tested with an earlier JDK, typically 17. Install or point JAVA_HOME to the supported JDK, often Android Studio's embedded JBR, and reopen the terminal so Gradle picks it up.", "تعني الرسالة أن Gradle يعمل على Java 23 (ملف صنف 67) بينما جُرّبت إضافة Android Gradle ونسخة React Native في المشروع مع JDK أقدم غالباً 17. ثبّت JDK المدعوم أو وجّه JAVA_HOME إليه، وغالباً هو JBR المضمّن في Android Studio، وأعد فتح الطرفية ليلتقطه Gradle.") },
    ],
    summary: [
      bi("Android Studio manages the SDK; install Build-Tools, Platform-Tools, Emulator and a system image.", "يدير Android Studio حزمة SDK؛ ثبّت Build-Tools وPlatform-Tools وEmulator وصورة نظام."),
      bi("Set ANDROID_HOME to the SDK root and put platform-tools and emulator on PATH.", "اضبط ANDROID_HOME على جذر SDK وضع platform-tools وemulator في PATH."),
      bi("Verify with adb --version, emulator -list-avds and java -version before running the app.", "تحقق بـ adb --version وemulator -list-avds وjava -version قبل تشغيل التطبيق."),
      bi("Use Expo Go for JavaScript lessons; create a development build when native modules are added.", "استخدم Expo Go لدروس JavaScript وأنشئ نسخة تطوير عند إضافة وحدات أصلية."),
    ],
    mastery: [
      bi("I can name the SDK components and explain what each one does.", "أستطيع تسمية مكوّنات SDK وشرح وظيفة كل منها."),
      bi("I configured ANDROID_HOME and PATH and verified adb/emulator in a fresh terminal.", "ضبطت ANDROID_HOME وPATH وتحققت من adb/emulator في طرفية جديدة."),
      bi("I created and booted an AVD and opened my Expo project in Expo Go on it.", "أنشأت AVD وأقلعته وفتحت مشروع Expo في Expo Go عليه."),
      bi("I can diagnose PATH, JDK mismatch and Expo Go native-module limits.", "أستطيع تشخيص PATH وتعارض JDK وحدود Expo Go مع الوحدات الأصلية."),
    ],
  },
};
