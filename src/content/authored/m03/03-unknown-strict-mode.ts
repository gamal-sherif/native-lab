import { bi, type AuthoredLesson } from "../types";

export const unknownStrictMode: AuthoredLesson = {
  id: "m03-l15",
  moduleId: "m03",
  demo: "tsUnknown",
  cover: "tsUnknown",
  qualityVerified: true,
  overview: {
    hook: bi(
      `The type any switches TypeScript off for a value. The type unknown is the safe alternative: a value can be anything, but you must prove what it is with checks before reading a property or calling a method. Strict mode is the compiler setting that turns these gaps into visible errors.`,
      `النوع any يوقف TypeScript عن العمل على قيمة ما. أما النوع unknown فهو البديل الآمن: يمكن أن تكون القيمة أي شيء لكن عليك إثبات ما هي بفحوص قبل قراءة خاصية أو استدعاء دالة. والوضع الصارم هو إعداد المترجم الذي يحوّل هذه الثغرات إلى أخطاء ظاهرة.`,
    ),
    why: bi(
      `Values from JSON.parse, fetch responses, AsyncStorage, route params and catch blocks arrive without type guarantees at runtime. Using any, blind as assertions or @ts-ignore makes the compiler silent but moves the crash to production. unknown forces you to narrow values with typeof, Array.isArray, instanceof, in checks or custom type predicates, and strict mode adds strictNullChecks, noImplicitAny and related checks that catch missing fields and undefined access before the app ships.`,
      `تصل القيم من JSON.parse واستجابات fetch وAsyncStorage ومعاملات المسارات وكتل catch دون ضمانات أنواع وقت التشغيل. واستخدام any أو تأكيدات as العمياء أو @ts-ignore يجعل المترجم صامتاً لكنه ينقل الانهيار إلى الإنتاج. أما unknown فيجبرك على تضييق القيم بـ typeof وArray.isArray وinstanceof وفحوص in أو محمولات أنواع مخصصة ويضيف الوضع الصارم strictNullChecks وnoImplicitAny وفحوصاً ذات صلة تكتشف الحقول المفقودة والوصول إلى undefined قبل شحن التطبيق.`,
    ),
    useCases: [
      {
        title: bi("Parsing API and stored JSON", "تحليل JSON القادم من API والتخزين"),
        detail: bi(
          "Type parsed JSON as unknown immediately, then narrow with guards before treating it as a Task or Order.",
          "هيكل JSON المحلل كـ unknown فوراً ثم ضيّقه بحرّاس قبل معاملته كمهمة Task أو طلب Order.",
        ),
      },
      {
        title: bi("Handling catch errors", "معالجة أخطاء catch"),
        detail: bi(
          "Under useUnknownInCatchVariables the catch variable is unknown, so check error instanceof Error before reading error.message.",
          "تحت useUnknownInCatchVariables يكون متغير catch من نوع unknown لذا افحص error instanceof Error قبل قراءة error.message.",
        ),
      },
      {
        title: bi("Enabling strict checks in a project", "تفعيل الفحوص الصارمة في مشروع"),
        detail: bi(
          "Set strict: true in tsconfig.json or run npx tsc --noEmit --strict file.ts to expose implicit any, unsafe null access and unknown operations early.",
          "اضبط strict: true في tsconfig.json أو شغّل npx tsc --noEmit --strict file.ts لكشف any الضمني والوصول غير الآمن لـ null وعمليات unknown مبكراً.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can write functions with typed parameters and return types.",
        "تستطيع كتابة دوال بمعطيات وأنواع إعادة مهيكلة.",
      ),
      bi(
        "You can write a type guard using typeof for primitive union narrowing.",
        "تستطيع كتابة حارس نوع باستخدام typeof لتضييق اتحاد القيم الأولية.",
      ),
    ],
    objectives: [
      bi(
        "Explain why unknown is safer than any and which operations the compiler allows on unknown.",
        "اشرح لماذا يكون unknown أكثر أماناً من any وأي العمليات يسمح بها المترجم على unknown.",
      ),
      bi(
        "Narrow unknown values with typeof, Array.isArray, instanceof, in checks and custom type predicates.",
        "ضيِّق قيم unknown باستخدام typeof وArray.isArray وinstanceof وفحوص in ومحمولات أنواع مخصصة.",
      ),
      bi(
        "Enable strict mode, read its error codes and fix them without any, @ts-ignore or unsafe non-null assertions.",
        "فعّل الوضع الصارم واقرأ رموز أخطائه وأصلحها دون any أو @ts-ignore أو تأكيدات عدم null غير الآمنة.",
      ),
    ],
    outcomes: [
      bi(
        "You can write a formatUnknown(value: unknown) function that handles strings, numbers, arrays, dates, objects and null safely.",
        "تستطيع كتابة الدالة formatUnknown(value: unknown) التي تعالج النصوص والأعداد والمصفوفات والتواريخ والكائنات وnull بأمان.",
      ),
      bi(
        "You can write isTask(value: unknown): value is Task and use it after JSON.parse to avoid crashes.",
        "تستطيع كتابة isTask(value: unknown): value is Task واستخدامها بعد JSON.parse لتجنب الانهيارات.",
      ),
      bi(
        "You can run npx tsc --noEmit --strict and fix TS7006, TS18046, TS18048 and TS2322 errors correctly.",
        "تستطيع تشغيل npx tsc --noEmit --strict وإصلاح أخطاء TS7006 وTS18046 وTS18048 وTS2322 بشكل صحيح.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `TypeScript's type system only exists while compiling. At runtime any value can arrive from JSON, storage, a network response or a thrown error. The unknown type and strict compiler options are how TypeScript helps you handle that reality without lying to the compiler.`,
      `لا يوجد نظام أنواع TypeScript إلا أثناء الترجمة. ووقت التشغيل يمكن أن تصل أي قيمة من JSON أو التخزين أو استجابة شبكة أو خطأ مرمي. والنوع unknown وخيارات المترجم الصارمة هما طريقة مساعدة TypeScript لك على التعامل مع هذه الحقيقة دون الكذب على المترجم.`,
    ),
    sections: [
      {
        id: "any-vs-unknown",
        heading: bi("any disables checking; unknown requires proof", "any يعطّل الفحص وunknown يطلب الإثبات"),
        body: [
          bi(
            `A value typed any can be read, called, indexed and assigned to anything with no diagnostics, and the any-ness spreads to whatever it touches. That is occasionally useful while migrating old JavaScript, but in normal app code it removes the safety TypeScript exists to provide. A typo on an any value compiles and fails at runtime.`,
            `يمكن قراءة القيمة من نوع any واستدعاؤها وفهرستها وإسنادها إلى أي شيء دون تشخيصات وتنتشر خاصية any إلى كل ما تلمسه. وقد يكون ذلك مفيداً أحياناً أثناء ترحيل JavaScript القديم لكنه في كود التطبيق العادي يزيل الأمان الذي وُجد TypeScript لتوفيره. فالخطأ المطبعي على قيمة any يُترجم ويفشل وقت التشغيل.`,
          ),
          bi(
            `A value typed unknown accepts any value on assignment, just like any, but allows almost no operations until you narrow it. You can compare it, check typeof or instanceof, pass it to a type predicate or assert its type; you cannot read a property, call it or do arithmetic on it directly. Under strict mode, JSON.parse should be treated as returning unknown by assigning the result to a const annotated unknown, and catch variables are unknown when useUnknownInCatchVariables is on.`,
            `تقبل القيمة من نوع unknown أي قيمة عند الإسناد مثل any تماماً لكنها لا تسمح بأي عملية تقريباً حتى تضيّقها. فيمكنك مقارنتها أو فحص typeof أو instanceof أو تمريرها إلى محمول نوع أو تأكيد نوعها؛ لكن لا تستطيع قراءة خاصية منها ولا استدعاءها ولا إجراء حساب عليها مباشرةً. وتحت الوضع الصارم يجب معاملة JSON.parse كأنه يعيد unknown بإسناد الناتج إلى ثابت موسوم unknown كما تكون متغيرات catch من نوع unknown عند تفعيل useUnknownInCatchVariables.`,
          ),
        ],
        code: [
          {
            label: "any versus unknown",
            language: "ts",
            code: `let unchecked: any = "hello";
console.log(unchecked.toUpperCase()); // HELLO (no check)
// unchecked.notThere(); // compiles, throws TypeError at runtime

let safe: unknown = "hello";
// safe.toUpperCase();
// TS18046: 'safe' is of type 'unknown'.

if (typeof safe === "string") {
  console.log(safe.toUpperCase()); // HELLO (narrowed to string)
}

const parsed: unknown = JSON.parse('{"id":7,"title":"Tea"}');
console.log(typeof parsed); // object (still unknown; narrow before use)`,
          },
        ],
      },
      {
        id: "narrowing-unknown",
        heading: bi("Narrowing unknown safely", "تضييق unknown بأمان"),
        body: [
          bi(
            `Narrow unknown step by step with checks the compiler understands: typeof for strings, numbers, booleans, undefined, functions and bigint; value === null for null because typeof null is "object"; Array.isArray for arrays; instanceof for Date, Error and other classes; and the in operator to test for a property key. Each branch narrows the type inside it, so later property access is safe without assertions.`,
            `ضيّق unknown خطوة بخطوة بفحوص يفهمها المترجم: typeof للنصوص والأعداد والقيم المنطقية وundefined والدوال وbigint؛ وvalue === null لـ null لأن typeof null تساوي "object"؛ وArray.isArray للمصفوفات؛ وinstanceof لـ Date وError والأصناف الأخرى؛ ومعامل in لفحص وجود مفتاح خاصية. ويضيّق كل فرع النوع بداخله فيصبح الوصول اللاحق للخصائص آمناً دون تأكيدات.`,
          ),
          bi(
            `For object payloads, write a small helper such as isRecord(value): value is Record<string, unknown> and build domain guards on top of it, for example isTask returning true only when id and title are strings and done is a boolean. A type predicate's return annotation value is Task tells TypeScript the narrowed type whenever the function returns true. Keep guards honest: validate every field you later rely on, because a lying predicate is no safer than an assertion.`,
            `لحمولات الكائنات اكتب مساعداً صغيراً مثل isRecord(value): value is Record<string, unknown> وابنِ حرّاس المجال فوقه مثلاً isTask الذي يعيد true فقط عندما يكون id وtitle نصين وdone قيمة منطقية. وتخبر كتابة الإعادة في محمول النوع value is Task المترجم بالنوع المضيّق كلما أعادت الدالة true. وأبقِ الحرّاس صادقين: تحقق من كل حقل ستعتمد عليه لاحقاً لأن المحمول الكاذب ليس أكثر أماناً من التأكيد.`,
          ),
        ],
        code: [
          {
            label: "Type guards for untrusted data",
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

function parseTask(text: string): Task | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  return isTask(parsed) ? parsed : null;
}

console.log(parseTask('{"id":"t1","title":"Tea","done":false}')); // { id: 't1', title: 'Tea', done: false }
console.log(parseTask('{"id":"t1","done":false}')); // null
console.log(parseTask("{broken")); // null`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Assertions are not validation", "التأكيدات ليست تحققاً"),
          body: bi(
            "Writing value as Task or task.title! only silences the compiler; it performs no runtime check. Use assertions only when you have already proved the type, and prefer a predicate that returns a boolean you can branch on.",
            "كتابة value as Task أو task.title! تُسكت المترجم فقط ولا تجري أي فحص وقت التشغيل. استخدم التأكيدات فقط عندما تكون قد أثبت النوع فعلاً وفضّل محمولاً يعيد قيمة منطقية يمكنك التفرع عليها.",
          ),
        },
      },
      {
        id: "strict-mode",
        heading: bi("Strict mode and the checks it enables", "الوضع الصارم والفحوص التي يفعّلها"),
        body: [
          bi(
            `Setting "strict": true in tsconfig.json turns on a family of checks. noImplicitAny rejects parameters and variables whose type cannot be inferred (TS7006). strictNullChecks stops null and undefined from being assigned to unrelated types and requires narrowing optional values (TS18048). strictPropertyInitialization requires class fields to be assigned in the constructor (TS2564), strictFunctionTypes checks callback parameter types more carefully and useUnknownInCatchVariables makes catch variables unknown.`,
            `تفعيل "strict": true في tsconfig.json يشغّل عائلة من الفحوص. يرفض noImplicitAny المعطيات والمتغيرات التي يتعذر استنتاج نوعها (TS7006). ويمنع strictNullChecks إسناد null وundefined إلى أنواع غير ذات صلة ويطلب تضييق القيم الاختيارية (TS18048). ويطلب strictPropertyInitialization إسناد حقول الأصناف في الباني (TS2564) ويفحص strictFunctionTypes أنواع معطيات الاستدعاءات بدقة أكبر ويجعل useUnknownInCatchVariables متغيرات catch من نوع unknown.`,
          ),
          bi(
            `Two extra flags are not part of strict but are worth enabling in new code: noUncheckedIndexedAccess makes array and record indexing add undefined, and exactOptionalPropertyTypes separates a missing optional property from one explicitly set to undefined. For a quick check without editing config run npx tsc --noEmit --strict file.ts in Command Prompt. Migrate existing code by enabling strict in new folders first, fixing errors in small batches and never silencing them with any, @ts-ignore or @ts-nocheck.`,
            `ثمة علامتان إضافيتان ليستا جزءاً من strict لكن يستحق تفعيلهما في الكود الجديد: تضيف noUncheckedIndexedAccess القيمة undefined عند فهرسة المصفوفات والسجلات وتفصل exactOptionalPropertyTypes الخاصة الاختيارية الغائبة عن تلك المضبوطة صراحةً على undefined. وللفحص السريع دون تعديل الإعداد شغّل npx tsc --noEmit --strict file.ts في Command Prompt. ورحّل الكود الموجود بتفعيل strict في المجلدات الجديدة أولاً وإصلاح الأخطاء دفعات صغيرة وعدم إسكاتها أبداً بـ any أو @ts-ignore أو @ts-nocheck.`,
          ),
        ],
        code: [
          {
            label: "tsconfig.json with strict checking",
            language: "json",
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noEmit": true
  },
  "include": ["src"]
}`,
          },
          {
            label: "Errors strict mode catches",
            language: "ts",
            code: `// TS7006: Parameter 'n' implicitly has an 'any' type.
// function double(n) { return n * 2; }
function double(n: number): number { return n * 2; }

interface Task {
  id: string;
  dueDate?: Date;
}
function dueLabel(task: Task): string {
  // TS18048: 'task.dueDate' is possibly 'undefined'.
  // return task.dueDate.toISOString();
  return task.dueDate ? task.dueDate.toISOString() : "none";
}

let maybeName: string | undefined;
// TS2322: Type 'undefined' is not assignable to type 'string'.
// const displayName: string = maybeName;
const displayName: string = maybeName ?? "Guest";

console.log(double(4), displayName); // 8 Guest`,
          },
        ],
        table: {
          caption: bi(
            "What strict mode protects against",
            "ما يحمي منه الوضع الصارم",
          ),
          headers: [
            bi("Flag", "العلامة"),
            bi("What it catches", "ما تكتشفه"),
            bi("Typical error", "خطأ نموذجي"),
          ],
          rows: [
            [
              bi("noImplicitAny", "noImplicitAny"),
              bi("parameters or variables with no inferable type", "معطيات أو متغيرات بلا نوع قابل للاستنتاج"),
              bi("TS7006", "TS7006"),
            ],
            [
              bi("strictNullChecks", "strictNullChecks"),
              bi("using possibly null or undefined values without narrowing", "استخدام قيم قد تكون null أو undefined دون تضييق"),
              bi("TS18048 / TS2322", "TS18048 / TS2322"),
            ],
            [
              bi("strictPropertyInitialization", "strictPropertyInitialization"),
              bi("class fields not assigned in the constructor", "حقول صنف غير مسندة في الباني"),
              bi("TS2564", "TS2564"),
            ],
            [
              bi("strictFunctionTypes", "strictFunctionTypes"),
              bi("incompatible callback parameter types", "أنواع معطيات استدعاء غير متوافقة"),
              bi("TS2322", "TS2322"),
            ],
            [
              bi("useUnknownInCatchVariables", "useUnknownInCatchVariables"),
              bi("reading properties of a catch variable without narrowing", "قراءة خصائص متغير catch دون تضييق"),
              bi("TS18046", "TS18046"),
            ],
          ],
        },
      },
      {
        id: "guards-in-practice",
        heading: bi("Type predicates and assertion functions in practice", "محمولات الأنواع ودوال التأكيد عملياً"),
        body: [
          bi(
            `A user-defined type guard is a function whose return type is a type predicate such as value is Task. When the function returns true, TypeScript narrows the argument inside the if branch. Predicates compose naturally with standard checks: isRecord verifies a non-null, non-array object and isTask builds on it with typeof checks for each required field. This keeps parsing logic in one reusable function instead of repeating casts everywhere.`,
            `حارس النوع المعرّف من المستخدم دالة نوع إعادتها محمول نوع مثل value is Task. وعندما تعيد الدالة true يضيّق TypeScript المعطى داخل فرع if. وتتركب المحمولات طبيعياً مع الفحوص القياسية: يتحقق isRecord من كائن غير null وغير مصفوفة ويبني isTask عليه بفحوص typeof لكل حقل مطلوب. ويُبقي ذلك منطق التحليل في دالة واحدة قابلة لإعادة الاستخدام بدلاً من تكرار التحويلات في كل مكان.`,
          ),
          bi(
            `An assertion function returns asserts value is Task; it throws when the check fails and from then on TypeScript treats the argument as Task. Assertion functions must have an explicit type annotation and are useful at the top of a handler where invalid input should abort the operation. Use them for internal invariants with a clear error message, and use boolean predicates when the caller must handle invalid input gracefully.`,
            `دالة التأكيد نوع إعادتها asserts value is Task؛ فهي ترمي خطأً عند فشل الفحص وبعدها يعامل TypeScript المعطى كـ Task. ويجب أن تملك دوال التأكيد تعليق نوع صريحاً وتفيد في أعلى المعالج حيث يجب أن يوقف المدخل غير الصالح العملية. استخدمها للثوابت الداخلية برسالة خطأ واضحة واستخدم المحمولات المنطقية عندما يجب على المستدعي معالجة المدخل غير الصالح بلطف.`,
          ),
        ],
        code: [
          {
            label: "Parsing safely and handling unknown errors",
            language: "ts",
            code: `interface Config {
  retries: number;
  endpoint: string;
}

function isConfig(value: unknown): value is Config {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as Record<string, unknown>).retries === "number" &&
    typeof (value as Record<string, unknown>).endpoint === "string"
  );
}

function assertConfig(value: unknown): asserts value is Config {
  if (!isConfig(value)) throw new Error("Invalid config payload");
}

function parseConfig(raw: string): Config {
  try {
    const parsed: unknown = JSON.parse(raw);
    assertConfig(parsed);
    return parsed;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error("Could not parse config: " + message);
  }
}

const config = parseConfig('{"retries":3,"endpoint":"/api"}');
console.log(config.endpoint, config.retries); // /api 3
try {
  parseConfig("{broken");
} catch (error) {
  console.log(error instanceof Error ? error.message : String(error)); // Could not parse config: ...
}`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Airport security for values", "أمن المطار للقيم"),
      body: bi(
        `any is a VIP pass that lets any bag onto the plane with no inspection. unknown is a sealed bag: it can arrive from anywhere, but before you use what is inside you must open it and inspect it with typeof, Array.isArray, instanceof, in checks or a guard like isTask. Strict mode is the security policy that makes undeclared values and possibly missing contents stop at the gate instead of crashing inside the cabin.`,
        `any تصريح مرور مميز يسمح لأي حقيبة بالصعود إلى الطائرة دون تفتيش. أما unknown فهي حقيبة مختومة يمكن أن تصل من أي مكان لكن قبل استخدام ما بداخلها يجب فتحها وتفتيشها بـ typeof أو Array.isArray أو instanceof أو فحوص in أو حارس مثل isTask. والوضع الصارم هو سياسة الأمن التي توقف القيم غير المعلنة والمحتويات المفقودة المحتملة عند البوابة بدلاً من انهيارها داخل المقصورة.`,
      ),
    },
    check: {
      prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `function label(value: unknown): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(1);
  return "other";
}
console.log(label("ok"), label(2), label(null));`,
      },
      options: [
        {
          text: bi("OK 2.0 other", "OK 2.0 other"),
          correct: true,
          feedback: bi(
            "Correct. typeof narrows the unknown parameter to string then number; null falls through to the fallback and never reaches a property access.",
            "صحيح. يضيّق typeof معطى unknown إلى نص ثم عدد ويمر null إلى البديل ولا يصل أبداً إلى الوصول لخاصية.",
          ),
        },
        {
          text: bi("ok 2 other", "ok 2 other"),
          feedback: bi(
            "Incorrect. toUpperCase returns OK and toFixed(1) produces 2.0.",
            "غير صحيح. تعيد toUpperCase القيمة OK وتنتج toFixed(1) القيمة 2.0.",
          ),
        },
        {
          text: bi("TypeError at compile time on value.toUpperCase()", "خطأ TypeError وقت الترجمة على value.toUpperCase()"),
          feedback: bi(
            "Incorrect. Inside the typeof value === \"string\" branch, value is narrowed to string so the call is valid.",
            "غير صحيح. داخل فرع typeof value === \"string\" يُضيّق value إلى نص لذا يكون الاستدعاء صالحاً.",
          ),
        },
        {
          text: bi("It throws at runtime when label(null) runs", "يرمي خطأً وقت التشغيل عند تشغيل label(null)"),
          feedback: bi(
            "Incorrect. null fails both typeof checks and returns other safely.",
            "غير صحيح. يفشل null في فحصي typeof ويعيد other بأمان.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the strict narrowing lab on the right, then create small TypeScript files in Command Prompt and check each one with npx tsc --noEmit --strict before running it with node.",
      "استخدم مختبر التضييق الصارم على اليمين ثم أنشئ ملفات TypeScript صغيرة في Command Prompt وافحص كلاً منها بـ npx tsc --noEmit --strict قبل تشغيله بـ node.",
    ),
    steps: [
      {
        id: "strict-step",
        title: bi("Enable strict checking and read the first errors", "فعّل الفحص الصارم واقرأ أول الأخطاء"),
        goal: bi(
          "See noImplicitAny, strictNullChecks and unknown catch errors appear when strict mode is on.",
          "شاهد أخطاء noImplicitAny وstrictNullChecks وcatch من نوع unknown تظهر عند تفعيل الوضع الصارم.",
        ),
        explanation: [
          bi(
            "Create strict.ts with an untyped double function, a string variable assigned a possibly undefined value and a catch block reading error.message. Run npx tsc --noEmit --strict strict.ts and record the error codes. Then add parameter and return types, a ?? default and an error instanceof Error check.",
            "أنشئ strict.ts فيه دالة double بلا أنواع ومتغير نصي يُسند إليه احتمال undefined وكتلة catch تقرأ error.message. شغّل npx tsc --noEmit --strict strict.ts وسجّل رموز الأخطاء. ثم أضف أنواع المعطيات والإعادة وقيمة افتراضية ?? وفحص error instanceof Error.",
          ),
        ],
        code: [
          {
            label: "strict.ts (fixed)",
            language: "ts",
            code: `function double(n: number): number {
  return n * 2;
}

let maybeName: string | undefined;
const displayName: string = maybeName ?? "Guest";

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

try {
  JSON.parse("{broken");
} catch (error) {
  console.log(errorMessage(error));
}

console.log(double(4), displayName); // 8 Guest`,
          },
        ],
        expected: bi(
          "The untyped version reports TS7006, TS2322 and TS18046 under strict; the fixed file compiles with zero errors and prints the JSON parse message followed by 8 Guest.",
          "تبلغ النسخة غير المهيكلة عن TS7006 وTS2322 وTS18046 تحت الوضع الصارم؛ ويُترجم الملف المصلح بصفر أخطاء ويطبع رسالة تحليل JSON ثم 8 Guest.",
        ),
        verify: bi(
          "Run the strict command before and after fixing. Confirm that JSON.parse returns any in the lib types but the fix never relies on that any without narrowing.",
          "شغّل الأمر الصارم قبل الإصلاح وبعده. وتأكد من أن JSON.parse يعيد any في تعريفات المكتبة لكن الإصلاح لا يعتمد على ذلك any دون تضييق.",
        ),
      },
      {
        id: "unknown-step",
        title: bi("Narrow unknown values step by step", "ضيّق قيم unknown خطوة بخطوة"),
        goal: bi(
          "Write describe(value: unknown) covering strings, numbers, booleans, null, undefined, arrays, dates, objects and functions.",
          "اكتب describe(value: unknown) تغطي النصوص والأعداد والقيم المنطقية وnull وundefined والمصفوفات والتواريخ والكائنات والدوال.",
        ),
        explanation: [
          bi(
            "Create describe.ts with function describe(value: unknown): string. Check string, number, boolean, null and undefined before the object checks. For objects use Array.isArray, instanceof Date and finally Object.keys(value).length. Compile strictly and run with several test values.",
            "أنشئ describe.ts فيه function describe(value: unknown): string. افحص string وnumber وboolean وnull وundefined قبل فحوص الكائنات. وللكائنات استخدم Array.isArray وinstanceof Date وأخيراً Object.keys(value).length. وترجم بشكل صارم وشغّل بعدة قيم اختبار.",
          ),
        ],
        code: [
          {
            label: "describe.ts",
            language: "ts",
            code: `function describe(value: unknown): string {
  if (typeof value === "string") return "string(" + value.length + ")";
  if (typeof value === "number") return "number(" + value.toFixed(1) + ")";
  if (typeof value === "boolean") return "boolean(" + value + ")";
  if (typeof value === "function") return "function";
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (Array.isArray(value)) return "array(" + value.length + ")";
  if (value instanceof Date) return "date(" + value.toISOString().slice(0, 10) + ")";
  if (typeof value === "object") return "object(" + Object.keys(value).length + " keys)";
  return "other";
}

console.log(describe("hi")); // string(2)
console.log(describe(2)); // number(2.0)
console.log(describe([1, 2, 3])); // array(3)
console.log(describe(null)); // null
console.log(describe(new Date("2026-01-15T00:00:00Z"))); // date(2026-01-15)
console.log(describe({ a: 1, b: 2 })); // object(2 keys)`,
          },
        ],
        expected: bi(
          "The file compiles strictly and prints string(2), number(2.0), array(3), null, date(2026-01-15) and object(2 keys).",
          "يُترجم الملف بشكل صارم ويطبع string(2) وnumber(2.0) وarray(3) وnull وdate(2026-01-15) وobject(2 keys).",
        ),
        verify: bi(
          "Add describe(undefined), describe(true) and describe(() => 1), rerun, and confirm no error is reported by tsc or thrown by node.",
          "أضف describe(undefined) وdescribe(true) وdescribe(() => 1) وأعد التشغيل وتأكد من عدم وجود خطأ من tsc أو رمي من node.",
        ),
      },
      {
        id: "guard-step",
        title: bi("Parse JSON safely with a Task type guard", "حلّل JSON بأمان بحارس نوع Task"),
        goal: bi(
          "Write isRecord and isTask predicates, parse untrusted JSON as unknown and return Task or null without assertions.",
          "اكتب محمولي isRecord وisTask وحلّل JSON غير الموثوق كـ unknown وأعد Task أو null دون تأكيدات.",
        ),
        explanation: [
          bi(
            "Create guard.ts with interface Task and a TaskPriority. Implement isRecord and isTask. Then parseTask(text) assigns JSON.parse to a const typed unknown, catches SyntaxError and returns the value only when isTask is true. Test valid, missing-field, wrong-type, array, null and malformed strings.",
            "أنشئ guard.ts فيه interface Task وTaskPriority. ونفّذ isRecord وisTask. ثم parseTask(text) تسند JSON.parse إلى ثابت من نوع unknown وتلتقط SyntaxError وتعيد القيمة فقط عندما تكون isTask صحيحة. واختبر نصاً صالحاً وآخر بحقل مفقود وآخر بنوع خاطئ ومصفوفة وnull ونصاً تالفاً.",
          ),
        ],
        code: [
          {
            label: "guard.ts",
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

function parseTask(text: string): Task | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  return isTask(parsed) ? parsed : null;
}

console.log(parseTask('{"id":"t1","title":"Learn unknown","done":false}'));
console.log(parseTask('{"id":"t1","done":false}')); // null
console.log(parseTask('{"id":"t1","title":123,"done":false}')); // null
console.log(parseTask("[1,2,3]")); // null
console.log(parseTask("null")); // null
console.log(parseTask("{broken")); // null`,
          },
        ],
        expected: bi(
          "Only the valid payload returns a Task object with title Learn unknown; missing title, numeric title, array, null and malformed text all return null without throwing.",
          "تعيد الحمولة الصالحة فقط كائن Task بعنوان Learn unknown بينما يعيد العنوان المفقود والعنوان الرقمي والمصفوفة وnull والنص التالف القيمة null دون رمي.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict guard.ts and node guard.ts; then try reading title without the guard and confirm TS18046 appears.",
          "شغّل npx tsc --noEmit --strict guard.ts وnode guard.ts ثم جرّب قراءة title دون الحارس وتأكد من ظهور TS18046.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS18046: 'data' is of type 'unknown'.",
              "TS18046: 'data' is of type 'unknown'.",
            ),
            fix: bi(
              "Narrow data with typeof, Array.isArray, isRecord or a domain guard such as isTask before reading properties or calling methods.",
              "ضيّق data بـ typeof أو Array.isArray أو isRecord أو حارس مجال مثل isTask قبل قراءة الخصائص أو استدعاء الدوال.",
            ),
          },
        ],
      },
      {
        id: "assert-step",
        title: bi("Use an assertion function and handle unknown errors", "استخدم دالة تأكيد وعالج أخطاء unknown"),
        goal: bi(
          "Write assertConfig(value: unknown): asserts value is Config and throw readable errors for invalid payloads.",
          "اكتب assertConfig(value: unknown): asserts value is Config وارمِ أخطاء مقروءة للحمولات غير الصالحة.",
        ),
        explanation: [
          bi(
            "Create config.ts with interface Config and isConfig. Add assertConfig using an explicit asserts return type. In parseConfig try JSON.parse into an unknown variable, call assertConfig and return the narrowed value; catch unknown errors and rethrow a new Error with a readable message.",
            "أنشئ config.ts فيه interface Config وisConfig. أضف assertConfig بنوع إعادة asserts صريح. وفي parseConfig حاول JSON.parse إلى متغير unknown واستدعِ assertConfig وأعد القيمة المضيّقة؛ والتقط أخطاء unknown وأعد رمي Error جديد برسالة مقروءة.",
          ),
        ],
        code: [
          {
            label: "config.ts",
            language: "ts",
            code: `interface Config {
  retries: number;
  endpoint: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isConfig(value: unknown): value is Config {
  return (
    isRecord(value) &&
    typeof value.retries === "number" &&
    typeof value.endpoint === "string"
  );
}

function assertConfig(value: unknown): asserts value is Config {
  if (!isConfig(value)) throw new Error("Invalid config payload");
}

function parseConfig(raw: string): Config {
  try {
    const parsed: unknown = JSON.parse(raw);
    assertConfig(parsed);
    return parsed;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error("Could not parse config: " + message);
  }
}

console.log(parseConfig('{"retries":3,"endpoint":"/api"}')); // { retries: 3, endpoint: '/api' }
for (const raw of ['{"retries":"3","endpoint":"/api"}', "{broken"]) {
  try {
    parseConfig(raw);
  } catch (error) {
    console.log(error instanceof Error ? error.message : String(error));
  }
}`,
          },
        ],
        expected: bi(
          "The valid payload prints { retries: 3, endpoint: '/api' }; the wrong retries type prints Could not parse config: Invalid config payload and the broken JSON prints a Could not parse config message with the parse error.",
          "تطبع الحمولة الصالحة { retries: 3, endpoint: '/api' } ويطبع نوع retries الخاطئ Could not parse config: Invalid config payload ويطبع JSON التالف رسالة Could not parse config تتضمن خطأ التحليل.",
        ),
        verify: bi(
          "Run the strict check and node; then comment out the explicit return type on assertConfig and confirm TypeScript reports that assertion functions require an explicit type annotation.",
          "شغّل الفحص الصارم وnode ثم علّق نوع الإعادة الصريح على assertConfig وتأكد من أن TypeScript يبلّغ أن دوال التأكيد تتطلب تعليق نوع صريحاً.",
        ),
      },
    ],
    finalResult: bi(
      "You can keep untrusted values as unknown, narrow them with honest guards, handle unknown errors and enable strict mode so implicit any and unsafe null access fail at compile time instead of crashing users.",
      "تستطيع إبقاء القيم غير الموثوقة كـ unknown وتضييقها بحرّاس صادقين ومعالجة أخطاء unknown وتفعيل الوضع الصارم لتفشل any الضمني والوصول غير الآمن لـ null وقت الترجمة بدلاً من انهيار المستخدمين.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These four shortcuts either silence the compiler or misuse narrowing, so unsafe values reach production despite strict mode.",
      "تُسكت هذه الاختصارات الأربعة المترجم أو تسيء استخدام التضييق فتصل القيم غير الآمنة إلى الإنتاج رغم الوضع الصارم.",
    ),
    items: [
      {
        id: "any-silences",
        title: bi("Typing untrusted data as any to silence errors", "هيكلة البيانات غير الموثوقة كـ any لإسكات الأخطاء"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function printTitle(payload: any): string {
  return payload.task.title.toUpperCase();
}

printTitle({}); // compiles, throws at runtime:
// TypeError: Cannot read properties of undefined (reading 'title')`,
        },
        why: bi(
          "any accepts property access and calls without checks, and it hides the risk from every caller. A missing task or title becomes a runtime TypeError instead of a compile-time error, and strict mode cannot help because any opts out of checking.",
          "يقبل any الوصول للخصائص والاستدعاءات دون فحوص ويخفي الخطر عن كل مستدعٍ. ويصبح task أو title المفقود خطأ TypeError وقت التشغيل بدلاً من خطأ وقت الترجمة ولا يستطيع الوضع الصارم المساعدة لأن any يخرج من الفحص.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'title')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface TaskPayload {
  task: { title: string };
}

function isTaskPayload(value: unknown): value is TaskPayload {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  const task = record.task;
  return (
    typeof task === "object" &&
    task !== null &&
    typeof (task as Record<string, unknown>).title === "string"
  );
}

function printTitle(payload: unknown): string {
  if (!isTaskPayload(payload)) return "No task title";
  return payload.task.title.toUpperCase();
}
console.log(printTitle({})); // No task title`,
        },
        fixExplanation: bi(
          "Accept unknown at the boundary, check the shape with a predicate and handle the invalid branch explicitly instead of trusting an any value.",
          "اقبل unknown عند الحد وافحص الشكل بمحمول وتعالج الفرع غير الصالح صراحةً بدلاً من الثقة بقيمة any.",
        ),
      },
      {
        id: "typeof-object-trap",
        title: bi("Using typeof object as an array or null check", "استخدام typeof object كفحص للمصفوفة أو null"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function countItems(value: unknown): number {
  if (typeof value === "object") {
    return value.length;
    // TS2339: Property 'length' does not exist on type 'object'.
  }
  return 0;
}

console.log(countItems(null));  // null also passes typeof === "object"
console.log(countItems({ length: 99 })); // 99: a plain object pretending to be an array`,
        },
        why: bi(
          "typeof null is object and plain objects are not arrays. Checking typeof value === \"object\" narrows unknown to object | null, which has no length property and still includes null and non-array objects.",
          "قيمة typeof null هي object والكائنات العادية ليست مصفوفات. فحص typeof value === \"object\" يضيّق unknown إلى object | null الذي لا يملك خاصية length وما زال يشمل null والكائنات غير المصفوفة.",
        ),
        error: "TS2339: Property 'length' does not exist on type 'object'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function countItems(value: unknown): number {
  return Array.isArray(value) ? value.length : 0;
}

console.log(countItems([1, 2, 3])); // 3
console.log(countItems(null)); // 0
console.log(countItems({ length: 99 })); // 0`,
        },
        fixExplanation: bi(
          "Use Array.isArray for arrays and an explicit value !== null check before treating an object as a record. Each guard proves one fact the compiler can use.",
          "استخدم Array.isArray للمصفوفات وفحص value !== null الصريح قبل معاملة الكائن كسجل. وكل حارس يثبت حقيقة واحدة يستطيع المترجم استخدامها.",
        ),
      },
      {
        id: "unsafe-assertion",
        title: bi("Casting untrusted JSON with as Task", "تحويل JSON غير الموثوق بـ as Task"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
}

function load(raw: string): Task {
  return JSON.parse(raw) as Task; // no runtime check
}

const task = load('{"id":"t1"}');
console.log(task.title.toUpperCase());
// compiles, throws TypeError at runtime because title is undefined`,
        },
        why: bi(
          "as Task is a compile-time promise that has no effect on the JavaScript output. If the JSON lacks title or has the wrong type, the cast still succeeds and the failure happens later at the property access, often far from the parse site.",
          "as Task وعد وقت الترجمة بلا أثر على مخرجات JavaScript. وإذا كان JSON يفتقر إلى title أو نوعه خاطئ ينجح التحويل رغم ذلك ويحدث الفشل لاحقاً عند الوصول للخاصية وغالباً بعيداً عن مكان التحليل.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'toUpperCase')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "string" && typeof record.title === "string";
}

function load(raw: string): Task | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  return isTask(parsed) ? parsed : null;
}

const task = load('{"id":"t1"}');
console.log(task ? task.title.toUpperCase() : "Invalid task"); // Invalid task`,
        },
        fixExplanation: bi(
          "An assertion is only safe after a check. Parse as unknown, validate with a predicate and return null or an error result for invalid input.",
          "التأكيد آمن فقط بعد الفحص. حلّل كـ unknown وتحقق بمحمول وأعد null أو نتيجة خطأ للمدخل غير الصالح.",
        ),
      },
      {
        id: "non-null-assertion",
        title: bi("Using ! on optional values instead of narrowing", "استخدام ! على القيم الاختيارية بدلاً من التضييق"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  dueDate?: Date;
}

function dueLabel(task: Task): string {
  return task.dueDate!.toISOString().slice(0, 10);
}
// TS compiles, but a task without dueDate throws at runtime:
// TypeError: Cannot read properties of undefined (reading 'toISOString')`,
        },
        why: bi(
          "The non-null assertion tells the compiler to ignore the possibility of undefined without checking anything. strictNullChecks is satisfied, yet every task without a deadline still crashes when dueLabel reads toISOString on undefined.",
          "يخبر تأكيد عدم القيمة null المترجم بتجاهل احتمال undefined دون فحص أي شيء. فيُرضى strictNullChecks لكن كل مهمة بلا موعد نهائي تظل تنهار عندما تقرأ dueLabel دالة toISOString على undefined.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'toISOString')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  dueDate?: Date;
}

