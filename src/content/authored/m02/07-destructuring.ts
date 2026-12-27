import { bi, type AuthoredLesson } from "../types";

export const destructuring: AuthoredLesson = {
  id: "m02-l34",
  moduleId: "m02",
  demo: "jsDestructuring",
  cover: "jsDestructuring",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Destructuring is pattern matching for assignment: you describe the shape you want and JavaScript pulls values out of objects and arrays into named variables.`,
      `التفكيك (Destructuring) هو مطابقة أنماط للإسناد: تصف الشكل الذي تريده فتستخرج JavaScript القيم من الكائنات والمصفوفات إلى متغيرات مسماة.`,
    ),
    why: bi(
      `React Native props, API responses and hook results are objects and arrays. Destructuring makes code shorter and clearer: function Card({ title, count }) instead of props.title everywhere, and const [state, setState] = useState(0).`,
      `خصائص React Native واستجابات API ونتائج الخطافات كائنات ومصفوفات. يجعل التفكيك الكود أقصر وأوضح: الدالة Card({ title, count }) بدلاً من props.title في كل مكان وconst [state, setState] = useState(0).`,
    ),
    useCases: [
      { title: bi("Component props", "خصائص المكوّنات"), detail: bi("Destructure props directly in the parameter list with defaults.", "فكّك الخصائص مباشرة في قائمة المعطيات مع قيم افتراضية.") },
      { title: bi("API payloads", "حمولات API"), detail: bi("Extract nested fields and rename them to local names in one line.", "استخرج الحقول المتداخلة وأعد تسميتها لأسماء محلية في سطر واحد.") },
      { title: bi("Hooks and tuples", "الخطافات والأزواج"), detail: bi("const [count, setCount] = useState(0) unpacks array results by position.", "يفكّ const [count, setCount] = useState(0) نتائج المصفوفات حسب الموضع.") },
    ],
    prerequisites: [
      bi("You can create objects and arrays and read properties with dot notation.", "تستطيع إنشاء الكائنات والمصفوفات وقراءة الخصائص بنقطة."),
      bi("You know const/let and default function parameters.", "تعرف const/let ومعطيات الدوال الافتراضية."),
    ],
    objectives: [
      bi("Destructure objects with renaming, defaults and nested paths.", "فكّك الكائنات مع إعادة التسمية والقيم الافتراضية والمسارات المتداخلة."),
      bi("Destructure arrays by position, skipping values and swapping variables.", "فكّك المصفوفات حسب الموضع وتخطَّ القيم وبدّل المتغيرات."),
      bi("Use destructuring safely in function parameters and API data.", "استخدم التفكيك بأمان في معطيات الدوال وبيانات API."),
    ],
    outcomes: [
      bi("You can rewrite props.title and props.count as a destructured parameter.", "تستطيع إعادة كتابة props.title وprops.count كمعطى مفكَّك."),
      bi("You can extract nested API fields with defaults without crashing on missing data.", "تستطيع استخراج حقول API متداخلة مع قيم افتراضية دون الانهيار على البيانات المفقودة."),
      bi("You can swap two variables in one array destructuring line.", "تستطيع تبديل متغيرين في سطر تفكيك مصفوفة واحد."),
    ],
  },
  concept: {
    intro: bi(
      `Destructuring uses the same brackets as array and object literals on the left side of an assignment. Object patterns match by property name; array patterns match by position. The original object or array is not modified.`,
      `يستخدم التفكيك الأقواس نفسها المستخدمة في المصفوفات والكائنات الحرفية على يسار الإسناد. تطابق أنماط الكائنات حسب اسم الخاصية وتطابق أنماط المصفوفات حسب الموضع. ولا يُعدَّل الكائن أو المصفوفة الأصلية.`,
    ),
    sections: [
      {
        id: "objects",
        heading: bi("Object destructuring: names, defaults and renaming", "تفكيك الكائنات: الأسماء والافتراضيات وإعادة التسمية"),
        body: [
          bi(
            `const { name, age } = user creates variables named after the keys. A default applies when the value is undefined: const { role = "guest" } = user. To rename, use a colon: const { name: userName } = user creates userName, not name.`,
            `ينشئ const { name, age } = user متغيرات بأسماء المفاتيح. وتُطبَّق القيمة الافتراضية عندما تكون القيمة undefined: const { role = "guest" } = user. ولإعادة التسمية استخدم النقطتين: const { name: userName } = user ينشئ userName لا name.`,
          ),
          bi(
            `Nested objects are destructured by nesting the pattern: const { address: { city } } = user. When a nested object may be missing, add a default for the whole branch: const { address: { city } = {} } = user; then city is undefined instead of throwing.`,
            `تُفكَّك الكائنات المتداخلة بتداخل النمط: const { address: { city } } = user. وعندما يكون الكائن المتداخل مفقوداً محتملاً أضف قيمة افتراضية للفرع كله: const { address: { city } = {} } = user؛ فتكون city قيمة undefined بدلاً من إطلاق خطأ.`,
          ),
        ],
        code: [
          {
            label: "Object patterns",
            language: "ts",
            code: `const user = { id: 7, name: "Alex", role: "student", address: { city: "Cairo" } };

const { name, id } = user;             // name "Alex", id 7
const { role = "guest" } = user;       // "student"
const { name: userName } = user;       // userName is "Alex" (no variable called name)
const { address: { city } } = user;    // city "Cairo"
const { address: { city: home = "Giza" } = {} } = user;`,
          },
        ],
      },
      {
        id: "arrays",
        heading: bi("Array destructuring: position, holes and nested arrays", "تفكيك المصفوفات: الموضع والفجوات والمصفوفات المتداخلة"),
        body: [
          bi(
            `Array patterns assign by index: const [first, second] = items. Use an empty slot to skip: const [, second] = items. Defaults work the same way as in objects: const [x = 0, y = 0] = point.`,
            `تُسند أنماط المصفوفات حسب الفهرس: const [first, second] = items. واستخدم فراغاً للتخطي: const [, second] = items. وتعمل القيم الافتراضية بالطريقة نفسها: const [x = 0, y = 0] = point.`,
          ),
          bi(
            `Destructuring also swaps values without a temporary: [a, b] = [b, a]. Nested arrays use nested brackets, and rest syntax collects the remaining items into a new array: const [head, ...tail] = items.`,
            `يفكّك التفكيك أيضاً قيم التبديل دون متغير مؤقت: [a, b] = [b, a]. وتستخدم المصفوفات المتداخلة أقواساً متداخلة ويجمع صيغة rest العناصر المتبقية في مصفوفة جديدة: const [head, ...tail] = items.`,
          ),
        ],
        code: [
          {
            label: "Array patterns",
            language: "ts",
            code: `const [first, second] = ["a", "b", "c"]; // "a", "b"
const [, skipFirst] = ["a", "b", "c"];    // "b"
const [x = 0, y = 0] = [5];               // x 5, y 0
const [head, ...tail] = [1, 2, 3];        // head 1, tail [2, 3]
let p = 1, q = 2;
[p, q] = [q, p];                          // p 2, q 1
const [[a, b], [c]] = [[1, 2], [3]];`,
          },
        ],
      },
      {
        id: "params-nested",
        heading: bi("Destructuring in function parameters", "التفكيك في معطيات الدوال"),
        body: [
          bi(
            `Function parameters can be object or array patterns. function Button({ label, disabled = false }) reads clearer than props.label everywhere. When the whole props object might be omitted, default the parameter to an empty object: function Card({ title = "Untitled" } = {}).`,
            `تستطيع معطيات الدوال أن تكون أنماط كائنات أو مصفوفات. الدالة function Button({ label, disabled = false }) أوضح من props.label في كل مكان. وعندما يكون كائن الخصائص كاملاً محتمل الحذف اجعل المعطى افتراضياً كائناً فارغاً: function Card({ title = "Untitled" } = {}).`,
          ),
          bi(
            `A default in the pattern applies when the property is undefined, not when the whole parameter is missing unless you default the parameter itself. For React Native props this is ideal: callers pass only what they need and defaults fill the rest.`,
            `تُطبَّق القيمة الافتراضية في النمط عندما تكون الخاصية undefined لا عندما يكون المعطى كله مفقوداً إلا إذا جعلت المعطى نفسه افتراضياً. وهذا مثالي لخصائص React Native: يمرّر المستدعون ما يحتاجونه فقط وتملأ القيم الافتراضية الباقي.`,
          ),
        ],
        code: [
          {
            label: "Props-style destructuring",
            language: "ts",
            code: `function Badge({ label, count = 0, tone = "neutral" }: {
  label: string;
  count?: number;
  tone?: string;
}) {
  return \`\${label}: \${count} (\${tone})\`;
}
Badge({ label: "Inbox" });                       // "Inbox: 0 (neutral)"
Badge({ label: "Inbox", count: 3, tone: "info" }); // "Inbox: 3 (info)"

const order = { customer: { name: "Sara" }, items: ["Tea"] };
const { customer: { name }, items: [firstItem] } = order;`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Stencils laid over the data", "قوالب توضع فوق البيانات"),
      body: bi(
        `Think of the left side as a stencil with holes named after keys (objects) or numbered by position (arrays). Lay the stencil over the value and each hole pulls out the matching piece. You never cut the original object.`,
        `تخيّل الجانب الأيسر قالباً به ثقوب مسماة بأسماء المفاتيح (للكائنات) أو مرقمة بالموضع (للمصفوفات). ضع القالب فوق القيمة فيسحب كل ثقب القطعة المطابقة. ولا تقص الكائن الأصلي أبداً.`,
      ),
    },
    check: {
      prompt: bi('What are the values of a and b after const { x: a, y = 2 } = { x: 1 }?', "ما قيمتا a وb بعد const { x: a, y = 2 } = { x: 1 }؟"),
      options: [
        { text: bi("a is 1 and y is 2", "a تساوي 1 وy تساوي 2"), correct: true, feedback: bi("Correct. : a renames x to a, and y uses its default because it is missing.", "صحيح. تعيد : a تسمية x إلى a وتستخدم y قيمتها الافتراضية لأنها مفقودة.") },
        { text: bi("a is undefined because x was renamed", "a تساوي undefined لأن x أُعيدت تسميته"), feedback: bi("Incorrect. Renaming maps the property x into the new local name a.", "غير صحيح. إعادة التسمية تربط الخاصية x بالاسم المحلي الجديد a.") },
        { text: bi("x is 1 and y is 2", "x تساوي 1 وy تساوي 2"), feedback: bi("Incorrect. With the colon syntax the local variable is a, not x.", "غير صحيح. مع صيغة النقطتين يكون المتغير المحلي a لا x.") },
        { text: bi("Syntax error", "خطأ في الصياغة"), feedback: bi("Incorrect. The pattern is valid destructuring.", "غير صحيح. النمط تفكيك صالح.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the destructuring lab on the right, then run the same snippets in Node.js.", "استخدم مختبر التفكيك على اليمين ثم شغّل القطع نفسها في Node.js."),
    steps: [
      { id: "object-step", title: bi("Extract object fields with defaults and rename", "استخرج حقول الكائن بقيم افتراضية وإعادة تسمية"), goal: bi("Read API-like data safely in one declaration.", "اقرأ بيانات شبيهة بـ API بأمان في تعريف واحد."), explanation: [bi("Destructure a product object into id, title, price with default 0, and rename category to categoryName. Test missing category and price fields.", "فكّك كائن منتج إلى id وtitle وprice بقيمة افتراضية 0 وأعد تسمية category إلى categoryName. واختبر حقلي category وprice المفقودين.")], code: [{ label: "Node.js", language: "ts", code: `const product = { id: 10, title: "Tea", category: "drinks" };
const { id, title, price = 0, category: categoryName } = product;
console.log(id, title, price, categoryName); // 10 Tea 0 drinks` }], expected: bi("It prints 10, Tea, 0 and drinks on one line.", "تطبع 10 وTea و0 وdrinks في سطر واحد."), verify: bi("Remove category from product and confirm categoryName becomes undefined without throwing.", "احذف category من product وتأكد من أن categoryName تصبح undefined دون إطلاق خطأ.") },
      { id: "nested-step", title: bi("Safely extract nested data", "استخرج البيانات المتداخلة بأمان"), goal: bi("Avoid TypeError when a nested object is missing.", "تجنّب TypeError عندما يكون كائن متداخل مفقوداً."), explanation: [bi("Destructure user.address.city with a default empty object for address. Then try removing address entirely and compare the safe version with the crashing version.", "فكّك user.address.city بقيمة افتراضية كائن فارغ لـ address. ثم جرّب حذف address كلياً وقارن النسخة الآمنة بالنسخة المنهارة.")], code: [{ label: "Node.js", language: "ts", code: `const response = { user: { name: "Alex" } };
const { user: { name, address: { city } = {} } } = response;
console.log(name, city); // Alex undefined
// const { user: { address: { city: c } } } = response; // TypeError` }], expected: bi("Alex undefined; the unsafe version throws TypeError.", "Alex undefined؛ والنسخة غير الآمنة تطلق TypeError."), verify: bi("Add address: { city: 'Cairo' } to response and confirm city prints Cairo.", "أضف address: { city: 'Cairo' } إلى response وتأكد من طباعة city للقيمة Cairo.") },
      { id: "array-step", title: bi("Use array destructuring for tuples and swaps", "استخدم تفكيك المصفوفات للأزواج والتبديل"), goal: bi("Unpack positions, skip items and swap variables.", "فكّك المواضع وتخطَّ العناصر وبدّل المتغيرات."), explanation: [bi("Destructure [state, setState] from a function result, skip the first item with a hole, collect the rest into an array, and swap two variables in one line.", "فكّك [state, setState] من نتيجة دالة وتخطَّ العنصر الأول بفراغ واجمع الباقي في مصفوفة وبدّل متغيرين في سطر.")], code: [{ label: "Node.js", language: "ts", code: `const hookResult = ["idle", () => {}];
const [status, setStatus] = hookResult;
const [, second] = ["a", "b", "c"];
const [head, ...rest] = [1, 2, 3, 4];
let p = 1, q = 2;
[p, q] = [q, p];
console.log(typeof setStatus, second, head, rest, p, q);` }], expected: bi('"function", "b", 1, [2, 3, 4], 2, 1', '"function" و"b" و1 و[2, 3, 4] و2 و1'), verify: bi("Explain why [p, q] = [q, p] swaps without a temporary variable.", "اشرح لماذا يبدّل [p, q] = [q, p] دون متغير مؤقت.") },
    ],
    finalResult: bi("You can unpack objects and arrays by shape, apply defaults and rename safely in parameters and nested data.", "تستطيع فكّ الكائنات والمصفوفات حسب الشكل وتطبيق القيم الافتراضية وإعادة التسمية بأمان في المعطيات والبيانات المتداخلة."),
  },
  pitfalls: {
    intro: bi("Destructuring is concise, but three patterns cause runtime crashes or silent undefined values.", "التفكيك موجز، لكن ثلاثة أنماط تسبب انهياراً وقت التشغيل أو قيم undefined صامتة."),
    items: [
      { id: "null-destructure", title: bi("Destructuring null or undefined", "تفكيك null أو undefined"), wrong: { label: "Bug", language: "ts", code: `const { name } = response.user; // response.user is undefined\n// TypeError: Cannot destructure property 'name'` }, why: bi("Destructuring reads properties from the right-hand value. If that value is null or undefined, JavaScript throws before any default inside the pattern can apply.", "يقرأ التفكيك الخصائص من القيمة اليمنى. وإذا كانت null أو undefined تطلق JavaScript خطأً قبل تطبيق أي قيمة افتراضية داخل النمط."), error: "TypeError: Cannot destructure property 'name' of 'response.user' as it is undefined.", fix: { label: "Fix", language: "ts", code: `const { name } = response.user ?? {};\n// or check first:\nif (response.user) { const { name } = response.user; }` }, fixExplanation: bi("Default the right-hand side with ?? {}, or guard before destructuring. Defaults inside the pattern only handle undefined properties, not an undefined parent value.", "اجعل الطرف الأيمن افتراضياً عبر ?? {} أو افحص قبل التفكيك. القيم الافتراضية داخل النمط تعالج الخصائص undefined فقط لا القيمة الأب undefined.") },
      { id: "missing-default", title: bi("Expecting defaults to handle null", "توقّع أن تعالج القيم الافتراضية null"), wrong: { label: "Bug", language: "ts", code: `const { city = "Unknown" } = { city: null };\nconsole.log(city); // null, not "Unknown"` }, why: bi("Object default values trigger only for undefined. null is an explicit value and is kept.", "تعمل القيم الافتراضية للكائنات مع undefined فقط. أما null فقيمة صريحة وتبقى كما هي."), error: "city prints null instead of the fallback.", fix: { label: "Fix", language: "ts", code: `const { city } = { city: null };\nconst label = city ?? "Unknown"; // "Unknown"` }, fixExplanation: bi("Apply ?? when null is also considered missing; keep the destructuring default for undefined-only cases.", "طبّق ?? عندما يُعد null مفقوداً أيضاً؛ وأبقِ افتراضي التفكيك لحالات undefined فقط.") },
      { id: "rename-order", title: bi("Wrong rename syntax", "صياغة إعادة تسمية خاطئة"), wrong: { label: "Bug", language: "ts", code: `const { name = userName } = user;\n// this is a DEFAULT, not a rename` }, why: bi("= in a pattern assigns a default value. Renaming property name to local variable userName uses a colon.", "يعيّن = في النمط قيمة افتراضية. أما إعادة تسمية الخاصية name إلى متغير محلي userName فتستخدم النقطتين."), error: "userName is undefined or ReferenceError: userName is not defined", fix: { label: "Fix", language: "ts", code: `const { name: userName } = user;` }, fixExplanation: bi("Use property: localName for renaming and property = defaultValue for defaults; both can combine: { name: userName = 'Guest' }.", "استخدم property: localName لإعادة التسمية وproperty = defaultValue للافتراضي ويمكن دمجهما: { name: userName = \"Guest\" }.") },
    ],
  },
  practice: {
    intro: bi("Write these functions in Node.js and compare only after trying.", "اكتب هذه الدوال في Node.js وقارن بعد المحاولة فقط."),
    tasks: [
      { id: "extract-order", kind: "code", title: bi("Extract order data with safe defaults", "استخرج بيانات طلب بقيم افتراضية آمنة"), instructions: [bi("Write describeOrder(order) that destructures customer.name, items[0] as firstItem, and total with default 0. Return a sentence: customer, first item and total.", "اكتب describeOrder(order) التي تفكّك customer.name وitems[0] كـ firstItem وtotal بقيمة افتراضية 0. وأعد جملة تتضمن العميل وأول عنصر والمجموع."), bi("Test with a complete order and with { customer: { name: 'Alex' }, items: [] }. It must not crash.", "اختبرها بطلب كامل وبـ { customer: { name: 'Alex' }, items: [] }. يجب ألا تنهار.")], hints: [bi("Default the first item with firstItem = \"none\".", "اجعل أول عنصر افتراضياً firstItem = \"none\"."), bi("For missing items array use items: [firstItem = \"none\"] = [].", "لمصفوفة items المفقودة استخدم items: [firstItem = \"none\"] = [].")], solution: { label: "Reference", language: "ts", code: `type Order = { customer: { name: string }; items?: string[]; total?: number };
function describeOrder(order: Order): string {
  const {
    customer: { name },
    items: [firstItem = "none"] = [],
    total = 0,
  } = order;
  return \`\${name} ordered \${firstItem} totaling \${total} EGP\`;
}
console.log(describeOrder({ customer: { name: "Alex" }, items: ["Tea"], total: 25 }));
console.log(describeOrder({ customer: { name: "Alex" }, items: [] }));` }, expected: bi("Alex ordered Tea totaling 25 EGP; Alex ordered none totaling 0 EGP.", "Alex ordered Tea totaling 25 EGP؛ وAlex ordered none totaling 0 EGP."), verify: bi("Run both cases and confirm no TypeError is thrown.", "شغّل الحالتين وتأكد من عدم إطلاق TypeError.") },
      { id: "swap-rest", kind: "code", title: bi("Swap, skip and collect", "بدّل وتخطَّ واجمع"), instructions: [bi("Write code that swaps a and b in one line, skips the first two entries of [10, 20, 30, 40, 50] and collects the rest into remaining, then destructures a nested [[1, 2], [3]] into one, two, three.", "اكتب كوداً يبدّل a وb في سطر واحد ويتخطى أول مدخلين من [10, 20, 30, 40, 50] ويجمع الباقي في remaining ثم يفكّك [[1, 2], [3]] إلى one وtwo وthree."), bi("Print all values and explain how array positions map to variables.", "اطبع كل القيم واشرح كيف ترتبط مواضع المصفوفة بالمتغيرات.")], hints: [bi("Two commas skip two positions: const [, , ...remaining] = list.", "فاصلان يتخطيان موضعين: const [, , ...remaining] = list."), bi("Nested pattern: const [[one, two], [three]] = [[1, 2], [3]].", "النمط المتداخل: const [[one, two], [three]] = [[1, 2], [3]].")], solution: { label: "Reference", language: "ts", code: `let a = "first", b = "second";
[a, b] = [b, a];
const [, , ...remaining] = [10, 20, 30, 40, 50];
const [[one, two], [three]] = [[1, 2], [3]];
console.log(a, b, remaining, one, two, three);` }, expected: bi("It prints second first [30, 40, 50] 1 2 3 in that order.", "تطبع second first [30, 40, 50] 1 2 3 بهذا الترتيب."), verify: bi("Every value is correct and the nested pattern explanation matches the output.", "كل قيمة صحيحة وشرح النمط المتداخل يطابق المخرجات.") },
    ],
    rubricIntro: bi("Tick the rubric after both tasks run and you can explain the patterns line by line.", "حدّد معايير بعد تشغيل المهمتين وقدرتك على شرح الأنماط سطراً بسطر."),
  },
  review: {
    quiz: [
      { id: "quiz-default", kind: "output-prediction", prompt: bi("What does this print?", "ماذا تطبع هذه القطعة؟"), code: { label: "Console", language: "ts", code: `const { a = 1, b = 2, c = 3 } = { a: 10, b: undefined };\nconsole.log(a, b, c);` }, options: [{ text: bi("10 2 3", "10 2 3"), correct: true, feedback: bi("Correct. a keeps 10, b uses its default because it is undefined, c uses its default.", "صحيح. تحتفظ a بالقيمة 10 وتستخدم b افتراضيها لأنها undefined وتستخدم c افتراضيها.") }, { text: bi("10 undefined 3", "10 undefined 3"), feedback: bi("Incorrect. An undefined property triggers the default.", "غير صحيح. الخاصية undefined تشغّل القيمة الافتراضية.") }, { text: bi("1 2 3", "1 2 3"), feedback: bi("Incorrect. a is present with value 10 and overrides its default.", "غير صحيح. a موجودة بقيمة 10 وتحل محل افتراضيها.") }, { text: bi("10 2 undefined", "10 2 undefined"), feedback: bi("Incorrect. c is missing and receives its default 3.", "غير صحيح. c مفقودة وتستلم افتراضيها 3.") }] },
      { id: "quiz-nested", kind: "mcq", prompt: bi("Which pattern safely reads city from a response whose user field may be undefined?", "أي نمط يقرأ city بأمان من استجابة قد يكون فيها user غير معرّف؟"), options: [{ text: bi("const { user: { city } = {} } = response;", "const { user: { city } = {} } = response;"), correct: true, feedback: bi("Correct. The default {} prevents destructuring undefined.", "صحيح. القيمة الافتراضية {} تمنع تفكيك undefined.") }, { text: bi("const { user: { city } } = response;", "const { user: { city } } = response;"), feedback: bi("Incorrect. This throws TypeError when user is undefined.", "غير صحيح. هذا يطلق TypeError عندما يكون user قيمة undefined.") }, { text: bi("const [user, city] = response;", "const [user, city] = response;"), feedback: bi("Incorrect. Array patterns match by position, not keys.", "غير صحيح. أنماط المصفوفات تطابق بالموضع لا بالمفاتيح.") }, { text: bi("const { city = user } = response;", "const { city = user } = response;"), feedback: bi("Incorrect. That reads city from the top level and defaults it to a variable, not nested user.", "غير صحيح. يقرأ city من المستوى الأعلى ويجعل افتراضيها متغيراً لا user المتداخل.") }] },
      { id: "quiz-array", kind: "mcq", prompt: bi("What is the value of second after const [, second] = [10, 20, 30]?", "ما قيمة second بعد const [, second] = [10, 20, 30]؟"), options: [{ text: bi("20", "20"), correct: true, feedback: bi("Correct. The empty slot skips index 0, so second receives index 1.", "صحيح. الفراغ يتخطى الفهرس 0 فتستلم second الفهرس 1.") }, { text: bi("10", "10"), feedback: bi("Incorrect. The hole skips the first element.", "غير صحيح. الفراغ يتخطى العنصر الأول.") }, { text: bi("30", "30"), feedback: bi("Incorrect. Only one element is skipped; 30 is not assigned.", "غير صحيح. يُتخطى عنصر واحد فقط ولا يُسند 30.") }, { text: bi("[20, 30]", "[20, 30]"), feedback: bi("Incorrect. Rest syntax ...second would collect remaining values; second alone gets one value.", "غير صحيح. صيغة rest ...second تجمع الباقي؛ أما second وحدها فتأخذ قيمة واحدة.") }] },
    ],
    interview: [
      { question: bi("How do you rename and default a destructured property at the same time?", "كيف تعيد تسمية خاصية مفكَّكة وتضع قيمة افتراضية لها في الوقت نفسه؟"), answer: bi("Use the syntax { property: localName = defaultValue }. For example const { name: userName = 'Guest' } = user reads user.name, stores it in userName, and uses 'Guest' only when the value is undefined. A null value is kept unless you handle it with ??.", "استخدم الصياغة { property: localName = defaultValue }. مثلاً const { name: userName = 'Guest' } = user يقرأ user.name ويخزنه في userName ويستخدم 'Guest' فقط عندما تكون القيمة undefined. وتبقى قيمة null كما هي إلا إذا عالجتها بـ ??.") },
      { question: bi("Why can destructuring throw, and how do you destructure optional nested data safely?", "لماذا يمكن أن يطلق التفكيك خطأً وكيف تفكّك بيانات متداخلة اختيارية بأمان؟"), answer: bi("Destructuring reads properties or indexes from the right-hand value, so if that value is null or undefined it throws TypeError before defaults inside the pattern apply. Guard first with optional chaining or a fallback, or default the nested branch: const { address: { city } = {} } = user; and apply ?? for null values.", "يقرأ التفكيك الخصائص أو الفهارس من القيمة اليمنى لذا إذا كانت null أو undefined يطلق TypeError قبل تطبيق الافتراضيات داخل النمط. افحص أولاً بالتسلسل الاختياري أو قيمة بديلة أو اجعل الفرع المتداخل افتراضياً: const { address: { city } = {} } = user؛ وطبّق ?? لقيم null.") },
    ],
    summary: [
      bi("Object patterns match by key, support renaming with : and defaults with =; array patterns match by position and support holes and rest.", "تطابق أنماط الكائنات بالمفتاح وتدعم إعادة التسمية بـ : والافتراضيات بـ =؛ وتطابق أنماط المصفوفات بالموضع وتدعم الفراغات وrest."),
      bi("Defaults apply only to undefined, not null; default the right-hand side or nested branch when the parent may be missing.", "تُطبَّق الافتراضيات على undefined فقط لا null؛ واجعل الطرف الأيمن أو الفرع المتداخل افتراضياً عندما يكون الأب مفقوداً محتملاً."),
      bi("Destructuring works in function parameters and makes React props and hook tuples concise.", "يعمل التفكيك في معطيات الدوال ويجعل خصائص React وأزواج الخطافات موجزة."),
      bi("Array destructuring swaps values without a temporary and collects the rest with ...rest.", "يفكّ تفكيك المصفوفات تبديل القيم دون متغير مؤقت ويجمع الباقي بـ ...rest."),
    ],
    mastery: [
      bi("I can destructure objects with defaults, renaming and nested patterns.", "أستطيع تفكيك الكائنات بقيم افتراضية وإعادة تسمية وأنماط متداخلة."),
      bi("I can destructure arrays with skipping, swapping, nesting and rest.", "أستطيع تفكيك المصفوفات مع التخطي والتبديل والتعشيش وrest."),
      bi("I can write component-style props destructuring with defaults.", "أستطيع كتابة تفكيك خصائص بأسلوب المكوّنات مع القيم الافتراضية."),
      bi("I can avoid null/undefined destructuring crashes.", "أستطيع تجنّب انهيارات تفكيك null/undefined."),
    ],
  },
};
