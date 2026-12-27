import { bi, type AuthoredLesson } from "../types";

export const primitiveTypes: AuthoredLesson = {
  id: "m02-v3-01",
  moduleId: "m02",
  demo: "jsTypes",
  cover: "jsTypes",
  qualityVerified: true,
  overview: {
    hook: bi(
      `JavaScript values fall into a few simple families: text, numbers, true/false, nothing, and objects. Most beginner bugs happen when you expect one family and JavaScript quietly treats the value as another.`,
      `تنقسم قيم JavaScript إلى عائلات بسيطة: النصوص والأرقام والقيم المنطقية والعدم والكائنات. تحدث معظم أخطاء المبتدئين عندما تتوقع عائلة فتتعامل JavaScript مع القيمة كعائلة أخرى بصمت.`,
    ),
    why: bi(
      `React Native receives data from text inputs, JSON APIs and navigation params. Inputs always arrive as strings, while totals and ids should be numbers. Understanding primitive types and coercion lets you convert values deliberately instead of discovering a bug such as "52" instead of 7.`,
      `يستقبل React Native البيانات من حقول الإدخال وواجهات JSON ومعطيات التنقل. تصل المدخلات دائماً كنصوص بينما يجب أن تكون المجاميع والمعرفات أرقاماً. فهم الأنواع الأولية والتحويل الضمني يتيح لك تحويل القيم عمداً بدلاً من اكتشاف خطأ مثل "52" بدلاً من 7.`,
    ),
    useCases: [
      { title: bi("Form fields", "حقول النماذج"), detail: bi("TextInput onChangeText always gives you a string; convert it before doing math.", "يعطيك onChangeText في TextInput نصاً دائماً؛ حوّله قبل إجراء العمليات الحسابية.") },
      { title: bi("API responses", "استجابات API"), detail: bi("JSON may contain null for missing fields, numbers for ids and strings for dates.", "قد يحتوي JSON على null للحقول المفقودة وأرقام للمعرفات ونصوص للتواريخ.") },
      { title: bi("Debugging displays", "تصحيح العرض"), detail: bi('typeof and strict equality quickly reveal why "5" + 2 produced "52".', 'يكشف typeof والمساواة الصارمة سريعاً سبب إنتاج "5" + 2 للناتج "52".') },
    ],
    prerequisites: [
      bi("You can run code in a browser console or Node.js.", "تستطيع تشغيل الكود في وحدة تحكم المتصفح أو Node.js."),
      bi("You have written const and let variables in earlier lessons.", "كتبت متغيرات const وlet في الدروس السابقة."),
    ],
    objectives: [
      bi("Name the JavaScript primitive types and recognise objects and arrays.", "اذكر أنواع JavaScript الأولية وميّز الكائنات والمصفوفات."),
      bi("Explain how +, -, == and Boolean() coerce values.", "اشرح كيف يحوّل + و- و== وBoolean() القيم."),
      bi("Convert input explicitly with Number(), String() and guards.", "حوّل المدخلات صراحةً عبر Number() وString() والحرّاس."),
    ],
    outcomes: [
      bi("You can predict typeof and coercion results before running code.", "تستطيع توقع نتائج typeof والتحويل الضمني قبل تشغيل الكود."),
      bi("You can explain why 0.1 + 0.2 is not exactly 0.3.", "تستطيع شرح سبب عدم كون 0.1 + 0.2 مساوياً تماماً لـ 0.3."),
      bi("You can safely parse a numeric string from a form input.", "تستطيع تحليل نص رقمي من حقل نموذج بأمان."),
    ],
  },
  concept: {
    intro: bi(
      `JavaScript has seven primitive types plus objects. Primitives are immutable single values copied by value; objects (including arrays and functions) are handled by reference. Coercion is JavaScript converting a value from one type to another, explicitly or implicitly.`,
      `تملك JavaScript سبعة أنواع أولية إضافة إلى الكائنات. الأنواع الأولية قيم مفردة غير قابلة للتغيير تُنسخ بالقيمة؛ أما الكائنات (بما فيها المصفوفات والدوال) فتُدار بالمرجع. التحويل الضمني هو قيام JavaScript بتحويل قيمة من نوع إلى آخر صراحةً أو ضمنياً.`,
    ),
    sections: [
      {
        id: "types",
        heading: bi("The primitive families and the object family", "عائلات الأنواع الأولية وعائلة الكائنات"),
        body: [
          bi(
            `The primitives are string (text), number (integers and decimals share one type), boolean (true/false), undefined (declared but no value assigned), null (an intentional empty value), symbol (unique keys) and bigint (arbitrary-size integers such as 10n). Everything else is an object, including arrays, dates, functions and plain objects.`,
            `الأنواع الأولية هي string (النص) وnumber (الأعداد الصحيحة والعشرية بنوع واحد) وboolean (صحيح/خطأ) وundefined (معرّف دون قيمة) وnull (قيمة فارغة مقصودة) وsymbol (مفاتيح فريدة) وbigint (أعداد صحيحة كبيرة مثل 10n). وكل ما عدا ذلك كائن، بما فيه المصفوفات والتواريخ والدوال والكائنات العادية.`,
          ),
          bi(
            `typeof returns a string describing the type, which is useful in debugging and validation. One historic quirk: typeof null is "object", so check for null explicitly with value === null.`,
            `يعيد typeof نصاً يصف النوع، وهو مفيد في التصحيح والتحقق. ومن المفارقات التاريخية أن typeof null يساوي "object"، لذا افحص null صراحةً عبر value === null.`,
          ),
        ],
        table: {
          headers: [bi("Expression", "التعبير"), bi("Value", "القيمة"), bi("typeof", "typeof")],
          rows: [
            [bi('"hello"', '"hello"'), bi('"hello"', '"hello"'), bi('"string"', '"string"')],
            [bi("42, -3.5, NaN", "42, -3.5, NaN"), bi("number", "number"), bi('"number"', '"number"')],
            [bi("true, false", "true, false"), bi("boolean", "boolean"), bi('"boolean"', '"boolean"')],
            [bi("undefined", "undefined"), bi("undefined", "undefined"), bi('"undefined"', '"undefined"')],
            [bi("null", "null"), bi("null", "null"), bi('"object" (quirk)', '"object" (مفارقة)')],
            [bi("10n", "10n"), bi("10n", "10n"), bi('"bigint"', '"bigint"')],
            [bi("[1, 2], { a: 1 }", "[1, 2], { a: 1 }"), bi("array / object", "مصفوفة / كائن"), bi('"object"', '"object"')],
          ],
        },
        terms: [
          { term: "primitive", definition: bi("An immutable single value copied by value when assigned or passed.", "قيمة مفردة غير قابلة للتغيير تُنسخ بالقيمة عند الإسناد أو التمرير.") },
          { term: "coercion", definition: bi("Automatic or explicit conversion from one type to another.", "تحويل تلقائي أو صريح من نوع إلى آخر.") },
          { term: "NaN", definition: bi("Not-a-Number: a numeric value produced by an invalid numeric operation.", "ليس رقماً: قيمة رقمية تنتج عن عملية رقمية غير صالحة.") },
        ],
      },
      {
        id: "coercion",
        heading: bi("Plus concatenates, other math coerces to number", "علامة + تدمج النصوص وبقية العمليات تحوّل إلى أرقام"),
        body: [
          bi(
            `The + operator prefers string concatenation when either side is a string. That is why "5" + 2 becomes "52" and 2 + "5" becomes "25". The -, *, / and % operators always convert both sides to numbers, so "5" - 2 becomes 3.`,
            `يفضّل العامل + دمج النصوص عندما يكون أي طرف نصاً. لهذا يصبح "5" + 2 هو "52" ويصبح 2 + "5" هو "25". أما العوامل - و* و/ و% فتحوّل الطرفين دائماً إلى أرقام، لذا يصبح "5" - 2 هو 3.`,
          ),
          bi(
            `Numbers are binary floating point. Most integers are exact, but some decimals such as 0.1 and 0.2 cannot be represented exactly, so 0.1 + 0.2 is 0.30000000000000004. For money, store integer piasters/cents or format with toFixed only at display time. NaN is a number value meaning invalid arithmetic; Number.isNaN(x) checks it reliably.`,
            `الأرقام في JavaScript أعداد عشرية ثنائية. معظم الأعداد الصحيحة دقيقة، لكن بعض الكسور مثل 0.1 و0.2 لا يمكن تمثيلها بدقة، لذا فإن 0.1 + 0.2 يساوي 0.30000000000000004. للمال خزّن القروش/السنتات كأعداد صحيحة أو نسّق بـ toFixed عند العرض فقط. NaN قيمة رقمية تعني عملية غير صالحة؛ ويفحصها Number.isNaN(x) بموثوقية.`,
          ),
        ],
        code: [
          {
            label: "Coercion examples",
            language: "ts",
            code: `"5" + 2        // "52"  (string concatenation)
"5" - 2        // 3     (numeric subtraction)
"5" * "2"      // 10
true + 1       // 2     (true becomes 1)
null + 1       // 1     (null becomes 0)
undefined + 1  // NaN
Number("12.5") // 12.5
Number("")     // 0
Number("12px") // NaN
String(42)     // "42"
Boolean("")    // false
Boolean("0")   // true  (non-empty string)
Number.isNaN(Number("abc")) // true`,
            output: "Prefer explicit conversion at boundaries so the rest of your code can rely on predictable types.",
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Avoid loose equality (==)", "تجنّب المساواة المرنة (==)"),
          body: bi(
            `== converts types before comparing, producing surprises such as 0 == "" and null == undefined being true. Use === and !== everywhere, and convert values before comparing them.`,
            `تحوّل == الأنواع قبل المقارنة فتصدر مفاجآت مثل صحة 0 == "" وnull == undefined. استخدم === و!== في كل مكان وحوّل القيم قبل مقارنتها.`,
          ),
        },
      },
      {
        id: "explicit",
        heading: bi("Convert at the boundary, then trust your types", "حوّل عند الحدود ثم ثق بأنواعك"),
        body: [
          bi(
            `A React Native form gives you a string from TextInput. Convert immediately: trim spaces, reject an empty string, call Number(), then verify Number.isFinite() and any domain rules such as greater than zero. That way the rest of the function works with a real number.`,
            `يعطيك نموذج React Native نصاً من TextInput. حوّل فوراً: أزل المسافات وارفض النص الفارغ واستدع Number() ثم تحقق من Number.isFinite() وأي قواعد للمجال مثل أن تكون القيمة أكبر من صفر. بهذا تعمل بقية الدالة مع رقم حقيقي.`,
          ),
          bi(
            `Empty string is a classic trap because Number("") is 0, not NaN. Check value.trim() === "" first if an empty field is invalid. Template literals convert values to strings safely for display: \`Total: \${count}\` instead of concatenating with +.`,
            `النص الفارغ فخ شهير لأن Number("") يساوي 0 لا NaN. افحص value.trim() === "" أولاً إذا كان الحقل الفارغ غير صالح. وتحوّل القوالب النصية القيم إلى نصوص بأمان للعرض: \`Total: \${count}\` بدلاً من الدمج بـ +.`,
          ),
        ],
        bullets: [
          bi("Use Number(value) for numeric conversion; String(value) or template literals for text.", "استخدم Number(value) للتحويل الرقمي وString(value) أو القوالب النصية للنص."),
          bi("Use Boolean(value) only when any truthy/falsy value is acceptable; otherwise compare explicitly.", "استخدم Boolean(value) فقط عندما تكون أي قيمة صحيحة/خاطئة مقبولة؛ وإلا فقارن صراحةً."),
          bi("Use Number.isFinite(n) to accept real finite numbers and reject NaN and Infinity.", "استخدم Number.isFinite(n) لقبول الأعداد الحقيقية المنتهية ورفض NaN وInfinity."),
        ],
      },
    ],
    mentalModel: {
      title: bi("Labels on boxes, not guarantees about contents", "ملصقات على الصناديق لا ضمانات للمحتويات"),
      body: bi(
        `A JavaScript variable is a label pointing to a value of any type. typeof reads the label on the box. Coercion is JavaScript repacking the contents into another type when an operator asks for it.`,
        `متغير JavaScript ملصق يشير إلى قيمة من أي نوع. يقرأ typeof الملصق على الصندوق. والتحويل الضمني هو قيام JavaScript بإعادة تغليف المحتوى في نوع آخر عندما يطلب عامل ذلك.`,
      ),
    },
    check: {
      prompt: bi('What does "5" + 2 evaluate to, and what does "5" - 2 evaluate to?', 'ما نتيجة "5" + 2 وما نتيجة "5" - 2؟'),
      options: [
        { text: bi('"52" and 3', '"52" و3'), correct: true, feedback: bi("Correct. + prefers string concatenation when one side is a string; - converts both sides to numbers.", "صحيح. يفضّل + دمج النصوص عندما يكون أحد الطرفين نصاً؛ ويحوّل - الطرفين إلى أرقام.") },
        { text: bi("7 and 3", "7 و3"), feedback: bi("Incorrect. + would produce 7 only if both sides were numbers.", "غير صحيح. ينتج + القيمة 7 فقط إذا كان الطرفان رقمين.") },
        { text: bi('"52" and "3"', '"52" و"3"'), feedback: bi("Incorrect. - has no string version, so it converts operands to numbers.", "غير صحيح. لا يملك - نسخة نصية لذا يحوّل المعطيات إلى أرقام.") },
        { text: bi("NaN and NaN", "NaN وNaN"), feedback: bi("Incorrect. Both strings are valid numeric text; no NaN is produced here.", "غير صحيح. كلا النصين نص رقمي صالح؛ ولا ينتج NaN هنا.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the interactive type lab on the right while reading, then repeat the short experiments in Node.js or your browser console.", "استخدم مختبر الأنواع التفاعلي على اليمين أثناء القراءة ثم أعد التجارب القصيرة في Node.js أو وحدة تحكم المتصفح."),
    steps: [
      { id: "inspect", title: bi("Inspect values with typeof", "افحص القيم باستخدام typeof"), goal: bi("Recognise each primitive and the null quirk.", "تعرّف على كل نوع أولي ومفارقة null."), explanation: [bi("Run typeof on a string, number, boolean, undefined, null, bigint, an array and an object. Notice arrays and null both report object; use Array.isArray(value) and value === null to distinguish them.", "شغّل typeof على نص ورقم وقيمة منطقية وundefined وnull وbigint ومصفوفة وكائن. لاحظ أن المصفوفات وnull كلاهما يعيد object؛ استخدم Array.isArray(value) وvalue === null للتمييز.")], code: [{ label: "Node.js", language: "ts", code: `console.log(typeof "hi");        // string
console.log(typeof 42);          // number
console.log(typeof true);        // boolean
console.log(typeof undefined);   // undefined
console.log(typeof null);        // object (historic quirk)
console.log(typeof 10n);         // bigint
console.log(Array.isArray([]));  // true` }], expected: bi("typeof null prints object while Array.isArray([]) prints true.", "يطبع typeof null القيمة object بينما يطبع Array.isArray([]) القيمة true."), verify: bi("Explain in one sentence why typeof alone is not enough to detect arrays or null.", "اشرح في جملة واحدة لماذا لا يكفي typeof وحده لكشف المصفوفات أو null.") },
      { id: "predict", title: bi("Predict coercion before running", "توقّع التحويل الضمني قبل التشغيل"), goal: bi("Separate string concatenation from numeric arithmetic.", "افصل دمج النصوص عن الحساب الرقمي."), explanation: [bi("Write your prediction for six expressions, then run them and compare. Focus on the operator: + with a string concatenates, while - * / convert to numbers.", "اكتب توقعك لستة تعبيرات ثم شغّلها وقارن. ركّز على العامل: + مع نص يدمج، بينما - * / تحوّل إلى أرقام."), bi("Also test Number(\"\") and Number(\"12px\") to see why validation cannot rely on Number alone.", "اختبر أيضاً Number(\"\") وNumber(\"12px\") لترى لماذا لا يمكن الاعتماد على Number وحده في التحقق.")], code: [{ label: "Predict then run", language: "ts", code: `"5" + 2;          // ?
"5" - 2;          // ?
true + 1;         // ?
null + 1;         // ?
Number("");       // ?
Number.isNaN(Number("12px")); // ?` }], expected: bi('"52", 3, 2, 1, 0, true.', '"52" و3 و2 و1 و0 وtrue.'), verify: bi("Every prediction matches the actual output; note which operator caused each conversion.", "يطابق كل توقع المخرجات الفعلية؛ ودوّن أي عامل سبّب كل تحويل.") },
      { id: "guard", title: bi("Parse form input safely", "حلّل مدخل النموذج بأمان"), goal: bi("Turn a TextInput string into a trusted positive number.", "حوّل نص TextInput إلى رقم موجب موثوق."), explanation: [bi("Write parseQuantity(raw: string): number | null. Trim first, reject empty, convert with Number(), check Number.isFinite and that the result is a positive whole number.", "اكتب parseQuantity(raw: string): number | null. أزل المسافات أولاً وارفض الفارغ وحوّل بـ Number() وافحص Number.isFinite وأن النتيجة عدد صحيح موجب."), bi("Returning null for invalid input forces the caller to handle failure explicitly instead of silently using 0 or NaN.", "إعادة null للمدخل غير الصالح تجبر المستدعي على معالجة الفشل صراحةً بدلاً من استخدام 0 أو NaN بصمت.")], code: [{ label: "parseQuantity.ts", language: "ts", code: `export function parseQuantity(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) return null;
  if (!Number.isInteger(value)) return null;
  return value;
}

parseQuantity(" 3 ");  // 3
parseQuantity("");     // null
parseQuantity("3.5");  // null
parseQuantity("3px");  // null` }], expected: bi("Valid whole numbers return as numbers; empty, decimal or text input returns null.", "تعود الأعداد الصحيحة الصالحة كأرقام؛ ويعود الإدخال الفارغ أو العشري أو النصي null."), verify: bi("Run the four examples and assert each result with console.log.", "شغّل الأمثلة الأربعة وتحقق من كل نتيجة عبر console.log.") },
    ],
    finalResult: bi("You can inspect any value's type, predict JavaScript's implicit coercions and convert form input with explicit guards.", "تستطيع فحص نوع أي قيمة وتوقع التحويلات الضمنية في JavaScript وتحويل مدخلات النماذج بحرّاس صريحين."),
  },
  pitfalls: {
    intro: bi("Type coercion bugs are quiet: code runs and produces a plausible wrong value. These are the most common in React Native apps.", "أخطاء التحويل الضمني صامتة: يعمل الكود وينتج قيمة خاطئة تبدو معقولة. هذه أشهرها في تطبيقات React Native."),
    items: [
      { id: "loose-eq", title: bi("Using == instead of ===", "استخدام == بدلاً من ==="), wrong: { label: "Bug", language: "ts", code: `if (input == 0) {\n  // true for "", "0", false and [] too\n}` }, why: bi("Loose equality converts both sides to a common type. Empty string, false and even [] can compare equal to 0, so invalid input slips through.", "تحوّل المساواة المرنة الطرفين إلى نوع مشترك. قد يتساوى النص الفارغ وfalse وحتى [] مع 0، فيتسلل المدخل غير الصالح."), error: '0 == "" is true; 0 == "0" is true; false == 0 is true.', fix: { label: "Fix", language: "ts", code: `if (Number(input) === 0) {\n  // explicit conversion, strict comparison\n}` }, fixExplanation: bi("Convert deliberately, then compare with === so only the expected type and value match.", "حوّل عمداً ثم قارن بـ === ليطابق النوع والقيمة المتوقعان فقط.") },
      { id: "concat", title: bi("Adding a text input without converting it", "جمع مدخل نصي دون تحويله"), wrong: { label: "Bug", language: "ts", code: `const price = "25";\nconst quantity = "2";\nconst total = price * quantity; // 50\nconst label = price + quantity + " EGP"; // "252 EGP"` }, why: bi("Multiplications convert strings to numbers, but + concatenates when either side is a string. Mixing both operators hides the inconsistent type.", "تحوّل عمليات الضرب النصوص إلى أرقام، لكن + يدمج عندما يكون أحد الطرفين نصاً. خلط العاملين يخفي النوع غير المتسق."), error: 'Expected "50 EGP" but got "252 EGP".', fix: { label: "Fix", language: "ts", code: `const price = Number("25");\nconst quantity = Number("2");\nconst total = price * quantity;\nconst label = \`\${total} EGP\`; // "50 EGP"` }, fixExplanation: bi("Convert both inputs to numbers immediately, then use a template literal for the display string.", "حوّل المدخلين إلى أرقام فوراً ثم استخدم قالباً نصياً لنص العرض.") },
      { id: "empty-number", title: bi("Trusting Number() for validation", "الثقة بـ Number() للتحقق"), wrong: { label: "Bug", language: "ts", code: `const amount = Number("");   // 0, not NaN\nconst bad = Number("12px"); // NaN\nif (!amount) {\n  // empty input looks like a valid zero\n}` }, why: bi("Number(\"\") returns 0 and Number(\"12px\") returns NaN. If you only check for truthiness or NaN, one of the cases passes incorrectly.", "يعيد Number(\"\") القيمة 0 ويعيد Number(\"12px\") القيمة NaN. إذا فحصت القيمة المنطقية أو NaN فقط فستمر إحدى الحالات خطأً."), error: 'An empty price field is stored as 0 EGP instead of being rejected.', fix: { label: "Fix", language: "ts", code: `function parseAmount(raw: string): number | null {
  if (raw.trim() === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : null;
}` }, fixExplanation: bi("Reject empty text before calling Number(), then require Number.isFinite and your domain rule.", "ارفض النص الفارغ قبل استدعاء Number() ثم اشترط Number.isFinite وقاعدة المجال.") },
    ],
  },
  practice: {
    intro: bi("Run these in Node.js or a browser console. They are small on purpose: the goal is to make type rules automatic.", "شغّلها في Node.js أو وحدة تحكم المتصفح. إنها صغيرة عمداً: الهدف أن تصبح قواعد الأنواع تلقائية."),
    tasks: [
      { id: "types-table", kind: "code", title: bi("Fill and verify a coercion table", "أكمل جدول التحويل الضمني وتحقّق منه"), instructions: [bi("Predict the value, type and typeof result for eight expressions: 1 + \"2\", \"3\" * \"4\", true + true, null == undefined, [] == 0 and Number(\"  \").", "توقّع القيمة والنوع ونتيجة typeof لثمانية تعبيرات: 1 + \"2\" و\"3\" * \"4\" وtrue + true وnull == undefined و[] == 0 وNumber(\"  \")."), bi("Run each in Node.js and mark predictions that were wrong. Explain one wrong prediction in a sentence.", "شغّل كل تعبير في Node.js وحدّد التوقعات الخاطئة. واشرح توقعاً خاطئاً واحداً في جملة.")], hints: [bi("Write the operator next to each result: + concatenates if either side is text.", "اكتب العامل بجوار كل نتيجة: + يدمج إذا كان أحد الطرفين نصاً."), bi("Remember true converts to 1 and null converts to 0 only in numeric contexts.", "تذكر أن true يتحول إلى 1 وnull يتحول إلى 0 في السياقات الرقمية فقط.")], solution: { label: "Expected results", language: "ts", code: `1 + "2"            // "12"   string
"3" * "4"          // 12     number
true + true        // 2      number
null == undefined  // true   (loose equality)
[] == 0            // true   (loose equality quirk)
Number("  ")       // 0      number
typeof null        // "object"
Number("12px")     // NaN` }, expected: bi("A table with eight verified rows and one written explanation.", "جدول بثمانية صفوف متحققة وشرح مكتوب واحد."), verify: bi("Every row was actually executed, not copied from memory.", "نُفّذ كل صف فعلاً ولم يُنسخ من الذاكرة.") },
      { id: "parse-quantity", kind: "code", title: bi("Write and test parseQuantity", "اكتب parseQuantity واختبرها"), instructions: [bi("Implement parseQuantity(raw: string): number | null that accepts a positive whole number only.", "نفّذ parseQuantity(raw: string): number | null التي تقبل عدداً صحيحاً موجباً فقط."), bi("Test with \" 3 \", \"0\", \"-2\", \"2.5\", \"2px\" and \"\". Record the outputs.", "اختبر بـ \" 3 \" و\"0\" و\"-2\" و\"2.5\" و\"2px\" و\"\". وسجّل المخرجات.")], hints: [bi("Call raw.trim() before checking for empty text.", "استدعِ raw.trim() قبل فحص النص الفارغ."), bi("Number.isInteger(value) rejects decimals; check value > 0 after Number.isFinite.", "يرفض Number.isInteger(value) الكسور؛ وافحص value > 0 بعد Number.isFinite.")], solution: { label: "Reference implementation", language: "ts", code: `function parseQuantity(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) return null;
  return Number.isInteger(value) ? value : null;
}

console.log(parseQuantity(" 3 ")); // 3
console.log(parseQuantity("0"));   // null
console.log(parseQuantity("-2"));  // null
console.log(parseQuantity("2.5")); // null
console.log(parseQuantity("2px")); // null
console.log(parseQuantity(""));    // null` }, expected: bi("Only \" 3 \" returns a number; all other inputs return null.", "فقط \" 3 \" تعيد رقماً؛ وكل المدخلات الأخرى تعيد null."), verify: bi("Test each line and compare outputs; then call it from a tiny form handler that shows an error when the result is null.", "اختبر كل سطر وقارن المخرجات؛ ثم استدعها من معالج نموذج صغير يعرض خطأً عندما تكون النتيجة null.") },
    ],
    rubricIntro: bi("The rubric below records your evidence for JavaScript type safety. Tick it after completing both tasks.", "تسجّل معايير أدناه أدلتك لسلامة الأنواع في JavaScript. حدّدها بعد إكمال المهمتين."),
  },
  review: {
    quiz: [
      { id: "quiz-typeof", kind: "output-prediction", prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"), code: { label: "Console", language: "ts", code: `console.log(typeof null);\nconsole.log(Array.isArray([]));\nconsole.log(typeof 10n);` }, options: [{ text: bi('object, true, bigint', 'object, true, bigint'), correct: true, feedback: bi("Correct. typeof null is the famous object quirk; Array.isArray detects arrays and 10n is bigint.", "صحيح. typeof null هي مفارقة object الشهيرة؛ وArray.isArray تكشف المصفوفات و10n من نوع bigint.") }, { text: bi('null, true, bigint', 'null, true, bigint'), feedback: bi("Incorrect. typeof null returns the string \"object\", not \"null\".", "غير صحيح. يعيد typeof null النص \"object\" لا \"null\".") }, { text: bi('object, false, number', 'object, false, number'), feedback: bi("Incorrect. [] is an array so Array.isArray returns true, and 10n is bigint.", "غير صحيح. [] مصفوفة لذا تعيد Array.isArray القيمة true و10n من نوع bigint.") }, { text: bi('object, true, number', 'object, true, number'), feedback: bi("Incorrect. BigInt literals end in n and typeof them is \"bigint\".", "غير صحيح. تنتهي ثوابت BigInt بالحرف n ونوعها \"bigint\".") }] },
      { id: "quiz-coercion", kind: "mcq", prompt: bi('Why is "5" + 2 equal to "52"?', 'لماذا يساوي "5" + 2 الناتج "52"؟'), options: [{ text: bi("+ concatenates strings when either operand is a string.", "يدمج + النصوص عندما يكون أحد المعطيين نصاً."), correct: true, feedback: bi("Correct. This is string concatenation preference of the + operator.", "صحيح. هذا تفضيل + لدمج النصوص.") }, { text: bi("+ always converts everything to strings.", "يحوّل + كل شيء إلى نصوص دائماً."), feedback: bi("Incorrect. 5 + 2 produces the number 7; only a string operand triggers concatenation.", "غير صحيح. ينتج 5 + 2 الرقم 7؛ ولا يحدث الدمج إلا بوجود معطى نصي.") }, { text: bi("2 is rounded before addition.", "يُقرَّب 2 قبل الجمع."), feedback: bi("Incorrect. Rounding is unrelated; the number is converted to text and appended.", "غير صحيح. التقريب غير ذي صلة؛ يُحوَّل الرقم إلى نص ويُلحق.") }, { text: bi("It is a bug in modern JavaScript.", "إنه خطأ في JavaScript الحديثة."), feedback: bi("Incorrect. It is documented language behavior; use Number() and explicit conversion.", "غير صحيح. إنه سلوك موثق للغة؛ استخدم Number() والتحويل الصريح.") }] },
      { id: "quiz-empty", kind: "mcq", prompt: bi("A form field is empty. What does Number(\"\") return?", "حقل نموذج فارغ. ماذا يعيد Number(\"\")؟"), options: [{ text: bi("0", "0"), correct: true, feedback: bi("Correct. That is why empty input must be rejected before calling Number().", "صحيح. لهذا يجب رفض المدخل الفارغ قبل استدعاء Number().") }, { text: bi("NaN", "NaN"), feedback: bi("Incorrect. Number(\"\") is 0; Number(\"12px\") is NaN.", "غير صحيح. Number(\"\") يساوي 0؛ أما Number(\"12px\") فهو NaN.") }, { text: bi("undefined", "undefined"), feedback: bi("Incorrect. undefined is returned by missing object properties, not by Number(\"\").", "غير صحيح. undefined تعيده خصائص الكائن المفقودة لا Number(\"\").") }, { text: bi("null", "null"), feedback: bi("Incorrect. null is an intentional empty value and not produced by numeric conversion.", "غير صحيح. null قيمة فارغة مقصودة ولا ينتجها التحويل الرقمي.") }] },
    ],
    interview: [
      { question: bi("What is the difference between == and === in JavaScript?", "ما الفرق بين == و=== في JavaScript؟"), answer: bi("== performs loose equality and converts operands to a common type first, which creates surprising matches such as 0 == \"\" and null == undefined. === performs strict equality: no conversion happens and both type and value must match. Prefer ===/!== and convert inputs explicitly.", "تجري == مساواة مرنة وتحوّل المعطيات إلى نوع مشترك أولاً فتنتج تطابقات مفاجئة مثل 0 == \"\" وnull == undefined. أما === فتجري مساواة صارمة: لا تحويل ويجب تطابق النوع والقيمة. فضّل ===/!== وحوّل المدخلات صراحةً.") },
      { question: bi("How does JavaScript distinguish primitives from objects, and why does that matter in React Native?", "كيف تميّز JavaScript الأنواع الأولية من الكائنات ولماذا يهم ذلك في React Native؟"), answer: bi("Primitives are immutable values copied on assignment; objects like arrays, functions and dates are references, so mutating one variable's object can change another variable pointing to it. In React Native, state updates rely on new references, so copy arrays/objects instead of mutating them in place.", "الأنواع الأولية قيم غير قابلة للتغيير تُنسخ عند الإسناد؛ أما الكائنات مثل المصفوفات والدوال والتواريخ فمراجع، لذا قد يغيّر تعديل كائن متغير كائنَ متغير آخر يشير إليه. في React Native تعتمد تحديثات الحالة على مراجع جديدة، فانسخ المصفوفات والكائنات بدلاً من تعديلها في مكانها.") },
    ],
    summary: [
      bi("Primitives: string, number, boolean, undefined, null, symbol, bigint. Arrays, functions and plain objects are objects.", "الأنواع الأولية: string وnumber وboolean وundefined وnull وsymbol وbigint. والمصفوفات والدوال والكائنات العادية كائنات."),
      bi("+ concatenates if either side is a string; -, *, /, % convert operands to numbers. Boolean(\"0\") is true and Number(\"\") is 0.", "يدمج + إذا كان أحد الطرفين نصاً؛ وتحوّل - و* و/ و% المعطيات إلى أرقام. Boolean(\"0\") صحيحة وNumber(\"\") يساوي 0."),
      bi("Use ===/!==, Number(), String(), Number.isFinite() and Number.isNaN() instead of relying on implicit coercion.", "استخدم ===/!== وNumber() وString() وNumber.isFinite() وNumber.isNaN() بدلاً من الاعتماد على التحويل الضمني."),
      bi("Decimals are binary floating point: 0.1 + 0.2 is not exactly 0.3. Store money in integer minor units.", "الكسور عشرية ثنائية: 0.1 + 0.2 لا يساوي 0.3 تماماً. خزّن المال بوحدات صحيحة صغرى."),
    ],
    mastery: [
      bi("I can list the primitive types and identify the typeof null quirk.", "أستطيع سرد الأنواع الأولية وتحديد مفارقة typeof null."),
      bi("I can predict the result of +, -, Number() and Boolean() on mixed types.", "أستطيع توقع نتيجة + و- وNumber() وBoolean() على أنواع مختلطة."),
      bi("I can parse a form string into a validated number with explicit guards.", "أستطيع تحليل نص نموذج إلى رقم متحقق منه بحرّاس صريحة."),
      bi("I can explain why loose equality and mixed concatenation cause bugs.", "أستطيع شرح سبب تسبب المساواة المرنة والدمج المختلط في أخطاء."),
    ],
  },
};
