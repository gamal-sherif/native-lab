import { bi, type AuthoredLesson } from "../types";

export const genericsLesson: AuthoredLesson = {
  id: "m03-l11",
  moduleId: "m03",
  demo: "tsGenerics",
  cover: "tsGenerics",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Generics let one function or type work with many different types without giving up type safety. Instead of writing separate helpers for numbers, strings and tasks, or falling back to any, you write a type parameter such as T and TypeScript fills in the exact type at every call site.`,
      `تتيح الأنواع العامة (Generics) لدالة أو نوع واحد العمل مع أنواع مختلفة كثيرة دون التخلي عن أمان الأنواع. فبدلاً من كتابة دوال مساعدة منفصلة للأعداد والنصوص والمهام أو اللجوء إلى any تكتب معطى نوع مثل T فيملأ TypeScript النوع الدقيق في كل موقع استدعاء.`,
    ),
    why: bi(
      `Copying the same helper for every type drifts quickly, and typing it with any lets typos and wrong values compile until they crash at runtime. Generics preserve the relationship between inputs and outputs: an identity function returns the same type it received, a Result wrapper keeps its success type T and error type E separate, and a constraint such as K extends keyof T rejects unknown property keys at compile time. Libraries, React hooks, stores and API helpers rely on generics for exactly this reason.`,
      `يتسبب نسخ الدالة المساعدة نفسها لكل نوع في تباعد النسخ سريعاً بينما تسمح هيكلتها بـ any بترجمة الأخطاء المطبعية والقيم الخاطئة حتى تنهار وقت التشغيل. تحافظ الأنواع العامة على العلاقة بين المعطيات والمخرجات: فدالة الهوية تعيد النوع نفسه الذي استلمته ويلغي غلاف Result خلط نوع النجاح T بنوع الخطأ E ويرفض قيد مثل K extends keyof T مفاتيح الخصائص غير المعروفة وقت الترجمة. وتعتمد المكتبات وخطافات React والمخازن ودوال API على الأنواع العامة لهذا السبب تحديداً.`,
    ),
    useCases: [
      {
        title: bi("Reusable typed helpers", "دوال مساعدة مهيكلة قابلة لإعادة الاستخدام"),
        detail: bi(
          "Write first<T>, groupBy<T, K> or getProperty<T, K extends keyof T> once and keep the exact element or property type at every call.",
          "اكتب first<T> أو groupBy<T, K> أو getProperty<T, K extends keyof T> مرة واحدة واحتفظ بنوع العنصر أو الخاصية الدقيق في كل استدعاء.",
        ),
      },
      {
        title: bi("Result and API wrappers", "أغلفة Result وواجهات API"),
        detail: bi(
          "Model success and failure with Result<T, E> so the compiler forces callers to check ok before reading value or error.",
          "انمذج النجاح والفشل بـ Result<T, E> ليجبر المترجم المستدعين على فحص ok قبل قراءة value أو error.",
        ),
      },
      {
        title: bi("Collections, stores and components", "المجموعات والمخازن والمكوّنات"),
        detail: bi(
          "Generic stores, lists and hooks keep the item type through map, filter, cache and state updates instead of weakening to unknown or any.",
          "تحافظ المخازن والقوائم والخطافات العامة على نوع العنصر عبر map وfilter والتخزين المؤقت وتحديثات الحالة بدلاً من إضعافه إلى unknown أو any.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can declare interfaces and type aliases with optional and readonly fields.",
        "تستطيع إعلان الواجهات والأسماء المستعارة للأنواع بحقول اختيارية وأخرى للقراءة فقط.",
      ),
      bi(
        "You can narrow unknown values and run npx tsc --noEmit --strict on a TypeScript file.",
        "تستطيع تضييق قيم unknown وتشغيل npx tsc --noEmit --strict على ملف TypeScript.",
      ),
    ],
    objectives: [
      bi(
        "Write generic functions and understand type parameters, type arguments and inference.",
        "اكتب دوال عامة وافهم معطيات الأنواع ومعطيات النوع المستخدمة والاستنتاج.",
      ),
      bi(
        "Constrain type parameters with extends and keyof so generic bodies stay type-safe.",
        "قيّد معطيات الأنواع بـ extends وkeyof لتبقى أجسام الدوال العامة آمنة نوعياً.",
      ),
      bi(
        "Implement and use a reusable Result<T, E> wrapper with ok, err, map and unwrapOr.",
        "نفّذ غلاف Result<T, E> قابلاً لإعادة الاستخدام يحتوي ok وerr وmap وunwrapOr واستخدمه.",
      ),
    ],
    outcomes: [
      bi(
        "You can turn a loosely typed helper into a generic one and explain what the compiler infers at each call.",
        "تستطيع تحويل دالة مساعدة ضعيفة الأنواع إلى دالة عامة وشرح ما يستنتجه المترجم في كل استدعاء.",
      ),
      bi(
        "You can reject an unknown property key or a value without the required shape using constraints.",
        "تستطيع رفض مفتاح خاصية غير معروف أو قيمة تفتقر للشكل المطلوب باستخدام القيود.",
      ),
      bi(
        "You can build a typed Result wrapper whose success and error branches are checked by strict mode.",
        "تستطيع بناء غلاف Result مهيكل يتحقق الوضع الصارم من فرعي نجاحه وخطئه.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `A generic is a type-level parameter: a placeholder that is filled with a concrete type when the function or type is used. Generics are erased at runtime, so they add compile-time relationships without adding runtime checks. The compiler still infers most type arguments for you.`,
      `النوع العام معطى على مستوى النوع: عنصر نائب يُملأ بنوع ملموس عند استخدام الدالة أو النوع. وتُمحى الأنواع العامة وقت التشغيل لذا تضيف علاقات وقت الترجمة دون فحوص وقت التشغيل. وما زال المترجم يستنتج معظم معطيات النوع عنك.`,
    ),
    sections: [
      {
        id: "generic-functions",
        heading: bi("Generic functions preserve the exact type", "الدوال العامة تحافظ على النوع الدقيق"),
        body: [
          bi(
            `A generic function declares one or more type parameters in angle brackets after its name, for example function first<T>(items: T[]): T | undefined. The T is a variable for a type, not for a value: each call supplies a type argument, either explicitly as first<number>(scores) or automatically through inference from the arguments you pass. TypeScript sees that first([10, 20]) returns number | undefined while first(["a", "b"]) returns string | undefined.`,
            `تعلن الدالة العامة معطى نوع أو أكثر بين قوسين زاويين بعد اسمها مثل function first<T>(items: T[]): T | undefined. وT متغير لنوع لا لقيمة: وكل استدعاء يمرر معطى نوع إما صراحةً مثل first<number>(scores) أو تلقائياً عبر الاستنتاج من المعطيات التي تمررها. ويرى TypeScript أن first([10, 20]) تعيد number | undefined بينما first(["a", "b"]) تعيد string | undefined.`,
          ),
          bi(
            `This is different from any, which disconnects the output from the input, and from unknown, which forces callers to narrow the result themselves. With a generic parameter the compiler remembers the link between the argument and the return value, so methods valid for the element type remain available. If inference cannot pick a useful type, pass the type argument explicitly, but prefer inference in normal calls.`,
            `ويختلف ذلك عن any الذي يفصل المخرجات عن المعطيات وعن unknown الذي يجبر المستدعين على تضييق النتيجة بأنفسهم. فمع معطى النوع العام يتذكر المترجم الصلة بين المعطى والقيمة المعادة لتبقى الدوال الصالحة لنوع العنصر متاحة. وإذا عجز الاستنتاج عن اختيار نوع مفيد فمرّر معطى النوع صراحةً لكن فضّل الاستنتاج في الاستدعاءات العادية.`,
          ),
        ],
        code: [
          {
            label: "Generic identity and first helpers",
            language: "ts",
            code: `function identity<T>(value: T): T {
  return value;
}

function first<T>(items: T[]): T | undefined {
  return items[0];
}

const count = identity(42); // count: number
const displayName = identity("Alex"); // displayName: string
const head = first([10, 20, 30]); // head: number | undefined
const label = first(["a", "b"]); // label: string | undefined

console.log(count, displayName.toUpperCase()); // 42 ALEX
console.log(head?.toFixed(1) ?? "empty"); // 10.0
console.log(label?.toUpperCase() ?? "empty"); // A`,
          },
        ],
        terms: [
          {
            term: "Type parameter",
            definition: bi(
              "A placeholder type such as T declared by a function, interface or type alias and replaced at each use.",
              "نوع نائب مثل T تعلنه دالة أو واجهة أو اسم نوع مستعار ويُستبدل عند كل استخدام.",
            ),
          },
          {
            term: "Type argument",
            definition: bi(
              "The concrete type supplied for a type parameter, either explicitly with <string> or inferred from a value.",
              "النوع الملموس الذي يُمرَّر لمعطى نوع إما صراحةً بـ <string> أو استنتاجاً من قيمة.",
            ),
          },
          {
            term: "Inference",
            definition: bi(
              "The compiler's ability to determine type arguments automatically from the values passed to a generic call.",
              "قدرة المترجم على تحديد معطيات النوع تلقائياً من القيم الممررة إلى الاستدعاء العام.",
            ),
          },
        ],
      },
      {
        id: "constraints-keyof",
        heading: bi("Constraints and keyof keep generic bodies legal", "القيود وkeyof تبقى أجسام الدوال العامة قانونية"),
        body: [
          bi(
            `Inside a generic function the compiler knows nothing about T, so reading item.id or sorting items by a property fails with an error such as TS2339: Property 'id' does not exist on type 'T'. A constraint written T extends Shape promises the type argument has at least the members of Shape. The body may then use those members safely, while callers can still pass richer object types such as Task or User.`,
            `داخل الدالة العامة لا يعرف المترجم شيئاً عن T لذا تفشل قراءة item.id أو ترتيب العناصر بخاصية بخطأ مثل TS2339: Property 'id' does not exist on type 'T'. أما القيد المكتوب T extends Shape فيعد بأن معطى النوع يملك أعضاء Shape على الأقل. فيستطيع الجسم استخدام تلك الأعضاء بأمان بينما يظل بإمكان المستدعين تمرير أنواع كائنات أغنى مثل Task أو User.`,
          ),
          bi(
            `The keyof T operator produces the union of T's property names as string literals. Combining it with a second parameter, K extends keyof T, ties a key to its object: getProperty(task, "title") returns string, getProperty(task, "done") returns boolean, and getProperty(task, "titel") is rejected. Constraints also validate explicit type arguments, so withId<{ title: string }>({ title: "No id" }) fails at compile time. Type parameters may declare defaults such as <T = string> when callers omit them.`,
            `ينتج المعامل keyof T اتحاد أسماء خصائص T كنصوص حرفية. ودمجه مع معطى ثانٍ K extends keyof T يربط المفتاح بكائنه: فـ getProperty(task, "title") تعيد string وgetProperty(task, "done") تعيد boolean وتُرفض getProperty(task, "titel"). وتتحقق القيود أيضاً من معطيات النوع الصريحة لذا تفشل withId<{ title: string }>({ title: "No id" }) وقت الترجمة. ويمكن لمعطيات الأنواع إعلان قيم افتراضية مثل <T = string> عند حذفها من الاستدعاء.`,
          ),
        ],
        code: [
          {
            label: "Constraints, keyof and a default type parameter",
            language: "ts",
            code: `interface Named {
  label: string;
}

function describeNamed<T extends Named>(item: T): string {
  return item.label.toUpperCase();
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

interface Box<T = string> {
  value: T;
}

function wrap<T>(value: T): T[] {
  return [value];
}

const task = { id: "t-1", title: "Learn generics", done: false, priority: "high" };
const defaultBox: Box = { value: "hello" };
const countBox: Box<number> = { value: 7 };

console.log(describeNamed({ label: "urgent", extra: true })); // URGENT
console.log(getProperty(task, "title")); // Learn generics
console.log(getProperty(task, "done")); // false
console.log(wrap(7), wrap("x")); // [ 7 ] [ 'x' ]
console.log(defaultBox.value.toUpperCase(), countBox.value.toFixed(1)); // HELLO 7.0

// Rejected by the compiler:
// getProperty(task, "titel");
// TS2345: Argument of type '"titel"' is not assignable to parameter of type '"id" | "title" | "done" | "priority"'.
// describeNamed({ name: "urgent" });
// TS2345: Argument of type '{ name: string; }' is not assignable to parameter of type 'Named'.`,
          },
        ],
        terms: [
          {
            term: "Constraint",
            definition: bi(
              "An extends clause on a type parameter that restricts which type arguments are accepted and what members the body may use.",
              "عبارة extends على معطى نوع تقيّد معطيات النوع المقبولة والأعضاء التي يجوز للجسم استخدامها.",
            ),
          },
          {
            term: "keyof",
            definition: bi(
              "A type operator that turns an object type's property names into a union of string literal types.",
              "معامل نوع يحوّل أسماء خصائص نوع كائن إلى اتحاد من الأنواع النصية الحرفية.",
            ),
          },
        ],
      },
      {
        id: "generic-wrappers",
        heading: bi("Generic aliases and the Result<T, E> wrapper", "الأسماء المستعارة العامة وغلاف Result<T, E>"),
        body: [
          bi(
            `Generic type aliases and interfaces work like generic functions at the type level. Paginated<T> might hold items: T[], page and totalPages; Result<T, E> is a discriminated union with an ok branch carrying a value: T and an error branch carrying error: E. The boolean ok is the discriminant: after if (result.ok), the compiler narrows result so value is available, and in the else branch error is available.`,
            `تعمل الأسماء المستعارة العامة للأنواع والواجهات العامة مثل الدوال العامة على مستوى النوع. فقد يحمل Paginated<T> الحقل items: T[] وpage وtotalPages بينما Result<T, E> اتحاد مميّز فيه فرع ok يحمل value: T وفرع خطأ يحمل error: E. والقيمة المنطقية ok هي المميّز: فبعد if (result.ok) يضيّق المترجم result لتتوفر value وفي الفرع الآخر تتوفر error.`,
          ),
          bi(
            `A reusable wrapper also provides small generic helpers. ok<T, E>(value) builds a success result, err<T, E>(error) builds a failure result, map<T, U, E>(result, fn) transforms only the success value and leaves an error untouched, and unwrapOr<T, E>(result, fallback) returns the value or the fallback. Each helper states exactly which type it preserves. Error handling becomes a value instead of an exception, and TypeScript still checks both branches.`,
            `ويوفر الغلاف القابل لإعادة الاستخدام أيضاً دوال مساعدة عامة صغيرة. فـ ok<T, E>(value) يبني نتيجة نجاح وerr<T, E>(error) يبني نتيجة خطأ وmap<T, U, E>(result, fn) يحوّل قيمة النجاح فقط ويترك الخطأ دون تغيير وunwrapOr<T, E>(result, fallback) يعيد القيمة أو القيمة البديلة. وكل دالة مساعدة تحدد بالضبط النوع الذي تحافظ عليه. فتصبح معالجة الأخطاء قيمة بدلاً من استثناء ويظل TypeScript يفحص الفرعين.`,
          ),
        ],
        code: [
          {
            label: "A reusable Result<T, E> wrapper",
            language: "ts",
            code: `type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function ok<T, E = never>(value: T): Result<T, E> {
  return { ok: true, value };
}

function err<T = never, E = string>(error: E): Result<T, E> {
  return { ok: false, error };
}

function map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok<U, E>(fn(result.value)) : result;
}

function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {
  return result.ok ? result.value : fallback;
}

function formatResult<T, E>(result: Result<T, E>): string {
  return result.ok ? "Ok(" + String(result.value) + ")" : "Err(" + String(result.error) + ")";
}

const success = map(ok<number, string>(25), (value) => value * 2);
const failure: Result<number, string> = err("Network down");

console.log(formatResult(success)); // Ok(50)
console.log(formatResult(failure)); // Err(Network down)
console.log(unwrapOr(success, 0), unwrapOr(failure, 0)); // 50 0`,
          },
        ],
        terms: [
          {
            term: "Generic type alias",
            definition: bi(
              "A type alias with type parameters, such as type Result<T, E> = ..., that produces a new type for each set of type arguments.",
              "اسم نوع مستعار بمعطيات أنواع مثل type Result<T, E> = ... ينتج نوعاً جديداً لكل مجموعة من معطيات النوع.",
            ),
          },
          {
            term: "Result wrapper",
            definition: bi(
              "A value-based error-handling type with separate success and failure branches that callers must narrow before use.",
              "نوع لمعالجة الأخطاء بالقيم بفرعي نجاح وفشل منفصلين يجب على المستدعين تضييقهما قبل الاستخدام.",
            ),
          },
        ],
      },
      {
        id: "limits-and-errors",
        heading: bi("What generics do not do, and reading their errors", "ما لا تفعله الأنواع العامة وقراءة أخطائها"),
        body: [
          bi(
            `Generics are erased from the emitted JavaScript. At runtime there is no T to inspect, so a function such as parseJson<T>(raw: string): T { return JSON.parse(raw) as T; } cannot validate anything: the caller chooses T and the assertion silences the compiler. Treat untrusted input as unknown and narrow it with runtime guards before returning a typed value. Inside generic code you also cannot construct a T with new T() or check value instanceof T.`,
            `تُمحى الأنواع العامة من JavaScript الناتجة. فلا يوجد T وقت التشغيل لفحصه لذا لا تستطيع دالة مثل parseJson<T>(raw: string): T { return JSON.parse(raw) as T; } التحقق من أي شيء: فالمستدعي يختار T والتأكيد يُسكت المترجم. عامل المدخلات غير الموثوقة كـ unknown وضيّقها بحرّاس وقت تشغيل قبل إعادة قيمة مهيكلة. ولا تستطيع أيضاً داخل الكود العام إنشاء T بـ new T() أو فحص value instanceof T.`,
          ),
          bi(
            `When a generic call fails, read which relationship broke. TS2345 on getProperty(task, "titel") means the key argument is not in keyof Task. TS2322 when assigning ok("25") to Result<number, string> means the success type argument is string, not number. TS2339 inside a generic body means an operation is not allowed on an unconstrained T. Fix the type argument, the value or add a precise constraint; do not silence the error with any, as or @ts-ignore.`,
            `عندما يفشل استدعاء عام فاقرأ أي علاقة انكسرت. فـ TS2345 على getProperty(task, "titel") تعني أن معطى المفتاح ليس ضمن keyof Task. وTS2322 عند إسناد ok("25") إلى Result<number, string> تعني أن معطى نوع النجاح نص وليس عدداً. وTS2339 داخل جسم عام تعني أن العملية غير مسموحة على T غير مقيّد. أصلح معطى النوع أو القيمة أو أضف قيداً دقيقاً ولا تُسكت الخطأ بـ any أو as أو @ts-ignore.`,
          ),
        ],
        callout: {
          tone: "warning",
          title: bi("Generics are compile-time only", "الأنواع العامة وقت الترجمة فقط"),
          body: bi(
            "A generic signature documents and checks relationships between types, but it emits no runtime validation. Use unknown plus type guards at every external boundary, especially JSON, storage and network responses.",
            "توطّق تواقيع الأنواع العامة العلاقات بين الأنواع وتفحصها لكنها لا تُخرج تحققاً وقت التشغيل. استخدم unknown مع حرّاس الأنواع عند كل حد خارجي خصوصاً JSON والتخزين واستجابات الشبكة.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Labeled boxes and matching stencils", "صناديق موسومة وقوالب متطابقة"),
      body: bi(
        `A generic type parameter is an empty label on a box. When you call the function, TypeScript writes the actual type on the label and remembers the connection: putting numbers in gives a box labeled number, putting tasks in gives a box labeled Task. A constraint is a rule about which boxes fit through a slot; keyof is a list of the exact labels a box already carries. At runtime every label disappears and only the plain values remain.`,
        `معطى النوع العام ملصق فارغ على صندوق. وعند استدعاء الدالة يكتب TypeScript النوع الفعلي على الملصق ويتذكر الصلة: إدخال الأعداد يعطي صندوقاً موسوماً number وإدخال المهام يعطي صندوقاً موسوماً Task. والقيد قاعدة تحدد الصناديق التي تمر عبر فتحة وkeyof قائمة بالملصقات الدقيقة التي يحملها الصندوق أصلاً. ووقت التشغيل تختفي كل الملصقات وتبقى القيم العادية فقط.`,
      ),
    },
    check: {
      prompt: bi(
        "What type does TypeScript infer for ids in the following code?",
        "ما النوع الذي يستنتجه TypeScript للمتغير ids في الكود التالي؟",
      ),
      code: {
        label: "TypeScript (strict)",
        language: "ts",
        code: `function wrap<T>(value: T): T[] {
  return [value];
}
const ids = wrap(7);`,
      },
      options: [
        {
          text: bi("number[]", "number[]"),
          correct: true,
          feedback: bi(
            "Correct. The argument 7 infers T as number, so T[] becomes number[].",
            "صحيح. المعطى 7 يستنتج T كنوع number لذا يصبح T[] هو number[].",
          ),
        },
        {
          text: bi("string[]", "string[]"),
          feedback: bi(
            "Incorrect. No string is involved, so TypeScript infers T from the number 7.",
            "غير صحيح. لا يوجد نص هنا لذا يستنتج TypeScript النوع T من العدد 7.",
          ),
        },
        {
          text: bi("any[]", "any[]"),
          feedback: bi(
            "Incorrect. The type parameter preserves the argument type instead of falling back to any.",
            "غير صحيح. يحافظ معطى النوع على نوع المعطى بدلاً من الرجوع إلى any.",
          ),
        },
        {
          text: bi("unknown[]", "unknown[]"),
          feedback: bi(
            "Incorrect. unknown[] would force narrowing, but inference knows T is number.",
            "غير صحيح. كان unknown[] سيجبر على التضييق لكن الاستنتاج يعرف أن T هي number.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Generics lab on the right to run map and unwrapOr on Result values and to test keyof constraints. Then create each file below in Command Prompt, check it with npx tsc --noEmit --strict and run the valid version with node.",
      "استخدم مختبر الأنواع العامة على اليمين لتشغيل map وunwrapOr على قيم Result واختبار قيود keyof. ثم أنشئ كل ملف أدناه في Command Prompt وافحصه بـ npx tsc --noEmit --strict وشغّل النسخة الصالحة بـ node.",
    ),
    steps: [
      {
        id: "generic-helpers-step",
        title: bi("Write generic helpers and let inference work", "اكتب دوالاً عامة ودع الاستنتاج يعمل"),
        goal: bi(
          "Implement identity and first generics and check the inferred result types with values and empty arrays.",
          "نفّذ الدالتين العامتين identity وfirst وتأكد من أنواع النتائج المستنتجة بالقيم والمصفوفات الفارغة.",
        ),
        explanation: [
          bi(
            "Create generics.ts with identity<T>, first<T> and last<T>. Call each with numbers, strings and an empty array. Use optional chaining or ?? on the possibly undefined results so strictNullChecks passes, then compile with npx tsc --noEmit --strict and run with node.",
            "أنشئ generics.ts فيه identity<T> وfirst<T> وlast<T>. واستدعِ كلاً منها بالأعداد والنصوص ومصفوفة فارغة. استخدم التسلسل الاختياري أو ?? على النتائج التي قد تكون undefined ليمر strictNullChecks ثم ترجم بـ npx tsc --noEmit --strict وشغّل بـ node.",
          ),
        ],
        code: [
          {
            label: "generics.ts",
            language: "ts",
            code: `function identity<T>(value: T): T {
  return value;
}

function first<T>(items: T[]): T | undefined {
  return items[0];
}

function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

console.log(identity("Native Lab").toUpperCase()); // NATIVE LAB
console.log(identity(21).toFixed(2)); // 21.00
console.log(first([5, 8, 13]), last([5, 8, 13])); // 5 13
console.log(first(["a", "b"])?.toUpperCase(), first([])); // A undefined`,
          },
        ],
        expected: bi(
          "Strict checking passes with no errors and node prints NATIVE LAB, 21.00, 5 13 and A undefined.",
          "يمر الفحص الصارم بلا أخطاء ويطبع node القيم NATIVE LAB و21.00 و5 13 وA undefined.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict generics.ts and node generics.ts in Command Prompt. Hover over first([5, 8, 13]) in your editor to confirm its type is number | undefined.",
          "شغّل npx tsc --noEmit --strict generics.ts وnode generics.ts في Command Prompt. وأشِر إلى first([5, 8, 13]) في محررك لتتأكد من أن نوعها number | undefined.",
        ),
      },
      {
        id: "constraint-step",
        title: bi("Constrain a property lookup with keyof", "قيّد البحث عن خاصية باستخدام keyof"),
        goal: bi(
          "Write getProperty<T, K extends keyof T> and a constrained withId helper, then trigger TS2345 with invalid arguments.",
          "اكتب getProperty<T, K extends keyof T> والدالة المقيّدة withId ثم أظهر TS2345 بمعطيات غير صالحة.",
        ),
        explanation: [
          bi(
            "Create constraints.ts with getProperty and withId<T extends { id: string }>. Call getProperty with title and done, call withId on a task, then uncomment the two invalid calls one at a time and record the exact TS2345 messages. Restore the comments before running node.",
            "أنشئ constraints.ts فيه getProperty وwithId<T extends { id: string }>. استدعِ getProperty بالمفتاحين title وdone واستدعِ withId على مهمة ثم أزل التعليق عن الاستدعاءين غير الصالحين واحداً تلو الآخر وسجّل رسائل TS2345 الدقيقة. ثم أعد التعليقات قبل تشغيل node.",
          ),
        ],
        code: [
          {
            label: "constraints.ts",
            language: "ts",
            code: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

function withId<T extends { id: string }>(item: T): string {
  return item.id;
}

const task = {
  id: "t-1",
  title: "Learn constraints",
  done: false,
  priority: "high" as const,
};

const title: string = getProperty(task, "title");
const done: boolean = getProperty(task, "done");
const id: string = withId(task);

console.log(title, done, id); // Learn constraints false t-1
console.log(withId({ id: "u-9", role: "admin" })); // u-9

// Uncomment one at a time and run tsc:
// getProperty(task, "titel"); // TS2345
// withId({ title: "No id" }); // TS2345`,
          },
        ],
        expected: bi(
          "Valid calls compile and print Learn constraints false t-1 followed by u-9. Uncommenting either invalid call produces TS2345 because titel is not a key of task and the object lacks id.",
          "تُترجم الاستدعاءات الصالحة وتطبع Learn constraints false t-1 ثم u-9. وإزالة التعليق عن أي استدعاء غير صالح تنتج TS2345 لأن titel ليس مفتاحاً في task ولأن الكائن يفتقر إلى id.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict constraints.ts and node constraints.ts. Then uncomment getProperty(task, \"titel\") and confirm the compiler lists the four valid keys in the TS2345 message.",
          "شغّل npx tsc --noEmit --strict constraints.ts وnode constraints.ts. ثم أزل التعليق عن getProperty(task, \"titel\") وتأكد من أن المترجم يسرد المفاتيح الأربعة الصالحة في رسالة TS2345.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2345: Argument of type '\"titel\"' is not assignable to parameter of type '\"id\" | \"title\" | \"done\" | \"priority\"'.",
              "الخطأ TS2345: المعطى من النوع '\"titel\"' غير قابل للإسناد إلى المعطى من النوع '\"id\" | \"title\" | \"done\" | \"priority\"'.",
            ),
            fix: bi(
              "Use a real key from the union or fix Task's type declaration. Do not widen K to string, because that would let any typo compile.",
              "استخدم مفتاحاً حقيقياً من الاتحاد أو صحّح إعلان نوع Task. لا توسّع K إلى string لأن ذلك سيسمح بترجمة أي خطأ مطبعي.",
            ),
          },
        ],
      },
      {
        id: "result-step",
        title: bi("Implement a generic Result<T, E> wrapper", "نفّذ غلاف Result<T, E> عاماً"),
        goal: bi(
          "Create Result<T, E>, ok, err, map, unwrapOr and formatResult, then print success and failure values.",
          "أنشئ Result<T, E> وok وerr وmap وunwrapOr وformatResult ثم اطبع قيم النجاح والفشل.",
        ),
        explanation: [
          bi(
            "Create result.ts. Declare Result<T, E> as a union of two object shapes discriminated by ok. Implement generic helpers that preserve T and E, create an Ok value and an Err value, transform the Ok value with map and leave the Err value unchanged. Run the strict compiler and node.",
            "أنشئ result.ts. أعلن Result<T, E> كاتحاد شكلَي كائن يميّزهما الحقل ok. ونفّذ دوالاً عامة مساعدة تحافظ على T وE وأنشئ قيمة Ok وقيمة Err وحوّل قيمة Ok بـ map واترك قيمة Err دون تغيير. ثم شغّل المترجم الصارم وnode.",
          ),
        ],
        code: [
          {
            label: "result.ts",
            language: "ts",
            code: `type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function ok<T, E = never>(value: T): Result<T, E> {
  return { ok: true, value };
}

function err<T = never, E = string>(error: E): Result<T, E> {
  return { ok: false, error };
}

function map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok<U, E>(fn(result.value)) : result;
}

function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {
  return result.ok ? result.value : fallback;
}

function formatResult<T, E>(result: Result<T, E>): string {
  return result.ok ? "Ok(" + String(result.value) + ")" : "Err(" + String(result.error) + ")";
}

const doubled: Result<number, string> = map(ok<number, string>(25), (value) => value * 2);
const failed: Result<number, string> = err("Network down");
const stillFailed = map(failed, (value) => value * 2);

console.log(formatResult(doubled)); // Ok(50)
console.log(formatResult(stillFailed)); // Err(Network down)
console.log(unwrapOr(doubled, 0), unwrapOr(failed, 0)); // 50 0`,
          },
        ],
        expected: bi(
          "The file compiles strictly and prints Ok(50), Err(Network down) and 50 0. The error branch is never passed to the doubling callback.",
          "يُترجم الملف بشكل صارم ويطبع Ok(50) وErr(Network down) و50 0. ولا يُمرَّر فرع الخطأ أبداً إلى دالة المضاعفة.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict result.ts and node result.ts. Then add const bad: Result<number, string> = ok(\"25\") and confirm TS2322 rejects the string success value.",
          "شغّل npx tsc --noEmit --strict result.ts وnode result.ts. ثم أضف const bad: Result<number, string> = ok(\"25\") وتأكد من أن TS2322 يرفض قيمة النجاح النصية.",
        ),
      },
      {
        id: "parse-result-step",
        title: bi("Use Result for a parsing boundary", "استخدم Result عند حد التحليل"),
        goal: bi(
          "Write parseCount(raw: string): Result<number, string> that returns Ok for positive integers and Err with a reason otherwise.",
          "اكتب parseCount(raw: string): Result<number, string> تعيد Ok للأعداد الصحيحة الموجبة وErr مع سبب فيما عدا ذلك.",
        ),
        explanation: [
          bi(
            "Create parse-count.ts with the Result helpers. parseCount trims the input, rejects empty and non-numeric text with err, converts with Number, rejects non-integers and values below 1, and returns ok(value). Map a valid count to a label and print the boundary cases 5, 0 and abc.",
            "أنشئ parse-count.ts فيه دوال Result المساعدة. تقصّ parseCount الفراغات وترفض النص الفارغ وغير الرقمي بـ err وتحوّل بـ Number وترفض غير الصحيحة والقيم الأقل من 1 وتعيد ok(value). وحوّل عدداً صالحاً إلى تسمية واطبع حالات الحدود 5 و0 وabc.",
          ),
        ],
        code: [
          {
            label: "parse-count.ts",
            language: "ts",
            code: `type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function ok<T, E = never>(value: T): Result<T, E> {
  return { ok: true, value };
}

function err<T = never, E = string>(error: E): Result<T, E> {
  return { ok: false, error };
}

function map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok<U, E>(fn(result.value)) : result;
}

function parseCount(raw: string): Result<number, string> {
  const text = raw.trim();
  if (text.length === 0) return err("Count is required");
  const value = Number(text);
  if (!Number.isInteger(value)) return err("Count must be an integer");
  if (value < 1) return err("Count must be at least 1");
  return ok(value);
}

function describe(raw: string): string {
  const parsed = map(parseCount(raw), (count) => count + (count === 1 ? " item" : " items"));
  return parsed.ok ? parsed.value : "Error: " + parsed.error;
}

console.log(describe("5")); // 5 items
console.log(describe(" 1 ")); // 1 item
console.log(describe("0")); // Error: Count must be at least 1
console.log(describe("abc")); // Error: Count must be an integer
console.log(describe("  ")); // Error: Count is required`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints 5 items, 1 item, Error: Count must be at least 1, Error: Count must be an integer and Error: Count is required.",
          "يمر الفحص الصارم ويطبع node القيم 5 items و1 item وError: Count must be at least 1 وError: Count must be an integer وError: Count is required.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict parse-count.ts and node parse-count.ts. Then change describe to read parsed.value without checking parsed.ok and confirm strict mode rejects it.",
          "شغّل npx tsc --noEmit --strict parse-count.ts وnode parse-count.ts. ثم غيّر describe لتقرأ parsed.value دون فحص parsed.ok وتأكد من رفض الوضع الصارم لذلك.",
        ),
      },
    ],
    finalResult: bi(
      "You can write generic helper functions, constrain their type parameters with extends and keyof, implement a reusable Result<T, E> wrapper and use it to turn failure cases into typed values.",
      "تستطيع كتابة دوال عامة مساعدة وتقييد معطيات أنواعها بـ extends وkeyof وتنفيذ غلاف Result<T, E> قابل لإعادة الاستخدام واستخدامه لتحويل حالات الفشل إلى قيم مهيكلة.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes either throw away type safety or make a generic body accept operations the compiler cannot verify.",
      "تتخلى هذه الأخطاء إما عن أمان الأنواع أو تجعل الجسم العام يقبل عمليات لا يستطيع المترجم التحقق منها.",
    ),
    items: [
      {
        id: "any-instead-of-generic",
        title: bi("Using any because the input type varies", "استخدام any لأن نوع المدخل يتغير"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function firstAny(items: any[]): any {
  return items[0];
}

const value = firstAny(["a", "b"]);
console.log(value.toFixed(2)); // compiles because value is any
// TypeError: value.toFixed is not a function`,
        },
        why: bi(
          "Returning any disconnects the result from the input. The compiler cannot tell that firstAny(string[]) returns a string, so calling toFixed compiles and fails at runtime. The same helper loses autocomplete and typo checking everywhere it is used.",
          "فصل any النتيجة عن المعطى. فلا يستطيع المترجم معرفة أن firstAny(string[]) تعيد نصاً لذا يُترجم استدعاء toFixed ويفشل وقت التشغيل. وتفقد الدالة نفسها الإكمال التلقائي وفحص الأخطاء المطبعية في كل مكان تُستخدم فيه.",
        ),
        error: "TypeError: value.toFixed is not a function",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}

const value = first(["a", "b"]); // value: string | undefined
console.log(value?.toUpperCase() ?? "empty"); // A
// value?.toFixed(2) would fail with TS2339: Property 'toFixed' does not exist on type 'string'.`,
        },
        fixExplanation: bi(
          "Use a type parameter so the return type follows the element type. The compiler now rejects toFixed on a string and allows toUpperCase.",
          "استخدم معطى نوع لتتبع نوع الإعادة نوع العنصر. ويرفض المترجم الآن toFixed على النص ويسمح بـ toUpperCase.",
        ),
      },
      {
        id: "unconstrained-property",
        title: bi("Reading a property from an unconstrained T", "قراءة خاصية من T غير مقيّد"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function labelOf<T>(item: T): string {
  return item.label;
  // TS2339: Property 'label' does not exist on type 'T'.
}`,
        },
        why: bi(
          "An unconstrained T could be a number, a boolean or null. The compiler refuses to assume it has a label property, so the body cannot compile even if every current caller passes an object with label.",
          "قد يكون T غير المقيّد عدداً أو قيمة منطقية أو null. ويرفض المترجم افتراض امتلاكه خاصية label لذا لا يستطيع الجسم الترجمة حتى لو كان كل مستدعٍ حالي يمرر كائناً فيه label.",
        ),
        error: "TS2339: Property 'label' does not exist on type 'T'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function labelOf<T extends { label: string }>(item: T): string {
  return item.label.toUpperCase();
}

console.log(labelOf({ label: "urgent", id: 7 })); // URGENT`,
        },
        fixExplanation: bi(
          "Constrain T to the minimum shape the body needs. Callers can still pass larger objects, while the compiler verifies the label member at every call.",
          "قيّد T بالشكل الأدنى الذي يحتاجه الجسم. ويظل بإمكان المستدعين تمرير كائنات أكبر بينما يتحقق المترجم من العضو label في كل استدعاء.",
        ),
      },
      {
        id: "wrong-type-argument",
        title: bi("Ignoring a failed constraint or mismatched type argument", "تجاهل قيد فاشل أو معطى نوع غير متطابق"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const task: Task = { id: "t-1", title: "Learn generics", done: false };
getProperty(task, "titel");
// TS2345: Argument of type '"titel"' is not assignable to parameter of type 'keyof Task'.`,
        },
        why: bi(
          "The call site passes a key the constraint does not allow. Using any or casting the key as keyof Task would compile but return undefined at runtime, which is exactly the error the constraint was designed to prevent.",
          "يمرر موقع الاستدعاء مفتاحاً لا يسمح به القيد. واستخدام any أو تحويل المفتاح بـ as keyof Task سيُترجم لكنه سيعيد undefined وقت التشغيل وهو الخطأ نفسه الذي صُمم القيد لمنعه.",
        ),
        error: "TS2345: Argument of type '\"titel\"' is not assignable to parameter of type 'keyof Task'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const task: Task = { id: "t-1", title: "Learn generics", done: false };
const title = getProperty(task, "title"); // string
console.log(title.toUpperCase()); // LEARN GENERICS`,
        },
        fixExplanation: bi(
          "Pass a key that actually exists on the object and let K infer its literal type. If the key comes from untrusted input, validate it at runtime before indexing.",
          "مرّر مفتاحاً موجوداً فعلاً في الكائن ودع K يستنتج نوعه الحرفي. وإذا جاء المفتاح من مدخلات غير موثوقة فتحقق منه وقت التشغيل قبل الفهرسة.",
        ),
      },
      {
        id: "generic-runtime-assumption",
        title: bi("Assuming a generic signature validates runtime data", "افتراض أن التوقيع العام يتحقق من بيانات وقت التشغيل"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function parseJson<T>(raw: string): T {
  return JSON.parse(raw) as T;
}

interface User {
  name: string;
}

const user = parseJson<User>('{"id":7}');
console.log(user.name.toUpperCase());
// compiles, throws TypeError at runtime because name is undefined`,
        },
        why: bi(
          "The type argument User exists only at compile time and disappears from the emitted JavaScript. JSON.parse returns whatever the text contains, so the caller gets an object without name while the compiler believes it is a complete User.",
          "معطى النوع User موجود وقت الترجمة فقط ويختفي من JavaScript الناتجة. وتعيد JSON.parse ما يحتويه النص فقط فيحصل المستدعي على كائن بلا name بينما يعتقد المترجم أنه User كامل.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'toUpperCase')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function isUser(value: unknown): value is { name: string } {
  if (typeof value !== "object" || value === null) return false;
  return typeof (value as Record<string, unknown>).name === "string";
}

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const parsed = parseJson('{"id":7}');
console.log(isUser(parsed) ? parsed.name.toUpperCase() : "Invalid user"); // Invalid user`,
        },
        fixExplanation: bi(
          "Return unknown from parsing and validate with a runtime guard. Generics describe types; they never inspect external values for you.",
          "أعد unknown من التحليل وتحقّق بحارس وقت تشغيل. فالأنواع العامة تصف الأنواع ولا تفحص القيم الخارجية نيابةً عنك أبداً.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create each TypeScript file in Command Prompt, check it with npx tsc --noEmit --strict and run the valid version with node. Keep the failure cases visible as comments or separate files.",
      "أنشئ كل ملف TypeScript في Command Prompt وافحصه بـ npx tsc --noEmit --strict وشغّل النسخة الصالحة بـ node. وأبقِ حالات الفشل ظاهرة كتعليقات أو ملفات منفصلة.",
    ),
    tasks: [
      {
        id: "result-wrapper",
        kind: "code",
        title: bi("Implement a reusable typed result wrapper", "نفّذ غلاف نتيجة مهيكلاً قابلاً لإعادة الاستخدام"),
        instructions: [
          bi(
            "Build result-wrapper.ts with type Result<T, E> as a discriminated union of Ok and Err, generic helpers ok and err, map and unwrapOr, plus a formatResult helper for printing. Keep error handling in the value layer with no exceptions.",
            "ابنِ result-wrapper.ts فيه type Result<T, E> كاتحاد مميّز لـ Ok وErr والدوال العامة ok وerr وmap وunwrapOr إضافة إلى المساعد formatResult للطباعة. وأبقِ معالجة الأخطاء في طبقة القيم دون استثناءات.",
          ),
          bi(
            "Demonstrate a normal case (doubling an Ok value, mapping to a formatted string) and failure cases (mapping over an Err leaves it unchanged, unwrapOr returns the fallback, and a mismatched Ok value is rejected with TS2322).",
            "أظهر حالة عادية (مضاعفة قيمة Ok وتحويلها إلى نص منسق) وحالات فشل (map على Err تتركه دون تغيير وunwrapOr تعيد البديل ورفض قيمة Ok غير متطابقة بـ TS2322).",
          ),
        ],
        hints: [
          bi(
            "Use the ok boolean as the discriminant so if (result.ok) narrows result.value and the else branch exposes result.error.",
            "استخدم القيمة المنطقية ok كمميّز ليجعل if (result.ok) يضيّق result.value ويظهر الفرع الآخر result.error.",
          ),
          bi(
            "map must not call fn when result.ok is false: return the original failure branch unchanged.",
            "لا يجوز أن تستدعي map الدالة fn عندما تكون result.ok مساوية لـ false: أعد فرع الفشل الأصلي دون تغيير.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function ok<T, E = never>(value: T): Result<T, E> {
  return { ok: true, value };
}

function err<T = never, E = string>(error: E): Result<T, E> {
  return { ok: false, error };
}

function map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok<U, E>(fn(result.value)) : result;
}

function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {
  return result.ok ? result.value : fallback;
}

function formatResult<T, E>(result: Result<T, E>): string {
  return result.ok ? "Ok(" + String(result.value) + ")" : "Err(" + String(result.error) + ")";
}

const okValue: Result<number, string> = ok(25);
const failure: Result<number, string> = err("Network down");

const doubled = map(okValue, (value) => value * 2);
const label = map(doubled, (value) => value + " EGP");
const untouched = map(failure, (value) => value * 2);

console.log(formatResult(okValue)); // Ok(25)
console.log(formatResult(doubled)); // Ok(50)
console.log(formatResult(label)); // Ok(50 EGP)
console.log(formatResult(untouched)); // Err(Network down)
console.log(unwrapOr(doubled, 0), unwrapOr(untouched, 0)); // 50 0

// Failure case to verify with tsc — must be rejected:
// const mismatch: Result<number, string> = ok("25");
// TS2322: Type 'Result<string, never>' is not assignable to type 'Result<number, string>'.`,
        },
        expected: bi(
          "The strict check passes and node prints Ok(25), Ok(50), Ok(50 EGP), Err(Network down) and 50 0. Uncommenting the mismatch line makes tsc report TS2322.",
          "يمر الفحص الصارم ويطبع node القيم Ok(25) وOk(50) وOk(50 EGP) وErr(Network down) و50 0. وإزالة التعليق عن سطر عدم التطابق تجعل tsc يبلّغ عن TS2322.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict result-wrapper.ts and node result-wrapper.ts, then uncomment the mismatch line and confirm the compiler rejects it without any or @ts-ignore.",
          "شغّل npx tsc --noEmit --strict result-wrapper.ts وnode result-wrapper.ts ثم أزل التعليق عن سطر عدم التطابق وتأكد من رفض المترجم له دون any أو @ts-ignore.",
        ),
      },
      {
        id: "constrained-helpers",
        kind: "code",
        title: bi("Constrain generic helpers and test invalid type arguments", "قيّد الدوال العامة واختبر معطيات أنواع غير صالحة"),
        instructions: [
          bi(
            "Create constrained-helpers.ts with getProperty<T, K extends keyof T>, withId<T extends { id: string }> and firstOrThrow<T>(items: T[], message: string): T. Use each helper with valid values.",
            "أنشئ constrained-helpers.ts فيه getProperty<T, K extends keyof T> وwithId<T extends { id: string }> وfirstOrThrow<T>(items: T[], message: string): T. واستخدم كل دالة بقيم صالحة.",
          ),
          bi(
            "Add commented invalid examples for a misspelled key, an object without id and an empty array at runtime. Run tsc to confirm the two type errors are TS2345, then call firstOrThrow on an empty array in a try/catch and print the caught message.",
            "أضف أمثلة غير صالحة معلّقة لمفتاح مخطئ وكائن بلا id ومصفوفة فارغة وقت التشغيل. شغّل tsc لتأكيد أن خطأي النوع هما TS2345 ثم استدعِ firstOrThrow على مصفوفة فارغة داخل try/catch واطبع الرسالة الملتقطة.",
          ),
        ],
        hints: [
          bi(
            "K extends keyof T lets TypeScript infer K as the exact literal key and compute T[K] as its property type.",
            "يتيح K extends keyof T لـ TypeScript استنتاج K كمفتاح حرفي دقيق وحساب T[K] كنوع خاصيته.",
          ),
          bi(
            "A constraint checks compile time only: firstOrThrow on [] still compiles, so handle the empty boundary at runtime with an explicit throw.",
            "يفحص القيد وقت الترجمة فقط: فـ firstOrThrow على [] تُترجم رغم ذلك لذا عالج حد المصفوفة الفارغة وقت التشغيل برمي صريح.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

function withId<T extends { id: string }>(item: T): string {
  return item.id;
}

function firstOrThrow<T>(items: T[], message: string): T {
  const value = items[0];
  if (value === undefined) throw new Error(message);
  return value;
}

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
}

const task: Task = { id: "t-1", title: "Learn generics", done: false, priority: "high" };

const title: string = getProperty(task, "title");
const done: boolean = getProperty(task, "done");
const id: string = withId(task);

console.log(title, done, id); // Learn generics false t-1
console.log(withId({ id: "u-9", role: "admin" })); // u-9
console.log(firstOrThrow([3, 5, 8], "No numbers")); // 3

try {
  firstOrThrow([], "No tasks available");
} catch (error) {
  console.log(error instanceof Error ? error.message : String(error)); // No tasks available
}

// Invalid type arguments — must fail with TS2345:
// getProperty(task, "titel");
// withId({ title: "No id" });`,
        },
        expected: bi(
          "The strict check passes and node prints Learn generics false t-1, u-9, 3 and No tasks available. Uncommenting either invalid call produces TS2345; the empty-array case compiles and is handled at runtime.",
          "يمر الفحص الصارم ويطبع node القيم Learn generics false t-1 وu-9 و3 وNo tasks available. وإزالة التعليق عن أي استدعاء غير صالح تنتج TS2345 أما حالة المصفوفة الفارغة فتُترجم وتُعالج وقت التشغيل.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict constrained-helpers.ts and node constrained-helpers.ts. Then uncomment each invalid call separately and record the TS2345 message.",
          "شغّل npx tsc --noEmit --strict constrained-helpers.ts وnode constrained-helpers.ts ثم أزل التعليق عن كل استدعاء غير صالح على حدة وسجّل رسالة TS2345.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after the Result wrapper and constrained helpers pass strict checking, the failure cases are demonstrated and you can name each compiler error.",
      "حدّد معايير بعد نجاح غلاف Result والدوال المقيّدة في الفحص الصارم وإظهار حالات الفشل وقدرتك على تسمية كل خطأ من المترجم.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-inference",
        kind: "mcq",
        prompt: bi(
          "What type does wrap(7) return when wrap is declared as function wrap<T>(value: T): T[]?",
          "ما النوع الذي تعيده wrap(7) عندما تُعلن wrap كـ function wrap<T>(value: T): T[]؟",
        ),
        options: [
          {
            text: bi("number[]", "number[]"),
            correct: true,
            feedback: bi(
              "Correct. T is inferred as number from the argument 7, so T[] is number[].",
              "صحيح. يُستنتج T كنوع number من المعطى 7 لذا يكون T[] هو number[].",
            ),
          },
          {
            text: bi("T[]", "T[]"),
            feedback: bi(
              "Incorrect. T is a type parameter that is replaced by a concrete type at the call site.",
              "غير صحيح. T معطى نوع يُستبدل بنوع ملموس في موقع الاستدعاء.",
            ),
          },
          {
            text: bi("any[]", "any[]"),
            feedback: bi(
              "Incorrect. Generic inference preserves the argument type rather than widening to any.",
              "غير صحيح. يحافظ استنتاج الأنواع العامة على نوع المعطى بدلاً من توسيعه إلى any.",
            ),
          },
          {
            text: bi("unknown[]", "unknown[]"),
            feedback: bi(
              "Incorrect. unknown[] would require narrowing; the real inferred type is number[].",
              "غير صحيح. كان unknown[] سيتطلب تضييقاً أما النوع المستنتج الحقيقي فهو number[].",
            ),
          },
        ],
      },
      {
        id: "quiz-constraint-error",
        kind: "mcq",
        prompt: bi(
          "For function getProperty<T, K extends keyof T>(obj: T, key: K): T[K], what happens with getProperty(task, \"titel\") when task is a Task?",
          "بالنسبة للدالة function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] ماذا يحدث مع getProperty(task, \"titel\") عندما تكون task من نوع Task؟",
        ),
        options: [
          {
            text: bi(
              "The compiler rejects the call with TS2345 because titel is not in keyof Task.",
              "يرفض المترجم الاستدعاء بـ TS2345 لأن titel ليس ضمن keyof Task.",
            ),
            correct: true,
            feedback: bi(
              "Correct. K is constrained to the keys of T, so an unknown literal key fails at compile time.",
              "صحيح. K مقيّد بمفاتيح T لذا يفشل المفتاح الحرفي غير المعروف وقت الترجمة.",
            ),
          },
          {
            text: bi(
              "It compiles and returns undefined at runtime.",
              "يُترجم ويعيد undefined وقت التشغيل.",
            ),
            feedback: bi(
              "Incorrect. K extends keyof T blocks misspelled keys before the code ever runs.",
              "غير صحيح. يمنع K extends keyof T المفاتيح المخطئة قبل تشغيل الكود إطلاقاً.",
            ),
          },
          {
            text: bi(
              "It compiles and returns string because all keys return strings.",
              "يُترجم ويعيد string لأن كل المفاتيح تعيد نصوصاً.",
            ),
            feedback: bi(
              "Incorrect. T[K] depends on the key, and the key itself is rejected by the constraint.",
              "غير صحيح. يعتمد T[K] على المفتاح والمفتاح نفسه مرفوض بالقيد.",
            ),
          },
          {
            text: bi(
              "It compiles only if task is declared with let instead of const.",
              "يُترجم فقط إذا أُعلنت task بـ let بدلاً من const.",
            ),
            feedback: bi(
              "Incorrect. The declaration keyword does not change whether a property key belongs to keyof Task.",
              "غير صحيح. لا تغيّر كلمة الإعلان انتماء مفتاح الخاصية إلى keyof Task.",
            ),
          },
        ],
      },
      {
        id: "quiz-result-narrowing",
        kind: "mcq",
        prompt: bi(
          "Given Result<T, E> = { ok: true; value: T } | { ok: false; error: E }, which statement compiles in strict mode?",
          "بمعطى Result<T, E> = { ok: true; value: T } | { ok: false; error: E } أي عبارة تُترجم تحت الوضع الصارم؟",
        ),
        options: [
          {
            text: bi(
              "if (result.ok) console.log(result.value); else console.log(result.error);",
              "if (result.ok) console.log(result.value); else console.log(result.error);",
            ),
            correct: true,
            feedback: bi(
              "Correct. Checking the ok discriminant narrows result to the matching union member in each branch.",
              "صحيح. يفحص ok المميّز فيضيّق result إلى عضو الاتحاد المطابق في كل فرع.",
            ),
          },
          {
            text: bi(
              "console.log(result.value, result.error);",
              "console.log(result.value, result.error);",
            ),
            feedback: bi(
              "Incorrect. Neither value nor error exists on both union members, so strict mode rejects the access.",
              "غير صحيح. لا توجد value ولا error في كلا عضوي الاتحاد لذا يرفض الوضع الصارم الوصول.",
            ),
          },
          {
            text: bi(
              "const value: T = result.ok ? result.error : result.value;",
              "const value: T = result.ok ? result.error : result.value;",
            ),
            feedback: bi(
              "Incorrect. The branches are swapped, so the error branch type is assigned to T.",
              "غير صحيح. الفرعان معكوسان لذا يُسند نوع فرع الخطأ إلى T.",
            ),
          },
          {
            text: bi(
              "if (result.ok === false) console.log(result.value);",
              "if (result.ok === false) console.log(result.value);",
            ),
            feedback: bi(
              "Incorrect. In the false branch result has error, not value.",
              "غير صحيح. في الفرع الخاطئ تملك result الخاصية error لا value.",
            ),
          },
        ],
      },
      {
        id: "quiz-runtime-erasure",
        kind: "mcq",
        prompt: bi(
          "Why is parseJson<User>(raw) unsafe when it is implemented as JSON.parse(raw) as T?",
          "لماذا يكون parseJson<User>(raw) غير آمن عند تنفيذه كـ JSON.parse(raw) as T؟",
        ),
        options: [
          {
            text: bi(
              "Type arguments are erased, so nothing checks that the parsed JSON actually has the fields of User.",
              "تُمحى معطيات النوع لذا لا يتحقق شيء من أن JSON المحلل يملك حقول User فعلاً.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The assertion only tells the compiler to trust the caller; runtime validation needs a guard.",
              "صحيح. التأكيد يخبر المترجم فقط أن يثق بالمستدعي أما التحقق وقت التشغيل فيحتاج حارساً.",
            ),
          },
          {
            text: bi(
              "JSON.parse cannot return objects, so the cast always produces a string.",
              "لا تستطيع JSON.parse إعادة كائنات لذا ينتج التحويل نصاً دائماً.",
            ),
            feedback: bi(
              "Incorrect. JSON.parse can return objects, arrays, strings, numbers, booleans and null.",
              "غير صحيح. تستطيع JSON.parse إعادة كائنات ومصفوفات ونصوص وأعداد وقيم منطقية وnull.",
            ),
          },
          {
            text: bi(
              "Type parameters only work with classes, not with interfaces such as User.",
              "تعمل معطيات الأنواع مع الأصناف فقط لا مع الواجهات مثل User.",
            ),
            feedback: bi(
              "Incorrect. Type parameters work with any type, but they are still erased at runtime.",
              "غير صحيح. تعمل معطيات الأنواع مع أي نوع لكنها تظل ممحاة وقت التشغيل.",
            ),
          },
          {
            text: bi(
              "Strict mode automatically validates JSON.parse results at runtime.",
              "يتحقق الوضع الصارم تلقائياً من نتائج JSON.parse وقت التشغيل.",
            ),
            feedback: bi(
              "Incorrect. Strict mode only adds compile-time checks; it emits no runtime validators.",
              "غير صحيح. يضيف الوضع الصارم فحوص وقت الترجمة فقط ولا يُخرج مدققات وقت تشغيل.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What problem do generics solve, and how do they differ from using any or unknown?",
          "ما المشكلة التي تحلها الأنواع العامة وكيف تختلف عن استخدام any أو unknown؟",
        ),
        answer: bi(
          "Generics let code work across many types while preserving the relationship between inputs and outputs. A function first<T>(items: T[]): T | undefined returns the exact element type, so TypeScript keeps autocomplete and rejects invalid method calls at each call site. any disables checking entirely and lets errors spread, while unknown accepts any value but forces the caller to narrow before use. Generics are erased at runtime, so they do not validate external data; they describe and enforce type relationships at compile time. Use constraints such as T extends { id: string } or K extends keyof T to make a generic body legal, and avoid over-generalizing when a concrete type is simpler.",
          "تتيح الأنواع العامة للكود العمل مع أنواع كثيرة مع الحفاظ على العلاقة بين المعطيات والمخرجات. فالدالة first<T>(items: T[]): T | undefined تعيد نوع العنصر الدقيق فيحتفظ TypeScript بالإكمال التلقائي ويرفض استدعاءات الدوال غير الصالحة في كل موقع استدعاء. أما any فيعطّل الفحص كلياً ويسمح بانتشار الأخطاء بينما يقبل unknown أي قيمة لكنه يجبر المستدعي على التضييق قبل الاستخدام. وتُمحى الأنواع العامة وقت التشغيل لذا لا تتحقق من البيانات الخارجية؛ بل تصف العلاقات بين الأنواع وتفرضها وقت الترجمة. استخدم قيوداً مثل T extends { id: string } أو K extends keyof T لجعل الجسم العام قانونياً وتجنّب المبالغة في التعميم عندما يكون النوع الملموس أبسط.",
        ),
      },
      {
        question: bi(
          "How would you design and use a typed Result<T, E> wrapper in a real feature?",
          "كيف تصمم وتستخدم غلاف Result<T, E> مهيكلاً في ميزة حقيقية؟",
        ),
        answer: bi(
          "Define Result<T, E> as a discriminated union with an ok branch holding value: T and an error branch holding error: E. Provide small generic helpers: ok and err to construct values, map to transform only the success value while preserving E, and unwrapOr to supply a fallback when the result is a failure. In a feature, a parse or repository function returns Result<Order, string> instead of throwing, so callers must check result.ok before reading value or error. Because ok is a literal boolean discriminant, strict mode narrows each branch and flags unsafe access. At external boundaries the Result error should come from real runtime validation; the wrapper itself is only a typed value container and adds no runtime checks.",
          "عرّف Result<T, E> كاتحاد مميّز بفرع ok يحمل value: T وفرع خطأ يحمل error: E. ووفّر دوال عامة مساعدة صغيرة: ok وerr لإنشاء القيم وmap لتحويل قيمة النجاح فقط مع الحفاظ على E وunwrapOr لتوفير بديل عند الفشل. وفي الميزة تعيد دالة تحليل أو مستودع Result<Order, string> بدلاً من رمي استثناء ليجبر المستدعين على فحص result.ok قبل قراءة value أو error. ولأن ok مميّز منطقي حرفي يضيّق الوضع الصارم كل فرع ويكشف الوصول غير الآمن. وعند الحدود الخارجية يجب أن يأتي خطأ Result من تحقق حقيقي وقت التشغيل أما الغلاف نفسه فمجرد حاوية قيم مهيكلة لا تضيف فحوص وقت تشغيل.",
        ),
      },
    ],
    summary: [
      bi(
        "Generic functions, interfaces and aliases use type parameters such as T to preserve exact types across calls.",
        "تستخدم الدوال والواجهات والأسماء المستعارة العامة معطيات أنواع مثل T للحفاظ على الأنواع الدقيقة عبر الاستدعاءات.",
      ),
      bi(
        "Constraints (T extends Shape) and keyof T make operations inside generic bodies legal and reject invalid keys or type arguments with TS2345.",
        "تجعل القيود (T extends Shape) وkeyof T العمليات داخل الأجسام العامة قانونية وترفض المفاتيح أو معطيات الأنواع غير الصالحة بـ TS2345.",
      ),
      bi(
        "Result<T, E> is a reusable discriminated union with ok, err, map and unwrapOr helpers that keep success and error types separate.",
        "Result<T, E> اتحاد مميّز قابل لإعادة الاستخدام مع دوال ok وerr وmap وunwrapOr تحافظ على فصل نوعي النجاح والخطأ.",
      ),
      bi(
        "Generics are erased at runtime; they never validate JSON, storage or network data, so use unknown and runtime guards at boundaries.",
        "تُمحى الأنواع العامة وقت التشغيل ولا تتحقق أبداً من JSON أو التخزين أو بيانات الشبكة لذا استخدم unknown وحرّاس وقت التشغيل عند الحدود.",
      ),
    ],
    mastery: [
      bi(
        "I can write a generic function and explain what type inference produces at each call.",
        "أستطيع كتابة دالة عامة وشرح النوع الذي ينتجه الاستنتاج في كل استدعاء.",
      ),
      bi(
        "I can constrain a type parameter with extends and keyof and fix TS2345 or TS2339 without any or casts.",
        "أستطيع تقييد معطى نوع بـ extends وkeyof وإصلاح TS2345 أو TS2339 دون any أو تحويلات.",
      ),
      bi(
        "I can implement ok, err, map and unwrapOr around a Result<T, E> discriminated union.",
        "أستطيع تنفيذ ok وerr وmap وunwrapOr حول اتحاد مميّز Result<T, E>.",
      ),
      bi(
        "I can explain why generics do not validate runtime data and validate external input with guards.",
        "أستطيع شرح سبب عدم تحقق الأنواع العامة من بيانات وقت التشغيل والتحقق من المدخلات الخارجية بحرّاس.",
      ),
    ],
  },
};
