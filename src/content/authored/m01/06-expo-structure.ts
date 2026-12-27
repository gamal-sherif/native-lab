import { bi, type AuthoredLesson } from "../types";

export const expoProjectStructure: AuthoredLesson = {
  id: "m01-l03",
  moduleId: "m01",
  demo: "expoStructure",
  cover: "folderTree",
  qualityVerified: true,
  overview: {
    hook: bi(
      `An Expo project looks like a normal folder full of files, but the file names inside app/ are actually your app's screen addresses. Rename one file and a route changes; add one file and a new screen exists.`,
      `يبدو مشروع Expo كمجلد عادي مليء بالملفات، لكن أسماء الملفات داخل app/ هي في الحقيقة عناوين شاشات تطبيقك. أعد تسمية ملف فيتغير مسار؛ وأضف ملفاً فتظهر شاشة جديدة.`,
    ),
    why: bi(
      `React Native apps are not web pages, yet Expo Router borrows the web's best idea: routes are files. Knowing which file controls the entry point, which folder holds routes and where configuration lives stops you from editing the wrong place when a screen does not appear.`,
      `تطبيقات React Native ليست صفحات ويب، لكن Expo Router يستعير أفضل فكرة في الويب: المسارات هي الملفات. معرفة الملف الذي يتحكم في نقطة الدخول والمجلد الذي يحوي المسارات ومكان الإعدادات يمنعك من تعديل المكان الخطأ عندما لا تظهر شاشة.`,
    ),
    useCases: [
      { title: bi("Adding a screen", "إضافة شاشة"), detail: bi("Create app/profile.tsx and Expo Router exposes /profile automatically.", "أنشئ app/profile.tsx فيعرض Expo Router المسار /profile تلقائياً.") },
      { title: bi("Grouping tabs", "تجميع التبويبات"), detail: bi("A folder named (tabs) with its own _layout.tsx creates a bottom tab navigator without adding (tabs) to the URL.", "مجلد باسم (tabs) يحتوي _layout.tsx خاصاً به ينشئ متصفح تبويبات سفلية دون إضافة (tabs) إلى العنوان.") },
      { title: bi("Opening a detail screen", "فتح شاشة تفاصيل"), detail: bi("app/recipe/[id].tsx matches /recipe/42 and reads id with useLocalSearchParams().", "يطابق app/recipe/[id].tsx المسار /recipe/42 ويقرأ id عبر useLocalSearchParams().") },
    ],
    prerequisites: [
      bi("You created an Expo project with npx create-expo-app@latest and installed dependencies.", "أنشأت مشروع Expo عبر npx create-expo-app@latest وثبّتت التبعيات."),
      bi("You can explain what package.json scripts do.", "تستطيع شرح ما تفعله سكربتات package.json."),
    ],
    objectives: [
      bi("Identify the purpose of app/, assets/, components/, app.json, package.json and tsconfig.json.", "حدّد وظيفة app/ وassets/ وcomponents/ وapp.json وpackage.json وtsconfig.json."),
      bi("Map URL routes to files, including nested folders, groups and dynamic segments.", "اربط مسارات URL بالملفات بما فيها المجلدات المتداخلة والمجموعات والمقاطع الديناميكية."),
      bi("Add a route, run the dev server and verify the screen on Android.", "أضف مساراً وشغّل خادم التطوير وتحقق من الشاشة على Android."),
    ],
    outcomes: [
      bi("You can open the right file for the home screen in an Expo Router project.", "تستطيع فتح الملف الصحيح للشاشة الرئيسية في مشروع Expo Router."),
      bi("You can add a static and a dynamic route and navigate to them.", "تستطيع إضافة مسار ثابت وآخر ديناميكي والانتقال إليهما."),
      bi("You can explain the request path from file to Metro to Android screen.", "تستطيع شرح مسار الطلب من الملف إلى Metro إلى شاشة Android."),
    ],
  },
  concept: {
    intro: bi(
      `Expo projects come in two common shapes. Newer projects created with the default template use Expo Router and put screens in an app/ folder. Older or minimal blank templates use a single App.tsx file. The default template is what this course follows; always inspect package.json to see which setup you have.`,
      `تأتي مشاريع Expo في شكلين شائعين. المشاريع الأحدث المنشأة بالقالب الافتراضي تستخدم Expo Router وتضع الشاشات في مجلد app/. أما القوالب الأقدم أو الفارغة فتستخدم ملف App.tsx واحداً. تتبع هذه الدورة القالب الافتراضي؛ وافحص package.json دائماً لتعرف أي إعداد لديك.`,
    ),
    sections: [
      {
        id: "tree",
        heading: bi("The default Expo Router project tree", "شجرة مشروع Expo Router الافتراضي"),
        body: [
          bi(
            `The app/ folder is the routing layer. Every .tsx file inside it becomes a route, and _layout.tsx files wrap the routes around them with navigators, providers and shared headers. A plus-prefixed file such as +not-found.tsx is special and does not become a normal URL.`,
            `مجلد app/ هو طبقة التوجيه. كل ملف .tsx بداخله يصبح مساراً، وتغلّف ملفات _layout.tsx المسارات حولها بمتصفحات ومزوّدات وعناوين مشتركة. والملفات التي تبدأ بعلامة + مثل +not-found.tsx خاصة ولا تصبح عنوان URL عادياً.`,
          ),
          bi(
            `assets/ stores images and fonts, components/ stores reusable UI pieces that are not routes, and constants/ often holds theme values. app.json (or app.config.ts) controls the app name, icon, splash screen, Android package and plugins. package.json's "main" field points to expo-router/entry when the router is used.`,
            `يخزّن assets/ الصور والخطوط، ويخزّن components/ قطع واجهة قابلة لإعادة الاستخدام وليست مسارات، ويحتفظ constants/ غالباً بقيم السمة. ويتحكم app.json (أو app.config.ts) في اسم التطبيق والأيقونة وشاشة البداية وحزمة Android والإضافات. ويشير حقل "main" في package.json إلى expo-router/entry عند استخدام الموجّه.`,
          ),
        ],
        code: [
          {
            label: "Typical default template",
            language: "text",
            code: `recipe-app/
  app/
    _layout.tsx          # root stack / providers
    index.tsx            # "/"
    (tabs)/
      _layout.tsx        # bottom tabs layout
      explore.tsx        # "/explore"
    recipe/
      [id].tsx           # "/recipe/:id"
    +not-found.tsx       # unmatched routes
  assets/
    icon.png
  components/
    RecipeCard.tsx
  constants/
    theme.ts
  app.json               # app name, icon, splash, android config
  package.json           # dependencies and scripts ("main": "expo-router/entry")
  tsconfig.json          # TypeScript settings and path aliases`,
            explanation: bi(
              "Folders in parentheses like (tabs) are route groups: they organise files and layouts without appearing in the URL. Brackets like [id] mark a dynamic segment.",
              "المجلدات بين قوسين مثل (tabs) مجموعات مسارات: تنظّم الملفات والتخطيطات دون الظهور في URL. والأقواس المربعة مثل [id] تدل على مقطع ديناميكي.",
            ),
          },
        ],
      },
      {
        id: "routes",
        heading: bi("How files become routes", "كيف تصبح الملفات مسارات"),
        body: [
          bi(
            `app/index.tsx maps to the root route /. app/about.tsx maps to /about. app/recipe/[id].tsx maps to /recipe/anything and exposes the value as the id parameter. You navigate with the Link component or router.push, not by editing a URL bar because on a phone there is no address bar.`,
            `يطابق app/index.tsx المسار الجذر /. ويطابق app/about.tsx المسار /about. ويطابق app/recipe/[id].tsx المسار /recipe/أي_شيء ويكشف القيمة كمعطى id. تنتقل عبر مكوّن Link أو router.push لا بتحرير شريط العنوان لأن الهاتف لا يحتوي شريط عنوان.`,
          ),
          bi(
            `A _layout.tsx returns a Stack, Tabs or Drawer navigator with Screen children. The root layout wraps every route; a nested layout can add a header or tabs around one folder. If a route renders nothing, first check that its file default-exports a component and that it sits under the right layout.`,
            `يعيد _layout.tsx متصفح Stack أو Tabs أو Drawer مع أبناء Screen. يغلّف التخطيط الجذري كل المسارات؛ ويستطيع تخطيط متداخل إضافة عنوان أو تبويبات حول مجلد واحد. إذا لم يعرض مسار شيئاً فتحقق أولاً من أن ملفه يصدّر مكوّناً تصديراً افتراضياً وأنه يقع تحت التخطيط الصحيح.`,
          ),
        ],
        code: [
          {
            label: "app/index.tsx",
            language: "tsx",
            code: `import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
      <Text>Recipe App</Text>
      <Link href="/recipe/42">Open recipe 42</Link>
    </View>
  );
}`,
          },
          {
            label: "app/recipe/[id].tsx",
            language: "tsx",
            code: `import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function RecipeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text>Recipe number {id}</Text>
    </View>
  );
}`,
            output: "Navigating to /recipe/42 renders “Recipe number 42”.",
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Not every file belongs in app/", "ليست كل الملفات مكانها app/"),
          body: bi(
            "Putting a reusable button in app/ creates a route for it. Keep non-screen components in components/ and import them into app/ files.",
            "وضع زر قابل لإعادة الاستخدام في app/ ينشئ مساراً له. أبقِ المكوّنات غير الشاشية في components/ واستوردها داخل ملفات app/.",
          ),
        },
      },
      {
        id: "dev-flow",
        heading: bi("From files to an Android screen", "من الملفات إلى شاشة Android"),
        body: [
          bi(
            `When you run npx expo start, the Expo CLI starts Metro, a JavaScript bundler. Metro watches your files, follows import statements from the entry point and builds a bundle. The Expo Go app or a development build downloads that bundle and React Native renders your components as real Android views.`,
            `عند تشغيل npx expo start تبدأ Expo CLI برنامج Metro، وهو مجمّع JavaScript. يراقب Metro ملفاتك ويتبع عبارات import من نقطة الدخول ويبني حزمة. وينزّل تطبيق Expo Go أو نسخة التطوير تلك الحزمة فتعرض React Native مكوّناتك كعروض Android حقيقية.`,
          ),
          bi(
            `Editing a file triggers Fast Refresh: Metro rebuilds and the app updates while keeping state where possible. Logs from Metro appear in the terminal; the Android device also receives the bundle over USB or your local network. Press a in the Expo terminal to open Android, r to reload, or m to toggle the developer menu.`,
            `يؤدي تعديل ملف إلى تشغيل Fast Refresh: يعيد Metro البناء ويُحدّث التطبيق مع الحفاظ على الحالة حيث أمكن. تظهر سجلات Metro في الطرفية؛ ويستقبل جهاز Android الحزمة عبر USB أو شبكتك المحلية. اضغط a في طرفية Expo لفتح Android أو r لإعادة التحميل أو m لتبديل قائمة المطور.`,
          ),
        ],
        table: {
          headers: [bi("File or folder", "الملف أو المجلد"), bi("Responsibility", "المسؤولية")],
          rows: [
            [bi("app/", "app/"), bi("File-based routes and layouts rendered on Android.", "مسارات وتخطيطات قائمة على الملفات تُعرض على Android.")],
            [bi("components/", "components/"), bi("Reusable UI pieces imported by route files.", "قطع واجهة قابلة لإعادة الاستخدام تستوردها ملفات المسارات.")],
            [bi("app.json", "app.json"), bi("App name, icon, splash screen, Android package and plugins.", "اسم التطبيق والأيقونة وشاشة البداية وحزمة Android والإضافات.")],
            [bi("package.json", "package.json"), bi("Dependencies, scripts and the entry point (expo-router/entry).", "التبعيات والسكربتات ونقطة الدخول (expo-router/entry).")],
            [bi("tsconfig.json", "tsconfig.json"), bi("TypeScript compiler options and path aliases such as @/.", "خيارات مترجم TypeScript وأسماء المسارات مثل @/.")],
          ],
        },
      },
    ],
    mentalModel: {
      title: bi("A building where folder names are room numbers", "مبنى أسماء مجلداته أرقام غرف"),
      body: bi(
        `app/ is the building directory. Each file is a room; folders are corridors that add to the room number. Files starting with _ or + are building equipment (layouts and special routes), not ordinary rooms.`,
        `مجلد app/ هو دليل المبنى. كل ملف غرفة؛ والمجلدات ممرات تضيف إلى رقم الغرفة. والملفات التي تبدأ بـ _ أو + معدات للمبنى (تخطيطات ومسارات خاصة) لا غرف عادية.`,
      ),
    },
    check: {
      prompt: bi("Which file renders the route /profile in an Expo Router project?", "أي ملف يعرض المسار /profile في مشروع Expo Router؟"),
      options: [
        { text: bi("app/profile.tsx", "app/profile.tsx"), correct: true, feedback: bi("Correct. Files inside app/ define routes, and the file name becomes the URL segment.", "صحيح. تحدد الملفات داخل app/ المسارات ويصبح اسم الملف مقطع URL.") },
        { text: bi("components/Profile.tsx", "components/Profile.tsx"), feedback: bi("Incorrect. Components are reusable UI, not routes.", "غير صحيح. المكوّنات واجهة قابلة لإعادة الاستخدام وليست مسارات.") },
        { text: bi("App.tsx", "App.tsx"), feedback: bi("Incorrect. The default Expo Router template uses app/_layout.tsx as the entry, not a root App.tsx.", "غير صحيح. يستخدم قالب Expo Router الافتراضي app/_layout.tsx كنقطة دخول لا App.tsx جذرياً.") },
        { text: bi("profile.tsx in the project root", "profile.tsx في جذر المشروع"), feedback: bi("Incorrect. Only files under app/ become routes.", "غير صحيح. فقط الملفات تحت app/ تصبح مسارات.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("You will inspect the mobile-lab project you created, trace two route files, add a new screen and verify it on Android. The right-hand explorer is a static illustration of the same tree.", "ستفحص مشروع mobile-lab الذي أنشأته، وتتتبع ملفي مسار، وتضيف شاشة جديدة وتتحقق منها على Android. المستكشف على اليمين رسم توضيحي ثابت للشجرة نفسها."),
    steps: [
      {
        id: "list-tree",
        title: bi("List the project structure", "اعرض هيكل المشروع"),
        goal: bi("Recognise the important folders and configuration files.", "تعرّف على المجلدات المهمة وملفات الإعداد."),
        explanation: [
          bi("From inside mobile-lab run dir, then list app/ with dir app. Do not read every file yet; just locate app/, assets/, package.json, app.json and tsconfig.json.", "من داخل mobile-lab شغّل dir ثم اعرض app/ عبر dir app. لا تقرأ كل ملف بعد؛ فقط حدّد app/ وassets/ وpackage.json وapp.json وtsconfig.json."),
        ],
        code: [
          { label: "Command Prompt", language: "text", code: `cd "%USERPROFILE%\\native-lab-projects\\mobile-lab"
dir
dir app
type package.json`, output: `app  assets  components  constants  node_modules
package-lock.json  package.json  tsconfig.json
_layout.tsx  index.tsx  (tabs)  +not-found.tsx
"main": "expo-router/entry"` },
        ],
        expected: bi("You can point to app/, assets/, components/, app.json, package.json and tsconfig.json.", "تستطيع الإشارة إلى app/ وassets/ وcomponents/ وapp.json وpackage.json وtsconfig.json."),
        verify: bi("Read the \"main\" field in package.json. It is expo-router/entry when Expo Router is active.", "اقرأ حقل \"main\" في package.json. يكون expo-router/entry عند تفعيل Expo Router."),
      },
      {
        id: "read-routes",
        title: bi("Read the root layout and home route", "اقرأ التخطيط الجذري والمسار الرئيسي"),
        goal: bi("See how a layout wraps screens and how a screen exports a component.", "شاهد كيف يغلّف التخطيط الشاشات وكيف يصدّر الملف مكوّناً."),
        explanation: [
          bi("Open app/_layout.tsx and app/index.tsx in your editor. The layout returns a Stack with Screen options. index.tsx default-exports a component that renders Text inside View. Both files must have a default export to be valid.", "افتح app/_layout.tsx وapp/index.tsx في محررك. يعيد التخطيط Stack مع خيارات Screen. ويصدّر index.tsx تصديراً افتراضياً مكوّناً يعرض Text داخل View. يجب أن يملك الملفان تصديراً افتراضياً ليكونا صالحين."),
        ],
        code: [
          { label: "app/_layout.tsx (abridged)", language: "tsx", code: `import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="recipe/[id]" options={{ title: "Recipe" }} />
    </Stack>
  );
}` },
        ],
        expected: bi("You can explain that _layout.tsx configures navigation while index.tsx renders the home screen.", "تستطيع شرح أن _layout.tsx يضبط التنقل بينما يعرض index.tsx الشاشة الرئيسية."),
        verify: bi("Search index.tsx for export default. A screen without it fails to render as a route.", "ابحث في index.tsx عن export default. الشاشة التي تفتقده لا تُعرض كمسار."),
      },
      {
        id: "add-route",
        title: bi("Add a new route file", "أضف ملف مسار جديداً"),
        goal: bi("Create a screen that Expo Router discovers automatically.", "أنشئ شاشة يكتشفها Expo Router تلقائياً."),
        explanation: [
          bi("Create app/about.tsx with a default-exported component that displays “About Recipe App”. Save the file. If the dev server is running, Metro detects the new route. Navigate to it by adding a Link href=\"/about\" on the home screen, or by opening the deep link exp://…/--/about from Expo Go.", "أنشئ app/about.tsx بمكوّن مصدَّر افتراضياً يعرض «About Recipe App». احفظ الملف. إذا كان خادم التطوير يعمل يكتشف Metro المسار الجديد. انتقل إليه بإضافة Link href=\"/about\" في الشاشة الرئيسية أو بفتح الرابط العميق exp://…/--/about من Expo Go."),
        ],
        code: [
          { label: "app/about.tsx", language: "tsx", code: `import { Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text>About Recipe App</Text>
    </View>
  );
}` },
          { label: "app/index.tsx (add link)", language: "tsx", code: `<Link href="/about">About this app</Link>` },
        ],
        expected: bi("Tapping “About this app” opens the About screen with no file-registration step.", "الضغط على «About this app» يفتح شاشة About دون خطوة تسجيل ملف."),
        verify: bi("The Metro terminal reports the new route or reloads cleanly, and the Android screen shows About Recipe App.", "تذكر طرفية Metro المسار الجديد أو تعيد التحميل بنظافة، وتعرض شاشة Android نص About Recipe App."),
        troubleshoot: [
          { problem: bi("The new screen is blank or “Unmatched Route” appears", "الشاشة الجديدة فارغة أو يظهر «Unmatched Route»"), fix: bi("Check the file is inside app/, ends in .tsx, default-exports a component and its name matches the Link href.", "تحقق من أن الملف داخل app/ وينتهي بـ .tsx ويصدّر مكوّناً افتراضياً وأن اسمه يطابق Link href.") },
        ],
      },
      {
        id: "run-android",
        title: bi("Run on Android and verify Fast Refresh", "شغّل على Android وتحقق من Fast Refresh"),
        goal: bi("Open the app on an emulator or phone and see live updates.", "افتح التطبيق على محاكي أو هاتف وشاهد التحديثات الحية."),
        explanation: [
          bi("Run npx expo start from mobile-lab, then press a to open Android. If no emulator or device is available, scan the QR code with Expo Go on a phone on the same Wi-Fi. Edit the About text, save and watch the screen update without a full rebuild.", "شغّل npx expo start من mobile-lab ثم اضغط a لفتح Android. إذا لم يتوفر محاكي أو جهاز فامسح رمز QR بتطبيق Expo Go على هاتف على شبكة Wi-Fi نفسها. عدّل نص About واحفظ وشاهد الشاشة تتحدث دون بناء كامل."),
          bi("If you see a red error screen, read the first line and the file path; the message points to the file and line that Metro failed to compile.", "إذا ظهرت شاشة خطأ حمراء فاقرأ السطر الأول ومسار الملف؛ تشير الرسالة إلى الملف والسطر الذي فشل Metro في تجميعه."),
        ],
        code: [
          { label: "Command Prompt", language: "text", code: `npx expo start
# press a to open on Android, r to reload, m for the developer menu
# stop the server with Ctrl+C when finished` },
        ],
        expected: bi("The app opens on Android and your About text appears after navigation.", "يفتح التطبيق على Android ويظهر نص About بعد الانتقال."),
        verify: bi("Change the About text to “About Native Lab”, save, and confirm the screen updates in under two seconds.", "غيّر نص About إلى «About Native Lab» واحفظ وتأكد من تحديث الشاشة في أقل من ثانيتين."),
      },
    ],
    finalResult: bi("You can navigate an Expo Router project, explain every key file, add routes and run the app on Android with live reload.", "أصبحت تستطيع التنقل في مشروع Expo Router وشرح كل ملف رئيسي وإضافة مسارات وتشغيل التطبيق على Android مع التحديث الحي."),
  },
  pitfalls: {
    intro: bi("Most “my screen does not show up” problems are file-location or export mistakes. Check these first.", "معظم مشاكل «شاشتي لا تظهر» أخطاء في مكان الملف أو التصدير. افحص هذه أولاً."),
    items: [
      {
        id: "pitfall-no-default-export",
        title: bi("Forgetting the default export", "نسيان التصدير الافتراضي"),
        wrong: { label: "app/about.tsx", language: "tsx", code: `export function AboutScreen() {
  return <Text>About</Text>;
}`, explanation: bi("Expo Router only renders the default export of a route file.", "يعرض Expo Router فقط التصدير الافتراضي لملف المسار.") },
        why: bi("Route files are loaded by the router, not imported by name. Without export default the router receives no component and shows an unmatched route or empty screen.", "تُحمَّل ملفات المسارات بواسطة الموجّه لا بالاستيراد بالاسم. بدون export default لا يتلقى الموجّه أي مكوّن فيعرض مساراً غير مطابق أو شاشة فارغة."),
        error: "Unmatched Route / route component is missing a default export.",
        fix: { label: "app/about.tsx", language: "tsx", code: `export default function AboutScreen() {
  return <Text>About</Text>;
}` },
        fixExplanation: bi("Use export default on every route file; helper components can be exported by name." , "استخدم export default في كل ملف مسار؛ ويمكن تصدير المكوّنات المساعدة بالاسم."),
      },
      {
        id: "pitfall-edit-app-tsx",
        title: bi("Editing App.tsx in an Expo Router project", "تعديل App.tsx في مشروع Expo Router"),
        wrong: { label: "App.tsx", language: "tsx", code: `export default function App() {
  return <Text>My app</Text>;
}`, explanation: bi("This App.tsx in the project root is not the entry point when package.json main is expo-router/entry.", "ملف App.tsx هذا في جذر المشروع ليس نقطة الدخول عندما يكون main في package.json هو expo-router/entry.") },
        why: bi("Older blank templates start from App.tsx. Expo Router starts from app/_layout.tsx and discovers files in app/. Editing a root App.tsx then produces no visible change.", "تبدأ القوالب الفارغة الأقدم من App.tsx. أما Expo Router فيبدأ من app/_layout.tsx ويكتشف الملفات في app/. لذا لا ينتج عن تعديل App.tsx الجذري تغيير مرئي."),
        error: "Changes to App.tsx have no effect; the route tree comes from app/.",
        fix: { label: "app/index.tsx", language: "tsx", code: `export default function HomeScreen() {
  return <Text>My app</Text>;
}` },
        fixExplanation: bi("Check package.json main first. If it is expo-router/entry, edit or create screens inside app/.", "تحقق من main في package.json أولاً. إذا كان expo-router/entry فعدّل أو أنشئ الشاشات داخل app/."),
      },
      {
        id: "pitfall-component-in-app",
        title: bi("Putting reusable components inside app/", "وضع مكوّنات قابلة لإعادة الاستخدام داخل app/"),
        wrong: { label: "app/RecipeCard.tsx", language: "tsx", code: `export default function RecipeCard() {
  return <Text>Recipe card</Text>;
}
// This file is now a /RecipeCard route.`, explanation: bi("Every .tsx file under app/ becomes a route, even if you only wanted a component.", "كل ملف .tsx تحت app/ يصبح مساراً حتى لو أردت مكوّناً فقط.") },
        why: bi("Expo Router treats every non-special file under app/ as a screen. Unintended routes show up in the sitemap, navigation lists and deep links.", "يعامل Expo Router كل ملف غير خاص تحت app/ كشاشة. فتظهر مسارات غير مقصودة في خريطة الموقع وقوائم التنقل والروابط العميقة."),
        error: "Unexpected /RecipeCard route in navigation.",
        fix: { label: "Move file", language: "text", code: `move app\\RecipeCard.tsx components\\RecipeCard.tsx
# import it in a route:
# import RecipeCard from "@/components/RecipeCard";` },
        fixExplanation: bi("Keep screens in app/ and reusable UI in components/ (or another non-app folder), then import them.", "أبقِ الشاشات في app/ وواجهة إعادة الاستخدام في components/ (أو مجلد آخر خارج app/) ثم استوردها."),
      },
    ],
  },
  practice: {
    intro: bi("Work in your own mobile-lab project and record the file tree and route behavior. The explorer on the right helps you rehearse route mapping.", "اعمل في مشروع mobile-lab الخاص بك وسجّل شجرة الملفات وسلوك المسارات. يساعدك المستكشف على اليمين على التدرب على ربط المسارات."),
    tasks: [
      {
        id: "practice-routes",
        kind: "manual",
        title: bi("Map five routes to files", "اربط خمسة مسارات بملفاتها"),
        instructions: [
          bi("In mobile-lab, create app/about.tsx and app/recipe/[id].tsx (if missing). Add a Link to /about and a Link to /recipe/42 from app/index.tsx.", "في mobile-lab أنشئ app/about.tsx وapp/recipe/[id].tsx (إن لم يوجدا). أضف Link إلى /about وLink إلى /recipe/42 من app/index.tsx."),
          bi("Write a table with five URL paths (/ , /about, /recipe/42, /recipe/pasta and /settings) and the file that would render each. State which file does not exist yet.", "اكتب جدولاً بخمسة مسارات (/ و/about و/recipe/42 و/recipe/pasta و/settings) والملف الذي سيعرض كلاً منها. وبيّن أي ملف غير موجود بعد."),
        ],
        hints: [
          bi("Dynamic segments like [id] match any single URL segment.", "المقاطع الديناميكية مثل [id] تطابق أي مقطع URL واحد."),
          bi("Files starting with + or _ are special, not ordinary URLs.", "الملفات التي تبدأ بـ + أو _ خاصة وليست عناوين URL عادية."),
        ],
        solution: { label: "Route table", language: "text", code: `/                 -> app/index.tsx
/about            -> app/about.tsx
/recipe/42        -> app/recipe/[id].tsx  (id = "42")
/recipe/pasta     -> app/recipe/[id].tsx  (id = "pasta")
/settings         -> app/settings.tsx (does not exist yet)` },
        expected: bi("A correct mapping table and two working links on Android.", "جدول ربط صحيح ورابطان يعملان على Android."),
        verify: bi("Tap both links in the Android app and confirm the About screen and recipe number 42 render.", "اضغط الرابطين في تطبيق Android وتأكد من عرض شاشة About ورقم الوصفة 42."),
      },
      {
        id: "practice-add-route",
        kind: "manual",
        title: bi("Add and verify a settings route", "أضف مسار إعدادات وتحقق منه"),
        instructions: [
          bi("Create app/settings.tsx with a default export that renders “Settings”. Add a Link from the home screen.", "أنشئ app/settings.tsx بتصدير افتراضي يعرض «Settings». وأضف Link من الشاشة الرئيسية."),
          bi("If the screen fails, capture the exact Metro error and fix the file. Record the path and a screenshot or description of the working screen.", "إذا فشلت الشاشة فالتقط خطأ Metro الدقيق وأصلح الملف. سجّل المسار ووصفاً أو لقطة للشاشة العاملة."),
        ],
        hints: [
          bi("Run cd if Metro says it cannot find the file.", "شغّل cd إذا قال Metro إنه لا يجد الملف."),
          bi("Press m in the Expo terminal to open the developer menu if you need to reload manually.", "اضغط m في طرفية Expo لفتح قائمة المطور إذا احتجت إعادة التحميل يدوياً."),
        ],
        solution: { label: "app/settings.tsx", language: "tsx", code: `import { Text, View } from "react-native";

export default function SettingsScreen() {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text>Settings</Text>
    </View>
  );
}` },
        expected: bi("A working /settings route reachable from the home screen.", "مسار /settings يعمل ويمكن الوصول إليه من الشاشة الرئيسية."),
        verify: bi("Edit the Settings text while the app runs and confirm Fast Refresh updates it.", "عدّل نص Settings أثناء تشغيل التطبيق وتأكد من تحديث Fast Refresh له."),
      },
    ],
    rubricIntro: bi("Attach your route table and working screen evidence, then tick the rubric below.", "أرفق جدول المسارات ودليل الشاشة العاملة ثم حدّد معايير أدناه."),
  },
  review: {
    quiz: [
      {
        id: "quiz-route-file",
        kind: "mcq",
        prompt: bi("Which file creates the route /recipe/42 in an Expo Router project?", "أي ملف ينشئ المسار /recipe/42 في مشروع Expo Router؟"),
        options: [
          { text: bi("app/recipe/[id].tsx", "app/recipe/[id].tsx"), correct: true, feedback: bi("Correct. Folders add URL segments and [id] is a dynamic segment.", "صحيح. تضيف المجلدات مقاطع URL و[id] مقطع ديناميكي.") },
          { text: bi("app/recipe/42.tsx", "app/recipe/42.tsx"), feedback: bi("Incorrect. That would match only the literal /recipe/42, not every recipe id.", "غير صحيح. هذا يطابق /recipe/42 الحرفي فقط لا كل معرف وصفة.") },
          { text: bi("components/RecipeDetail.tsx", "components/RecipeDetail.tsx"), feedback: bi("Incorrect. Components outside app/ are not routes.", "غير صحيح. المكوّنات خارج app/ ليست مسارات.") },
          { text: bi("app/[recipe]/42.tsx", "app/[recipe]/42.tsx"), feedback: bi("Incorrect. Dynamic folders would make the first segment dynamic, not the id after recipe.", "غير صحيح. المجلد الديناميكي سيجعل المقطع الأول ديناميكياً لا المعرف بعد recipe.") },
        ],
      },
      {
        id: "quiz-layout",
        kind: "mcq",
        prompt: bi("What is the job of app/_layout.tsx?", "ما وظيفة app/_layout.tsx؟"),
        options: [
          { text: bi("It wraps the routes with shared navigation and providers, such as a Stack or Tabs navigator.", "يغلّف المسارات بتنقل ومزوّدات مشتركة مثل متصفح Stack أو Tabs."), correct: true, feedback: bi("Correct. Layouts define navigation structure around route files.", "صحيح. تحدد التخطيطات بنية التنقل حول ملفات المسارات.") },
          { text: bi("It stores app icons and splash screen images.", "يخزّن أيقونة التطبيق وصور شاشة البداية."), feedback: bi("Incorrect. Images live in assets/ and are referenced from app.json.", "غير صحيح. الصور تعيش في assets/ وتُشار إليها من app.json.") },
          { text: bi("It installs npm dependencies.", "يثبّت تبعيات npm."), feedback: bi("Incorrect. Dependencies are declared in package.json and installed by npm.", "غير صحيح. تُعلن التبعيات في package.json ويثبّتها npm.") },
          { text: bi("It compiles TypeScript.", "يترجم TypeScript."), feedback: bi("Incorrect. TypeScript configuration is in tsconfig.json and compilation is handled by the toolchain.", "غير صحيح. إعداد TypeScript في tsconfig.json وتتولى سلسلة الأدوات الترجمة.") },
        ],
      },
      {
        id: "quiz-fast-refresh",
        kind: "output-prediction",
        prompt: bi("You save a change to app/index.tsx while npx expo start is running. What should happen?", "حفظت تعديلاً في app/index.tsx أثناء تشغيل npx expo start. ماذا يجب أن يحدث؟"),
        options: [
          { text: bi("Metro rebuilds the bundle and Fast Refresh updates the Android screen without restarting the app.", "يعيد Metro بناء الحزمة ويحدّث Fast Refresh شاشة Android دون إعادة تشغيل التطبيق."), correct: true, feedback: bi("Correct. That is the edit-save-refresh loop you will use all day.", "صحيح. هذه هي حلقة التعديل والحفظ والتحديث التي ستستخدمها طوال اليوم.") },
          { text: bi("You must run npx create-expo-app again.", "يجب تشغيل npx create-expo-app مجدداً."), feedback: bi("Incorrect. The generator is only for creating a new project.", "غير صحيح. المولّد لإنشاء مشروع جديد فقط.") },
          { text: bi("The change is uploaded to GitHub automatically.", "يُرفع التغيير إلى GitHub تلقائياً."), feedback: bi("Incorrect. Git and GitHub are separate; nothing is pushed automatically.", "غير صحيح. Git وGitHub منفصلان ولا يُدفع شيء تلقائياً.") },
          { text: bi("Nothing happens until you reinstall node_modules.", "لا يحدث شيء حتى تعيد تثبيت node_modules."), feedback: bi("Incorrect. Metro watches files and rebuilds incrementally; reinstalling is unnecessary.", "غير صحيح. يراقب Metro الملفات ويعيد البناء تدريجياً؛ وإعادة التثبيت غير ضرورية.") },
        ],
      },
    ],
    interview: [
      { question: bi("How does Expo Router turn files into screens?", "كيف يحوّل Expo Router الملفات إلى شاشات؟"), answer: bi("It watches the app/ directory. Each .tsx file becomes a route named after its path relative to app/, index.tsx becomes the folder's base route, [param] makes a dynamic segment and (group) folders organise layouts without adding a URL segment. _layout.tsx files define the navigators wrapping those routes, and + files handle special cases such as not-found.", "يراقب مجلد app/. يصبح كل ملف .tsx مساراً باسم مساره نسبةً إلى app/، وindex.tsx يصبح مسار المجلد الأساسي، و[param] ينشئ مقطعاً ديناميكياً، والمجلدات (group) تنظّم التخطيطات دون إضافة مقطع URL. وتعريف ملفات _layout.tsx المتصفحات التي تغلّف المسارات، وتتعامل ملفات + مع حالات خاصة مثل not-found.") },
      { question: bi("A new route file exists but the app shows Unmatched Route. What do you check?", "يوجد ملف مسار جديد لكن التطبيق يعرض Unmatched Route. ماذا تفحص؟"), answer: bi("Check the file is inside app/ and ends in .tsx, has export default returning JSX, and its path matches the requested URL (including case and dynamic brackets). Check the root _layout.tsx registers or allows the route. Then read the Metro terminal for compile errors and reload the app; a new file sometimes needs a manual reload if the watcher missed it.", "تحقق من أن الملف داخل app/ وينتهي بـ .tsx ويملك export default يعيد JSX وأن مساره يطابق عنوان URL المطلوب (بما فيه حالة الأحرف والأقواس الديناميكية). وتحقق من أن _layout.tsx الجذري يسجّل المسار أو يسمح به. ثم اقرأ طرفية Metro لأخطاء الترجمة وأعد تحميل التطبيق؛ فقد يحتاج الملف الجديد إعادة تحميل يدوية إن فات المراقب.") },
    ],
    summary: [
      bi("Expo Router maps files in app/ to URLs; index.tsx is the folder route and [id].tsx is dynamic.", "يربط Expo Router ملفات app/ بعناوين URL؛ وindex.tsx مسار المجلد و[id].tsx ديناميكي."),
      bi("_layout.tsx files define stacks, tabs and shared providers; (group) folders organise routes without changing the URL.", "تعرّف ملفات _layout.tsx المكدسات والتبويبات والمزوّدات المشتركة؛ ومجلدات (group) تنظّم المسارات دون تغيير URL."),
      bi("components/, assets/, app.json, package.json and tsconfig.json each have a distinct role outside routing.", "لكل من components/ وassets/ وapp.json وpackage.json وtsconfig.json دور متميز خارج التوجيه."),
      bi("npx expo start runs Metro; saving a file triggers Fast Refresh on the Android device.", "يشغّل npx expo start برنامج Metro؛ وحفظ الملف يطلق Fast Refresh على جهاز Android."),
    ],
    mastery: [
      bi("I can explain the purpose of every top-level Expo Router file and folder.", "أستطيع شرح وظيفة كل ملف ومجلد رئيسي في Expo Router."),
      bi("I can map URL paths to app/ files including groups and dynamic segments.", "أستطيع ربط مسارات URL بملفات app/ بما فيها المجموعات والمقاطع الديناميكية."),
      bi("I added a static and a dynamic route and verified both on Android.", "أضفت مساراً ثابتاً وآخر ديناميكياً وتحقت منهما على Android."),
      bi("I can diagnose a missing default export, wrong folder and stale App.tsx.", "أستطيع تشخيص غياب التصدير الافتراضي والمجلد الخاطئ وApp.tsx القديم."),
    ],
  },
};
