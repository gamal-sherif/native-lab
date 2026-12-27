import { bi, type AuthoredLesson } from "../types";

export const jsonRuntimeData: AuthoredLesson = {
  id: "m02-l41",
  moduleId: "m02",
  demo: "jsJson",
  cover: "jsJson",
  qualityVerified: true,
  overview: {
    hook: bi(
      `JSON is the plain-text format that apps use to send data over the network and store it on the device. JavaScript objects are live values in memory; JSON is a strict text snapshot you produce with JSON.stringify and read back with JSON.parse.`,
      `JSON هو الصيغة النصية البسيطة التي تستخدمها التطبيقات لإرسال البيانات عبر الشبكة وتخزينها على الجهاز. كائنات JavaScript قيم حية في الذاكرة، أما JSON فلقطة نصية صارمة تنتجها عبر JSON.stringify وتقرأها مجدداً عبر JSON.parse.`,
    ),
    why: bi(
      `Every fetch response, AsyncStorage record and many deep-link parameters pass through JSON. Its grammar is stricter than JavaScript object literals, and it silently drops or changes runtime-only values such as undefined, functions, Date and NaN. Knowing the conversion rules prevents crashed screens, lost fields and surprising bugs.`,
      `كل استجابة fetch وسجل AsyncStorage وكثير من معاملات الروابط العميقة تمر عبر JSON. صياغته أكثر صرامة من الكائنات الحرفية في JavaScript، وهو يحذف أو يغيّر بصمت القيم الخاصة بوقت التشغيل مثل undefined والدوال وDate وNaN. معرفة قواعد التحويل تمنع انهيار الشاشات وفقدان الحقول والأخطاء المفاجئة.`,
    ),
    useCases: [
      {
        title: bi("API responses", "استجابات API"),
        detail: bi(
          "response.json() parses a JSON body, but the body can be invalid or have missing fields — parse defensively and validate before rendering.",
          "تحلل response.json() جسم JSON، لكن الجسم قد يكون غير صالح أو تنقصه حقول — حلّل بحذر وتحقق من الشكل قبل العرض.",
        ),
      },
      {
        title: bi("Local persistence", "التخزين المحلي"),
        detail: bi(
          "AsyncStorage stores strings only: call JSON.stringify before saving an object and JSON.parse when reading it back.",
          "يخزّن AsyncStorage النصوص فقط: استدعِ JSON.stringify قبل حفظ الكائن وJSON.parse عند قراءته مجدداً.",
        ),
      },
      {
        title: bi("Readable debugging", "تصحيح الأخطاء بوضوح"),
        detail: bi(
          "JSON.stringify(value, null, 2) prints indented JSON that is easy to inspect in logs and test snapshots.",
          "تطبع JSON.stringify(value, null, 2) نص JSON مُزاحاً يسهل فحصه في السجلات ولقطات الاختبار.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can create objects and arrays, nest them and read properties with dot or bracket notation.",
        "تستطيع إنشاء الكائنات والمصفوفات وتداخلها وقراءة الخصائص بالنقطة أو الأقواس.",
      ),
      bi(
        "You know that undefined, null, NaN and functions are values with different behaviors at runtime.",
        "تعرف أن undefined وnull وNaN والدوال قيم بسلوكيات مختلفة وقت التشغيل.",
      ),
    ],
    objectives: [
      bi(
        "Serialize runtime objects with JSON.stringify and control formatting with the space argument.",
        "تسلسل كائنات وقت التشغيل عبر JSON.stringify وتتحكم في التنسيق عبر معطى space.",
      ),
      bi(
        "Parse JSON defensively with try/catch and validate the parsed shape before using data.",
        "تحلل JSON بحذر عبر try/catch وتتحقق من شكل البيانات المحللة قبل استخدامها.",
      ),
      bi(
        "Explain which runtime values JSON preserves, transforms, omits or rejects during a round trip.",
        "تشرح أي قيم وقت التشغيل يحفظها JSON أو يحولها أو يحذفها أو يرفضها خلال الرحلة ذهاباً وإياباً.",
      ),
    ],
    outcomes: [
      bi(
        "You can write a safeParseJson helper that returns a typed success or error result instead of throwing.",
        "تستطيع كتابة المساعد safeParseJson الذي يعيد نتيجة نجاح أو خطأ محددة النوع بدلاً من إطلاق استثناء.",
      ),
      bi(
        "You can pretty-print a product object and predict exactly which fields disappear or change type.",
        "تستطيع طباعة كائن منتج بتنسيق مقروء وتتوقع بدقة الحقول التي تختفي أو يتغير نوعها.",
      ),
      bi(
        "You can revive a Date field after parsing and explain why JSON.parse(JSON.stringify(value)) is not a general deep clone.",
        "تستطيع إحياء حقل Date بعد التحليل وتشرح لماذا لا يعد JSON.parse(JSON.stringify(value)) نسخاً عميقاً عاماً.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `JSON (JavaScript Object Notation) is a language-independent text format for structured data. JavaScript has two built-in functions that bridge the gap: JSON.stringify turns a runtime value into JSON text, and JSON.parse turns JSON text back into runtime values.`,
      `JSON (JavaScript Object Notation) صيغة نصية مستقلة عن اللغة للبيانات المهيكلة. وتملك JavaScript دالتين مدمجتين تجسران الفجوة: يحوّل JSON.stringify قيمة وقت التشغيل إلى نص JSON، ويحوّل JSON.parse نص JSON إلى قيم وقت التشغيل.`,
    ),
    sections: [
      {
        id: "json-syntax",
        heading: bi("JSON is text with a strict grammar", "JSON نص بقواعد صياغة صارمة"),
        body: [
          bi(
            `JSON looks like JavaScript object and array literals, but it is stricter. Property names and strings must use double quotes, comments are forbidden, trailing commas are not allowed and values such as undefined, NaN and Infinity do not exist in JSON. A JSON document is exactly one value: an object, an array, a string, a number, a boolean or null.`,
            `يبدو JSON شبيهًا بالكائنات والمصفوفات الحرفية في JavaScript لكنه أكثر صرامة. يجب أن تستخدم أسماء الخصائص والنصوص علامات تنصيص مزدوجة، والتعليقات ممنوعة، والفاصلة اللاحقة غير مسموحة، وقيم مثل undefined وNaN وInfinity غير موجودة في JSON. ومستند JSON هو قيمة واحدة فقط: كائن أو مصفوفة أو نص أو رقم أو قيمة منطقية أو null.`,
          ),
          bi(
            `Runtime JavaScript values are richer than JSON. Objects in memory can hold Date instances, functions, Map and Set collections, symbols, BigInt values and undefined properties. JSON.stringify converts what it can according to fixed rules and drops or transforms the rest, often silently, which is why round-trip losses surprise developers.`,
            `قيم JavaScript وقت التشغيل أغنى من JSON. فالكائنات في الذاكرة قد تحتوي مثيلات Date ودوال ومجموعات Map وSet ورموزاً وقيم BigInt وخصائص undefined. يحوّل JSON.stringify ما يستطيع وفق قواعد ثابتة ويحذف أو يغيّر الباقي غالباً بصمت، ولهذا تفاجئ خسائر الرحلة ذهاباً وإياباً المطورين.`,
          ),
        ],
        code: [
          {
            label: "Valid vs invalid JSON text",
            language: "ts",
            code: `// Valid JSON text: double quotes, no trailing comma
const text = '{"id":7,"name":"Tea","price":25,"tags":["drink"]}';
const product = JSON.parse(text); // runtime object

// Each of these throws SyntaxError:
// {'id': 7}             single quotes
// {"id": 7,}            trailing comma
// {id: 7}               unquoted key
// {"note": undefined}   undefined is not a JSON value`,
          },
        ],
        terms: [
          {
            term: "JSON",
            definition: bi(
              "A text-based data interchange format made of objects, arrays, strings, finite numbers, booleans and null.",
              "صيغة تبادل بيانات نصية تتكون من الكائنات والمصفوفات والنصوص والأعداد المنتهية والقيم المنطقية وnull.",
            ),
          },
          {
            term: "Serialization",
            definition: bi(
              "Converting a runtime value into a stored or transmitted representation, here JSON text via JSON.stringify.",
              "تحويل قيمة وقت التشغيل إلى تمثيل يُخزَّن أو يُنقل، وهنا نص JSON عبر JSON.stringify.",
            ),
          },
          {
            term: "Deserialization",
            definition: bi(
              "Reading a stored or transmitted representation back into runtime values, here via JSON.parse.",
              "قراءة تمثيل مخزَّن أو منقول إلى قيم وقت التشغيل، وهنا عبر JSON.parse.",
            ),
          },
          {
            term: "JSON-safe value",
            definition: bi(
              "A value built only from plain objects, arrays, strings, finite numbers, booleans and null.",
              "قيمة مبنية فقط من الكائنات العادية والمصفوفات والنصوص والأعداد المنتهية والقيم المنطقية وnull.",
            ),
          },
        ],
      },
      {
        id: "stringify",
        heading: bi("Serializing with JSON.stringify", "التسلسل باستخدام JSON.stringify"),
        body: [
          bi(
            `JSON.stringify(value, replacer, space) converts a runtime value to JSON text. Passing 2 as the third argument indents with two spaces for humans; omitting it produces compact single-line output for storage or transport. The replacer can be a function that transforms each value or an array of property names to keep.`,
            `يحوّل JSON.stringify(value, replacer, space) قيمة وقت التشغيل إلى نص JSON. وتمرير 2 كمعطى ثالث يزيح النص بمسافتين للقراءة البشرية، أما حذفه فينتج نصاً مضغوطاً في سطر واحد للتخزين أو النقل. ويمكن أن يكون replacer دالة تحوّل كل قيمة أو مصفوفة أسماء خصائص يُحتفظ بها.`,
          ),
          bi(
            `The conversion follows specific rules. An object property whose value is undefined, a function or a symbol is omitted; the same values inside an array become null. NaN and Infinity become null. A Date is converted with its toJSON method to an ISO string, and Map or Set become empty objects because they have no enumerable own properties. BigInt and circular references throw TypeError.`,
            `يتبع التحويل قواعد محددة. تُحذف خاصية الكائن إذا كانت قيمتها undefined أو دالة أو رمزاً، وتصبح القيم نفسها داخل المصفوفة null. وتصبح NaN وInfinity قيمة null. ويُحوَّل Date عبر دالته toJSON إلى نص ISO، وتصبح Map أو Set كائنين فارغين لعدم امتلاكهما خصائص قابلة للتعداد. أما BigInt والمراجع الدائرية فتطلق TypeError.`,
          ),
        ],
        code: [
          {
            label: "Stringify a mixed runtime object",
            language: "ts",
            code: `const product = {
  id: 7,
  name: "Tea",
  price: 25,
  note: undefined,
  tags: ["drink", undefined],
  discount: NaN,
  createdAt: new Date("2026-01-15T10:00:00.000Z"),
  onSave: () => "saved",
};

const json = JSON.stringify(product, null, 2);
console.log(json);
// {
//   "id": 7,
//   "name": "Tea",
//   "price": 25,
//   "tags": ["drink", null],
//   "discount": null,
//   "createdAt": "2026-01-15T10:00:00.000Z"
// }`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Stringify is not a general deep clone", "التسلسل ليس نسخاً عميقاً عاماً"),
          body: bi(
            "JSON.parse(JSON.stringify(value)) loses Dates, Map, Set, undefined and prototypes, and throws on BigInt or cycles. Use structuredClone for rich in-memory copies of cloneable data, and JSON only for data that must become text.",
            "يفقد JSON.parse(JSON.stringify(value)) كائنات Date وMap وSet وundefined والنماذج الأولية، ويطلق خطأً مع BigInt أو المراجع الدائرية. استخدم structuredClone لنسخ البيانات الغنية القابلة للاستنساخ في الذاكرة، واستخدم JSON فقط للبيانات التي يجب أن تصبح نصاً.",
          ),
        },
      },
      {
        id: "safe-parse",
        heading: bi("Parsing untrusted text safely", "تحليل النصوص غير الموثوقة بأمان"),
        body: [
          bi(
            `JSON.parse(text) returns a runtime value when the text is valid and throws SyntaxError when it is not. Data from the network, local storage, deep links or a query parameter is untrusted: it can be empty, truncated, an HTML error page or written in an older format. An uncaught SyntaxError on a screen or during startup can crash the whole feature.`,
            `يعيد JSON.parse(text) قيمة وقت التشغيل عندما يكون النص صالحاً ويطلق SyntaxError عندما لا يكون كذلك. بيانات الشبكة والتخزين المحلي والروابط العميقة ومعاملات الاستعلام غير موثوقة: قد تكون فارغة أو مقطوعة أو صفحة خطأ HTML أو مكتوبة بصيغة قديمة. وخطأ SyntaxError غير الملتقط في شاشة أو عند بدء التشغيل قد ينهي الميزة كلها.`,
          ),
          bi(
            `Wrap the parse call in try/catch and return a result object with ok, value or error instead of letting the exception escape. Then validate the shape: valid JSON is not automatically valid data. For example JSON.parse('{"id":"7"}') succeeds even though id is a string rather than a number, and JSON.parse("null") returns null. Check required fields and types with a small type guard before rendering.`,
            `غلّف استدعاء التحليل بـ try/catch وأعد كائن نتيجة يحتوي ok وvalue أو error بدلاً من ترك الاستثناء يهرب. ثم تحقق من الشكل: فكون JSON صالحاً لا يعني أن البيانات صالحة. مثلاً ينجح JSON.parse('{"id":"7"}') رغم أن id نص لا رقم، ويعيد JSON.parse("null") القيمة null. افحص الحقول والأنواع المطلوبة بحارس أنواع صغير قبل العرض.`,
          ),
        ],
        code: [
          {
            label: "Safe parse and shape guard",
            language: "ts",
            code: `type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string };

function safeParseJson(text: string): ParseResult<unknown> {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Invalid JSON",
    };
  }
}

console.log(safeParseJson('{"id":7}').ok);  // true
console.log(safeParseJson("{'id':7}").ok);  // false

type Product = { id: number; name: string };

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "number" && typeof record.name === "string";
}

const parsed = safeParseJson('{"id":7,"name":"Tea"}');
if (parsed.ok && isProduct(parsed.value)) {
  console.log(parsed.value.name); // Tea
}`,
          },
        ],
      },
      {
        id: "round-trip",
        heading: bi("Round-tripping and what survives", "الرحلة ذهاباً وإياباً وما يبقى منها"),
        body: [
          bi(
            `A round trip such as JSON.parse(JSON.stringify(value)) preserves only JSON-safe data. Dates come back as ISO strings, class instances become plain objects without methods or prototypes, Map and Set become empty objects, undefined properties disappear and undefined array slots become null. BigInt values and circular references throw before any JSON is produced.`,
            `لا تحافظ الرحلة ذهاباً وإياباً مثل JSON.parse(JSON.stringify(value)) إلا على البيانات الآمنة لـ JSON. فتعود التواريخ نصوص ISO، وتصبح مثيلات الأصناف كائنات عادية بلا دوال أو نماذج أولية، وتصبح Map وSet كائنات فارغة، وتختفي خصائص undefined وتتحول فتحات undefined في المصفوفات إلى null. أما قيم BigInt والمراجع الدائرية فتطلق خطأً قبل إنتاج أي JSON.`,
          ),
          bi(
            `When data returns from JSON, restore the types your app needs explicitly: convert date strings with new Date after checking they are valid, coerce or validate numbers instead of trusting them, and supply defaults for optional fields. For in-memory copies of rich runtime values such as Date, Map, Set or cyclic graphs, use structuredClone rather than JSON; JSON is for data that genuinely crosses a text boundary.`,
            `عند عودة البيانات من JSON استعد الأنواع التي يحتاجها تطبيقك صراحةً: حوّل نصوص التواريخ عبر new Date بعد التحقق من صلاحيتها، وتحقق من الأعداد بدلاً من الثقة بها، وقدّم قيماً افتراضية للحقول الاختيارية. وللنسخ داخل الذاكرة لقيم غنية مثل Date وMap وSet والرسوم الدائرية استخدم structuredClone بدلاً من JSON؛ فـ JSON للبيانات التي تعبر حدود النص فعلاً.`,
          ),
        ],
        table: {
          caption: bi(
            "What happens to runtime values during a JSON round trip",
            "ما يحدث لقيم وقت التشغيل خلال رحلة JSON ذهاباً وإياباً",
          ),
          headers: [
            bi("Runtime value", "قيمة وقت التشغيل"),
            bi("After JSON.stringify", "بعد JSON.stringify"),
            bi("After JSON.parse", "بعد JSON.parse"),
          ],
          rows: [
            [
              bi("undefined object property", "خاصية كائن قيمتها undefined"),
              bi("omitted from the object", "تُحذف من الكائن"),
              bi("property does not exist", "الخاصية غير موجودة"),
            ],
            [
              bi("undefined inside an array", "undefined داخل مصفوفة"),
              bi("becomes null", "تصبح null"),
              bi("array element is null", "عنصر المصفوفة null"),
            ],
            [
              bi("NaN or Infinity", "NaN أو Infinity"),
              bi("becomes null", "تصبح null"),
              bi("null, with no error", "null دون خطأ"),
            ],
            [
              bi("Date instance", "مثيل Date"),
              bi("ISO date string via toJSON", "نص تاريخ ISO عبر toJSON"),
              bi("string, not a Date", "نص وليس Date"),
            ],
            [
              bi("function or symbol", "دالة أو رمز"),
              bi("omitted in objects, null in arrays", "تُحذف في الكائنات وتصبح null في المصفوفات"),
              bi("missing or null", "مفقودة أو null"),
            ],
            [
              bi("Map or Set", "Map أو Set"),
              bi("empty object {}", "كائن فارغ {}"),
              bi("plain empty object", "كائن عادي فارغ"),
            ],
            [
              bi("BigInt or circular object", "BigInt أو كائن دائري"),
              bi("throws TypeError", "يرمي TypeError"),
              bi("no JSON produced", "لا يُنتَج أي JSON"),
            ],
          ],
        },
      },
    ],
    mentalModel: {
      title: bi("Passport control between two countries", "مراقبة الجوازات بين دولتين"),
      body: bi(
        `Runtime JavaScript and JSON are two countries with different laws. JSON.stringify is passport control leaving JavaScript: only JSON-safe values get through, Dates are issued a new passport as ISO strings, and undefined properties, functions and symbols are turned away at the border. JSON.parse is arrival in a plain-data country where every object is a generic plain object with no memory of its original class.`,
        `JavaScript وقت التشغيل وJSON دولتان بقوانين مختلفة. JSON.stringify هو مراقبة الجوازات عند مغادرة JavaScript: لا يعبر إلا الآمن لـ JSON، فتُمنح التواريخ جواز سفر جديداً كنصوص ISO، وتُرفض خصائص undefined والدوال والرموز عند الحدود. أما JSON.parse فهو الوصول إلى بلد بيانات عادية حيث كل كائن كائن عادي عام لا يتذكر صنفه الأصلي.`,
      ),
    },
    check: {
      prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `console.log(JSON.stringify({ a: undefined, b: [undefined], c: NaN }));`,
      },
      options: [
        {
          text: bi('{"b":[null],"c":null}', '{"b":[null],"c":null}'),
          correct: true,
          feedback: bi(
            "Correct. undefined object properties are omitted, undefined inside an array becomes null and NaN becomes null.",
            "صحيح. تُحذف خصائص undefined من الكائن وتصبح undefined داخل المصفوفة null وتصبح NaN قيمة null.",
          ),
        },
        {
          text: bi('{"a":null,"b":[null],"c":null}', '{"a":null,"b":[null],"c":null}'),
          feedback: bi(
            "Incorrect. An undefined object property is omitted entirely, not converted to null.",
            "غير صحيح. تُحذف خاصية undefined من الكائن كلياً ولا تتحول إلى null.",
          ),
        },
        {
          text: bi('{"b":[undefined],"c":NaN}', '{"b":[undefined],"c":NaN}'),
          feedback: bi(
            "Incorrect. JSON has no undefined or NaN tokens, so stringify cannot output them.",
            "غير صحيح. لا توجد في JSON رموز undefined أو NaN لذا لا يستطيع stringify إخراجها.",
          ),
        },
        {
          text: bi("undefined", "undefined"),
          feedback: bi(
            "Incorrect. The object still has JSON-safe keys b and c, so a JSON string is returned.",
            "غير صحيح. لا يزال الكائن يملك المفتاحين الآمنين b وc لذا يُعاد نص JSON.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the JSON lab on the right, then run these snippets in Node.js and compare the real console output with your predictions.",
      "استخدم مختبر JSON على اليمين ثم شغّل هذه القطع في Node.js وقارن مخرجات الطرفية الحقيقية بتوقعاتك.",
    ),
    steps: [
      {
        id: "stringify-step",
        title: bi("Serialize a mixed runtime object", "سلسل كائناً مختلطاً من قيم وقت التشغيل"),
        goal: bi(
          "Convert a runtime object with undefined, a function, a Date and NaN into readable JSON text.",
          "حوّل كائناً يحتوي undefined ودالة وDate وNaN إلى نص JSON مقروء.",
        ),
        explanation: [
          bi(
            "Create a product object with an undefined note, a function property, an array containing undefined, NaN and a Date. Call JSON.stringify with a space argument of 2 and inspect which properties survive and which change.",
            "أنشئ كائن منتج يحتوي ملاحظة undefined وخاصية دالة ومصفوفة تضم undefined وNaN وتاريخ Date. استدعِ JSON.stringify بمعطى مسافة قيمته 2 وافحص أي الخصائص تبقى وأيها يتغير.",
          ),
        ],
        code: [
          {
            label: "stringify.mjs",
            language: "ts",
            code: `const product = {
  id: 7,
  name: "Tea",
  note: undefined,
  tags: ["drink", undefined],
  discount: NaN,
  createdAt: new Date("2026-01-15T10:00:00.000Z"),
  onSave: () => "saved",
};
const json = JSON.stringify(product, null, 2);
console.log(json);
console.log("note" in JSON.parse(json), "onSave" in JSON.parse(json));`,
          },
        ],
        expected: bi(
          "Pretty JSON keeps id, name, tags with null, discount as null and createdAt as an ISO string; note and onSave print false as missing.",
          "يحتفظ JSON المنسق بـ id وname وtags مع null وdiscount بقيمة null وcreatedAt كنص ISO؛ وتطبع note وonSave القيمة false لأنهما مفقودتان.",
        ),
        verify: bi(
          "Run node stringify.mjs and confirm every dropped or transformed field matches the table in the Concept tab.",
          "شغّل node stringify.mjs وتأكد من أن كل حقل محذوف أو محوَّل يطابق الجدول في تبويب المفهوم.",
        ),
      },
      {
        id: "roundtrip-step",
        title: bi("Round-trip and inspect runtime types", "نفّذ الرحلة ذهاباً وإياباً وافحص أنواع وقت التشغيل"),
        goal: bi(
          "Observe that JSON.parse returns an ISO string for createdAt and drops the undefined note.",
          "لاحظ أن JSON.parse يعيد نص ISO لحقل createdAt ويحذف الملاحظة undefined.",
        ),
        explanation: [
          bi(
            "Stringify a small object containing a Date and an undefined property, parse the result and check typeof createdAt and whether it is a Date instance. Then show that calling getFullYear on the restored value fails.",
            "سلسل كائناً صغيراً يحتوي Date وخاصية undefined ثم حلّل الناتج وافحص typeof createdAt وهل هو مثيل Date. ثم أظهر أن استدعاء getFullYear على القيمة المستعادة يفشل.",
          ),
        ],
        code: [
          {
            label: "roundtrip.mjs",
            language: "ts",
            code: `const product = {
  id: 7,
  createdAt: new Date("2026-01-15T10:00:00.000Z"),
  note: undefined,
};
const restored = JSON.parse(JSON.stringify(product));
console.log(typeof restored.createdAt);            // string
console.log(restored.createdAt instanceof Date);   // false
console.log("note" in restored);                   // false
// restored.createdAt.getFullYear();
// TypeError: restored.createdAt.getFullYear is not a function`,
          },
        ],
        expected: bi(
          "The output is string, false and false: createdAt became an ISO string and note is missing, so calling getFullYear throws TypeError.",
          "المخرجات هي string وfalse وfalse: أصبح createdAt نص ISO واختفت note لذا يطلق استدعاء getFullYear خطأ TypeError.",
        ),
        verify: bi(
          "Write one sentence explaining how to revive createdAt with new Date(restored.createdAt) and validate it first.",
          "اكتب جملة واحدة تشرح كيف تعيد إحياء createdAt عبر new Date(restored.createdAt) مع التحقق من صلاحيته أولاً.",
        ),
      },
      {
        id: "safe-parse-step",
        title: bi("Parse invalid input without crashing", "حلّل مدخلاً غير صالح دون انهيار"),
        goal: bi(
          "Return a result object from safeParseJson instead of letting SyntaxError escape.",
          "أعد كائن نتيجة من safeParseJson بدلاً من ترك SyntaxError يهرب.",
        ),
        explanation: [
          bi(
            "Write safeParseJson with try/catch and test three inputs: a valid object, a single-quoted pseudo-object and an empty string. Log ok and the error message for each case so the caller can show a fallback instead of crashing.",
            "اكتب safeParseJson باستخدام try/catch واختبر ثلاثة مدخلات: كائناً صالحاً وشبه كائن بعلامات فردية ونصاً فارغاً. اطبع ok ورسالة الخطأ لكل حالة ليتمكن المستدعي من عرض بديل بدلاً من الانهيار.",
          ),
        ],
        code: [
          {
            label: "safe-parse.mjs",
            language: "ts",
            code: `function safeParseJson(text) {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid JSON" };
  }
}
console.log(safeParseJson('{"id":7}'));
console.log(safeParseJson("{'id':7}").ok);
console.log(safeParseJson("").ok);`,
          },
        ],
        expected: bi(
          "The first call returns ok true with an object, while the single-quoted text and empty string both return ok false with a SyntaxError message.",
          "يعيد الاستدعاء الأول ok بقيمة true مع كائن، بينما يعيد النص بعلامات فردية والنص الفارغ ok بقيمة false مع رسالة SyntaxError.",
        ),
        verify: bi(
          "Run the file and confirm your app code never touches value unless result.ok is true.",
          "شغّل الملف وتأكد من أن كود تطبيقك لا يلمس value إلا عندما تكون result.ok قيمتها true.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "SyntaxError: Expected property name or '}' in JSON at position 1 (the exact message varies by engine).",
              "SyntaxError: Expected property name or '}' in JSON at position 1 (تختلف الرسالة الدقيقة حسب المحرك).",
            ),
            fix: bi(
              "JSON needs double quotes around keys and strings, no trailing commas and no comments. Fix the text or build the object in code and call JSON.stringify.",
              "يحتاج JSON إلى علامات مزدوجة حول المفاتيح والنصوص وبلا فواصل لاحقة وبلا تعليقات. أصلح النص أو ابنِ الكائن في الكود واستدعِ JSON.stringify.",
            ),
          },
        ],
      },
      {
        id: "validate-step",
        title: bi("Validate parsed shape before using fields", "تحقق من شكل البيانات المحللة قبل استخدام الحقول"),
        goal: bi(
          "Reject syntactically valid JSON that has wrong field types or missing required data.",
          "ارفض JSON الصالح نحوياً لكن أنواع حقوله خاطئة أو بياناته المطلوبة ناقصة.",
        ),
        explanation: [
          bi(
            "Add an isProduct type guard that checks id is a number and name is a string. Test it with valid data, with a numeric string id and with null. Only access fields after the guard returns true.",
            "أضف حارس أنواع isProduct يتحقق من أن id رقم وأن name نص. اختبره ببيانات صالحة وبـ id نصي رقمي وبقيمة null. ولا تلمس الحقول إلا بعد أن يعيد الحارس true.",
          ),
        ],
        code: [
          {
            label: "validate.mjs",
            language: "ts",
            code: `function isProduct(value) {
  if (typeof value !== "object" || value === null) return false;
  const record = value;
  return typeof record.id === "number" && typeof record.name === "string";
}
console.log(isProduct(JSON.parse('{"id":7,"name":"Tea"}')));  // true
console.log(isProduct(JSON.parse('{"id":"7","name":"Tea"}'))); // false
console.log(isProduct(JSON.parse("null")));                   // false`,
          },
        ],
        expected: bi(
          "The three checks print true, false and false: a numeric string id is rejected, and parsing the valid JSON null still fails the shape guard.",
          "تطبع الفحوص الثلاثة true وfalse وfalse: يُرفض id النصي الرقمي، وحتى بعد تحليل JSON الصالح null يفشل حارس الشكل.",
        ),
        verify: bi(
          "Add a missing-field case and confirm no property access throws before the guard runs.",
          "أضف حالة حقل مفقود وتأكد من عدم إطلاق أي خطأ عند الوصول للخصائص قبل تشغيل الحارس.",
        ),
      },
    ],
    finalResult: bi(
      "You can serialize runtime data with predictable results, parse untrusted text without crashing, and validate or revive the parsed fields before your UI relies on them.",
      "تستطيع تسلسل بيانات وقت التشغيل بنتائج متوقعة وتحليل النصوص غير الموثوقة دون انهيار والتحقق من الحقول المحللة أو إحيائها قبل اعتماد واجهتك عليها.",
    ),
  },
  pitfalls: {
    intro: bi(
      "Most JSON bugs come from treating JSON as loose JavaScript syntax or trusting its round trip to preserve every runtime value.",
      "معظم أخطاء JSON تأتي من التعامل معه كصياغة JavaScript مرنة أو الثقة بأن رحلته تحافظ على كل قيم وقت التشغيل.",
    ),
    items: [
      {
        id: "invalid-json-syntax",
        title: bi("Hand-writing JSON with single quotes or trailing commas", "كتابة JSON يدوياً بعلامات فردية أو فواصل لاحقة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const text = "{'id': 7, 'name': 'Tea'}";
const data = JSON.parse(text);
// SyntaxError: JSON keys and strings need double quotes`,
        },
        why: bi(
          "JavaScript object literals allow single quotes, unquoted keys and trailing commas, but JSON does not. Hand-written strings in tests, fixtures and storage often copy JavaScript habits and fail at parse time.",
          "تسمح الكائنات الحرفية في JavaScript بالعلامات الفردية والمفاتيح بلا علامات والفاصلة اللاحقة، لكن JSON لا يسمح بذلك. وغالباً تنسخ النصوص المكتوبة يدوياً في الاختبارات والملفات والتخزين عادات JavaScript فتفشل عند التحليل.",
        ),
        error: "SyntaxError: Expected property name or '}' in JSON at position 1",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const data = { id: 7, name: "Tea" };
const text = JSON.stringify(data);
const parsed = JSON.parse(text); // { id: 7, name: "Tea" }`,
        },
        fixExplanation: bi(
          "Build real JavaScript objects and let JSON.stringify produce valid JSON text, or use double quotes and no trailing comma in string fixtures.",
          "ابنِ كائنات JavaScript حقيقية ودع JSON.stringify ينتج نص JSON صالحاً، أو استخدم علامات مزدوجة بلا فاصلة لاحقة في نصوص الاختبارات.",
        ),
      },
      {
        id: "unguarded-parse",
        title: bi("Parsing untrusted text without try/catch", "تحليل نص غير موثوق دون try/catch"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const saved = JSON.parse(rawFromStorage);
const name = saved.name;
// SyntaxError escapes and stops the screen when rawFromStorage is empty`,
        },
        why: bi(
          "Storage can be empty on first launch, a network response can be an HTML error page and a deep link can carry truncated text. JSON.parse throws on all of these, so an unguarded call can break rendering before any fallback appears.",
          "قد يكون التخزين فارغاً عند أول تشغيل وقد تكون استجابة الشبكة صفحة خطأ HTML وقد يحمل الرابط العميق نصاً مقطوعاً. يطلق JSON.parse خطأً في كل هذه الحالات لذا قد يكسر الاستدعاء غير المحمي العرض قبل ظهور أي بديل.",
        ),
        error: "Uncaught SyntaxError in render or startup; the saved name never loads.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function readSavedName(raw) {
  try {
    const saved = JSON.parse(raw);
    return typeof saved?.name === "string" ? saved.name : "Guest";
  } catch {
    return "Guest";
  }
}`,
        },
        fixExplanation: bi(
          "Catch the parse error, validate the field type and return a safe default so the screen can still render and offer a recovery path.",
          "التقط خطأ التحليل وتحقق من نوع الحقل وأعد قيمة افتراضية آمنة لتتمكن الشاشة من العرض وتقديم مسار استرداد.",
        ),
      },
      {
        id: "roundtrip-loss",
        title: bi("Expecting a JSON round trip to preserve Date and undefined", "توقع أن تحافظ رحلة JSON على Date وundefined"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const event = { title: "Launch", when: new Date(), note: undefined };
const copy = JSON.parse(JSON.stringify(event));
console.log(copy.when.getFullYear());
// TypeError: copy.when.getFullYear is not a function`,
        },
        why: bi(
          "JSON has no Date or undefined types. A Date is serialized to an ISO string, undefined object properties are dropped, and class prototypes are not restored, so methods that existed on the original value are gone.",
          "لا يملك JSON نوعي Date أو undefined. فيُسلسَل Date إلى نص ISO وتُحذف خصائص undefined ولا تُستعاد النماذج الأولية للأصناف، لذا تختفي الدوال التي كانت على القيمة الأصلية.",
        ),
        error: "TypeError: copy.when.getFullYear is not a function",
        fix: {
          label: "Fix",
          language: "ts",
          code: `// In memory, keep rich values with structuredClone:
const copy = structuredClone(event); // Date stays a Date
// Across text or storage, revive explicitly:
const raw = JSON.parse(JSON.stringify({ when: event.when.toISOString() }));
const revived = { when: new Date(raw.when) };`,
        },
        fixExplanation: bi(
          "Use structuredClone for in-memory copies that need Date or Map, and when data truly crosses a JSON boundary, convert known date fields back with new Date after validating them.",
          "استخدم structuredClone للنسخ داخل الذاكرة التي تحتاج Date أو Map، وعندما تعبر البيانات حدود JSON فعلاً أعد تحويل حقول التاريخ المعروفة عبر new Date بعد التحقق منها.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write and run these helpers in Node.js and compare with the reference only after you attempt them.",
      "اكتب هذه المساعدات في Node.js وشغّلها وقارن بالمرجع بعد المحاولة فقط.",
    ),
    tasks: [
      {
        id: "safe-parse-helper",
        kind: "code",
        title: bi("Write a safe JSON parser with error details", "اكتب محلل JSON آمناً مع تفاصيل الخطأ"),
        instructions: [
          bi(
            "Write safeParseJson(text) that returns { ok: true, value } for valid JSON and { ok: false, error } for invalid JSON, where error is the SyntaxError message.",
            "اكتب safeParseJson(text) تعيد { ok: true, value } لـ JSON الصالح و{ ok: false, error } لـ JSON غير الصالح، حيث error رسالة SyntaxError.",
          ),
          bi(
            "Test a valid product object, invalid single-quoted text and the valid JSON literal null. Explain why parsing null succeeds while a downstream shape check should still reject it.",
            "اختبر كائن منتج صالحاً ونصاً غير صالح بعلامات فردية والقيمة الصالحة null. واشرح لماذا ينجح تحليل null بينما يجب أن يرفضه فحص الشكل لاحقاً.",
          ),
        ],
        hints: [
          bi(
            "Use try/catch around JSON.parse and read error instanceof Error ? error.message : String(error).",
            "استخدم try/catch حول JSON.parse واقرأ error instanceof Error ? error.message : String(error).",
          ),
          bi(
            "Parsing checks syntax only; shape validation is a separate step after a successful parse.",
            "التحليل يفحص الصياغة فقط؛ أما التحقق من الشكل فهو خطوة منفصلة بعد نجاح التحليل.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type ParseResult = { ok: true; value: unknown } | { ok: false; error: string };

function safeParseJson(text: string): ParseResult {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid JSON" };
  }
}

console.log(safeParseJson('{"id":7,"name":"Tea"}').ok); // true
console.log(safeParseJson("{'id':7}").ok);              // false
const nullResult = safeParseJson("null");
console.log(nullResult.ok, nullResult.ok ? nullResult.value : nullResult.error); // true null`,
        },
        expected: bi(
          "The valid product returns ok true, single quotes return ok false with a SyntaxError message, and null parses to ok true with value null before any shape check.",
          "يعيد المنتج الصالح ok بقيمة true، وتعيد العلامات الفردية ok بقيمة false مع رسالة SyntaxError، وتُحلَّل null إلى ok بقيمة true وقيمة null قبل أي فحص شكل.",
        ),
        verify: bi(
          "Run all three cases and confirm your caller checks result.ok before reading result.value.",
          "شغّل الحالات الثلاث وتأكد من أن المستدعي يفحص result.ok قبل قراءة result.value.",
        ),
      },
      {
        id: "save-load-product",
        kind: "code",
        title: bi("Save and load a product with Date revival", "احفظ منتجاً وحمّله مع إحياء Date"),
        instructions: [
          bi(
            "Write saveProduct(product) returning JSON text and loadProduct(json) that returns null for invalid JSON, otherwise converts createdAt from an ISO string back to a Date when present.",
            "اكتب saveProduct(product) تعيد نص JSON وloadProduct(json) التي تعيد null لـ JSON غير الصالح، وإلا تحوّل createdAt من نص ISO إلى Date عند وجوده.",
          ),
          bi(
            "Test a valid product with createdAt and an optional undefined note, a corrupted JSON string and an object without createdAt. Print the restored Date with getFullYear and the missing note fallback.",
            "اختبر منتجاً صالحاً فيه createdAt وملاحظة undefined اختيارية، ونص JSON تالفاً، وكائناً بلا createdAt. اطبع التاريخ المستعاد عبر getFullYear والملاحظة البديلة عند غيابها.",
          ),
        ],
        hints: [
          bi(
            "saveProduct: return JSON.stringify(product); JSON.stringify omits undefined properties automatically.",
            "saveProduct: أعِد JSON.stringify(product)؛ يحذف JSON.stringify خصائص undefined تلقائياً.",
          ),
          bi(
            "In loadProduct, wrap JSON.parse in try/catch and build a result where createdAt is typeof raw.createdAt === 'string' ? new Date(raw.createdAt) : new Date(0).",
            "في loadProduct غلّف JSON.parse بـ try/catch وابنِ نتيجة حيث createdAt يساوي typeof raw.createdAt === 'string' ? new Date(raw.createdAt) : new Date(0).",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type Product = { id: number; name: string; createdAt?: Date; note?: string };

function saveProduct(product: Product): string {
  return JSON.stringify(product);
}

function loadProduct(json: string): Product | null {
  try {
    const raw = JSON.parse(json);
    if (typeof raw !== "object" || raw === null || typeof raw.id !== "number" || typeof raw.name !== "string") {
      return null;
    }
    return {
      id: raw.id,
      name: raw.name,
      createdAt: typeof raw.createdAt === "string" ? new Date(raw.createdAt) : undefined,
      note: typeof raw.note === "string" ? raw.note : "No note",
    };
  } catch {
    return null;
  }
}

const saved = saveProduct({ id: 7, name: "Tea", createdAt: new Date("2026-01-15T10:00:00.000Z"), note: undefined });
const loaded = loadProduct(saved);
console.log(loaded?.createdAt instanceof Date, loaded?.createdAt?.getFullYear(), loaded?.note); // true 2026 No note
console.log(loadProduct("{broken")); // null
console.log(loaded?.note ?? "fallback");`,
        },
        expected: bi(
          "The valid save produces JSON without the undefined note, loadProduct restores createdAt as a Date with year 2026 and the fallback note, and corrupted JSON returns null without throwing.",
          "ينتج الحفظ الصالح JSON بلا الملاحظة undefined، وتعيد loadProduct حقل createdAt كـ Date بالسنة 2026 مع الملاحظة البديلة، ويعيد JSON التالف القيمة null دون إطلاق خطأ.",
        ),
        verify: bi(
          "Run the script and confirm saved text contains no note key while loaded.createdAt.getFullYear() prints 2026.",
          "شغّل السكربت وتأكد من أن النص المحفوظ لا يحتوي مفتاح note وأن loaded.createdAt.getFullYear() تطبع 2026.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both tasks run and you can explain which fields JSON dropped or transformed.",
      "حدّد معايير بعد تشغيل المهمتين وقدرتك على شرح الحقول التي حذفها JSON أو حوّلها.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-omit",
        kind: "mcq",
        prompt: bi(
          "Which properties are omitted when JSON.stringify serializes an object?",
          "أي خصائص تُحذف عندما يسلسل JSON.stringify كائناً؟",
        ),
        options: [
          {
            text: bi(
              "Properties whose value is undefined, a function or a symbol",
              "الخصائص التي قيمتها undefined أو دالة أو رمز",
            ),
            correct: true,
            feedback: bi(
              "Correct. Those values have no JSON representation, so they are skipped in objects and become null in arrays.",
              "صحيح. لا تملك هذه القيم تمثيلاً في JSON لذا تُتخطى في الكائنات وتصبح null في المصفوفات.",
            ),
          },
          {
            text: bi("Properties whose value is null", "الخصائص التي قيمتها null"),
            feedback: bi(
              "Incorrect. null is a valid JSON value and is preserved as null.",
              "غير صحيح. null قيمة صالحة في JSON وتُحفظ كما هي.",
            ),
          },
          {
            text: bi("Properties whose value is an empty string", "الخصائص التي قيمتها نص فارغ"),
            feedback: bi(
              "Incorrect. An empty string is a valid JSON string and is kept.",
              "غير صحيح. النص الفارغ نص صالح في JSON ويُحتفظ به.",
            ),
          },
          {
            text: bi("Properties whose value is 0 or false", "الخصائص التي قيمتها 0 أو false"),
            feedback: bi(
              "Incorrect. 0 and false are valid JSON values and are kept.",
              "غير صحيح. 0 وfalse قيمتان صالحتان في JSON وتُحفظان.",
            ),
          },
        ],
      },
      {
        id: "quiz-output",
        kind: "output-prediction",
        prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
        code: {
          label: "Console",
          language: "ts",
          code: `console.log(JSON.stringify({
  when: new Date("2026-01-15T10:00:00.000Z"),
  tags: [undefined],
  count: NaN,
}));`,
        },
        options: [
          {
            text: bi(
              '{"when":"2026-01-15T10:00:00.000Z","tags":[null],"count":null}',
              '{"when":"2026-01-15T10:00:00.000Z","tags":[null],"count":null}',
            ),
            correct: true,
            feedback: bi(
              "Correct. Date becomes an ISO string via toJSON, array undefined becomes null and NaN becomes null.",
              "صحيح. يتحول Date إلى نص ISO عبر toJSON وتصبح undefined في المصفوفة null وتصبح NaN قيمة null.",
            ),
          },
          {
            text: bi(
              '{"when":"2026-01-15T10:00:00.000Z","tags":[undefined],"count":NaN}',
              '{"when":"2026-01-15T10:00:00.000Z","tags":[undefined],"count":NaN}',
            ),
            feedback: bi(
              "Incorrect. undefined and NaN are not valid JSON tokens and never appear in stringify output.",
              "غير صحيح. undefined وNaN ليستا رمزين صالحين في JSON ولا تظهران أبداً في مخرجات stringify.",
            ),
          },
          {
            text: bi(
              '{"when":{},"tags":[null],"count":null}',
              '{"when":{},"tags":[null],"count":null}',
            ),
            feedback: bi(
              "Incorrect. Date defines toJSON, so it becomes an ISO string rather than an empty object.",
              "غير صحيح. تعرّف Date الدالة toJSON لذا تتحول إلى نص ISO لا إلى كائن فارغ.",
            ),
          },
          {
            text: bi(
              '{"when":"2026-01-15T10:00:00.000Z","tags":[null],"count":NaN}',
              '{"when":"2026-01-15T10:00:00.000Z","tags":[null],"count":NaN}',
            ),
            feedback: bi(
              "Incorrect. NaN is converted to null; only when is converted to an ISO string.",
              "غير صحيح. تتحول NaN إلى null في حين يتحول when فقط إلى نص ISO.",
            ),
          },
        ],
      },
      {
        id: "quiz-syntax",
        kind: "mcq",
        prompt: bi(
          "Why does JSON.parse(\"{'id': 7}\") throw?",
          "لماذا يطلق JSON.parse(\"{'id': 7}\") خطأً؟",
        ),
        options: [
          {
            text: bi(
              "JSON requires double-quoted property names and strings; single quotes are not valid JSON syntax.",
              "يتطلب JSON علامات مزدوجة حول أسماء الخصائص والنصوص؛ العلامات الفردية ليست صياغة JSON صالحة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. JSON syntax is stricter than JavaScript object literal syntax.",
              "صحيح. صياغة JSON أكثر صرامة من صياغة الكائنات الحرفية في JavaScript.",
            ),
          },
          {
            text: bi("JSON.parse only accepts arrays.", "لا يقبل JSON.parse إلا المصفوفات."),
            feedback: bi(
              "Incorrect. JSON.parse accepts any valid JSON value including objects.",
              "غير صحيح. يقبل JSON.parse أي قيمة JSON صالحة بما فيها الكائنات.",
            ),
          },
          {
            text: bi(
              "The number 7 must be written as a string in JSON.",
              "يجب كتابة الرقم 7 كنص في JSON.",
            ),
            feedback: bi(
              "Incorrect. Numbers are valid JSON values and do not need quotes.",
              "غير صحيح. الأعداد قيم صالحة في JSON ولا تحتاج علامات تنصيص.",
            ),
          },
          {
            text: bi(
              "JSON.parse requires a trailing comma after the last property.",
              "يتطلب JSON.parse فاصلة لاحقة بعد آخر خاصية.",
            ),
            feedback: bi(
              "Incorrect. Trailing commas are forbidden in JSON; that would also throw.",
              "غير صحيح. الفواصل اللاحقة ممنوعة في JSON وستطلق خطأً أيضاً.",
            ),
          },
        ],
      },
      {
        id: "quiz-safe",
        kind: "mcq",
        prompt: bi(
          "Which approach safely reads JSON text from untrusted storage or a network response?",
          "أي أسلوب يقرأ نص JSON بأمان من تخزين غير موثوق أو استجابة شبكة؟",
        ),
        options: [
          {
            text: bi(
              "Wrap JSON.parse in try/catch and validate the parsed shape before using fields.",
              "غلّف JSON.parse بـ try/catch وتحقق من شكل البيانات المحللة قبل استخدام الحقول.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Parsing can fail with SyntaxError and valid JSON can still have the wrong shape.",
              "صحيح. قد يفشل التحليل بـ SyntaxError وقد يحمل JSON الصالح شكلاً خاطئاً أيضاً.",
            ),
          },
          {
            text: bi(
              "Call JSON.parse directly; invalid JSON simply returns null.",
              "استدعِ JSON.parse مباشرة؛ فـ JSON غير الصالح يعيد null ببساطة.",
            ),
            feedback: bi(
              "Incorrect. JSON.parse throws SyntaxError on invalid text instead of returning null.",
              "غير صحيح. يطلق JSON.parse الخطأ SyntaxError على النص غير الصالح بدلاً من إعادة null.",
            ),
          },
          {
            text: bi(
              "Use eval instead so single-quoted objects are accepted.",
              "استخدم eval بدلاً منه لقبول الكائنات بعلامات فردية.",
            ),
            feedback: bi(
              "Incorrect. eval executes arbitrary code and is a security risk; fix the JSON instead.",
              "غير صحيح. ينفذ eval كوداً عشوائياً ويشكل خطراً أمنياً؛ أصلح JSON بدلاً من ذلك.",
            ),
          },
          {
            text: bi(
              "Replace JSON.parse with JSON.stringify before saving.",
              "استبدل JSON.parse بـ JSON.stringify قبل الحفظ.",
            ),
            feedback: bi(
              "Incorrect. stringify serializes objects to text; it cannot read text back into data.",
              "غير صحيح. يحوّل stringify الكائنات إلى نص ولا يستطيع قراءة النص إلى بيانات.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is the difference between a JavaScript object and JSON?",
          "ما الفرق بين كائن JavaScript وJSON؟",
        ),
        answer: bi(
          "A JavaScript object is a live runtime value that can hold functions, Date instances, Map, Set, symbols, undefined and prototypes, and its keys may be unquoted in object literals. JSON is a language-independent text format with strict syntax: double-quoted keys and strings, no comments or trailing commas, and only objects, arrays, strings, finite numbers, booleans and null. JSON.stringify converts a runtime value to JSON text and JSON.parse converts JSON text back to plain runtime values.",
          "كائن JavaScript قيمة حية وقت التشغيل يمكنه حمل دوال ومثيلات Date وMap وSet ورموز وundefined ونماذج أولية وقد تكون مفاتيحه بلا علامات في الكائنات الحرفية. أما JSON فصيغة نصية مستقلة عن اللغة بصياغة صارمة: مفاتيح ونصوص بعلامات مزدوجة وبلا تعليقات أو فواصل لاحقة ولا يقبل إلا الكائنات والمصفوفات والنصوص والأعداد المنتهية والقيم المنطقية وnull. ويحوّل JSON.stringify قيمة وقت التشغيل إلى نص JSON ويحوّل JSON.parse نص JSON إلى قيم وقت تشغيل عادية.",
        ),
      },
      {
        question: bi(
          "How do you parse JSON from an API or local storage safely?",
          "كيف تحلل JSON من API أو التخزين المحلي بأمان؟",
        ),
        answer: bi(
          "First confirm you have text: check response.ok for HTTP and read response.text() or handle response.json() inside try/catch, because response.json() also throws on invalid bodies. Wrap JSON.parse in try/catch and return a result object such as { ok: true, value } or { ok: false, error } so a SyntaxError never escapes into rendering. Then validate the parsed shape with a type guard or schema: check that required fields exist and have the expected types, apply defaults for optional fields, and only then use the data. Invalid input gets a fallback UI and a logged error rather than a crash.",
          "أولاً تأكد من امتلاك نص: افحص response.ok للـ HTTP واقرأ response.text() أو عالج response.json() داخل try/catch لأن response.json() تطلق خطأً أيضاً مع الأجسام غير الصالحة. غلّف JSON.parse بـ try/catch وأعد كائن نتيجة مثل { ok: true, value } أو { ok: false, error } كي لا يهرب SyntaxError إلى العرض. ثم تحقق من الشكل بحارس أنواع أو مخطط: تأكد من وجود الحقول المطلوبة وأنواعها المتوقعة وطبّق القيم الافتراضية للحقول الاختيارية وبعدها فقط استخدم البيانات. ويحصل المدخل غير الصالح على واجهة بديلة وخطأ مسجل بدلاً من الانهيار.",
        ),
      },
      {
        question: bi(
          "What are the limits of JSON.parse(JSON.stringify(value)) as a deep copy?",
          "ما حدود استخدام JSON.parse(JSON.stringify(value)) كنسخة عميقة؟",
        ),
        answer: bi(
          "It only copies JSON-safe data shallowly transformed to text. Date becomes an ISO string, Map and Set become empty objects, class instances lose their prototype and methods, undefined object properties disappear, undefined array elements and NaN become null, and BigInt or circular references throw TypeError. It is acceptable for plain JSON data with no special types, but for rich runtime values use structuredClone, which preserves Date, Map, Set, RegExp and cyclic graphs, while remembering that functions still cannot be cloned.",
          "ينسخ فقط البيانات الآمنة لـ JSON بعد تحويلها إلى نص. فيتحول Date إلى نص ISO وتصبح Map وSet كائنين فارغين وتفقد مثيلات الأصناف نماذجها الأولية ودوالها وتختفي خصائص undefined وتصبح عناصر undefined في المصفوفات وNaN قيم null وتطلق BigInt أو المراجع الدائرية TypeError. وهو مقبول لبيانات JSON العادية بلا أنواع خاصة، أما لقيم وقت التشغيل الغنية فاستخدم structuredClone الذي يحافظ على Date وMap وSet وRegExp والرسوم الدائرية مع تذكر أن الدوال لا تزال غير قابلة للاستنساخ.",
        ),
      },
    ],
    summary: [
      bi(
        "JSON is strict text: double-quoted keys and strings, no comments or trailing commas, and only objects, arrays, strings, finite numbers, booleans and null.",
        "JSON نص صارم: مفاتيح ونصوص بعلامات مزدوجة وبلا تعليقات أو فواصل لاحقة ولا يقبل إلا الكائنات والمصفوفات والنصوص والأعداد المنتهية والقيم المنطقية وnull.",
      ),
      bi(
        "JSON.stringify omits undefined, function and symbol properties, turns array undefined and NaN into null, serializes Date to an ISO string and throws on BigInt or cycles.",
        "يحذف JSON.stringify خصائص undefined والدوال والرموز ويحوّل undefined في المصفوفات وNaN إلى null ويسلسل Date إلى نص ISO ويطلق خطأً مع BigInt أو المراجع الدائرية.",
      ),
      bi(
        "JSON.parse throws SyntaxError on invalid text and returns plain values on success; always parse in try/catch and validate the shape before use.",
        "يطلق JSON.parse الخطأ SyntaxError على النص غير الصالح ويعيد قيماً عادية عند النجاح؛ لذا حلّل دائماً داخل try/catch وتحقق من الشكل قبل الاستخدام.",
      ),
      bi(
        "JSON round trips are not deep clones for rich runtime values; use structuredClone in memory and explicitly revive Date and other domain types after parsing.",
        "رحلات JSON ذهاباً وإياباً ليست نسخاً عميقاً للقيم الغنية؛ استخدم structuredClone في الذاكرة وأعد إحياء Date وأنواع المجال صراحةً بعد التحليل.",
      ),
    ],
    mastery: [
      bi(
        "I can serialize a runtime object with JSON.stringify and predict dropped or transformed fields.",
        "أستطيع تسلسل كائن وقت التشغيل عبر JSON.stringify وتوقع الحقول المحذوفة أو المحوَّلة.",
      ),
      bi(
        "I can write a safeParseJson helper that never lets SyntaxError escape.",
        "أستطيع كتابة المساعد safeParseJson الذي لا يترك SyntaxError يهرب أبداً.",
      ),
      bi(
        "I can validate parsed data shape before reading fields in UI code.",
        "أستطيع التحقق من شكل البيانات المحللة قبل قراءة الحقول في كود الواجهة.",
      ),
      bi(
        "I can explain why JSON round trips lose Dates and undefined and how to revive or clone data correctly.",
        "أستطيع شرح سبب فقدان رحلات JSON للتواريخ وundefined وكيفية إحياء البيانات أو نسخها بشكل صحيح.",
      ),
    ],
  },
};