function dueLabel(task: Task): string {
  if (!task.dueDate) return "No due date";
  return task.dueDate.toISOString().slice(0, 10);
}
// Or: return task.dueDate?.toISOString().slice(0, 10) ?? "No due date";`,
        },
        fixExplanation: bi(
          "Narrow optional values with an if guard, optional chaining or a default. Reserve ! for the rare case where an earlier check guarantees the value and a comment explains why.",
          "ضيّق القيم الاختيارية بفحص if أو التسلسل الاختياري أو قيمة افتراضية. واحتفظ بـ ! للحالة النادرة التي يضمن فيها فحص سابق القيمة ويشرح تعليق السبب.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write both tasks in scratch TypeScript files and verify them with npx tsc --noEmit --strict before running the valid code with node.",
      "اكتب المهمتين في ملفات TypeScript تجريبية وتحقق منهما بـ npx tsc --noEmit --strict قبل تشغيل الكود الصالح بـ node.",
    ),
    tasks: [
      {
        id: "narrow-unknown",
        kind: "code",
        title: bi("Narrow unknown values without unsafe assertions", "ضيّق قيم unknown دون تأكيدات غير آمنة"),
        instructions: [
          bi(
            "Write formatUnknown(value: unknown): string that describes strings with their length, finite numbers with one decimal, booleans, null, undefined, dates as ISO dates, arrays by length, plain objects by key count, functions and anything else as other.",
            "اكتب formatUnknown(value: unknown): string تصف النصوص بطولها والأعداد المنتهية بخانة عشرية واحدة والقيم المنطقية وnull وundefined والتواريخ كتواريخ ISO والمصفوفات بطولها والكائنات العادية بعدد مفاتيحها والدوال وأي شيء آخر كـ other.",
          ),
          bi(
            "Write isTaskPayload(value: unknown): value is Task with id, title, done and optional dueDate string; then parseTask(raw: string): Task | null using JSON.parse into an unknown variable and the guard. Test valid JSON, missing title, wrong types, null, array and malformed text. Do not use any, as Task or ! in the final code.",
            "اكتب isTaskPayload(value: unknown): value is Task فيها id وtitle وdone وdueDate نصي اختياري ثم parseTask(raw: string): Task | null باستخدام JSON.parse إلى متغير unknown والحارس. اختبر JSON صالحاً وعنواناً مفقوداً وأنواعاً خاطئة وnull ومصفوفة ونصاً تالفاً. ولا تستخدم any أو as Task أو ! في الكود النهائي.",
          ),
        ],
        hints: [
          bi(
            "Order matters: check null and arrays before generic object checks, and use Number.isFinite for numbers if you want to reject NaN and Infinity.",
            "الترتيب مهم: افحص null والمصفوفات قبل فحوص الكائنات العامة واستخدم Number.isFinite للأعداد إن أردت رفض NaN وInfinity.",
          ),
          bi(
            "For Task payloads check optional dueDate only when it is present: value.dueDate === undefined || typeof value.dueDate === \"string\".",
            "لحمولات Task افحص dueDate الاختياري فقط عند وجوده: value.dueDate === undefined || typeof value.dueDate === \"string\".",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  dueDate?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTaskPayload(value: unknown): value is Task {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.done === "boolean" &&
    (value.dueDate === undefined || typeof value.dueDate === "string")
  );
}

function formatUnknown(value: unknown): string {
  if (typeof value === "string") return "string(" + value.length + ")";
  if (typeof value === "number") return Number.isFinite(value) ? "number(" + value.toFixed(1) + ")" : "number(non-finite)";
  if (typeof value === "boolean") return "boolean(" + value + ")";
  if (typeof value === "function") return "function";
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? "date(invalid)" : "date(" + value.toISOString().slice(0, 10) + ")";
  if (Array.isArray(value)) return "array(" + value.length + ")";
  if (isRecord(value)) return "object(" + Object.keys(value).length + " keys)";
  return "other";
}

function parseTask(raw: string): Task | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  return isTaskPayload(parsed) ? parsed : null;
}

console.log(formatUnknown("hi"), formatUnknown(2.345), formatUnknown([1, 2]), formatUnknown(null));
// string(2) number(2.3) array(2) null
console.log(formatUnknown(new Date("2026-01-15T00:00:00Z")), formatUnknown({ a: 1 }));
// date(2026-01-15) object(1 keys)
console.log(parseTask('{"id":"t1","title":"Tea","done":false,"dueDate":"2026-01-20"}'));
// { id: 't1', title: 'Tea', done: false, dueDate: '2026-01-20' }
console.log(parseTask('{"id":"t1","done":false}')); // null
console.log(parseTask('{"id":"t1","title":7,"done":false}')); // null
console.log(parseTask("null")); // null
console.log(parseTask("[1,2]")); // null (array rejected)
console.log(parseTask("{broken")); // null`,
        },
        expected: bi(
          "formatUnknown describes each supported kind safely, and parseTask returns a Task only for the valid payload while missing title, numeric title, null, array and broken JSON all return null.",
          "يصف formatUnknown كل نوع مدعوم بأمان ويعيد parseTask مهمة فقط للحمولة الصالحة بينما يعيد العنوان المفقود والعنوان الرقمي وnull والمصفوفة وJSON التالف القيمة null.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict and node, confirm zero diagnostics and no any, as or non-null assertions in the final code.",
          "شغّل npx tsc --noEmit --strict وnode وتأكد من صفر تشخيصات ومن عدم وجود any أو as أو تأكيدات عدم null في الكود النهائي.",
        ),
      },
      {
        id: "strict-audit",
        kind: "code",
        title: bi("Fix every strict-mode error without disabling types", "أصلح كل أخطاء الوضع الصارم دون تعطيل الأنواع"),
        instructions: [
          bi(
            "Create audit.ts with these intentionally broken functions: function double(n) { return n * 2 }, function due(task: Task) { return task.dueDate.toISOString() }, function messageOf(error: unknown) { return error.message } and function parseTask(raw) returning JSON.parse(raw).title.toUpperCase().",
            "أنشئ audit.ts فيه هذه الدوال المعطوبة عمداً: function double(n) { return n * 2 } وfunction due(task: Task) { return task.dueDate.toISOString() } وfunction messageOf(error: unknown) { return error.message } وfunction parseTask(raw) تعيد JSON.parse(raw).title.toUpperCase().",
          ),
          bi(
            "Run npx tsc --noEmit --strict audit.ts and record each error code. Fix every function with proper types, null checks and runtime guards; do not use any, @ts-ignore or non-null assertions. Then test 5, a task without dueDate, a new Error and valid and invalid JSON.",
            "شغّل npx tsc --noEmit --strict audit.ts وسجّل كل رمز خطأ. أصلح كل دالة بأنواع مناسبة وفحوص null وحرّاس وقت تشغيل ولا تستخدم any أو @ts-ignore أو تأكيدات عدم null. ثم اختبر 5 ومهمة بلا dueDate وError جديد وJSON صالحاً وآخر غير صالح.",
          ),
        ],
        hints: [
          bi(
            "Annotate parameters and return types first; that often turns vague errors into specific ones you can fix.",
            "هيكل المعطيات وأنواع الإعادة أولاً؛ فذلك غالباً يحول الأخطاء الغامضة إلى أخطاء محددة يمكن إصلاحها.",
          ),
          bi(
            "Inside catch, error is unknown: check error instanceof Error before reading message. For dueDate use a guard or optional chaining.",
            "داخل catch تكون error من نوع unknown: افحص error instanceof Error قبل قراءة message. ولـ dueDate استخدم حارساً أو تسلسلاً اختيارياً.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  dueDate?: Date;
}

function double(n: number): number {
  return n * 2;
}

function due(task: Task): string | null {
  return task.dueDate ? task.dueDate.toISOString().slice(0, 10) : null;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseTitle(raw: string): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return "Invalid JSON";
  }
  if (isRecord(parsed) && typeof parsed.title === "string") {
    return parsed.title.toUpperCase();
  }
  return "Invalid payload";
}

console.log(double(5)); // 10
console.log(due({ id: "t1", title: "Tea", done: false })); // null
console.log(due({ id: "t2", title: "Tea", done: false, dueDate: new Date("2026-01-20T10:00:00Z") })); // 2026-01-20
console.log(messageOf(new Error("boom"))); // boom
console.log(messageOf("plain failure")); // plain failure
console.log(parseTitle('{"title":"learn strict"}')); // LEARN STRICT
console.log(parseTitle('{"name":"no title"}')); // Invalid payload
console.log(parseTitle("{broken")); // Invalid JSON`,
        },
        expected: bi(
          "Strict checking reports zero errors and the run prints 10, null, 2026-01-20, boom, plain failure, LEARN STRICT, Invalid payload and Invalid JSON.",
          "لا يبلّغ الفحص الصارم عن أخطاء ويطبع التشغيل 10 وnull و2026-01-20 وboom وplain failure وLEARN STRICT وInvalid payload وInvalid JSON.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict audit.ts and node audit.ts and confirm every output line matches; search the file to confirm no any, @ts-ignore or ! remains.",
          "شغّل npx tsc --noEmit --strict audit.ts وnode audit.ts وتأكد من مطابقة كل سطر مخرجات؛ وابحث في الملف للتأكد من عدم بقاء any أو @ts-ignore أو !.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking with valid and invalid inputs and you can name each error code you fixed.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم بمدخلات صالحة وغير صالحة وقدرتك على تسمية كل رمز خطأ أصلحته.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-label-output",
        kind: "output-prediction",
        prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
        code: {
          label: "Console",
          language: "ts",
          code: `function label(value: unknown): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(1);
  return "other";
}
console.log(label("ok"), label(2), label(null));`,
        },
        options: [
          {
            text: bi("OK 2.0 other", "OK 2.0 other"),
            correct: true,
            feedback: bi(
              "Correct. typeof narrows unknown to string and number; null falls through to other.",
              "صحيح. يضيّق typeof النوع unknown إلى نص وعدد ويمر null إلى other.",
            ),
          },
          {
            text: bi("ok 2 other", "ok 2 other"),
            feedback: bi(
              "Incorrect. toUpperCase returns OK and toFixed(1) formats 2 as 2.0.",
              "غير صحيح. تعيد toUpperCase القيمة OK وتنسّق toFixed(1) الرقم 2 كـ 2.0.",
            ),
          },
          {
            text: bi("It fails to compile because value is unknown.", "يفشل في الترجمة لأن value من نوع unknown."),
            feedback: bi(
              "Incorrect. No property is accessed before typeof narrows the value, so the code compiles under strict.",
              "غير صحيح. لا تُقرأ أي خاصية قبل أن يضيّق typeof القيمة لذا يُترجم الكود تحت الوضع الصارم.",
            ),
          },
          {
            text: bi("TypeError at runtime on label(null)", "خطأ TypeError وقت التشغيل عند label(null)"),
            feedback: bi(
              "Incorrect. null does not match either typeof branch and safely returns other.",
              "غير صحيح. لا يطابق null أي فرع من typeof ويعيد other بأمان.",
            ),
          },
        ],
      },
      {
        id: "quiz-json-type",
        kind: "mcq",
        prompt: bi(
          "What is the safest way to store the result of JSON.parse before validating it?",
          "ما أأمن طريقة لتخزين نتيجة JSON.parse قبل التحقق منها؟",
        ),
        options: [
          {
            text: bi(
              "Assign it to a const annotated unknown, then narrow with a type guard or predicate.",
              "أسندها إلى ثابت موسوم unknown ثم ضيّقها بحارس نوع أو محمول.",
            ),
            correct: true,
            feedback: bi(
              "Correct. unknown prevents accidental use until runtime checks prove the shape.",
              "صحيح. يمنع unknown الاستخدام العرضي حتى تثبت فحوص وقت التشغيل الشكل.",
            ),
          },
          {
            text: bi(
              "Cast it with as Task so the rest of the code has types.",
              "حوّلها بـ as Task ليملك بقية الكود أنواعاً.",
            ),
            feedback: bi(
              "Incorrect. as Task is erased at runtime and gives no validation; missing fields still crash.",
              "غير صحيح. تُمحى as Task وقت التشغيل ولا تقدم تحققاً؛ فتظل الحقول المفقودة تسبب الانهيار.",
            ),
          },
          {
            text: bi(
              "Leave it as any because JSON.parse returns any.",
              "اتركها any لأن JSON.parse يعيد any.",
            ),
            feedback: bi(
              "Incorrect. any disables checking and lets typos and missing fields reach runtime.",
              "غير صحيح. يعطّل any الفحص ويسمح للأخطاء المطبعية والحقول المفقودة بالوصول لوقت التشغيل.",
            ),
          },
          {
            text: bi(
              "Type it as object because typeof JSON.parse output is object.",
              "هيكلها كـ object لأن typeof لمخرجات JSON.parse هي object.",
            ),
            feedback: bi(
              "Incorrect. object gives no property information and still blocks safe property access.",
              "غير صحيح. object لا يمنح أي معلومات عن الخصائص وما زال يمنع الوصول الآمن للخصائص.",
            ),
          },
        ],
      },
      {
        id: "quiz-unknown-access",
        kind: "mcq",
        prompt: bi(
          "What happens with this code under strict mode: let x: unknown = \"hi\"; console.log(x.toUpperCase());?",
          "ماذا يحدث بهذا الكود تحت الوضع الصارم: let x: unknown = \"hi\"; console.log(x.toUpperCase());؟",
        ),
        options: [
          {
            text: bi(
              "Compilation fails with TS18046 because x is unknown and must be narrowed first.",
              "تفشل الترجمة بـ TS18046 لأن x من نوع unknown ويجب تضييقها أولاً.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The compiler does not know x is a string until a typeof check narrows it.",
              "صحيح. لا يعرف المترجم أن x نص حتى يضيّقها فحص typeof.",
            ),
          },
          {
            text: bi("Compiles and prints HI.", "يُترجم ويطبع HI."),
            feedback: bi(
              "Incorrect. That would happen with let x: any or after typeof x === \"string\".",
              "غير صحيح. يحدث ذلك مع let x: any أو بعد typeof x === \"string\".",
            ),
          },
          {
            text: bi("Compiles but throws at runtime.", "يُترجم لكنه يرمي خطأً وقت التشغيل."),
            feedback: bi(
              "Incorrect. unknown operations are rejected at compile time, so no JavaScript is emitted for this file.",
              "غير صحيح. تُرفض عمليات unknown وقت الترجمة فلا تُخرج JavaScript لهذا الملف.",
            ),
          },
          {
            text: bi("Compiles and prints undefined.", "يُترجم ويطبع undefined."),
            feedback: bi(
              "Incorrect. unknown blocks the call; narrow first with typeof.",
              "غير صحيح. يمنع unknown الاستدعاء؛ ضيّق أولاً بـ typeof.",
            ),
          },
        ],
      },
      {
        id: "quiz-array-narrow",
        kind: "mcq",
        prompt: bi(
          "Which check correctly and safely narrows value: unknown to an array?",
          "أي فحص يضيّق value: unknown إلى مصفوفة بشكل صحيح وآمن؟",
        ),
        options: [
          {
            text: bi("if (Array.isArray(value)) { ... }", "if (Array.isArray(value)) { ... }"),
            correct: true,
            feedback: bi(
              "Correct. Array.isArray is a type guard that narrows unknown to any[] and rejects strings, plain objects and null.",
              "صحيح. Array.isArray حارس نوع يضيّق unknown إلى any[] ويرفض النصوص والكائنات العادية وnull.",
            ),
          },
          {
            text: bi("if (typeof value === \"object\") { ... }", "if (typeof value === \"object\") { ... }"),
            feedback: bi(
              "Incorrect. That branch also includes null and non-array objects and lacks length.",
              "غير صحيح. يشمل ذلك الفرع أيضاً null والكائنات غير المصفوفة ولا يملك length.",
            ),
          },
          {
            text: bi("const items = value as string[];", "const items = value as string[];"),
            feedback: bi(
              "Incorrect. Assertions perform no runtime check and the value may not be an array.",
              "غير صحيح. التأكيدات لا تجري فحصاً وقت التشغيل وقد لا تكون القيمة مصفوفة.",
            ),
          },
          {
            text: bi("if (value) { ... }", "if (value) { ... }"),
            feedback: bi(
              "Incorrect. Truthiness only removes falsy values; objects and non-empty strings still pass and are not arrays.",
              "غير صحيح. الصحة المنطقية تزيل القيم الخاطئة فقط؛ فالكائنات والنصوص غير الفارغة تمر وليست مصفوفات.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is the difference between any and unknown, and why is unknown preferred for untrusted input?",
          "ما الفرق بين any وunknown ولماذا يُفضَّل unknown للمدخلات غير الموثوقة؟",
        ),
        answer: bi(
          "any disables type checking for a value: every property access, call and assignment is allowed and the unsafe type propagates to whatever it touches. unknown accepts every value on assignment but permits no operations until you narrow it with typeof, Array.isArray, instanceof, in checks or a custom type predicate. Untrusted input from JSON.parse, fetch, storage or catch blocks should start as unknown so the compiler forces you to prove the shape before reading fields. That converts potential runtime crashes into visible compile-time errors and makes the validation logic explicit.",
          "يعطّل any فحص النوع لقيمة ما: فيُسمح بكل وصول لخاصية وكل استدعاء وإسناد وينتشر النوع غير الآمن إلى كل ما تلمسه. أما unknown فيقبل كل قيمة عند الإسناد لكنه لا يسمح بأي عملية حتى تضيّقها بـ typeof أو Array.isArray أو instanceof أو فحوص in أو محمول نوع مخصص. ولذا يجب أن تبدأ المدخلات غير الموثوقة من JSON.parse وfetch والتخزين وكتل catch كـ unknown ليجبرك المترجم على إثبات الشكل قبل قراءة الحقول. ويحوّل ذلك الانهيارات المحتملة وقت التشغيل إلى أخطاء ترجمة ظاهرة ويجعل منطق التحقق صريحاً.",
        ),
      },
      {
        question: bi(
          "What does TypeScript strict mode enable, and how do you fix strict errors without disabling types?",
          "ماذا يفعّل الوضع الصارم في TypeScript وكيف تصلح أخطاءه دون تعطيل الأنواع؟",
        ),
        answer: bi(
          "strict: true enables noImplicitAny, strictNullChecks, strictFunctionTypes, strictBindCallApply, strictPropertyInitialization, noImplicitThis, alwaysStrict and useUnknownInCatchVariables. Together they catch untyped parameters, null and undefined misuse, uninitialized class fields, unsafe callbacks and unknown catch errors. Two related flags outside strict are useful too: noUncheckedIndexedAccess and exactOptionalPropertyTypes. Fix errors by adding real parameter and return types, narrowing nullable values with if checks or ??, initializing fields in the constructor, checking error instanceof Error in catch blocks and validating external data with type guards. Do not use any, @ts-ignore, @ts-nocheck or non-null assertions as shortcuts; enable strict in new code first and migrate legacy folders in small batches with tests after each batch.",
          "يفعّل strict: true العلامات noImplicitAny وstrictNullChecks وstrictFunctionTypes وstrictBindCallApply وstrictPropertyInitialization وnoImplicitThis وalwaysStrict وuseUnknownInCatchVariables. وتكتشف معاً المعطيات بلا أنواع وإساءة استخدام null وundefined وحقول الأصناف غير المهيأة والاستدعاءات غير الآمنة وأخطاء catch من نوع unknown. وثمة علامتان مرتبطتان خارج strict ومفيدتان أيضاً: noUncheckedIndexedAccess وexactOptionalPropertyTypes. وأصلح الأخطاء بإضافة أنواع معطيات وإعادة حقيقية وتضييق القيم التي قد تكون null بفحوص if أو ?? وتهيئة الحقول في الباني وفحص error instanceof Error في كتل catch والتحقق من البيانات الخارجية بحرّاس أنواع. ولا تستخدم any أو @ts-ignore أو @ts-nocheck أو تأكيدات عدم null كاختصارات؛ وفعّل strict في الكود الجديد أولاً ورحّل المجلدات القديمة دفعات صغيرة مع اختبارات بعد كل دفعة.",
        ),
      },
    ],
    summary: [
      bi(
        "any disables checking and spreads unsafety; unknown accepts any value but allows no operations until narrowed.",
        "يعطّل any الفحص وينشر عدم الأمان؛ ويقبل unknown أي قيمة لكنه لا يسمح بأي عملية حتى يُضيّق.",
      ),
      bi(
        "Narrow unknown with typeof, value === null, Array.isArray, instanceof, in checks and custom type predicates such as isTask(value): value is Task.",
        "ضيّق unknown بـ typeof وvalue === null وArray.isArray وinstanceof وفحوص in ومحمولات أنواع مخصصة مثل isTask(value): value is Task.",
      ),
      bi(
        "strict: true enables noImplicitAny, strictNullChecks, strictPropertyInitialization, strictFunctionTypes and useUnknownInCatchVariables; noUncheckedIndexedAccess and exactOptionalPropertyTypes add extra safety.",
        "يفعّل strict: true العلامات noImplicitAny وstrictNullChecks وstrictPropertyInitialization وstrictFunctionTypes وuseUnknownInCatchVariables وتضيف noUncheckedIndexedAccess وexactOptionalPropertyTypes أماناً إضافياً.",
      ),
      bi(
        "Fix strict errors with real types, guards, defaults, initialized fields and error instanceof Error checks, never with any, @ts-ignore, @ts-nocheck or non-null assertions.",
        "أصلح أخطاء strict بأنواع حقيقية وحرّاس وقيم افتراضية وحقول مهيأة وفحص error instanceof Error لا بـ any أو @ts-ignore أو @ts-nocheck أو تأكيدات عدم null.",
      ),
    ],
    mastery: [
      bi(
        "I can explain why unknown is safer than any and demonstrate what the compiler rejects.",
        "أستطيع شرح سبب كون unknown أكثر أماناً من any وإظهار ما يرفضه المترجم.",
      ),
      bi(
        "I can narrow unknown values with typeof, Array.isArray, instanceof, null checks and custom predicates.",
        "أستطيع تضييق قيم unknown بـ typeof وArray.isArray وinstanceof وفحوص null ومحمولات مخصصة.",
      ),
      bi(
        "I can write parse functions that turn untrusted JSON into a typed value or null without assertions.",
        "أستطيع كتابة دوال تحليل تحوّل JSON غير الموثوق إلى قيمة مهيكلة أو null دون تأكيدات.",
      ),
      bi(
        "I can enable strict mode, read its error codes and fix them without disabling type checking.",
        "أستطيع تفعيل الوضع الصارم وقراءة رموز أخطائه وإصلاحها دون تعطيل فحص الأنواع.",
      ),
    ],
  },
};
