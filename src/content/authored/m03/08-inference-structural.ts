import { bi, type AuthoredLesson } from "../types";

export const inferenceStructuralLesson: AuthoredLesson = {
  id: "m03-v3-01",
  moduleId: "m03",
  demo: "tsInference",
  cover: "tsInference",
  qualityVerified: true,
  overview: {
    hook: bi(
      `TypeScript rarely needs you to write every type: it infers types from the values you assign, then checks compatibility structurally by comparing members rather than class names. Knowing how inference widens literals, when extra properties are rejected and how strictNullChecks treats null and undefined turns compiler errors from surprises into predictable feedback.`,
      `نادراً ما يحتاج TypeScript إلى كتابة كل نوع: فهو يستنتج الأنواع من القيم التي تسندها ثم يفحص التوافق بنيوياً بمقارنة الأعضاء لا أسماء الأصناف. ومعرفة كيف يوسّع الاستنتاج القيم الحرفية ومتى تُرفض الخصائص الزائدة وكيف يعامل strictNullChecks القيمتين null وundefined تحوّل أخطاء المترجم من مفاجآت إلى ملاحظات متوقعة.`,
    ),
    why: bi(
      `Two programs can have the same runtime behavior yet fail type checking because of a widened string, a fresh object literal with an extra key or an optional property read without a guard. Inference decides whether theme becomes "dark" or string; structural typing decides whether an object with theme, notifications and pageSize satisfies Settings; excess property checks catch typos in fresh literals; strictNullChecks forces you to handle missing values. Controlling these four rules lets you design settings, props and API contracts that are easy to call correctly and hard to misuse.`,
      `قد يملك برنامجان السلوك نفسه وقت التشغيل ويفشل أحدهما في فحص الأنواع بسبب نص موسّع أو كائن حرفي جديد بمفتاح زائد أو قراءة خاصية اختيارية دون حارس. فيحدد الاستنتاج هل يصبح theme هو "dark" أو string ويحدد النوع البنيوي هل يحقق كائن فيه theme وnotifications وpageSize واجهة Settings وتكشف فحوص الخصائص الزائدة الأخطاء المطبعية في الكائنات الحرفية الجديدة ويجبر strictNullChecks على معالجة القيم الغائبة. والتحكم في هذه القواعد الأربع يتيح تصميم إعدادات وخصائص وعقود API يسهل استدعاؤها بشكل صحيح ويصعب إساءة استخدامها.`,
    ),
    useCases: [
      {
        title: bi("Typed settings and options objects", "كائنات الإعدادات والخيارات المهيكلة"),
        detail: bi(
          "Infer defaults locally, annotate the public Settings contract once and reject invalid overrides like theme: \"blue\" or pageSize: \"20\" at the call site.",
          "استنتج القيم الافتراضية محلياً ووسّم عقد Settings العام مرة واحدة وارفض التجاوزات غير الصالحة مثل theme: \"blue\" أو pageSize: \"20\" في موقع الاستدعاء.",
        ),
      },
      {
        title: bi("Component props and plain objects", "خصائص المكوّنات والكائنات العادية"),
        detail: bi(
          "Structural typing lets plain objects, class instances and test fixtures satisfy a Props interface as long as the required members match.",
          "تتيح الكتابة البنيوية للكائنات العادية ومثيلات الأصناف وبيانات الاختبار تحقيق واجهة Props ما دامت الأعضاء المطلوبة متطابقة.",
        ),
      },
      {
        title: bi("Handling optional and nullable data", "معالجة البيانات الاختيارية والقابلة للعدم"),
        detail: bi(
          "strictNullChecks makes undefined and null visible in the type so ?. and ?? handle missing fields before a crash can happen.",
          "يجعل strictNullChecks القيمتين undefined وnull ظاهرتين في النوع فتتعامل ?. و?? مع الحقول الغائبة قبل حدوث الانهيار.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can declare interfaces, literal unions and annotate variables with types.",
        "تستطيع إعلان الواجهات والاتحادات الحرفية ووسم المتغيرات بالأنواع.",
      ),
      bi(
        "You can narrow optional values with if checks, optional chaining and nullish coalescing.",
        "تستطيع تضييق القيم الاختيارية بفحوص if والتسلسل الاختياري ومعامل الدمج الصفري.",
      ),
    ],
    objectives: [
      bi(
        "Explain how TypeScript infers literal, widened and readonly types from const, let and object values.",
        "اشرح كيف يستنتج TypeScript الأنواع الحرفية والموسّعة وللقراءة فقط من قيم const وlet والكائنات.",
      ),
      bi(
        "Apply structural typing and predict when fresh literals get excess property checks while variables do not.",
        "طبّق الكتابة البنيوية وتوقّع متى تحصل الكائنات الحرفية الجديدة على فحوص الخصائص الزائدة بخلاف المتغيرات.",
      ),
      bi(
        "Use strictNullChecks and explicit annotations to model a typed settings object and reject invalid assignments.",
        "استخدم strictNullChecks والتعليقات الصريحة لنمذجة كائن إعدادات مهيكل ورفض الإسنادات غير الصالحة.",
      ),
    ],
    outcomes: [
      bi(
        "You can look at a declaration and state whether its inferred type keeps a literal value or widens it to string, number or boolean.",
        "تستطيع النظر إلى تصريح وتحديد هل يُبقي نوعه المستنتج القيمة الحرفية أم يوسّعها إلى string أو number أو boolean.",
      ),
      bi(
        "You can explain why { theme: \"dark\", notifications: true, pageSize: 20, volume: 5 } is accepted through a variable but rejected as a fresh Settings literal.",
        "تستطيع شرح سبب قبول { theme: \"dark\", notifications: true, pageSize: 20, volume: 5 } عبر متغير ورفضه ككائن Settings حرفي جديد.",
      ),
      bi(
        "You can fix TS2322, TS2339, TS2353, TS2741 and TS7006 errors in a typed Settings model without using any or @ts-ignore.",
        "تستطيع إصلاح أخطاء TS2322 وTS2339 وTS2353 وTS2741 وTS7006 في نموذج Settings مهيكل دون any أو @ts-ignore.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `TypeScript has two complementary habits. Inference looks at a value and computes a type for it, so fewer annotations are needed. Structural typing compares types by their members, so an object matches an interface when it has the required fields with compatible types, regardless of where it was created. Both rules are predictable once you know where widening, fresh literals and nullability enter.`,
      `يمتلك TypeScript عادتين متكاملتين. ينظر الاستنتاج إلى القيمة ويحسب لها نوعاً فتقل الحاجة إلى التعليقات. وتقارن الكتابة البنيوية الأنواع بأعضائها فيطابق الكائن الواجهة عندما يملك الحقول المطلوبة بأنواع متوافقة بصرف النظر عن مكان إنشائه. والقاعدتان متوقعتان بمجرد معرفة مواضع التوسيع والكائنات الحرفية الجديدة وإمكانية القيم null وundefined.`,
    ),
    sections: [
      {
        id: "inference-rules",
        heading: bi("Inference: literals, widening and as const", "الاستنتاج: القيم الحرفية والتوسيع وas const"),
        body: [
          bi(
            `For a const binding with a primitive initializer, TypeScript infers a literal type: const mode = "dark" has type "dark". For a let binding it widens to the primitive type: let mode = "dark" has type string because the variable may later hold any string. Object properties widen too: const settings = { theme: "dark", pageSize: 20 } has type { theme: string; pageSize: number }, even though the const itself cannot be reassigned, because the properties remain mutable.`,
            `من أجل ارتباط const بقيمة أولية أولية يستنتج TypeScript نوعاً حرفياً: فـ const mode = "dark" نوعه "dark". أما ارتباط let فيوسّع إلى النوع الأولي: فـ let mode = "dark" نوعه string لأن المتغير قد يحمل أي نص لاحقاً. وتتوسع خصائص الكائنات أيضاً: فـ const settings = { theme: "dark", pageSize: 20 } نوعه { theme: string; pageSize: number } رغم أن الـ const نفسه لا يمكن إعادة إسناده لأن الخصائص تبقى قابلة للتعديل.`,
          ),
          bi(
            `The as const assertion stops widening and marks values and properties readonly: const frozen = { theme: "dark", pageSize: 20 } as const becomes { readonly theme: "dark"; readonly pageSize: 20 }. Function parameters are contextually typed when passed inline, such as numbers.map((n) => n * 2) where n is inferred as number. At public boundaries such as exported functions and shared Settings objects, write the type explicitly: inference optimizes for the current expression, while an annotation states the contract callers can rely on.`,
            `يوقف تأكيد as const التوسيع ويعلّم القيم والخصائص للقراءة فقط: فيصبح const frozen = { theme: "dark", pageSize: 20 } as const من النوع { readonly theme: "dark"; readonly pageSize: 20 }. وتُكتب أنواع معطيات الدوال سياقياً عند تمريرها مباشرةً مثل numbers.map((n) => n * 2) حيث يُستنتج n كـ number. وعند الحدود العامة مثل الدوال المصدّرة وكائنات Settings المشتركة اكتب النوع صراحةً: فالاستنتاج يحسّن للتعبير الحالي بينما يعلن التعليق العقد الذي يمكن للمستدعين الاعتماد عليه.`,
          ),
        ],
        code: [
          {
            label: "What TypeScript infers from const, let and as const",
            language: "ts",
            code: `const mode = "dark";
let mutableMode = "dark";
const settings = { theme: "dark", notifications: true, pageSize: 20 };
const frozen = { theme: "dark", notifications: true, pageSize: 20 } as const;

mutableMode = "light";

console.log(mode, mutableMode, settings.pageSize); // dark light 20
console.log(frozen.theme, frozen.pageSize); // dark 20

// Inferred types:
// mode: "dark"
// mutableMode: string
// settings: { theme: string; notifications: boolean; pageSize: number }
// frozen: { readonly theme: "dark"; readonly notifications: true; readonly pageSize: 20 }`,
          },
        ],
        terms: [
          {
            term: "Type inference",
            definition: bi(
              "The compiler's automatic calculation of a type from a value when no annotation is written.",
              "الحساب التلقائي للمترجم لنوع من قيمة عندما لا يُكتب تعليق نوع.",
            ),
          },
          {
            term: "Widening",
            definition: bi(
              "Expanding a literal type such as \"dark\" to its general primitive type string for mutable locations.",
              "توسيع نوع حرفي مثل \"dark\" إلى نوعه الأولي العام string في المواضع القابلة للتعديل.",
            ),
          },
          {
            term: "as const",
            definition: bi(
              "A const assertion that preserves literal types and marks object properties and arrays readonly.",
              "تأكيد ثابت يحافظ على الأنواع الحرفية ويعلّم خصائص الكائنات والمصفوفات للقراءة فقط.",
            ),
          },
        ],
      },
      {
        id: "structural-typing",
        heading: bi("Structural typing compares members, not names", "الكتابة البنيوية تقارن الأعضاء لا الأسماء"),
        body: [
          bi(
            `TypeScript is structurally typed. To decide whether a value is assignable to Settings, it checks that every required member exists with a compatible type; it does not ask which interface, class or factory produced the value. A plain object literal, a class instance with the same public fields or an object returned from an API mapper all satisfy Settings if theme, notifications and pageSize match. This is why interfaces can describe shapes across libraries without shared inheritance.`,
            `يستخدم TypeScript الكتابة البنيوية. ولتحديد قابلية إسناد قيمة إلى Settings يتحقق من وجود كل عضو مطلوب بنوع متوافق ولا يسأل عن الواجهة أو الصنف أو المصنع الذي أنتج القيمة. فالكائن الحرفي العادي ومثيل الصنف بالحقول العامة نفسها والكائن المعاد من دالة ربط API كلها تحقق Settings إذا تطابقت theme وnotifications وpageSize. ولهذا تستطيع الواجهات وصف الأشكال عبر المكتبات دون وراثة مشتركة.`,
          ),
          bi(
            `An existing object may carry extra properties and still be assignable. If defaults has theme, notifications, pageSize and volume, assigning const settings: Settings = defaults is allowed because all required members exist. Through the Settings type you can only read declared fields: settings.volume fails with TS2339, even though Object.keys(settings) still lists volume at runtime. Structural typing is convenient for composition, but it means an interface cannot promise that no extra properties are present.`,
            `قد يحمل كائن موجود خصائص زائدة ويظل قابلاً للإسناد. فإذا كان defaults يملك theme وnotifications وpageSize وvolume فإن إسناد const settings: Settings = defaults مسموح لأن كل الأعضاء المطلوبة موجودة. لكن عبر نوع Settings لا يمكنك قراءة إلا الحقول المعلنة: فـ settings.volume يفشل بـ TS2339 رغم أن Object.keys(settings) ما زال يسرد volume وقت التشغيل. الكتابة البنيوية مريحة للتركيب لكنها تعني أن الواجهة لا تستطيع الوعد بعدم وجود خصائص زائدة.`,
          ),
        ],
        code: [
          {
            label: "Structural assignability and extra keys on a variable",
            language: "ts",
            code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

interface Named {
  name: string;
}

const defaults = {
  theme: "dark" as const,
  notifications: true,
  pageSize: 20,
  volume: 5,
};

const settings: Settings = defaults;
const profile = { name: "Alex", role: "admin" };
const named: Named = profile;

console.log(settings.theme, settings.pageSize); // dark 20
console.log(Object.keys(settings).join(",")); // theme,notifications,pageSize,volume
console.log(named.name); // Alex
// console.log(settings.volume); // TS2339: Property 'volume' does not exist on type 'Settings'.`,
          },
        ],
        terms: [
          {
            term: "Structural typing",
            definition: bi(
              "A type system where compatibility depends on the members a value has rather than its declared name or class.",
              "نظام أنواع تعتمد فيه قابلية التوافق على الأعضاء التي تملكها القيمة لا على اسمها المعلن أو صنفها.",
            ),
          },
          {
            term: "Assignability",
            definition: bi(
              "The compiler's decision that a value of one type can be used where another type is expected.",
              "قرار المترجم بأن قيمة من نوع يمكن استخدامها حيث يُتوقع نوع آخر.",
            ),
          },
          {
            term: "Fresh object literal",
            definition: bi(
              "An object literal written directly in an expression, such as a call argument or typed variable initializer.",
              "كائن حرفي يُكتب مباشرةً في تعبير مثل معطى استدعاء أو قيمة متغير مهيكل أولية.",
            ),
          },
        ],
      },
      {
        id: "excess-property-checks",
        heading: bi("Fresh literals get excess property checks", "الكائنات الحرفية الجديدة تحصل على فحوص الخصائص الزائدة"),
        body: [
          bi(
            `When an object literal is written directly where Settings is expected, TypeScript runs an excess property check: every key must exist in Settings. Writing const fresh: Settings = { theme: "dark", notifications: true, pageSize: 20, volume: 5 } fails with TS2353 because volume is not a Settings member. This catches misspelled keys such as page_size instead of pageSize and leftover fields copied from another object. The check applies to fresh literals, including literals nested in arrays or returned directly from a function with a declared return type.`,
            `عندما يُكتب كائن حرفي مباشرةً حيث يُتوقع Settings يُجري TypeScript فحص الخصائص الزائدة: فيجب أن يوجد كل مفتاح في Settings. فكتابة const fresh: Settings = { theme: "dark", notifications: true, pageSize: 20, volume: 5 } تفشل بـ TS2353 لأن volume ليس عضواً في Settings. ويكتشف ذلك المفاتيح المخطئة مثل page_size بدلاً من pageSize والحقول المتبقية المنسوخة من كائن آخر. ويسري الفحص على الكائنات الحرفية الجديدة بما فيها الكائنات المتداخلة في المصفوفات أو المعادة مباشرةً من دالة بنوع إعادة معلن.`,
          ),
          bi(
            `The check is deliberately not a runtime guarantee. Assigning through a variable or a spread bypasses it, as seen with defaults and volume. To keep runtime objects clean, write an explicit object containing only the fields you need, mapping from the wider object when necessary. The excess property error is a warning about likely mistakes at creation time; structural compatibility still allows extra members from existing values.`,
            `الفحص ليس ضماناً وقت التشغيل عن قصد. فالإسناد عبر متغير أو كائن منشور يتجاوزه كما رأينا مع defaults وvolume. ولإبقاء الكائنات وقت التشغيل نظيفة اكتب كائناً صريحاً يحتوي الحقول التي تحتاجها فقط مع الربط من الكائن الأوسع عند اللزوم. وخطأ الخاصية الزائدة تحذير من أخطاء محتملة عند الإنشاء بينما تظل التوافقية البنيوية تسمح بأعضاء زائدة من القيم الموجودة.`,
          ),
        ],
        code: [
          {
            label: "Excess property errors on fresh literals",
            language: "ts",
            code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

const valid: Settings = { theme: "dark", notifications: true, pageSize: 20 };
console.log(valid.pageSize); // 20

// Fresh literal with an unknown key — TS2353:
// const withVolume: Settings = { theme: "dark", notifications: true, pageSize: 20, volume: 5 };

// Fresh literal with a misspelled key — TS2353 and missing pageSize:
// const typo: Settings = { theme: "dark", notifications: true, page_size: 20 };

// Existing variable carrying the same extra key is allowed:
const defaults = { theme: "dark" as const, notifications: true, pageSize: 20, volume: 5 };
const fromVariable: Settings = defaults;
console.log(fromVariable.pageSize); // 20

// Explicit pick keeps the runtime object clean:
const clean: Settings = {
  theme: fromVariable.theme,
  notifications: fromVariable.notifications,
  pageSize: fromVariable.pageSize,
};
console.log(Object.keys(clean).join(",")); // theme,notifications,pageSize`,
          },
        ],
        callout: {
          tone: "info",
          title: bi("Excess checks protect creation sites", "فحوص الخصائص الزائدة تحمي مواقع الإنشاء"),
          body: bi(
            "Use fresh typed literals or explicit pick objects at boundaries. Do not silence TS2353 with as Settings, because that hides the typo and leaves the extra property in the runtime object.",
            "استخدم الكائنات الحرفية الجديدة المهيكلة أو كائنات اختيار صريحة عند الحدود. ولا تُسكت TS2353 بـ as Settings لأنه يخفي الخطأ المطبعي ويُبقي الخاصية الزائدة في كائن وقت التشغيل.",
          ),
        },
      },
      {
        id: "strict-null-checks",
        heading: bi("strictNullChecks makes absence visible in the type", "strictNullChecks يجعل الغياب ظاهراً في النوع"),
        body: [
          bi(
            `With strictNullChecks enabled, null and undefined are not assignable to unrelated types such as string or number. Reading an optional property adds undefined to its type, so profile.bio has type string | undefined and calling profile.bio.toUpperCase() fails with TS18048. A function parameter written input?: number has type number | undefined inside the body, so returning it from a function declared to return number fails with TS2322. These errors appear exactly where a null check or fallback is missing.`,
            `مع تفعيل strictNullChecks لا تُسند القيمتان null وundefined إلى أنواع غير ذات صلة مثل string أو number. وقراءة خاصية اختيارية تضيف undefined إلى نوعها فيكون profile.bio من النوع string | undefined ويفشل استدعاء profile.bio.toUpperCase() بـ TS18048. ومعطى الدالة المكتوب input?: number نوعه داخل الجسم number | undefined لذا فإن إعادته من دالة نوع إعادتها number تفشل بـ TS2322. وتظهر هذه الأخطاء بالضبط حيث ينقص فحص null أو القيمة البديلة.`,
          ),
          bi(
            `Narrow nullable values with an if check, optional chaining or a nullish fallback: input ?? 20, profile.bio?.toUpperCase() ?? "", or if (value !== null) { ... }. The nullish coalescing operator ?? only falls back for null and undefined, unlike || which also replaces empty strings and zero. When a value is intentionally absent, model that in the type with | null or ? instead of hiding it behind any. Annotations on public functions and shared objects tell callers exactly which fields may be missing.`,
            `ضيّق القيم القابلة للعدم بفحص if أو التسلسل الاختياري أو بديل صفري مثل input ?? 20 أو profile.bio?.toUpperCase() ?? "" أو if (value !== null) { ... }. ويعود معامل الدمج الصفري ?? إلى البديل فقط من أجل null وundefined بخلاف || الذي يستبدل أيضاً النصوص الفارغة والصفر. وعندما تكون القيمة غائبة عن قصد نمذج ذلك في النوع بـ | null أو ? بدلاً من إخفائه خلف any. والتعليقات على الدوال العامة والكائنات المشتركة تخبر المستدعين بالضبط أي الحقول قد تكون غائبة.`,
          ),
        ],
        code: [
          {
            label: "Handling optional and nullable values under strictNullChecks",
            language: "ts",
            code: `function initialPageSize(input?: number): number {
  // return input; // TS2322: Type 'number | undefined' is not assignable to type 'number'.
  return input ?? 20;
}

let selectedTheme: "light" | "dark" | null = null;
// const theme: "light" | "dark" = selectedTheme; // TS2322: Type '"light" | "dark" | null' is not assignable to type '"light" | "dark"'.
const theme: "light" | "dark" = selectedTheme ?? "dark";

interface Profile {
  bio?: string;
}

function bioUpper(profile: Profile): string {
  // return profile.bio.toUpperCase(); // TS18048: 'profile.bio' is possibly 'undefined'.
  return profile.bio?.toUpperCase() ?? "NO BIO";
}

console.log(initialPageSize(), initialPageSize(50)); // 20 50
console.log(theme, bioUpper({}), bioUpper({ bio: "tea lover" })); // dark NO BIO TEA LOVER`,
          },
        ],
        terms: [
          {
            term: "strictNullChecks",
            definition: bi(
              "A strict-mode option that makes null and undefined distinct types which must be narrowed before use.",
              "خيار في الوضع الصارم يجعل null وundefined نوعين منفصلين يجب تضييقهما قبل الاستخدام.",
            ),
          },
          {
            term: "Nullish coalescing",
            definition: bi(
              "The ?? operator that returns the right operand only when the left side is null or undefined.",
              "المعامل ?? الذي يعيد المعطى الأيمن فقط عندما يكون الأيسر null أو undefined.",
            ),
          },
          {
            term: "Optional property",
            definition: bi(
              "A property marked with ? that may be absent; reading it yields T | undefined under strictNullChecks.",
              "خاصية معلّمة بـ ? قد تكون غائبة وقراءتها تنتج T | undefined تحت strictNullChecks.",
            ),
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Rubber stamps and shape sorters", "أختام مطاطية وألعاب مطابقة الأشكال"),
      body: bi(
        `Inference is a rubber stamp that reads the value in front of it: a const literal gets a precise stamp like "dark", while a let variable or mutable object property gets a broader stamp like string to allow future changes. Structural typing is a shape sorter that only checks whether the required pegs are present; it does not care what label the object was made under. Excess property checks inspect fresh objects at the slot and reject surprise pegs, while strictNullChecks adds an empty slot that must be checked before use.`,
        `الاستنتاج ختم مطاطي يقرأ القيمة أمامه: فيحصل الثابت الحرفي على ختم دقيق مثل "dark" بينما يحصل متغير let أو خاصية كائن قابلة للتعديل على ختم أوسع مثل string للسماح بالتغييرات المستقبلية. والكتابة البنيوية لعبة مطابقة أشكال تفحص فقط وجود الأوتاد المطلوبة ولا يهمها الملصق الذي صُنع به الكائن. وتفحص الخصائص الزائدة الكائنات الجديدة عند الفتحة وترفض الأوتاد المفاجئة بينما يضيف strictNullChecks فتحة فارغة يجب فحصها قبل الاستخدام.`,
      ),
    },
    check: {
      prompt: bi(
        "What type does TypeScript infer for settings in this declaration?",
        "ما النوع الذي يستنتجه TypeScript للمتغير settings في هذا الإعلان؟",
      ),
      code: {
        label: "TypeScript (strict)",
        language: "ts",
        code: `const settings = { theme: "dark", pageSize: 20 };`,
      },
      options: [
        {
          text: bi(
            "{ theme: string; pageSize: number }",
            "{ theme: string; pageSize: number }",
          ),
          correct: true,
          feedback: bi(
            "Correct. Object properties widen to string and number because they remain mutable even on a const binding.",
            "صحيح. تتوسع خصائص الكائن إلى string وnumber لأنها تبقى قابلة للتعديل حتى مع ارتباط const.",
          ),
        },
        {
          text: bi(
            "{ theme: \"dark\"; pageSize: 20 }",
            "{ theme: \"dark\"; pageSize: 20 }",
          ),
          feedback: bi(
            "Incorrect. That literal-preserving shape would require as const; without it object properties widen.",
            "غير صحيح. هذا الشكل الحافظ للقيم الحرفية يتطلب as const وبدونه تتوسع خصائص الكائن.",
          ),
        },
        {
          text: bi(
            "{ readonly theme: \"dark\"; readonly pageSize: 20 }",
            "{ readonly theme: \"dark\"; readonly pageSize: 20 }",
          ),
          feedback: bi(
            "Incorrect. Those readonly literal properties come from using as const, which is not present here.",
            "غير صحيح. تلك الخصائص الحرفية للقراءة فقط تأتي من استخدام as const وهو غير موجود هنا.",
          ),
        },
        {
          text: bi(
            "Record<string, string | number>",
            "Record<string, string | number>",
          ),
          feedback: bi(
            "Incorrect. TypeScript infers a specific object shape with known keys, not a general string index signature.",
            "غير صحيح. يستنتج TypeScript شكلاً كائنياً محدداً بمفاتيح معروفة لا توقيع فهرسة نصي عام.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Inference & structural typing lab on the right to inspect inferred types, test fresh versus variable assignments and check strictNullChecks cases. Then create the four files below in Command Prompt and verify each with npx tsc --noEmit --strict and node.",
      "استخدم مختبر الاستنتاج والكتابة البنيوية على اليمين لفحص الأنواع المستنتجة واختبار الإسناد من كائن جديد أو متغير وفحص حالات strictNullChecks. ثم أنشئ الملفات الأربعة أدناه في Command Prompt وتحقّق من كلاً منها بـ npx tsc --noEmit --strict وnode.",
    ),
    steps: [
      {
        id: "inference-step",
        title: bi("Inspect inference for const, let, object and as const", "افحص الاستنتاج لـ const وlet والكائن وas const"),
        goal: bi(
          "Write one declaration of each kind and confirm which values keep literal types and which widen.",
          "اكتب إعلاناً من كل نوع وتأكد من القيم التي تحتفظ بالأنواع الحرفية والتي تتوسع.",
        ),
        explanation: [
          bi(
            "Create inference.ts with const mode, let mutableMode, a mutable settings object and a frozen object with as const. Reassign mutableMode to \"light\", print values and compare the comments describing each inferred type. Run tsc and node, then uncomment the assignment of settings.theme to \"light\" | \"dark\" and confirm TS2322 because settings.theme widened to string.",
            "أنشئ inference.ts فيه const mode وlet mutableMode وكائن settings قابل للتعديل وكائناً مجمداً بـ as const. وأعد إسناد mutableMode إلى \"light\" واطبع القيم وقارن التعليقات التي تصف كل نوع مستنتج. وشغّل tsc وnode ثم أزل التعليق عن إسناد settings.theme إلى \"light\" | \"dark\" وتأكد من TS2322 لأن settings.theme توسع إلى string.",
          ),
        ],
        code: [
          {
            label: "inference.ts",
            language: "ts",
            code: `const mode = "dark";
let mutableMode = "dark";
mutableMode = "light";

const settings = { theme: "dark", notifications: true, pageSize: 20 };
const frozen = { theme: "dark", notifications: true, pageSize: 20 } as const;

console.log(mode.toUpperCase(), mutableMode); // DARK light
console.log(settings.theme, frozen.theme, frozen.pageSize); // dark dark 20

// Inferred types:
// mode: "dark"
// mutableMode: string
// settings.theme: string (mutable property widened)
// frozen.theme: "dark" (readonly literal preserved by as const)

// Invalid — TS2322: Type 'string' is not assignable to type '"light" | "dark"'.
// const theme: "light" | "dark" = settings.theme;
const literalTheme: typeof frozen.theme = frozen.theme;
console.log(literalTheme); // dark`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints DARK light, then dark dark 20, then dark. Uncommenting the typed theme assignment fails with TS2322 because settings.theme was widened to string, while frozen.theme keeps the literal \"dark\".",
          "يمر الوضع الصارم ويطبع node القيمة DARK light ثم dark dark 20 ثم dark. وإزالة التعليق عن إسناد theme المهيكل تفشل بـ TS2322 لأن settings.theme توسع إلى string بينما يحتفظ frozen.theme بالنص الحرفي \"dark\".",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict inference.ts and node inference.ts, then uncomment the typed theme line and hover over settings.theme to confirm its inferred type is string.",
          "شغّل npx tsc --noEmit --strict inference.ts وnode inference.ts ثم أزل التعليق عن سطر theme المهيكل وأشِر إلى settings.theme لتتأكد من أن نوعه المستنتج string.",
        ),
      },
      {
        id: "settings-step",
        title: bi("Model a Settings contract and test structural assignments", "انمذج عقد Settings واختبر الإسنادات البنيوية"),
        goal: bi(
          "Create Settings, assign a valid literal, accept a variable with extra volume and trigger TS2353, TS2741 and TS2322 on invalid fresh literals.",
          "أنشئ Settings وأسند كائناً حرفياً صالحاً واقبل متغيراً زائداً فيه volume وأحدث TS2353 وTS2741 وTS2322 في الكائنات الحرفية غير الصالحة.",
        ),
        explanation: [
          bi(
            "Create settings.ts with Settings (theme: \"light\" | \"dark\", notifications, pageSize). Create one valid fresh literal and one defaults variable that also has volume; assign defaults through a variable and print Object.keys to show volume is still present at runtime. Then uncomment one invalid fresh literal at a time: extra volume, missing notifications, wrong theme \"blue\" and pageSize as a string. Record TS2353, TS2741 and TS2322.",
            "أنشئ settings.ts فيه Settings (theme: \"light\" | \"dark\" وnotifications وpageSize). وأنشئ كائناً حرفياً جديداً صالحاً ومتغير defaults يحمل أيضاً volume وأسند defaults عبر متغير واطبع Object.keys لتُظهر أن volume ما زال موجوداً وقت التشغيل. ثم أزل التعليق عن كائن حرفي غير صالح واحد في كل مرة: volume الزائد وnotifications المفقودة وtheme \"blue\" الخاطئ وpageSize كنص. وسجّل TS2353 وTS2741 وTS2322.",
          ),
        ],
        code: [
          {
            label: "settings.ts",
            language: "ts",
            code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

const fresh: Settings = { theme: "dark", notifications: true, pageSize: 20 };

const defaults = {
  theme: "dark" as const,
  notifications: true,
  pageSize: 20,
  volume: 5,
};
const fromVariable: Settings = defaults;

console.log(fresh.theme, fresh.pageSize); // dark 20
console.log(fromVariable.theme, fromVariable.pageSize); // dark 20
console.log(Object.keys(fromVariable).join(",")); // theme,notifications,pageSize,volume

// Invalid fresh literals — test one at a time:
// const extra: Settings = { theme: "dark", notifications: true, pageSize: 20, volume: 5 }; // TS2353
// const missing: Settings = { theme: "dark", pageSize: 20 }; // TS2741
// const wrongTheme: Settings = { theme: "blue", notifications: true, pageSize: 20 }; // TS2322
// const wrongSize: Settings = { theme: "dark", notifications: true, pageSize: "20" }; // TS2322`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints dark 20 twice, then theme,notifications,pageSize,volume. Uncommenting the invalid literals reports TS2353 for volume, TS2741 for missing notifications and TS2322 for the wrong theme or pageSize type.",
          "يمر الفحص الصارم ويطبع node القيمة dark 20 مرتين ثم theme,notifications,pageSize,volume. وإزالة التعليق عن الكائنات غير الصالحة تبلّغ عن TS2353 لـ volume وTS2741 لـ notifications المفقودة وTS2322 لنوع theme أو pageSize الخاطئ.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict settings.ts and node settings.ts. Then uncomment each invalid literal separately and record the exact error code and message.",
          "شغّل npx tsc --noEmit --strict settings.ts وnode settings.ts ثم أزل التعليق عن كل كائن غير صالح على حدة وسجّل رمز الخطأ ورسالته الدقيقين.",
        ),
      },
      {
        id: "strict-null-step",
        title: bi("Handle optional and nullable inputs under strictNullChecks", "عالج المدخلات الاختيارية والقابلة للعدم تحت strictNullChecks"),
        goal: bi(
          "Write functions with fallbacks for optional and nullable values and trigger TS2322 and TS18048 when guards are missing.",
          "اكتب دوال ببدائل للقيم الاختيارية والقابلة للعدم وأحدث TS2322 وTS18048 عند غياب الحرّاس.",
        ),
        explanation: [
          bi(
            "Create strict-null.ts with initialPageSize(input?: number): number using ?? 20, labelFor(value: string | null) using ?? \"untitled\" and bioUpper(profile: Profile) using ?. and ??. Print results, run tsc and node, then uncomment the three invalid lines one at a time: returning input unguarded, assigning a nullable theme to a non-null union and reading profile.bio.length without a guard.",
            "أنشئ strict-null.ts فيه initialPageSize(input?: number): number باستخدام ?? 20 وlabelFor(value: string | null) باستخدام ?? \"untitled\" وbioUpper(profile: Profile) باستخدام ?. و??. واطبع النتائج وشغّل tsc وnode ثم أزل التعليق عن الأسطر الثلاثة غير الصالحة واحداً تلو الآخر: إعادة input دون حارس وإسناد theme قابل للعدم إلى اتحاد غير قابل للعدم وقراءة profile.bio.length دون حارس.",
          ),
        ],
        code: [
          {
            label: "strict-null.ts",
            language: "ts",
            code: `function initialPageSize(input?: number): number {
  // return input; // TS2322: Type 'number | undefined' is not assignable to type 'number'.
  return input ?? 20;
}

function labelFor(value: string | null): string {
  // return value.toUpperCase(); // TS18047: 'value' is possibly 'null'.
  return (value ?? "untitled").toUpperCase();
}

interface Profile {
  bio?: string;
}

function bioUpper(profile: Profile): string {
  // return profile.bio.toUpperCase(); // TS18048: 'profile.bio' is possibly 'undefined'.
  return profile.bio?.toUpperCase() ?? "NO BIO";
}

let maybeTheme: "light" | "dark" | null = null;
// const badTheme: "light" | "dark" = maybeTheme; // TS2322
const theme: "light" | "dark" = maybeTheme ?? "dark";

console.log(initialPageSize(), initialPageSize(50)); // 20 50
console.log(labelFor(null), labelFor("home")); // UNTITLED HOME
console.log(bioUpper({}), bioUpper({ bio: "tea lover" }), theme); // NO BIO TEA LOVER dark`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints 20 50, UNTITLED HOME and NO BIO TEA LOVER dark. Uncommenting the invalid lines reports TS2322 for the unguarded return, TS18047 for the nullable string, TS18048 for the optional bio and TS2322 for maybeTheme.",
          "يمر الوضع الصارم ويطبع node القيمة 20 50 وUNTITLED HOME وNO BIO TEA LOVER dark. وإزالة التعليق عن الأسطر غير الصالحة تبلّغ عن TS2322 للإعادة دون حارس وTS18047 للنص القابل للعدم وTS18048 لـ bio الاختياري وTS2322 لـ maybeTheme.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict strict-null.ts and node strict-null.ts. Then uncomment each invalid line and confirm the compiler points at the missing null or undefined check.",
          "شغّل npx tsc --noEmit --strict strict-null.ts وnode strict-null.ts ثم أزل التعليق عن كل سطر غير صالح وتأكد من أن المترجم يشير إلى فحص null أو undefined المفقود.",
        ),
      },
      {
        id: "boundary-step",
        title: bi("Annotate a public boundary and keep inferred literals locally", "وسّم حداً عاماً واحتفظ بالحرفيات المستنتجة محلياً"),
        goal: bi(
          "Combine as const, satisfies and an explicit function return type in createSettings and confirm the public contract is enforced.",
          "اجمع as const وsatisfies ونوع إعادة صريحاً للدالة في createSettings وتأكد من فرض العقد العام.",
        ),
        explanation: [
          bi(
            "Create boundary.ts with Settings. Define defaults using as const satisfies Settings so its theme stays the literal \"dark\" while still being checked against Settings. Implement createSettings(overrides: Partial<Settings> = {}): Settings that fills each field with overrides.value ?? defaults.value. Print the defaults and two customized settings, run tsc and node, then try reassigning a field on a Readonly<Settings> value to see TS2540.",
            "أنشئ boundary.ts فيه Settings. وعّرّف defaults باستخدام as const satisfies Settings ليبقى theme حرفياً \"dark\" مع فحصه مقابل Settings. ونفّذ createSettings(overrides: Partial<Settings> = {}): Settings التي تملأ كل حقل بـ overrides.value ?? defaults.value. واطبع القيم الافتراضية وإعدادين مخصصين وشغّل tsc وnode ثم جرّب إعادة إسناد حقل على قيمة Readonly<Settings> لترى TS2540.",
          ),
        ],
        code: [
          {
            label: "boundary.ts",
            language: "ts",
            code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

const defaults = {
  theme: "dark",
  notifications: true,
  pageSize: 20,
} as const satisfies Settings;

type DefaultTheme = typeof defaults.theme;

function createSettings(overrides: Partial<Settings> = {}): Settings {
  return {
    theme: overrides.theme ?? defaults.theme,
    notifications: overrides.notifications ?? defaults.notifications,
    pageSize: overrides.pageSize ?? defaults.pageSize,
  };
}

const defaultTheme: DefaultTheme = defaults.theme;
const custom = createSettings({ theme: "light", pageSize: 50 });
const readOnly: Readonly<Settings> = custom;

console.log(defaultTheme.toUpperCase(), custom.theme, custom.pageSize); // DARK light 50
console.log(readOnly.notifications); // true

// Invalid assignment — TS2540:
// readOnly.pageSize = 10;
// Invalid override — TS2322:
// createSettings({ theme: "blue" });`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints DARK light 50 followed by true. Uncommenting readOnly.pageSize = 10 reports TS2540 because Readonly makes the property read-only, and theme: \"blue\" fails TS2322.",
          "يمر الوضع الصارم ويطبع node القيمة DARK light 50 ثم true. وإزالة التعليق عن readOnly.pageSize = 10 تبلّغ عن TS2540 لأن Readonly يجعل الخاصية للقراءة فقط كما تفشل theme: \"blue\" بـ TS2322.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict boundary.ts and node boundary.ts. Then uncomment both invalid lines and confirm the compiler names the readonly property and the wrong theme literal.",
          "شغّل npx tsc --noEmit --strict boundary.ts وnode boundary.ts ثم أزل التعليق عن السطرين غير الصالحين وتأكد من أن المترجم يسمي الخاصية للقراءة فقط والنص الحرفي الخاطئ لـ theme.",
        ),
      },
    ],
    finalResult: bi(
      "You can predict how TypeScript infers and widens literals, rely on structural compatibility, anticipate fresh-literal excess property checks and guard optional or nullable values under strictNullChecks.",
      "تستطيع توقّع كيف يستنتج TypeScript القيم الحرفية ويوسّعها والاعتماد على التوافق البنيوي وتوقّع فحوص الخصائص الزائدة للكائنات الحرفية الجديدة وحماية القيم الاختيارية أو القابلة للعدم تحت strictNullChecks.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes either let a widened inferred type surprise a caller, blur structural compatibility with runtime cleanliness or ignore values that can be null or undefined.",
      "تترك هذه الأخطاء إما نوعاً مستنتجاً موسّعاً يفاجئ المستدعي أو تخلط التوافق البنيوي بالنظافة وقت التشغيل أو تتجاهل قيماً قد تكون null أو undefined.",
    ),
    items: [
      {
        id: "inferred-return-widening",
        title: bi("Forgetting an explicit return type on a public factory", "نسيان نوع إعادة صريح على دالة مصنع عامة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

function createSettings() {
  return { theme: "dark", notifications: true, pageSize: 20 };
}

const settings: Settings = createSettings();
// TS2322: Type 'string' is not assignable to type '"light" | "dark"'.`,
        },
        why: bi(
          "Without a return annotation, TypeScript infers theme as string because object properties widen. The returned object is wider than Settings, so every caller that needs the literal union fails. Annotating the return type makes the return expression contextually typed and keeps the contract stable when the implementation changes.",
          "بدون تعليق نوع الإعادة يستنتج TypeScript أن theme نص string لأن خصائص الكائن تتوسع. فالكائن المعاد أوسع من Settings ويفشل كل مستدعٍ يحتاج الاتحاد الحرفي. وتعليق نوع الإعادة يجعل تعبير الإعادة مكتوباً سياقياً ويُبقي العقد مستقراً عند تغير التنفيذ.",
        ),
        error: "TS2322: Type 'string' is not assignable to type '\"light\" | \"dark\"'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

function createSettings(): Settings {
  return { theme: "dark", notifications: true, pageSize: 20 };
}

const settings: Settings = createSettings();
console.log(settings.theme, settings.pageSize); // dark 20`,
        },
        fixExplanation: bi(
          "Give shared factories, hooks and API helpers explicit parameter and return types. Let inference handle local variables where widening is harmless.",
          "امنح الدوال المصنعة المشتركة والخطافات ودوال API أنواع معطيات وإعادة صريحة. ودع الاستنتاج يعالج المتغيرات المحلية حيث يكون التوسيع غير ضار.",
        ),
      },
      {
        id: "variable-extra-keys",
        title: bi("Assuming an interface removes extra keys from runtime objects", "افتراض أن الواجهة تحذف المفاتيح الزائدة من كائنات وقت التشغيل"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

const defaults = {
  theme: "dark" as const,
  notifications: true,
  pageSize: 20,
  volume: 5,
};

const settings: Settings = defaults; // allowed structurally
console.log(JSON.stringify(settings));
// {"theme":"dark","notifications":true,"pageSize":20,"volume":5}`,
        },
        why: bi(
          "Structural typing only checks that the required members exist. It does not delete volume when defaults is assigned to Settings, and annotations are erased at runtime. The extra key survives in JSON, storage or API payloads and can cause surprises far from the assignment. Only fresh object literals get excess property checks.",
          "تتحقق الكتابة البنيوية فقط من وجود الأعضاء المطلوبة ولا تحذف volume عند إسناد defaults إلى Settings كما تُمحى التعليقات وقت التشغيل. ويبقى المفتاح الزائد في JSON أو التخزين أو حمولات API وقد يسبب مفاجآت بعيداً عن الإسناد. ولا تحصل فحوص الخصائص الزائدة إلا للكائنات الحرفية الجديدة.",
        ),
        error: '{"theme":"dark","notifications":true,"pageSize":20,"volume":5}',
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

const defaults = {
  theme: "dark" as const,
  notifications: true,
  pageSize: 20,
  volume: 5,
};

const settings: Settings = {
  theme: defaults.theme,
  notifications: defaults.notifications,
  pageSize: defaults.pageSize,
};
console.log(JSON.stringify(settings));
// {"theme":"dark","notifications":true,"pageSize":20}`,
        },
        fixExplanation: bi(
          "Build a fresh object containing exactly the contract fields when the value crosses a boundary such as storage or the network.",
          "ابنِ كائناً جديداً يحتوي حقول العقد بالضبط عندما تعبر القيمة حداً مثل التخزين أو الشبكة.",
        ),
      },
      {
        id: "implicit-any-parameter",
        title: bi("Leaving function or callback parameters unannotated", "ترك معطيات الدوال أو الاستدعاءات دون أنواع"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function pageLabel(settings) {
  return settings.pageSize.toFixed(0) + " per page";
  // TS7006: Parameter 'settings' implicitly has an 'any' type.
}

console.log(pageLabel({ pageSize: 20 }));`,
        },
        why: bi(
          "TypeScript only infers callback parameters from context. A standalone function parameter has no context, so under noImplicitAny it becomes implicit any and the body loses all checking. If the function is later called with the wrong object or a typo, no error is reported at the definition.",
          "لا يستنتج TypeScript معطيات الاستدعاء إلا من السياق. ومعطى دالة مستقلة بلا سياق لذا يصبح any ضمنياً تحت noImplicitAny ويفقد الجسم كل فحص. وإذا استُدعيت الدالة لاحقاً بكائن خاطئ أو خطأ مطبعي فلا يُبلَّغ عن خطأ عند التعريف.",
        ),
        error: "TS7006: Parameter 'settings' implicitly has an 'any' type.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Settings {
  pageSize: number;
}

function pageLabel(settings: Settings): string {
  return settings.pageSize.toFixed(0) + " per page";
}

console.log(pageLabel({ pageSize: 20 })); // 20 per page
// pageLabel({ page_size: 20 }); // TS2353 / TS2345: key typo and missing pageSize`,
        },
        fixExplanation: bi(
          "Annotate standalone function parameters and return types. Inline callbacks passed to map or filter are already contextually typed and usually need no annotation.",
          "وسّم معطيات الدوال المستقلة وأنواع إعادتها. أما الاستدعاءات المضمنة الممررة إلى map أو filter فهي مكتوبة سياقياً ولا تحتاج عادةً إلى تعليق.",
        ),
      },
      {
        id: "strict-null-ignore",
        title: bi("Reading optional values before checking for undefined", "قراءة القيم الاختيارية قبل فحص undefined"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Profile {
  bio?: string;
}

function bioLength(profile: Profile): number {
  return profile.bio.length;
  // TS18048: 'profile.bio' is possibly 'undefined'.
}`,
        },
        why: bi(
          "An optional property can be absent even when the Profile object itself exists. strictNullChecks includes undefined in the type of profile.bio, so reading length without a guard is rejected. Disabling the check or using ! would compile but throw when a profile has no bio.",
          "يمكن أن تكون الخاصية الاختيارية غائبة حتى عندما يوجد كائن Profile نفسه. ويدرج strictNullChecks القيمة undefined في نوع profile.bio لذا تُرفض قراءة length دون حارس. وتعطيل الفحص أو استخدام ! سيُترجم لكنه سيرمي خطأً عندما لا يملك الملف الشخصي bio.",
        ),
        error: "TS18048: 'profile.bio' is possibly 'undefined'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Profile {
  bio?: string;
}

function bioLength(profile: Profile): number {
  return profile.bio?.length ?? 0;
}

console.log(bioLength({}), bioLength({ bio: "tea lover" })); // 0 9`,
        },
        fixExplanation: bi(
          "Use optional chaining with a nullish fallback, an if check or an early return before reading members of an optional value.",
          "استخدم التسلسل الاختياري مع بديل صفري أو فحص if أو إعادة مبكرة قبل قراءة أعضاء القيمة الاختيارية.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both files in Command Prompt and verify them with npx tsc --noEmit --strict before running node. Keep invalid assignments as commented lines and record the error codes as evidence.",
      "أنشئ الملفين في Command Prompt وتحقّق منهما بـ npx tsc --noEmit --strict قبل تشغيل node. وأبقِ الإسنادات غير الصالحة كأسطر معلّقة وسجّل رموز الأخطاء كدليل.",
    ),
    tasks: [
      {
        id: "typed-settings",
        kind: "code",
        title: bi("Model a typed settings object and reject invalid assignments", "انمذج كائن إعدادات مهيكلاً وارفض الإسنادات غير الصالحة"),
        instructions: [
          bi(
            "Create typed-settings.ts with interface Settings { theme: \"light\" | \"dark\"; notifications: boolean; pageSize: number }. Create a valid fresh literal settings, a defaults object with as const theme and an extra volume key, and assign defaults through a variable to a second Settings constant.",
            "أنشئ typed-settings.ts فيه interface Settings { theme: \"light\" | \"dark\"; notifications: boolean; pageSize: number }. وأنشئ كائناً حرفياً صالحاً settings وكائن defaults بـ theme من نوع as const ومفتاح volume زائد وأسند defaults عبر متغير إلى ثابت Settings ثانٍ.",
          ),
          bi(
            "Print the theme, pageSize and Object.keys of both values so the extra runtime key is visible. Add commented invalid assignments: theme \"blue\", pageSize \"20\", missing notifications and a fresh literal with volume. Record TS2322, TS2741 and TS2353, then write a short comment documenting the limitation that variables with extra keys are accepted structurally.",
            "اطبع theme وpageSize وObject.keys للقيمتين ليظهر المفتاح الزائد وقت التشغيل. وأضف إسنادات غير صالحة معلّقة: theme \"blue\" وpageSize \"20\" وnotifications مفقودة وكائن حرفي جديد فيه volume. وسجّل TS2322 وTS2741 وTS2353 ثم اكتب تعليقاً قصيراً يوثّق القيد أن المتغيرات ذات المفاتيح الزائدة تُقبل بنيوياً.",
          ),
        ],
        hints: [
          bi(
            "Use theme: \"dark\" as const in the defaults object; otherwise theme is inferred as string and is not assignable to the literal union.",
            "استخدم theme: \"dark\" as const في كائن defaults وإلا يُستنتج theme كنص string فلا يُسند إلى الاتحاد الحرفي.",
          ),
          bi(
            "Fresh literals trigger excess property checks, so test the volume rejection with a literal initializer rather than a variable.",
            "تُفعّل الكائنات الحرفية الجديدة فحوص الخصائص الزائدة لذا اختبر رفض volume بتهيئة حرفية لا بمتغير.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

const settings: Settings = {
  theme: "dark",
  notifications: true,
  pageSize: 20,
};

const defaults = {
  theme: "dark" as const,
  notifications: true,
  pageSize: 20,
  volume: 5,
};
const fromDefaults: Settings = defaults;

console.log(settings.theme, settings.pageSize); // dark 20
console.log(fromDefaults.theme, fromDefaults.pageSize); // dark 20
console.log(Object.keys(fromDefaults).join(",")); // theme,notifications,pageSize,volume

// Invalid assignments — test one at a time:
// const badTheme: Settings = { theme: "blue", notifications: true, pageSize: 20 }; // TS2322
// const badSize: Settings = { theme: "dark", notifications: true, pageSize: "20" }; // TS2322
// const missing: Settings = { theme: "dark", pageSize: 20 }; // TS2741
// const extra: Settings = { theme: "dark", notifications: true, pageSize: 20, volume: 5 }; // TS2353

// Limitation: fromDefaults still carries volume at runtime because structural
// typing allows extra keys on existing variables and annotations are erased.`,
        },
        expected: bi(
          "The strict check passes and node prints dark 20 twice followed by theme,notifications,pageSize,volume. The commented invalid assignments report TS2322, TS2741 and TS2353; the limitation notes that volume remains in the runtime object.",
          "يمر الفحص الصارم ويطبع node القيمة dark 20 مرتين ثم theme,notifications,pageSize,volume. والإسنادات غير الصالحة المعلّقة تبلّغ عن TS2322 وTS2741 وTS2353 ويلاحظ التعليق أن volume يبقى في كائن وقت التشغيل.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict typed-settings.ts and node typed-settings.ts. Then uncomment each invalid assignment separately, record the code, and confirm that fromDefaults still serializes volume.",
          "شغّل npx tsc --noEmit --strict typed-settings.ts وnode typed-settings.ts ثم أزل التعليق عن كل إسناد غير صالح على حدة وسجّل الرمز وتأكد من أن fromDefaults ما زال يسلسل volume.",
        ),
      },
      {
        id: "resolve-settings",
        kind: "code",
        title: bi("Resolve settings with inference, explicit types and strictNullChecks", "حلّل الإعدادات بالاستنتاج والأنواع الصريحة وstrictNullChecks"),
        instructions: [
          bi(
            "Create resolve-settings.ts with Settings, defaults declared with as const satisfies Settings, and resolveSettings(overrides: Partial<Settings> = {}): Settings that fills every field with overrides.value ?? defaults.value.",
            "أنشئ resolve-settings.ts فيه Settings وdefaults المعرّفة بـ as const satisfies Settings والدالة resolveSettings(overrides: Partial<Settings> = {}): Settings التي تملأ كل حقل بـ overrides.value ?? defaults.value.",
          ),
          bi(
            "Add initialPageSize(input?: number): number returning input ?? 20 and themeLabel(theme: \"light\" | \"dark\" | null): string handling null with ??. Test default, partial override and null inputs. Add commented invalid lines: resolveSettings({ pageSize: \"20\" }), an unguarded return input inside initialPageSize, and a badThemeLabel function that calls theme.toUpperCase() without narrowing; record TS2322, TS2322 and TS18047, and document that annotations are erased at runtime.",
            "أضف initialPageSize(input?: number): number تعيد input ?? 20 وthemeLabel(theme: \"light\" | \"dark\" | null): string تعالج null بـ ??. واختبر المدخلات الافتراضية والتجاوز الجزئي وnull. وأضف أسطراً غير صالحة معلّقة: resolveSettings({ pageSize: \"20\" }) وإعادة input دون حارس داخل initialPageSize ودالة badThemeLabel تستدعي theme.toUpperCase() دون تضييق وسجّل TS2322 وTS2322 وTS18047 ووثّق أن التعليقات تُمحى وقت التشغيل.",
          ),
        ],
        hints: [
          bi(
            "as const satisfies Settings keeps defaults.theme as the literal \"dark\" while still verifying that defaults matches Settings.",
            "as const satisfies Settings يُبقي defaults.theme حرفياً \"dark\" مع التحقق من أن defaults يطابق Settings.",
          ),
          bi(
            "Use ?? rather than || so valid falsy overrides such as false or 0 are not replaced by defaults.",
            "استخدم ?? بدلاً من || حتى لا تستبدل القيم الصحيحة الخاطئة منطقياً مثل false أو 0 بالقيم الافتراضية.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Settings {
  theme: "light" | "dark";
  notifications: boolean;
  pageSize: number;
}

const defaults = {
  theme: "dark",
  notifications: true,
  pageSize: 20,
} as const satisfies Settings;

type DefaultTheme = typeof defaults.theme;

function resolveSettings(overrides: Partial<Settings> = {}): Settings {
  return {
    theme: overrides.theme ?? defaults.theme,
    notifications: overrides.notifications ?? defaults.notifications,
    pageSize: overrides.pageSize ?? defaults.pageSize,
  };
}

function initialPageSize(input?: number): number {
  return input ?? 20;
}

function themeLabel(theme: "light" | "dark" | null): string {
  return (theme ?? "dark").toUpperCase();
}

const defaultTheme: DefaultTheme = defaults.theme;
const custom = resolveSettings({ notifications: false, pageSize: 50 });

console.log(defaultTheme, resolveSettings().theme, resolveSettings().pageSize); // dark dark 20
console.log(custom.notifications, custom.pageSize); // false 50
console.log(initialPageSize(), initialPageSize(50)); // 20 50
console.log(themeLabel(null), themeLabel("light")); // DARK LIGHT

// Invalid cases — test one at a time:
// resolveSettings({ pageSize: "20" }); // TS2322: Type 'string' is not assignable to type 'number'.
// function badPageSize(input?: number): number { return input; } // TS2322
// function badThemeLabel(theme: "light" | "dark" | null): string { return theme.toUpperCase(); } // TS18047

// Limitation: Settings annotations are erased; runtime JSON still needs guards.`,
        },
        expected: bi(
          "Strict mode passes and node prints dark dark 20, false 50, 20 50 and DARK LIGHT. The invalid pageSize override and unguarded return fail with TS2322, badThemeLabel fails with TS18047, and annotations do not validate runtime payloads.",
          "يمر الوضع الصارم ويطبع node القيمة dark dark 20 وfalse 50 و20 50 وDARK LIGHT. ويفشل تجاوز pageSize غير الصالح والإعادة دون حارس بـ TS2322 وتفشل badThemeLabel بـ TS18047 كما لا تتحقق التعليقات من حمولات وقت التشغيل.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict resolve-settings.ts and node resolve-settings.ts. Then uncomment each invalid case separately and confirm TS2322 for the first two and TS18047 for badThemeLabel.",
          "شغّل npx tsc --noEmit --strict resolve-settings.ts وnode resolve-settings.ts ثم أزل التعليق عن كل حالة غير صالحة على حدة وتأكد من TS2322 للأوليين وTS18047 لـ badThemeLabel.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking, invalid settings assignments are rejected on camera, and you documented the runtime limitation that extra keys on variables survive and annotations are erased.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم ورفض إسنادات الإعدادات غير الصالحة وتوثيق القيد وقت التشغيل أن المفاتيح الزائدة على المتغيرات تبقى والتعليقات تُمحى.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-const-inference",
        kind: "mcq",
        prompt: bi(
          "What is the inferred type of const theme = \"dark\";?",
          "ما النوع المستنتج من const theme = \"dark\";؟",
        ),
        options: [
          {
            text: bi('"dark"', '"dark"'),
            correct: true,
            feedback: bi(
              "Correct. A const binding initialized with a primitive literal keeps the literal type \"dark\".",
              "صحيح. الارتباط const المهيأ بنص حرفي يحتفظ بالنوع الحرفي \"dark\".",
            ),
          },
          {
            text: bi("string", "string"),
            feedback: bi(
              "Incorrect. A let binding widens to string, but const keeps the literal type.",
              "غير صحيح. ارتباط let يتوسع إلى string أما const فيحتفظ بالنوع الحرفي.",
            ),
          },
          {
            text: bi("any", "any"),
            feedback: bi(
              "Incorrect. Inference produces a precise type; any only appears when checking is disabled or impossible.",
              "غير صحيح. ينتج الاستنتاج نوعاً دقيقاً ولا يظهر any إلا عند تعطيل الفحص أو استحالته.",
            ),
          },
          {
            text: bi("unknown", "unknown"),
            feedback: bi(
              "Incorrect. unknown is the safe top type for untrusted input, not the inferred type of a string literal.",
              "غير صحيح. unknown هو النوع الأعلى الآمن للمدخلات غير الموثوقة لا النوع المستنتج لنص حرفي.",
            ),
          },
        ],
      },
      {
        id: "quiz-excess-variable",
        kind: "mcq",
        prompt: bi(
          "Given interface Settings { theme: \"light\" | \"dark\"; notifications: boolean; pageSize: number }, which statement is true?",
          "بمعطى interface Settings { theme: \"light\" | \"dark\"; notifications: boolean; pageSize: number } أي عبارة صحيحة؟",
        ),
        options: [
          {
            text: bi(
              "const d = { theme: \"dark\" as const, notifications: true, pageSize: 20, volume: 5 }; const s: Settings = d; compiles, but s.volume is a type error.",
              "const d = { theme: \"dark\" as const, notifications: true, pageSize: 20, volume: 5 }; const s: Settings = d; تُترجم لكن s.volume خطأ نوعي.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Extra keys on an existing variable are allowed structurally, but Settings does not declare volume.",
              "صحيح. تُسمح المفاتيح الزائدة على متغير موجود بنيوياً لكن Settings لا تعلن volume.",
            ),
          },
          {
            text: bi(
              "The same literal written directly as const s: Settings = { ..., volume: 5 } compiles because volume is a number.",
              "الكائن الحرفي نفسه المكتوب مباشرةً كـ const s: Settings = { ..., volume: 5 } يُترجم لأن volume عدد.",
            ),
            feedback: bi(
              "Incorrect. Fresh literals get excess property checks and volume fails with TS2353.",
              "غير صحيح. تحصل الكائنات الحرفية الجديدة على فحوص الخصائص الزائدة ويفشل volume بـ TS2353.",
            ),
          },
          {
            text: bi(
              "Structural typing requires Settings to be implemented with the implements keyword.",
              "تتطلب الكتابة البنيوية تنفيذ Settings بالكلمة المفتاحية implements.",
            ),
            feedback: bi(
              "Incorrect. implements is for classes; object assignability is checked automatically by members.",
              "غير صحيح. الكلمة implements للأصناف أما إسناد الكائنات فيُفحص تلقائياً بالأعضاء.",
            ),
          },
          {
            text: bi(
              "Assigning d to Settings deletes volume from the runtime object.",
              "إسناد d إلى Settings يحذف volume من كائن وقت التشغيل.",
            ),
            feedback: bi(
              "Incorrect. Type annotations are erased and never modify runtime objects.",
              "غير صحيح. تُمحى تعليقات الأنواع ولا تعدّل كائنات وقت التشغيل أبداً.",
            ),
          },
        ],
      },
      {
        id: "quiz-strict-null",
        kind: "mcq",
        prompt: bi(
          "Which function compiles under strictNullChecks for interface Profile { bio?: string }?",
          "أي دالة تُترجم تحت strictNullChecks لـ interface Profile { bio?: string }؟",
        ),
        options: [
          {
            text: bi(
              "function bioLength(p: Profile) { return p.bio?.length ?? 0; }",
              "function bioLength(p: Profile) { return p.bio?.length ?? 0; }",
            ),
            correct: true,
            feedback: bi(
              "Correct. Optional chaining yields number | undefined and ?? 0 returns a number.",
              "صحيح. يعطي التسلسل الاختياري number | undefined ويعيد ?? 0 عدداً.",
            ),
          },
          {
            text: bi(
              "function bioLength(p: Profile) { return p.bio.length; }",
              "function bioLength(p: Profile) { return p.bio.length; }",
            ),
            feedback: bi(
              "Incorrect. p.bio is possibly undefined, so this fails with TS18048.",
              "غير صحيح. قد تكون p.bio قيمة undefined لذا يفشل هذا بـ TS18048.",
            ),
          },
          {
            text: bi(
              "function bioLength(p: Profile) { return p.bio!.length; }",
              "function bioLength(p: Profile) { return p.bio!.length; }",
            ),
            feedback: bi(
              "Incorrect. The non-null assertion compiles but throws at runtime when bio is missing.",
              "غير صحيح. يُترجم تأكيد عدم القيمة null لكنه يرمي خطأً وقت التشغيل عندما تغيب bio.",
            ),
          },
          {
            text: bi(
              "function bioLength(p: Profile) { return p.bio.length || 0; }",
              "function bioLength(p: Profile) { return p.bio.length || 0; }",
            ),
            feedback: bi(
              "Incorrect. Reading p.bio.length still fails before || is evaluated.",
              "غير صحيح. قراءة p.bio.length ما زالت تفشل قبل تقييم ||.",
            ),
          },
        ],
      },
      {
        id: "quiz-inferred-shape",
        kind: "mcq",
        prompt: bi(
          "What is the inferred type of const frozen = { theme: \"dark\", pageSize: 20 } as const;?",
          "ما النوع المستنتج من const frozen = { theme: \"dark\", pageSize: 20 } as const;؟",
        ),
        options: [
          {
            text: bi(
              "{ readonly theme: \"dark\"; readonly pageSize: 20 }",
              "{ readonly theme: \"dark\"; readonly pageSize: 20 }",
            ),
            correct: true,
            feedback: bi(
              "Correct. as const preserves literal types and marks the properties readonly.",
              "صحيح. يحافظ as const على الأنواع الحرفية ويعلّم الخصائص للقراءة فقط.",
            ),
          },
          {
            text: bi(
              "{ theme: string; pageSize: number }",
              "{ theme: string; pageSize: number }",
            ),
            feedback: bi(
              "Incorrect. That is the inferred type without as const, where properties widen.",
              "غير صحيح. هذا هو النوع المستنتج دون as const حيث تتوسع الخصائص.",
            ),
          },
          {
            text: bi(
              "{ readonly theme: string; readonly pageSize: number }",
              "{ readonly theme: string; readonly pageSize: number }",
            ),
            feedback: bi(
              "Incorrect. as const preserves the literal \"dark\" and 20, not just readonly.",
              "غير صحيح. يحافظ as const على الحرفيين \"dark\" و20 لا على القراءة فقط فحسب.",
            ),
          },
          {
            text: bi(
              "Readonly<Record<string, string | number>>",
              "Readonly<Record<string, string | number>>",
            ),
            feedback: bi(
              "Incorrect. TypeScript keeps the specific keys theme and pageSize instead of widening to an index signature.",
              "غير صحيح. يحتفظ TypeScript بالمفتاحين المحددين theme وpageSize بدلاً من التوسع إلى توقيع فهرسة.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "How does TypeScript infer types, and how do structural typing and excess property checks affect assignability?",
          "كيف يستنتج TypeScript الأنواع وكيف تؤثر الكتابة البنيوية وفحوص الخصائص الزائدة في قابلية الإسناد؟",
        ),
        answer: bi(
          "TypeScript infers from initializers: a const primitive keeps its literal type such as \"dark\", while let variables and mutable object properties widen to string, number or boolean. as const preserves literal types and makes properties readonly. Structural typing decides assignability by members, not names: an object satisfies an interface when it has every required property with a compatible type, so class instances, plain objects and test fixtures can be interchangeable. Extra properties on an existing variable are allowed, but a fresh object literal written directly in a typed assignment or argument goes through excess property checks and an unknown key fails with TS2353. That check protects creation sites from typos but is not a runtime guarantee; annotations are erased, so values crossing storage or network boundaries should still be validated.",
          "يستنتج TypeScript من القيم الأولية: فيحتفظ ثابت النوع الأولي بنوعه الحرفي مثل \"dark\" بينما تتوسع متغيرات let وخصائص الكائنات القابلة للتعديل إلى string أو number أو boolean ويحافظ as const على الأنواع الحرفية ويجعل الخصائص للقراءة فقط. وتقرر الكتابة البنيوية قابلية الإسناد بالأعضاء لا بالأسماء: فيحقق الكائن الواجهة عندما يملك كل خاصية مطلوبة بنوع متوافق لذا يمكن تبديل مثيلات الأصناف والكائنات العادية وبيانات الاختبار. وتُسمح الخصائص الزائدة على متغير موجود أما الكائن الحرفي الجديد المكتوب مباشرةً في إسناد أو معطى مهيكل فيمر بفحوص الخصائص الزائدة ويفشل المفتاح غير المعروف بـ TS2353. ويحمي ذلك الفحص مواقع الإنشاء من الأخطاء المطبعية لكنه ليس ضماناً وقت التشغيل إذ تُمحى التعليقات لذا يجب التحقق من القيم العابرة للتخزين أو الشبكة.",
        ),
      },
      {
        question: bi(
          "What does strictNullChecks change, and how do you fix common null and undefined errors?",
          "ماذا يغيّر strictNullChecks وكيف تصلح أخطاء null وundefined الشائعة؟",
        ),
        answer: bi(
          "With strictNullChecks, null and undefined become distinct types that are not assignable to string, number or other unrelated types. Optional properties and parameters include undefined in their type, so reading a member on profile.bio or returning input?: number directly is rejected until you narrow the value. Fix errors with explicit checks such as if (value !== null), optional chaining profile.bio?.toUpperCase() or nullish coalescing input ?? 20. Prefer ?? over || so valid falsy values such as 0, false and an empty string are not replaced. Avoid non-null assertions and casts; if a value is genuinely optional in data, model it with ? or | null and let callers handle absence. At runtime, validate untrusted payloads because strictNullChecks only analyzes code, not JSON.",
          "مع strictNullChecks تصبح القيمتان null وundefined نوعين منفصلين غير قابلين للإسناد إلى string أو number أو أنواع أخرى غير ذات صلة. وتُدرج الخصائص والمعطيات الاختيارية القيمة undefined في نوعها لذا تُرفض قراءة عضو على profile.bio أو إعادة input?: number مباشرةً حتى تضيّق القيمة. وأصلح الأخطاء بفحوص صريحة مثل if (value !== null) أو التسلسل الاختياري profile.bio?.toUpperCase() أو الدمج الصفري input ?? 20. وفضّل ?? على || حتى لا تُستبدل القيم الصحيحة الخاطئة منطقياً مثل 0 وfalse والنص الفارغ. وتجنّب تأكيدات عدم القيمة null والتحويلات وإذا كانت القيمة اختيارية فعلاً في البيانات فانمذجها بـ ? أو | null ودع المستدعين يعالجون الغياب. ووقت التشغيل تحقق من الحمولات غير الموثوقة لأن strictNullChecks يحلل الكود فقط لا JSON.",
        ),
      },
    ],
    summary: [
      bi(
        "Inference keeps literal types for const primitives, widens let variables and mutable object properties, and preserves literals with as const.",
        "يحتفظ الاستنتاج بالأنواع الحرفية لثوابت الأنواع الأولية ويوسّع متغيرات let وخصائص الكائنات القابلة للتعديل ويحافظ على الحرفيات بـ as const.",
      ),
      bi(
        "Structural typing checks required members rather than names, so compatible plain objects and class instances are assignable; extra keys on variables remain at runtime.",
        "تفحص الكتابة البنيوية الأعضاء المطلوبة لا الأسماء فتُسند الكائنات العادية ومثيلات الأصناف المتوافقة وتبقى المفاتيح الزائدة على المتغيرات وقت التشغيل.",
      ),
      bi(
        "Fresh object literals get excess property checks (TS2353) that catch typos and extra keys at creation sites only.",
        "تحصل الكائنات الحرفية الجديدة على فحوص الخصائص الزائدة (TS2353) التي تكشف الأخطاء المطبعية والمفاتيح الزائدة عند مواقع الإنشاء فقط.",
      ),
      bi(
        "strictNullChecks makes null and undefined visible in types, requiring if checks, optional chaining, ?? fallbacks or explicit annotations to satisfy TS2322, TS18047 and TS18048.",
        "يجعل strictNullChecks القيمتين null وundefined ظاهرتين في الأنواع ويتطلب فحوص if أو التسلسل الاختياري أو بدائل ?? أو تعليقات صريحة لإرضاء TS2322 وTS18047 وTS18048.",
      ),
    ],
    mastery: [
      bi(
        "I can predict inferred types for const, let, object properties and as const and fix widening problems with annotations.",
        "أستطيع توقع الأنواع المستنتجة لـ const وlet وخصائص الكائنات وas const وإصلاح مشاكل التوسيع بالتعليقات.",
      ),
      bi(
        "I can apply structural typing to plain objects and class instances and explain why extra keys on variables survive at runtime.",
        "أستطيع تطبيق الكتابة البنيوية على الكائنات العادية ومثيلات الأصناف وشرح سبب بقاء المفاتيح الزائدة على المتغيرات وقت التشغيل.",
      ),
      bi(
        "I can distinguish when TS2353 fires for fresh literals and demonstrate TS2741 and TS2322 with invalid settings values.",
        "أستطيع تمييز متى يظهر TS2353 للكائنات الحرفية الجديدة وإظهار TS2741 وTS2322 بقيم إعدادات غير صالحة.",
      ),
      bi(
        "I can handle optional and nullable values with strictNullChecks without using any, ! or @ts-ignore.",
        "أستطيع معالجة القيم الاختيارية والقابلة للعدم مع strictNullChecks دون any أو ! أو @ts-ignore.",
      ),
    ],
  },
};
