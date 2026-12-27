import { bi, type AuthoredLesson } from "../types";

export const esModules: AuthoredLesson = {
  id: "m02-l38",
  moduleId: "m02",
  demo: "jsModules",
  cover: "jsModules",
  qualityVerified: true,
  overview: {
    hook: bi(
      `A real app is not one giant file. Modules let you split code into focused files, choose exactly what each file exposes, and import only what another file needs.`,
      `التطبيق الحقيقي ليس ملفاً عملاقاً واحداً. تتيح لك الوحدات (Modules) تقسيم الكود إلى ملفات مركزة واختيار ما يعرضه كل ملف بدقة واستيراد ما يحتاجه ملف آخر فقط.`,
    ),
    why: bi(
      `Every Expo Router screen, component, hook and utility is an ES module. Understanding named vs default exports, relative paths and module scope keeps imports predictable and prevents circular dependencies and accidental global state.`,
      `كل شاشة Expo Router ومكوّن وخطاف وأداة هي وحدة ES. وفهم التصدير المسمى مقابل الافتراضي والمسارات النسبية ونطاق الوحدة يجعل الاستيراد متوقعاً ويمنع التبعيات الدائرية والحالة العامة العرضية.`,
    ),
    useCases: [
      { title: bi("Shared utilities", "أدوات مشتركة"), detail: bi("Export formatPrice and formatDate from one file and import them where needed.", "صدّر formatPrice وformatDate من ملف واحد واستوردهما حيث تحتاج.") },
      { title: bi("Components", "المكوّنات"), detail: bi("A screen imports a default-exported RecipeCard component from components/.", "تستورد الشاشة مكوّن RecipeCard المصدَّر افتراضياً من components/.") },
      { title: bi("Constants and types", "الثوابت والأنواع"), detail: bi("Centralise theme values and TypeScript types in dedicated modules.", "اجمع قيم السمة وأنواع TypeScript في وحدات مخصصة.") },
    ],
    prerequisites: [
      bi("You can write functions, objects and arrays.", "تستطيع كتابة الدوال والكائنات والمصفوفات."),
      bi("You have seen import statements in React and Expo examples.", "رأيت عبارات import في أمثلة React وExpo."),
    ],
    objectives: [
      bi("Choose between named and default exports for different cases.", "اختر بين التصدير المسمى والافتراضي حسب الحالة."),
      bi("Import modules with correct named, aliased and namespace syntax.", "استورد الوحدات بصياغة الأسماء المستعارة والنطاقات الصحيحة."),
      bi("Explain module scope, side effects and circular dependency risks.", "اشرح نطاق الوحدة والتأثيرات الجانبية ومخاطر التبعيات الدائرية."),
    ],
    outcomes: [
      bi("You can split a small program into exported functions and import them in another file.", "تستطيع تقسيم برنامج صغير إلى دوال مصدَّرة واستيرادها في ملف آخر."),
      bi("You can fix an import error caused by mixing default and named syntax.", "تستطيع إصلاح خطأ استيراد ناتج عن خلط الافتراضي والمسمى."),
      bi("You can explain why top-level module variables do not leak into other files.", "تستطيع شرح سبب عدم تسرب متغيرات المستوى الأعلى بين الملفات."),
    ],
  },
  concept: {
    intro: bi(
      `An ES module is a file with its own scope. It can export values (functions, constants, objects, types) and import values exported by other modules. Top-level declarations stay local unless explicitly exported.`,
      `وحدة ES ملف له نطاقه الخاص. يمكنه تصدير قيم (دوال وثوابت وكائنات وأنواع) واستيراد قيم صدّرتها وحدات أخرى. وتبقى التعريفات في المستوى الأعلى محلية ما لم تُصدَّر صراحةً.`,
    ),
    sections: [
      {
        id: "exports",
        heading: bi("Named exports versus one default export", "التصدير المسمى مقابل تصدير افتراضي واحد"),
        body: [
          bi(
            `Named exports expose specific names: export function formatPrice() {} or export const TAX = 0.14;. A module can have many named exports. A default export exposes one main value: export default function RecipeCard() {}. A file may have both named exports and one default export.`,
            `يعرض التصدير المسمى أسماء محددة: export function formatPrice() {} أو export const TAX = 0.14;. ويمكن للوحدة أن تملك تصديرات مسماة كثيرة. أما التصدير الافتراضي فيعرض قيمة رئيسية واحدة: export default function RecipeCard() {}. وقد يملك الملف تصديرات مسماة وتصديراً افتراضياً واحداً معاً.`,
          ),
          bi(
            `Use named exports for utility collections and shared constants because their names must match at the import site, which makes refactoring safer. Use default exports when a file has one obvious main thing, such as a screen component or a class. Consistency within a feature matters more than the absolute rule.`,
            `استخدم التصديرات المسماة لمجموعات الأدوات والثوابت المشتركة لأن أسماءها يجب أن تتطابق عند الاستيراد مما يجعل إعادة الهيكلة أكثر أماناً. واستخدم التصدير الافتراضي عندما يملك الملف شيئاً رئيسياً واضحاً واحداً مثل شاشة أو صنف. والاتساق داخل الميزة أهم من القاعدة المطلقة.`,
          ),
        ],
        code: [
          {
            label: "src/lib/format.ts (named exports)",
            language: "ts",
            code: `export const TAX_RATE = 0.14;
export function formatPrice(amount: number): string {
  return \`\${amount.toFixed(2)} EGP\`;
}
export function withTax(amount: number): number {
  return amount * (1 + TAX_RATE);
}`,
          },
          {
            label: "src/components/RecipeCard.tsx (default + named export)",
            language: "tsx",
            code: `export function RecipeMeta({ minutes }: { minutes: number }) {
  return <Text>{minutes} min</Text>;
}
export default function RecipeCard({ title }: { title: string }) {
  return <Text>{title}</Text>;
}`,
          },
        ],
      },
      {
        id: "imports",
        heading: bi("Import syntax: named, default, alias and namespace", "صياغة الاستيراد: المسمى والافتراضي والاسم المستعار والنطاق"),
        body: [
          bi(
            `Named imports use braces and must match exported names: import { formatPrice, TAX_RATE } from "../lib/format";. Default imports omit braces and can be renamed freely: import RecipeCard from "../components/RecipeCard";. To import both: import RecipeCard, { RecipeMeta } from "../components/RecipeCard";. A namespace import gathers everything: import * as format from "../lib/format";.`,
            `تستخدم الاستيرادات المسماة الأقواس ويجب أن تطابق الأسماء المصدَّرة: import { formatPrice, TAX_RATE } from "../lib/format";. أما الاستيرادات الافتراضية فتحذف الأقواس ويمكن إعادة تسميتها بحرية: import RecipeCard from "../components/RecipeCard";. ولاستيراد الاثنين: import RecipeCard, { RecipeMeta } from "../components/RecipeCard";. ويجمع استيراد النطاق كل شيء: import * as format from "../lib/format";.`,
          ),
          bi(
            `Paths starting with ./ or ../ are relative to the current file; @/ is a project alias configured in tsconfig.json in Expo projects and usually points to the project root. Bare names such as react or expo-router resolve from node_modules. Import only what you use so bundlers can drop unused code.`,
            `المسارات التي تبدأ بـ ./ أو ../ نسبية إلى الملف الحالي؛ و@/ اسم مستعار للمشروع يُضبط في tsconfig.json في مشاريع Expo ويشير عادةً إلى جذر المشروع. والأسماء المجردة مثل react أو expo-router تُحلّ من node_modules. استورد ما تستخدمه فقط لتتمكن أدوات التجميع من حذف الكود غير المستخدم.`,
          ),
        ],
        code: [
          {
            label: "src/screens/CheckoutScreen.tsx",
            language: "tsx",
            code: `import RecipeCard, { RecipeMeta } from "../components/RecipeCard";
import { formatPrice, withTax } from "../lib/format";
import { formatPrice as price } from "@/lib/format"; // aliased
import * as format from "../lib/format";              // namespace

const total = withTax(100);
formatPrice(total);   // "114.00 EGP"
format.TAX_RATE;      // 0.14`,
          },
        ],
        callout: { tone: "warning", title: bi("Braces must match the export style", "الأقواس يجب أن تطابق أسلوب التصدير"), body: bi("import { RecipeCard } from ... fails when RecipeCard is a default export; import RecipeCard from ... fails when it is only a named export. Match the braces to the export keyword on the other side.", "يفشل import { RecipeCard } from ... عندما يكون RecipeCard تصديراً افتراضياً؛ ويفشل import RecipeCard from ... عندما يكون تصديراً مسماً فقط. طابق الأقواس مع كلمة export في الجهة الأخرى.") },
      },
      {
        id: "scope",
        heading: bi("Module scope, side effects and cycles", "نطاق الوحدة والتأثيرات الجانبية والدورات"),
        body: [
          bi(
            `Each module evaluates once and keeps its own top-level scope. A variable declared at the top of format.ts is not visible in CheckoutScreen unless exported. Imports are live read-only bindings: an imported variable always reflects the exporter's current value, and the importing module cannot reassign it.`,
            `تُقيَّم كل وحدة مرة واحدة وتحتفظ بنطاقها الأعلى الخاص. والمتغير المعرّف أعلى format.ts غير مرئي في CheckoutScreen ما لم يُصدَّر. والاستيرادات ارتباطات حية للقراءة فقط: يعكس المتغير المستورد دائماً قيمة المصدِّر الحالية ولا يستطيع المستورد إعادة إسناده.`,
          ),
          bi(
            `Top-level code runs when a module is first imported. Keep modules free of accidental side effects; put startup logic in functions or inside a screen effect. Avoid circular imports (a.ts imports b.ts which imports a.ts) because one module may evaluate while the other is still incomplete, producing undefined values. For rare lazy loading use dynamic import(): const mod = await import("./heavy");.`,
            `يعمل كود المستوى الأعلى عند أول استيراد للوحدة. أبقِ الوحدات خالية من التأثيرات الجانبية العرضية؛ وضع منطق البدء داخل دوال أو داخل تأثير شاشة. وتجنّب الاستيراد الدائري (a.ts يستورد b.ts الذي يستورد a.ts) لأن إحدى الوحدتين قد تُقيَّم والأخرى ما زالت غير مكتملة فتنتج قيم undefined. وللتحميل الكسول النادر استخدم الاستيراد الديناميكي (): const mod = await import("./heavy");.`,
          ),
        ],
        bullets: [
          bi("A module's top-level variables are private unless exported.", "متغيرات المستوى الأعلى في الوحدة خاصة ما لم تُصدَّر."),
          bi("Keep utility modules pure: no logging or network calls at import time.", "أبقِ وحدات الأدوات نقية: بلا تسجيل أو اتصال شبكة وقت الاستيراد."),
          bi("Break circular dependencies by moving shared code to a third module or passing values as parameters.", "اكسر التبعيات الدائرية بنقل الكود المشترك إلى وحدة ثالثة أو تمرير القيم كمعطيات."),
        ],
      },
    ],
    mentalModel: {
      title: bi("A shop window and a shopping list", "واجهة متجر وقائمة مشتريات"),
      body: bi(
        `A module is a shop: most stock stays in the back room (private scope), while selected items go in the window (exports). Another module writes a shopping list (imports) and can only take what is displayed, under the exact label chosen by the shop (named or default).`,
        `الوحدة متجر: معظم المخزون يبقى في الغرفة الخلفية (نطاق خاص) بينما تعرض عناصر مختارة في الواجهة (التصديرات). وتكتب وحدة أخرى قائمة مشتريات (الاستيرادات) ولا تستطيع أخذ إلا ما هو معروض وبالاسم الدقيق الذي اختاره المتجر (مسمى أو افتراضي).`,
      ),
    },
    check: {
      prompt: bi('A file has export default function Card() {}. Which import is correct?', "ملف يحتوي export default function Card() {}. أي استيراد صحيح؟"),
      options: [
        { text: bi('import Card from "./Card";', 'import Card from "./Card";'), correct: true, feedback: bi("Correct. Default imports have no braces and can choose any local name.", "صحيح. الاستيراد الافتراضي بلا أقواس ويمكنه اختيار أي اسم محلي.") },
        { text: bi('import { Card } from "./Card";', 'import { Card } from "./Card";'), feedback: bi("Incorrect. Braces expect a named export called Card, which does not exist here.", "غير صحيح. الأقواس تتوقع تصديراً مسماً باسم Card وهو غير موجود هنا.") },
        { text: bi('import * as Card from "./Card";', 'import * as Card from "./Card";'), feedback: bi("Incorrect. Namespace imports return a module object, not the default function directly.", "غير صحيح. استيراد النطاق يعيد كائن وحدة لا الدالة الافتراضية مباشرة.") },
        { text: bi('import default from "./Card";', 'import default from "./Card";'), feedback: bi("Incorrect. default is a reserved export keyword, not an import binding form.", "غير صحيح. default كلمة تصدير محجوزة لا صياغة ارتباط استيراد.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Create a small three-file example and run it in Node.js using .mjs files (or an Expo project with TypeScript). The module lab on the right shows the same exports visually.", "أنشئ مثالاً صغيراً من ثلاثة ملفات وشغّله في Node.js بملفات ‎.mjs (أو مشروع Expo مع TypeScript). يعرض مختبر الوحدات على اليمين التصديرات نفسها بصرياً."),
    steps: [
      { id: "create-format", title: bi("Create a utility module with named exports", "أنشئ وحدة أدوات بتصديرات مسماة"), goal: bi("Expose pure formatting functions and a constant.", "اعرض دوال تنسيق نقية وثابتاً."), explanation: [bi("Create format.mjs exporting TAX_RATE, formatPrice and withTax. Keep the file free of console.log at top level so importing it produces no side effects.", "أنشئ format.mjs يصدّر TAX_RATE وformatPrice وwithTax. أبقِ الملف خالياً من console.log في المستوى الأعلى كي لا ينتج عن استيراده تأثيرات جانبية.")], code: [{ label: "format.mjs", language: "ts", code: `export const TAX_RATE = 0.14;
export function formatPrice(amount) {
  return \`\${amount.toFixed(2)} EGP\`;
}
export function withTax(amount) {
  return amount * (1 + TAX_RATE);
}` }], expected: bi("A file that exports three named values and runs no code when imported.", "ملف يصدّر ثلاث قيم مسماة ولا يشغّل كوداً عند الاستيراد."), verify: bi("Run node format.mjs directly: it prints nothing and exits with code 0.", "شغّل node format.mjs مباشرة: لا يطبع شيئاً ويخرج بالرمز 0.") },
      { id: "create-card", title: bi("Create a default plus named component module", "أنشئ وحدة مكوّن بتصدير افتراضي وآخر مسمى"), goal: bi("Recognise default export syntax alongside a named helper export.", "تعرّف على صياغة التصدير الافتراضي بجوار تصدير مساعد مسمى."), explanation: [bi("In card.mjs export a default function Card and a named helper RecipeMeta. Notice the default function has a name for stack traces but importers can rename the default freely.", "في card.mjs صدّر دالة Card افتراضياً ومساعداً مسمى RecipeMeta. لاحظ أن الدالة الافتراضية لها اسم لتتبع الأخطاء لكن المستوردين يستطيعون إعادة تسمية الافتراضي بحرية.")], code: [{ label: "card.mjs", language: "ts", code: `export function RecipeMeta(minutes) {
  return \`\${minutes} min\`;
}
export default function Card(title) {
  return \`Card: \${title}\`;
}` }], expected: bi("One default export and one named export.", "تصدير افتراضي واحد وتصدير مسمى واحد."), verify: bi("Count the export keywords: one default and one named.", "عدّ كلمات export: افتراضي واحد وواحد مسمى.") },
      { id: "import-use", title: bi("Import and run the modules", "استورد الوحدات وشغّلها"), goal: bi("Use default, named, aliased and namespace imports correctly.", "استخدم الاستيرادات الافتراضية والمسماة والمستعارة والنطاق بشكل صحيح."), explanation: [bi("Create app.mjs importing Card (default), RecipeMeta (named), formatPrice and withTax (named), and * as format (namespace). Print results and verify the module's private variables are inaccessible.", "أنشئ app.mjs يستورد Card (افتراضي) وRecipeMeta (مسمى) وformatPrice وwithTax (مسماة) و* as format (نطاق). اطبع النتائج وتأكد من عدم إمكانية الوصول إلى متغيرات الوحدة الخاصة.")], code: [{ label: "app.mjs", language: "ts", code: `import Card, { RecipeMeta } from "./card.mjs";
import { formatPrice, withTax } from "./format.mjs";
import * as format from "./format.mjs";

const total = withTax(100);
console.log(Card("Tea"), RecipeMeta(5));
console.log(formatPrice(total), format.TAX_RATE);` }], expected: bi("Card: Tea 5 min and 114.00 EGP 0.14.", "Card: Tea 5 min و114.00 EGP 0.14."), verify: bi("Importing a name that is not exported throws a SyntaxError naming the missing export.", "استيراد اسم غير مصدَّر يطلق SyntaxError يذكر التصدير المفقود."), troubleshoot: [{ problem: bi("SyntaxError: The requested module does not provide an export named 'Card'", "SyntaxError: The requested module does not provide an export named 'Card'"), fix: bi("Card is a default export in this example. Use import Card from \"./card.mjs\" (no braces) or change the export to a named export.", "Card تصدير افتراضي في هذا المثال. استخدم import Card from \"./card.mjs\" (بلا أقواس) أو غيّر التصدير إلى تصدير مسمى.") }] },
    ],
    finalResult: bi("You can split code into named and default ES modules, import them with the right syntax and explain module scope and side effects.", "تستطيع تقسيم الكود إلى وحدات ES مسماة وافتراضية واستيرادها بالصياغة الصحيحة وشرح نطاق الوحدة والتأثيرات الجانبية."),
  },
  pitfalls: {
    intro: bi("Import errors are usually syntax mismatches or dependency cycles. Match the exact export style first.", "أخطاء الاستيراد عادةً عدم تطابق في الصياغة أو دورات تبعيات. طابق أسلوب التصدير الدقيق أولاً."),
    items: [
      { id: "default-braces", title: bi("Using braces for a default export", "استخدام الأقواس لتصدير افتراضي"), wrong: { label: "Bug", language: "ts", code: `// card.tsx: export default function RecipeCard() {}\nimport { RecipeCard } from "./card";\n// SyntaxError: does not provide an export named 'RecipeCard'` }, why: bi("Braces request a named export. A default export is imported without braces under any local name.", "تطلب الأقواس تصديراً مسماً. أما التصدير الافتراضي فيُستورد بلا أقواس تحت أي اسم محلي."), error: "SyntaxError: The requested module './card' does not provide an export named 'RecipeCard'.", fix: { label: "Fix", language: "ts", code: `import RecipeCard from "./card";\n// or keep braces by using a named export:\n// export function RecipeCard() {}` }, fixExplanation: bi("Match the import form to the export keyword, or convert the export style consistently.", "طابق صيغة الاستيراد مع كلمة التصدير أو حوّل أسلوب التصدير باتساق.") },
      { id: "circular", title: bi("Circular imports leaving undefined values", "الاستيراد الدائري يترك قيم undefined"), wrong: { label: "Bug", language: "ts", code: `// a.ts\nimport { b } from "./b";\nexport const a = "A";\nexport const result = b + "!";\n// b.ts\nimport { a } from "./a";\nexport const b = a + "B";` }, why: bi("When a.ts starts evaluating it imports b.ts before defining a. b.ts reads a while it is still uninitialized and may get undefined or a ReferenceError depending on execution order.", "عند بدء تقييم a.ts يستورد b.ts قبل تعريف a. فيقرأ b.ts قيمة a وهي ما زالت غير مهيأة وقد يحصل على undefined أو ReferenceError حسب ترتيب التنفيذ."), error: "b becomes 'undefinedB' or ReferenceError: Cannot access 'a' before initialization.", fix: { label: "Fix", language: "ts", code: `// shared.ts\nexport const a = "A";\n// b.ts\nimport { a } from "./shared";\nexport const b = a + "B";\n// a.ts\nimport { b } from "./b";\nexport const result = b + "!";` }, fixExplanation: bi("Move the shared value to a third module that imports nothing from the cycle; modules then form a one-way tree.", "انقل القيمة المشتركة إلى وحدة ثالثة لا تستورد شيئاً من الدورة؛ فتشكّل الوحدات شجرة باتجاه واحد.") },
      { id: "side-effect", title: bi("Top-level side effects that run on import", "تأثيرات جانبية في المستوى الأعلى تعمل عند الاستيراد"), wrong: { label: "Bug", language: "ts", code: `// format.ts\nconsole.log("format loaded");\nfetch("/api/rates"); // runs whenever anyone imports format.ts\nexport const TAX_RATE = 0.14;` }, why: bi("Module top-level code executes once on first import, including while tests import it or another module only needs one constant. This makes behavior order-dependent and hard to test.", "يعمل كود المستوى الأعلى للوحدة مرة عند أول استيراد حتى عندما تستوردها الاختبارات أو تحتاج وحدة أخرى ثابتاً واحداً فقط. يجعل ذلك السلوك معتمداً على الترتيب وصعب الاختبار."), error: "Network request fires in tests or before the app is ready.", fix: { label: "Fix", language: "ts", code: `export const TAX_RATE = 0.14;\nexport function loadRates() {\n  return fetch("/api/rates");\n}` }, fixExplanation: bi("Keep modules pure declarations; run effects inside explicit functions or component effects when the app is ready.", "أبقِ الوحدات تعريفات نقية؛ ونفّذ التأثيرات داخل دوال صريحة أو تأثيرات مكوّنات عندما يكون التطبيق جاهزاً.") },
    ],
  },
  practice: {
    intro: bi("Create a scratch folder with three .mjs files and run them with Node.js. Each task builds on the walkthrough.", "أنشئ مجلداً تجريبياً بثلاثة ملفات ‎.mjs وشغّلها بـ Node.js. كل مهمة تبني على الشرح العملي."),
    tasks: [
      { id: "split-modules", kind: "code", title: bi("Split a small program into modules", "قسّم برنامجاً صغيراً إلى وحدات"), instructions: [bi("Create math.mjs with named exports add, multiply and PI, and greet.mjs with a default export greet(name) plus a named export VERSION.", "أنشئ math.mjs بتصديرات مسماة add وmultiply وPI وgreet.mjs بتصدير افتراضي greet(name) وتصدير مسمى VERSION."), bi("Create main.mjs that imports them using default, named and aliased syntax, prints results and uses namespace import once.", "أنشئ main.mjs يستوردها بصياغة افتراضية ومسماة ومستعارة ويطبع النتائج ويستخدم استيراد النطاق مرة.")], hints: [bi("Default import has no braces: import greet from './greet.mjs'.", "الاستيراد الافتراضي بلا أقواس: import greet from './greet.mjs'."), bi("Named aliases: import { add as sum } from './math.mjs'.", "الأسماء المستعارة المسمّاة: import { add as sum } from './math.mjs'.")], solution: { label: "Reference files", language: "ts", code: `// math.mjs
export const PI = 3.14159;
export function add(a, b) { return a + b; }
export function multiply(a, b) { return a * b; }

// greet.mjs
export const VERSION = "1.0";
export default function greet(name) { return \`Hello \${name}\`; }

// main.mjs
import greet, { VERSION } from "./greet.mjs";
import { add as sum, multiply } from "./math.mjs";
import * as math from "./math.mjs";
console.log(greet("Alex"), VERSION, sum(2, 3), multiply(4, 5), math.PI);` }, expected: bi("Hello Alex 1.0 5 20 3.14159 with valid imports and no console output on import alone.", "Hello Alex 1.0 5 20 3.14159 باستيرادات صالحة ودون مخرجات عند الاستيراد وحده."), verify: bi("Run node main.mjs and node math.mjs; only main produces output.", "شغّل node main.mjs وnode math.mjs؛ main وحده ينتج مخرجات.") },
      { id: "fix-imports", kind: "code", title: bi("Diagnose broken imports", "شخّص استيرادات معطوبة"), instructions: [bi("Write four wrong import lines for the modules you created (braces on default, missing braces on named, wrong file path, importing a non-exported name), run them one at a time and record the exact error.", "اكتب أربعة أسطر استيراد خاطئة للوحدات التي أنشأتها (أقواس على افتراضي، غياب أقواس عن مسمى، مسار ملف خاطئ، استيراد اسم غير مصدَّر) وشغّلها واحداً تلو الآخر وسجّل الخطأ الدقيق."), bi("Fix each one and explain the rule in a short note.", "أصلح كلاً منها واشرح القاعدة في ملاحظة قصيرة.")], hints: [bi("An import error happens before any of your code runs.", "يحدث خطأ الاستيراد قبل تشغيل أي سطر من كودك."), bi("Check the export keyword in the source file, not just the function name.", "تحقق من كلمة export في الملف المصدر لا من اسم الدالة فقط.")], solution: { label: "Fixed imports", language: "ts", code: `import greet, { VERSION } from "./greet.mjs"; // default + named
import { add } from "./math.mjs";             // named only
// import { add } from "./math.mjs"; works; "./maths.mjs" fails with ERR_MODULE_NOT_FOUND` }, expected: bi("Four documented errors matched to their fixes.", "أربعة أخطاء موثقة مطابقة لإصلاحاتها."), verify: bi("Every fixed file runs without SyntaxError or ERR_MODULE_NOT_FOUND.", "كل ملف مصلح يعمل دون SyntaxError أو ERR_MODULE_NOT_FOUND.") },
    ],
    rubricIntro: bi("Tick the rubric after your module folder runs and your error notes are complete.", "حدّد معايير بعد تشغيل مجلد الوحدات واكتمال ملاحظات الأخطاء."),
  },
  review: {
    quiz: [
      { id: "quiz-import", kind: "mcq", prompt: bi("A module has export function helper() {}. Which import is correct?", "وحدة فيها export function helper() {}. أي استيراد صحيح؟"), options: [{ text: bi('import { helper } from "./util";', 'import { helper } from "./util";'), correct: true, feedback: bi("Correct. Named exports require braces and the exact name.", "صحيح. التصديرات المسماة تتطلب أقواساً والاسم الدقيق.") }, { text: bi('import helper from "./util";', 'import helper from "./util";'), feedback: bi("Incorrect. That expects a default export.", "غير صحيح. هذا يتوقع تصديراً افتراضياً.") }, { text: bi('import * as helper from "./util";', 'import * as helper from "./util";'), feedback: bi("Incorrect. Namespace import creates an object of all named exports; helper would be helper.helper.", "غير صحيح. استيراد النطاق ينشئ كائناً بكل التصديرات المسماة فتكون helper.helper.") }, { text: bi('import "helper" from "./util";', 'import "helper" from "./util";'), feedback: bi("Incorrect. String module specifiers are side-effect imports and cannot bind a name.", "غير صحيح. مواصفات الوحدة النصية استيرادات تأثير جانبي ولا تربط اسماً.") }] },
      { id: "quiz-default", kind: "mcq", prompt: bi("Which statement about default exports is true?", "أي عبارة عن التصدير الافتراضي صحيحة؟"), options: [{ text: bi("A module can have one default export and importers may choose any local name.", "يمكن للوحدة أن تملك تصديراً افتراضياً واحداً ويمكن للمستوردين اختيار أي اسم محلي."), correct: true, feedback: bi("Correct. Default import names are local aliases.", "صحيح. أسماء الاستيراد الافتراضي أسماء محلية بديلة.") }, { text: bi("A module can have many default exports.", "يمكن للوحدة أن تملك تصديرات افتراضية كثيرة."), feedback: bi("Incorrect. Only one default export is allowed per module.", "غير صحيح. يُسمح بتصدير افتراضي واحد فقط لكل وحدة.") }, { text: bi("Default exports must be imported with braces.", "يجب استيراد التصديرات الافتراضية بأقواس."), feedback: bi("Incorrect. Default imports must not use braces.", "غير صحيح. يجب ألا تستخدم الاستيرادات الافتراضية أقواساً.") }, { text: bi("Default exports cannot be functions.", "لا يمكن أن تكون التصديرات الافتراضية دوال."), feedback: bi("Incorrect. Default exports can be functions, classes, objects and other values.", "غير صحيح. يمكن أن تكون التصديرات الافتراضية دوال وأصنافاً وكائنات وقيم أخرى.") }] },
      { id: "quiz-scope", kind: "mcq", prompt: bi("What happens to a top-level const in a module if it is not exported?", "ماذا يحدث لثابت const في المستوى الأعلى لوحدة إذا لم يُصدَّر؟"), options: [{ text: bi("It is private to that module and cannot be imported elsewhere.", "يكون خاصاً بتلك الوحدة ولا يمكن استيراده في مكان آخر."), correct: true, feedback: bi("Correct. Module scope keeps unexported declarations private.", "صحيح. يبقي نطاق الوحدة التعريفات غير المصدَّرة خاصة.") }, { text: bi("It becomes a global variable.", "يصبح متغيراً عاماً."), feedback: bi("Incorrect. ES modules do not leak top-level declarations to the global scope.", "غير صحيح. لا تسرّب وحدات ES تعريفات المستوى الأعلى إلى النطاق العام.") }, { text: bi("It is automatically exported with a default export.", "يُصدَّر تلقائياً كتصدير افتراضي."), feedback: bi("Incorrect. Nothing is exported unless explicitly marked.", "غير صحيح. لا يُصدَّر شيء ما لم يُعلَّم صراحةً.") }, { text: bi("It is deleted after the first import.", "يُحذف بعد أول استيراد."), feedback: bi("Incorrect. It remains available to the module's own code.", "غير صحيح. يبقى متاحاً لكود الوحدة نفسه.") }] },
    ],
    interview: [
      { question: bi("When do you use named exports versus default exports?", "متى تستخدم التصديرات المسماة مقابل الافتراضية؟"), answer: bi("Use named exports for groups of related utilities, constants and types because importers must use the exact names, which improves discoverability and refactoring. Use a default export when a file has a single obvious main export, such as a screen component or class. Be consistent across a feature and always match import syntax to the export style.", "استخدم التصديرات المسماة لمجموعات الأدوات والثوابت والأنواع المترابطة لأن المستوردين يجب أن يستخدموا الأسماء الدقيقة مما يحسن الاكتشاف وإعادة الهيكلة. واستخدم تصديراً افتراضياً عندما يملك الملف تصديراً رئيسياً واضحاً واحداً مثل شاشة أو صنف. وكن متسقاً داخل الميزة وطابق دائماً صياغة الاستيراد مع أسلوب التصدير.") },
      { question: bi("What is a circular dependency and how do you resolve one?", "ما هي التبعية الدائرية وكيف تحلها؟"), answer: bi("A circular dependency happens when module A imports module B and B imports A, directly or through a chain. At runtime one module evaluates while the other is partially initialized, so values can be undefined or throw a TDZ ReferenceError. Resolve it by moving shared code into a third module with no imports from the cycle, passing values as parameters, or using a dynamic import at call time.", "تحدث التبعية الدائرية عندما تستورد الوحدة A الوحدة B وتستورد B الوحدة A مباشرة أو عبر سلسلة. وقت التشغيل تُقيَّم وحدة والأخرى مهيأة جزئياً فتصبح القيم undefined أو تطلق ReferenceError للمنطقة الميتة. وحلها بنقل الكود المشترك إلى وحدة ثالثة بلا استيرادات من الدورة أو تمرير القيم كمعطيات أو استخدام استيراد ديناميكي وقت الاستدعاء.") },
    ],
    summary: [
      bi("ES modules give each file its own scope; only exported declarations are visible to other modules.", "تمنح وحدات ES كل ملف نطاقه الخاص؛ والتعريفات المصدَّرة وحدها مرئية للوحدات الأخرى."),
      bi("Named exports use braces at import and must match exactly; default exports omit braces and can be renamed locally.", "تستخدم التصديرات المسماة أقواساً عند الاستيراد ويجب أن تتطابق تماماً؛ أما الافتراضية فتحذف الأقواس ويمكن إعادة تسميتها محلياً."),
      bi("Keep modules free of top-level side effects and avoid circular imports by extracting shared code to a third module.", "أبقِ الوحدات خالية من التأثيرات الجانبية في المستوى الأعلى وتجنّب الاستيراد الدائري باستخراج الكود المشترك إلى وحدة ثالثة."),
      bi("Relative paths start with ./ or ../, @/ usually maps to the project root, and bare names resolve from node_modules.", "المسارات النسبية تبدأ بـ ./ أو ../ و@/ يشير عادةً لجذر المشروع والأسماء المجردة تُحلّ من node_modules."),
    ],
    mastery: [
      bi("I created modules with named and default exports and imported them correctly.", "أنشأت وحدات بتصديرات مسماة وافتراضية واستوردتها بشكل صحيح."),
      bi("I can fix braces/default mismatches and missing file path errors.", "أستطيع إصلاح عدم تطابق الأقواس/الافتراضي وأخطاء مسارات الملفات المفقودة."),
      bi("I can explain module scope and why top-level code runs on import.", "أستطيع شرح نطاق الوحدة ولماذا يعمل كود المستوى الأعلى عند الاستيراد."),
      bi("I can identify and break a circular dependency.", "أستطيع تحديد التبعية الدائرية وكسرها."),
    ],
  },
};
