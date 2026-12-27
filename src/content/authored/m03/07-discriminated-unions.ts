import { bi, type AuthoredLesson } from "../types";

export const discriminatedUnionsLesson: AuthoredLesson = {
  id: "m03-l16",
  moduleId: "m03",
  demo: "tsUnions",
  cover: "tsUnions",
  qualityVerified: true,
  overview: {
    hook: bi(
      `A discriminated union ties each variant of a value to a literal tag such as status: "loading" | "success" | "error". Instead of three loose flags that can contradict each other, one status field tells the compiler exactly which other fields exist and which are impossible right now.`,
      `يربط الاتحاد المميّز (Discriminated union) كل صورة من صور القيمة بوسم حرفي مثل status: "loading" | "success" | "error". فبدلاً من ثلاثة أعلام منفصلة قد تتناقض معاً يخبر حقل status واحد المترجم بالحقول الموجودة فعلاً وبالحقول المستحيلة في تلك اللحظة.`,
    ),
    why: bi(
      `Loading screens built from booleans quickly collect impossible combinations: isLoading true while data is stale, or an error message shown next to a success payload. A discriminated union makes those states unrepresentable because loading has no data property and success requires data. Switching on the tag narrows the whole object, and an assertNever helper turns a forgotten branch when a new variant is added into a compile-time error instead of a silent fallback.`,
      `تتجمع في شاشات التحميل المبنية على قيم منطقية تركيبات مستحيلة سريعاً: isLoading صحيحة مع بيانات قديمة أو رسالة خطأ تظهر بجانب حمولة نجاح. ويجعل الاتحاد المميّز تلك الحالات غير قابلة للتمثيل لأن loading لا يملك خاصية data وsuccess يتطلب data. والتبديل على الوسم يضيّق الكائن كله ويدمج مساعد assertNever فرعاً منسياً عند إضافة صورة جديدة في خطأ ترجمة بدلاً من بديل صامت.`,
    ),
    useCases: [
      {
        title: bi("Loading, success and error screens", "شاشات التحميل والنجاح والخطأ"),
        detail: bi(
          "Model every network screen as RequestState<T> so data is only reachable in the success branch and the message only exists in the error branch.",
          "انمذج كل شاشة شبكة كـ RequestState<T> لتكون البيانات متاحة فقط في فرع النجاح والرسالة موجودة فقط في فرع الخطأ.",
        ),
      },
      {
        title: bi("Form wizards and multi-step flows", "معالجات النماذج والتدفقات متعددة الخطوات"),
        detail: bi(
          "Give each step a discriminant such as kind: \"details\" | \"payment\" | \"review\" so each payload is paired with its own screen.",
          "امنح كل خطوة مميزاً مثل kind: \"details\" | \"payment\" | \"review\" ليقترن كل حمل بخطوته الخاصة.",
        ),
      },
      {
        title: bi("Actions and reducers", "الإجراءات والمخفضات"),
        detail: bi(
          "Describe every allowed action as a tagged object so a reducer checks action.type and receives the exact payload for that action.",
          "صف كل إجراء مسموح ككائن موسوم ليفحص المخفض action.type ويستلم الحمولة الدقيقة لذلك الإجراء.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can declare type aliases, interfaces and literal unions such as \"idle\" | \"loading\".",
        "تستطيع إعلان الأسماء المستعارة للأنواع والواجهات والاتحادات الحرفية مثل \"idle\" | \"loading\".",
      ),
      bi(
        "You can narrow a union with typeof and if checks under strict mode.",
        "تستطيع تضييق الاتحاد بـ typeof وفحوص if تحت الوضع الصارم.",
      ),
    ],
    objectives: [
      bi(
        "Define a discriminated union with one literal tag and variant-specific payload fields.",
        "عرّف اتحاداً مميزاً بوسم حرفي واحد وحقول حمولة خاصة بكل صورة.",
      ),
      bi(
        "Narrow variants with if checks and an exhaustive switch that ends in an assertNever helper.",
        "ضيّق الصور بفحوص if وswitch شامل ينتهي بمساعد assertNever.",
      ),
      bi(
        "Model loading, success and error UI states plus actions and reject invalid state literals at compile time.",
        "انمذج حالات واجهة التحميل والنجاح والخطأ والإجراءات وارفض كائنات الحالة غير الصالحة وقت الترجمة.",
      ),
    ],
    outcomes: [
      bi(
        "You can implement RequestState<T> with loading, success and error variants and narrow it without casts.",
        "تستطيع تنفيذ RequestState<T> بصور loading وsuccess وerror وتضييقه دون تحويلات.",
      ),
      bi(
        "You can write an exhaustive switch whose default branch calls assertNever(value: never).",
        "تستطيع كتابة switch شامل يستدعي فرعه الافتراضي assertNever(value: never).",
      ),
      bi(
        "You can explain why adding a new variant makes incomplete switches fail to compile.",
        "تستطيع شرح سبب فشل التبديلات غير المكتملة في الترجمة عند إضافة صورة جديدة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `A discriminated union is a union of object types that share one literal property, called the discriminant or tag. Checking the tag tells TypeScript which member of the union is present, so only the fields of that variant remain accessible. This is the main tool for modelling UI state and actions without impossible combinations.`,
      `الاتحاد المميّز اتحاد أنواع كائنات تشترك في خاصية حرفية واحدة تسمى المميّز أو الوسم. وفحص الوسم يخبر TypeScript بأي عضو من الاتحاد موجود فلا تبقى متاحة إلا حقول تلك الصورة. وهذه هي الأداة الأساسية لنمذجة حالة الواجهة والإجراءات دون تركيبات مستحيلة.`,
    ),
    sections: [
      {
        id: "tagged-unions",
        heading: bi("A literal tag makes impossible states unrepresentable", "الوسم الحرفي يجعل الحالات المستحيلة غير قابلة للتمثيل"),
        body: [
          bi(
            `Without a union, developers often write interface State { loading: boolean; data?: Task[]; error?: string }. Nothing stops a value from having loading true, data left over from a previous request and an error message at the same time. Every renderer must then guess which flag wins. A discriminated union instead lists the allowed shapes explicitly: { status: "loading" } has no data or error, { status: "success"; data: Task[] } always has data, and { status: "error"; message: string } always has a message.`,
            `بدون اتحاد يكتب المطورون عادةً interface State { loading: boolean; data?: Task[]; error?: string }. ولا شيء يمنع قيمة من امتلاك loading صحيحة مع بيانات متبقية من طلب سابق ورسالة خطأ في الوقت نفسه. وعلى كل دالة عرض أن تخمّن أي علم يفوز. أما الاتحاد المميّز فيسرد الأشكال المسموحة صراحةً: { status: "loading" } بلا data أو error و{ status: "success"; data: Task[] } يملك data دائماً و{ status: "error"; message: string } يملك message دائماً.`,
          ),
          bi(
            `The tag should be a string literal type such as "loading" | "success" | "error", not a wide string and not a boolean. Each member declares the tag with a different literal value so TypeScript can use it as a discriminant. The union can be generic, such as RequestState<T>, so the same state model works for Task[], User or Order. You create only the three valid shapes, often through small helper functions or a reducer, and the compiler rejects literals that mix tags or omit required payload fields.`,
            `ينبغي أن يكون الوسم نوعاً نصياً حرفياً مثل "loading" | "success" | "error" لا نصاً عريضاً ولا قيمة منطقية. ويعلن كل عضو الوسم بقيمة حرفية مختلفة ليستخدمه TypeScript كمميّز. ويمكن أن يكون الاتحاد عاماً مثل RequestState<T> ليعمل نموذج الحالة نفسه مع Task[] أو User أو Order. ولا تنشئ إلا الأشكال الثلاثة الصالحة غالباً عبر دوال مساعدة صغيرة أو مخفض ويرفض المترجم الكائنات التي تخلط الوسوم أو تحذف حقول حمولة مطلوبة.`,
          ),
        ],
        code: [
          {
            label: "RequestState<T> as a discriminated union",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

const loading: RequestState<Task[]> = { status: "loading" };
const success: RequestState<Task[]> = {
  status: "success",
  data: [{ id: "t-1", title: "Tea" }],
};
const failure: RequestState<Task[]> = { status: "error", message: "Network down" };

console.log(loading.status, success.status, failure.status); // loading success error
console.log(success.data.length, failure.message); // 1 Network down

// Invalid shapes are rejected at compile time:
// const missingData: RequestState<Task[]> = { status: "success" };
// const loadingWithData: RequestState<Task[]> = { status: "loading", data: [] };
// const unknownStatus: RequestState<Task[]> = { status: "ready" };`,
          },
        ],
        terms: [
          {
            term: "Discriminated union",
            definition: bi(
              "A union of object types sharing a literal tag property that lets the compiler narrow between variants.",
              "اتحاد أنواع كائنات تشترك في خاصية وسم حرفية تتيح للمترجم التضييق بين الصور.",
            ),
          },
          {
            term: "Discriminant",
            definition: bi(
              "The shared literal property, such as status or kind, whose value identifies the active variant.",
              "الخاصية الحرفية المشتركة مثل status أو kind التي تحدد قيمتها الصورة النشطة.",
            ),
          },
          {
            term: "Variant",
            definition: bi(
              "One member object type of a discriminated union, with its own tag value and payload fields.",
              "أحد أنواع الكائنات الأعضاء في الاتحاد المميّز بقيمة وسم وحقول حمولة خاصتين به.",
            ),
          },
        ],
      },
      {
        id: "narrowing-exhaustiveness",
        heading: bi("Narrowing on the tag and proving exhaustiveness with never", "التضييق على الوسم وإثبات الشمول بـ never"),
        body: [
          bi(
            `Checking if (state.status === "success") narrows state to the success member, so state.data is available in that branch and state.message is not. A switch statement on state.status narrows every case in the same way. TypeScript understands literal comparisons on a readonly or const tag; if the property is typed as plain string, no narrowing happens, so keep the tag a literal union. After an early return in each case, code below the switch only runs for branches that were not returned.`,
            `فحص if (state.status === "success") يضيّق state إلى عضو النجاح فتتوفر state.data في ذلك الفرع ولا تتوفر state.message. وswitch على state.status يضيّق كل حالة بالطريقة نفسها. ويفهم TypeScript مقارنات القيم الحرفية على وسم للقراءة فقط أو ثابت أما إذا هُكلت الخاصية كنص عادي فلا يحدث تضييق لذا أبقِ الوسم اتحاداً حرفياً. وبعد الإعادة المبكرة في كل حالة لا يعمل الكود التالي للـ switch إلا للفروع التي لم تُعِد.`,
          ),
          bi(
            `The default branch is where exhaustiveness lives. Write function assertNever(value: never): never { throw new Error("Unexpected value: " + JSON.stringify(value)); } and call it in default. If every variant is handled, state has been narrowed to never by the time default runs, so the call compiles. If someone later adds a variant and forgets a case, state is no longer never there and the compiler reports TS2345, pointing at every incomplete switch. This is far safer than a default return that hides new states.`,
            `فرع default هو موضع الشمول. اكتب function assertNever(value: never): never { throw new Error("Unexpected value: " + JSON.stringify(value)); } واستدعها في default. فإذا عُولجت كل الصور يكون state قد ضُيّق إلى never عند تنفيذ default فيُترجم الاستدعاء. وإذا أضاف أحد لاحقاً صورة ونسي حالة لم يعد state من نوع never هناك فيبلّغ المترجم عن TS2345 في كل switch غير مكتمل. وهذا أكثر أماناً بكثير من فرع default يعيد قيمة ويخفي الحالات الجديدة.`,
          ),
        ],
        code: [
          {
            label: "Narrowing and an exhaustive switch",
            language: "ts",
            code: `type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function assertNever(value: never): never {
  throw new Error("Unexpected state: " + JSON.stringify(value));
}

function describeTasks(state: RequestState<string[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading tasks...";
    case "success":
      return state.data.length + " tasks loaded: " + state.data.join(", ");
    case "error":
      return "Could not load tasks: " + state.message;
    default:
      return assertNever(state);
  }
}

console.log(describeTasks({ status: "loading" })); // Loading tasks...
console.log(describeTasks({ status: "success", data: ["Tea", "Bread"] })); // 2 tasks loaded: Tea, Bread
console.log(describeTasks({ status: "error", message: "Network down" })); // Could not load tasks: Network down

const state: RequestState<string[]> = { status: "success", data: ["Tea"] };
if (state.status === "success") {
  console.log(state.data[0]); // Tea
}
// console.log(state.data); // TS2339: Property 'data' does not exist on type 'RequestState<string[]>'.`,
          },
        ],
        terms: [
          {
            term: "Narrowing",
            definition: bi(
              "Refining a union to one member inside a branch after checking its discriminant or another guard.",
              "تضييق اتحاد إلى عضو واحد داخل فرع بعد فحص مميّزه أو حارس آخر.",
            ),
          },
          {
            term: "Exhaustiveness",
            definition: bi(
              "Handling every possible variant of a union so the remaining value is never in the fallback branch.",
              "معالجة كل صورة ممكنة من الاتحاد لتصبح القيمة المتبقية never في الفرع الاحتياطي.",
            ),
          },
          {
            term: "never",
            definition: bi(
              "The bottom type with no values, used here to prove that no union variant remains unhandled.",
              "النوع الأدنى الذي لا يملك قيماً ويُستخدم هنا لإثبات عدم بقاء أي صورة غير معالجة.",
            ),
          },
        ],
      },
      {
        id: "states-and-reducers",
        heading: bi("Modelling screens and transitions with tagged states", "نمذجة الشاشات والانتقالات بحالات موسومة"),
        body: [
          bi(
            `A real screen needs transitions as well as states. Model actions as another discriminated union, for example { type: "start" } | { type: "resolve"; data: Task[] } | { type: "reject"; message: string } | { type: "reset" }. A reducer takes the current state and an action and returns the next state. Switching on action.type gives the action-specific payload and returning RequestState<Task[]> makes the compiler check that every transition produces a valid state shape.`,
            `تحتاج الشاشة الحقيقية انتقالات إضافةً إلى الحالات. انمذج الإجراءات كاتحاد مميز آخر مثلاً { type: "start" } | { type: "resolve"; data: Task[] } | { type: "reject"; message: string } | { type: "reset" }. ويأخذ المخفض الحالة الحالية وإجراءً ويعيد الحالة التالية. والتبديل على action.type يمنح حمولة الإجراء الخاصة ويعيد RequestState<Task[]> فيتحقق المترجم من أن كل انتقال ينتج شكل حالة صالحاً.`,
          ),
          bi(
            `Transitions prevent invalid combinations by construction: the "resolve" action always carries data and moves directly to success, while "reject" carries a message and moves to error. The loading state never keeps old data, so stale results cannot flash beside a spinner. You can also model a refresh transition that keeps previous data as a separate status "refreshing" with its own data payload instead of overloading loading with an optional data field.`,
            `تمنع الانتقالات التركيبات غير الصالحة بالبناء: فالإجراء "resolve" يحمل data دائماً وينتقل مباشرةً إلى success بينما يحمل "reject" رسالة وينتقل إلى error. ولا تحتفظ حالة loading ببيانات قديمة لذا لا يمكن أن تظهر نتائج قديمة بجانب مؤشر التحميل. ويمكنك أيضاً نمذجة انتقال تحديث يحتفظ بالبيانات السابقة كحالة منفصلة "refreshing" بحمولة data خاصة بها بدلاً من زيادة تحميل loading بحقل data اختياري.`,
          ),
        ],
        code: [
          {
            label: "A reducer driven by tagged actions",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

type Action =
  | { type: "start" }
  | { type: "resolve"; data: Task[] }
  | { type: "reject"; message: string }
  | { type: "reset" };

function reduce(state: RequestState<Task[]>, action: Action): RequestState<Task[]> {
  switch (action.type) {
    case "start":
    case "reset":
      return { status: "loading" };
    case "resolve":
      return { status: "success", data: action.data };
    case "reject":
      return { status: "error", message: action.message };
    default:
      return assertNever(action);
  }
}

function assertNever(value: never): never {
  throw new Error("Unexpected action: " + JSON.stringify(value));
}

function label(state: RequestState<Task[]>): string {
  switch (state.status) {
    case "loading":
      return "loading";
    case "success":
      return "success:" + state.data.map((task) => task.title).join(",");
    case "error":
      return "error:" + state.message;
    default:
      return assertNever(state);
  }
}

let current: RequestState<Task[]> = { status: "loading" };
current = reduce(current, { type: "resolve", data: [{ id: "t-1", title: "Tea" }] });
console.log(label(current)); // success:Tea
current = reduce(current, { type: "reject", message: "Timeout" });
console.log(label(current)); // error:Timeout
current = reduce(current, { type: "reset" });
console.log(label(current)); // loading`,
          },
        ],
        terms: [
          {
            term: "State transition",
            definition: bi(
              "A move from one valid variant to another, usually triggered by a tagged action or event.",
              "انتقال من صورة صالحة إلى أخرى يحرّكه عادةً إجراء أو حدث موسوم.",
            ),
          },
          {
            term: "Reducer",
            definition: bi(
              "A function that receives the current state and an action and returns the next state without mutating the previous one.",
              "دالة تستلم الحالة الحالية وإجراءً وتعيد الحالة التالية دون تعديل السابقة.",
            ),
          },
          {
            term: "Tagged action",
            definition: bi(
              "An object with a literal type field and a payload specific to that action, used as input to a reducer.",
              "كائن فيه حقل نوع حرفي وحمولة خاصة بذلك الإجراء يُستخدم مدخلاً للمخفض.",
            ),
          },
        ],
      },
      {
        id: "validation-limits",
        heading: bi("Validation, literal errors and runtime limits", "التحقق وأخطاء الكائنات والحدود وقت التشغيل"),
        body: [
          bi(
            `Discriminated unions are erased at runtime: they guide the compiler and your autocomplete but add no checks to the emitted JavaScript. Values built directly as fresh object literals are checked strictly. Assigning { status: "success" } to RequestState<Task[]> fails because data is missing, adding data to a loading literal fails excess property checking, and an unknown status such as "ready" fails because it is not in the literal union. Use type annotations on variables and function parameters so these checks happen at the creation site.`,
            `تُمحى الاتحادات المميزة وقت التشغيل فهي ترشد المترجم والإكمال التلقائي لكنها لا تضيف فحوصاً إلى JavaScript الناتجة. وتُفحص القيم المبنية مباشرةً ككائنات حرفية جديدة بصرامة. فإسناد { status: "success" } إلى RequestState<Task[]> يفشل لأن data مفقودة وإضافة data إلى كائن loading يفشل في فحص الخصائص الزائدة وstatus غير المعروف مثل "ready" يفشل لأنه ليس في الاتحاد الحرفي. استخدم تعليقات الأنواع على المتغيرات ومعطيات الدوال لتحدث هذه الفحوص عند موقع الإنشاء.`,
          ),
          bi(
            `At runtime, data from JSON, storage or an API event still arrives as unknown and must be validated before it is treated as a RequestState. A cast such as payload as RequestState<Task[]> does not check that status is a known literal or that success includes data. Keep network parsing in a separate validator that returns a typed state only after inspecting the discriminant and payload, and build local states through typed helpers or reducers. Also avoid boolean flags in parallel with status; they reintroduce the impossible states the union removed.`,
            `وقت التشغيل تصل البيانات من JSON أو التخزين أو حدث API ما زالت unknown ويجب التحقق منها قبل معاملتها كـ RequestState. فالتحويل مثل payload as RequestState<Task[]> لا يتحقق من أن status قيمة حرفية معروفة ولا من أن success يتضمن data. أبقِ تحليل الشبكة في مدقق منفصل يعيد حالة مهيكلة فقط بعد فحص المميّز والحمولة وابنِ الحالات المحلية عبر دوال مساعدة مهيكلة أو مخفضات. وتجنّب أيضاً القيم المنطقية الموازية لـ status لأنها تعيد الحالات المستحيلة التي أزالها الاتحاد.`,
          ),
        ],
        callout: {
          tone: "warning",
          title: bi("No runtime checks are generated", "لا تُنشأ فحوص وقت تشغيل"),
          body: bi(
            "Discriminated unions validate code you write, not data you receive. A JSON object cast to RequestState can still have an unknown status or missing data, so validate untrusted payloads with real runtime guards.",
            "تتحقق الاتحادات المميزة من الكود الذي تكتبه لا من البيانات التي تستلمها. فكائن JSON المحوّل إلى RequestState قد يملك status غير معروف أو data مفقودة لذا تحقق من الحمولات غير الموثوقة بحرّاس وقت تشغيل حقيقية.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Three sealed envelopes with different contents", "ثلاثة مغلفات مختومة بمحتويات مختلفة"),
      body: bi(
        `Picture three sealed envelopes labeled loading, success and error. The loading envelope is thin because it carries nothing inside. The success envelope always contains data, and the error envelope always contains a message. You cannot peek into the data pocket of a loading envelope because it does not exist; you must first read the label. An exhaustive switch opens every envelope type, and assertNever is the rule that says no other label is allowed.`,
        `تخيل ثلاثة مغلفات مختومة موسومة loading وsuccess وerror. مغلف loading رقيق لأنه لا يحمل شيئاً بالداخل ومغلف success يحتوي data دائماً ومغلف error يحتوي message دائماً. ولا تستطيع النظر في جيب data لمغلف loading لأنه غير موجود بل يجب أن تقرأ الملصق أولاً. وswitch الشامل يفتح كل أنواع المغلفات وassertNever هي القاعدة التي تقول إنه لا يُسمح بأي ملصق آخر.`,
      ),
    },
    check: {
      prompt: bi(
        "Which object literal is a valid RequestState<number> value?",
        "أي كائن حرفي هو قيمة صالحة من نوع RequestState<number>؟",
      ),
      code: {
        label: "TypeScript (strict)",
        language: "ts",
        code: `type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };`,
      },
      options: [
        {
          text: bi('{ status: "success", data: 42 }', '{ status: "success", data: 42 }'),
          correct: true,
          feedback: bi(
            "Correct. The success variant requires data of type T and 42 is a valid number.",
            "صحيح. تتطلب صورة success الحقل data من النوع T والقيمة 42 عدد صالح.",
          ),
        },
        {
          text: bi('{ status: "success" }', '{ status: "success" }'),
          feedback: bi(
            "Incorrect. The success variant requires data; omitting it fails with TS2741.",
            "غير صحيح. تتطلب صورة success الحقل data وحذفه يفشل بـ TS2741.",
          ),
        },
        {
          text: bi('{ status: "loading", data: 0 }', '{ status: "loading", data: 0 }'),
          feedback: bi(
            "Incorrect. The loading variant has no data property, so a fresh literal with data fails TS2353.",
            "غير صحيح. صورة loading لا تملك خاصية data لذا يفشل الكائن الحرفي الجديد الذي يحتويها بـ TS2353.",
          ),
        },
        {
          text: bi('{ status: "error", message: 500 }', '{ status: "error", message: 500 }'),
          feedback: bi(
            "Incorrect. The error variant declares message as a string, not a number.",
            "غير صحيح. تعلن صورة error أن message نص لا عدد.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Discriminated unions lab on the right to render all three request states, run an exhaustive switch and type-check invalid literals. Then create the four files below in Command Prompt and verify each with npx tsc --noEmit --strict and node.",
      "استخدم مختبر الاتحادات المميزة على اليمين لعرض حالات الطلب الثلاث وتشغيل switch شامل وفحص كائنات غير صالحة. ثم أنشئ الملفات الأربعة أدناه في Command Prompt وتحقّق من كلاً منها بـ npx tsc --noEmit --strict وnode.",
    ),
    steps: [
      {
        id: "state-step",
        title: bi("Model loading, success and error states with one switch", "انمذج حالات التحميل والنجاح والخطأ بـ switch واحد"),
        goal: bi(
          "Define RequestState<T>, create the three variants and describe each one with an exhaustive switch.",
          "عرّف RequestState<T> وأنشئ الصور الثلاث ووصف كل واحدة بـ switch شامل.",
        ),
        explanation: [
          bi(
            "Create state.ts with Task, RequestState<T> and assertNever. Write renderState(state) using a switch over state.status with all three cases and default assertNever(state). Print all three states, run tsc and node, then remove the error case and confirm the compiler rejects the default call.",
            "أنشئ state.ts فيه Task وRequestState<T> وassertNever. واكتب renderState(state) باستخدام switch على state.status بالحالات الثلاث وفرع default يستدعي assertNever(state). واطبع الحالات الثلاث وشغّل tsc وnode ثم احذف حالة الخطأ وتأكد من رفض المترجم لاستدعاء default.",
          ),
        ],
        code: [
          {
            label: "state.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function assertNever(value: never): never {
  throw new Error("Unexpected state: " + JSON.stringify(value));
}

function renderState(state: RequestState<Task[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading tasks...";
    case "success":
      return state.data.length + " tasks: " + state.data.map((task) => task.title).join(", ");
    case "error":
      return "Error: " + state.message;
    default:
      return assertNever(state);
  }
}

const states: RequestState<Task[]>[] = [
  { status: "loading" },
  { status: "success", data: [{ id: "t-1", title: "Tea" }, { id: "t-2", title: "Bread" }] },
  { status: "error", message: "Network down" },
];

for (const state of states) {
  console.log(renderState(state));
}
// Loading tasks...
// 2 tasks: Tea, Bread
// Error: Network down`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints Loading tasks..., then 2 tasks: Tea, Bread, then Error: Network down. Deleting the error case makes tsc report TS2345 at assertNever because state is no longer never.",
          "يمر الفحص الصارم ويطبع node القيمة Loading tasks... ثم 2 tasks: Tea, Bread ثم Error: Network down. وحذف حالة الخطأ يجعل tsc يبلّغ عن TS2345 عند assertNever لأن state لم تعد never.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict state.ts and node state.ts. Then remove the error case and confirm tsc rejects assertNever(state) under strict mode.",
          "شغّل npx tsc --noEmit --strict state.ts وnode state.ts ثم احذف حالة الخطأ وتأكد من رفض tsc للاستدعاء assertNever(state) تحت الوضع الصارم.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2345: Argument of type 'RequestState<Task[]>' is not assignable to parameter of type 'never'.",
              "الخطأ TS2345: المعطى من النوع 'RequestState<Task[]>' غير قابل للإسناد إلى المعطى من النوع 'never'.",
            ),
            fix: bi(
              "One variant is not handled in the switch. Add the missing case; do not cast state to never or delete assertNever.",
              "هناك صورة غير معالجة في switch. أضف الحالة المفقودة ولا تحوّل state إلى never ولا تحذف assertNever.",
            ),
          },
        ],
      },
      {
        id: "shapes-step",
        title: bi("Write an exhaustive area switch over a Shape union", "اكتب switch شاملاً للمساحة على اتحاد Shape"),
        goal: bi(
          "Define circle, square and rectangle variants with kind tags and compute areas with an exhaustive switch.",
          "عرّف صور الدائرة والمربع والمستطيل بوسوم kind واحسب المساحات بـ switch شامل.",
        ),
        explanation: [
          bi(
            "Create shapes.ts with type Shape = circle | square | rectangle using kind tags. Write area(shape) with switch, cases that read only their own fields, and default assertNever(shape). Print the three areas, run tsc and node, then comment out the square case and record the compiler error before restoring it.",
            "أنشئ shapes.ts فيه type Shape بصور دائرة ومربع ومستطيل بوسوم kind. واكتب area(shape) بـ switch وحالات تقرأ حقولها فقط وdefault يستدعي assertNever(shape). واطبع المساحات الثلاث وشغّل tsc وnode ثم علّق حالة المربع وسجّل خطأ المترجم قبل إعادتها.",
          ),
        ],
        code: [
          {
            label: "shapes.ts",
            language: "ts",
            code: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function assertNever(value: never): never {
  throw new Error("Unexpected shape: " + JSON.stringify(value));
}

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.side * shape.side;
    case "rectangle":
      return shape.width * shape.height;
    default:
      return assertNever(shape);
  }
}

const circle: Shape = { kind: "circle", radius: 2 };
const square: Shape = { kind: "square", side: 3 };
const rectangle: Shape = { kind: "rectangle", width: 4, height: 5 };

console.log(area(circle).toFixed(2)); // 12.57
console.log(area(square), area(rectangle)); // 9 20

// Invalid shapes — TS2322 / TS2353:
// const badRadius: Shape = { kind: "circle", radius: "2" };
// const extra: Shape = { kind: "square", side: 3, radius: 4 };`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints 12.57 followed by 9 20. Uncommenting badRadius or extra fails type checking with TS2322 or TS2353.",
          "يمر الفحص الصارم ويطبع node القيمة 12.57 ثم 9 20. وإزالة التعليق عن badRadius أو extra تفشل فحص الأنواع بـ TS2322 أو TS2353.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict shapes.ts and node shapes.ts, then remove one case from area and confirm assertNever fails until the case returns.",
          "شغّل npx tsc --noEmit --strict shapes.ts وnode shapes.ts ثم احذف حالة من area وتأكد من فشل assertNever حتى تعيد الحالة.",
        ),
      },
      {
        id: "reducer-step",
        title: bi("Drive RequestState with a reducer of tagged actions", "حرّك RequestState بمخفض لإجراءات موسومة"),
        goal: bi(
          "Model start, resolve, reject and reset actions and inspect each resulting state.",
          "انمذج إجراءات start وresolve وreject وreset وافحص كل حالة ناتجة.",
        ),
        explanation: [
          bi(
            "Create reducer.ts with RequestState<Task[]> and a tagged Action union. Write reduce(state, action) with an exhaustive switch over action.type and assertNever in default. Run start, resolve, reject and reset in sequence, printing a label after each step. The original state objects must never be mutated.",
            "أنشئ reducer.ts فيه RequestState<Task[]> واتحاد Action موسوم. واكتب reduce(state, action) بـ switch شامل على action.type وassertNever في default. وشغّل start وresolve وreject وreset بالتتابع واطبع تسمية بعد كل خطوة. ولا يجب تعديل كائنات الحالة الأصلية أبداً.",
          ),
        ],
        code: [
          {
            label: "reducer.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

type Action =
  | { type: "start" }
  | { type: "resolve"; data: Task[] }
  | { type: "reject"; message: string }
  | { type: "reset" };

function assertNever(value: never): never {
  throw new Error("Unexpected action: " + JSON.stringify(value));
}

function reduce(state: RequestState<Task[]>, action: Action): RequestState<Task[]> {
  switch (action.type) {
    case "start":
    case "reset":
      return { status: "loading" };
    case "resolve":
      return { status: "success", data: action.data };
    case "reject":
      return { status: "error", message: action.message };
    default:
      return assertNever(action);
  }
}

function log(state: RequestState<Task[]>): string {
  switch (state.status) {
    case "loading":
      return "loading";
    case "success":
      return "success:" + state.data.map((task) => task.title).join(",");
    case "error":
      return "error:" + state.message;
    default:
      return assertNever(state);
  }
}

let state: RequestState<Task[]> = { status: "loading" };
console.log(log(state)); // loading
state = reduce(state, { type: "resolve", data: [{ id: "t-1", title: "Tea" }, { id: "t-2", title: "Bread" }] });
console.log(log(state)); // success:Tea,Bread
state = reduce(state, { type: "reject", message: "Timeout" });
console.log(log(state)); // error:Timeout
const previous = state;
state = reduce(state, { type: "reset" });
console.log(log(state), previous.status); // loading error

// Invalid action shapes:
// reduce(state, { type: "resolve" }); // TS2345: Property 'data' is missing
// reduce(state, { type: "refresh" }); // TS2345: '"refresh"' is not assignable to type ...`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints loading, success:Tea,Bread, error:Timeout and loading error. Removing a case from reduce or log makes assertNever fail; invalid actions fail type checking.",
          "يمر الوضع الصارم ويطبع node القيمة loading ثم success:Tea,Bread ثم error:Timeout ثم loading error. وحذف حالة من reduce أو log يفشل assertNever وتفشل الإجراءات غير الصالحة فحص الأنواع.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict reducer.ts and node reducer.ts, then uncomment each invalid reduce call and confirm TS2345 names the missing payload or unknown action type.",
          "شغّل npx tsc --noEmit --strict reducer.ts وnode reducer.ts ثم أزل التعليق عن كل استدعاء reduce غير صالح وتأكد من أن TS2345 يسمي الحمولة المفقودة أو نوع الإجراء غير المعروف.",
        ),
      },
      {
        id: "errors-step",
        title: bi("Record invalid state literals and unsafe property access", "سجّل كائنات الحالة غير الصالحة والوصول غير الآمن للخصائص"),
        goal: bi(
          "Trigger errors for missing data, extra fields, an unknown status and reading data before narrowing.",
          "أحدث أخطاء لبيانات مفقودة وحقول زائدة وstatus غير معروف وقراءة data قبل التضييق.",
        ),
        explanation: [
          bi(
            "Create state-errors.ts with RequestState<Task[]> and the three valid literals. Uncomment one invalid line at a time and record the error code: success without data, loading with data, status ready, and state.data.length without checking status first. Then fix each case by adding data, using the loading variant, using a known status and narrowing with if (state.status === \"success\").",
            "أنشئ state-errors.ts فيه RequestState<Task[]> والكائنات الثلاثة الصالحة. وأزل التعليق عن سطر غير صالح واحد في كل مرة وسجّل رمز الخطأ: success بلا data وloading مع data وstatus ready وstate.data.length دون فحص status أولاً. ثم أصلح كل حالة بإضافة data واستخدام صورة loading واستخدام status معروف والتضييق بـ if (state.status === \"success\").",
          ),
        ],
        code: [
          {
            label: "state-errors.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

const loading: RequestState<Task[]> = { status: "loading" };
const success: RequestState<Task[]> = { status: "success", data: [] };
const failure: RequestState<Task[]> = { status: "error", message: "Network down" };

// 1) Missing payload on success — TS2741
// const missingData: RequestState<Task[]> = { status: "success" };

// 2) Payload on loading — TS2353
// const wrongLoading: RequestState<Task[]> = { status: "loading", data: [] };

// 3) Unknown status literal — TS2322
// const unknown: RequestState<Task[]> = { status: "ready" };

// 4) Accessing variant data before narrowing — TS2339
// console.log(success.data[0].title);
// console.log(loading.data);

if (success.status === "success") {
  console.log(success.data.length, failure.status, loading.status); // 0 error loading
}`,
          },
        ],
        expected: bi(
          "The file compiles cleanly and node prints 0 error loading. Uncommenting the examples one at a time reports TS2741 for missing data, TS2353 for data on loading, TS2322 for the unknown status and TS2339 when reading data without narrowing.",
          "يُترجم الملف بلا أخطاء ويطبع node القيمة 0 error loading. وإزالة التعليق عن الأمثلة واحداً تلو الآخر تبلّغ عن TS2741 لبيانات مفقودة وTS2353 لبيانات على loading وTS2322 لـ status غير معروف وTS2339 عند قراءة data دون تضييق.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict state-errors.ts and fix each uncommented line by correcting the value or narrowing the union; confirm zero errors when all comments are restored.",
          "شغّل npx tsc --noEmit --strict state-errors.ts وأصلح كل سطر يُزال تعليقه بتصحيح القيمة أو تضييق الاتحاد وتأكد من صفر أخطاء عند إعادة كل التعليقات.",
        ),
      },
    ],
    finalResult: bi(
      "You can model loading, success and error states as a tagged union, narrow variants safely and prove every switch exhaustive with assertNever, while actions and reducers keep transitions impossible to mix up.",
      "تستطيع نمذجة حالات التحميل والنجاح والخطأ كاتحاد موسوم وتضييق الصور بأمان وإثبات شمول كل switch بـ assertNever بينما تمنع الإجراءات والمخفضات اختلاط الانتقالات.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes keep impossible states, hide new variants behind defaults or read variant payloads before the compiler can prove they exist.",
      "تُبقي هذه الأخطاء حالات مستحيلة أو تخفي الصور الجديدة خلف فروع افتراضية أو تقرأ حمولات الصور قبل أن يثبت المترجم وجودها.",
    ),
    items: [
      {
        id: "boolean-flag-soup",
        title: bi("Combining booleans and optional payloads into one loose state", "خلط القيم المنطقية والحمولات الاختيارية في حالة واحدة مرنة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
}

interface LooseState {
  loading: boolean;
  data?: Task[];
  error?: string;
}

const broken: LooseState = {
  loading: true,
  data: [{ id: "t-1", title: "Old result" }],
  error: "Network down",
};

console.log(broken.loading, broken.error, broken.data?.[0]?.title);
// true Network down Old result`,
        },
        why: bi(
          "Three independent flags allow a state that is loading, failed and carrying stale data at once. Every screen has to invent rules for which flag wins, and bugs appear when a new request starts but data or error from the previous one is not cleared. The type system cannot help because every combination is legal.",
          "تسمح ثلاثة أعلام مستقلة بحالة تكون قيد التحميل وفاشلة وتحمل بيانات قديمة معاً. فعلى كل شاشة اختراع قواعد لأي علم يفوز وتظهر الأخطاء عند بدء طلب جديد دون مسح بيانات الطلب السابق أو خطئه. ولا يستطيع نظام الأنواع المساعدة لأن كل تركيب قانوني.",
        ),
        error: "LooseState accepts loading: true together with data and error.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

const loading: RequestState<Task[]> = { status: "loading" };
const failure: RequestState<Task[]> = { status: "error", message: "Network down" };

console.log(loading.status, failure.status); // loading error
// { status: "loading", data: [] } is rejected by excess property checks.`,
        },
        fixExplanation: bi(
          "One status tag selects exactly one shape, so loading cannot carry stale data and error must carry a message. Impossible combinations are rejected before the code runs.",
          "وسم status واحد يختار شكلاً واحداً فقط لذا لا يمكن أن يحمل loading بيانات قديمة ويجب أن يحمل error رسالة. وتُرفض التركيبات المستحيلة قبل تشغيل الكود.",
        ),
      },
      {
        id: "data-before-narrow",
        title: bi("Reading a variant field before narrowing the union", "قراءة حقل صورة قبل تضييق الاتحاد"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function firstTitle(state: RequestState<Task[]>): string {
  return state.data[0].title;
  // TS2339: Property 'data' does not exist on type 'RequestState<Task[]>'.
}`,
        },
        why: bi(
          "Only the success variant owns a data property. Accessing state.data on the union asks the compiler to allow an operation that would crash when state is loading or error. The fix is to narrow on state.status and handle every branch, not to add data to the other variants or use as any.",
          "صورة success وحدها تملك خاصية data. وقراءة state.data على الاتحاد تطلب من المترجم السماح بعملية ستنهار عندما تكون الحالة loading أو error. والعلاج تضييق state.status ومعالجة كل فرع لا إضافة data إلى الصور الأخرى أو استخدام as any.",
        ),
        error: "TS2339: Property 'data' does not exist on type 'RequestState<Task[]>'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function firstTitle(state: RequestState<Task[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return state.data[0]?.title ?? "No tasks";
    case "error":
      return "Error: " + state.message;
    default:
      return assertNever(state);
  }
}

function assertNever(value: never): never {
  throw new Error("Unexpected state");
}

console.log(firstTitle({ status: "success", data: [{ id: "t-1", title: "Tea" }] })); // Tea`,
        },
        fixExplanation: bi(
          "Switch on the discriminant so each branch sees only the fields that exist there. Optional chaining handles an empty success array.",
          "بدّل على المميّز ليرى كل فرع الحقول الموجودة فيه فقط. ويعالج التسلسل الاختياري مصفوفة النجاح الفارغة.",
        ),
      },
      {
        id: "silent-default",
        title: bi("Using a silent default that hides new variants", "استخدام فرع افتراضي صامت يخفي الصور الجديدة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function renderMessage(state: RequestState<string[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return state.data.length + " tasks";
    default:
      return "Something went wrong";
  }
}

// Adding a new status such as "refreshing" still compiles
// and silently renders "Something went wrong" instead of failing.`,
        },
        why: bi(
          "A default branch that returns a generic string makes every switch look complete even when a variant is missing. The error message from the error state is dropped, and future statuses fall into the same wrong bucket without any compiler warning. Tests may pass because the wrong text is still a non-empty string.",
          "فرع default الذي يعيد نصاً عاماً يجعل كل switch يبدو مكتملاً حتى عند غياب صورة. وتُهمل رسالة حالة error وتقع الحالات المستقبلية في الخطأ نفسه دون أي تحذير من المترجم. وقد تنجح الاختبارات لأن النص الخاطئ يبقى نصاً غير فارغ.",
        ),
        error: "Error messages are lost and new variants silently return the fallback string.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function assertNever(value: never): never {
  throw new Error("Unexpected state: " + JSON.stringify(value));
}

function renderMessage(state: RequestState<string[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return state.data.length + " tasks";
    case "error":
      return "Something went wrong: " + state.message;
    default:
      return assertNever(state);
  }
}

console.log(renderMessage({ status: "error", message: "Network down" }));
// Something went wrong: Network down`,
        },
        fixExplanation: bi(
          "Handle every variant explicitly, show the real error message and call assertNever in default. A new variant then breaks compilation at every incomplete switch.",
          "عالج كل صورة صراحةً وأظهر رسالة الخطأ الحقيقية واستدعِ assertNever في default. وعندها تكسر الصورة الجديدة الترجمة في كل switch غير مكتمل.",
        ),
      },
      {
        id: "cast-state",
        title: bi("Casting parsed JSON to a state union without validation", "تحويل JSON المحلل إلى اتحاد حالة دون تحقق"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

const raw: unknown = JSON.parse('{"status":"success"}');
const state = raw as RequestState<string[]>;

function count(state: RequestState<string[]>): number {
  return state.status === "success" ? state.data.length : 0;
}

console.log(count(state));
// compiles; throws TypeError at runtime because data is undefined`,
        },
        why: bi(
          "The cast promises that raw is a RequestState without checking status or data. When the JSON lacks data, the success branch reads state.data.length on undefined and crashes. Discriminated unions are erased at runtime, so untrusted JSON must pass a real guard before being treated as a state.",
          "يعد التحويل بأن raw من نوع RequestState دون فحص status أو data. وعندما يفتقر JSON إلى data يقرأ فرع النجاح state.data.length على undefined فينهار. وتُمحى الاتحادات المميزة وقت التشغيل لذا يجب أن يمر JSON غير الموثوق بحارس حقيقي قبل معاملته كحالة.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'length')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function parseStringArrayState(raw: unknown): RequestState<string[]> | null {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  if (record.status === "loading") return { status: "loading" };
  if (record.status === "error" && typeof record.message === "string") {
    return { status: "error", message: record.message };
  }
  if (record.status === "success" && Array.isArray(record.data) && record.data.every((item) => typeof item === "string")) {
    return { status: "success", data: record.data };
  }
  return null;
}

const parsed: RequestState<string[]> | null = parseStringArrayState(JSON.parse('{"status":"success"}'));
console.log(parsed === null ? "Invalid state payload" : parsed.status); // Invalid state payload`,
        },
        fixExplanation: bi(
          "Validate the discriminant and its payload at the boundary, then return a fresh typed state or null. Keep casts out of parsing code.",
          "تحقق من المميّز وحمولته عند الحد ثم أعد حالة مهيكلة جديدة أو null. وأبقِ التحويلات بعيدةً عن كود التحليل.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both files in Command Prompt, check them with npx tsc --noEmit --strict and run the valid versions with node. Keep the invalid shapes as commented lines and record the exact error codes.",
      "أنشئ الملفين في Command Prompt وافحصهما بـ npx tsc --noEmit --strict وشغّل النسخ الصالحة بـ node. وأبقِ الأشكال غير الصالحة كأسطر معلّقة وسجّل رموز الأخطاء الدقيقة.",
    ),
    tasks: [
      {
        id: "request-state",
        kind: "code",
        title: bi("Model loading, success and error states with an exhaustive switch", "انمذج حالات التحميل والنجاح والخطأ بـ switch شامل"),
        instructions: [
          bi(
            "Create request-state.ts with Task, generic RequestState<T> (loading, success with data, error with message), assertNever and a tagged Action union (start, resolve, reject, reset). Implement reduce(state, action) and renderState(state) with exhaustive switches.",
            "أنشئ request-state.ts فيه Task وRequestState<T> العامة (loading وsuccess مع data وerror مع message) وassertNever واتحاد Action موسوم (start وresolve وreject وreset). ونفّذ reduce(state, action) وrenderState(state) بـ switch شاملين.",
          ),
          bi(
            "Run the four transitions from loading and print each rendered state. Then demonstrate invalid states as comments: success without data, loading with data and status \"ready\", and record the compiler error codes. Confirm removing the error case makes assertNever fail.",
            "شغّل الانتقالات الأربع من loading واطبع كل حالة معروضة. ثم أظهر حالات غير صالحة كتعليقات: success بلا data وloading مع data وstatus \"ready\" وسجّل رموز أخطاء المترجم. وتأكد من أن حذف حالة الخطأ يفشل assertNever.",
          ),
        ],
        hints: [
          bi(
            "Type the switch argument through the union and call assertNever(state) directly in default; any missing case leaves state as a non-never union there.",
            "اجعل وسيط switch من نوع الاتحاد واستدعِ assertNever(state) مباشرةً في default فأي حالة مفقودة تُبقي state اتحاداً غير never هناك.",
          ),
          bi(
            "Keep loading free of data and error in the type itself instead of clearing optional fields at runtime.",
            "أبقِ loading خالية من data وerror في النوع نفسه بدلاً من مسح الحقول الاختيارية وقت التشغيل.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
}

type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

type Action =
  | { type: "start" }
  | { type: "resolve"; data: Task[] }
  | { type: "reject"; message: string }
  | { type: "reset" };

function assertNever(value: never): never {
  throw new Error("Unexpected value: " + JSON.stringify(value));
}

function reduce(state: RequestState<Task[]>, action: Action): RequestState<Task[]> {
  switch (action.type) {
    case "start":
    case "reset":
      return { status: "loading" };
    case "resolve":
      return { status: "success", data: action.data };
    case "reject":
      return { status: "error", message: action.message };
    default:
      return assertNever(action);
  }
}

function renderState(state: RequestState<Task[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading tasks...";
    case "success":
      return state.data.length + " tasks: " + state.data.map((task) => task.title).join(", ");
    case "error":
      return "Error: " + state.message;
    default:
      return assertNever(state);
  }
}

let state: RequestState<Task[]> = { status: "loading" };
console.log(renderState(state)); // Loading tasks...
state = reduce(state, { type: "resolve", data: [{ id: "t-1", title: "Tea" }, { id: "t-2", title: "Bread" }] });
console.log(renderState(state)); // 2 tasks: Tea, Bread
state = reduce(state, { type: "reject", message: "Network down" });
console.log(renderState(state)); // Error: Network down
state = reduce(state, { type: "reset" });
console.log(renderState(state)); // Loading tasks...

// Invalid states — test one at a time:
// const missingData: RequestState<Task[]> = { status: "success" }; // TS2741
// const loadingData: RequestState<Task[]> = { status: "loading", data: [] }; // TS2353
// const unknownStatus: RequestState<Task[]> = { status: "ready" }; // TS2322`,
        },
        expected: bi(
          "Strict mode passes and node prints Loading tasks..., 2 tasks: Tea, Bread, Error: Network down and Loading tasks... again. Uncommenting the invalid literals reports TS2741, TS2353 and TS2322; deleting a switch case makes assertNever fail with TS2345.",
          "يمر الوضع الصارم ويطبع node القيمة Loading tasks... ثم 2 tasks: Tea, Bread ثم Error: Network down ثم Loading tasks... مجدداً. وإزالة التعليق عن الكائنات غير الصالحة تبلّغ عن TS2741 وTS2353 وTS2322 وحذف حالة من switch يفشل assertNever بـ TS2345.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict request-state.ts and node request-state.ts. Then uncomment each invalid literal separately, record the codes, and delete the error case to confirm the exhaustiveness check fires.",
          "شغّل npx tsc --noEmit --strict request-state.ts وnode request-state.ts ثم أزل التعليق عن كل كائن غير صالح على حدة وسجّل الرموز واحذف حالة الخطأ لتتأكد من عمل فحص الشمول.",
        ),
      },
      {
        id: "refresh-variant",
        kind: "code",
        title: bi("Add a refreshing variant and keep every switch exhaustive", "أضف صورة refreshing وأبقِ كل switch شاملاً"),
        instructions: [
          bi(
            "Create refresh-state.ts with RefreshState<T> containing loading, refreshing (with previous data: T), success (data: T) and error (message). Add an action union with start, refresh, resolve, reject and reset, and implement reduce and describe with exhaustive switches and assertNever.",
            "أنشئ refresh-state.ts فيه RefreshState<T> بصور loading وrefreshing (مع previous data: T) وsuccess (data: T) وerror (message). وأضف اتحاد إجراءات فيه start وrefresh وresolve وreject وreset ونفّذ reduce وdescribe بـ switch شاملين وassertNever.",
          ),
          bi(
            "Show that refreshing keeps previous data visible while the new request runs, then success replaces it and error carries a message. Add commented invalid states: refreshing without data, success with message instead of data, and an action refresh without data. Record TS2741, TS2353 and TS2345.",
            "أظهر أن refreshing تُبقي البيانات السابقة ظاهرة أثناء الطلب الجديد ثم يستبدلها success ويحمل error رسالة. وأضف حالات غير صالحة معلّقة: refreshing بلا data وsuccess برسالة بدلاً من data وإجراء refresh بلا data. وسجّل TS2741 وTS2353 وTS2345.",
          ),
        ],
        hints: [
          bi(
            "refreshing is its own variant with a required data field, so keeping old results visible never requires optional data on loading.",
            "صورة refreshing مستقلة بحقل data مطلوب لذا لا يتطلب إبقاء النتائج القديمة ظاهرة حقل data اختيارياً على loading.",
          ),
          bi(
            "Both reduce and describe must switch over all variants; assertNever makes the compiler point at each switch that forgets the new case.",
            "يجب أن يبدّل كل من reduce وdescribe على جميع الصور وassertNever يجعل المترجم يشير إلى كل switch ينسى الحالة الجديدة.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type RefreshState<T> =
  | { status: "loading" }
  | { status: "refreshing"; data: T }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

type RefreshAction<T> =
  | { type: "start" }
  | { type: "refresh"; data: T }
  | { type: "resolve"; data: T }
  | { type: "reject"; message: string }
  | { type: "reset" };

function assertNever(value: never): never {
  throw new Error("Unexpected value: " + JSON.stringify(value));
}

function reduce<T>(state: RefreshState<T>, action: RefreshAction<T>): RefreshState<T> {
  switch (action.type) {
    case "start":
    case "reset":
      return { status: "loading" };
    case "refresh":
      return { status: "refreshing", data: action.data };
    case "resolve":
      return { status: "success", data: action.data };
    case "reject":
      return { status: "error", message: action.message };
    default:
      return assertNever(action);
  }
}

function describe<T>(state: RefreshState<T>, format: (data: T) => string): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "refreshing":
      return "Refreshing... showing " + format(state.data);
    case "success":
      return "Loaded " + format(state.data);
    case "error":
      return "Error: " + state.message;
    default:
      return assertNever(state);
  }
}

const formatList = (items: string[]): string => items.join(", ");
let state: RefreshState<string[]> = { status: "loading" };
console.log(describe(state, formatList)); // Loading...
state = reduce(state, { type: "resolve", data: ["Tea", "Bread"] });
console.log(describe(state, formatList)); // Loaded Tea, Bread
state = reduce(state, { type: "refresh", data: ["Tea", "Bread"] });
console.log(describe(state, formatList)); // Refreshing... showing Tea, Bread
state = reduce(state, { type: "reject", message: "Offline" });
console.log(describe(state, formatList)); // Error: Offline

// Invalid cases — test one at a time:
// const badRefreshing: RefreshState<string[]> = { status: "refreshing" }; // TS2741
// const badSuccess: RefreshState<string[]> = { status: "success", message: "oops" }; // TS2353
// reduce(state, { type: "refresh" }); // TS2345`,
        },
        expected: bi(
          "The strict check passes and node prints Loading..., Loaded Tea, Bread, Refreshing... showing Tea, Bread and Error: Offline. The commented invalid cases produce TS2741, TS2353 and TS2345 when uncommented.",
          "يمر الفحص الصارم ويطبع node القيمة Loading... ثم Loaded Tea, Bread ثم Refreshing... showing Tea, Bread ثم Error: Offline. وتنتج الحالات غير الصالحة المعلّقة TS2741 وTS2353 وTS2345 عند إزالة التعليق.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict refresh-state.ts and node refresh-state.ts. Then remove the refreshing case from describe and confirm assertNever fails with TS2345 until the case is restored.",
          "شغّل npx tsc --noEmit --strict refresh-state.ts وnode refresh-state.ts ثم احذف حالة refreshing من describe وتأكد من فشل assertNever بـ TS2345 حتى تعيد الحالة.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking, an exhaustive switch is demonstrated, invalid states are rejected by the compiler and the limitation that unions add no runtime validation is documented.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم وإظهار switch شامل ورفض المترجم للحالات غير الصالحة وتوثيق أن الاتحادات لا تضيف تحققاً وقت التشغيل.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-invalid-literal",
        kind: "mcq",
        prompt: bi(
          "Given RequestState<T> = loading | success with data: T | error with message: string, what does const s: RequestState<number> = { status: \"success\" } do?",
          "بمعطى RequestState<T> = loading | success مع data: T | error مع message: string ماذا تفعل العبارة const s: RequestState<number> = { status: \"success\" }؟",
        ),
        options: [
          {
            text: bi(
              "Fails with TS2741 because the success variant requires a data property.",
              "تفشل بـ TS2741 لأن صورة success تتطلب خاصية data.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The status literal selects the success member, and data is a required field of that member.",
              "صحيح. يختار النص الحرفي status عضو النجاح والحقل data مطلوب في ذلك العضو.",
            ),
          },
          {
            text: bi(
              "Compiles and sets data to undefined automatically.",
              "تُترجم وتضبط data على undefined تلقائياً.",
            ),
            feedback: bi(
              "Incorrect. TypeScript does not fill missing required fields with undefined.",
              "غير صحيح. لا يملأ TypeScript الحقول المطلوبة المفقودة بقيمة undefined.",
            ),
          },
          {
            text: bi(
              "Fails with TS2353 because success does not exist on RequestState.",
              "تفشل بـ TS2353 لأن success غير موجود في RequestState.",
            ),
            feedback: bi(
              "Incorrect. success is a valid status; the problem is the missing data property.",
              "غير صحيح. success قيمة status صالحة والمشكلة هي خاصية data المفقودة.",
            ),
          },
          {
            text: bi(
              "Compiles, and reading s.data returns an empty array.",
              "تُترجم وقراءة s.data تعيد مصفوفة فارغة.",
            ),
            feedback: bi(
              "Incorrect. The literal is rejected before it can run, and no default empty array is created.",
              "غير صحيح. يُرفض الكائن الحرفي قبل أن يعمل ولا تُنشأ مصفوفة فارغة افتراضية.",
            ),
          },
        ],
      },
      {
        id: "quiz-exhaustive-never",
        kind: "mcq",
        prompt: bi(
          "What is the role of default: return assertNever(state) inside a switch over a discriminated union?",
          "ما دور default: return assertNever(state) داخل switch على اتحاد مميّز؟",
        ),
        options: [
          {
            text: bi(
              "It proves every variant is handled and fails to compile when a new variant is not.",
              "يثبت معالجة كل الصور ويفشل في الترجمة عندما لا تُعالج صورة جديدة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. After all cases, state narrows to never; a missing case leaves a non-never type that cannot be passed to assertNever.",
              "صحيح. بعد كل الحالات يُضيّق state إلى never وتُبقي الحالة المفقودة نوعاً غير never لا يمكن تمريره إلى assertNever.",
            ),
          },
          {
            text: bi(
              "It throws at runtime whenever any state value is passed.",
              "يرمي خطأً وقت التشغيل كلما مُررت أي قيمة حالة.",
            ),
            feedback: bi(
              "Incorrect. It throws only for a value that bypassed type checking; valid states return from their own case.",
              "غير صحيح. يرمي فقط لقيمة تجاوزت فحص الأنواع أما الحالات الصالحة فتعود من حالتها الخاصة.",
            ),
          },
          {
            text: bi(
              "It converts the union into an any type so new fields can be read.",
              "يحوّل الاتحاد إلى نوع any لتتمكن من قراءة حقول جديدة.",
            ),
            feedback: bi(
              "Incorrect. never is the empty bottom type, the opposite of any, and it is used only for the exhaustiveness proof.",
              "غير صحيح. never هو النوع الأدنى الفارغ عكس any ويُستخدم فقط لإثبات الشمول.",
            ),
          },
          {
            text: bi(
              "It is optional and has no effect on type checking.",
              "اختياري وليس له أي تأثير على فحص الأنواع.",
            ),
            feedback: bi(
              "Incorrect. Without it, a forgotten variant compiles and fails silently at runtime; with it, the compiler points at the switch.",
              "غير صحيح. بدونه تُترجم الصورة المنسية وتفشل بصمت وقت التشغيل ومع وجوده يشير المترجم إلى switch.",
            ),
          },
        ],
      },
      {
        id: "quiz-narrowing-access",
        kind: "mcq",
        prompt: bi(
          "After if (state.status === \"success\"), which expression compiles in strict mode?",
          "بعد if (state.status === \"success\") أي تعبير يُترجم تحت الوضع الصارم؟",
        ),
        options: [
          {
            text: bi("state.data.length", "state.data.length"),
            correct: true,
            feedback: bi(
              "Correct. The status check narrows state to the success member, which owns data.",
              "صحيح. فحص status يضيّق state إلى عضو النجاح الذي يملك data.",
            ),
          },
          {
            text: bi("state.message.toLowerCase()", "state.message.toLowerCase()"),
            feedback: bi(
              "Incorrect. The success member has no message property, so this fails with TS2339.",
              "غير صحيح. عضو النجاح لا يملك الخاصية message لذا يفشل هذا بـ TS2339.",
            ),
          },
          {
            text: bi("state.error.message", "state.error.message"),
            feedback: bi(
              "Incorrect. Neither the union nor the success member has an error property in this model.",
              "غير صحيح. لا الاتحاد ولا عضو النجاح يملك خاصية error في هذا النموذج.",
            ),
          },
          {
            text: bi("state.data.toUpperCase()", "state.data.toUpperCase()"),
            feedback: bi(
              "Incorrect. data is an array (T[]), not a string, so toUpperCase does not exist on it.",
              "غير صحيح. data مصفوفة (T[]) لا نص لذا لا توجد toUpperCase عليها.",
            ),
          },
        ],
      },
      {
        id: "quiz-why-union",
        kind: "mcq",
        prompt: bi(
          "Why is a discriminated union usually safer than separate booleans and optional fields for screen state?",
          "لماذا يكون الاتحاد المميّز عادةً أكثر أماناً من قيم منطقية منفصلة وحقول اختيارية لحالة الشاشة؟",
        ),
        options: [
          {
            text: bi(
              "It makes contradictory combinations impossible and forces every branch to be handled.",
              "يجعل التركيبات المتناقضة مستحيلة ويفرض معالجة كل فرع.",
            ),
            correct: true,
            feedback: bi(
              "Correct. One discriminant selects one exact payload shape and switches can be checked exhaustively.",
              "صحيح. مميّز واحد يختار شكل حمولة واحداً دقيقاً ويمكن فحص التبديلات بشكل شامل.",
            ),
          },
          {
            text: bi(
              "It validates API responses automatically at runtime.",
              "يتحقق تلقائياً من استجابات API وقت التشغيل.",
            ),
            feedback: bi(
              "Incorrect. Unions are erased at runtime and add no validation; use runtime guards for external data.",
              "غير صحيح. تُمحى الاتحادات وقت التشغيل ولا تضيف تحققاً؛ استخدم حرّاس وقت تشغيل للبيانات الخارجية.",
            ),
          },
          {
            text: bi(
              "It removes the need for switch statements or if checks.",
              "يزيل الحاجة إلى switch أو فحوص if.",
            ),
            feedback: bi(
              "Incorrect. You still branch on the discriminant; the union just makes those branches safe and checkable.",
              "غير صحيح. ما زلت تتفرع على المميّز والاتحاد يجعل تلك الفروع آمنة وقابلة للفحص فقط.",
            ),
          },
          {
            text: bi(
              "It lets any variant read fields from the other variants.",
              "يتيح لأي صورة قراءة حقول الصور الأخرى.",
            ),
            feedback: bi(
              "Incorrect. Each variant only exposes its own fields, and narrowing is required before access.",
              "غير صحيح. كل صورة تعرض حقولها فقط ويلزم التضييق قبل الوصول.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is a discriminated union, and how do you use it to model loading, success and error states?",
          "ما الاتحاد المميّز وكيف تستخدمه لنمذجة حالات التحميل والنجاح والخطأ؟",
        ),
        answer: bi(
          "A discriminated union is a union of object types that share a literal tag property, such as status: \"loading\" | \"success\" | \"error\". Each member declares the tag with a different literal and adds only the payload valid for that variant: loading has no payload, success requires data: T and error requires message: string. Checking state.status in an if or switch narrows state to that member, so only its fields are accessible. I prefer this over booleans and optional fields because impossible combinations such as loading plus data plus error cannot be constructed. A reducer with tagged actions produces valid transitions, and an assertNever(state) call in the default branch proves the switch is exhaustive: adding a variant later makes every incomplete switch fail with TS2345. The main limitation is that unions are compile-time only, so untrusted JSON still needs a runtime guard before it becomes a RequestState.",
          "الاتحاد المميّز اتحاد أنواع كائنات تشترك في خاصية وسم حرفية مثل status: \"loading\" | \"success\" | \"error\". ويعلن كل عضو الوسم بقيمة حرفية مختلفة ويضيف فقط الحمولة الصالحة لتلك الصورة: loading بلا حمولة وsuccess يتطلب data: T وerror يتطلب message: string. وفحص state.status في if أو switch يضيّق state إلى ذلك العضو فلا تتاح إلا حقوله. وأفضّله على القيم المنطقية والحقول الاختيارية لأن التركيبات المستحيلة مثل loading مع data وerror لا يمكن إنشاؤها. والمخفض ذو الإجراءات الموسومة ينتج انتقالات صالحة واستدعاء assertNever(state) في الفرع الافتراضي يثبت شمول switch: وإضافة صورة لاحقاً تجعل كل switch غير مكتمل يفشل بـ TS2345. والحد الأساسي أن الاتحادات وقت الترجمة فقط لذا ما زال JSON غير الموثوق يحتاج حارس وقت تشغيل قبل أن يصبح RequestState.",
        ),
      },
      {
        question: bi(
          "How do assertNever and exhaustive switches work, and what happens when a new variant is added?",
          "كيف يعمل assertNever وswitch الشامل وماذا يحدث عند إضافة صورة جديدة؟",
        ),
        answer: bi(
          "assertNever is a small function with parameter type never that throws if it is ever executed. After a switch handles every variant, TypeScript narrows the remaining value in default to never, so calling assertNever(state) type-checks. If a developer later adds a new variant such as refreshing to the union and forgets to handle it in some switch, the state in that default branch no longer narrows to never; the call fails with TS2345 and points directly at the incomplete handler. At runtime the helper should never be reached for valid data, but it still throws a descriptive error if bad data bypasses the type system. The compiler enforces update completeness while the throw is a last line of defense; neither replaces runtime validation of external data.",
          "assertNever دالة صغيرة نوع معطاها never وترمي خطأً إذا نُفذت يوماً. وبعد أن يعالج switch كل الصور يضيّق TypeScript القيمة المتبقية في default إلى never فيُترجم استدعاء assertNever(state). وإذا أضاف مطور لاحقاً صورة جديدة مثل refreshing إلى الاتحاد ونسي معالجتها في switch ما لم يضق state في فرع default إلى never ويفشل الاستدعاء بـ TS2345 مشيراً مباشرةً إلى المعالج غير المكتمل. ووقت التشغيل لا يجب الوصول إلى الدالة أبداً مع بيانات صالحة لكنها تظل ترمي خطأً واضحاً إذا تجاوزت بيانات سيئة نظام الأنواع. والواضع يفرض اكتمال التحديث بينما الرمي خط الدفاع الأخير ولا يستبدل أي منهما التحقق وقت التشغيل من البيانات الخارجية.",
        ),
      },
    ],
    summary: [
      bi(
        "A discriminated union is a union of object types sharing one literal tag such as status or kind; each variant owns only its valid payload fields.",
        "الاتحاد المميّز اتحاد أنواع كائنات تشترك في وسم حرفي واحد مثل status أو kind وتملك كل صورة حقول حمولتها الصالحة فقط.",
      ),
      bi(
        "Checking the literal tag with if or switch narrows the whole object so variant fields become available safely.",
        "فحص الوسم الحرفي بـ if أو switch يضيّق الكائن كله فتصبح حقول الصورة متاحة بأمان.",
      ),
      bi(
        "assertNever(value: never) in the default branch proves exhaustiveness and makes adding a variant break every incomplete switch at compile time.",
        "assertNever(value: never) في الفرع الافتراضي يثبت الشمول ويجعل إضافة صورة تكسر كل switch غير مكتمل وقت الترجمة.",
      ),
      bi(
        "Discriminated unions are compile-time only and emit no runtime validation; invalid literals fail to compile, but untrusted JSON still needs a runtime guard.",
        "الاتحادات المميزة وقت الترجمة فقط ولا تُخرج تحققاً وقت التشغيل فتفشل الكائنات غير الصالحة في الترجمة لكن JSON غير الموثوق ما زال يحتاج حارس وقت تشغيل.",
      ),
    ],
    mastery: [
      bi(
        "I can define a generic tagged union with loading, success and error variants and use it in function parameters.",
        "أستطيع تعريف اتحاد موسوم عام بصور loading وsuccess وerror واستخدامه في معطيات الدوال.",
      ),
      bi(
        "I can narrow variants with if and switch and write an exhaustive default using assertNever.",
        "أستطيع تضييق الصور بـ if وswitch وكتابة default شامل باستخدام assertNever.",
      ),
      bi(
        "I can model tagged actions and an immutable reducer whose transitions only produce valid states.",
        "أستطيع نمذجة إجراءات موسومة ومخفض غير معدّل لا تنتج انتقالاته إلا حالات صالحة.",
      ),
      bi(
        "I can explain why invalid state literals fail to compile and why runtime payloads still need validation.",
        "أستطيع شرح سبب فشل كائنات الحالة غير الصالحة في الترجمة وسبب استمرار حاجة الحمولات وقت التشغيل إلى التحقق.",
      ),
    ],
  },
};
