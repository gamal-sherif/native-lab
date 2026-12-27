import { bi, type AuthoredLesson } from "../types";

export const arrowFunctions: AuthoredLesson = {
  id: "m02-l36",
  moduleId: "m02",
  demo: "jsFunctions",
  cover: "jsFunctions",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Functions are values you can store, pass and return. Arrow functions are a shorter syntax for them, and callbacks are simply functions handed to another function to run later.`,
      `الدوال قيم يمكنك تخزينها وتمريرها وإعادتها. والدوال السهمية صياغة أقصر لها، ودوال الرد هي ببساطة دوال تُسلَّم إلى دالة أخرى لتعمل لاحقاً.`,
    ),
    why: bi(
      `React Native is built on callbacks: onPress handlers, onChangeText, array map/filter and Promise then callbacks. Choosing between a arrow and a regular function affects this, and writing onPress={save()} instead of onPress={save} is one of the most common React bugs.`,
      `بُني React Native على دوال الرد: معالجات onPress وonChangeText وmap/filter للمصفوفات ودوال then للوعود. الاختيار بين الدالة السهمية والعادية يؤثر في this، وكتابة onPress={save()} بدلاً من onPress={save} من أشهر أخطاء React.`,
    ),
    useCases: [
      { title: bi("Event handlers", "معالجات الأحداث"), detail: bi("Pass onPress={handleSave} so React Native calls the function when the user taps.", "مرّر onPress={handleSave} ليتصل React Native بالدالة عند نقر المستخدم.") },
      { title: bi("Array transformations", "تحويل المصفوفات"), detail: bi("map, filter and reduce receive callbacks to transform lists for FlatList data.", "تستقبل map وfilter وreduce دوال رد لتحويل القوائم إلى بيانات FlatList.") },
      { title: bi("Lexical this", "this المعجمية"), detail: bi("Arrow callbacks keep the surrounding this inside timers and Promise callbacks.", "تحافظ دوال الرد السهمية على this المحيطة داخل المؤقتات ودوال Promise.") },
    ],
    prerequisites: [
      bi("You can declare functions and return values.", "تستطيع تعريف الدوال وإعادة القيم."),
      bi("You understand block scope and closures from the previous lesson.", "تفهم نطاق الكتلة والإغلاقات من الدرس السابق."),
    ],
    objectives: [
      bi("Write function declarations, expressions and arrow functions and choose between them.", "اكتب تعريفات الدوال وتعبيراتها والدوال السهمية واختر بينها."),
      bi("Explain lexical this in arrow functions versus regular functions.", "اشرح this المعجمية في الدوال السهمية مقابل الدوال العادية."),
      bi("Use callbacks with map, filter, reduce and event handlers without invoking them early.", "استخدم دوال الرد مع map وfilter وreduce ومعالجات الأحداث دون استدعائها مبكراً."),
    ],
    outcomes: [
      bi("You can rewrite a regular function as an arrow function and know when not to.", "تستطيع إعادة كتابة دالة عادية كدالة سهمية وتعرف متى لا تفعل ذلك."),
      bi("You can transform an array with map/filter/reduce.", "تستطيع تحويل مصفوفة عبر map/filter/reduce."),
      bi("You can spot and fix an accidentally invoked handler onPress={save()}.", "تستطيع اكتشاف وإصلاح معالج يُستدعى بالخطأ onPress={save()}."),
    ],
  },
  concept: {
    intro: bi(
      `A function declaration looks like function add(a, b) { return a + b; }. A function expression stores it in a variable: const add = function (a, b) { return a + b; }. An arrow function is the concise form: const add = (a, b) => a + b;. All three are values you can pass around.`,
      `يبدو تعريف الدالة هكذا: function add(a, b) { return a + b; }. ويعرّف تعبير الدالة داخل متغير: const add = function (a, b) { return a + b; }. أما الدالة السهمية فهي الصيغة المختصرة: const add = (a, b) => a + b;. والثلاثة جميعاً قيم يمكنك تمريرها.`,
    ),
    sections: [
      {
        id: "arrow-syntax",
        heading: bi("Arrow function forms and returns", "أشكال الدوال السهمية والإرجاع"),
        body: [
          bi(
            `An arrow function with one parameter may omit parentheses: x => x * 2. Zero or multiple parameters need them: () => 1, (a, b) => a + b. A concise body returns its expression implicitly. A block body with { } needs an explicit return, and returning an object literal requires parentheses: () => ({ ok: true }).`,
            `يمكن للدالة السهمية ذات المعطى الواحد حذف الأقواس: x => x * 2. أما الصفر أو عدة معطيات فتحتاج أقواساً: () => 1 و(a, b) => a + b. ويعيد الجسم المختصر تعبيره ضمنياً. أما الجسم الكتلي بـ { } فيحتاج return صريحاً، وإعادة كائن حرفي تتطلب أقواساً: () => ({ ok: true }).`,
          ),
          bi(
            `Function declarations are hoisted and have their own this, arguments and can be constructors. Arrow functions have none of those: they cannot be called with new, and they capture this from the surrounding lexical scope. Use arrows for short callbacks and pure helpers; use declarations for top-level named functions.`,
            `تُرفع تعريفات الدوال وتملك this وarguments الخاصة بها ويمكن استخدامها كمُنشئات. أما الدوال السهمية فلا تملك شيئاً من ذلك: لا يمكن استدعاؤها بـ new وتلتقط this من النطاق المعجمي المحيط. استخدم السهمية لدوال الرد القصيرة والمساعدات النقية واستخدم التعريفات للدوال المسماة في المستوى الأعلى.`,
          ),
        ],
        table: {
          headers: [bi("Form", "الشكل"), bi("Hoisted", "مرفوعة"), bi("Own this", "this خاصة"), bi("Best for", "الأفضل لـ")],
          rows: [
            [bi("function add() {}", "function add() {}"), bi("Yes", "نعم"), bi("Yes", "نعم"), bi("Named top-level functions, recursion", "الدوال المسماة في المستوى الأعلى والاستدعاء الذاتي")],
            [bi("const add = function () {}", "const add = function () {}"), bi("Binding only", "الارتباط فقط"), bi("Yes", "نعم"), bi("Function expressions, dynamic this", "تعبيرات الدوال وthis الديناميكية")],
            [bi("const add = () => {}", "const add = () => {}"), bi("Binding only", "الارتباط فقط"), bi("No (lexical)", "لا (معجمية)"), bi("Callbacks, array methods, short helpers", "دوال الرد ودوال المصفوفات والمساعدات القصيرة")],
          ],
        },
        code: [
          {
            label: "Arrow forms",
            language: "ts",
            code: `const double = (x: number) => x * 2;        // implicit return
const add = (a: number, b: number) => a + b;
const log = () => console.log("done");      // returns undefined
const total = (a: number, b: number) => {   // block body needs return
  const sum = a + b;
  return sum;
};
const user = (name: string) => ({ name, active: true }); // object literal
console.log(double(3), add(2, 4), total(1, 5), user("Alex").name);
// 6 6 6 Alex`,
          },
        ],
      },
      {
        id: "this",
        heading: bi("this: lexical arrows versus dynamic regular functions", "this: السهمية المعجمية مقابل العادية الديناميكية"),
        body: [
          bi(
            `In a regular function, this is decided when the function is called. In an arrow function, this is copied from the surrounding scope when the function is created. Inside an object method, an arrow function created there inherits the method's this; a regular callback passed to setTimeout gets a different this (undefined in strict mode).`,
            `في الدالة العادية تُحدَّد this عند استدعاء الدالة. أما في الدالة السهمية فتُنسخ this من النطاق المحيط عند إنشاء الدالة. وداخل دالة كائن، ترث الدالة السهمية المنشأة هناك this الخاصة بالدالة؛ بينما تحصل دالة رد عادية تُمرَّر إلى setTimeout على this مختلفة (undefined في الوضع الصارم).`,
          ),
          bi(
            `Do not use arrow functions as object methods when the method needs this, and never use them as class constructors. Arrow functions also cannot be generators and do not have their own arguments object.`,
            `لا تستخدم الدوال السهمية كدوال كائن عندما تحتاج الدالة إلى this، ولا تستخدمها أبداً كمُنشئات أصناف. كما لا يمكن أن تكون الدوال السهمية مولّدات وليس لها كائن arguments خاص بها.`,
          ),
        ],
        code: [
          {
            label: "Lexical vs dynamic this",
            language: "ts",
            code: `const timer = {
  seconds: 0,
  startBroken() {
    setTimeout(function () {
      // this is not timer here
      console.log(this);
    }, 10);
  },
  startFixed() {
    setTimeout(() => {
      this.seconds += 1; // arrow keeps timer's this
      console.log(this.seconds);
    }, 10);
  },
};
timer.startFixed(); // 1`,
          },
        ],
        callout: { tone: "tip", title: bi("Object methods stay regular", "دوال الكائن تبقى عادية"), body: bi("Write shorthand methods as start() { ... } or regular functions when they use this. Use arrows inside them for callbacks.", "اكتب دوال الكائن المختصرة كـ start() { ... } أو دوال عادية عندما تستخدم this. واستخدم السهمية بداخلها لدوال الرد.") },
      },
      {
        id: "callbacks",
        heading: bi("Callbacks, array methods and event handlers", "دوال الرد ودوال المصفوفات ومعالجات الأحداث"),
        body: [
          bi(
            `A callback is a function passed as an argument. map calls its callback once per item and returns a new array of the same length. filter returns a new array containing only items whose callback returns true. reduce folds an array into one value using an accumulator.`,
            `دالة الرد دالة تُمرَّر كمعطى. تستدعي map دالة الرد مرة لكل عنصر وتعيد مصفوفة جديدة بالطول نفسه. وتعيد filter مصفوفة جديدة تحتوي العناصر التي أعادت دالتها true فقط. وتطوي reduce المصفوفة إلى قيمة واحدة باستخدام مُجمِّع.`,
          ),
          bi(
            `In React Native, pass a function reference to event props: onPress={handleSave} or onPress={() => handleSave(id)}. Writing onPress={handleSave()} calls the function immediately during render and passes its return value instead. Always give the callback a stable name when it is reused or when it updates state.`,
            `في React Native مرّر مرجع الدالة إلى خصائص الأحداث: onPress={handleSave} أو onPress={() => handleSave(id)}. أما كتابة onPress={handleSave()} فتَستدعي الدالة فوراً أثناء العرض وتمرّر قيمتها المُعادة بدلاً منها. وأعطِ دالة الرد اسماً مستقراً عند إعادة استخدامها أو عند تحديث الحالة.`,
          ),
        ],
        code: [
          {
            label: "map, filter, reduce",
            language: "ts",
            code: `const prices = [12, 5, 30, 8];
const doubled = prices.map((price) => price * 2);        // [24, 10, 60, 16]
const expensive = prices.filter((price) => price >= 10);  // [12, 30]
const total = prices.reduce((sum, price) => sum + price, 0); // 55
const labels = prices.map((price, index) => \`#\${index + 1}: \${price} EGP\`);`,
          },
          {
            label: "React Native handler",
            language: "tsx",
            code: `// Correct: React Native calls save when the button is pressed
<Button title="Save" onPress={save} />
<Button title="Save" onPress={() => save(userId)} />

// Bug: save() runs during render, and onPress receives its return value
<Button title="Save" onPress={save()} />`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("A recipe card you can hand to someone else", "بطاقة وصفة يمكنك تسليمها لشخص آخر"),
      body: bi(
        `A function value is a sealed recipe card. Passing a callback hands over the card; the other function decides when to open it. Typing save() opens the card immediately and passes the cooked result, while save passes the card unopened. Arrow functions are shorter cards that remember the kitchen they were written in (this).`,
        `قيمة الدالة بطاقة وصفة مغلقة. وتمرير دالة رد يسلّم البطاقة؛ وتقرر الدالة الأخرى متى تفتحها. كتابة save() تفتح البطاقة فوراً وتمرّر النتيجة المطبوخة، بينما save تمرّر البطاقة مغلقة. والدوال السهمية بطاقات أقصر تتذكر المطبخ الذي كُتبت فيه (this).`,
      ),
    },
    check: {
      prompt: bi("Why is onPress={save()} wrong on a Button?", "لماذا تعتبر onPress={save()} خاطئة على زر Button؟"),
      options: [
        { text: bi("It calls save immediately during render and passes its return value as the handler.", "تستدعي save فوراً أثناء العرض وتمرّر قيمتها المُعادة كمعالج."), correct: true, feedback: bi("Correct. Use onPress={save} or onPress={() => save(id)}.", "صحيح. استخدم onPress={save} أو على صيغة onPress={() => save(id)}.") },
        { text: bi("Buttons cannot use arrow functions.", "الأزرار لا تستطيع استخدام الدوال السهمية."), feedback: bi("Incorrect. Arrow functions are fine when they are passed without calling them.", "غير صحيح. الدوال السهمية مناسبة عندما تُمرَّر دون استدعائها.") },
        { text: bi("save must always be a class method.", "يجب أن تكون save دالة صنف دائماً."), feedback: bi("Incorrect. save can be any function.", "غير صحيح. يمكن أن تكون save أي دالة.") },
        { text: bi("The parentheses make the handler asynchronous.", "الأقواس تجعل المعالج غير متزامن."), feedback: bi("Incorrect. Parentheses invoke the function; they have nothing to do with async.", "غير صحيح. الأقواس تستدعي الدالة ولا علاقة لها بالبرمجة غير المتزامنة.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the function lab on the right, then type each snippet in Node.js to confirm.", "استخدم مختبر الدوال على اليمين ثم اكتب كل قطعة في Node.js للتأكد."),
    steps: [
      { id: "convert", title: bi("Convert functions between forms", "حوّل الدوال بين الأشكال"), goal: bi("Recognise declaration, expression and arrow equivalents.", "تعرّف على تعريف الدالة وتعبيرها ومكافئها السهمي."), explanation: [bi("Write add as a declaration, an expression and an arrow function. Then convert a function with a block body and explicit return into a concise arrow, and a function returning an object literal using parentheses.", "اكتب add كتعريف وتعبير ودالة سهمية. ثم حوّل دالة بجسم كتلي وreturn صريح إلى سهمية مختصرة، ودالة تعيد كائناً حرفياً باستخدام الأقواس.")], code: [{ label: "Node.js", language: "ts", code: `function addDecl(a: number, b: number) { return a + b; }
const addExpr = function (a: number, b: number) { return a + b; };
const addArrow = (a: number, b: number) => a + b;
const makeUser = (name: string) => ({ name, active: true });
console.log(addDecl(2, 3), addExpr(2, 3), addArrow(2, 3), makeUser("Alex"));` }], expected: bi("Console prints 6 6 6 and the user object { name: 'Alex', active: true }.", "تطبع الطرفية 6 6 6 وكائن المستخدم { name: 'Alex', active: true }."), verify: bi("Check every version returns the same result.", "تحقق من أن كل نسخة تعيد النتيجة نفسها.") },
      { id: "arrays", title: bi("Chain map, filter and reduce", "سلسل map وfilter وreduce"), goal: bi("Transform a list without mutating the original array.", "حوّل قائمة دون تعديل المصفوفة الأصلية."), explanation: [bi("Given prices [12, 5, 30, 8], produce double prices, keep prices >= 10, and compute the total. Log the original array to prove it was not changed.", "بالنظر إلى الأسعار [12, 5, 30, 8] أنتج الأسعار المضاعفة واحتفظ بما هو >= 10 واحسب المجموع. واطبع المصفوفة الأصلية لإثبات عدم تغيرها.")], code: [{ label: "Node.js", language: "ts", code: `const prices = [12, 5, 30, 8];
const doubled = prices.map((p) => p * 2);
const expensive = prices.filter((p) => p >= 10);
const total = prices.reduce((sum, p) => sum + p, 0);
console.log(doubled, expensive, total, prices);` }], expected: bi("doubled [24, 10, 60, 16], expensive [12, 30], total 55, prices [12, 5, 30, 8].", "المضاعفة [24, 10, 60, 16] والغالية [12, 30] والمجموع 55 والأصل [12, 5, 30, 8]."), verify: bi("The original prices array is unchanged.", "تبقى المصفوفة الأصلية prices دون تغيير.") },
      { id: "handlers", title: bi("Write safe event handlers", "اكتب معالجات أحداث آمنة"), goal: bi("Pass functions without invoking them during render.", "مرّر الدوال دون استدعائها أثناء العرض."), explanation: [bi("Write a tiny fake Button that stores the handler and calls it once. Pass onPress={save} for no arguments and onPress={() => save(id)} when an id is needed. Show the broken version save() runs at render time.", "اكتب زراً وهمياً صغيراً يخزن المعالج ويستدعيه مرة. مرّر onPress={save} دون معطيات وonPress={() => save(id)} عند الحاجة إلى معرف. وأظهر النسخة المعطوبة save() التي تعمل أثناء العرض.")], code: [{ label: "handlers.ts", language: "ts", code: `function save(id?: number) {
  console.log("saving", id ?? "all");
  return "done";
}
// Simulating React calling the handler later:
const onPress = () => save(7);
onPress(); // "saving 7" only when pressed` }], expected: bi("save runs once when the handler is invoked, not during setup.", "تعمل save مرة واحدة عند استدعاء المعالج لا أثناء الإعداد."), verify: bi("Explain why onPress={save()} logs during render instead.", "اشرح لماذا تسجّل onPress={save()} أثناء العرض بدلاً من ذلك.") },
    ],
    finalResult: bi("You can write functions in the three forms, keep lexical this with arrows, and pass callbacks without calling them early.", "تستطيع كتابة الدوال بالأشكال الثلاثة والحفاظ على this المعجمية بالسهمية وتمرير دوال الرد دون استدعائها مبكراً."),
  },
  pitfalls: {
    intro: bi("Callbacks and arrows cause subtle bugs because a function can be either a value or a call. Watch these three.", "تسبب دوال الرد والأسهم أخطاء خفية لأن الدالة قد تكون قيمة أو استدعاءً. احترس من هذه الثلاثة."),
    items: [
      { id: "called-handler", title: bi("Calling the handler instead of passing it", "استدعاء المعالج بدلاً من تمريره"), wrong: { label: "Bug", language: "tsx", code: `<Button title="Save" onPress={save()} />\n// save runs during render; onPress gets "done"` }, why: bi("Parentheses call the function immediately. React receives its return value (often undefined) as the event handler.", "تستدعي الأقواس الدالة فوراً. ويتلقى React قيمتها المُعادة (غالباً undefined) كمعالج حدث."), error: "Maximum update depth exceeded or save runs on every render.", fix: { label: "Fix", language: "tsx", code: `<Button title="Save" onPress={save} />\n<Button title="Save" onPress={() => save(id)} />` }, fixExplanation: bi("Pass the function reference, or wrap the call in an arrow that runs only when pressed.", "مرّر مرجع الدالة أو غلّف الاستدعاء بسهم يعمل عند الضغط فقط.") },
      { id: "arrow-this", title: bi("Using an arrow function as an object method that needs this", "استخدام دالة سهمية كدالة كائن تحتاج this"), wrong: { label: "Bug", language: "ts", code: `const counter = {\n  count: 0,\n  increment: () => {\n    this.count += 1; // arrow this is not counter\n  },\n};` }, why: bi("Arrow functions capture this from the surrounding module/global scope, not from the object they are stored on.", "تلتقط الدوال السهمية this من النطاق المحيط بالوحدة/العام لا من الكائن المخزنة عليه."), error: "this.count is undefined or modifies the wrong object.", fix: { label: "Fix", language: "ts", code: `const counter = {\n  count: 0,\n  increment() {\n    this.count += 1;\n  },\n};` }, fixExplanation: bi("Use a regular or shorthand method for object methods; use arrows for callbacks inside them.", "استخدم دالة عادية أو مختصرة لدوال الكائن واستخدم الأسهم لدوال الرد بداخلها.") },
      { id: "object-return", title: bi("Returning an object literal without parentheses", "إرجاع كائن حرفي دون أقواس"), wrong: { label: "Bug", language: "ts", code: `const makeUser = (name: string) => { name, active: true };\n// parsed as a block body, returns undefined` }, why: bi("After => a { } is treated as a function body, not an object literal, so the property list is parsed as labels and there is no return.", "بعد => تُعامل { } كجسم دالة لا ككائن حرفي، فتُحلَّل قائمة الخصائص كتسميات ولا يوجد return."), error: "Syntax error or undefined returned from makeUser.", fix: { label: "Fix", language: "ts", code: `const makeUser = (name: string) => ({ name, active: true });` }, fixExplanation: bi("Wrap the object literal in parentheses to mark it as an expression.", "غلّف الكائن الحرفي بأقواس لتمييزه كتعبير.") },
    ],
  },
  practice: {
    intro: bi("Use Node.js for these tasks and compare against the reference only after trying.", "استخدم Node.js لهذه المهام وقارن بالمرجع بعد المحاولة فقط."),
    tasks: [
      { id: "array-pipeline", kind: "code", title: bi("Transform a product list with callbacks", "حوّل قائمة منتجات بدوال الرد"), instructions: [bi("Given products [{ name: \"Tea\", price: 25 }, { name: \"Cup\", price: 40 }, { name: \"Book\", price: 120 }], use filter to keep products >= 30, map to formatted strings \"Name: price EGP\", and reduce to compute the total of all prices.", "بالنظر إلى المنتجات [{ name: \"Tea\", price: 25 }, { name: \"Cup\", price: 40 }, { name: \"Book\", price: 120 }] استخدم filter للإبقاء على ما سعره >= 30 وmap لتنسيق النصوص \"Name: price EGP\" وreduce لحساب مجموع الأسعار كلها."), bi("Log the results and confirm the original products array is unchanged.", "اطبع النتائج وتأكد من أن مصفوفة المنتجات الأصلية لم تتغير.")], hints: [bi("filter((p) => p.price >= 30) keeps Cup and Book.", "يبقي filter((p) => p.price >= 30) الكوب والكتاب."), bi("reduce((sum, p) => sum + p.price, 0) needs an initial value 0.", "يحتاج reduce((sum, p) => sum + p.price, 0) إلى قيمة ابتدائية 0.")], solution: { label: "Reference implementation", language: "ts", code: `const products = [
  { name: "Tea", price: 25 },
  { name: "Cup", price: 40 },
  { name: "Book", price: 120 },
];
const expensive = products.filter((p) => p.price >= 30);
const labels = expensive.map((p) => \`\${p.name}: \${p.price} EGP\`);
const total = products.reduce((sum, p) => sum + p.price, 0);
console.log(labels); // ["Cup: 40 EGP", "Book: 120 EGP"]
console.log(total);  // 185
console.log(products.length); // 3` }, expected: bi("Labels for Cup and Book, total 185, original array untouched.", "تسميات الكوب والكتاب والمجموع 185 والمصفوفة الأصلية دون تغيير."), verify: bi("Check each callback is an arrow with an implicit return where appropriate.", "تحقق من أن كل دالة رد سهمية بإرجاع ضمني حيثما يناسب.") },
      { id: "fix-handler", kind: "code", title: bi("Fix the broken event handlers", "أصلح معالجات الأحداث المعطوبة"), instructions: [bi("Rewrite these handlers so they only run when invoked: onPress={save()}, onPress={() => deleteItem(id)} (already fine, explain why), and a timer callback inside an object method that uses this.", "أعد كتابة المعالجات لتعمل فقط عند استدعائها: onPress={save()} وonPress={() => deleteItem(id)} (سليمة، اشرح لماذا) ودالة رد مؤقت داخل دالة كائن تستخدم this."), bi("Write a small runnable check in Node.js showing the correct timing.", "اكتب فحصاً صغيراً قابلاً للتشغيل في Node.js يوضح التوقيت الصحيح.")], hints: [bi("For no arguments pass the function reference directly.", "عند عدم وجود معطيات مرّر مرجع الدالة مباشرة."), bi("Inside an object method use an arrow for setTimeout so this stays the object.", "داخل دالة كائن استخدم سهماً مع setTimeout ليبقى this هو الكائن.")], solution: { label: "Reference", language: "ts", code: `function save() { console.log("save"); }
const handlers = {
  save,                       // onPress={save}
  remove: (id: number) => () => console.log("remove", id),
  count: 0,
  start() {
    setTimeout(() => { this.count += 1; console.log(this.count); }, 10);
  },
};
handlers.remove(4)(); // "remove 4"
handlers.start();     // logs 1 after 10ms` }, expected: bi("Handlers only log when called; start logs 1 after the timer.", "المعالجات تسجّل فقط عند استدعائها وstart تسجّل 1 بعد المؤقت."), verify: bi("Explain the difference between save and save() in one sentence.", "اشرح الفرق بين save وsave() في جملة واحدة.") },
    ],
    rubricIntro: bi("Tick the rubric after both tasks run and you can explain the handler timing.", "حدّد معايير بعد تشغيل المهمتين وقدرتك على شرح توقيت المعالج."),
  },
  review: {
    quiz: [
      { id: "quiz-arrow-return", kind: "mcq", prompt: bi("Which arrow function returns an object { ok: true }?", "أي دالة سهمية تعيد الكائن { ok: true }؟"), options: [{ text: bi("const f = () => ({ ok: true });", "const f = () => ({ ok: true });"), correct: true, feedback: bi("Correct. Parentheses turn the braces into an object expression.", "صحيح. الأقواس تحوّل الأقواس المعقوفة إلى تعبير كائن.") }, { text: bi("const f = () => { ok: true };", "const f = () => { ok: true };"), feedback: bi("Incorrect. The braces are a block body with no return, so f returns undefined.", "غير صحيح. الأقواس جسم كتلي بلا return لذا تعيد f القيمة undefined.") }, { text: bi("const f = () => { return ok: true };", "const f = () => { return ok: true };"), feedback: bi("Incorrect. That is invalid syntax; return needs an expression value.", "غير صحيح. هذه صياغة غير صالحة؛ يحتاج return إلى قيمة.") }, { text: bi("const f = () => ok: true;", "const f = () => ok: true;"), feedback: bi("Incorrect. Colons cannot appear in a concise arrow body like that.", "غير صحيح. لا يمكن أن تظهر النقطتان في جسم سهمي مختصر هكذا.") }] },
      { id: "quiz-handler", kind: "code-reading", prompt: bi("What happens when this button renders?", "ماذا يحدث عند عرض هذا الزر؟"), code: { label: "Button", language: "tsx", code: `function save() { console.log("saved"); }\n<Button title="Save" onPress={save()} />` }, options: [{ text: bi('“saved” logs during render and onPress receives undefined.', "تُسجَّل “saved” أثناء العرض ويستلم onPress القيمة undefined."), correct: true, feedback: bi("Correct. save() is called immediately; its return value is undefined.", "صحيح. تُستدعى save() فوراً وقيمتها المُعادة undefined.") }, { text: bi("Nothing logs until the button is pressed.", "لا شيء يُسجَّل حتى يُضغط الزر."), feedback: bi("Incorrect. Parentheses call save during render.", "غير صحيح. الأقواس تستدعي save أثناء العرض.") }, { text: bi("The button logs “saved” twice.", "يسجّل الزر “saved” مرتين."), feedback: bi("Incorrect. save runs once at render, not on press.", "غير صحيح. تعمل save مرة عند العرض لا عند الضغط.") }, { text: bi("React removes the button.", "يزيل React الزر."), feedback: bi("Incorrect. The button renders, but its handler is undefined.", "غير صحيح. يُعرض الزر لكن معالجه undefined.") }] },
      { id: "quiz-this", kind: "mcq", prompt: bi("Which function keeps the surrounding this?", "أي دالة تحافظ على this المحيطة؟"), options: [{ text: bi("An arrow function inside a method.", "دالة سهمية داخل دالة كائن."), correct: true, feedback: bi("Correct. Arrows have lexical this.", "صحيح. تملك الأسهم this معجمية.") }, { text: bi("A regular function passed to setTimeout.", "دالة عادية تُمرَّر إلى setTimeout."), feedback: bi("Incorrect. Regular functions get their own this when called by the timer.", "غير صحيح. تحصل الدوال العادية على this خاصة بها عند استدعاء المؤقت لها.") }, { text: bi("An arrow function used as an object method.", "دالة سهمية تُستخدم كدالة كائن."), feedback: bi("Incorrect. There the arrow captures the outer scope's this instead of the object.", "غير صحيح. هناك تلتقط السهمية this النطاق الخارجي لا this الكائن.") }, { text: bi("Any function declared with function keyword.", "أي دالة تُعرّف بكلمة function."), feedback: bi("Incorrect. Regular functions have dynamic this determined at call time.", "غير صحيح. للدوال العادية this ديناميكية تُحدَّد عند الاستدعاء.") }] },
    ],
    interview: [
      { question: bi("When would you choose a regular function over an arrow function?", "متى تختار دالة عادية بدلاً من دالة سهمية؟"), answer: bi("Use a regular function or shorthand method when you need a dynamic this (object methods, constructors, functions that rely on arguments), when you need a named hoisted declaration, or when you need to be callable with new. Use arrows for callbacks and short helpers where you want to inherit the surrounding this, such as setTimeout callbacks inside a method or array methods.", "استخدم دالة عادية أو مختصرة عندما تحتاج this ديناميكية (دوال الكائن والمُنشئات والدوال المعتمدة على arguments) أو عندما تحتاج تعريفاً مرفوعاً مسمى أو إمكانية الاستدعاء بـ new. واستخدم الأسهم لدوال الرد والمساعدات القصيرة حيث تريد وراثة this المحيطة مثل دوال رد setTimeout داخل دالة كائن أو دوال المصفوفات.") },
      { question: bi("What is a callback? Give an example from React Native.", "ما هي دالة الرد؟ أعطِ مثالاً من React Native."), answer: bi("A callback is a function passed to another function so it can be called later or once per item. In React Native, onPress={handleSave} passes handleSave as a callback that the Button calls when pressed; map(item => <Row item={item} />) passes a callback to map that runs once per array item. Passing handleSave() instead would call it immediately.", "دالة الرد دالة تُمرَّر إلى دالة أخرى لتُستدعى لاحقاً أو مرة لكل عنصر. في React Native يمرّر onPress={handleSave} الدالة handleSave كدالة رد يستدعيها الزر عند الضغط؛ وmap(item => <Row item={item} />) تمرّر دالة رد إلى map تعمل مرة لكل عنصر. أما تمرير handleSave() فسيستدعيها فوراً.") },
    ],
    summary: [
      bi("Declarations, function expressions and arrow functions all create function values; arrows omit braces and return implicitly for single expressions.", "تُنشئ التعريفات وتعبيرات الدوال والدوال السهمية قيم دوال؛ وتحذف الأسهم الأقواس وتعيد ضمنياً للتعبيرات المفردة."),
      bi("Arrow functions have lexical this and no arguments/new; regular functions have dynamic this and work as methods.", "تملك الدوال السهمية this معجمية ولا arguments/new لها؛ وللدوال العادية this ديناميكية وتصلح كدوال كائن."),
      bi("map, filter and reduce take callbacks to transform arrays into new arrays or totals without mutating the original.", "تأخذ map وfilter وreduce دوال رد لتحويل المصفوفات إلى مصفوفات أو مجاميع جديدة دون تعديل الأصلية."),
      bi("Pass event handlers as references (onPress={save}) or wrap calls in arrows (onPress={() => save(id)}); never call them during render.", "مرّر معالجات الأحداث كمراجع (onPress={save}) أو غلّف الاستدعاءات بالأسهم (onPress={() => save(id)})؛ ولا تستدعها أثناء العرض أبداً."),
    ],
    mastery: [
      bi("I can write and convert function declarations, expressions and arrows.", "أستطيع كتابة وتحويل تعريفات الدوال وتعبيراتها والأسهم."),
      bi("I can explain lexical this and avoid arrows for object methods.", "أستطيع شرح this المعجمية وتجنب الأسهم لدوال الكائن."),
      bi("I can use map, filter and reduce with callbacks correctly.", "أستطيع استخدام map وfilter وreduce مع دوال الرد بشكل صحيح."),
      bi("I can identify and fix onPress={handler()} bugs.", "أستطيع اكتشاف وإصلاح أخطاء onPress={handler()}."),
    ],
  },
};
