import { bi, type AuthoredLesson } from "../types";

export const restSpread: AuthoredLesson = {
  id: "m02-v3-03",
  moduleId: "m02",
  demo: "jsSpread",
  cover: "jsSpread",
  qualityVerified: true,
  overview: {
    hook: bi(
      `The three dots ... appear in two opposite jobs: rest collects many values into one array or object, and spread expands one array or object into individual values or properties.`,
      `تظهر النقاط الثلاث ... في وظيفتين متعاكستين: rest تجمع قيماً كثيرة في مصفوفة أو كائن واحد، وspread تفرد مصفوفة أو كائناً واحداً إلى قيم أو خصائص منفصلة.`,
    ),
    why: bi(
      `Spread is how modern React code copies arrays and objects, merges component props and passes lists to functions. Rest parameters let a function accept any number of arguments cleanly. Confusing the two — or using spread where it creates a shallow copy unexpectedly — causes real bugs.`,
      `spread هي طريقة كود React الحديث لنسخ المصفوفات والكائنات ودمج خصائص المكوّنات وتمرير القوائم إلى الدوال. وتتيح معطيات rest للدالة قبول أي عدد من المعطيات بنظافة. والخلط بينهما — أو استخدام spread حيث تنشئ نسخاً سطحياً غير متوقع — يسبب أخطاء حقيقية.`,
    ),
    useCases: [
      { title: bi("Copying state", "نسخ الحالة"), detail: bi("[...items, newItem] and { ...user, name } create new references for React.", "[...items, newItem] و{ ...user, name } تنشئان مراجع جديدة لـ React.") },
      { title: bi("Flexible functions", "دوال مرنة"), detail: bi("function sum(...numbers) accepts one, three or fifty arguments.", "تقبل function sum(...numbers) معطى واحداً أو ثلاثة أو خمسين.") },
      { title: bi("Merging defaults", "دمج القيم الافتراضية"), detail: bi("{ ...defaults, ...overrides } builds a config where later keys win.", "يبني { ...defaults, ...overrides } إعداداً تفوز فيه المفاتيح اللاحقة.") },
    ],
    prerequisites: [
      bi("You can destructure objects and arrays.", "تستطيع تفكيك الكائنات والمصفوفات."),
      bi("You understand references and shallow copies.", "تفهم المراجع والنسخ السطحي."),
    ],
    objectives: [
      bi("Write functions with rest parameters and explain where ...rest must go.", "اكتب دوالاً بمعطيات rest واشرح أين يجب أن توضع ...rest."),
      bi("Use spread to copy, concatenate and merge arrays and objects.", "استخدم spread لنسخ ودمج مصفوفات وكائنات."),
      bi("Combine destructuring with rest to omit or collect properties.", "اجمع التفكيك مع rest لحذف أو جمع الخصائص."),
    ],
    outcomes: [
      bi("You can write sum(...nums) and average(...scores) and pass arrays with sum(...values).", "تستطيع كتابة sum(...nums) وaverage(...scores) وتمرير المصفوفات بـ sum(...values)."),
      bi("You can merge default options with user overrides immutably.", "تستطيع دمج الخيارات الافتراضية مع تجاوزات المستخدم دون تعديل."),
      bi("You can copy an array or object and add, remove or override entries.", "تستطيع نسخ مصفوفة أو كائن وإضافة أو حذف أو تجاوز عناصر."),
    ],
  },
  concept: {
    intro: bi(
      `Rest and spread share the same three-dot token but are recognized by position: rest appears in a function parameter list or on the left side of a destructuring assignment; spread appears in an argument list, array literal or object literal on the right side.`,
      `تتشارك rest وspread الرمز نفسه المكوّن من ثلاث نقاط لكن يُعرَّفان حسب الموضع: تظهر rest في قائمة معطيات الدالة أو يسار إسناد التفكيك؛ وتظهر spread في قائمة المعطيات أو المصفوفة الحرفية أو الكائن الحرفي في الطرف الأيمن.`,
    ),
    sections: [
      {
        id: "rest",
        heading: bi("Rest parameters collect remaining values", "معطيات rest تجمع القيم المتبقية"),
        body: [
          bi(
            `In a function, ...numbers collects all remaining arguments into a real array. It must be the last parameter and only one rest parameter is allowed per function. Unlike the old arguments object, a rest parameter is a normal array so map, filter and length work directly.`,
            `في الدالة تجمع ...numbers جميع المعطيات المتبقية في مصفوفة حقيقية. ويجب أن تكون آخر معطى ويُسمح بمعطى rest واحد فقط لكل دالة. وخلافاً لكائن arguments القديم فإن معطى rest مصفوفة عادية لذا تعمل map وfilter وlength مباشرة.`,
          ),
          bi(
            `Rest also appears in destructuring. In arrays, const [first, ...others] = items puts the remaining items into a new array. In objects, const { password, ...safeUser } = user copies all properties except password into a new object — a common way to omit fields without mutating.`,
            `تظهر rest أيضاً في التفكيك. في المصفوفات يضع const [first, ...others] = items العناصر المتبقية في مصفوفة جديدة. وفي الكائنات ينسخ const { password, ...safeUser } = user كل الخصائص ما عدا password إلى كائن جديد — وهي طريقة شائعة لحذف حقول دون تعديل.`,
          ),
        ],
        code: [
          {
            label: "Rest parameters and rest in destructuring",
            language: "ts",
            code: `function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3);        // 6

const [first, ...others] = [10, 20, 30];
// first 10, others [20, 30]

const user = { id: 1, name: "Alex", password: "secret" };
const { password, ...safeUser } = user;
// safeUser = { id: 1, name: "Alex" }

function log(level: string, ...messages: string[]) {
  console.log(level, messages.join(" "));
}
log("INFO", "order", "saved"); // INFO order saved`,
          },
        ],
      },
      {
        id: "spread",
        heading: bi("Spread expands arrays and objects", "spread تفرد المصفوفات والكائنات"),
        body: [
          bi(
            `In a call, Math.max(...scores) passes each array item as a separate argument. In arrays, [...a, ...b] creates a new array combining both, and [...items] makes a shallow copy. In objects, { ...defaults, ...overrides } merges own enumerable properties from left to right, so later keys overwrite earlier ones.`,
            `في الاستدعاء يمرّر Math.max(...scores) كل عنصر في المصفوفة كمعطى منفصل. وفي المصفوفات ينشئ [...a, ...b] مصفوفة جديدة تجمع الاثنتين وينشئ [...items] نسخة سطحية. وفي الكائنات يدمج { ...defaults, ...overrides } الخصائص القابلة للتعداد من اليسار إلى اليمين فتحل المفاتيح اللاحقة محل السابقة.`,
          ),
          bi(
            `Spread copies are shallow: nested objects and arrays are still shared. Spreading a string into an array produces its characters: [..."abc"] is ["a", "b", "c"]. Spreading non-iterable plain values in an array context throws TypeError; object spread works on plain objects and ignores null/undefined safely.`,
            `نسخ spread سطحية: فالكائنات والمصفوفات المتداخلة تبقى مشتركة. ونشر نص في مصفوفة ينتج أحرفه: [..."abc"] هي ["a", "b", "c"]. ونشر قيم غير قابلة للتكرار في سياق مصفوفة يطلق TypeError؛ أما نشر الكائنات فيعمل على الكائنات العادية ويتجاهل null/undefined بأمان.`,
          ),
        ],
        code: [
          {
            label: "Spread in calls and literals",
            language: "ts",
            code: `const scores = [70, 95, 88];
Math.max(...scores);                 // 95
sum(...scores);                      // calls sum(70, 95, 88) earlier

const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b, 5];      // [1, 2, 3, 4, 5]
const copy = [...a];                 // new array

const defaults = { theme: "dark", lang: "en" };
const prefs = { theme: "light" };
const settings = { ...defaults, ...prefs }; // { theme: "light", lang: "en" }
const replaced = { ...defaults, ...prefs, lang: "ar" };`,
          },
        ],
        callout: { tone: "tip", title: bi("Later keys win", "المفاتيح اللاحقة تفوز"), body: bi("Order matters in object spread. Put defaults first and user overrides last; spread a value only once per key or the last occurrence wins.", "الترتيب مهم في نشر الكائنات. ضع الافتراضيات أولاً وتجاوزات المستخدم أخيراً؛ وانشر قيمة مرة واحدة لكل مفتاح وإلا فاز آخر ظهور.") },
      },
      {
        id: "patterns",
        heading: bi("Copy, add, remove and pass arrays safely", "انسخ وأضف واحذف ومرّر المصفوفات بأمان"),
        body: [
          bi(
            `Use spread and array methods instead of mutating: add with [...items, item], prepend with [item, ...items], remove with items.filter(...), update with items.map(...). To pass an array as separate arguments to a function that expects rest parameters, spread it at the call site: total(...items).`,
            `استخدم spread ودوال المصفوفات بدلاً من التعديل المباشر: أضف بـ [...items, item] وضَع في البداية بـ [item, ...items] واحذف بـ items.filter(...) وحدّث بـ items.map(...). ولمرير مصفوفة كمعطيات منفصلة إلى دالة تتوقع معطيات rest انشرها عند الاستدعاء: total(...items).`,
          ),
          bi(
            `Copying with spread is shallow. If you spread an object that contains a nested address and then mutate the copy's address, the original changes too. Copy nested branches along the path you modify or use structuredClone for plain data.`,
            `النسخ بـ spread سطحي. وإذا نشرت كائناً يحتوي عنواناً متداخلاً ثم عدّلت عنوان النسخة فتغيّر الأصل أيضاً. انسخ الفروع المتداخلة في المسار الذي تعدّله أو استخدم structuredClone للبيانات العادية.`,
          ),
        ],
        code: [
          {
            label: "Immutable operations with spread",
            language: "ts",
            code: `const items = ["Tea", "Cup"];
const added = [...items, "Book"];       // ["Tea", "Cup", "Book"]
const prepended = ["Book", ...items];   // ["Book", "Tea", "Cup"]
const removed = items.filter((i) => i !== "Cup"); // ["Tea"]

const cart = { id: 1, items: ["Tea"], total: 25 };
const next = { ...cart, items: [...cart.items, "Cup"], total: 65 };
// cart unchanged, next is a new object`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("One symbol, two directions", "رمز واحد باتجاهين"),
      body: bi(
        `Rest is a funnel: many separate values pour into one array or object. Spread is a fan: one array or object breaks into separate values or properties. Look at where the dots sit — parameter list or left side means rest; right side or argument list means spread.`,
        `rest قمع: قيم كثيرة منفصلة تصب في مصفوفة أو كائن واحد. وspread مروحة: مصفوفة أو كائن واحد يتفتت إلى قيم أو خصائص منفصلة. انظر إلى مكان النقاط — قائمة المعطيات أو الطرف الأيسر تعني rest؛ والطرف الأيمن أو قائمة الاستدعاء تعني spread.`,
      ),
    },
    check: {
      prompt: bi("What does sum(...[1, 2, 3]) do if sum is defined as function sum(...nums) { return nums.length; }?", "ماذا يفعل sum(...[1, 2, 3]) إذا عُرّفت sum كـ function sum(...nums) { return nums.length; }؟"),
      options: [
        { text: bi("It passes 1, 2 and 3 as separate arguments, so nums is [1, 2, 3] and it returns 3.", "يمرّر 1 و2 و3 كمعطيات منفصلة فتكون nums هي [1, 2, 3] ويعيد 3."), correct: true, feedback: bi("Correct. Spread at the call site expands the array into arguments.", "صحيح. تفرد spread عند الاستدعاء المصفوفة إلى معطيات.") },
        { text: bi("It passes one argument, the array, so nums is [[1, 2, 3]] and it returns 1.", "يمرّر معطى واحداً هو المصفوفة فتكون nums هي [[1, 2, 3]] ويعيد 1."), feedback: bi("Incorrect. That would be sum([1, 2, 3]) without the dots.", "غير صحيح. ذلك هو sum([1, 2, 3]) دون النقاط.") },
        { text: bi("It returns undefined.", "يعيد undefined."), feedback: bi("Incorrect. Spread is valid in an argument list.", "غير صحيح. spread صالح في قائمة المعطيات.") },
        { text: bi("It throws a SyntaxError.", "يطلق SyntaxError."), feedback: bi("Incorrect. The syntax is valid; spreading is allowed at call sites.", "غير صحيح. الصياغة صالحة والنشر مسموح عند الاستدعاء.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the spread lab on the right, then write and run each example in Node.js.", "استخدم مختبر spread على اليمين ثم اكتب وشغّل كل مثال في Node.js."),
    steps: [
      { id: "rest", title: bi("Write a rest-parameter function", "اكتب دالة بمعطى rest"), goal: bi("Accept any number of arguments as an array.", "اقبل أي عدد من المعطيات كمصفوفة."), explanation: [bi("Write sum(...numbers) using reduce. Call it with separate numbers and with a spread array. Confirm ...numbers is the last parameter.", "اكتب sum(...numbers) باستخدام reduce. استدعها بأرقام منفصلة وبمصفوفة منشورة. وتأكد أن ...numbers آخر معطى.")], code: [{ label: "Node.js", language: "ts", code: `const sum = (...numbers: number[]) => numbers.reduce((total, n) => total + n, 0);
console.log(sum(1, 2, 3));          // 6
console.log(sum(...[4, 5, 6]));    // 15
console.log(sum());                  // 0` }], expected: bi("It prints 6, 15 and 0 on three lines.", "تطبع 6 و15 و0 في ثلاثة أسطر."), verify: bi("Explain why sum(...[]) returns 0.", "اشرح لماذا تعيد sum(...[]) القيمة 0.") },
      { id: "merge", title: bi("Merge defaults with overrides immutably", "ادمج الافتراضيات مع التجاوزات دون تعديل"), goal: bi("Build a new settings object with later keys winning.", "ابنِ كائن إعدادات جديداً تفوز فيه المفاتيح اللاحقة."), explanation: [bi("Create defaults { theme: 'dark', lang: 'en', notifications: true } and user { theme: 'light' }. Merge them with object spread, confirm the original is unchanged, then override lang by placing it after the spread.", "أنشئ افتراضيات { theme: 'dark', lang: 'en', notifications: true } ومستخدم { theme: 'light' }. ادمجهما بنشر الكائنات وتأكد من عدم تغير الأصل ثم تجاوز lang بوضعه بعد النشر.")], code: [{ label: "Node.js", language: "ts", code: `const defaults = { theme: "dark", lang: "en", notifications: true };
const user = { theme: "light" };
const settings = { ...defaults, ...user };
console.log(settings); // { theme: "light", lang: "en", notifications: true }
const forcedLang = { ...defaults, ...user, lang: "ar" };
console.log(settings.theme, forcedLang.lang); // light ar` }], expected: bi("settings has light theme, en language, notifications true; forcedLang.lang is ar.", "تحتوي settings على سمة light ولغة en وإشعارات true؛ وforcedLang.lang تساوي ar."), verify: bi("Confirm defaults.theme is still dark and user was not modified.", "تأكد أن defaults.theme ما زالت dark وأن user لم يتغير.") },
      { id: "omit", title: bi("Omit fields and update arrays", "احذف حقولاً وحدّث المصفوفات"), goal: bi("Use rest destructuring to omit and spread to update.", "استخدم تفكيك rest للحذف وspread للتحديث."), explanation: [bi("Omit password from a user via object rest destructuring. Add and remove array items with spread and filter. Show the originals remain unchanged.", "احذف password من مستخدم عبر تفكيك rest للكائنات. وأضف عناصر مصفوفة واحذفها بـ spread وfilter. وأظهر بقاء الأصل دون تغيير.")], code: [{ label: "Node.js", language: "ts", code: `const user = { id: 1, name: "Alex", password: "secret" };
const { password: _omit, ...safeUser } = user;
console.log(safeUser); // { id: 1, name: "Alex" }
const items = ["Tea"];
const added = [...items, "Cup"];
const removed = added.filter((item) => item !== "Tea");
console.log(items, added, removed);` }], expected: bi("{ id: 1, name: 'Alex' }, ['Tea'], ['Tea', 'Cup'], ['Cup'].", "{ id: 1, name: 'Alex' } و['Tea'] و['Tea', 'Cup'] و['Cup']."), verify: bi("Original user and items are unchanged.", "يبقى المستخدم والمصفوفة الأصليان دون تغيير.") },
    ],
    finalResult: bi("You can use rest to collect values and spread to copy, merge and pass values without mutating originals.", "تستطيع استخدام rest لجمع القيم وspread للنسخ والدمج والتمرير دون تعديل الأصل."),
  },
  pitfalls: {
    intro: bi("Placing the three dots in the wrong spot or forgetting shallow copy behavior causes errors that look mysterious.", "وضع النقاط الثلاث في المكان الخطأ أو نسيان سلوك النسخ السطحي يسبب أخطاء تبدو غامضة."),
    items: [
      { id: "rest-last", title: bi("Putting rest before another parameter", "وضع rest قبل معطى آخر"), wrong: { label: "Bug", language: "ts", code: `function log(...messages: string[], level: string) {}\n// SyntaxError: A rest parameter must be last in a parameter list` }, why: bi("Rest collects all remaining arguments, so nothing can come after it — JavaScript could not know where rest ends and the next parameter begins.", "تجمع rest كل المعطيات المتبقية فلا يمكن أن يأتي شيء بعدها — فلا تستطيع JavaScript معرفة أين تنتهي rest ويبدأ المعطى التالي."), error: "SyntaxError: A rest parameter must be last in a parameter list.", fix: { label: "Fix", language: "ts", code: `function log(level: string, ...messages: string[]) {}\nlog("INFO", "saved", "ok");` }, fixExplanation: bi("Put fixed parameters first and the rest parameter last.", "ضع المعطيات الثابتة أولاً ومعطى rest أخيراً.") },
      { id: "spread-string", title: bi("Assuming spread copies deeply or behaves like concat with strings", "افتراض أن spread ينسخ بعمق أو يتصرف كدمج النصوص"), wrong: { label: "Bug", language: "ts", code: `const a = ["x"];\nconst b = [..."abc"]; // ["a", "b", "c"], not ["abc"]` }, why: bi("Spread iterates any iterable. Strings are iterable characters, so spreading a string creates an array of letters, not one string element.", "ينشر spread أي كائن قابل للتكرار. والنصوص قابلة للتكرار حرفاً حرفاً لذا ينشر النص مصفوفة أحرف لا عنصر نص واحد."), error: 'Expected ["abc"] but got ["a", "b", "c"].', fix: { label: "Fix", language: "ts", code: `const a = ["x"];\nconst b = [...a, "abc"]; // ["x", "abc"]` }, fixExplanation: bi("Wrap a string in brackets or append it explicitly; use spread only on the array you want to expand.", "غلّف النص بأقواس أو ألحقه صراحةً؛ واستخدم spread فقط على المصفوفة التي تريد نشرها.") },
      { id: "nested-spread", title: bi("Expecting object spread to deep-copy", "توقّع أن نشر الكائن ينسخ بعمق"), wrong: { label: "Bug", language: "ts", code: `const original = { name: "Alex", address: { city: "Cairo" } };\nconst copy = { ...original };\ncopy.address.city = "Giza";\n// original.address.city is "Giza" too` }, why: bi("Object spread copies top-level own enumerable properties. Nested objects are copied as references, exactly like a shallow copy.", "ينسخ نشر الكائن الخصائص العليا القابلة للتعداد فقط. وتُنسخ الكائنات المتداخلة كمراجع تماماً كالنسخ السطحي."), error: "Original nested data changes when the copy is edited.", fix: { label: "Fix", language: "ts", code: `const copy = { ...original, address: { ...original.address, city: "Giza" } };` }, fixExplanation: bi("Spread each nested level you modify along the path, or use structuredClone for a deep copy of plain data.", "انشر كل مستوى متداخل تعدّله في المسار أو استخدم structuredClone لنسخة عميقة من البيانات العادية.") },
    ],
  },
  practice: {
    intro: bi("Run these in Node.js and keep the outputs.", "شغّل هذه في Node.js واحفظ المخرجات."),
    tasks: [
      { id: "rest-stats", kind: "code", title: bi("Write rest-parameter helpers", "اكتب دوال مساعدة بمعطيات rest"), instructions: [bi("Write sum(...numbers) and average(...scores). average returns 0 for no scores and otherwise sum / scores.length.", "اكتب sum(...numbers) وaverage(...scores). تعيد average القيمة 0 عند عدم وجود نتائج وإلا sum / scores.length."), bi("Call both with separate values and by spreading an array. Print results.", "استدعِ الاثنتين بقيم منفصلة وبنشر مصفوفة. واطبع النتائج.")], hints: [bi("Inside the function, ...numbers is a normal array; use reduce and length.", "داخل الدالة تكون ...numbers مصفوفة عادية؛ استخدم reduce وlength."), bi("Pass arrays with sum(...values), not sum(values).", "مرّر المصفوفات بـ sum(...values) لا sum(values).")], solution: { label: "Reference", language: "ts", code: `const sum = (...numbers: number[]) => numbers.reduce((a, b) => a + b, 0);
const average = (...scores: number[]) => scores.length ? sum(...scores) / scores.length : 0;
const values = [10, 20, 30];
console.log(sum(1, 2, 3), sum(...values)); // 6 60
console.log(average(), average(...values)); // 0 20` }, expected: bi("It prints 6 60 for sum and 0 20 for average.", "تطبع 6 60 لدالة sum و0 20 لدالة average."), verify: bi("Empty args return 0 and spread calls match separate arguments.", "المعطيات الفارغة تعيد 0 والاستدعاءات المنشورة تطابق المعطيات المنفصلة.") },
      { id: "merge-config", kind: "code", title: bi("Merge config and omit secrets", "ادمج الإعداد واحذف الأسرار"), instructions: [bi("Write mergeConfig(defaults, overrides) returning a new object where overrides win. Verify defaults is unchanged.", "اكتب mergeConfig(defaults, overrides) تعيد كائناً جديداً تفوز فيه overrides. وتأكد من بقاء defaults دون تغيير."), bi("Write publicUser(user) that returns a copy without password using object rest destructuring, and addItem(items, item) returning a new array.", "اكتب publicUser(user) تعيد نسخة بلا password باستخدام تفكيك rest للكائنات وaddItem(items, item) تعيد مصفوفة جديدة.")], hints: [bi("mergeConfig: return { ...defaults, ...overrides }.", "mergeConfig: أعِد { ...defaults, ...overrides }."), bi("Omit with const { password, ...rest } = user; return rest.", "احذف بـ const { password, ...rest } = user; ثم أعِد rest.")], solution: { label: "Reference", language: "ts", code: `const mergeConfig = <T extends object>(defaults: T, overrides: Partial<T>): T => ({ ...defaults, ...overrides });
const publicUser = ({ password: _password, ...user }: { id: number; name: string; password: string }) => user;
const addItem = <T,>(items: T[], item: T): T[] => [...items, item];

const defaults = { theme: "dark", lang: "en" };
const merged = mergeConfig(defaults, { theme: "light" });
console.log(merged, defaults.theme); // { theme: "light", lang: "en" } dark
const user = { id: 1, name: "Alex", password: "secret" };
console.log(publicUser(user)); // { id: 1, name: "Alex" }
const list = ["Tea"];
console.log(addItem(list, "Cup"), list); // ["Tea", "Cup"] ["Tea"]` }, expected: bi("Merged overrides apply, original defaults and user stay intact, and new arrays are created.", "تُطبَّق التجاوزات المدمجة ويبقى الأصلان defaults وuser سليمين وتُنشأ مصفوفات جديدة."), verify: bi("Confirm no original object or array is modified by any function.", "تأكد من عدم تعديل أي كائن أو مصفوفة أصلية بواسطة أي دالة.") },
    ],
    rubricIntro: bi("Tick the rubric after both tasks pass and you can explain rest vs spread by position.", "حدّد معايير بعد نجاح المهمتين وقدرتك على شرح rest مقابل spread حسب الموضع."),
  },
  review: {
    quiz: [
      { id: "quiz-rest", kind: "mcq", prompt: bi("Where can a rest parameter appear in a function signature?", "أين يمكن أن يظهر معطى rest في توقيع الدالة؟"), options: [{ text: bi("Only as the last parameter.", "كآخر معطى فقط."), correct: true, feedback: bi("Correct. It collects everything remaining, so nothing may follow it.", "صحيح. يجمع كل ما تبقى فلا يجوز أن يتبعه شيء.") }, { text: bi("Anywhere in the parameter list.", "في أي مكان في قائمة المعطيات."), feedback: bi("Incorrect. A parameter after rest makes the syntax invalid.", "غير صحيح. وجود معطى بعد rest يجعل الصياغة غير صالحة.") }, { text: bi("Only inside arrow functions.", "داخل الدوال السهمية فقط."), feedback: bi("Incorrect. Rest parameters work in all function forms.", "غير صحيح. تعمل معطيات rest في جميع أشكال الدوال.") }, { text: bi("Only as the first parameter.", "كأول معطى فقط."), feedback: bi("Incorrect. It must be last, not first.", "غير صحيح. يجب أن يكون أخيراً لا أولاً.") }] },
      { id: "quiz-object-spread", kind: "output-prediction", prompt: bi("What does settings equal?", "إلى ماذا تساوي settings؟"), code: { label: "Console", language: "ts", code: `const a = { theme: "dark", lang: "en" };\nconst b = { theme: "light" };\nconst settings = { ...a, ...b, lang: "ar" };\nconsole.log(settings);` }, options: [{ text: bi('{ theme: "light", lang: "ar" }', '{ theme: "light", lang: "ar" }'), correct: true, feedback: bi("Correct. Later spread and explicit keys override earlier ones.", "صحيح. النشر والمفاتيح اللاحقة تحل محل السابقة.") }, { text: bi('{ theme: "dark", lang: "en" }', '{ theme: "dark", lang: "en" }'), feedback: bi("Incorrect. Overrides after the spreads replace the earlier values.", "غير صحيح. التجاوزات بعد النشر تستبدل القيم السابقة.") }, { text: bi('{ theme: "dark", lang: "ar" }', '{ theme: "dark", lang: "ar" }'), feedback: bi("Incorrect. b overrides theme to light.", "غير صحيح. يستبدل b السمة theme إلى light.") }, { text: bi('{ theme: "light", lang: "en" }', '{ theme: "light", lang: "en" }'), feedback: bi("Incorrect. The explicit lang: \"ar\" comes last and wins.", "غير صحيح. المفتاح الصريح lang: \"ar\" يأتي أخيراً ويفوز.") }] },
      { id: "quiz-omit", kind: "mcq", prompt: bi("Which code creates a copy of user without the password property?", "أي كود ينشئ نسخة من user دون خاصية password؟"), options: [{ text: bi("const { password, ...rest } = user;", "const { password, ...rest } = user;"), correct: true, feedback: bi("Correct. Object rest collects the remaining properties into a new object.", "صحيح. تجمع rest للكائنات الخصائص المتبقية في كائن جديد.") }, { text: bi("delete user.password;", "delete user.password;"), feedback: bi("Incorrect. That mutates the original user object.", "غير صحيح. ذلك يعدّل كائن user الأصلي.") }, { text: bi("const rest = user.slice(1);", "const rest = user.slice(1);"), feedback: bi("Incorrect. slice is for arrays, not plain objects.", "غير صحيح. slice للمصفوفات لا الكائنات العادية.") }, { text: bi("const rest = [...user];", "const rest = [...user];"), feedback: bi("Incorrect. Plain objects are not iterable; array spread throws TypeError.", "غير صحيح. الكائنات العادية غير قابلة للتكرار ونشر المصفوفة يطلق TypeError.") }] },
    ],
    interview: [
      { question: bi("What is the difference between rest and spread? How do you tell which one you are using?", "ما الفرق بين rest وspread وكيف تعرف أيهما تستخدم؟"), answer: bi("They use the same ... syntax. Rest appears in a function parameter list or on the left side of a destructuring assignment and collects remaining values into a new array or object. Spread appears in an argument list, array literal or object literal on the right side and expands an iterable or object into individual values or properties.", "يستخدمان الصياغة نفسها .... تظهر rest في قائمة معطيات الدالة أو يسار إسناد التفكيك وتجمع القيم المتبقية في مصفوفة أو كائن جديد. وتظهر spread في قائمة المعطيات أو المصفوفة الحرفية أو الكائن الحرفي في الطرف الأيمن وتفرد الكائن القابل للتكرار أو الكائن إلى قيم أو خصائص منفصلة.") },
      { question: bi("Why is { ...defaults, ...overrides } common in React and what limitation should you remember?", "لماذا يشيع { ...defaults, ...overrides } في React وما القيد الذي يجب تذكره؟"), answer: bi("It creates a new object so React sees a new reference, and later keys override earlier ones, so defaults stay intact while user options win. The limitation is that spread is shallow: nested objects remain shared references, so mutating a nested property in the result also mutates the original unless you copy each nested path or use structuredClone.", "ينشئ كائناً جديداً فيرى React مرجعاً جديداً وتحل المفاتيح اللاحقة محل السابقة فتبقى الافتراضيات سليمة وتفوز خيارات المستخدم. والقيد أن النشر سطحي: تبقى الكائنات المتداخلة كمراجع مشتركة لذا فإن تعديل خاصية متداخلة في النتيجة يعدّل الأصل أيضاً ما لم تنسخ كل مسار متداخل أو تستخدم structuredClone.") },
    ],
    summary: [
      bi("Rest collects: in parameters (...args) and in destructuring ([first, ...rest], { password, ...safe }). It must be last in parameter lists.", "تجمع rest: في المعطيات (...args) وفي التفكيك ([first, ...rest] و{ password, ...safe }). ويجب أن تكون أخيراً في قوائم المعطيات."),
      bi("Spread expands: in calls fn(...args), arrays [...a, ...b] and objects { ...a, ...b }; later keys win.", "تفرد spread: في الاستدعاءات fn(...args) والمصفوفات [...a, ...b] والكائنات { ...a, ...b }؛ والمفاتيح اللاحقة تفوز."),
      bi("Both array and object spread create shallow copies; nested objects still need explicit copies or structuredClone.", "ينشئ نشر المصفوفات والكائنات نسخاً سطحية؛ وتحتاج الكائنات المتداخلة نسخاً صريحة أو structuredClone."),
      bi("Prefer spread/filter/map over push/splice to keep React state immutable.", "فضّل spread/filter/map على push/splice لإبقاء حالة React غير معدَّلة."),
    ],
    mastery: [
      bi("I can write functions with rest parameters and call them with spread arrays.", "أستطيع كتابة دوال بمعطيات rest واستدعاءها بمصفوفات منشورة."),
      bi("I can merge objects with spread and predict which key wins.", "أستطيع دمج الكائنات بـ spread وتوقع أي مفتاح يفوز."),
      bi("I can omit object fields and update arrays without mutation.", "أستطيع حذف حقول كائن وتحديث المصفوفات دون تعديل مباشر."),
      bi("I can explain the shallow-copy limitation of spread.", "أستطيع شرح قيد النسخ السطحي في spread."),
    ],
  },
};
