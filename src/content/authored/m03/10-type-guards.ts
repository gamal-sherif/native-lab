import { bi, type AuthoredLesson } from "../types";

export const typeGuardsLesson: AuthoredLesson = {
  id: "m03-v3-03",
  moduleId: "m03",
  demo: "tsGuards",
  cover: "tsGuards",
  qualityVerified: true,
  overview: {
    hook: bi(
      `TypeScript types disappear before your app runs, so every payload from JSON, storage or the network starts as unknown. Type predicates and assertion functions are the runtime code that proves a value has a shape, and schema parsers turn that proof into structured data or exact error paths.`,
      `تختفي أنواع TypeScript قبل تشغيل تطبيقك لذا تبدأ كل حمولة من JSON أو التخزين أو الشبكة كـ unknown. ومحمولات الأنواع ودوال التأكيد هي الكود الذي يعمل وقت التشغيل ليثبت أن قيمة ما تملك شكلاً معيناً بينما تحوّل مدققات المخطط ذلك الإثبات إلى بيانات مهيكلة أو مسارات أخطاء دقيقة.`,
    ),
    why: bi(
      `Casting unknown with as Task only silences the compiler; the first property access on missing data still crashes. A type predicate such as isTask(value): value is Task lets callers branch safely, an assertion function assertTask(value): asserts value is Task throws at the boundary and narrows the rest of the function, and a schema parser collects every invalid field path such as customer.name or items[1].quantity across nested objects and arrays. Choosing the right form per boundary keeps failures readable and prevents invalid data from leaking into UI state.`,
      `تحويل unknown بـ as Task يُسكت المترجم فقط أما أول وصول لخاصية على بيانات ناقصة فينهار رغم ذلك. ومحمول النوع مثل isTask(value): value is Task يتيح للمستدعين التفرع بأمان ودالة التأكيد assertTask(value): asserts value is Task ترمي عند الحد وتضيّق بقية الدالة ومدقق المخطط يجمع كل مسار حقل غير صالح مثل customer.name أو items[1].quantity عبر الكائنات والمصفوفات المتداخلة. واختيار الشكل الصحيح لكل حد يُبقي حالات الفشل مقروءة ويمنع تسرب البيانات غير الصالحة إلى حالة الواجهة.`,
    ),
    useCases: [
      {
        title: bi("API and storage boundaries", "حدود API والتخزين"),
        detail: bi(
          "Validate JSON.parse results, cached payloads and route parameters before letting them become typed domain objects.",
          "تحقق من نتائج JSON.parse والحمولات المخزنة ومعاملات المسارات قبل أن تصبح كائنات مجال مهيكلة.",
        ),
      },
      {
        title: bi("Readable validation errors", "أخطاء تحقق مقروءة"),
        detail: bi(
          "Return paths such as customer.name or items[1].quantity from a parser so forms and logs can point at the exact invalid field.",
          "أعد مسارات مثل customer.name أو items[1].quantity من المدقق لتشير النماذج والسجلات إلى الحقل غير الصالح بدقة.",
        ),
      },
      {
        title: bi("Fail-fast invariants and branch guards", "ثوابت الفشل السريع وحرّاس التفرع"),
        detail: bi(
          "Use predicates for if branches and assertion functions inside trusted handlers where invalid input should stop execution immediately.",
          "استخدم المحمولات لفروع if ودوال التأكيد داخل المعالجات الموثوقة حيث يجب أن يوقف المدخل غير الصالح التنفيذ فوراً.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can narrow unknown values with typeof, null checks, Array.isArray and the in operator.",
        "تستطيع تضييق قيم unknown بـ typeof وفحوص null وArray.isArray والمعامل in.",
      ),
      bi(
        "You can declare discriminated unions and generic Result types for returning success or failure values.",
        "تستطيع إعلان الاتحادات المميزة وأنواع النتائج العامة لإعادة قيم النجاح أو الفشل.",
      ),
    ],
    objectives: [
      bi(
        "Write user-defined type predicates such as isTask(value: unknown): value is Task and use them to narrow branches.",
        "اكتب محمولات أنواع معرّفة من المستخدم مثل isTask(value: unknown): value is Task واستخدمها لتضييق الفروع.",
      ),
      bi(
        "Write assertion functions with asserts value is T and explicit annotations that throw readable errors on invalid input.",
        "اكتب دوال تأكيد بـ asserts value is T وتعليقات صريحة ترمي أخطاءً مقروءة عند المدخلات غير الصالحة.",
      ),
      bi(
        "Compose runtime guards into schema parsers that validate nested objects and arrays and report exact error paths.",
        "ركّب حرّاس وقت التشغيل في مدققات مخطط تتحقق من الكائنات والمصفوفات المتداخلة وتبلغ عن مسارات أخطاء دقيقة.",
      ),
    ],
    outcomes: [
      bi(
        "You can write honest predicates and assertions for a Task payload and explain how each narrows the caller.",
        "تستطيع كتابة محمولات وتأكيدات صادقة لحمولة Task وشرح كيف يضيّق كل منهما المستدعي.",
      ),
      bi(
        "You can parse an unknown Order payload with nested customer and items and report paths like items[1].quantity.",
        "تستطيع تحليل حمولة Order غير معروفة فيها customer وitems متداخلة والإبلاغ عن مسارات مثل items[1].quantity.",
      ),
      bi(
        "You can decide between a predicate, an assertion function and a parser for a given boundary and state their limits.",
        "تستطيع الاختيار بين المحمول ودالة التأكيد والمدقق لحد معين وذكر حدود كل منها.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Runtime validation is ordinary JavaScript that inspects values after TypeScript has been erased. Three patterns work together: type predicates return a boolean and narrow inside an if, assertion functions narrow the code after the call or throw, and schema parsers validate whole nested payloads and return structured errors. All three depend on honest checks for every field you later read.`,
      `التحقق وقت التشغيل جافاسكربت عادية تفحص القيم بعد محو TypeScript. وتعمل ثلاث أنماط معاً: محمولات الأنواع تعيد قيمة منطقية وتضيّق داخل if ودوال التأكيد تضيّق الكود بعد الاستدعاء أو ترمي ومدققات المخطط تتحقق من الحمولات المتداخلة كاملة وتعيد أخطاءً مهيكلة. وتعتمد الثلاثة على فحوص صادقة لكل حقل تقرأه لاحقاً.`,
    ),
    sections: [
      {
        id: "predicates",
        heading: bi("Type predicates return booleans that narrow the caller", "محمولات الأنواع تعيد قيماً منطقية تضيّق المستدعي"),
        body: [
          bi(
            `A user-defined type guard is a function whose return type is a type predicate in the form value is Task. When it returns true, TypeScript narrows the argument to Task inside the guarded branch; when it returns false, the argument stays unknown. The predicate should check the real runtime shape: a plain object (not null and not an array), a string id, a string title, a boolean done and a priority in the allowed union. Optional fields such as dueDate are checked only when present.`,
            `حارس النوع المعرّف من المستخدم دالة نوع إعادتها محمول نوع بالصيغة value is Task. وعندما تعيد true يضيّق TypeScript المعطى إلى Task داخل الفرع المحمي وعندما تعيد false يبقى المعطى unknown. وينبغي أن يفحص المحمول الشكل الحقيقي وقت التشغيل: كائناً عادياً لا null ولا مصفوفة ومعرّفاً نصياً وعنواناً نصياً وقيمة منطقية done وأولوية ضمن الاتحاد المسموح. وتُفحص الحقول الاختيارية مثل dueDate فقط عند وجودها.`,
          ),
          bi(
            `Predicates compose well because they return booleans. An inspectTask helper can return either the Task or a reason string, and isTask simply checks result.ok; callers that only need a branch use the predicate, while callers that show an error use the inspection result. Keep the predicate honest: if it returns true for an object without title, TypeScript still trusts it and the crash moves to a property access. Predicates are also safe to pass to array methods such as rows.filter(isTask).`,
            `تتركب المحمولات جيداً لأنها تعيد قيماً منطقية. فيمكن لمساعد inspectTask أن يعيد إما Task أو نص سبب وتفحص isTask ببساطة result.ok ويستخدم المستدعون الذين يحتاجون فرعاً فقط المحمول بينما يستخدم من يعرض خطأً نتيجة الفحص. وأبقِ المحمول صادقاً: فإذا أعاد true لكائن بلا title ظل TypeScript يثق به وينتقل الانهيار إلى الوصول للخاصية. كما يمكن تمرير المحمولات بأمان إلى دوال المصفوفات مثل rows.filter(isTask).`,
          ),
        ],
        code: [
          {
            label: "A type predicate for an unknown Task payload",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTask(value: unknown): value is Task {
  if (!isRecord(value)) return false;
  if (typeof value.id !== "string" || typeof value.title !== "string") return false;
  if (typeof value.done !== "boolean") return false;
  if (value.priority !== "low" && value.priority !== "normal" && value.priority !== "high") {
    return false;
  }
  if (value.dueDate !== undefined && typeof value.dueDate !== "string") return false;
  return true;
}

const valid: unknown = JSON.parse('{"id":"t-1","title":"Learn guards","done":false,"priority":"high"}');
const invalid: unknown = JSON.parse('{"id":"t-2","title":"Missing priority","done":false}');
const rows: unknown[] = [valid, invalid, null, []];

if (isTask(valid)) {
  console.log(valid.title.toUpperCase()); // LEARN GUARDS
}
console.log(rows.filter(isTask).length); // 1
console.log(isTask(invalid), isTask(null), isTask([])); // false false false`,
          },
        ],
        terms: [
          {
            term: "Type predicate",
            definition: bi(
              "A return type of the form value is T that tells TypeScript a boolean function narrows its argument when true.",
              "نوع إعادة بالصيغة value is T يخبر TypeScript أن دالة منطقية تضيّق معطاها عند إعادتها true.",
            ),
          },
          {
            term: "User-defined type guard",
            definition: bi(
              "A function written by the developer that performs runtime checks and declares a type predicate return type.",
              "دالة يكتبها المطور تجري فحوص وقت تشغيل وتعلن نوع إعادة محمول نوع.",
            ),
          },
          {
            term: "Guard honesty",
            definition: bi(
              "The requirement that a guard checks every field its type promises, because TypeScript trusts the predicate.",
              "شرط أن يفحص الحارس كل حقل يوعده به النوع لأن TypeScript يثق بالمحمول.",
            ),
          },
        ],
      },
      {
        id: "assertion-functions",
        heading: bi("Assertion functions throw and narrow everything after them", "دوال التأكيد ترمي وتضيّق كل ما بعدها"),
        body: [
          bi(
            `An assertion function has a return type written as asserts value is Task and returns nothing. It must throw when the value fails validation. If the call returns normally, TypeScript narrows the argument for the rest of the current scope, so later code can read task.title without another check. This is ideal at the start of a handler where invalid input should abort immediately. Unlike a predicate, it does not return a boolean you can branch on.`,
            `دالة التأكيد نوع إعادتها مكتوب asserts value is Task ولا تعيد قيمة. ويجب أن ترمي عندما يفشل المعطى التحقق. وإذا عاد الاستدعاء بشكل طبيعي يضيّق TypeScript المعطى لبقية النطاق الحالي فيستطيع الكود اللاحق قراءة task.title دون فحص آخر. وهذا مثالي في بداية معالج حيث يجب أن يوقف المدخل غير الصالح التنفيذ فوراً. وبخلاف المحمول لا تعيد قيمة منطقية يمكن التفرع عليها.`,
          ),
          bi(
            `TypeScript requires assertion signatures to be explicit and call targets to be clearly typed; write an explicit return annotation and call a declared function rather than an untyped alias. Inside the function, reuse the same validation predicate or throw a descriptive Error with the failing field. Callers that cannot guarantee valid input should wrap the call in try/catch or use a parser that returns errors instead. Assertion functions are for flow narrowing, not for replacing user-facing validation.`,
            `يشترط TypeScript أن تكون تواقيع التأكيد صريحة وأن تكون أهداف الاستدعاء مهيكلة بوضوح لذا اكتب تعليق إعادة صريحاً واستدعِ دالة معلنة لا اسماً مستعاراً غير مهيكل. وداخل الدالة أعد استخدام محمول التحقق نفسه أو ارمِ Error وصفياً بالحقل الفاشل. وعلى المستدعين الذين لا يضمنون مدخلات صالحة لفّ الاستدعاء في try/catch أو استخدام مدقق يعيد أخطاءً بدلاً من ذلك. ودوال التأكيد لتضييق التدفق لا لاستبدال التحقق الظاهر للمستخدم.`,
          ),
        ],
        code: [
          {
            label: "Assertion function with explicit asserts signature",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTask(value: unknown): value is Task {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.done === "boolean"
  );
}

function assertTask(value: unknown): asserts value is Task {
  if (!isTask(value)) throw new Error("Invalid task payload");
}

function readTitle(value: unknown): string {
  assertTask(value);
  // value is Task from this point on
  return value.title.toUpperCase();
}

console.log(readTitle(JSON.parse('{"id":"t-1","title":"Learn guards","done":false}'))); // LEARN GUARDS

for (const raw of ['{"id":"t-2"}', "null", "[]"]) {
  try {
    readTitle(JSON.parse(raw));
  } catch (error) {
    console.log(error instanceof Error ? error.message : String(error)); // Invalid task payload
  }
}`,
          },
        ],
        terms: [
          {
            term: "Assertion function",
            definition: bi(
              "A function returning asserts value is T that throws on failure and narrows the argument after a normal return.",
              "دالة نوع إعادتها asserts value is T ترمي عند الفشل وتضيّق المعطى بعد إعادة طبيعية.",
            ),
          },
          {
            term: "Assertion signature",
            definition: bi(
              "The explicit return annotation asserts value is T that distinguishes an assertion function from a boolean predicate.",
              "تعليق الإعادة الصريح asserts value is T الذي يميّز دالة التأكيد عن المحمول المنطقي.",
            ),
          },
          {
            term: "Fail fast",
            definition: bi(
              "Stopping execution immediately with an error when a required invariant is broken rather than continuing with invalid data.",
              "إيقاف التنفيذ فوراً بخطأ عند انكسار ثابت مطلوب بدلاً من المتابعة ببيانات غير صالحة.",
            ),
          },
        ],
      },
      {
        id: "schema-parsing",
        heading: bi("Schema parsing validates nested objects and arrays with exact paths", "تحليل المخطط يتحقق من الكائنات والمصفوفات المتداخلة بمسارات دقيقة"),
        body: [
          bi(
            `A schema parser walks an unknown value recursively and builds a typed result only when everything is valid. Instead of returning on the first error, a good parser collects all errors and prefixes each one with its path: customer.name must be a non-empty string, items[1].quantity must be an integer >= 1, status must be one of pending, paid, shipped. The result is a discriminated union such as { ok: true; value: T } | { ok: false; errors: string[] } so callers narrow it before using value.`,
            `يمشي مدقق المخطط على قيمة unknown بشكل متداخل ويبني نتيجة مهيكلة فقط عندما يكون كل شيء صالحاً. وبدلاً من العودة عند أول خطأ يجمع المدقق الجيد كل الأخطاء ويسبق كل واحد بمساره: customer.name يجب أن يكون نصاً غير فارغ وitems[1].quantity يجب أن يكون عدداً صحيحاً أكبر من أو يساوي 1 وstatus يجب أن يكون واحداً من pending أو paid أو shipped. والنتيجة اتحاد مميّز مثل { ok: true; value: T } | { ok: false; errors: string[] } فيضيّقه المستدعون قبل استخدام value.`,
          ),
          bi(
            `Validation must match the declared type field by field. For optional nested objects, reject absent or non-object customer, then validate customer.name and validate email only when present. For arrays, require an array and loop with an index so failures carry items[i]. Prefix paths when composing parsers so a child parser's error page must be a positive integer becomes pages[1].page in the parent. Collecting all errors helps forms and debugging, but keep messages stable and free of sensitive values.`,
            `يجب أن يطابق التحقق النوع المعلن حقلاً بحقل. فللكائنات المتداخلة الاختيارية ارفض customer الغائب أو غير الكائن ثم تحقق من customer.name وتحقق من email فقط عند وجوده. وللمصفوفات اشترط مصفوفة وطوف بفهرس لتصل الفشل إلى items[i]. وسبق المسارات عند تركيب المدققات فيصبح خطأ المدقق الفرعي page must be a positive integer هو pages[1].page في المدقق الأب. ويساعد جمع كل الأخطاء النماذج وتصحيح الأخطاء لكن أبقِ الرسائل مستقرة وخالية من القيم الحساسة.`,
          ),
        ],
        code: [
          {
            label: "parseOrder with nested paths and collected errors",
            language: "ts",
            code: `interface OrderItem {
  sku: string;
  quantity: number;
  priceCents: number;
}

interface Order {
  id: string;
  status: "pending" | "paid" | "shipped";
  customer: { name: string; email?: string };
  items: OrderItem[];
}

type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseOrder(value: unknown): ParseResult<Order> {
  if (!isRecord(value)) return { ok: false, errors: ["order must be an object"] };
  const errors: string[] = [];

  if (typeof value.id !== "string" || value.id.length === 0) {
    errors.push("id must be a non-empty string");
  }

  const rawStatus = value.status;
  const statusOk =
    rawStatus === "pending" || rawStatus === "paid" || rawStatus === "shipped";
  if (!statusOk) errors.push("status must be one of pending, paid, shipped");

  let customer: Order["customer"] | null = null;
  if (!isRecord(value.customer)) {
    errors.push("customer must be an object");
  } else {
    const rawName = value.customer.name;
    const rawEmail = value.customer.email;
    if (typeof rawName !== "string" || rawName.trim().length === 0) {
      errors.push("customer.name must be a non-empty string");
    }
    if (rawEmail !== undefined && typeof rawEmail !== "string") {
      errors.push("customer.email must be a string when present");
    }
    if (typeof rawName === "string" && rawName.trim().length > 0 && (rawEmail === undefined || typeof rawEmail === "string")) {
      customer = rawEmail === undefined ? { name: rawName } : { name: rawName, email: rawEmail };
    }
  }

  let items: OrderItem[] | null = null;
  if (!Array.isArray(value.items) || value.items.length === 0) {
    errors.push("items must be a non-empty array");
  } else {
    const parsedItems: OrderItem[] = [];
    value.items.forEach((rawItem, index) => {
      if (!isRecord(rawItem)) {
        errors.push("items[" + index + "] must be an object");
        return;
      }
      const before = errors.length;
      if (typeof rawItem.sku !== "string" || rawItem.sku.length === 0) {
        errors.push("items[" + index + "].sku must be a non-empty string");
      }
      if (typeof rawItem.quantity !== "number" || !Number.isInteger(rawItem.quantity) || rawItem.quantity < 1) {
        errors.push("items[" + index + "].quantity must be an integer >= 1");
      }
      if (typeof rawItem.priceCents !== "number" || !Number.isInteger(rawItem.priceCents) || rawItem.priceCents < 0) {
        errors.push("items[" + index + "].priceCents must be a non-negative integer");
      }
      if (errors.length === before && typeof rawItem.sku === "string" && typeof rawItem.quantity === "number" && typeof rawItem.priceCents === "number") {
        parsedItems.push({ sku: rawItem.sku, quantity: rawItem.quantity, priceCents: rawItem.priceCents });
      }
    });
    if (parsedItems.length === value.items.length) items = parsedItems;
  }

  if (errors.length > 0) return { ok: false, errors };
  if (
    typeof value.id !== "string" ||
    (rawStatus !== "pending" && rawStatus !== "paid" && rawStatus !== "shipped") ||
    customer === null ||
    items === null
  ) {
    return { ok: false, errors: ["invalid order payload"] };
  }
  return { ok: true, value: { id: value.id, status: rawStatus, customer, items } };
}

const valid = parseOrder(JSON.parse('{"id":"o-1","status":"paid","customer":{"name":"Alex"},"items":[{"sku":"tea","quantity":2,"priceCents":1500}]}'));
console.log(valid.ok ? valid.value.id + " " + valid.value.items.length : valid.errors.join("; ")); // o-1 1

const invalid = parseOrder(JSON.parse('{"id":"o-2","status":"draft","customer":{},"items":[{"sku":"tea","quantity":0,"priceCents":1500}]}'));
console.log(invalid.ok ? "valid" : invalid.errors.join("; ")); // status must be one of pending, paid, shipped; ...`,
          },
        ],
        table: {
          caption: bi(
            "Common payload failures and paths",
            "أخطاء الحمولات الشائعة ومساراتها",
          ),
          headers: [
            bi("Invalid value", "القيمة غير الصالحة"),
            bi("Path and message", "المسار والرسالة"),
          ],
          rows: [
            [bi("payload null or array", "الحمولة null أو مصفوفة"), bi("order must be an object", "order must be an object")],
            [bi("status \"draft\"", "status بالقيمة \"draft\""), bi("status must be one of pending, paid, shipped", "status must be one of pending, paid, shipped")],
            [bi("customer without name", "customer بلا name"), bi("customer.name must be a non-empty string", "customer.name must be a non-empty string")],
            [bi("second item quantity 0", "كمية العنصر الثاني 0"), bi("items[1].quantity must be an integer >= 1", "items[1].quantity must be an integer >= 1")],
            [bi("empty items array", "مصفوفة items فارغة"), bi("items must be a non-empty array", "items must be a non-empty array")],
          ],
        },
        terms: [
          {
            term: "Schema parsing",
            definition: bi(
              "Validating an unknown value against a schema and returning either typed data or structured errors.",
              "التحقق من قيمة غير معروفة مقابل مخطط وإعادة بيانات مهيكلة أو أخطاء منظمة.",
            ),
          },
          {
            term: "Validation path",
            definition: bi(
              "A dotted and indexed location such as customer.name or items[1].quantity identifying where validation failed.",
              "موقع منقّط ومفهرس مثل customer.name أو items[1].quantity يحدد مكان فشل التحقق.",
            ),
          },
          {
            term: "Parser composition",
            definition: bi(
              "Calling smaller field or item parsers inside a parent parser and prefixing their error paths.",
              "استدعاء مدققات حقول أو عناصر أصغر داخل مدقق أب وسبق مسارات أخطائها.",
            ),
          },
        ],
      },
      {
        id: "choosing-and-limits",
        heading: bi("Choosing predicates, assertions or parsers and their limits", "اختيار المحمولات أو التأكيدات أو المدققات وحدودها"),
        body: [
          bi(
            `Use a type predicate when the caller needs to branch on a boolean, for example filtering a list with rows.filter(isTask) or choosing between a task view and an empty view. Use an assertion function inside a trusted flow where invalid input is a bug or should abort immediately, such as a handler that has already parsed the request. Use a schema parser at API, storage and form boundaries where you need all errors and exact paths. All three can share the same primitive checks such as isRecord and typeof, so build small helpers instead of repeating logic.`,
            `استخدم محمول النوع عندما يحتاج المستدعي التفرع على قيمة منطقية مثلاً تصفية قائمة بـ rows.filter(isTask) أو الاختيار بين عرض مهمة وعرض فارغ. واستخدم دالة التأكيد داخل تدفق موثوق يكون فيه المدخل غير الصالح خطأً أو يجب أن يوقف التنفيذ فوراً مثل معالج سبق أن حلل الطلب. واستخدم مدقق المخطط عند حدود API والتخزين والنماذج حيث تحتاج كل الأخطاء والمسارات الدقيقة. ويمكن للثلاثة مشاركة الفحوص الأولية نفسها مثل isRecord وtypeof فابنِ مساعدات صغيرة بدلاً من تكرار المنطق.`,
          ),
          bi(
            `No pattern removes runtime work, because TypeScript types are erased. A parser only knows the rules you code by hand or generate from a schema; if the type says email is required but the parser forgets to check it, invalid data still passes. Guards are only as good as their honesty, so keep TypeScript types and runtime checks next to each other, test valid, missing, wrong-type, null, array and nested cases, and prefer unknown plus narrow functions over any or as. Return structured errors rather than throwing when the UI must display all field problems.`,
            `لا يزيل أي نمط العمل وقت التشغيل لأن أنواع TypeScript تُمحى. فالمدقق لا يعرف إلا القواعد التي تكتبها يدوياً أو تولدها من مخطط وإذا قال النوع إن email مطلوب ونسي المدقق فحصه مرّت البيانات غير الصالحة رغم ذلك. والحرّاس جيدون بقدر صدقهم لذا أبقِ أنواع TypeScript وفحوص وقت التشغيل متجاورة واختبر الحالات الصالحة والمفقودة والأنواع الخاطئة وnull والمصفوفات والمتداخلة وفضّل unknown مع الدوال المضيّقة على any أو as. وأعد أخطاءً منظمة بدلاً من الرمي عندما يجب أن تعرض الواجهة كل مشاكل الحقول.`,
          ),
        ],
        callout: {
          tone: "warning",
          title: bi("Guards are code you must maintain", "الحرّاس كود يجب صيانته"),
          body: bi(
            "A type predicate tells the compiler to trust you. If a field is added to Task and the guard is not updated, TypeScript still narrows to Task while the new field is undefined at runtime. Update guards with the type and test every required field.",
            "يخبر محمول النوع المترجم أن يثق بك. وإذا أُضيف حقل إلى Task ولم يُحدَّث الحارس ظل TypeScript يضيّق إلى Task بينما الحقل الجديد undefined وقت التشغيل. حدّث الحرّاس مع النوع واختبر كل حقل مطلوب.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Security checkpoint: stamp, siren or inspection report", "نقطة تفتيش: ختم أو صفارة أو تقرير تفتيش"),
      body: bi(
        `A type predicate is a guard who looks at a parcel and answers yes or no so you can choose a door. An assertion function is a guard who opens the parcel in front of you and raises a siren if something is wrong; if no siren sounds, you may carry the parcel on. A schema parser is a full inspection report: it opens nested boxes and every item, lists each problem with its address such as customer.name or items[1].quantity, and hands you the contents only when everything passes. TypeScript trusts your guard, so an inspection that skips boxes lets bad goods through.`,
        `محمول النوع حارس ينظر إلى الطرد ويجيب بنعم أو لا لتختار باباً. ودالة التأكيد حارس يفتح الطرد أمامك ويطلق صفارة إن كان فيه خلل فإن لم تصدر صفارة تستطيع حمل الطرد. ومدقق المخطط تقرير تفتيش كامل يفتح الصناديق المتداخلة وكل عنصر ويسرد كل مشكلة بعنوانها مثل customer.name أو items[1].quantity ولا يسلمك المحتويات إلا بعد نجاح كل شيء. ويثق TypeScript بحارسك لذا فتفتيش يتجاهل بعض الصناديق يمرر بضاعة سيئة.`,
      ),
    },
    check: {
      prompt: bi(
        "Which return annotation makes a function an assertion function that narrows a value after it returns?",
        "أي تعليق إعادة يجعل الدالة دالة تأكيد تضيّق القيمة بعد عودتها؟",
      ),
      options: [
        {
          text: bi("asserts value is Task", "asserts value is Task"),
          correct: true,
          feedback: bi(
            "Correct. asserts value is Task marks an assertion function that throws on failure and narrows after a normal return.",
            "صحيح. يشير asserts value is Task إلى دالة تأكيد ترمي عند الفشل وتضيّق بعد العودة الطبيعية.",
          ),
        },
        {
          text: bi("value is Task", "value is Task"),
          feedback: bi(
            "Incorrect. value is Task is a type predicate that returns a boolean; it does not narrow after the call.",
            "غير صحيح. value is Task محمول نوع يعيد قيمة منطقية ولا يضيّق بعد الاستدعاء.",
          ),
        },
        {
          text: bi("Promise<Task>", "Promise<Task>"),
          feedback: bi(
            "Incorrect. A promise return type is asynchronous and does not assert or narrow anything.",
            "غير صحيح. نوع الإعادة Promise غير متزامن ولا يؤكد أو يضيّق شيئاً.",
          ),
        },
        {
          text: bi("never", "never"),
          feedback: bi(
            "Incorrect. never means the function never returns; assertion functions return void or undefined on success.",
            "غير صحيح. never يعني أن الدالة لا تعود أبداً بينما دوال التأكيد تعود void أو undefined عند النجاح.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Type guards & runtime validation lab on the right to compare predicates and assertions on real JSON payloads and to parse nested orders. Then create the four files below in Command Prompt and verify each with npx tsc --noEmit --strict and node.",
      "استخدم مختبر حرّاس الأنواع والتحقق وقت التشغيل على اليمين لمقارنة المحمولات والتأكيدات على حمولات JSON حقيقية وتحليل طلبات متداخلة. ثم أنشئ الملفات الأربعة أدناه في Command Prompt وتحقّق من كلاً منها بـ npx tsc --noEmit --strict وnode.",
    ),
    steps: [
      {
        id: "predicate-step",
        title: bi("Write an honest isTask predicate and inspect failures", "اكتب محمول isTask صادقاً وافحص حالات الفشل"),
        goal: bi(
          "Implement isRecord, inspectTask and isTask, then test valid, missing-title, wrong-priority, null and array payloads.",
          "نفّذ isRecord وinspectTask وisTask ثم اختبر الحمولات الصالحة والناقصة العنوان والأولوية الخاطئة وnull والمصفوفة.",
        ),
        explanation: [
          bi(
            "Create predicate.ts with Task, isRecord, inspectTask(value) returning either { ok: true; task } or { ok: false; reason }, and isTask(value): value is Task built on inspectTask. Parse five JSON strings with JSON.parse into unknown values and print ok or reason for each. Use isTask in an if branch to print the uppercased title for the valid payload only.",
            "أنشئ predicate.ts فيه Task وisRecord وinspectTask(value) التي تعيد إما { ok: true; task } أو { ok: false; reason } وisTask(value): value is Task المبنية على inspectTask. وحلّل خمسة نصوص JSON بـ JSON.parse إلى قيم unknown واطبع ok أو reason لكل منها. واستخدم isTask في فرع if لطباعة العنوان بأحرف كبيرة للحمولة الصالحة فقط.",
          ),
        ],
        code: [
          {
            label: "predicate.ts",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

type TaskCheck = { ok: true; task: Task } | { ok: false; reason: string };

function inspectTask(value: unknown): TaskCheck {
  if (!isRecord(value)) return { ok: false, reason: "value must be a plain object" };
  if (typeof value.id !== "string") return { ok: false, reason: "id must be a string" };
  if (typeof value.title !== "string") {
    return { ok: false, reason: "title must be a string" + (value.title === undefined ? " (missing)" : "") };
  }
  if (typeof value.done !== "boolean") return { ok: false, reason: "done must be a boolean" };
  if (value.priority !== "low" && value.priority !== "normal" && value.priority !== "high") {
    return { ok: false, reason: "priority must be low, normal or high" };
  }
  if (value.dueDate !== undefined && typeof value.dueDate !== "string") {
    return { ok: false, reason: "dueDate must be a string when present" };
  }
  return {
    ok: true,
    task: {
      id: value.id,
      title: value.title,
      done: value.done,
      priority: value.priority,
      ...(value.dueDate !== undefined ? { dueDate: value.dueDate } : {}),
    },
  };
}

function isTask(value: unknown): value is Task {
  return inspectTask(value).ok;
}

function report(raw: string): string {
  const check = inspectTask(JSON.parse(raw));
  return check.ok ? "ok: " + check.task.title : "invalid: " + check.reason;
}

console.log(report('{"id":"t-1","title":"Learn guards","done":false,"priority":"high"}'));
// ok: Learn guards
console.log(report('{"id":"t-2","done":false,"priority":"high"}'));
// invalid: title must be a string (missing)
console.log(report('{"id":"t-3","title":"Bad priority","done":false,"priority":"urgent"}'));
// invalid: priority must be low, normal or high
console.log(report("null"));
// invalid: value must be a plain object
console.log(report("[]"));
// invalid: value must be a plain object

const maybe: unknown = JSON.parse('{"id":"t-4","title":"Narrow me","done":false,"priority":"normal"}');
if (isTask(maybe)) {
  console.log(maybe.title.toUpperCase()); // NARROW ME
}
console.log([maybe, null, [], "text"].filter(isTask).length); // 1`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints the five report lines followed by NARROW ME and 1. The predicate narrows maybe inside the if so title is accessible there and nowhere else.",
          "يمر الفحص الصارم ويطبع node أسطر التقرير الخمسة ثم NARROW ME و1. ويضيّق المحمول maybe داخل if فيكون العنوان متاحاً هناك فقط.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict predicate.ts and node predicate.ts. Then read maybe.title outside the if branch and confirm TS18046 rejects it because maybe is unknown there.",
          "شغّل npx tsc --noEmit --strict predicate.ts وnode predicate.ts ثم اقرأ maybe.title خارج فرع if وتأكد من رفض TS18046 لأنه unknown هناك.",
        ),
      },
      {
        id: "assertion-step",
        title: bi("Write assertTask with an explicit asserts signature", "اكتب assertTask بتوقيع asserts صريح"),
        goal: bi(
          "Implement assertTask(value: unknown): asserts value is Task and a readTitle helper that narrows after the call.",
          "نفّذ assertTask(value: unknown): asserts value is Task ومساعد readTitle الذي يضيّق بعد الاستدعاء.",
        ),
        explanation: [
          bi(
            "Create assertion.ts with Task, isRecord, isTask and assertTask using an explicit asserts return type. readTitle calls assertTask then reads value.title without any cast. Loop over valid, missing-title, null and array payloads inside try/catch and print the uppercased title or the thrown error message. Run tsc and node, then remove the asserts annotation and confirm TS18046 appears in readTitle.",
            "أنشئ assertion.ts فيه Task وisRecord وisTask وassertTask بنوع إعادة asserts صريح. وتستدعي readTitle الدالة assertTask ثم تقرأ value.title دون أي تحويل. وطوف على الحمولات الصالحة والناقصة العنوان وnull والمصفوفة داخل try/catch واطبع العنوان بأحرف كبيرة أو رسالة الخطأ المرمية. وشغّل tsc وnode ثم احذف تعليق asserts وتأكد من ظهور TS18046 في readTitle.",
          ),
        ],
        code: [
          {
            label: "assertion.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTask(value: unknown): value is Task {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.done === "boolean"
  );
}

function assertTask(value: unknown): asserts value is Task {
  if (!isTask(value)) {
    throw new Error("Invalid task: expected id, title and done");
  }
}

function readTitle(value: unknown): string {
  assertTask(value);
  return value.title.toUpperCase();
}

const payloads = [
  '{"id":"t-1","title":"Learn guards","done":false}',
  '{"id":"t-2","done":false}',
  "null",
  "[]",
];

for (const raw of payloads) {
  try {
    console.log(readTitle(JSON.parse(raw)));
  } catch (error) {
    console.log(error instanceof Error ? error.message : String(error));
  }
}
// LEARN GUARDS
// Invalid task: expected id, title and done
// Invalid task: expected id, title and done
// Invalid task: expected id, title and done

// Without the asserts annotation, readTitle reports:
// TS18046: 'value' is of type 'unknown'.`,
          },
        ],
        expected: bi(
          "Strict checking passes and node prints LEARN GUARDS followed by Invalid task: expected id, title and done three times. Without the asserts annotation, value.title fails with TS18046 because assertTask no longer narrows value.",
          "يمر الفحص الصارم ويطبع node القيمة LEARN GUARDS ثم Invalid task: expected id, title and done ثلاث مرات. وبدون تعليق asserts يفشل value.title بـ TS18046 لأن assertTask لم تعد تضيّق value.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict assertion.ts and node assertion.ts, then remove the asserts return type from assertTask and confirm TS18046 on value.title.",
          "شغّل npx tsc --noEmit --strict assertion.ts وnode assertion.ts ثم احذف نوع الإعادة asserts من assertTask وتأكد من TS18046 على value.title.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS18046: 'value' is of type 'unknown'.",
              "الخطأ TS18046: النوع 'value' هو 'unknown'.",
            ),
            fix: bi(
              "Give assertTask the explicit return annotation asserts value is Task and make sure the function actually throws when the check fails.",
              "امنح assertTask تعليق الإعادة الصريح asserts value is Task وتأكد من أن الدالة ترمي فعلاً عند فشل الفحص.",
            ),
          },
        ],
      },
      {
        id: "schema-step",
        title: bi("Parse nested orders and collect exact error paths", "حلّل طلبات متداخلة واجمع مسارات الأخطاء الدقيقة"),
        goal: bi(
          "Implement parseOrder with nested customer and items validation and test valid, nested customer error, item error and multiple errors.",
          "نفّذ parseOrder بتحقق متداخل من customer وitems واختبر الحالة الصالحة وخطأ العميل المتداخل وخطأ العنصر وأخطاء متعددة.",
        ),
        explanation: [
          bi(
            "Create schema.ts with OrderItem, Order, ParseResult<T>, isRecord and parseOrder. Validate id, status, customer.name, optional customer.email and every item's sku, quantity and priceCents, collecting errors with paths. Print ok and value for a valid order, then errors for missing customer.name, quantity 0 in the second item and a payload with several problems. Run tsc and node.",
            "أنشئ schema.ts فيه OrderItem وOrder وParseResult<T> وisRecord وparseOrder. وتحقّق من id وstatus وcustomer.name وcustomer.email الاختياري وكل عنصر من sku وquantity وpriceCents مع جمع الأخطاء بمساراتها. واطبع ok وvalue لطلب صالح ثم أخطاء customer.name المفقود والكمية 0 في العنصر الثاني وحمولة بعدة مشكلات. وشغّل tsc وnode.",
          ),
        ],
        code: [
          {
            label: "schema.ts",
            language: "ts",
            code: `interface OrderItem {
  sku: string;
  quantity: number;
  priceCents: number;
}

interface Order {
  id: string;
  status: "pending" | "paid" | "shipped";
  customer: { name: string; email?: string };
  items: OrderItem[];
}

type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseOrder(value: unknown): ParseResult<Order> {
  if (!isRecord(value)) return { ok: false, errors: ["order must be an object"] };
  const errors: string[] = [];

  if (typeof value.id !== "string" || value.id.length === 0) {
    errors.push("id must be a non-empty string");
  }

  const rawStatus = value.status;
  if (rawStatus !== "pending" && rawStatus !== "paid" && rawStatus !== "shipped") {
    errors.push("status must be one of pending, paid, shipped");
  }

  let customer: Order["customer"] | null = null;
  if (!isRecord(value.customer)) {
    errors.push("customer must be an object");
  } else {
    const rawName = value.customer.name;
    const rawEmail = value.customer.email;
    if (typeof rawName !== "string" || rawName.trim().length === 0) {
      errors.push("customer.name must be a non-empty string");
    }
    if (rawEmail !== undefined && typeof rawEmail !== "string") {
      errors.push("customer.email must be a string when present");
    }
    if (typeof rawName === "string" && rawName.trim().length > 0 && (rawEmail === undefined || typeof rawEmail === "string")) {
      customer = rawEmail === undefined ? { name: rawName } : { name: rawName, email: rawEmail };
    }
  }

  let items: OrderItem[] | null = null;
  if (!Array.isArray(value.items) || value.items.length === 0) {
    errors.push("items must be a non-empty array");
  } else {
    const parsedItems: OrderItem[] = [];
    value.items.forEach((rawItem, index) => {
      if (!isRecord(rawItem)) {
        errors.push("items[" + index + "] must be an object");
        return;
      }
      const before = errors.length;
      if (typeof rawItem.sku !== "string" || rawItem.sku.length === 0) {
        errors.push("items[" + index + "].sku must be a non-empty string");
      }
      if (typeof rawItem.quantity !== "number" || !Number.isInteger(rawItem.quantity) || rawItem.quantity < 1) {
        errors.push("items[" + index + "].quantity must be an integer >= 1");
      }
      if (typeof rawItem.priceCents !== "number" || !Number.isInteger(rawItem.priceCents) || rawItem.priceCents < 0) {
        errors.push("items[" + index + "].priceCents must be a non-negative integer");
      }
      if (errors.length === before && typeof rawItem.sku === "string" && typeof rawItem.quantity === "number" && typeof rawItem.priceCents === "number") {
        parsedItems.push({ sku: rawItem.sku, quantity: rawItem.quantity, priceCents: rawItem.priceCents });
      }
    });
    if (parsedItems.length === value.items.length) items = parsedItems;
  }

  if (errors.length > 0) return { ok: false, errors };
  if (
    typeof value.id !== "string" ||
    (rawStatus !== "pending" && rawStatus !== "paid" && rawStatus !== "shipped") ||
    customer === null ||
    items === null
  ) {
    return { ok: false, errors: ["invalid order payload"] };
  }
  return { ok: true, value: { id: value.id, status: rawStatus, customer, items } };
}

function summarize(raw: string): string {
  const result = parseOrder(JSON.parse(raw));
  if (result.ok) {
    return "ok " + result.value.id + " " + result.value.items.length + " items total " + result.value.items.reduce((sum, item) => sum + item.quantity * item.priceCents, 0);
  }
  return "errors: " + result.errors.join("; ");
}

console.log(summarize('{"id":"o-1","status":"paid","customer":{"name":"Alex"},"items":[{"sku":"tea","quantity":2,"priceCents":1500},{"sku":"mug","quantity":1,"priceCents":1598}]}'));
// ok o-1 2 items total 4598
console.log(summarize('{"id":"o-2","status":"paid","customer":{"email":"alex@example.com"},"items":[{"sku":"tea","quantity":1,"priceCents":1500}]}'));
// errors: customer.name must be a non-empty string
console.log(summarize('{"id":"o-3","status":"pending","customer":{"name":"Sara"},"items":[{"sku":"tea","quantity":1,"priceCents":1500},{"sku":"mug","quantity":0,"priceCents":1598}]}'));
// errors: items[1].quantity must be an integer >= 1
console.log(summarize('{"id":"o-4","status":"draft","customer":{},"items":[{"sku":"tea","quantity":0,"priceCents":-5}]}'));
// errors: status must be one of pending, paid, shipped; customer.name must be a non-empty string; items[0].quantity must be an integer >= 1; items[0].priceCents must be a non-negative integer`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints ok o-1 2 items total 4598, then the customer.name error, then items[1].quantity must be an integer >= 1, then all four errors for the last payload joined with semicolons.",
          "يمر الوضع الصارم ويطبع node القيمة ok o-1 2 items total 4598 ثم خطأ customer.name ثم items[1].quantity must be an integer >= 1 ثم الأخطاء الأربعة للحمولة الأخيرة مفصولة بفواصل منقوطة.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict schema.ts and node schema.ts. Then add a test with a non-object second item and confirm the parser reports items[1] must be an object while still collecting other errors.",
          "شغّل npx tsc --noEmit --strict schema.ts وnode schema.ts ثم أضف اختباراً بعنصر ثانٍ غير كائن وتأكد من أن المدقق يبلّغ items[1] must be an object مع استمرار جمع الأخطاء الأخرى.",
        ),
      },
      {
        id: "list-schema-step",
        title: bi("Compose page parsers into a list parser with prefixed paths", "ركّب مدققات الصفحات في مدقق قائمة بمسارات مسبوقة"),
        goal: bi(
          "Implement parsePage and parsePageList so nested page errors become pages[index].field.",
          "نفّذ parsePage وparsePageList لتصبح أخطاء الصفحات المتداخلة pages[index].field.",
        ),
        explanation: [
          bi(
            "Create schema-list.ts with Page, ParseResult<T>, isRecord, parsePage and parsePageList. parsePage validates page and pageSize as positive integers and hasMore as a boolean, collecting errors with field names. parsePageList requires an array, calls parsePage for each item and prefixes every error with pages[index].. Test a valid list and a list whose second page has three bad fields, then print ok or joined errors. Run tsc and node.",
            "أنشئ schema-list.ts فيه Page وParseResult<T> وisRecord وparsePage وparsePageList. تتحقق parsePage من page وpageSize كأعداد صحيحة موجبة وhasMore كقيمة منطقية وتجمع الأخطاء بأسماء الحقول. وتشترط parsePageList مصفوفة وتستدعي parsePage لكل عنصر وتسبق كل خطأ بـ pages[index].. واختبر قائمة صالحة وقائمة صفحتها الثانية بثلاثة حقول خاطئة ثم اطبع ok أو الأخطاء المجمعة. وشغّل tsc وnode.",
          ),
        ],
        code: [
          {
            label: "schema-list.ts",
            language: "ts",
            code: `interface Page {
  page: number;
  pageSize: number;
  hasMore: boolean;
}

type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePage(value: unknown): ParseResult<Page> {
  if (!isRecord(value)) return { ok: false, errors: ["must be an object"] };
  const errors: string[] = [];
  if (typeof value.page !== "number" || !Number.isInteger(value.page) || value.page < 1) {
    errors.push("page must be a positive integer");
  }
  if (typeof value.pageSize !== "number" || !Number.isInteger(value.pageSize) || value.pageSize < 1) {
    errors.push("pageSize must be a positive integer");
  }
  if (typeof value.hasMore !== "boolean") errors.push("hasMore must be a boolean");
  if (errors.length > 0) return { ok: false, errors };
  if (typeof value.page !== "number" || typeof value.pageSize !== "number" || typeof value.hasMore !== "boolean") {
    return { ok: false, errors: ["invalid page payload"] };
  }
  return { ok: true, value: { page: value.page, pageSize: value.pageSize, hasMore: value.hasMore } };
}

function parsePageList(value: unknown): ParseResult<Page[]> {
  if (!Array.isArray(value)) return { ok: false, errors: ["pages must be an array"] };
  const pages: Page[] = [];
  const errors: string[] = [];
  value.forEach((raw, index) => {
    const parsed = parsePage(raw);
    if (parsed.ok) {
      pages.push(parsed.value);
    } else {
      errors.push(...parsed.errors.map((message) => "pages[" + index + "]." + message));
    }
  });
  return errors.length > 0 ? { ok: false, errors } : { ok: true, value: pages };
}

function report(value: unknown): string {
  const result = parsePageList(value);
  return result.ok ? "ok " + result.value.length + " pages" : result.errors.join("; ");
}

console.log(report(JSON.parse('[{"page":1,"pageSize":20,"hasMore":true},{"page":2,"pageSize":20,"hasMore":false}]')));
// ok 2 pages
console.log(report(JSON.parse('[{"page":1,"pageSize":20,"hasMore":true},{"page":"2","pageSize":0,"hasMore":"no"}]')));
// pages[1].page must be a positive integer; pages[1].pageSize must be a positive integer; pages[1].hasMore must be a boolean
console.log(report(JSON.parse('{"page":1}')));
// pages must be an array
console.log(report(JSON.parse('["bad"]')));
// pages[0].must be an object`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints ok 2 pages, then the three prefixed errors for pages[1], then pages must be an array, then pages[0].must be an object.",
          "يمر الوضع الصارم ويطبع node القيمة ok 2 pages ثم الأخطاء الثلاثة المسبوقة لـ pages[1] ثم pages must be an array ثم pages[0].must be an object.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict schema-list.ts and node schema-list.ts. Then change prefixing to omit pages[index] and observe that callers can no longer tell which page failed.",
          "شغّل npx tsc --noEmit --strict schema-list.ts وnode schema-list.ts ثم احذف السبق pages[index] ولاحظ أن المستدعين لم يعودوا يستطيعون معرفة أي صفحة فشلت.",
        ),
      },
    ],
    finalResult: bi(
      "You can write honest type predicates, assertion functions and schema parsers that validate unknown payloads, narrow safely and report exact nested error paths instead of trusting unsafe casts.",
      "تستطيع كتابة محمولات أنواع ودوال تأكيد ومدققات مخطط صادقة تتحقق من الحمولات غير المعروفة وتضيّق بأمان وتبلغ عن مسارات أخطاء متداخلة دقيقة بدلاً من الثقة بتحويلات غير آمنة.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes make a guard lie to the compiler, forget to narrow callers or skip nested fields so invalid data still reaches the UI.",
      "تجعل هذه الأخطاء الحارس يكذب على المترجم أو ينسى تضييق المستدعين أو يتجاهل الحقول المتداخلة فتصل البيانات غير الصالحة إلى الواجهة رغم ذلك.",
    ),
    items: [
      {
        id: "lying-predicate",
        title: bi("Writing a predicate that checks only that the value is an object", "كتابة محمول يفحص فقط أن القيمة كائن"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

function isTask(value: unknown): value is Task {
  return typeof value === "object" && value !== null;
}

const payload: unknown = JSON.parse('{"id":"t-1"}');
if (isTask(payload)) {
  console.log(payload.title.toUpperCase());
  // compiles, throws TypeError at runtime because title is undefined
}`,
        },
        why: bi(
          "The predicate return annotation is a promise to TypeScript that true means the full Task shape exists. Checking only typeof value === \"object\" does not verify id, title or done, so the compiler narrows to Task while the data is incomplete. The crash then happens far from the guard at the first property access.",
          "تعليق إعادة المحمول وعد لـ TypeScript بأن true تعني وجود شكل Task كاملاً. وفحص typeof value === \"object\" فقط لا يتحقق من id أو title أو done فيضيّق المترجم إلى Task بينما البيانات ناقصة. ثم يحدث الانهيار بعيداً عن الحارس عند أول وصول لخاصية.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'toUpperCase')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTask(value: unknown): value is Task {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.done === "boolean"
  );
}

const payload: unknown = JSON.parse('{"id":"t-1"}');
console.log(isTask(payload) ? payload.title.toUpperCase() : "Invalid task"); // Invalid task`,
        },
        fixExplanation: bi(
          "Check every required field and reject null and arrays before returning true. Keep the guard next to the interface so both are updated together.",
          "تحقق من كل حقل مطلوب وارفض null والمصفوفات قبل إعادة true. وأبقِ الحارس بجوار الواجهة ليُحدَّثا معاً.",
        ),
      },
      {
        id: "assertion-no-annotation",
        title: bi("Forgetting the explicit asserts return annotation", "نسيان تعليق الإعادة asserts الصريح"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  title: string;
}

function isTask(value: unknown): value is Task {
  return typeof value === "object" && value !== null && typeof (value as Record<string, unknown>).title === "string";
}

function assertTask(value: unknown) {
  if (!isTask(value)) throw new Error("Invalid task");
}

const data: unknown = JSON.parse('{"title":"Tea"}');
assertTask(data);
console.log(data.title.toUpperCase());
// TS18046: 'data' is of type 'unknown'.`,
        },
        why: bi(
          "Without asserts value is Task, TypeScript treats assertTask as a normal function returning void. Throwing at runtime does not narrow the caller's variable, so data stays unknown and title cannot be read. The annotation is what carries the narrowing information across the function call.",
          "بدون asserts value is Task يعامل TypeScript الدالة assertTask كدالة عادية تعيد void. والرمي وقت التشغيل لا يضيّق متغير المستدعي فيبقى data من نوع unknown ولا يمكن قراءة title. والتعليق هو ما ينقل معلومة التضييق عبر استدعاء الدالة.",
        ),
        error: "TS18046: 'data' is of type 'unknown'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  title: string;
}

function isTask(value: unknown): value is Task {
  return typeof value === "object" && value !== null && typeof (value as Record<string, unknown>).title === "string";
}

function assertTask(value: unknown): asserts value is Task {
  if (!isTask(value)) throw new Error("Invalid task");
}

const data: unknown = JSON.parse('{"title":"Tea"}');
assertTask(data);
console.log(data.title.toUpperCase()); // TEA`,
        },
        fixExplanation: bi(
          "Write an explicit asserts value is Task return type and make the function throw on failure. Callers can then read Task fields after the call returns normally.",
          "اكتب نوع إعادة صريحاً asserts value is Task واجعل الدالة ترمي عند الفشل. وبعدها يستطيع المستدعون قراءة حقول Task بعد عودة الاستدعاء بشكل طبيعي.",
        ),
      },
      {
        id: "partial-item-guard",
        title: bi("Checking one field of an array item and assuming the rest", "فحص حقل واحد من عنصر مصفوفة وافتراض الباقي"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface OrderItem {
  sku: string;
  quantity: number;
}

function isOrderItem(value: unknown): value is OrderItem {
  return typeof value === "object" && value !== null && "sku" in value;
}

const raw: unknown = JSON.parse('{"sku":"tea"}');
if (isOrderItem(raw)) {
  console.log(raw.quantity.toFixed(0));
  // compiles, throws TypeError at runtime because quantity is undefined
}`,
        },
        why: bi(
          "The in operator proves only that a sku key exists, not that sku is a string or that quantity is a number. The predicate claims a full OrderItem, so raw.quantity is treated as a number even when the key is missing. Validate every required field with typeof and numeric bounds.",
          "يثبت المعامل in فقط وجود مفتاح sku لا أن sku نص ولا أن quantity عدد. ويدّعي المحمول وجود OrderItem كامل لذا تُعامل raw.quantity كعدد حتى عندما يكون المفتاح مفقوداً. وتحقق من كل حقل مطلوب بـ typeof وحدود عددية.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'toFixed')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface OrderItem {
  sku: string;
  quantity: number;
}

function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return typeof record.sku === "string" && typeof record.quantity === "number" && Number.isInteger(record.quantity) && record.quantity > 0;
}

const raw: unknown = JSON.parse('{"sku":"tea"}');
console.log(isOrderItem(raw) ? raw.quantity.toFixed(0) : "Invalid order item"); // Invalid order item`,
        },
        fixExplanation: bi(
          "Check every field the interface promises, including integer and range rules, before returning true. Then a partial object fails safely.",
          "تحقق من كل حقل توعده الواجهة بما فيه قواعد الأعداد الصحيحة والمدى قبل إعادة true. وعندها يفشل الكائن الجزئي بأمان.",
        ),
      },
      {
        id: "shallow-nested-guard",
        title: bi("Validating only top-level fields and trusting nested objects", "التحقق من الحقول العليا فقط والثقة بالكائنات المتداخلة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Order {
  id: string;
  customer: { name: string };
}

function isOrder(value: unknown): value is Order {
  if (typeof value !== "object" || value === null) return false;
  return typeof (value as Record<string, unknown>).id === "string";
}

const raw: unknown = JSON.parse('{"id":"o-1"}');
if (isOrder(raw)) {
  console.log(raw.customer.name.toUpperCase());
  // compiles, throws TypeError at runtime because customer is undefined
}`,
        },
        why: bi(
          "Checking id does not prove that customer exists or that customer.name is a string. JSON payloads often omit nested objects, so a shallow guard lets bad data through and the failure appears when the UI reads a nested property. Validate nested objects and arrays recursively with a parser.",
          "فحص id لا يثبت وجود customer ولا أن customer.name نص. وكثيراً ما تحذف حمولات JSON الكائنات المتداخلة فيمرر الحارس السطحي البيانات السيئة ويظهر الفشل عندما تقرأ الواجهة خاصية متداخلة. وتحقق من الكائنات والمصفوفات المتداخلة بشكل متداخل بمدقق.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'name')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Order {
  id: string;
  customer: { name: string };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value) || typeof value.id !== "string") return false;
  const customer = value.customer;
  return isRecord(customer) && typeof customer.name === "string";
}

const raw: unknown = JSON.parse('{"id":"o-1"}');
console.log(isOrder(raw) ? raw.customer.name.toUpperCase() : "Invalid order"); // Invalid order
const good: unknown = JSON.parse('{"id":"o-2","customer":{"name":"Alex"}}');
console.log(isOrder(good) ? good.customer.name.toUpperCase() : "Invalid order"); // ALEX`,
        },
        fixExplanation: bi(
          "Reuse isRecord on every nested object and check each promised field before returning true. For arrays of nested objects, validate every item and report its index.",
          "أعد استخدام isRecord على كل كائن متداخل وتحقّق من كل حقل موعود قبل إعادة true. وللمصفوفات من الكائنات المتداخلة تحقق من كل عنصر وأبلغ عن رقمه.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both files in Command Prompt and verify them with npx tsc --noEmit --strict before running node. Print valid and invalid payload results and document one limitation of hand-written guards.",
      "أنشئ الملفين في Command Prompt وتحقّق منهما بـ npx tsc --noEmit --strict قبل تشغيل node. واطبع نتائج الحمولات الصالحة وغير الصالحة ووثّق قيداً واحداً للحرّاس المكتوبة يدوياً.",
    ),
    tasks: [
      {
        id: "parse-order-payload",
        kind: "code",
        title: bi("Parse an unknown API payload before using it", "حلّل حمولة API غير معروفة قبل استخدامها"),
        instructions: [
          bi(
            "Create parse-order.ts with OrderItem, Order, ParseResult<T>, isRecord and parseOrder(value: unknown): ParseResult<Order>. Validate id, status (pending | paid | shipped), nested customer with required non-empty name and optional string email, and a non-empty items array where each item needs a non-empty sku, integer quantity >= 1 and integer priceCents >= 0.",
            "أنشئ parse-order.ts فيه OrderItem وOrder وParseResult<T> وisRecord وparseOrder(value: unknown): ParseResult<Order>. تحقق من id وstatus (pending | paid | shipped) وcustomer المتداخل باسم غير فارغ مطلوب وبريد نصي اختياري ومصفوفة items غير فارغة يحتاج كل عنصر فيها sku غير فارغ وquantity عدداً صحيحاً >= 1 وpriceCents عدداً صحيحاً >= 0.",
          ),
          bi(
            "Collect all errors with paths and test a valid order (print id, item count and total cents), a missing customer name, a bad quantity on the second item and a payload with several errors at once. Also verify non-object input such as null, an array and a number. Document one limitation: guards are manual and must be kept in sync with the interface.",
            "اجمع كل الأخطاء بمساراتها واختبر طلباً صالحاً (اطبع المعرف وعدد العناصر وإجمالي السنتات) واسماً مفقوداً للعميل وكمية خاطئة في العنصر الثاني وحمولة بعدة أخطاء معاً. وتأكد أيضاً من المدخلات غير الكائنية مثل null والمصفوفة والعدد. ووثّق قيداً واحداً: الحرّاس يدوية ويجب إبقاؤها متزامنة مع الواجهة.",
          ),
        ],
        hints: [
          bi(
            "Start parseOrder with isRecord; inside nested objects capture rawName and rawEmail in local variables so typeof checks narrow cleanly.",
            "ابدأ parseOrder بـ isRecord وداخل الكائنات المتداخلة التقط rawName وrawEmail في متغيرات محلية لتضيّق فحوص typeof بوضوح.",
          ),
          bi(
            "Push errors for each field without returning early, except when the current object or array itself is the wrong kind. Prefix array errors with items[index].",
            "ادفع أخطاء كل حقل دون عودة مبكرة إلا إذا كان الكائن أو المصفوفة نفسها من النوع الخاطئ. وسبق أخطاء المصفوفة بـ items[index].",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface OrderItem {
  sku: string;
  quantity: number;
  priceCents: number;
}

interface Order {
  id: string;
  status: "pending" | "paid" | "shipped";
  customer: { name: string; email?: string };
  items: OrderItem[];
}

type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseOrder(value: unknown): ParseResult<Order> {
  if (!isRecord(value)) return { ok: false, errors: ["order must be an object"] };
  const errors: string[] = [];

  if (typeof value.id !== "string" || value.id.length === 0) {
    errors.push("id must be a non-empty string");
  }

  const rawStatus = value.status;
  if (rawStatus !== "pending" && rawStatus !== "paid" && rawStatus !== "shipped") {
    errors.push("status must be one of pending, paid, shipped");
  }

  let customer: Order["customer"] | null = null;
  if (!isRecord(value.customer)) {
    errors.push("customer must be an object");
  } else {
    const rawName = value.customer.name;
    const rawEmail = value.customer.email;
    if (typeof rawName !== "string" || rawName.trim().length === 0) {
      errors.push("customer.name must be a non-empty string");
    }
    if (rawEmail !== undefined && typeof rawEmail !== "string") {
      errors.push("customer.email must be a string when present");
    }
    if (typeof rawName === "string" && rawName.trim().length > 0 && (rawEmail === undefined || typeof rawEmail === "string")) {
      customer = rawEmail === undefined ? { name: rawName } : { name: rawName, email: rawEmail };
    }
  }

  let items: OrderItem[] | null = null;
  if (!Array.isArray(value.items) || value.items.length === 0) {
    errors.push("items must be a non-empty array");
  } else {
    const parsedItems: OrderItem[] = [];
    value.items.forEach((rawItem, index) => {
      if (!isRecord(rawItem)) {
        errors.push("items[" + index + "] must be an object");
        return;
      }
      const before = errors.length;
      if (typeof rawItem.sku !== "string" || rawItem.sku.length === 0) {
        errors.push("items[" + index + "].sku must be a non-empty string");
      }
      if (typeof rawItem.quantity !== "number" || !Number.isInteger(rawItem.quantity) || rawItem.quantity < 1) {
        errors.push("items[" + index + "].quantity must be an integer >= 1");
      }
      if (typeof rawItem.priceCents !== "number" || !Number.isInteger(rawItem.priceCents) || rawItem.priceCents < 0) {
        errors.push("items[" + index + "].priceCents must be a non-negative integer");
      }
      if (errors.length === before && typeof rawItem.sku === "string" && typeof rawItem.quantity === "number" && typeof rawItem.priceCents === "number") {
        parsedItems.push({ sku: rawItem.sku, quantity: rawItem.quantity, priceCents: rawItem.priceCents });
      }
    });
    if (parsedItems.length === value.items.length) items = parsedItems;
  }

  if (errors.length > 0) return { ok: false, errors };
  if (
    typeof value.id !== "string" ||
    (rawStatus !== "pending" && rawStatus !== "paid" && rawStatus !== "shipped") ||
    customer === null ||
    items === null
  ) {
    return { ok: false, errors: ["invalid order payload"] };
  }
  return { ok: true, value: { id: value.id, status: rawStatus, customer, items } };
}

function summarize(raw: string): string {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return "errors: Body is not valid JSON";
  }
  const result = parseOrder(payload);
  if (!result.ok) return "errors: " + result.errors.join("; ");
  const order = result.value;
  const total = order.items.reduce((sum, item) => sum + item.quantity * item.priceCents, 0);
  return "ok " + order.id + " " + order.items.length + " items " + total + " cents";
}

console.log(summarize('{"id":"o-1","status":"paid","customer":{"name":"Alex"},"items":[{"sku":"tea","quantity":2,"priceCents":1500},{"sku":"mug","quantity":1,"priceCents":1598}]}'));
// ok o-1 2 items 4598 cents
console.log(summarize('{"id":"o-2","status":"paid","customer":{"email":"alex@example.com"},"items":[{"sku":"tea","quantity":1,"priceCents":1500}]}'));
// errors: customer.name must be a non-empty string
console.log(summarize('{"id":"o-3","status":"pending","customer":{"name":"Sara"},"items":[{"sku":"tea","quantity":1,"priceCents":1500},{"sku":"mug","quantity":0,"priceCents":1598}]}'));
// errors: items[1].quantity must be an integer >= 1
console.log(summarize('{"id":"o-4","status":"draft","customer":{},"items":[{"sku":"tea","quantity":0,"priceCents":-5},{"sku":7,"quantity":1,"priceCents":100}]}'));
// errors: status must be one of pending, paid, shipped; customer.name must be a non-empty string; items[0].quantity must be an integer >= 1; items[0].priceCents must be a non-negative integer; items[1].sku must be a non-empty string
console.log(summarize("null")); // errors: order must be an object
console.log(summarize("[1,2]")); // errors: order must be an object
console.log(summarize("42")); // errors: order must be an object
console.log(summarize("{broken")); // errors: Body is not valid JSON

// Limitation: parseOrder is written by hand and must be updated whenever the
// Order interface changes; TypeScript does not generate it from the type.`,
        },
        expected: bi(
          "The strict check passes and node prints the valid order summary, then customer.name must be a non-empty string, items[1].quantity must be an integer >= 1, the five joined errors for the last payload, three order must be an object lines and Body is not valid JSON.",
          "يمر الفحص الصارم ويطبع node ملخص الطلب الصالح ثم customer.name must be a non-empty string ثم items[1].quantity must be an integer >= 1 ثم الأخطاء الخمسة المجمعة للحمولة الأخيرة وثلاثة أسطر order must be an object وBody is not valid JSON.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict parse-order.ts and node parse-order.ts. Then add a field to Order without updating parseOrder and confirm the function still accepts payloads missing that field, demonstrating the manual-sync limitation.",
          "شغّل npx tsc --noEmit --strict parse-order.ts وnode parse-order.ts ثم أضف حقلاً إلى Order دون تحديث parseOrder وتأكد من أن الدالة ما زالت تقبل حمولات تفتقر إليه مما يُظهر قيد التزامن اليدوي.",
        ),
      },
      {
        id: "predicate-assertion-parser",
        kind: "code",
        title: bi("Combine a predicate, an assertion and a safe JSON parser", "اجمع محمولاً ودالة تأكيد ومدقق JSON آمناً"),
        instructions: [
          bi(
            "Create page-guards.ts with Page { page: number; pageSize: number; hasMore: boolean }, ParseResult<T> and isPage(value: unknown): value is Page that checks all three fields with integer and positive rules.",
            "أنشئ page-guards.ts فيه Page { page: number; pageSize: number; hasMore: boolean } وParseResult<T> وisPage(value: unknown): value is Page التي تفحص الحقول الثلاثة بقواعد الأعداد الصحيحة والموجب.",
          ),
          bi(
            "Add assertPages(value: unknown): asserts value is Page[] that throws Error(\"Invalid pages payload\") unless value is an array where every item passes isPage. Add parsePages(raw: string): ParseResult<Page[]> that catches JSON errors, requires an array and collects indexed field errors. Print a valid parse, an invalid parse with page 0, pageSize \"20\" and hasMore \"no\", a successful assertion on valid JSON and the assertion error for {\"page\":1}.",
            "أضف assertPages(value: unknown): asserts value is Page[] ترمي Error(\"Invalid pages payload\") ما لم تكن value مصفوفة يمر كل عنصر فيها isPage. وأضف parsePages(raw: string): ParseResult<Page[]> تلتقط أخطاء JSON وتشترط مصفوفة وتجمع أخطاء الحقول المفهرسة. واطبع تحليلاً صالحاً وتحليلاً غير صالح فيه page 0 وpageSize \"20\" وhasMore \"no\" وتأكيداً ناجحاً على JSON صالح وخطأ التأكيد من أجل {\"page\":1}.",
          ),
        ],
        hints: [
          bi(
            "Read raw fields into local constants before typeof checks so TypeScript narrows each value clearly, and return a fresh Page object only after all checks pass.",
            "اقرأ الحقول الخام في ثوابت محلية قبل فحوص typeof ليضيّق TypeScript كل قيمة بوضوح ولا تعد كائن Page جديداً إلا بعد نجاح كل الفحوص.",
          ),
          bi(
            "For parsePages, collect errors with paths like pages[0].page instead of stopping at the first bad field.",
            "من أجل parsePages اجمع الأخطاء بمسارات مثل pages[0].page بدلاً من التوقف عند أول حقل خاطئ.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Page {
  page: number;
  pageSize: number;
  hasMore: boolean;
}

type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function pageErrors(value: unknown): { errors: string[]; page: Page | null } {
  if (!isRecord(value)) return { errors: ["must be an object"], page: null };
  const errors: string[] = [];
  const page = value.page;
  const pageSize = value.pageSize;
  const hasMore = value.hasMore;
  if (typeof page !== "number" || !Number.isInteger(page) || page < 1) {
    errors.push("page must be a positive integer");
  }
  if (typeof pageSize !== "number" || !Number.isInteger(pageSize) || pageSize < 1) {
    errors.push("pageSize must be a positive integer");
  }
  if (typeof hasMore !== "boolean") errors.push("hasMore must be a boolean");
  if (errors.length > 0) return { errors, page: null };
  if (typeof page !== "number" || typeof pageSize !== "number" || typeof hasMore !== "boolean") {
    return { errors: ["invalid page"], page: null };
  }
  return { errors: [], page: { page, pageSize, hasMore } };
}

function isPage(value: unknown): value is Page {
  return pageErrors(value).page !== null;
}

function assertPages(value: unknown): asserts value is Page[] {
  if (!Array.isArray(value) || !value.every(isPage)) {
    throw new Error("Invalid pages payload");
  }
}

function parsePages(raw: string): ParseResult<Page[]> {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return { ok: false, errors: ["Body is not valid JSON"] };
  }
  if (!Array.isArray(payload)) return { ok: false, errors: ["pages must be an array"] };
  const pages: Page[] = [];
  const errors: string[] = [];
  payload.forEach((item, index) => {
    const checked = pageErrors(item);
    if (checked.page !== null) {
      pages.push(checked.page);
    } else {
      errors.push(...checked.errors.map((message) => "pages[" + index + "]." + message));
    }
  });
  return errors.length > 0 ? { ok: false, errors } : { ok: true, value: pages };
}

const valid = parsePages('[{"page":1,"pageSize":20,"hasMore":true}]');
console.log(valid.ok ? "ok " + valid.value.length + " page" : valid.errors.join("; ")); // ok 1 page

const invalid = parsePages('[{"page":0,"pageSize":"20","hasMore":"no"}]');
console.log(invalid.ok ? "ok" : invalid.errors.join("; "));
// pages[0].page must be a positive integer; pages[0].pageSize must be a positive integer; pages[0].hasMore must be a boolean

const broken = parsePages("{broken");
console.log(broken.ok ? "ok" : broken.errors.join("; ")); // Body is not valid JSON
const notArray = parsePages('{"page":1}');
console.log(notArray.ok ? "ok" : notArray.errors.join("; ")); // pages must be an array

const raw: unknown = JSON.parse('[{"page":1,"pageSize":20,"hasMore":false}]');
assertPages(raw);
console.log(raw[0].pageSize); // 20

try {
  assertPages(JSON.parse('{"page":1}'));
} catch (error) {
  console.log(error instanceof Error ? error.message : String(error)); // Invalid pages payload
}

// Limitation: the three checks (predicate, assertion and parser) duplicate rules
// unless they share helpers like pageErrors; keep them in sync with Page.`,
        },
        expected: bi(
          "Strict mode passes and node prints ok 1 page, then the three indexed page errors joined by semicolons, then Body is not valid JSON, then pages must be an array, then 20, then Invalid pages payload.",
          "يمر الوضع الصارم ويطبع node القيمة ok 1 page ثم أخطاء الصفحة الثلاثة المفهرسة مفصولة بفواصل منقوطة ثم Body is not valid JSON ثم pages must be an array ثم 20 ثم Invalid pages payload.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict page-guards.ts and node page-guards.ts. Then remove the explicit asserts annotation from assertPages and confirm raw[0] fails with TS18046.",
          "شغّل npx tsc --noEmit --strict page-guards.ts وnode page-guards.ts ثم احذف تعليق asserts الصريح من assertPages وتأكد من فشل raw[0] بـ TS18046.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking, predicates and assertions narrow correctly, nested invalid payloads produce exact paths, and you documented a limitation of hand-written guards.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم وتضييق المحمولات والتأكيدات بشكل صحيح وإنتاج الحمولات المتداخلة غير الصالحة مسارات دقيقة وتوثيقك لقيد في الحرّاس المكتوبة يدوياً.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-assertion-signature",
        kind: "mcq",
        prompt: bi(
          "Which function signature is an assertion function that narrows value to Task after a normal return?",
          "أي توقيع دالة هو دالة تأكيد تضيّق value إلى Task بعد عودة طبيعية؟",
        ),
        options: [
          {
            text: bi("function assertTask(value: unknown): asserts value is Task", "function assertTask(value: unknown): asserts value is Task"),
            correct: true,
            feedback: bi(
              "Correct. The asserts value is Task return type marks an assertion function that throws on failure.",
              "صحيح. نوع الإعادة asserts value is Task يميّز دالة تأكيد ترمي عند الفشل.",
            ),
          },
          {
            text: bi("function checkTask(value: unknown): value is Task", "function checkTask(value: unknown): value is Task"),
            feedback: bi(
              "Incorrect. That is a type predicate returning a boolean; it narrows only inside an if branch.",
              "غير صحيح. ذلك محمول نوع يعيد قيمة منطقية ويضيّق فقط داخل فرع if.",
            ),
          },
          {
            text: bi("function assertTask(value: unknown): Task", "function assertTask(value: unknown): Task"),
            feedback: bi(
              "Incorrect. Returning Task does not narrow the caller's argument, and the function would have to return a value.",
              "غير صحيح. إعادة Task لا تضيّق معطى المستدعي وتجبر الدالة على إعادة قيمة.",
            ),
          },
          {
            text: bi("function assertTask(value: unknown): void throws Task", "function assertTask(value: unknown): void throws Task"),
            feedback: bi(
              "Incorrect. That is not valid TypeScript syntax; assertion effects use asserts in the return type.",
              "غير صحيح. هذه صياغة TypeScript غير صالحة فتأثيرات التأكيد تستخدم asserts في نوع الإعادة.",
            ),
          },
        ],
      },
      {
        id: "quiz-predicate-narrowing",
        kind: "mcq",
        prompt: bi(
          "Given function isTask(value: unknown): value is Task, where is value narrowed to Task?",
          "بمعطى function isTask(value: unknown): value is Task أين تُضيّق value إلى Task؟",
        ),
        options: [
          {
            text: bi(
              "Inside the if branch and after early returns when isTask(value) is true.",
              "داخل فرع if وبعد الإعادات المبكرة عندما تكون isTask(value) صحيحة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Type predicates narrow guarded branches where the boolean result is known to be true.",
              "صحيح. تضيّق محمولات الأنواع الفروع المحمية حيث تُعرف النتيجة المنطقية بأنها true.",
            ),
          },
          {
            text: bi(
              "Everywhere after the function is declared, regardless of the result.",
              "في كل مكان بعد إعلان الدالة بغض النظر عن النتيجة.",
            ),
            feedback: bi(
              "Incorrect. Narrowing happens only in branches where the compiler knows the predicate returned true.",
              "غير صحيح. يحدث التضييق فقط في الفروع التي يعرف فيها المترجم أن المحمول أعاد true.",
            ),
          },
          {
            text: bi(
              "Inside the isTask function body only.",
              "داخل جسم الدالة isTask فقط.",
            ),
            feedback: bi(
              "Incorrect. The caller benefits from narrowing; inside the guard value is still unknown until checked.",
              "غير صحيح. المستدعي هو من يستفيد من التضييق أما داخل الحارس فتبقى value من نوع unknown حتى تُفحص.",
            ),
          },
          {
            text: bi(
              "Only when isTask is called with an explicit <Task> type argument.",
              "فقط عندما تُستدعى isTask بمعطى نوع صريح <Task>.",
            ),
            feedback: bi(
              "Incorrect. Type predicates are not generic calls; narrowing happens from the boolean check itself.",
              "غير صحيح. محمولات الأنواع ليست استدعاءات عامة بل يحدث التضييق من الفحص المنطقي نفسه.",
            ),
          },
        ],
      },
      {
        id: "quiz-schema-path",
        kind: "mcq",
        prompt: bi(
          "A parser reports errors: items[1].quantity must be an integer >= 1. What failed?",
          "أبلغ مدقق عن الخطأ: items[1].quantity must be an integer >= 1. ما الذي فشل؟",
        ),
        options: [
          {
            text: bi(
              "The quantity field of the second item in the items array.",
              "حقل quantity في العنصر الثاني من مصفوفة items.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Indexing starts at 0, so items[1] is the second element, and the path ends at quantity.",
              "صحيح. تبدأ الفهرسة من 0 لذا items[1] هو العنصر الثاني وينتهي المسار عند quantity.",
            ),
          },
          {
            text: bi(
              "The first item of the items array.",
              "العنصر الأول من مصفوفة items.",
            ),
            feedback: bi(
              "Incorrect. The first item would be items[0]; indices start at zero.",
              "غير صحيح. العنصر الأول سيكون items[0] لأن الفهارس تبدأ من الصفر.",
            ),
          },
          {
            text: bi(
              "The quantity property of the whole order object.",
              "خاصية quantity في كائن الطلب كله.",
            ),
            feedback: bi(
              "Incorrect. The path includes items[1], so the error is inside the second array element.",
              "غير صحيح. يتضمن المسار items[1] لذا الخطأ داخل العنصر الثاني في المصفوفة.",
            ),
          },
          {
            text: bi(
              "The sku of the second item because sku and quantity are the same field.",
              "الحقل sku للعنصر الثاني لأن sku وquantity الحقل نفسه.",
            ),
            feedback: bi(
              "Incorrect. The path names quantity specifically; sku has its own distinct error message.",
              "غير صحيح. يسمي المسار quantity تحديداً ولـ sku رسالة خطأ خاصة به.",
            ),
          },
        ],
      },
      {
        id: "quiz-guard-honesty",
        kind: "mcq",
        prompt: bi(
          "Why is returning true from a predicate that only checks typeof value === \"object\" dangerous?",
          "لماذا يُعد إرجاع true من محمول يفحص فقط typeof value === \"object\" خطيراً؟",
        ),
        options: [
          {
            text: bi(
              "Arrays, null and objects missing required fields all pass typeof object, so unsafe fields are treated as present.",
              "تمر المصفوفات وnull والكائنات الناقصة الحقول عبر typeof object فتُعامل الحقول غير الآمنة كأنها موجودة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. typeof null is object, arrays are objects and missing fields are still undefined; the guard must check the real shape.",
              "صحيح. typeof null هي object والمصفوفات كائنات والحقول المفقودة تبقى undefined لذا يجب أن يفحص الحارس الشكل الحقيقي.",
            ),
          },
          {
            text: bi(
              "TypeScript throws an error automatically when typeof is used in a predicate.",
              "يرمي TypeScript خطأً تلقائياً عند استخدام typeof في محمول.",
            ),
            feedback: bi(
              "Incorrect. typeof inside a guard is valid and common; the problem is checking too little.",
              "غير صحيح. typeof داخل الحارس صالح وشائع والمشكلة هي فحص القليل جداً.",
            ),
          },
          {
            text: bi(
              "It causes the function to return a string instead of a boolean.",
              "يجعل الدالة تعيد نصاً بدلاً من قيمة منطقية.",
            ),
            feedback: bi(
              "Incorrect. The expression returns a proper boolean; the issue is what that boolean claims to prove.",
              "غير صحيح. يعيد التعبير قيمة منطقية صحيحة والمشكلة فيما تدّعي هذه القيمة إثباته.",
            ),
          },
          {
            text: bi(
              "Predicates are not allowed to use typeof and must use instanceof only.",
              "لا يُسمح للمحمولات باستخدام typeof ويجب استخدام instanceof فقط.",
            ),
            feedback: bi(
              "Incorrect. typeof is the standard check for primitive fields and safe for objects with null checks.",
              "غير صحيح. typeof هو الفحص القياسي للحقول الأولية وآمن للكائنات مع فحوص null.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Compare type predicates, assertion functions and schema parsers, and when do you use each?",
          "قارن بين محمولات الأنواع ودوال التأكيد ومدققات المخطط ومتى تستخدم كلاً منها؟",
        ),
        answer: bi(
          "All three are runtime checks because TypeScript types are erased. A type predicate such as isTask(value: unknown): value is Task returns a boolean and narrows the argument inside the true branch; use it when the caller branches, filters arrays or decides which view to render. An assertion function such as assertTask(value: unknown): asserts value is Task returns nothing, throws when validation fails and narrows the caller's variable for the rest of the scope after a normal return; use it for internal invariants or handlers that should fail fast, and remember the explicit asserts annotation is required. A schema parser validates an entire nested payload, collects all errors with paths such as customer.name or items[1].quantity and returns a discriminated ParseResult<T>; use it at API, storage and form boundaries where users or logs need every problem. Guards are only as honest as their checks, so they must validate every field they promise and stay in sync with the interfaces they guard.",
          "الثلاثة فحوص وقت تشغيل لأن أنواع TypeScript تُمحى. محمول النوع مثل isTask(value: unknown): value is Task يعيد قيمة منطقية ويضيّق المعطى داخل فرع true فاستخدمه عندما يتفرع المستدعي أو يصفّي مصفوفات أو يقرر أي عرض يظهر. ودالة التأكيد مثل assertTask(value: unknown): asserts value is Task لا تعيد شيئاً وترمي عند فشل التحقق وتضيّق متغير المستدعي لبقية النطاق بعد عودة طبيعية فاستخدمها للثوابت الداخلية أو المعالجات التي يجب أن تفشل بسرعة وتذكّر أن تعليق asserts الصريح مطلوب. ومدقق المخطط يتحقق من حمولة متداخلة كاملة ويجمع كل الأخطاء بمسارات مثل customer.name أو items[1].quantity ويعيد ParseResult<T> مميزاً فاستخدمه عند حدود API والتخزين والنماذج حيث يحتاج المستخدمون أو السجلات كل مشكلة. والحرّاس صادقون بقدر فحوصهم لذا يجب أن يتحققوا من كل حقل يوعدون به ويبقوا متزامنين مع الواجهات التي يحرسونها.",
        ),
      },
      {
        question: bi(
          "How do you parse an unknown API payload safely and report exact errors?",
          "كيف تحلل حمولة API غير معروفة بأمان وتبلغ عن أخطاء دقيقة؟",
        ),
        answer: bi(
          "Start by parsing JSON inside try/catch so malformed text returns a clear Body is not valid JSON error instead of throwing. Treat the parsed value as unknown. Check the outer container with isRecord, which rejects null, arrays and primitives, then validate each field individually with typeof, Array.isArray and integer or range checks. Do not return on the first error: push messages into an errors array with paths, for nested objects use customer.name and for arrays use the index such as items[1].quantity. Compose small field or item parsers and prefix their paths in the parent parser. Only when errors is empty build and return a fresh typed value in the ok branch; otherwise return { ok: false, errors }. Test valid, missing, wrong type, null, array, nested and multiple-error payloads. Remember the parser is hand-written code that must be updated with the interface, and it never replaces runtime validation of every field you later read.",
          "ابدأ بتحليل JSON داخل try/catch ليعيد النص التالف خطأ Body is not valid JSON واضحاً بدلاً من الرمي. وعامل القيمة المحللة كـ unknown. وافحص الوعاء الخارجي بـ isRecord الذي يرفض null والمصفوفات والأساسيات ثم تحقق من كل حقل على حدة بـ typeof وArray.isArray وفحوص الأعداد الصحيحة والمدى. ولا تعد عند أول خطأ بل ادفع الرسائل إلى مصفوفة errors بمسارات فللكائنات المتداخلة استخدم customer.name وللمصفوفات استخدم الفهرس مثل items[1].quantity. وركّب مدققات حقول أو عناصر صغيرة وسبق مساراتها في المدقق الأب. ولا تبنِ وتعد قيمة مهيكلة جديدة في فرع ok إلا عندما تكون errors فارغة وإلا فأعد { ok: false, errors }. واختبر الحمولات الصالحة والمفقودة والأنواع الخاطئة وnull والمصفوفات والمتداخلة ومتعددة الأخطاء. وتذكّر أن المدقق كود يدوي يجب تحديثه مع الواجهة وأنه لا يستبدل أبداً التحقق وقت التشغيل من كل حقل تقرأه لاحقاً.",
        ),
      },
    ],
    summary: [
      bi(
        "A type predicate value is T returns a boolean and narrows the argument inside guarded branches where it is true.",
        "محمول النوع value is T يعيد قيمة منطقية ويضيّق المعطى داخل الفروع المحمية حيث تكون true.",
      ),
      bi(
        "An assertion function asserts value is T returns nothing, throws on failure and narrows the caller after a normal return; the explicit annotation is required.",
        "دالة التأكيد asserts value is T لا تعيد شيئاً وترمي عند الفشل وتضيّق المستدعي بعد عودة طبيعية ويُشترط التعليق الصريح.",
      ),
      bi(
        "Schema parsers validate nested objects and arrays, collect errors with exact paths such as customer.name or items[1].quantity and return a discriminated result.",
        "مدققات المخطط تتحقق من الكائنات والمصفوفات المتداخلة وتجمع الأخطاء بمسارات دقيقة مثل customer.name أو items[1].quantity وتعيد نتيجة مميزة.",
      ),
      bi(
        "Guards and parsers only check what you code; keep them honest, test missing and malformed payloads and never rely on as or any at boundaries.",
        "الحرّاس والمدققات تفحص فقط ما تكتبه فأبقها صادقة واختبر الحمولات الناقصة والتالفة ولا تعتمد أبداً على as أو any عند الحدود.",
      ),
    ],
    mastery: [
      bi(
        "I can write an honest type predicate for an interface and use it to narrow if branches or filter arrays.",
        "أستطيع كتابة محمول نوع صادق لواجهة واستخدامه لتضييق فروع if أو تصفية المصفوفات.",
      ),
      bi(
        "I can write an assertion function with asserts value is T and explain why removing the annotation breaks narrowing.",
        "أستطيع كتابة دالة تأكيد بـ asserts value is T وشرح سبب كسر إزالة التعليق للتضييق.",
      ),
      bi(
        "I can parse an unknown nested payload and report paths like customer.name and items[1].quantity.",
        "أستطيع تحليل حمولة متداخلة غير معروفة والإبلاغ عن مسارات مثل customer.name وitems[1].quantity.",
      ),
      bi(
        "I can choose between predicate, assertion and parser for a boundary and document the maintenance limits of hand-written guards.",
        "أستطيع الاختيار بين المحمول والتأكيد والمدقق عند حد معين وتوثيق حدود صيانة الحرّاس المكتوبة يدوياً.",
      ),
    ],
  },
};
