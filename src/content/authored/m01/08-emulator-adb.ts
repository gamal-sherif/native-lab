import { bi, type AuthoredLesson } from "../types";

export const emulatorAdb: AuthoredLesson = {
  id: "m01-v3-03",
  moduleId: "m01",
  demo: "emulatorAdb",
  cover: "adb",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Your React Native code runs on an Android device or emulator, and adb (Android Debug Bridge) is the cable between your computer and that device. It installs apps, forwards ports, prints system logs and tells you whether Android actually sees the phone.`,
      `يعمل كود React Native على جهاز Android أو محاكي، وadb (جسر تصحيح Android) هو الكابل بين حاسوبك وذلك الجهاز. يثبّت التطبيقات ويمرّر المنافذ ويطبع سجلات النظام ويخبرك هل يرى Android الهاتف فعلاً.`,
    ),
    why: bi(
      `“It works in Expo Go but not on my phone” usually starts with adb devices showing nothing or unauthorized. Reading device state and filtering logcat lets you find the real error instead of guessing from a red screen.`,
      `عبارة «يعمل في Expo Go لكن ليس على هاتفي» تبدأ عادةً من adb devices الذي لا يعرض شيئاً أو يعرض unauthorized. قراءة حالة الجهاز وتصفية logcat تتيح لك إيجاد الخطأ الحقيقي بدلاً من التخمين من الشاشة الحمراء.`,
    ),
    useCases: [
      { title: bi("Running on a real phone", "التشغيل على هاتف حقيقي"), detail: bi("Connect over USB, authorize debugging and run the app exactly as users will.", "اتصل عبر USB وسمح بالتصحيح وشغّل التطبيق كما سيستخدمه المستخدمون.") },
      { title: bi("Reading crash logs", "قراءة سجلات الأعطال"), detail: bi("adb logcat shows native and JavaScript errors even when the app closes immediately.", "يعرض adb logcat أخطاء الكود الأصلي وJavaScript حتى عندما يُغلق التطبيق فوراً.") },
      { title: bi("Emulator testing", "الاختبار على المحاكي"), detail: bi("Launch virtual devices from the command line for repeatable device tests.", "شغّل أجهزة افتراضية من الطرفية لاختبارات أجهزة قابلة للتكرار.") },
    ],
    prerequisites: [
      bi("Android Studio, platform-tools and an AVD are installed.", "تم تثبيت Android Studio وplatform-tools وجهاز AVD."),
      bi("adb --version works in a new terminal.", "يعمل adb --version في طرفية جديدة."),
    ],
    objectives: [
      bi("Start an emulator from the command line and inspect connected devices with adb devices.", "شغّل محاكياً من الطرفية وافحص الأجهزة الموصولة عبر adb devices."),
      bi("Explain device and unauthorized states and fix a phone that does not appear.", "اشرح حالتي device وunauthorized وأصلح هاتفاً لا يظهر."),
      bi("Use adb logcat filters to find a JavaScript or Android error.", "استخدم مرشحات adb logcat لإيجاد خطأ JavaScript أو Android."),
    ],
    outcomes: [
      bi("adb devices lists at least one target in the device state.", "يعرض adb devices هدفاً واحداً على الأقل في حالة device."),
      bi("You captured a filtered logcat excerpt containing an error line.", "التقطت مقتطف logcat مفلتراً يحتوي سطر خطأ."),
      bi("You can explain how Metro reaches a physical device over adb reverse.", "تستطيع شرح كيف يصل Metro إلى هاتف حقيقي عبر adb reverse."),
    ],
  },
  concept: {
    intro: bi(
      `Two programs do most of the daily work: the emulator (a virtual Android phone) and adb (the command-line bridge to every connected Android device). Both are installed with the Android SDK you set up in the previous lesson.`,
      `يقوم برنامجان بمعظم العمل اليومي: المحاكي (هاتف Android افتراضي) وadb (جسر الطرفية إلى كل جهاز Android موصول). يُثبَّت كلاهما مع Android SDK الذي أعددته في الدرس السابق.`,
    ),
    sections: [
      {
        id: "avd",
        heading: bi("Virtual devices and the emulator command", "الأجهزة الافتراضية وأمر emulator"),
        body: [
          bi(
            `An Android Virtual Device (AVD) is a configuration that pairs a phone profile (Pixel, tablet, foldable), an Android system image and hardware settings. Create AVDs in Android Studio's Device Manager or with avdmanager. Each AVD has a name such as Pixel_8_API_35.`,
            `جهاز Android الافتراضي (AVD) إعداد يزاوج ملف هاتف (Pixel أو جهاز لوحي أو قابل للطي) مع صورة نظام Android وإعدادات عتاد. أنشئ أجهزة AVD في Device Manager في Android Studio أو عبر avdmanager. ولكل جهاز اسم مثل Pixel_8_API_35.`,
          ),
          bi(
            `emulator -list-avds prints installed names. emulator -avd Pixel_8_API_35 starts one. Snapshots save a booted state so later starts are fast, while -no-snapshot-load performs a cold boot when you suspect stale state. Keep the emulator window open while you run adb commands; it appears as device serial emulator-5554.`,
            `يطبع emulator -list-avds الأسماء المثبتة. ويشغّل emulator -avd Pixel_8_API_35 أحدها. تحفظ اللقطات حالة الإقلاع لتكون البدايات التالية سريعة، mentre يجري -no-snapshot-load إقلاعاً بارداً عند الشك في حالة قديمة. أبقِ نافذة المحاكي مفتوحة أثناء تشغيل أوامر adb؛ فهو يظهر بمعرّف جهاز emulator-5554.`,
          ),
        ],
        code: [
          { label: "Command Prompt", language: "text", code: `emulator -list-avds
# Pixel_8_API_35
emulator -avd Pixel_8_API_35
# leave this terminal running; open a second terminal for adb commands` },
        ],
      },
      {
        id: "adb-devices",
        heading: bi("adb devices and the three states", "adb devices والحالات الثلاث"),
        body: [
          bi(
            `adb devices lists every emulator and USB phone adb can see. The state after the serial number tells the story: device means ready and authorized, unauthorized means the phone is waiting for you to accept the RSA debugging prompt, offline means adb sees the device but cannot communicate yet, and no line at all means USB debugging is off, the cable is charge-only, or the driver/permissions are missing.`,
            `يعرض adb devices كل محاكٍ وهاتف USB يراه adb. تخبرك الحالة بعد الرقم التسلسلي بالقصة: device تعني جاهزاً ومصرّحاً، وunauthorized تعني أن الهاتف ينتظر قبولك مطالبة RSA للتصحيح، وoffline تعني أن adb يرى الجهاز لكنه لا يستطيع التواصل بعد، وغياب السطر كلياً يعني أن تصحيح USB مغلق أو الكابل للشحن فقط أو أن التعريف/الصلاحيات مفقودة.`,
          ),
          bi(
            `On a physical phone open Settings → About phone and tap Build number seven times to unlock Developer options, then enable USB debugging in Developer options. When you connect, a dialog titled “Allow USB debugging?” appears on the phone; tick “Always allow from this computer” and tap Allow. Use a data cable and set the USB mode to File transfer if charging-only is selected.`,
            `على الهاتف الحقيقي افتح الإعدادات ← حول الهاتف وانقر رقم الإصدار سبع مرات لفتح خيارات المطور، ثم فعّل تصحيح USB في خيارات المطور. عند التوصيل تظهر على الهاتف نافذة «السماح بتصحيح USB؟»؛ حدّد «السماح دائماً من هذا الحاسوب» وانقر السماح. استخدم كابل بيانات واضبط وضع USB على نقل الملفات إذا كان الشحن فقط محدداً.`,
          ),
        ],
        table: {
          headers: [bi("adb devices output", "مخرجات adb devices"), bi("Meaning and next step", "المعنى والخطوة التالية")],
          rows: [
            [bi("emulator-5554   device", "emulator-5554   device"), bi("Emulator booted and ready.", "المحاكي أقلع وجاهز.")],
            [bi("R5CT1234   device", "R5CT1234   device"), bi("Physical phone authorized; ready for install/logcat.", "هاتف حقيقي مصرّح به؛ جاهز للتثبيت وlogcat.")],
            [bi("R5CT1234   unauthorized", "R5CT1234   unauthorized"), bi("Accept the RSA prompt on the phone, then run adb devices again.", "اقبل مطالبة RSA على الهاتف ثم شغّل adb devices مجدداً.")],
            [bi("R5CT1234   offline", "R5CT1234   offline"), bi("Reconnect the cable, toggle USB debugging, or run adb kill-server; adb start-server.", "أعد توصيل الكابل أو بدّل تصحيح USB أو شغّل adb kill-server; adb start-server.")],
            [bi("(no device lines)", "(لا أسطر أجهزة)"), bi("Check cable/mode, USB debugging, drivers and whether the emulator is running.", "تحقق من الكابل/الوضع وتصحيح USB والتعريفات وتشغيل المحاكي.")],
          ],
        },
        code: [
          { label: "Command Prompt", language: "text", code: `adb devices
# List of devices attached
# emulator-5554    device
adb -s emulator-5554 shell getprop ro.build.version.release
# 15
adb kill-server
adb start-server` },
        ],
        callout: {
          tone: "warning",
          title: bi("Multiple devices need -s", "الأجهزة المتعددة تتطلب -s"),
          body: bi(
            "If both an emulator and a phone are connected, commands such as adb install or adb logcat fail with “more than one device/emulator”. Target one explicitly with adb -s <serial> … or set ANDROID_SERIAL.",
            "إذا كان المحاكي والهاتف موصولين معاً فشلت أوامر مثل adb install أو adb logcat برسالة «more than one device/emulator». استهدف واحداً صراحة عبر adb -s <serial> … أو اضبط ANDROID_SERIAL.",
          ),
        },
      },
      {
        id: "logcat",
        heading: bi("Reading logcat and forwarding ports", "قراءة logcat وتمرير المنافذ"),
        body: [
          bi(
            `logcat is Android's live system log. It is noisy because every app and service writes to it, so filter by tag and level. adb logcat *:E shows only errors; adb logcat ReactNativeJS:V *:S shows verbose JavaScript logs from React Native and silences everything else. Press Ctrl+C to stop the stream.`,
            `logcat سجل نظام Android الحي. إنه مزعج لأن كل تطبيق وخدمة يكتبان فيه، لذا رشّح حسب الوسم والمستوى. يعرض adb logcat *:E الأخطاء فقط؛ ويعرض adb logcat ReactNativeJS:V *:S سجلات JavaScript المطوّلة من React Native ويكتم كل شيء آخر. اضغط Ctrl+C لإيقاف البث.`,
          ),
          bi(
            `A physical phone cannot reach your computer's localhost by default. When Metro runs on port 8081, adb reverse tcp:8081 tcp:8081 makes the phone's localhost:8081 tunnel to your computer. Expo usually sets this up automatically in development builds; when a phone shows a network error but the emulator works, check adb reverse --list.`,
            `لا يستطيع الهاتف الحقيقي الوصول إلى localhost في حاسوبك افتراضياً. عندما يعمل Metro على المنفذ 8081 فإن adb reverse tcp:8081 tcp:8081 يجعل localhost:8081 في الهاتف نفقاً إلى حاسوبك. يضبط Expo ذلك تلقائياً عادةً في نسخ التطوير؛ وعندما يعرض الهاتف خطأ شبكة بينما يعمل المحاكي فافحص adb reverse --list.`,
          ),
        ],
        code: [
          { label: "Command Prompt", language: "text", code: `adb logcat *:E
adb logcat ReactNativeJS:V *:S
adb reverse tcp:8081 tcp:8081
adb reverse --list
adb install path/to/app-debug.apk` },
        ],
      },
    ],
    mentalModel: {
      title: bi("Walkie-talkie with a switchboard", "جهاز اتصال لاسلكي مع لوحة تحويل"),
      body: bi(
        `adb is the switchboard. Each device has a serial number and a line state (device, unauthorized, offline). The emulator is simply one caller with serial emulator-5554. logcat is the speaker that plays every announcement from Android; filters choose which channels you listen to.`,
        `adb هو لوحة التحويل. لكل جهاز رقم تسلسلي وحالة خط (device أو unauthorized أو offline). والمحاكي مجرد متصل بمعرّف emulator-5554. أما logcat فهو السماعة التي تبث كل إعلانات Android؛ والمرشحات تختار القنوات التي تسمعها.`,
      ),
    },
    check: {
      prompt: bi("adb devices prints “R5CT1234 unauthorized”. What should you do next?", "يطبع adb devices السطر «R5CT1234 unauthorized». ماذا تفعل بعد ذلك؟"),
      options: [
        { text: bi("Unlock the phone, accept the “Allow USB debugging?” prompt and run adb devices again.", "افتح قفل الهاتف واقبل مطالبة «Allow USB debugging?» ثم شغّل adb devices مجدداً."), correct: true, feedback: bi("Correct. The phone has debugging enabled but has not trusted this computer's RSA key yet.", "صحيح. تصحيح USB مفعّل على الهاتف لكنه لم يثق بمفتاح RSA لهذا الحاسوب بعد.") },
        { text: bi("Reinstall Node.js.", "أعد تثبيت Node.js."), feedback: bi("Incorrect. Node.js is unrelated to adb authorization.", "غير صحيح. لا علاقة لـ Node.js بتصريح adb.") },
        { text: bi("Run adb install immediately; unauthorized devices accept installs.", "شغّل adb install فوراً؛ فالأجهزة غير المصرّح بها تقبل التثبيت."), feedback: bi("Incorrect. Unauthorized devices reject adb commands until the prompt is accepted.", "غير صحيح. ترفض الأجهزة غير المصرّح بها أوامر adb حتى تُقبل المطالبة.") },
        { text: bi("Delete the AVD and create a new one.", "احذف AVD وأنشئ واحداً جديداً."), feedback: bi("Incorrect. This is a physical-phone authorization issue, not an emulator image problem.", "غير صحيح. هذه مشكلة تصريح هاتف حقيقي لا مشكلة صورة محاكي.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("You will start an emulator, inspect devices, walk through a physical phone authorization and capture a filtered log. The simulator on the right lets you flip emulator/USB/RSA switches and watch the device list react.", "ستشغّل محاكياً وتفحص الأجهزة وتمرّ بتصريح هاتف حقيقي وتلتقط سجلاً مفلتراً. يتيح لك المحاكي على اليمين تبديل مفاتيح المحاكي وUSB وRSA ومشاهدة قائمة الأجهزة تتفاعل."),
    steps: [
      { id: "start-emulator", title: bi("Start an emulator and confirm it is attached", "شغّل المحاكي وتأكد من اتصاله"), goal: bi("Get a virtual device into the device state.", "اجعل جهازاً افتراضياً في حالة device."), explanation: [bi("Run emulator -list-avds to find an installed name, then emulator -avd <name> in one terminal. In a second terminal run adb devices after the Android home screen appears. emulator-5554 device means it is ready.", "شغّل emulator -list-avds لإيجاد اسم مثبت ثم emulator -avd <name> في طرفية. وفي طرفية ثانية شغّل adb devices بعد ظهور شاشة Android الرئيسية. ظهور emulator-5554 device يعني أنه جاهز.")], code: [{ label: "Command Prompt 2", language: "text", code: `adb devices\n# List of devices attached\n# emulator-5554\tdevice` }], expected: bi("One emulator line in the device state.", "سطر محاكٍ واحد في حالة device."), verify: bi("Run adb -s emulator-5554 shell echo ready; it prints ready.", "شغّل adb -s emulator-5554 shell echo ready؛ يطبع ready.") },
      { id: "connect-phone", title: bi("Connect a physical phone and authorize it", "وصّل هاتفاً حقيقياً وصرّح له"), goal: bi("Move a phone from no device or unauthorized to device.", "انقل الهاتف من لا جهاز أو unauthorized إلى device."), explanation: [bi("Enable Developer options and USB debugging on the phone, connect a data cable and accept the RSA prompt on the phone. Run adb devices; the phone should appear as device with its serial number. If it stays unauthorized, unplug and replug after accepting the prompt.", "فعّل خيارات المطور وتصحيح USB على الهاتف ووصّل كابل بيانات واقبل مطالبة RSA على الهاتف. شغّل adb devices؛ يجب أن يظهر الهاتف كـ device برقمه التسلسلي. وإذا بقي unauthorized فافصل الكابل وأعد توصيله بعد قبول المطالبة."), bi("If both emulator and phone are connected, every later command needs -s <serial>. Practice targeting the phone specifically.", "إذا كان المحاكي والهاتف موصولين معاً فكل أمر لاحق يحتاج -s <serial>. تدرّب على استهداف الهاتف تحديداً.")], code: [{ label: "Command Prompt", language: "text", code: `adb devices\n# emulator-5554\tdevice\n# R5CT1234\tdevice\nadb -s R5CT1234 shell getprop ro.product.model` }], expected: bi("Both targets show device; the targeted command returns the phone model.", "يظهر الهدفان بحالة device ويعيد الأمر الموجه اسم طراز الهاتف."), verify: bi("Run adb devices again after reconnecting: the phone line must read device, not unauthorized or offline.", "أعد تشغيل adb devices بعد إعادة التوصيل: يجب أن يقرأ سطر الهاتف device لا unauthorized أو offline."), troubleshoot: [{ problem: bi("Phone shows as unauthorized after tapping Allow", "يظهر الهاتف unauthorized بعد النقر على السماح"), fix: bi("Revoke USB debugging authorizations in Developer options, replug the cable and accept the new prompt; also try adb kill-server; adb start-server.", "ألغِ تصاريح تصحيح USB في خيارات المطور وأعد توصيل الكابل واقبل المطالبة الجديدة؛ وجرّب أيضاً adb kill-server; adb start-server.") }, { problem: bi("Phone is not listed at all", "الهاتف غير مدرج إطلاقاً"), fix: bi("Check USB mode is File transfer, try another data cable, install the OEM USB driver on Windows and confirm USB debugging is enabled.", "تحقق من أن وضع USB نقل الملفات وجرّب كابل بيانات آخر وثبّت تعريف USB للشركة على Windows وتأكد من تفعيل تصحيح USB.") }] },
      { id: "logcat", title: bi("Capture a filtered error log", "التقط سجلاً مفلتراً للأخطاء"), goal: bi("Use logcat to find a real error without drowning in noise.", "استخدم logcat لإيجاد خطأ حقيقي دون الغرق في الضجيج."), explanation: [bi("Run adb logcat ReactNativeJS:V *:S, trigger something in your app and read the JavaScript lines. Then run adb logcat *:E to see native and system errors. Copy one error line with its tag and message into your notes.", "شغّل adb logcat ReactNativeJS:V *:S وأحدث شيئاً في تطبيقك واقرأ أسطر JavaScript. ثم شغّل adb logcat *:E لرؤية أخطاء الكود الأصلي والنظام. انسخ سطر خطأ واحداً بوسمه ورسالته إلى ملاحظاتك.")], code: [{ label: "Command Prompt", language: "text", code: `adb -s emulator-5554 logcat ReactNativeJS:V *:S\n# Ctrl+C to stop\nadb -s emulator-5554 logcat *:E` }], expected: bi("A short excerpt containing at least one readable error or JS log line.", "مقتطف قصير يحتوي سطر خطأ أو سجل JS مقروءاً واحداً على الأقل."), verify: bi("You can name the tag (for example ReactNativeJS or AndroidRuntime) and the message you copied.", "تستطيع تسمية الوسم (مثل ReactNativeJS أو AndroidRuntime) والرسالة التي نسختها.") },
      { id: "reverse", title: bi("Check Metro port forwarding", "افحص تمرير منفذ Metro"), goal: bi("Verify that a physical phone can reach the dev server.", "تأكد من قدرة الهاتف الحقيقي على الوصول إلى خادم التطوير."), explanation: [bi("With Metro running on port 8081, run adb reverse --list. If there is no entry for tcp:8081, run adb reverse tcp:8081 tcp:8081. Then reload the app on the phone and confirm the bundle loads.", "بينما يعمل Metro على المنفذ 8081 شغّل adb reverse --list. إذا لم يوجد مدخل لـ tcp:8081 فشغّل adb reverse tcp:8081 tcp:8081. ثم أعد تحميل التطبيق على الهاتف وتأكد من تحميل الحزمة.")], code: [{ label: "Command Prompt", language: "text", code: `adb reverse tcp:8081 tcp:8081\nadb reverse --list\n# (reverse) tcp:8081 tcp:8081` }], expected: bi("adb reverse --list shows tcp:8081 mapped to tcp:8081 for the connected device.", "يعرض adb reverse --list المنفذ tcp:8081 مربوطاً بـ tcp:8081 للجهاز الموصول."), verify: bi("Reload the app on the phone with r in the Expo terminal; the bundle loads without a network error.", "أعد تحميل التطبيق على الهاتف بالضغط على r في طرفية Expo؛ تُحمَّل الحزمة دون خطأ شبكة.") },
    ],
    finalResult: bi("You can launch emulators, bring physical phones to the device state, target one target with -s, read filtered logcat and confirm port forwarding.", "تستطيع تشغيل المحاكيات وإيصال الهواتف الحقيقية إلى حالة device واستهداف جهاز واحد بـ -s وقراءة logcat المفلتر وتأكيد تمرير المنافذ."),
  },
  pitfalls: {
    intro: bi("Device detection failures have a small set of causes. Match the exact state before changing drivers or reinstalling tools.", "لأعطال اكتشاف الأجهزة أسباب قليلة. طابق الحالة الدقيقة قبل تغيير التعريفات أو إعادة تثبيت الأدوات."),
    items: [
      { id: "pitfall-unauthorized", title: bi("Ignoring the unauthorized state", "تجاهل حالة unauthorized"), wrong: { label: "Command Prompt", language: "text", code: `adb devices\n# R5CT1234\tunauthorized\nadb install app-debug.apk\n# error: device unauthorized`, explanation: bi("The phone cannot be controlled until the RSA prompt is accepted.", "لا يمكن التحكم بالهاتف حتى تُقبل مطالبة RSA.") }, why: bi("USB debugging may be enabled, but adb still needs the phone's owner to trust this computer's key. The prompt only appears after unlocking the phone and reconnecting.", "قد يكون تصحيح USB مفعلاً، لكن adb ما زال يحتاج إلى ثقة مالك الهاتف بمفتاح هذا الحاسوب. لا تظهر المطالبة إلا بعد فتح قفل الهاتف وإعادة التوصيل."), error: "error: device unauthorized. Please check the confirmation dialog on your device.", fix: { label: "Command Prompt", language: "text", code: `# unlock the phone, accept "Allow USB debugging?"\nadb kill-server\nadb start-server\nadb devices` }, fixExplanation: bi("Unlock the phone, accept the RSA prompt (tick Always allow), then restart adb and confirm the state is device.", "افتح قفل الهاتف واقبل مطالبة RSA (حدّد السماح دائماً) ثم أعد تشغيل adb وتأكد من أن الحالة device.") },
      { id: "pitfall-multiple-devices", title: bi("Running adb with two devices attached", "تشغيل adb وجهازان موصولان"), wrong: { label: "Command Prompt", language: "text", code: `adb install app-debug.apk\n# adb: error: failed to get feature set: more than one device/emulator`, explanation: bi("An emulator and a phone are both connected, so adb cannot guess which one you mean.", "المحاكي والهاتف موصولان معاً فلا يستطيع adb تخمين أي منهما تقصد.") }, why: bi("Every adb command that targets a device requires a single target. With two serials listed, adb refuses to choose for you.", "كل أمر adb يستهدف جهازاً يتطلب هدفاً واحداً. ومع وجود رقمين تسلسليين يرفض adb الاختيار نيابة عنك."), error: "adb: error: failed to get feature set: more than one device/emulator", fix: { label: "Command Prompt", language: "text", code: `adb devices\nadb -s emulator-5554 install app-debug.apk\n# or target the phone:\nset "ANDROID_SERIAL=R5CT1234"\nadb install app-debug.apk` }, fixExplanation: bi("Pass -s <serial> or set the %ANDROID_SERIAL% environment variable for the current Command Prompt session.", "مرّر -s <serial> أو اضبط متغير البيئة %ANDROID_SERIAL% لجلسة Command Prompt الحالية.") },
      { id: "pitfall-port", title: bi("Assuming localhost works on a physical phone", "افتراض أن localhost يعمل على هاتف حقيقي"), wrong: { label: "Command Prompt", language: "text", code: `# emulator loads fine, physical phone shows:\n# Unable to load script. Make sure you're running Metro...`, explanation: bi("localhost on a USB phone is the phone itself, not your computer.", "localhost على هاتف USB هو الهاتف نفسه لا حاسوبك.") }, why: bi("Metro listens on your computer. The emulator has a built-in host alias, but a physical phone needs adb reverse or a LAN URL to reach it.", "يستمع Metro على حاسوبك. للمحاكي اسم مستعار مدمج للمضيف، لكن الهاتف الحقيقي يحتاج adb reverse أو رابط شبكة محلية للوصول إليه."), error: "Unable to load script. Make sure you're running Metro or that your bundle is packaged correctly.", fix: { label: "Command Prompt", language: "text", code: `adb reverse tcp:8081 tcp:8081\nadb reverse --list\n# then reload the app on the phone` }, fixExplanation: bi("Forward the Metro port to the phone or use a development build; verify with adb reverse --list.", "مرّر منفذ Metro إلى الهاتف أو استخدم نسخة تطوير؛ وتحقق عبر adb reverse --list.") },
    ],
  },
  practice: {
    intro: bi("Capture real device evidence. The simulator demonstrates device states only; it does not install apps or touch real hardware.", "التقط أدلة أجهزة حقيقية. المحاكي يوضح حالات الأجهزة فقط ولا يثبّت تطبيقات أو يلمس عتاداً حقيقياً."),
    tasks: [
      { id: "practice-device-states", kind: "simulator", title: bi("Reproduce three adb device states", "أعد إنتاج ثلاث حالات لجهاز adb"), instructions: [bi("In the simulator, make the emulator show as device, then switch to the physical phone and produce unauthorized, then device, then run logcat.", "في المحاكي اجعل المحاكي يظهر device ثم بدّل إلى الهاتف الحقيقي وأنتج unauthorized ثم device ثم شغّل logcat."), bi("Write a short diagnosis table: state, likely cause and one fix command for each.", "اكتب جدول تشخيص قصيراً: الحالة والسبب المحتمل وأمر إصلاح واحد لكل حالة.")], hints: [bi("The emulator does not need USB debugging or RSA authorization.", "المحاكي لا يحتاج تصحيح USB أو تصريح RSA."), bi("For the phone, USB debugging must be on before the RSA prompt can appear.", "للهاتف يجب تفعيل تصحيح USB قبل ظهور مطالبة RSA.")], solution: { label: "Diagnosis table", language: "text", code: `unauthorized -> RSA prompt not accepted -> unlock phone, accept prompt, adb kill-server; adb start-server
offline      -> stale connection        -> replug cable, adb reconnect offline
no entry     -> USB debugging off / charge-only cable / driver -> enable debugging, data cable, OEM driver` }, expected: bi("A table covering state, cause and fix, plus the simulator in device state with logcat output.", "جدول يغطي الحالة والسبب والإصلاح مع المحاكي في حالة device ومخرجات logcat."), verify: bi("Every simulator mission item is ticked and your table has no guesswork.", "كل عناصر مهام المحاكي محددة ولا يحتوي جدولك على تخمين.") },
      { id: "practice-real-logcat", kind: "command", title: bi("Capture a real logcat excerpt from your device", "التقط مقتطف logcat حقيقياً من جهازك"), instructions: [bi("Connect an emulator or authorized phone, run adb devices and record the exact serial and state.", "وصّل محاكياً أو هاتفاً مصرّحاً وشغّل adb devices وسجّل الرقم التسلسلي والحالة بدقة."), bi("Start adb -s <serial> logcat ReactNativeJS:V *:S, interact with your Expo app, trigger an error if possible (or a console.log), then save 5 lines and explain one.", "شغّل adb -s <serial> logcat ReactNativeJS:V *:S وتفاعل مع تطبيق Expo وأحدث خطأ إن أمكن (أو console.log) ثم احفظ 5 أسطر واشرح سطراً واحداً.")], hints: [bi("Press Ctrl+C to stop logcat after capturing enough lines.", "اضغط Ctrl+C لإيقاف logcat بعد التقاط أسطر كافية."), bi("If a physical phone cannot load the bundle, run adb reverse tcp:8081 tcp:8081 first.", "إذا لم يستطع الهاتف الحقيقي تحميل الحزمة فشغّل adb reverse tcp:8081 tcp:8081 أولاً.")], solution: { label: "Command Prompt", language: "text", code: `adb devices\nadb -s emulator-5554 logcat ReactNativeJS:V *:S\n# interact with the app, then Ctrl+C\nadb -s emulator-5554 shell getprop ro.build.version.release` }, expected: bi("A saved excerpt with the device serial, log lines and your one-line explanation.", "مقتطف محفوظ فيه الرقم التسلسلي وأسطر السجل وشرحك من سطر واحد."), verify: bi("Another student can identify which device produced the excerpt and what event each line describes.", "يستطيع طالب آخر تحديد الجهاز الذي أنتج المقتطف وما الحدث الذي يصفه كل سطر.") },
    ],
    rubricIntro: bi("Attach your diagnosis table and real logcat excerpt, then tick the rubric below.", "أرفق جدول التشخيص ومقتطف logcat الحقيقي ثم حدّد معايير أدناه."),
  },
  review: {
    quiz: [
      { id: "quiz-states", kind: "mcq", prompt: bi("What does the unauthorized state mean in adb devices?", "ماذا تعني حالة unauthorized في adb devices؟"), options: [{ text: bi("USB debugging is on but the phone has not accepted this computer's RSA key.", "تصحيح USB مفعّل لكن الهاتف لم يقبل مفتاح RSA لهذا الحاسوب."), correct: true, feedback: bi("Correct. Unlock the phone, accept the prompt and re-check.", "صحيح. افتح قفل الهاتف واقبل المطالبة وأعد الفحص.") }, { text: bi("The app has no Android permissions.", "التطبيق لا يملك صلاحيات Android."), feedback: bi("Incorrect. App runtime permissions are separate from adb host authorization.", "غير صحيح. صلاحيات التطبيق وقت التشغيل منفصلة عن تصريح مضيف adb.") }, { text: bi("The emulator image is corrupted.", "صورة المحاكي تالفة."), feedback: bi("Incorrect. Emulators normally show as device without RSA prompts; unauthorized refers to a host key prompt.", "غير صحيح. عادةً يظهر المحاكي device دون مطالبة RSA؛ وunauthorized تشير إلى مطالبة مفتاح المضيف.") }, { text: bi("The phone is offline and must be restarted.", "الهاتف غير متصل ويجب إعادة تشغيله."), feedback: bi("Incorrect. Offline is a different state; unauthorized means adb sees the phone but lacks trust.", "غير صحيح. offline حالة مختلفة؛ وunauthorized تعني أن adb يرى الهاتف لكنه يفتقر إلى الثقة.") }] },
      { id: "quiz-logcat", kind: "code-reading", prompt: bi("Which command shows only React Native JavaScript logs and hides everything else?", "أي أمر يعرض سجلات JavaScript الخاصة بـ React Native فقط ويخفي كل شيء آخر؟"), options: [{ text: bi("adb logcat ReactNativeJS:V *:S", "adb logcat ReactNativeJS:V *:S"), correct: true, feedback: bi("Correct. ReactNativeJS:V enables verbose logs for that tag and *:S silences all other tags.", "صحيح. تفعّل ReactNativeJS:V السجلات المطولة لذلك الوسم ويكتم *:S كل الوسوم الأخرى.") }, { text: bi("adb logcat *:E", "adb logcat *:E"), feedback: bi("Incorrect. That shows errors from every tag, not just React Native JavaScript.", "غير صحيح. يعرض الأخطاء من كل الوسوم لا JavaScript في React Native فقط.") }, { text: bi("adb reverse --list", "adb reverse --list"), feedback: bi("Incorrect. That lists port forwarding rules, not logs.", "غير صحيح. يعرض قواعد تمرير المنافذ لا السجلات.") }, { text: bi("adb devices -l", "adb devices -l"), feedback: bi("Incorrect. That lists connected devices with product details.", "غير صحيح. يعرض الأجهزة الموصولة بتفاصيل المنتج.") }] },
      { id: "quiz-reverse", kind: "mcq", prompt: bi("An emulator loads the app but a USB phone shows a Metro connection error. What do you run?", "يحمل المحاكي التطبيق بينما يعرض هاتف USB خطأ اتصال Metro. ماذا تشغّل؟"), options: [{ text: bi("adb reverse tcp:8081 tcp:8081", "adb reverse tcp:8081 tcp:8081"), correct: true, feedback: bi("Correct. It tunnels the phone's localhost:8081 to the computer's Metro server.", "صحيح. ينفق localhost:8081 في الهاتف إلى خادم Metro في الحاسوب.") }, { text: bi("adb logcat *:E", "adb logcat *:E"), feedback: bi("Incorrect. logcat only reads logs; it does not forward ports.", "غير صحيح. logcat يقرأ السجلات فقط ولا يمرّر المنافذ.") }, { text: bi("emulator -list-avds", "emulator -list-avds"), feedback: bi("Incorrect. That lists AVDs on the computer.", "غير صحيح. يعرض أجهزة AVD على الحاسوب.") }, { text: bi("npm ci", "npm ci"), feedback: bi("Incorrect. Reinstalling packages does not fix phone-to-computer networking.", "غير صحيح. إعادة تثبيت الحزم لا تصلح شبكة الهاتف إلى الحاسوب.") }] },
    ],
    interview: [
      { question: bi("Describe how you would debug an Android phone that never appears in adb devices.", "اشرح كيف تشخّص هاتف Android لا يظهر أبداً في adb devices."), answer: bi("Confirm the cable is a data cable and USB mode is File transfer, unlock the phone, enable Developer options and USB debugging, then reconnect and watch for the RSA prompt. On Windows install the OEM USB driver. Try another USB port and run adb kill-server; adb start-server.", "تأكد أن الكابل كابل بيانات ووضع USB نقل الملفات وافتح قفل الهاتف وفعّل خيارات المطور وتصحيح USB ثم أعد التوصيل وراقب مطالبة RSA. على Windows ثبّت تعريف USB للشركة. جرّب منفذ USB آخر وشغّل adb kill-server; adb start-server.") },
      { question: bi("What is the difference between emulator-5554 and a real phone serial, and when do you need -s?", "ما الفرق بين emulator-5554 ورقم الهاتف الحقيقي ومتى تحتاج -s؟"), answer: bi("emulator-5554 is the default serial assigned to the first running Android emulator; a real phone reports its hardware serial such as R5CT1234. When more than one target is attached, adb commands fail with “more than one device/emulator”, so you pass -s <serial> or set ANDROID_SERIAL to choose the target.", "emulator-5554 هو الرقم التسلسلي الافتراضي لأول محاكي Android يعمل؛ والهاتف الحقيقي يبلّغ رقمه التسلسلي العتادي مثل R5CT1234. عند توصيل أكثر من هدف تفشل أوامر adb برسالة «more than one device/emulator» لذا تمرّر -s <serial> أو تضبط ANDROID_SERIAL لاختيار الهدف.") },
    ],
    summary: [
      bi("AVDs are named virtual devices; manage or start them with emulator -list-avds and emulator -avd <name>.", "أجهزة AVD أجهزة افتراضية مسماة؛ أدِرها أو شغّلها بـ emulator -list-avds وemulator -avd <name>."),
      bi("adb devices states: device is ready, unauthorized needs RSA acceptance, offline needs reconnection.", "حالات adb devices: device جاهز، وunauthorized يحتاج قبول RSA، وoffline يحتاج إعادة توصيل."),
      bi("Target one of several devices with adb -s <serial>; filter logs with adb logcat ReactNativeJS:V *:S or *:E.", "استهدف جهازاً واحداً بين عدة أجهزة عبر adb -s <serial>؛ ورشّح السجلات بـ adb logcat ReactNativeJS:V *:S أو *:E."),
      bi("Physical devices reach Metro through adb reverse tcp:8081 tcp:8081; verify with adb reverse --list.", "تصل الأجهزة الحقيقية إلى Metro عبر adb reverse tcp:8081 tcp:8081؛ وتحقّق بـ adb reverse --list."),
    ],
    mastery: [
      bi("I started an emulator and confirmed it as device in adb devices.", "شغّلت محاكياً وأكدت ظهوره device في adb devices."),
      bi("I connected a physical phone, accepted the RSA prompt and targeted it with -s.", "وصّلت هاتفاً حقيقياً وقبلت مطالبة RSA واستهدفته بـ -s."),
      bi("I captured and explained a filtered logcat excerpt from a real device.", "التقطت مقتطف logcat مفلتراً من جهاز حقيقي وشرحته."),
      bi("I can explain unauthorized, offline, no-device and port forwarding failures.", "أستطيع شرح أعطال unauthorized وoffline وعدم الظهور وتمرير المنافذ."),
    ],
  },
};
