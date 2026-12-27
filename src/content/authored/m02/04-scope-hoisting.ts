import { bi, type AuthoredLesson } from "../types";

export const scopeHoisting: AuthoredLesson = {
  id: "m02-l35",
  moduleId: "m02",
  demo: "jsScope",
  cover: "jsScope",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Where a variable is declared decides where it can be read. Scope is the set of rules that answers “can this line see that name?” before your code even runs.`,
      `مكان تعريف المتغير يحدد أين يمكن قراءته. النطاق (Scope) هو مجموعة القواعد التي تجيب عن سؤال «هل يستطيع هذا السطر رؤية ذلك الاسم؟» قبل تشغيل الكود أصلاً.`,
    ),
    why: bi(
      `Scope bugs look like magic: a variable is undefined in one function and fine in another, or a loop creates five callbacks that all print the same final number. Knowing lexical scope, block scope and hoisting turns these bugs into predictable rules you can use deliberately.`,
      `تبدو أخطاء النطاق كالسحر: متغير undefined في دالة وسليم في أخرى، أو حلقة تنشئ خمس دوال رد نداء تطبع كلها الرقم الأخير نفسه. معرفة النطاق المعجمي ونطاق الكتلة والرفع (Hoisting) تحوّل هذه الأخطاء إلى قواعد متوقعة تستخدمها عمداً.`,
    ),
    useCases: [
      { title: bi("Private helper variables", "متغيرات مساعدة خاصة"), detail: bi("Variables declared inside a function stay inside it and do not leak into the rest of the app.", "تبقى المتغيرات المعرّفة داخل الدالة بداخلها ولا تتسرب إلى بقية التطبيق.") },
      { title: bi("Loops and callbacks", "الحلقات ودوال الرد"), detail: bi("let creates a fresh binding per iteration; var shares one binding across the whole loop.", "ينشئ let ارتباطاً جديداً لكل تكرار؛ بينما يشارك var ارتباطاً واحداً في الحلقة كلها.") },
      { title: bi("Module-level privacy", "الخصوصية على مستوى الوحدة"), detail: bi("ES module top-level variables are scoped to the file, not attached to the global object.", "متغيرات المستوى الأعلى في وحدة ES محصورة في الملف ولا تُعلَّق على الكائن العام.") },
    ],
    prerequisites: [
      bi("You can declare variables with const and let.", "تستطيع تعريف المتغيرات بـ const وlet."),
      bi("You can write and call a simple function.", "تستطيع كتابة دالة بسيطة واستدعاءها."),
    ],
    objectives: [
      bi("Explain lexical scope, block scope and the scope chain.", "اشرح النطاق المعجمي ونطاق الكتلة وسلسلة النطاق."),
      bi("Predict hoisting behavior for var, let, const and function declarations.", "توقّع سلوك الرفع لـ var وlet وconst وتعريفات الدوال."),
      bi("Avoid shadowing, leaked loop variables and temporal dead zone errors.", "تجنّب التظليل وتسرب متغيرات الحلقة وأخطاء المنطقة الميتة الزمنية."),
    ],
    outcomes: [
      bi("You can trace which binding a name resolves to by walking outward through scopes.", "تستطيع تتبع أي ارتباط يحلّه اسم ما بالسير للخارج عبر النطاقات."),
      bi("You can explain why calling a let variable early throws ReferenceError.", "تستطيع شرح سبب إطلاق متغير let المبكر لخطأ ReferenceError."),
      bi("You can fix the classic var loop callback bug with let.", "تستطيع إصلاح خطأ رد نداء حلقة var الشهير باستخدام let."),
    ],
  },
  concept: {
    intro: bi(
      `JavaScript uses lexical scope: a function can access names declared in its own body and in the bodies that surround it where the function was defined. Scope is decided while reading the code, not by who calls the function.`,
      `تستخدم JavaScript النطاق المعجمي: تستطيع الدالة الوصول إلى الأسماء المعرّفة في جسمها وفي الأجسام المحيطة بها حيث عُرّفت الدالة. يُحدَّد النطاق أثناء قراءة الكود لا حسب من يستدعي الدالة.`,
    ),
    sections: [
      {
        id: "scope-chain",
        heading: bi("Lexical scope and the scope chain", "النطاق المعجمي وسلسلة النطاق"),
        body: [
          bi(
            `Every function creates a scope and every block { } creates a block scope for let and const. When code reads a name, JavaScript searches the current scope, then the outer scope, then the next outer one, until it reaches the module/global scope. If the name is missing everywhere, a ReferenceError is thrown.`,
            `تنشئ كل دالة نطاقاً وتنشئ كل كتلة { } نطاق كتلة لـ let وconst. وعند قراءة اسم تبحث JavaScript في النطاق الحالي ثم النطاق الخارجي ثم الذي يليه حتى تصل إلى نطاق الوحدة/العام. وإن لم يوجد الاسم في أي مكان يُطلق خطأ ReferenceError.`,
          ),
          bi(
            `const and let are block-scoped: declared inside an if block or a function, they are invisible outside it. var ignores blocks and is scoped to the nearest function (or global scope). Prefer const by default, use let when reassigning, and avoid var in modern code.`,
            `تتحدد const وlet بنطاق الكتلة: إذا عُرّفت داخل كتلة if أو دالة فهي غير مرئية خارجها. أما var فيتجاهل الكتل ويُحصر في أقرب دالة (أو النطاق العام). فضّل const افتراضياً واستخدم let عند إعادة الإسناد وتجنّب var في الكود الحديث.`,
          ),
        ],
        code: [
          {
            label: "Scope chain and block scope",
            language: "ts",
            code: `const app = "Native Lab";
function outer() {
  const course = "React Native";
  function inner() {
    const lesson = "Scope";
    console.log(app, course, lesson); // all three visible
  }
  inner();
  // console.log(lesson); // ReferenceError: not in scope
}
if (true) {
  let blockOnly = 1;
  var functionScoped = 2;
}
// console.log(blockOnly);    // ReferenceError
console.log(functionScoped); // 2`,
          },
        ],
        terms: [
          { term: "lexical scope", definition: bi("Scope determined by where code is written, not where it is called.", "نطاق يُحدَّد حيث كُتب الكود لا حيث يُستدعى.") },
          { term: "block scope", definition: bi("Area inside { } where let/const declarations live.", "المساحة داخل { } حيث تعيش تعريفات let/const.") },
          { term: "shadowing", definition: bi("A closer declaration hides an outer variable with the same name.", "تعريف أقرب يحجب متغيراً خارجياً بالاسم نفسه.") },
        ],
      },
      {
        id: "hoisting",
        heading: bi("Hoisting: declarations are processed early", "الرفع: تُعالج التعريفات مبكراً"),
        body: [
          bi(
            `Before running a scope, JavaScript registers declarations in it. Function declarations are fully hoisted: you can call a function declared later in the same scope. var declarations are hoisted but initialized to undefined, so reading one before its assignment prints undefined instead of throwing.`,
            `قبل تشغيل نطاق ما تسجّل JavaScript التعريفات فيه. تُرفع تعريفات الدوال بالكامل: يمكنك استدعاء دالة معرّفة لاحقاً في النطاق نفسه. أما تعريفات var فتُرفع لكن تُهيَّأ إلى undefined، لذا قراءتها قبل إسنادها تطبع undefined بدلاً من إطلاق خطأ.`,
          ),
          bi(
            `let and const are hoisted too, but they are not initialized until their declaration line runs. The period between entering the scope and the declaration is the temporal dead zone (TDZ); reading or writing the variable there throws ReferenceError. This is a safety feature that catches accidental use before declaration.`,
            `تُرفع let وconst أيضاً لكن لا تُهيَّآن حتى يُنفَّذ سطر تعريفهما. الفترة بين دخول النطاق والتعريف هي المنطقة الميتة الزمنية (TDZ)؛ وقراءة المتغير أو كتابته فيها تطلق ReferenceError. هذه ميزة أمان تلتقط الاستخدام العرضي قبل التعريف.`,
          ),
        ],
        table: {
          headers: [bi("Declaration", "التعريف"), bi("Hoisted?", "مرفوع؟"), bi("Before its line", "قبل سطره")],
          rows: [
            [bi("function greet() {}", "function greet() {}"), bi("Fully", "بالكامل"), bi("Callable", "قابل للاستدعاء")],
            [bi("var x = 1", "var x = 1"), bi("Yes, as undefined", "نعم كـ undefined"), bi("undefined", "undefined")],
            [bi("let x = 1", "let x = 1"), bi("Yes, uninitialized", "نعم دون تهيئة"), bi("ReferenceError (TDZ)", "ReferenceError (TDZ)")],
            [bi("const x = 1", "const x = 1"), bi("Yes, uninitialized", "نعم دون تهيئة"), bi("ReferenceError (TDZ)", "ReferenceError (TDZ)")],
          ],
        },
        code: [
          {
            label: "Hoisting examples",
            language: "ts",
            code: `console.log(hoistedVar); // undefined
var hoistedVar = 5;

console.log(greet("Alex")); // "Hello Alex"
function greet(name: string) {
  return \`Hello \${name}\`;
}

console.log(later); // ReferenceError: Cannot access 'later' before initialization
let later = 10;`,
          },
        ],
        callout: { tone: "warning", title: bi("let and const are not “not hoisted”", "let وconst ليستا «غير مرفوعتين»"), body: bi("They are hoisted but stay uninitialized in the TDZ. The practical rule is simple: declare variables before using them.", "هما مرفوعتان لكنهما تبقيتان دون تهيئة في المنطقة الميتة الزمنية. القاعدة العملية بسيطة: عرّف المتغيرات قبل استخدامها.") },
      },
      {
        id: "loops-shadowing",
        heading: bi("Loop bindings, closures and shadowing", "ارتباطات الحلقات والإغلاقات والتظليل"),
        body: [
          bi(
            `A for loop with let creates a new binding for each iteration, so callbacks created inside the loop capture the value for their own iteration. With var there is only one shared binding, so every callback sees the final value after the loop ends.`,
            `تنشئ حلقة for بـ let ارتباطاً جديداً لكل تكرار، فتحتفظ دوال الرد المنشأة داخل الحلقة بقيمة تكرارها. أما مع var فهناك ارتباط واحد مشترك، فترى كل دوال الرد القيمة النهائية بعد انتهاء الحلقة.`,
          ),
          bi(
            `Shadowing happens when an inner scope declares the same name as an outer one. It is legal and sometimes useful for short local names, but a shadowed variable cannot be reached from inside except through an alias captured earlier. Give variables distinct names when both values are needed.`,
            `يحدث التظليل عندما يعرّف نطاق داخلي الاسم نفسه لنطاق خارجي. هذا جائز ومفيد أحياناً للأسماء المحلية القصيرة، لكن المتغير المظلَّل لا يمكن الوصول إليه من الداخل إلا عبر اسم بديل حُفظ سابقاً. أعطِ المتغيرين اسمين مختلفين عند الحاجة إلى كليهما.`,
          ),
        ],
        code: [
          {
            label: "var versus let in callbacks",
            language: "ts",
            code: `const withVar: number[] = [];
for (var i = 0; i < 3; i++) withVar.push(i);
console.log(withVar); // [0, 1, 2]

const callbacksVar: (() => number)[] = [];
for (var j = 0; j < 3; j++) callbacksVar.push(() => j);
console.log(callbacksVar.map((fn) => fn())); // [3, 3, 3]

const callbacksLet: (() => number)[] = [];
for (let k = 0; k < 3; k++) callbacksLet.push(() => k);
console.log(callbacksLet.map((fn) => fn())); // [0, 1, 2]`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Nested rooms with one-way glass", "غرف متداخلة بزجاج باتجاه واحد"),
      body: bi(
        `Each block or function is a room. People inside can see names in their room and in surrounding rooms, but people outside cannot see in. A new declaration in an inner room puts up a poster with the same name, hiding the poster outside (shadowing).`,
        `كل كتلة أو دالة غرفة. من بالداخل يرى الأسماء في غرفته وفي الغرف المحيطة، لكن من بالخارج لا يرى الداخل. والتعريف الجديد في غرفة داخلية يعلّق ملصقاً بالاسم نفسه يحجب الملصق الخارجي (التظليل).`,
      ),
    },
    check: {
      prompt: bi("What happens when you read a let variable before its declaration line in the same block?", "ماذا يحدث عند قراءة متغير let قبل سطر تعريفه في الكتلة نفسها؟"),
      options: [
        { text: bi("ReferenceError because the variable is in the temporal dead zone.", "ReferenceError لأن المتغير في المنطقة الميتة الزمنية."), correct: true, feedback: bi("Correct. let is hoisted but uninitialized until its declaration executes.", "صحيح. يُرفع let لكنه يبقى دون تهيئة حتى يُنفَّذ تعريفه.") },
        { text: bi("undefined, like var.", "undefined مثل var."), feedback: bi("Incorrect. Only var is initialized to undefined when hoisted.", "غير صحيح. var وحده يُهيَّأ إلى undefined عند الرفع.") },
        { text: bi("null.", "null."), feedback: bi("Incorrect. null never appears automatically from hoisting.", "غير صحيح. لا يظهر null تلقائياً من الرفع.") },
        { text: bi("Nothing; the line is ignored.", "لا شيء؛ يُتجاهل السطر."), feedback: bi("Incorrect. Reading the binding throws before initialization.", "غير صحيح. قراءة الارتباط تطلق خطأ قبل التهيئة.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the scope lab on the right, then reproduce each snippet in Node.js and explain the exact output.", "استخدم مختبر النطاق على اليمين ثم أعد إنتاج كل قطعة في Node.js واشرح المخرجات الدقيقة."),
    steps: [
      { id: "chain", title: bi("Trace a scope chain and block leak", "تتبّع سلسلة النطاق وتسرب الكتلة"), goal: bi("See which names are visible in nested scopes.", "شاهد أي الأسماء مرئية في النطاقات المتداخلة."), explanation: [bi("Create a module-level const, a function with its own const, an inner function reading both, and an if block with let and var. Log what is visible and confirm the ReferenceErrors for blockOnly.", "أنشئ const على مستوى الوحدة ودالة فيها const خاصة ودالة داخلية تقرأ كليهما وكتلة if فيها let وvar. اطبع ما هو مرئي وتأكد من أخطاء ReferenceError لـ blockOnly.")], code: [{ label: "Node.js", language: "ts", code: `const app = "Native Lab";
function outer() {
  const course = "RN";
  function inner() { console.log(app, course); }
  inner();
}
outer();
if (true) { let blockOnly = 1; var leaked = 2; }
console.log(leaked); // 2
// console.log(blockOnly); // ReferenceError` }], expected: bi("Console prints “Native Lab RN” then 2; reading blockOnly throws.", "تطبع الطرفية «Native Lab RN» ثم 2؛ وقراءة blockOnly تطلق خطأ."), verify: bi("Explain why leaked escaped its block and blockOnly did not.", "اشرح لماذا تسرب leaked من كتلته بينما لم تتسرب blockOnly.") },
      { id: "hoist", title: bi("Observe hoisting and TDZ errors", "لاحظ الرفع وأخطاء المنطقة الميتة الزمنية"), goal: bi("Distinguish callable functions, undefined vars and TDZ errors.", "ميّز الدوال القابلة للاستدعاء ومتغيرات undefined وأخطاء TDZ."), explanation: [bi("Call a function declaration before its definition, read a var before assignment and read a let before declaration. Catch the last error with try/catch so the script keeps running.", "استدعِ دالة معرّفة قبل تعريفها واقرأ var قبل إسناده واقرأ let قبل تعريفه. التقط الخطأ الأخير بـ try/catch ليكمل السكربت.")], code: [{ label: "Node.js", language: "ts", code: `console.log(greet("Alex")); // "Hello Alex"
function greet(name: string) { return \`Hello \${name}\`; }
console.log(laterVar); // undefined
var laterVar = 5;
try {
  console.log(tdz);
} catch (error) {
  console.log("TDZ blocked it");
}
let tdz = 7;` }], expected: bi("Hello Alex, undefined, TDZ blocked it; the script completes without crashing.", "Hello Alex وundefined وTDZ blocked it؛ ويكتمل السكربت دون انهيار."), verify: bi("Remove try/catch and confirm the let line throws ReferenceError.", "أزل try/catch وتأكد من أن سطر let يطلق ReferenceError.") },
      { id: "loop", title: bi("Fix the var callback bug with let", "أصلح خطأ رد نداء var باستخدام let"), goal: bi("Capture the per-iteration value in callbacks.", "احتفظ بقيمة كل تكرار داخل دوال الرد."), explanation: [bi("Create three closures in a loop using var and log their results, then switch the loop variable to let and compare. Explain why the outputs differ.", "أنشئ ثلاث دوال إغلاق في حلقة باستخدام var واطبع نتائجها ثم بدّل متغير الحلقة إلى let وقارن. اشرح سبب اختلاف المخرجات.")], code: [{ label: "Node.js", language: "ts", code: `const bad: (() => number)[] = [];
for (var i = 0; i < 3; i++) bad.push(() => i);
console.log(bad.map((fn) => fn())); // [3, 3, 3]

const good: (() => number)[] = [];
for (let j = 0; j < 3; j++) good.push(() => j);
console.log(good.map((fn) => fn())); // [0, 1, 2]` }], expected: bi("var prints [3, 3, 3]; let prints [0, 1, 2].", "يطبع var القيمة [3, 3, 3] ويطبع let القيمة [0, 1, 2]."), verify: bi("State in one sentence why let creates a fresh binding per iteration.", "اذكر في جملة واحدة لماذا ينشئ let ارتباطاً جديداً لكل تكرار.") },
    ],
    finalResult: bi("You can trace lexical scope, predict hoisting and TDZ behavior, and avoid shared var bindings in loops.", "تستطيع تتبع النطاق المعجمي وتوقع سلوك الرفع وTDZ وتجنب ارتباطات var المشتركة في الحلقات."),
  },
  pitfalls: {
    intro: bi("Scope mistakes are usually silent until a value is undefined or a closure returns the wrong number. These three are the classics.", "تظل أخطاء النطاق صامتة عادةً حتى تصبح قيمة undefined أو تعيد دالة إغلاق الرقم الخطأ. هذه الثلاثة كلاسيكية."),
    items: [
      { id: "tdz", title: bi("Reading let/const before declaration", "قراءة let/const قبل التعريف"), wrong: { label: "Bug", language: "ts", code: `console.log(count); // ReferenceError\nlet count = 0;` }, why: bi("let and const are hoisted but stay uninitialized until their declaration line, creating the temporal dead zone.", "تُرفع let وconst لكنهما تبقيتان دون تهيئة حتى سطر تعريفهما فتتكون المنطقة الميتة الزمنية."), error: "ReferenceError: Cannot access 'count' before initialization", fix: { label: "Fix", language: "ts", code: `let count = 0;\nconsole.log(count); // 0` }, fixExplanation: bi("Declare variables before the code that reads them; move declarations to the top of their scope.", "عرّف المتغيرات قبل الكود الذي يقرأها؛ وانقل التعريفات إلى أعلى نطاقها.") },
      { id: "var-loop", title: bi("Using var in a loop with callbacks", "استخدام var في حلقة مع دوال الرد"), wrong: { label: "Bug", language: "ts", code: `const buttons: (() => void)[] = [];\nfor (var i = 0; i < 3; i++) {\n  buttons.push(() => console.log(i));\n}\nbuttons.forEach((fn) => fn()); // 3, 3, 3` }, why: bi("var has one function-scoped binding shared by every iteration, so all closures read the final value.", "يملك var ارتباطاً واحداً بنطاق الدالة تشترك فيه كل التكرارات فتقارأ كل دوال الإغلاق القيمة النهائية."), error: "All three callbacks print 3 instead of 0, 1, 2.", fix: { label: "Fix", language: "ts", code: `for (let i = 0; i < 3; i++) {\n  buttons.push(() => console.log(i));\n}\n// 0, 1, 2` }, fixExplanation: bi("let creates a new binding for each iteration.", "ينشئ let ارتباطاً جديداً لكل تكرار.") },
      { id: "shadow", title: bi("Accidentally shadowing an outer variable", "تظليل متغير خارجي بالخطأ"), wrong: { label: "Bug", language: "ts", code: `const limit = 10;\nfunction check(total: number) {\n  const limit = 3; // shadows outer limit\n  return total <= limit;\n}` }, why: bi("The inner const hides the outer limit, so the function checks against 3 while the rest of the app uses 10.", "تحجب const الداخلية limit الخارجية فتفحص الدالة مقابل 3 بينما يستخدم بقية التطبيق 10."), error: "check(8) returns false even though 8 <= 10.", fix: { label: "Fix", language: "ts", code: `const maxItems = 10;\nfunction check(total: number) {\n  const retryLimit = 3;\n  return total <= maxItems;\n}` }, fixExplanation: bi("Give different purposes distinct names so the compiler and readers cannot confuse them.", "أعطِ الأغراض المختلفة أسماء مختلفة كي لا يخلط بينها المترجم والقراء.") },
    ],
  },
  practice: {
    intro: bi("Write and run these in Node.js. Predict outputs before running.", "اكتبها وشغّلها في Node.js. توقّع المخرجات قبل التشغيل."),
    tasks: [
      { id: "scope-predict", kind: "code", title: bi("Predict four scope snippets", "توقّع أربع قطع نطاق"), instructions: [bi("Predict and then run: reading var before assignment, calling a function declaration early, reading let early inside try/catch, reading a var declared inside an if block after the block.", "توقّع ثم شغّل: قراءة var قبل الإسناد واستدعاء تعريف دالة مبكراً وقراءة let مبكراً داخل try/catch وقراءة var معرّف داخل كتلة if بعد الكتلة."), bi("For each, name the rule involved: hoisting, TDZ or function scope.", "لكل حالة اذكر القاعدة: الرفع أو TDZ أو نطاق الدالة.")], hints: [bi("Only function declarations are callable before their definition.", "تعريفات الدوال وحدها قابلة للاستدعاء قبل تعريفها."), bi("Wrap a TDZ read in try/catch to print the error name.", "غلّف قراءة TDZ بـ try/catch لتطبع اسم الخطأ.")], solution: { label: "Reference", language: "ts", code: `console.log(a); // undefined (var hoisted)
var a = 1;
console.log(fn()); // "ok" (function declaration hoisted)
function fn() { return "ok"; }
try { console.log(b); } catch (e) { console.log((e as Error).name); } // ReferenceError
let b = 2;
if (true) { var c = 3; }
console.log(c); // 3 (var is function-scoped, not block-scoped)` }, expected: bi("undefined, ok, ReferenceError, 3 — each linked to its rule.", "undefined وok وReferenceError و3 — كل منها مرتبط بقاعدته."), verify: bi("Every prediction matches and each rule is named correctly.", "يطابق كل توقع وكل قاعدة مذكورة بشكل صحيح.") },
      { id: "loop-fix", kind: "code", title: bi("Fix the loop closure bug", "أصلح خطأ إغلاق الحلقة"), instructions: [bi("Write a loop that creates three functions returning 0, 1 and 2. Start with var to reproduce [3, 3, 3], then fix it with let.", "اكتب حلقة تنشئ ثلاث دوال تعيد 0 و1 و2. ابدأ بـ var لإعادة إنتاج [3, 3, 3] ثم أصلحها بـ let."), bi("Then write the same idea without closures leaking: use for...of over [0, 1, 2]. Record the outputs.", "ثم اكتب الفكرة نفسها دون تسرب الإغلاقات: استخدم for...of على [0, 1, 2]. وسجّل المخرجات.")], hints: [bi("A const declared inside the loop body is also fresh each iteration.", "تعريف const داخل جسم الحلقة جديد أيضاً في كل تكرار."), bi("for...of creates a fresh binding per value automatically.", "ينشئ for...of ارتباطاً جديداً لكل قيمة تلقائياً.")], solution: { label: "Reference", language: "ts", code: `const make = (): (() => number)[] => {
  const fns: (() => number)[] = [];
  for (const n of [0, 1, 2]) fns.push(() => n);
  return fns;
};
console.log(make().map((fn) => fn())); // [0, 1, 2]` }, expected: bi("The buggy version prints [3, 3, 3]; fixed versions print [0, 1, 2].", "تطبع النسخة المعيبة [3, 3, 3] والنسخ المصلحة [0, 1, 2]."), verify: bi("Explain why var shares one binding while let/const/for...of create one per iteration.", "اشرح لماذا يشارك var ارتباطاً واحداً بينما ينشئ let/const/for...of ارتباطاً لكل تكرار.") },
    ],
    rubricIntro: bi("Tick the rubric after predicting, running and explaining every snippet.", "حدّد معايير بعد توقع وتشغيل وشرح كل قطعة."),
  },
  review: {
    quiz: [
      { id: "quiz-tdz", kind: "output-prediction", prompt: bi("What does this code print?", "ماذا تطبع هذه القطعة؟"), code: { label: "Console", language: "ts", code: `try {\n  console.log(value);\n} catch (error) {\n  console.log((error as Error).name);\n}\nlet value = 5;` }, options: [{ text: bi("ReferenceError", "ReferenceError"), correct: true, feedback: bi("Correct. let is in the temporal dead zone before its declaration.", "صحيح. let في المنطقة الميتة الزمنية قبل تعريفه.") }, { text: bi("undefined", "undefined"), feedback: bi("Incorrect. undefined is the hoisted var value, not let.", "غير صحيح. undefined قيمة var المرفوعة لا let.") }, { text: bi("5", "5"), feedback: bi("Incorrect. The declaration line has not executed yet.", "غير صحيح. سطر التعريف لم يُنفَّذ بعد.") }, { text: bi("null", "null"), feedback: bi("Incorrect. Reading an uninitialized let throws; it does not return null.", "غير صحيح. قراءة let غير المهيأ تطلق خطأ ولا تعيد null.") }] },
      { id: "quiz-var", kind: "mcq", prompt: bi("Why do three callbacks created inside for (var i = 0; i < 3; i++) all return 3?", "لماذا تعيد ثلاث دوال رد أُنشئت داخل for (var i = 0; i < 3; i++) القيمة 3 جميعها؟"), options: [{ text: bi("var has one shared function-scoped binding, so every closure reads the final value.", "يملك var ارتباطاً واحداً مشتركاً بنطاق الدالة فتقارأ كل دوال الإغلاق القيمة النهائية."), correct: true, feedback: bi("Correct. Closures capture the binding, not a snapshot of its value.", "صحيح. تلتقط دوال الإغلاق الارتباط لا لقطة من قيمته.") }, { text: bi("Closures always return the number 3.", "تعيد دوال الإغلاق الرقم 3 دائماً."), feedback: bi("Incorrect. They return whatever value the captured binding has.", "غير صحيح. تعيد القيمة التي يحملها الارتباط الملتقط وقت الاستدعاء.") }, { text: bi("The loop runs backwards.", "تعمل الحلقة بالعكس."), feedback: bi("Incorrect. It runs 0, 1, 2 normally; only the shared binding persists as 3.", "غير صحيح. تعمل 0 ثم 1 ثم 2 طبيعياً؛ الارتباط المشترك وحده يبقى 3.") }, { text: bi("console.log rounds numbers.", "تقوم console.log بتقريب الأرقام."), feedback: bi("Incorrect. Logging prints the exact value it receives.", "غير صحيح. تطبع console.log القيمة التي تستلمها بدقة.") }] },
      { id: "quiz-block", kind: "mcq", prompt: bi("Which declaration is visible after the if block ends?", "أي تعريف يبقى مرئياً بعد انتهاء كتلة if؟"), code: { label: "Code", language: "ts", code: `if (true) {\n  let insideLet = 1;\n  const insideConst = 2;\n  var insideVar = 3;\n}` }, options: [{ text: bi("insideVar only", "insideVar فقط"), correct: true, feedback: bi("Correct. var is function/global scoped and ignores blocks.", "صحيح. var محصور بنطاق الدالة/العام ويتجاهل الكتل.") }, { text: bi("All three", "الثلاثة جميعاً"), feedback: bi("Incorrect. let and const stay inside the block.", "غير صحيح. يبقى let وconst داخل الكتلة.") }, { text: bi("insideLet and insideVar", "insideLet وinsideVar"), feedback: bi("Incorrect. let is block-scoped.", "غير صحيح. let محصور بنطاق الكتلة.") }, { text: bi("None of them", "لا شيء منها"), feedback: bi("Incorrect. insideVar escapes the block.", "غير صحيح. يتسرب insideVar من الكتلة.") }] },
    ],
    interview: [
      { question: bi("Explain lexical scope and the scope chain in your own words.", "اشرح النطاق المعجمي وسلسلة النطاق بكلماتك."), answer: bi("Lexical scope means a function can access variables from the place where it was defined, not where it is called. When resolving a name, JavaScript checks the current scope, then each enclosing outer scope in order, and finally the module/global scope. If no declaration exists, it throws ReferenceError.", "يعني النطاق المعجمي أن الدالة تستطيع الوصول إلى المتغيرات من المكان الذي عُرّفت فيه لا الذي تُستدعى منه. وعند حل اسم تفحص JavaScript النطاق الحالي ثم كل نطاق خارجي محيط بالترتيب ثم نطاق الوحدة/العام. وإن لم يوجد تعريف تطلق ReferenceError.") },
      { question: bi("What is the temporal dead zone and why does it exist?", "ما هي المنطقة الميتة الزمنية ولماذا وُجدت؟"), answer: bi("let and const declarations are hoisted to the top of their block but remain uninitialized until execution reaches the declaration. Accessing them before that line throws ReferenceError. This catches accidental use-before-declaration bugs that var would silently turn into undefined.", "تُرفع تعريفات let وconst إلى أعلى كتلتها لكنها تبقى دون تهيئة حتى يصل التنفيذ إلى التعريف. والوصول إليها قبل ذلك السطر يطلق ReferenceError. يلتقط هذا أخطاء الاستخدام قبل التعريف التي كان var سيحوّلها بصمت إلى undefined.") },
    ],
    summary: [
      bi("Lexical scope is decided by where code is written; inner scopes can read outer names, not the reverse.", "يُحدَّد النطاق المعجمي بمكان كتابة الكود؛ تستطيع النطاقات الداخلية قراءة الأسماء الخارجية لا العكس."),
      bi("let and const are block-scoped; var is function-scoped and leaks out of blocks.", "تتحدد let وconst بنطاق الكتلة؛ وvar محصور بنطاق الدالة ويتسرب من الكتل."),
      bi("Function declarations hoist fully; var hoists as undefined; let and const stay in the TDZ until initialized.", "تُرفع تعريفات الدوال بالكامل؛ وvar يُرفع كـ undefined؛ وlet وconst تبقيان في TDZ حتى التهيئة."),
      bi("Use let/const loop variables when callbacks capture each iteration's value.", "استخدم متغيرات حلقة let/const عندما تلتقط دوال الرد قيمة كل تكرار."),
    ],
    mastery: [
      bi("I can trace a name through nested scopes and block scopes.", "أستطيع تتبع اسم عبر النطاقات المتداخلة ونطاقات الكتل."),
      bi("I can predict hoisting results for function, var, let and const declarations.", "أستطيع توقع نتائج الرفع لتعريفات الدوال وvar وlet وconst."),
      bi("I reproduced and fixed the var loop callback bug with let.", "أعدت إنتاج خطأ رد نداء var في الحلقة وأصلحته بـ let."),
      bi("I can explain the temporal dead zone with an example.", "أستطيع شرح المنطقة الميتة الزمنية بمثال."),
    ],
  },
};
