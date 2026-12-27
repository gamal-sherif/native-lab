import { bi, type AuthoredLesson } from "../types";

export const advancedCompositionLesson: AuthoredLesson = {
  id: "m03-v3-02",
  moduleId: "m03",
  demo: "tsComposition",
  cover: "tsComposition",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Advanced type composition builds new types from pieces you already have. Intersections merge contracts, keyof lists an object's keys, typeof copies a value's type, indexed access reads one property's type and mapped types transform every property at once. Together they let one small set of interfaces drive helpers, stores, forms and views.`,
      `يبني تركيب الأنواع المتقدم أنواعاً جديدة من أجزاء تملكها بالفعل. فالاتحادات التقاطعية تدمج العقود وkeyof يسرد مفاتيح الكائن وtypeof ينسخ نوع قيمة ووصول الفهرسة يقرأ نوع خاصية واحدة والأنواع المعيّنة تحوّل كل الخصائص دفعةً واحدة. ومعاً تتيح لمجموعة صغيرة من الواجهات قيادة الدوال المساعدة والمخازن والنماذج والعروض.`,
    ),
    why: bi(
      `Writing separate types for every store view, flag map and update helper duplicates knowledge and drifts. Composition keeps one source of truth: a Task intersection produces the full entity, Task["priority"] extracts its priority union for reuse, typeof defaults captures the shape of real data and a mapped type derives a flags view without listing keys by hand. A generic setField<T, K extends keyof T>(obj, key, value) ties the key argument to the value type, so updating done with "yes" fails at compile time instead of corrupting state at runtime.`,
      `تؤدي كتابة أنواع منفصلة لكل عرض مخزن وخريطة أعلام ودالة تحديث إلى تكرار المعرفة وتباعدها. ويُبقي التركيب مصدراً واحداً للحقيقة: فاتحاد Task التقاطعي ينتج الكيان الكامل وTask["priority"] يستخرج اتحاد الأولوية لإعادة استخدامه وtypeof defaults يلتقط شكل البيانات الحقيقية والنوع المعيّن يشتق عرض أعلام دون سرد المفاتيح يدوياً. والدالة العامة setField<T, K extends keyof T>(obj, key, value) تربط معطى المفتاح بنوع القيمة فيفشل تحديث done بالقيمة "yes" وقت الترجمة بدلاً من إفساد الحالة وقت التشغيل.`,
    ),
    useCases: [
      {
        title: bi("Typed update helpers and stores", "دوال التحديث والمخازن المهيكلة"),
        detail: bi(
          "setField<T, K extends keyof T> updates one property immutably while checking that the value matches T[K], ideal for reducers and form state.",
          "تحدّث setField<T, K extends keyof T> خاصية واحدة دون تعديل الأصل وتتحقق من تطابق القيمة مع T[K] وهي مثالية للمخفضات وحالة النماذج.",
        ),
      },
      {
        title: bi("Derived flag and draft maps", "خرائط الأعلام والمسودات المشتقة"),
        detail: bi(
          "Mapped types turn a domain model into validation flags, optional drafts or readonly views that stay in sync when a field is added.",
          "تحوّل الأنواع المعيّنة نموذج المجال إلى أعلام تحقق أو مسودات اختيارية أو عروض للقراءة فقط تبقى متزامنة عند إضافة حقل.",
        ),
      },
      {
        title: bi("Composable API and store contracts", "عقود API والمخزون القابلة للتركيب"),
        detail: bi(
          "Intersections combine Entity, Audit and metadata contracts into one response type, while typeof and indexed access reuse literal types from real defaults.",
          "تجمع الاتحادات التقاطعية عقود Entity وAudit والبيانات الوصفية في نوع استجابة واحد بينما يعيد typeof ووصول الفهرسة استخدام الأنواع الحرفية من القيم الافتراضية الحقيقية.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can write generic functions with constraints such as K extends keyof T and index objects safely.",
        "تستطيع كتابة دوال عامة بقيود مثل K extends keyof T وفهرسة الكائنات بأمان.",
      ),
      bi(
        "You can use utility types such as Pick, Omit, Partial and Readonly and understand readonly properties.",
        "تستطيع استخدام الأنواع المساعدة مثل Pick وOmit وPartial وReadonly وفهم خصائص القراءة فقط.",
      ),
    ],
    objectives: [
      bi(
        "Compose interfaces with intersections and read property types with keyof, typeof and indexed access.",
        "ركّب الواجهات بالتقاطعات واقرأ أنواع الخصائص بـ keyof وtypeof ووصول الفهرسة.",
      ),
      bi(
        "Write mapped types that transform property types and modifiers, including key remapping with template literal types.",
        "اكتب أنواعاً معيّنة تحوّل أنواع الخصائص ومعدّلاتها بما فيها إعادة تعيين المفاتيح بأنواع النصوص القالبية.",
      ),
      bi(
        "Build a typed setField updater with keyof that prevents wrong keys and wrong value types at compile time.",
        "ابنِ دالة تحديث setField مهيكلة بـ keyof تمنع المفاتيح والقيم الخاطئة وقت الترجمة.",
      ),
    ],
    outcomes: [
      bi(
        "You can explain how Entity & Audit & TaskDetails produces one combined object type and why incompatible members collapse to never.",
        "تستطيع شرح كيف ينتج Entity & Audit & TaskDetails نوع كائن واحداً مدمجاً وسبب انهيار الأعضاء غير المتوافقة إلى never.",
      ),
      bi(
        "You can derive TaskPriority from Task[\"priority\"], a key union from keyof Task and view types from typeof a defaults object.",
        "تستطيع اشتقاق TaskPriority من Task[\"priority\"] واتحاد مفاتيح من keyof Task وأنواع عروض من typeof كائن افتراضي.",
      ),
      bi(
        "You can implement setField<T, K extends keyof T>(obj, key, value): T and demonstrate TS2345 for a wrong key or value.",
        "تستطيع تنفيذ setField<T, K extends keyof T>(obj, key, value): T وإظهار TS2345 لمفتاح أو قيمة خاطئة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Compositional types are expressions built with type operators. Each operator produces a type without emitting JavaScript: & merges members, keyof collects keys, typeof reads a value's type, T[K] indexes into a type and { [K in keyof T]: ... } maps over properties. They are the tools behind utility types, typed store helpers and reusable API contracts.`,
      `الأنواع التركيبية تعبيرات تُبنى بمعاملات الأنواع. وكل معامل ينتج نوعاً دون إخراج JavaScript: فـ & يدمج الأعضاء وkeyof يجمع المفاتيح وtypeof يقرأ نوع قيمة وT[K] يفهرس داخل نوع و{ [K in keyof T]: ... } يعيّن الخصائص. وهي الأدوات التي تقف خلف الأنواع المساعدة ودوال المخازن المهيكلة وعقود API القابلة لإعادة الاستخدام.`,
    ),
    sections: [
      {
        id: "intersections",
        heading: bi("Intersections combine contracts into one object type", "الاتحادات التقاطعية تدمج العقود في نوع كائن واحد"),
        body: [
          bi(
            `The intersection operator & combines two or more object types into one type containing all members. type Task = Entity & Audit & TaskDetails means every Task must have id, createdAt plus title, done, priority and optional dueDate. This models mixins such as identity, audit timestamps and metadata without repeating fields in each interface. If two intersected members declare the same property with incompatible types, the property becomes never and assigning any real value fails, which flags the conflict early.`,
            `يدمج معامل التقاطع & نوعي كائنات أو أكثر في نوع واحد يحتوي كل الأعضاء. فـ type Task = Entity & Audit & TaskDetails يعني أن كل Task يجب أن يملك id وcreatedAt إضافةً إلى title وdone وpriority وdueDate الاختياري. وينمذج ذلك مزيجات مثل الهوية والطوابع الزمنية للتدقيق والبيانات الوصفية دون تكرار الحقول في كل واجهة. وإذا أعلن عضوان متقاطعان الخاصية نفسها بأنواع غير متوافقة تصبح الخاصية never ويفشل إسناد أي قيمة حقيقية مما يكشف التعارض مبكراً.`,
          ),
          bi(
            `Intersections are type-only. They do not merge runtime objects; you still combine values with spread or Object.assign. Use intersections for small composable contracts such as Entity & Audit & T, WithMeta<T> or Serializable, and prefer a single interface when the combined shape is the main domain model. When you need to replace an inherited field with a new type, Omit the old member first and intersect with the replacement so the result does not collapse to never.`,
            `الاتحادات التقاطعية للأنواع فقط. فهي لا تدمج كائنات وقت التشغيل بل ما زلت تجمع القيم بالنشر أو Object.assign. استخدم التقاطعات لعقود صغيرة قابلة للتركيب مثل Entity & Audit & T أو WithMeta<T> أو Serializable وفضّل واجهة واحدة عندما يكون الشكل المدمج هو نموذج المجال الرئيسي. وعندما تحتاج استبدال حقل موروث بنوع جديد احذف العضو القديم بـ Omit أولاً ثم قاطع مع البديل كي لا تنهار النتيجة إلى never.`,
          ),
        ],
        code: [
          {
            label: "Building Task and response metadata with intersections",
            language: "ts",
            code: `interface Entity {
  id: string;
}

interface Audit {
  readonly createdAt: Date;
}

interface TaskDetails {
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type Task = Entity & Audit & TaskDetails;
type WithMeta<T> = T & { meta: { requestId: string; cached: boolean } };

const task: Task = {
  id: "t-1",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  title: "Learn composition",
  done: false,
  priority: "high",
};

const response: WithMeta<Task> = {
  ...task,
  meta: { requestId: "req-7", cached: false },
};

console.log(task.id, task.title, task.createdAt.toISOString().slice(0, 10)); // t-1 Learn composition 2026-01-15
console.log(response.meta.requestId, response.done); // req-7 false

// Incompatible intersection collapses to never — TS2322:
// type Broken = { id: string } & { id: number };
// const broken: Broken = { id: "t-1" };`,
          },
        ],
        terms: [
          {
            term: "Intersection type",
            definition: bi(
              "A type written A & B that requires a value to satisfy every member of both A and B at once.",
              "نوع مكتوب A & B يتطلب من القيمة تحقيق كل أعضاء A وB في الوقت نفسه.",
            ),
          },
          {
            term: "Mixin contract",
            definition: bi(
              "A small interface such as Entity or Audit intersected into larger domain types to share common fields.",
              "واجهة صغيرة مثل Entity أو Audit تُقاطع في أنواع مجال أكبر لمشاركة الحقول الشائعة.",
            ),
          },
          {
            term: "never",
            definition: bi(
              "The empty bottom type produced when an intersection demands mutually exclusive types.",
              "النوع الأدنى الفارغ الناتج عندما يتطلب التقاطع أنواعاً متنافية.",
            ),
          },
        ],
      },
      {
        id: "keyof-typeof-indexed",
        heading: bi("keyof, typeof and indexed access read types from types and values", "keyof وtypeof ووصول الفهرسة تقرأ الأنواع من الأنواع والقيم"),
        body: [
          bi(
            `The keyof operator takes an object type and produces a union of its property names as string (or number) literals: keyof Task is "id" | "createdAt" | "title" | "done" | "priority" | "dueDate". An indexed access type T[K] looks up the type of one property: Task["priority"] is the union "low" | "normal" | "high", Task["dueDate"] is Date | undefined because the property is optional, and Task["id"] is string. Indexing with a key that does not exist fails with TS2339.`,
            `يأخذ المعامل keyof نوع كائن وينتج اتحاد أسماء خصائصه كنصوص حرفية: فـ keyof Task هو "id" | "createdAt" | "title" | "done" | "priority" | "dueDate". ونوع وصول الفهرسة T[K] يبحث عن نوع خاصية واحدة: فـ Task["priority"] هو الاتحاد "low" | "normal" | "high" وTask["dueDate"] هو Date | undefined لأن الخاصية اختيارية وTask["id"] هو string. والفهرسة بمفتاح غير موجود تفشل بـ TS2339.`,
          ),
          bi(
            `The typeof operator works in a type position to read the type of a runtime value: const defaults = { theme: "dark", pageSize: 20 } as const; type Defaults = typeof defaults; produces { readonly theme: "dark"; readonly pageSize: 20 }. You can then index it, for example Defaults["theme"] for the literal "dark". This is how you derive types from real constants and config objects without duplicating their shape. Remember that typeof in a type position is different from JavaScript's typeof operator used in expressions.`,
            `يعمل المعامل typeof في موضع النوع ليقرأ نوع قيمة وقت التشغيل: فـ const defaults = { theme: "dark", pageSize: 20 } as const; type Defaults = typeof defaults; ينتج { readonly theme: "dark"; readonly pageSize: 20 }. ويمكنك بعدها فهرسته مثلاً Defaults["theme"] للنص الحرفي "dark". وهكذا تشتق الأنواع من الثوابت وكائنات الإعداد الحقيقية دون تكرار شكلها. وتذكّر أن typeof في موضع النوع مختلف عن معامل typeof في JavaScript المستخدم في التعبيرات.`,
          ),
        ],
        code: [
          {
            label: "keyof, typeof and indexed access",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type TaskKeys = keyof Task;
type TaskPriority = Task["priority"];
type TaskDueDate = Task["dueDate"];
type TaskId = Task["id"];

const defaults = { theme: "dark", pageSize: 20 } as const;
type Defaults = typeof defaults;
type Theme = Defaults["theme"];
type PageSize = Defaults["pageSize"];

const keys: TaskKeys[] = ["id", "title", "done", "priority", "dueDate"];
const priority: TaskPriority = "high";
const id: TaskId = "t-1";
const theme: Theme = defaults.theme;
const size: PageSize = defaults.pageSize;

console.log(keys.join(",")); // id,title,done,priority,dueDate
console.log(priority, id, theme, size); // high t-1 dark 20

// Optional indexed access includes undefined, so assign it carefully:
const maybeDue: TaskDueDate = undefined;
console.log(maybeDue); // undefined
// const bad: Task["missing"] = 1; // TS2339: Property 'missing' does not exist on type 'Task'.`,
          },
        ],
        terms: [
          {
            term: "keyof",
            definition: bi(
              "A type operator that yields the union of an object type's property names.",
              "معامل نوع ينتج اتحاد أسماء خصائص نوع الكائن.",
            ),
          },
          {
            term: "typeof (type query)",
            definition: bi(
              "A type-position operator that obtains the type of a value or variable so it can be reused in type aliases.",
              "معامل في موضع النوع يحصل على نوع قيمة أو متغير لإعادة استخدامه في أسماء الأنواع.",
            ),
          },
          {
            term: "Indexed access type",
            definition: bi(
              "The type T[K] that extracts the type of property K from object type T.",
              "النوع T[K] الذي يستخرج نوع الخاصية K من نوع الكائن T.",
            ),
          },
        ],
      },
      {
        id: "mapped-types",
        heading: bi("Mapped types transform every property", "الأنواع المعيّنة تحوّل كل خاصية"),
        body: [
          bi(
            `A mapped type loops over a union of keys at the type level: { [K in keyof T]: boolean } produces an object type with the same keys as T but every property of type boolean. This is how built-in Partial, Required, Readonly and Record are defined. When the mapping is homomorphic, meaning it maps directly over keyof T, TypeScript preserves optional and readonly modifiers, so Flags<Task> keeps dueDate?: boolean if Task has dueDate?: Date.`,
            `يطوف النوع المعيّن على اتحاد المفاتيح على مستوى النوع: فـ { [K in keyof T]: boolean } ينتج نوع كائن بالمفاتيح نفسها التي يملكها T لكن مع خصائص من النوع boolean. وهكذا تُعرّف Partial وRequired وReadonly وRecord المدمجة. وعندما يكون التعيين متماثلاً أي يطوف مباشرةً على keyof T يحافظ TypeScript على معدّلات الاختيارية والقراءة فقط فيُبقي Flags<Task> الخاصية dueDate?: boolean إذا كانت Task تملك dueDate?: Date.`,
          ),
          bi(
            `You can change modifiers with + and -: { [K in keyof T]?: T[K] } adds optional, { [K in keyof T]-?: T[K] } removes optional and { -readonly [K in keyof T]: T[K] } removes readonly. Key remapping with as lets you rename properties with a template literal key, for example type Getters<T> = { [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K] }. Mapped types are erased at compile time and only transform type information, never runtime objects or methods.`,
            `تستطيع تغيير المعدّلات بـ + و-: فـ { [K in keyof T]?: T[K] } يضيف الاختيارية و{ [K in keyof T]-?: T[K] } يزيلها و{ -readonly [K in keyof T]: T[K] } يزيل القراءة فقط. وتتيح إعادة تعيين المفاتيح بـ as إعادة تسمية الخصائص بمفتاح نصي قالبي مثلاً type Getters<T> = { [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K] }. وتُمحى الأنواع المعيّنة وقت الترجمة ولا تحوّل إلا معلومات الأنواع لا كائنات أو دوال وقت التشغيل.`,
          ),
        ],
        code: [
          {
            label: "Mapped types for flags, drafts and getters",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type Flags<T> = { [K in keyof T]: boolean };
type Optional<T> = { [K in keyof T]?: T[K] };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type TasksFlags = Flags<Pick<Task, "title" | "done" | "priority">>;
type TaskDraft = Optional<Pick<Task, "title" | "done">>;

const task: Task = {
  id: "t-1",
  title: "Learn mapped types",
  done: false,
  priority: "high",
  dueDate: new Date("2026-01-20T12:00:00Z"),
};

const flags: TasksFlags = { title: true, done: false, priority: true };
const draft: TaskDraft = { title: "In progress" };
const getters: Getters<Pick<Task, "title" | "done">> = {
  getTitle: () => task.title,
  getDone: () => task.done,
};

console.log(flags.title, flags.done, flags.priority); // true false true
console.log(draft.title, draft.done); // In progress undefined
console.log(getters.getTitle(), getters.getDone()); // Learn mapped types false

type MutableTask = Mutable<Readonly<Task>>;
const mutableFlags: MutableTask = { ...task };
mutableFlags.done = true;
console.log(mutableFlags.done); // true`,
          },
          {
            label: "Mapped modifier syntax",
            language: "ts",
            code: `interface Settings {
  readonly theme: "light" | "dark";
  pageSize?: number;
}

type OptionalSettings = { [K in keyof Settings]?: Settings[K] };
type RequiredSettings = { [K in keyof Settings]-?: Settings[K] };
type MutableSettings = { -readonly [K in keyof Settings]: Settings[K] };

const draft: OptionalSettings = {};
const full: RequiredSettings = { theme: "dark", pageSize: 20 };
const editable: MutableSettings = { theme: "light", pageSize: 30 };
editable.theme = "dark";

console.log(draft.pageSize, full.pageSize, editable.theme); // undefined 20 dark
// const bad: RequiredSettings = { theme: "dark" }; // TS2741: pageSize is required by -?.`,
          },
        ],
        table: {
          caption: bi(
            "Mapped type modifier syntax",
            "صياغة معدّلات الأنواع المعيّنة",
          ),
          headers: [
            bi("Syntax", "الصياغة"),
            bi("Meaning", "المعنى"),
            bi("Example", "مثال"),
          ],
          rows: [
            [bi("[K in keyof T]", "[K in keyof T]"), bi("visit every key of T", "يزور كل مفتاح في T"), bi("Flags<T>", "Flags<T>")],
            [bi("+?", "+?"), bi("make optional", "يجعل اختيارياً"), bi("{ [K in keyof T]?: T[K] }", "{ [K in keyof T]?: T[K] }")],
            [bi("-?", "-?"), bi("remove optional", "يزيل الاختيارية"), bi("{ [K in keyof T]-?: T[K] }", "{ [K in keyof T]-?: T[K] }")],
            [bi("-readonly", "-readonly"), bi("make mutable", "يجعل قابلاً للتعديل"), bi("{ -readonly [K in keyof T]: T[K] }", "{ -readonly [K in keyof T]: T[K] }")],
            [bi("as NewKey", "as NewKey"), bi("rename each key", "يعيد تسمية كل مفتاح"), bi("Getters<T>", "Getters<T>")],
          ],
        },
      },
      {
        id: "typed-updater",
        heading: bi("A typed field updater with keyof and indexed access", "دالة تحديث حقول مهيكلة بـ keyof ووصول الفهرسة"),
        body: [
          bi(
            `The typed field updater is the classic composition exercise: function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T. The type parameter T captures the object type, K is constrained to its keys, and the value parameter has type T[K], the exact type of the selected property. Calling setField(task, "title", "New") infers K as "title" and requires a string; setField(task, "done", true) requires a boolean; setField(task, "done", "yes") fails with TS2345 and setField(task, "missing", 1) fails with TS2345 because the key is not in keyof T.`,
            `دالة تحديث الحقول المهيكلة هي تمرين التركيب الكلاسيكي: function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T. يلتقط معطى النوع T نوع الكائن وK مقيّد بمفاتيحه ومعطى القيمة نوعه T[K] النوع الدقيق للخاصية المختارة. فاستدعاء setField(task, "title", "New") يستنتج K كـ "title" ويتطلب نصاً وsetField(task, "done", true) يتطلب قيمة منطقية وsetField(task, "done", "yes") يفشل بـ TS2345 وsetField(task, "missing", 1) يفشل بـ TS2345 لأن المفتاح ليس ضمن keyof T.`,
          ),
          bi(
            `The implementation returns a new object using spread and a computed property, so the original task is untouched and readonly createdAt stays shared by reference. The helper checks keys and value types at compile time but never validates runtime data, and it is a shallow copy: nested objects or Dates remain shared. If the key comes from outside TypeScript, narrow it against a list of allowed keys first. Keep setField small and name it clearly so callers understand the update is immutable.`,
            `يعيد التنفيذ كائناً جديداً بالنشر والخاصية المحسوبة فتبقى المهمة الأصلية دون تغيير ويبقى createdAt للقراءة فقط مشتركاً بالإشارة. وتفحص الدالة المفاتيح وأنواع القيم وقت الترجمة لكنها لا تتحقق من بيانات وقت التشغيل أبداً كما أنها نسخة سطحية إذ تبقى الكائنات المتداخلة أو كائنات Date مشتركة. وإذا جاء المفتاح من خارج TypeScript فضيقه مقابل قائمة مفاتيح مسموحة أولاً. وأبقِ setField صغيرة وسمّها بوضوح ليفهم المستدعون أن التحديث غير معدّل.`,
          ),
        ],
        code: [
          {
            label: "setField ties the key to its value type",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}

const task: Task = {
  id: "t-1",
  title: "Learn composition",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const retitled = setField(task, "title", "Learn setField");
const completed = setField(retitled, "done", true);
const scheduled = setField(completed, "dueDate", new Date("2026-01-20T12:00:00Z"));

console.log(task.title, task.done); // Learn composition false
console.log(scheduled.title, scheduled.done, scheduled.dueDate?.toISOString().slice(0, 10)); // Learn setField true 2026-01-20
console.log(scheduled.id, scheduled.createdAt === task.createdAt); // t-1 true

// Rejected at compile time:
// setField(task, "done", "yes"); // TS2345: Argument of type '"yes"' is not assignable to parameter of type 'boolean'.
// setField(task, "missing", 1); // TS2345: Argument of type '"missing"' is not assignable to parameter of type 'keyof Task'.`,
          },
        ],
        terms: [
          {
            term: "Typed field updater",
            definition: bi(
              "A generic helper setField<T, K extends keyof T>(obj, key, value: T[K]) that updates one property immutably with key and value types linked.",
              "دالة عامة setField<T, K extends keyof T>(obj, key, value: T[K]) تحدّث خاصية واحدة دون تعديل الأصل مع ربط نوعي المفتاح والقيمة.",
            ),
          },
          {
            term: "Key remapping",
            definition: bi(
              "Changing property names inside a mapped type with an as clause, often using template literal types.",
              "تغيير أسماء الخصائص داخل النوع المعيّن بشرط as وغالباً بأنواع النصوص القالبية.",
            ),
          },
        ],
        callout: {
          tone: "info",
          title: bi("Composition is erased at runtime", "التركيب يُمحى وقت التشغيل"),
          body: bi(
            "Intersections, indexed access, keyof, typeof queries and mapped types generate no JavaScript checks. They protect code you write; validate JSON and storage values with runtime guards.",
            "لا تُخرج الاتحادات التقاطعية ووصول الفهرسة وkeyof واستعلامات typeof والأنواع المعيّنة أي فحوص JavaScript. فهي تحمي الكود الذي تكتبه لذا تحقق من قيم JSON والتخزين بحرّاس وقت تشغيل.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Type LEGO: snap kits together and relabel bricks", "مكعبات أنواع: ركّب المجموعات وأعد تسمية القطع"),
      body: bi(
        `Think of every interface as a small LEGO kit. Intersection snaps two kits together so you must build with every brick from both. keyof reads the parts list and returns the names of all bricks; indexed access opens the manual at one brick to see its shape. typeof takes an already built model on the shelf and copies its parts list as a blueprint. A mapped type is a machine that walks every brick in the list and swaps it for a new color or label, and key remapping with as prints new names on the bricks. None of these machines touch real runtime values.`,
        `تخيل كل واجهة كمجموعة مكعبات صغيرة. فالتقاطع يربط مجموعتين معاً فيجب البناء بكل قطعة من المجموعتين. ويقرأ keyof قائمة القطع ويعيد أسماء كل المكعبات بينما يفتح وصول الفهرسة الدليل عند قطعة واحدة لترى شكلها. ويأخذ typeof نموذجاً مبنياً على الرف وينسخ قائمة قطعه كمخطط. والنوع المعيّن آلة تطوف كل قطعة في القائمة وتستبدلها بلون أو ملصق جديد وإعادة تعيين المفاتيح بـ as تطبع أسماء جديدة على القطع. ولا تلمس أي من هذه الآلات قيماً حقيقية وقت التشغيل.`,
      ),
    },
    check: {
      prompt: bi(
        "For interface Task { id: string; title: string; done: boolean; priority: \"low\" | \"normal\" | \"high\"; dueDate?: Date }, what is Task[\"dueDate\"]?",
        "من أجل interface Task { id: string; title: string; done: boolean; priority: \"low\" | \"normal\" | \"high\"; dueDate?: Date } ما هو Task[\"dueDate\"]؟",
      ),
      options: [
        {
          text: bi("Date | undefined", "Date | undefined"),
          correct: true,
          feedback: bi(
            "Correct. dueDate is optional, so strictNullChecks includes undefined in the indexed access type.",
            "صحيح. dueDate اختيارية لذا يدرج strictNullChecks القيمة undefined في نوع وصول الفهرسة.",
          ),
        },
        {
          text: bi("Date", "Date"),
          feedback: bi(
            "Incorrect. That would be true only if dueDate were required; the ? adds undefined.",
            "غير صحيح. كان ذلك صحيحاً فقط لو كانت dueDate إلزامية أما ? فتضيف undefined.",
          ),
        },
        {
          text: bi("string", "string"),
          feedback: bi(
            "Incorrect. string is Task[\"id\"] or Task[\"title\"], not the Date property.",
            "غير صحيح. string هو Task[\"id\"] أو Task[\"title\"] لا خاصية Date.",
          ),
        },
        {
          text: bi("never", "never"),
          feedback: bi(
            "Incorrect. never appears only when a property does not exist or an intersection conflicts.",
            "غير صحيح. لا يظهر never إلا عند غياب الخاصية أو تعارض تقاطع.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Advanced type composition lab on the right to resolve keyof, indexed access, setField calls and mapped types, then create the four files below in Command Prompt and verify them with npx tsc --noEmit --strict and node.",
      "استخدم مختبر تركيب الأنواع المتقدم على اليمين لحل keyof ووصول الفهرسة واستدعاءات setField والأنواع المعيّنة ثم أنشئ الملفات الأربعة أدناه في Command Prompt وتحقّق منها بـ npx tsc --noEmit --strict وnode.",
    ),
    steps: [
      {
        id: "compose-step",
        title: bi("Compose a Task type and read its parts with keyof and typeof", "ركّب نوع Task واقرأ أجزاءه بـ keyof وtypeof"),
        goal: bi(
          "Build Task from intersection interfaces and derive TaskPriority, keyof Task and a Theme literal from typeof defaults.",
          "ابنِ Task من واجهات متقاطعة واشتق TaskPriority وkeyof Task والنص الحرفي Theme من typeof defaults.",
        ),
        explanation: [
          bi(
            "Create compose.ts with Entity, Audit, TaskDetails and type Task = Entity & Audit & TaskDetails. Derive TaskKeys = keyof Task and TaskPriority = Task[\"priority\"]. Define defaults as const and derive Defaults = typeof defaults and Theme = Defaults[\"theme\"]. Create a valid task and print fields, keys and types. Run tsc and node.",
            "أنشئ compose.ts فيه Entity وAudit وTaskDetails وtype Task = Entity & Audit & TaskDetails. واشتق TaskKeys = keyof Task وTaskPriority = Task[\"priority\"]. وعرّف defaults كـ const واشتق Defaults = typeof defaults وTheme = Defaults[\"theme\"]. وأنشئ مهمة صالحة واطبع الحقول والمفاتيح والأنواع. وشغّل tsc وnode.",
          ),
        ],
        code: [
          {
            label: "compose.ts",
            language: "ts",
            code: `interface Entity {
  id: string;
}

interface Audit {
  readonly createdAt: Date;
}

interface TaskDetails {
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type Task = Entity & Audit & TaskDetails;
type TaskKeys = keyof Task;
type TaskPriority = Task["priority"];

const defaults = { theme: "dark", pageSize: 20 } as const;
type Defaults = typeof defaults;
type Theme = Defaults["theme"];

const task: Task = {
  id: "t-1",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  title: "Learn composition",
  done: false,
  priority: "high",
};

const keys: TaskKeys[] = ["id", "createdAt", "title", "done", "priority", "dueDate"];
const priority: TaskPriority = task.priority;
const theme: Theme = defaults.theme;

console.log(task.id, task.title, task.createdAt.toISOString().slice(0, 10)); // t-1 Learn composition 2026-01-15
console.log(keys.join(",")); // id,createdAt,title,done,priority,dueDate
console.log(priority, theme, defaults.pageSize); // high dark 20
// const bad: Task["missing"] = 1; // TS2339`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints t-1 Learn composition 2026-01-15, then id,createdAt,title,done,priority,dueDate, then high dark 20. Uncommenting the indexed access with missing fails TS2339.",
          "يمر الوضع الصارم ويطبع node القيمة t-1 Learn composition 2026-01-15 ثم id,createdAt,title,done,priority,dueDate ثم high dark 20. وإزالة التعليق عن وصول الفهرسة بـ missing يفشل بـ TS2339.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict compose.ts and node compose.ts, then uncomment Task[\"missing\"] and confirm the compiler says Property 'missing' does not exist on type 'Task'.",
          "شغّل npx tsc --noEmit --strict compose.ts وnode compose.ts ثم أزل التعليق عن Task[\"missing\"] وتأكد من أن المترجم يقول إن الخاصية 'missing' غير موجودة في النوع 'Task'.",
        ),
      },
      {
        id: "mapped-step",
        title: bi("Derive flags, optional drafts and getters with mapped types", "اشتق الأعلام والمسودات الاختيارية والدوال المعيّنة بأنواع معيّنة"),
        goal: bi(
          "Create Flags<T>, Optional<T> and Getters<T> and inspect values built from Task.",
          "أنشئ Flags<T> وOptional<T> وGetters<T> وافحص قيماً مبنية من Task.",
        ),
        explanation: [
          bi(
            "Create mapped.ts with Task and the mapped types Flags<T>, Optional<T> and Getters<T> using key remapping as. Create flags for title, done and priority, a draft with only a title and getters for title and done. Print flag values, missing draft field and getter results, then run tsc and node.",
            "أنشئ mapped.ts فيه Task والأنواع المعيّنة Flags<T> وOptional<T> وGetters<T> باستخدام إعادة تعيين المفاتيح as. وأنشئ أعلاماً لـ title وdone وpriority ومسودة بعنوان فقط ودوال معيّنة لـ title وdone. واطبع قيم الأعلام وحقل المسودة الغائب ونتائج الدوال المعيّنة ثم شغّل tsc وnode.",
          ),
        ],
        code: [
          {
            label: "mapped.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type Flags<T> = { [K in keyof T]: boolean };
type Optional<T> = { [K in keyof T]?: T[K] };
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type TasksFlags = Flags<Pick<Task, "title" | "done" | "priority">>;
type TaskDraft = Optional<Pick<Task, "title" | "done">>;
type TaskGetters = Getters<Pick<Task, "title" | "done">>;

const task: Task = {
  id: "t-1",
  title: "Learn mapped types",
  done: false,
  priority: "high",
};

const flags: TasksFlags = { title: true, done: false, priority: true };
const draft: TaskDraft = { title: "In progress" };
const getters: TaskGetters = {
  getTitle: () => task.title,
  getDone: () => task.done,
};

console.log(flags.title, flags.done, flags.priority); // true false true
console.log(draft.title, draft.done); // In progress undefined
console.log(getters.getTitle(), getters.getDone()); // Learn mapped types false

// Invalid flags — TS2322:
// const bad: TasksFlags = { title: "yes", done: false, priority: true };`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints true false true, then In progress undefined, then Learn mapped types false. Uncommenting bad flags line reports TS2322 because title must be boolean.",
          "يمر الفحص الصارم ويطبع node القيمة true false true ثم In progress undefined ثم Learn mapped types false. وإزالة التعليق عن سطر الأعلام الخاطئ تبلّغ عن TS2322 لأن title يجب أن تكون boolean.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict mapped.ts and node mapped.ts. Then add a new property to Task and confirm TasksFlags requires the matching boolean unless the mapped type reads Pick of explicit keys.",
          "شغّل npx tsc --noEmit --strict mapped.ts وnode mapped.ts ثم أضف خاصية جديدة إلى Task وتأكد من أن TasksFlags تتطلب القيمة المنطقية المقابلة ما لم يكن النوع المعيّن يقرأ Pick من مفاتيح صريحة.",
        ),
      },
      {
        id: "updater-step",
        title: bi("Implement setField and demonstrate rejected keys and values", "نفّذ setField وأظهر رفض المفاتيح والقيم الخاطئة"),
        goal: bi(
          "Write setField<T, K extends keyof T>(obj, key, value: T[K]): T and update title, done and dueDate without mutating the original task.",
          "اكتب setField<T, K extends keyof T>(obj, key, value: T[K]): T وحدّث title وdone وdueDate دون تعديل المهمة الأصلية.",
        ),
        explanation: [
          bi(
            "Create updater.ts with Task and setField. Apply three updates in sequence: title to a string, done to true and dueDate to a Date. Print the original task fields plus the final task fields and createdAt reference equality. Run tsc and node, then uncomment setField(task, \"done\", \"yes\") and setField(task, \"missing\", 1) one at a time and record TS2345.",
            "أنشئ updater.ts فيه Task وsetField. وطبّق ثلاثة تحديثات بالتتابع: title إلى نص وdone إلى true وdueDate إلى Date. واطبع حقول المهمة الأصلية وحقول المهمة النهائية وتساوي مرجع createdAt. وشغّل tsc وnode ثم أزل التعليق عن setField(task, \"done\", \"yes\") وsetField(task, \"missing\", 1) واحداً تلو الآخر وسجّل TS2345.",
          ),
        ],
        code: [
          {
            label: "updater.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}

const task: Task = {
  id: "t-1",
  title: "Learn composition",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const retitled = setField(task, "title", "Learn setField");
const completed = setField(retitled, "done", true);
const scheduled = setField(completed, "dueDate", new Date("2026-01-20T12:00:00Z"));

console.log(task.title, task.done); // Learn composition false
console.log(scheduled.title, scheduled.done, scheduled.dueDate?.toISOString().slice(0, 10)); // Learn setField true 2026-01-20
console.log(scheduled.id, scheduled.createdAt === task.createdAt); // t-1 true

// Invalid calls — TS2345:
// setField(task, "done", "yes");
// setField(task, "missing", 1);`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints Learn composition false, then Learn setField true 2026-01-20, then t-1 true. Uncommenting either invalid call reports TS2345 without changing the runtime output of valid code.",
          "يمر الوضع الصارم ويطبع node القيمة Learn composition false ثم Learn setField true 2026-01-20 ثم t-1 true. وإزالة التعليق عن أي استدعاء غير صالح تبلّغ عن TS2345 دون تغيير مخرجات الكود الصالح وقت التشغيل.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict updater.ts and node updater.ts, then uncomment each invalid call separately and confirm the compiler names boolean or keyof Task.",
          "شغّل npx tsc --noEmit --strict updater.ts وnode updater.ts ثم أزل التعليق عن كل استدعاء غير صالح على حدة وتأكد من أن المترجم يسمي boolean أو keyof Task.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2345: Argument of type '\"yes\"' is not assignable to parameter of type 'boolean'.",
              "الخطأ TS2345: المعطى من النوع '\"yes\"' غير قابل للإسناد إلى المعطى من النوع 'boolean'.",
            ),
            fix: bi(
              "Pass a value matching T[K] for the chosen key: boolean for done, string for title, priority union for priority. Do not widen the value parameter to any.",
              "مرّر قيمة تطابق T[K] للمفتاح المختار: boolean لـ done وstring لـ title واتحاد الأولوية لـ priority. ولا توسّع معطى القيمة إلى any.",
            ),
          },
        ],
      },
      {
        id: "errors-step",
        title: bi("Collect advanced composition compiler errors", "اجمع أخطاء تركيب الأنواع المتقدمة"),
        goal: bi(
          "Trigger and record errors for an incompatible intersection, a missing intersection member, an unknown indexed key and wrong setField calls.",
          "أحدث وسجّل أخطاء تقاطع غير متوافق وعضو تقاطع مفقود ومفتاح فهرسة غير معروف واستدعاءات setField خاطئة.",
        ),
        explanation: [
          bi(
            "Create compose-errors.ts with Entity, Audit, Task and setField. Keep valid examples compiling. Uncomment one invalid line at a time: conflicting intersection { id: string } & { id: number }, a Task literal missing id and createdAt, Task[\"missing\"], setField with wrong value type and setField with an unknown key. Record the codes and restore the comments before running node.",
            "أنشئ compose-errors.ts فيه Entity وAudit وTask وsetField. وأبقِ الأمثلة الصالحة تُترجم. وأزل التعليق عن سطر غير صالح واحد في كل مرة: تقاطع متعارض { id: string } & { id: number } وكائن Task يفتقر إلى id وcreatedAt وTask[\"missing\"] وsetField بنوع قيمة خاطئ وsetField بمفتاح غير معروف. وسجّل الرموز وأعد التعليقات قبل تشغيل node.",
          ),
        ],
        code: [
          {
            label: "compose-errors.ts",
            language: "ts",
            code: `interface Entity {
  id: string;
}

interface Audit {
  readonly createdAt: Date;
}

type Task = Entity & Audit & { title: string; done: boolean };

function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}

function assertNever(value: never): never {
  throw new Error("Unexpected value: " + JSON.stringify(value));
}

const task: Task = {
  id: "t-1",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  title: "Learn composition",
  done: false,
};

const updated = setField(task, "title", "Updated title");
console.log(task.title, updated.title, updated.createdAt === task.createdAt); // Learn composition Updated title true

// 1) Incompatible intersection — TS2322 (id becomes never)
// type Broken = { id: string } & { id: number };
// const broken: Broken = { id: "t-1" };

// 2) Missing required intersection member — TS2322
// const missing: Task = { title: "No id or createdAt", done: false };

// 3) Unknown indexed key — TS2339
// const bad: Task["missing"] = 1;

// 4) Wrong value type for a known key — TS2345
// setField(task, "done", "yes");

// 5) Unknown key for setField — TS2345
// setField(task, "missing", 1);

// 6) Impossible branch should be never — TS2345
// const shape: "a" | "b" = "a";
// if (shape === "a") { console.log("a"); } else if (shape === "b") { console.log("b"); }
// else { assertNever(shape); } // compiles: shape is never here. Uncommenting a removed case would fail.
`,
          },
        ],
        expected: bi(
          "The valid file compiles and node prints Learn composition Updated title true. Each uncommented invalid case reports the documented TS2322, TS2339 or TS2345 error; the assertNever branch compiles because both union members were handled.",
          "يُترجم الملف الصالح ويطبع node القيمة Learn composition Updated title true. وتبلّغ كل حالة غير صالحة يُزال تعليقها عن خطأ TS2322 أو TS2339 أو TS2345 الموثق؛ وفرع assertNever يُترجم لأن كلا عضوَي الاتحاد عولجا.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict compose-errors.ts and node compose-errors.ts. Then uncomment cases one at a time, match the codes, and restore all comments before the final run.",
          "شغّل npx tsc --noEmit --strict compose-errors.ts وnode compose-errors.ts ثم أزل التعليق عن الحالات واحدةً تلو الأخرى وطابق الرموز وأعد كل التعليقات قبل التشغيل النهائي.",
        ),
      },
    ],
    finalResult: bi(
      "You can compose contracts with intersections, read types with keyof, typeof and indexed access, transform properties with mapped types and build a key-safe setField updater that rejects wrong keys and values at compile time.",
      "تستطيع تركيب العقود بالتقاطعات وقراءة الأنواع بـ keyof وtypeof ووصول الفهرسة وتحويل الخصائص بالأنواع المعيّنة وبناء دالة تحديث setField آمنة للمفاتيح ترفض المفاتيح والقيم الخاطئة وقت الترجمة.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes create unusable never properties, lose property types when keys widen or assume that compile-time composition changes real objects.",
      "تخلق هذه الأخطاء خصائص never غير قابلة للاستخدام أو تفقد أنواع الخصائص عند توسيع المفاتيح أو تفترض أن التركيب وقت الترجمة يغيّر الكائنات الحقيقية.",
    ),
    items: [
      {
        id: "conflicting-intersection",
        title: bi("Intersecting incompatible declarations of the same property", "تقاطع إعلانين غير متوافقين للخاصية نفسها"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `type Broken = { id: string } & { id: number };

const broken: Broken = { id: "t-1" };
// TS2322: Type 'string' is not assignable to type 'never'.

function readId(value: Broken): string {
  return value.id.toUpperCase();
  // TS2339: Property 'toUpperCase' does not exist on type 'never'.
}`,
        },
        why: bi(
          "An intersection requires both members, so id must be string and number at once, which is impossible and collapses to never. The error at the assignment hints at never instead of explaining the duplicate property, and the type cannot be constructed. The same conflict appears when two mixed-in contracts both define a field with different types.",
          "يتطلب التقاطع العضوين معاً فيجب أن يكون id نصاً وعدداً في الوقت نفسه وهذا مستحيل فينهار إلى never. ويشير الخطأ عند الإسناد إلى never بدلاً من شرح الخاصية المكررة ولا يمكن إنشاء النوع. ويظهر التعارض نفسه عندما يعرّف عقدان مدمجان الحقل نفسه بنوعين مختلفين.",
        ),
        error: "TS2322: Type 'string' is not assignable to type 'never'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Entity {
  id: string;
}

type NumericRecord = Omit<Entity, "id"> & { id: number };

const record: NumericRecord = { id: 7 };
console.log(record.id + 1); // 8

interface Task extends Omit<Entity, "id"> {
  id: number;
  title: string;
}

const task: Task = { id: 10, title: "Use Omit before replacing a field" };
console.log(task.id, task.title); // 10 Use Omit before replacing a field`,
        },
        fixExplanation: bi(
          "Remove the conflicting member with Omit before intersecting or extending with the replacement type. The result has one clear type per property.",
          "احذف العضو المتعارض بـ Omit قبل التقاطع أو التوسيع بالنوع البديل. فتحصل النتيجة على نوع واحد واضح لكل خاصية.",
        ),
      },
      {
        id: "widened-key",
        title: bi("Typing a key parameter as string instead of keyof T", "هيكلة معطى المفتاح كـ string بدلاً من keyof T"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  done: boolean;
}

function readField(obj: Task, key: string) {
  return obj[key];
  // TS7053: Element implicitly has an 'any' type because expression of type 'string'
  // can't be used to index type 'Task'. No index signature with a parameter of type 'string' was found on type 'Task'.
}`,
        },
        why: bi(
          "A plain string could be any text, including a key that does not exist on Task, so TypeScript refuses the index access under noImplicitAny. Widening the key also loses the relationship between the key and its value type. Constraining K to keyof T keeps both the key and T[K] precise.",
          "قد يكون النص العادي أي شيء بما فيه مفتاح غير موجود في Task لذا يرفض TypeScript فهرسة الوصول تحت noImplicitAny. كما أن توسيع المفتاح يفقد العلاقة بين المفتاح ونوع قيمته. وتقييد K بـ keyof T يُبقي المفتاح وT[K] دقيقين.",
        ),
        error: "TS7053: Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'Task'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  done: boolean;
}

function readField<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const task: Task = { id: "t-1", done: false };
console.log(readField(task, "done")); // false
// readField(task, "missing"); // TS2345: '"missing"' is not assignable to parameter of type '"id" | "done"'.`,
        },
        fixExplanation: bi(
          "Use a generic K extends keyof T and return T[K]. If keys come from runtime data, validate them against an allowed list first.",
          "استخدم K عاماً مقيّداً بـ keyof T وأعد T[K]. وإذا جاءت المفاتيح من بيانات وقت التشغيل فتحقق منها مقابل قائمة مسموحة أولاً.",
        ),
      },
      {
        id: "intersection-runtime-merge",
        title: bi("Expecting an intersection type to merge runtime objects", "توقّع أن نوع التقاطع يدمج الكائنات وقت التشغيل"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Entity {
  id: string;
}

interface Audit {
  readonly createdAt: Date;
}

type Task = Entity & Audit & { title: string };

const task: Task = { title: "Only one field" };
// TS2322: Type '{ title: string; }' is not assignable to type 'Task'.
// Property 'id' is missing in type '{ title: string; }' but required in type 'Entity'.`,
        },
        why: bi(
          "An intersection type tells the compiler to require every member, but it does not create or combine any values. You still need to build the object by spreading or assigning the Entity and Audit values along with the task fields.",
          "يخبر نوع التقاطع المترجم بضرورة وجود كل الأعضاء لكنه لا ينشئ أو يدمج أي قيم. وما زلت تحتاج بناء الكائن بنشر أو إسناد قيم Entity وAudit مع حقول المهمة.",
        ),
        error: "TS2322: Property 'id' is missing in type '{ title: string; }' but required in type 'Entity'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Entity {
  id: string;
}

interface Audit {
  readonly createdAt: Date;
}

type Task = Entity & Audit & { title: string };

const entity: Entity = { id: "t-1" };
const audit: Audit = { createdAt: new Date("2026-01-15T09:00:00Z") };
const task: Task = { ...entity, ...audit, title: "Built from parts" };

console.log(task.id, task.title, task.createdAt.toISOString().slice(0, 10)); // t-1 Built from parts 2026-01-15`,
        },
        fixExplanation: bi(
          "Combine real values explicitly with object spread and let the intersection type verify that the result contains every required member.",
          "اجمع القيم الحقيقية صراحةً بنشر الكائن ودع نوع التقاطع يتحقق من أن النتيجة تحتوي كل عضو مطلوب.",
        ),
      },
      {
        id: "mapped-optional-draft",
        title: bi("Reading optional mapped properties without handling undefined", "قراءة الخصائص المعيّنة الاختيارية دون معالجة undefined"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Settings {
  pageSize: number;
  theme: "light" | "dark";
}

type Draft<T> = { [K in keyof T]?: T[K] };

const draft: Draft<Settings> = {};
console.log(draft.pageSize.toFixed(0));
// TS18048: 'draft.pageSize' is possibly 'undefined'.`,
        },
        why: bi(
          "The ? modifier added by the mapped type makes every property optional, including pageSize. An empty draft is valid, so reading pageSize gives number | undefined and calling toFixed without narrowing is rejected. The mapped type changed the contract from required to optional even though Settings had required fields.",
          "معدّل ? الذي يضيفه النوع المعيّن يجعل كل خاصية اختيارية بما فيها pageSize. فالمسودة الفارغة صالحة وقراءة pageSize تعطي number | undefined ويتطلب استدعاء toFixed تضييقاً. فقد غيّر النوع المعيّن العقد من إلزامي إلى اختياري رغم أن Settings كانت تملك حقولاً إلزامية.",
        ),
        error: "TS18048: 'draft.pageSize' is possibly 'undefined'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Settings {
  pageSize: number;
  theme: "light" | "dark";
}

type Draft<T> = { [K in keyof T]?: T[K] };

const draft: Draft<Settings> = {};
console.log((draft.pageSize ?? 20).toFixed(0)); // 20
const filled: Draft<Settings> = { pageSize: 50, theme: "dark" };
console.log(filled.pageSize?.toFixed(0), filled.theme); // 50 dark`,
        },
        fixExplanation: bi(
          "Handle the optional value with ??, optional chaining or a required mapped type when the field must be present. Make the optionality deliberate in the mapped definition.",
          "عالج القيمة الاختيارية بـ ?? أو التسلسل الاختياري أو نوع معيّن غير اختياري عندما يجب أن يكون الحقل موجوداً. واجعل الاختيارية مقصودة في تعريف النوع المعيّن.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both files in Command Prompt and verify them with npx tsc --noEmit --strict before running node. Keep invalid calls as comments and record the codes plus one limitation of the approach.",
      "أنشئ الملفين في Command Prompt وتحقّق منهما بـ npx tsc --noEmit --strict قبل تشغيل node. وأبقِ الاستدعاءات غير الصالحة كتعليقات وسجّل الرموز بالإضافة إلى قيد واحد للأسلوب.",
    ),
    tasks: [
      {
        id: "field-updater",
        kind: "code",
        title: bi("Build a typed field updater with keyof", "ابنِ دالة تحديث حقول مهيكلة بـ keyof"),
        instructions: [
          bi(
            "Create field-updater.ts with Task (id, title, done, priority, optional dueDate, readonly createdAt) and function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T that returns a new object without mutating obj.",
            "أنشئ field-updater.ts فيه Task (id وtitle وdone وpriority وdueDate اختياري وreadonly createdAt) والدالة setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T التي تعيد كائناً جديداً دون تعديل obj.",
          ),
          bi(
            "Apply valid updates to title, done, priority and dueDate and print original vs updated values plus createdAt identity. Add commented invalid calls with a wrong value type (done = \"yes\") and an unknown key (\"missing\") and record TS2345. Document one limitation: setField is shallow and validates only at compile time.",
            "طبّق تحديثات صالحة على title وdone وpriority وdueDate واطبع قيم الأصل والمحدّث وتساوي مرجع createdAt. وأضف استدعاءين غير صالحين معلّقين بنوع قيمة خاطئ (done = \"yes\") ومفتاح غير معروف (\"missing\") وسجّل TS2345. ووثّق قيداً واحداً: setField سطحية وتتحقق وقت الترجمة فقط.",
          ),
        ],
        hints: [
          bi(
            "Type the value parameter as T[K], not T[keyof T], so the value matches the chosen key rather than any property type.",
            "هيكل معطى القيمة كـ T[K] لا T[keyof T] لتطابق القيمة المفتاح المختار لا أي نوع خاصية.",
          ),
          bi(
            "Return { ...obj, [key]: value } so the original object stays unchanged and readonly fields keep their reference.",
            "أعد { ...obj, [key]: value } ليبقى الكائن الأصلي دون تغيير وتحتفظ الحقول للقراءة فقط بمرجعها.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}

const task: Task = {
  id: "t-1",
  title: "Learn composition",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const retitled = setField(task, "title", "Learn setField");
const completed = setField(retitled, "done", true);
const prioritized = setField(completed, "priority", "high");
const scheduled = setField(prioritized, "dueDate", new Date("2026-01-20T12:00:00Z"));

console.log(task.title, task.done, task.priority); // Learn composition false normal
console.log(scheduled.title, scheduled.done, scheduled.priority); // Learn setField true high
console.log(scheduled.dueDate?.toISOString().slice(0, 10)); // 2026-01-20
console.log(scheduled !== task, scheduled.createdAt === task.createdAt); // true true

// Invalid calls — test one at a time with tsc:
// setField(task, "done", "yes"); // TS2345: Argument of type '"yes"' is not assignable to parameter of type 'boolean'.
// setField(task, "missing", 1); // TS2345: Argument of type '"missing"' is not assignable to parameter of type 'keyof Task'.

// Limitation: setField validates only at compile time and copies shallowly, so
// nested objects, Dates and runtime keys are not validated or deep-cloned.`,
        },
        expected: bi(
          "Strict mode passes and node prints Learn composition false normal, then Learn setField true high, then 2026-01-20, then true true. Uncommenting either invalid call reports TS2345.",
          "يمر الوضع الصارم ويطبع node القيمة Learn composition false normal ثم Learn setField true high ثم 2026-01-20 ثم true true. وإزالة التعليق عن أي استدعاء غير صالح تبلّغ عن TS2345.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict field-updater.ts and node field-updater.ts. Then uncomment each invalid call separately, record the TS2345 messages and note the shallow-copy limitation in your evidence.",
          "شغّل npx tsc --noEmit --strict field-updater.ts وnode field-updater.ts ثم أزل التعليق عن كل استدعاء غير صالح على حدة وسجّل رسائل TS2345 ولاحظ قيد النسخة السطحية في دليلك.",
        ),
      },
      {
        id: "compose-flags",
        kind: "code",
        title: bi("Compose intersections, typeof, indexed access and mapped flags", "ركّب التقاطعات وtypeof ووصول الفهرسة والأعلام المعيّنة"),
        instructions: [
          bi(
            "Create compose-flags.ts with interface Entity, interface Audit, interface TaskDetails and type Task = Entity & Audit & TaskDetails. Define initialState = { theme: \"dark\", pageSize: 20 } as const and derive AppTheme = (typeof initialState)[\"theme\"] and TaskPriority = Task[\"priority\"].",
            "أنشئ compose-flags.ts فيه interface Entity وinterface Audit وinterface TaskDetails وtype Task = Entity & Audit & TaskDetails. وعرّف initialState = { theme: \"dark\", pageSize: 20 } as const واشتق AppTheme = (typeof initialState)[\"theme\"] وTaskPriority = Task[\"priority\"].",
          ),
          bi(
            "Create mapped type Flags<T> = { [K in keyof T]: boolean } and ValidFlags = Flags<Pick<Task, \"title\" | \"done\" | \"priority\">>. Build one Task, one ValidFlags object and print values. Add commented invalid cases: a conflicting intersection Broken, Task[\"missing\"], wrong flag type and an incompatible AppTheme value; record TS2322, TS2339 and TS2322, and note that the mapped type is erased at runtime.",
            "أنشئ النوع المعيّن Flags<T> = { [K in keyof T]: boolean } وValidFlags = Flags<Pick<Task, \"title\" | \"done\" | \"priority\">>. وابنِ Task وValidFlags واطبع القيم. وأضف حالات غير صالحة معلّقة: تقاطع متعارض Broken وTask[\"missing\"] ونوع علم خاطئ وقيمة AppTheme غير متوافقة وسجّل TS2322 وTS2339 وTS2322 ولاحظ أن النوع المعيّن يُمحى وقت التشغيل.",
          ),
        ],
        hints: [
          bi(
            "typeof initialState in a type position gives { readonly theme: \"dark\"; readonly pageSize: 20 }, so indexing theme yields the literal \"dark\".",
            "يعطي typeof initialState في موضع النوع { readonly theme: \"dark\"; readonly pageSize: 20 } لذا فهرسة theme تنتج النص الحرفي \"dark\".",
          ),
          bi(
            "Pick<Task, ...> selects the keys before Flags maps them to boolean, so the flag object only needs title, done and priority.",
            "يختار Pick<Task, ...> المفاتيح قبل أن يعيّنها Flags إلى boolean لذا لا يحتاج كائن الأعلام إلا title وdone وpriority.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `interface Entity {
  id: string;
}

interface Audit {
  readonly createdAt: Date;
}

interface TaskDetails {
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type Task = Entity & Audit & TaskDetails;
type TaskPriority = Task["priority"];

const initialState = { theme: "dark", pageSize: 20 } as const;
type Defaults = typeof initialState;
type AppTheme = Defaults["theme"];
type Flags<T> = { [K in keyof T]: boolean };
type ValidFlags = Flags<Pick<Task, "title" | "done" | "priority">>;

const task: Task = {
  id: "t-1",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  title: "Learn composition",
  done: false,
  priority: "high",
};

const priority: TaskPriority = task.priority;
const theme: AppTheme = initialState.theme;
const flags: ValidFlags = { title: true, done: false, priority: true };

console.log(task.id, priority, theme, initialState.pageSize); // t-1 high dark 20
console.log(flags.title, flags.done, flags.priority); // true false true

// Invalid cases — test one at a time:
// type Broken = { id: string } & { id: number };
// const broken: Broken = { id: "t-1" }; // TS2322: string is not assignable to never
// const bad: Task["missing"] = 1; // TS2339
// const badFlags: ValidFlags = { title: "yes", done: false, priority: true }; // TS2322
// const badTheme: AppTheme = "blue"; // TS2322

// Limitation: intersections, indexed access and mapped types are erased at runtime;
// they never validate JSON or copy runtime values.`,
        },
        expected: bi(
          "Strict mode passes and node prints t-1 high dark 20, then true false true. Each invalid case produces its documented TS2322 or TS2339 error when uncommented; the limitation shows that mapped types add no runtime checks.",
          "يمر الوضع الصارم ويطبع node القيمة t-1 high dark 20 ثم true false true. وتنتج كل حالة غير صالحة خطأها الموثق TS2322 أو TS2339 عند إزالة التعليق ويظهر القيد أن الأنواع المعيّنة لا تضيف فحوص وقت تشغيل.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict compose-flags.ts and node compose-flags.ts. Then uncomment each invalid case separately and match the error code.",
          "شغّل npx tsc --noEmit --strict compose-flags.ts وnode compose-flags.ts ثم أزل التعليق عن كل حالة غير صالحة على حدة وطابق رمز الخطأ.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after the setField updater works with correct types, invalid key and value calls fail with TS2345, the composed flags example compiles, and you documented one runtime limitation.",
      "حدّد معايير بعد عمل دالة setField بأنواع صحيحة وفشل الاستدعاءات الخاطئة للمفتاح والقيمة بـ TS2345 وترجمة مثال الأعلام المركّب وتوثيقك لقيد وقت تشغيل واحد.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-intersection-conflict",
        kind: "mcq",
        prompt: bi(
          "What is the type of id in { id: string } & { id: number }?",
          "ما نوع id في { id: string } & { id: number }؟",
        ),
        options: [
          {
            text: bi("never", "never"),
            correct: true,
            feedback: bi(
              "Correct. A value cannot be both string and number, so the intersection of the two property types is never.",
              "صحيح. لا يمكن أن تكون القيمة نصاً وعدداً معاً لذا يكون تقاطع نوعي الخاصية never.",
            ),
          },
          {
            text: bi("string | number", "string | number"),
            feedback: bi(
              "Incorrect. A union allows either type; an intersection requires both at once.",
              "غير صحيح. الاتحاد يسمح بأي من النوعين أما التقاطع فيتطلب الاثنين معاً.",
            ),
          },
          {
            text: bi("string", "string"),
            feedback: bi(
              "Incorrect. The second declaration also requires number, so string alone does not satisfy the intersection.",
              "غير صحيح. الإعلان الثاني يتطلب number أيضاً لذا لا يحقق string وحده التقاطع.",
            ),
          },
          {
            text: bi("unknown", "unknown"),
            feedback: bi(
              "Incorrect. unknown is the top type assigned anything, not the result of a conflicting intersection.",
              "غير صحيح. unknown هو النوع الأعلى الذي يُسند إليه أي شيء وليس نتيجة تقاطع متعارض.",
            ),
          },
        ],
      },
      {
        id: "quiz-indexed-optional",
        kind: "mcq",
        prompt: bi(
          "For Task with dueDate?: Date and priority: \"low\" | \"normal\" | \"high\", which pair is correct?",
          "من أجل Task الذي فيه dueDate?: Date وpriority: \"low\" | \"normal\" | \"high\" أي زوج صحيح؟",
        ),
        options: [
          {
            text: bi(
              "Task[\"priority\"] is the union; Task[\"dueDate\"] is Date | undefined.",
              "Task[\"priority\"] هو الاتحاد وTask[\"dueDate\"] هو Date | undefined.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Indexed access preserves the property type, and optional dueDate adds undefined under strictNullChecks.",
              "صحيح. يحافظ وصول الفهرسة على نوع الخاصية وتضيف dueDate الاختيارية القيمة undefined تحت strictNullChecks.",
            ),
          },
          {
            text: bi(
              "Task[\"priority\"] is string; Task[\"dueDate\"] is Date.",
              "Task[\"priority\"] هو string وTask[\"dueDate\"] هو Date.",
            ),
            feedback: bi(
              "Incorrect. priority keeps its literal union and optional dueDate includes undefined.",
              "غير صحيح. تحتفظ priority باتحادها الحرفي وتتضمن dueDate الاختيارية القيمة undefined.",
            ),
          },
          {
            text: bi(
              "Both are always any because Task is an interface.",
              "كلاهما دائماً any لأن Task واجهة.",
            ),
            feedback: bi(
              "Incorrect. Interfaces are fully typed; any would disable all checking.",
              "غير صحيح. الواجهات مهيكلة بالكامل أما any فيعطّل كل الفحص.",
            ),
          },
          {
            text: bi(
              "Task[\"priority\"] is string[]; Task[\"dueDate\"] is Date[].",
              "Task[\"priority\"] هو string[] وTask[\"dueDate\"] هو Date[].",
            ),
            feedback: bi(
              "Incorrect. Indexed access returns the property type itself, not an array of it.",
              "غير صحيح. يعيد وصول الفهرسة نوع الخاصية نفسها لا مصفوفة منها.",
            ),
          },
        ],
      },
      {
        id: "quiz-setfield-reject",
        kind: "mcq",
        prompt: bi(
          "With setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T, which call fails to compile for Task { title: string; done: boolean }?",
          "مع setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T أي استدعاء يفشل في الترجمة من أجل Task { title: string; done: boolean }؟",
        ),
        options: [
          {
            text: bi('setField(task, "done", "yes")', 'setField(task, "done", "yes")'),
            correct: true,
            feedback: bi(
              "Correct. K is \"done\", so T[K] is boolean and \"yes\" is rejected with TS2345.",
              "صحيح. K هو \"done\" لذا يكون T[K] هو boolean وتُرفض \"yes\" بـ TS2345.",
            ),
          },
          {
            text: bi('setField(task, "title", "New")', 'setField(task, "title", "New")'),
            feedback: bi(
              "Incorrect. \"title\" is a valid key and \"New\" matches T[\"title\"] = string.",
              "غير صحيح. \"title\" مفتاح صالح و\"New\" تطابق T[\"title\"] = string.",
            ),
          },
          {
            text: bi('setField(task, "done", true)', 'setField(task, "done", true)'),
            feedback: bi(
              "Incorrect. This is the correct value type for the done key.",
              "غير صحيح. هذا هو نوع القيمة الصحيح للمفتاح done.",
            ),
          },
          {
            text: bi('setField(task, "title", "A" + "B")', 'setField(task, "title", "A" + "B")'),
            feedback: bi(
              "Incorrect. The expression evaluates to string, which matches T[\"title\"].",
              "غير صحيح. ينتج التعبير نصاً وهو يطابق T[\"title\"].",
            ),
          },
        ],
      },
      {
        id: "quiz-mapped-homomorphic",
        kind: "mcq",
        prompt: bi(
          "Given type Flags<T> = { [K in keyof T]: boolean } and Task with optional dueDate?: Date, what is Flags<Task>[\"dueDate\"]?",
          "بمعطى type Flags<T> = { [K in keyof T]: boolean } وTask التي فيها dueDate?: Date الاختيارية ما هو Flags<Task>[\"dueDate\"]؟",
        ),
        options: [
          {
            text: bi("boolean | undefined because the property stays optional", "boolean | undefined لأن الخاصية تبقى اختيارية"),
            correct: true,
            feedback: bi(
              "Correct. A mapped type over keyof T is homomorphic and preserves the optional modifier, so dueDate?: boolean.",
              "صحيح. النوع المعيّن فوق keyof T متماثل ويحافظ على معدّل الاختيارية لذا يكون dueDate?: boolean.",
            ),
          },
          {
            text: bi("boolean because mapped types always remove optionality", "boolean لأن الأنواع المعيّنة تزيل الاختيارية دائماً"),
            feedback: bi(
              "Incorrect. Homomorphic mapped types preserve optionality; -? is required to remove it.",
              "غير صحيح. تحافظ الأنواع المعيّنة المتماثلة على الاختيارية ويلزم -? لإزالتها.",
            ),
          },
          {
            text: bi("Date because Flags copies the original property types", "Date لأن Flags تنسخ أنواع الخصائص الأصلية"),
            feedback: bi(
              "Incorrect. Flags maps each property type to boolean while preserving modifiers.",
              "غير صحيح. يعيّن Flags كل نوع خاصية إلى boolean مع الحفاظ على المعدّلات.",
            ),
          },
          {
            text: bi("never because optional properties cannot be mapped", "never لأن الخصائص الاختيارية لا يمكن تعيينها"),
            feedback: bi(
              "Incorrect. Optional properties are mapped normally; only incompatible intersections produce never.",
              "غير صحيح. تُعيَّن الخصائص الاختيارية بشكل طبيعي ولا ينتج never إلا من التقاطعات غير المتوافقة.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Explain intersections, keyof, typeof, indexed access and mapped types with one example each.",
          "اشرح التقاطعات وkeyof وtypeof ووصول الفهرسة والأنواع المعيّنة مع مثال لكل منها.",
        ),
        answer: bi(
          "An intersection A & B combines members from both types, so type Task = Entity & Audit & TaskDetails requires id, createdAt and task fields together; incompatible members of the same name become never. keyof T produces a union of property names such as \"id\" | \"title\" | \"done\". typeof in a type position reads the type of a value, for example type Defaults = typeof defaults with as const defaults gives readonly literal properties. Indexed access T[K] looks up one property type, so Task[\"priority\"] is the priority union and Task[\"dueDate\"] is Date | undefined. A mapped type loops over keys, for example Flags<T> = { [K in keyof T]: boolean } keeps the same keys and optionally readonly or optional modifiers, and key remapping with as can rename keys such as getTitle. All of them are erased at runtime and never validate or transform actual values.",
          "يدمج التقاطع A & B أعضاء النوعين معاً فيتطلب type Task = Entity & Audit & TaskDetails الحقول id وcreatedAt وحقول المهمة مجتمعة وتصبح الأعضاء المتعارضة بالاسم نفسه never. وينتج keyof T اتحاد أسماء الخصائص مثل \"id\" | \"title\" | \"done\". ويقرأ typeof في موضع النوع نوع قيمة فمثلاً type Defaults = typeof defaults مع as const يعطي خصائص حرفية للقراءة فقط. ويبحث وصول الفهرسة T[K] عن نوع خاصية واحدة فيكون Task[\"priority\"] الاتحاد وTask[\"dueDate\"] هو Date | undefined. والنوع المعيّن يطوف على المفاتيح فمثلاً Flags<T> = { [K in keyof T]: boolean } يحتفظ بالمفاتيح نفسها وبمعدّلات القراءة فقط أو الاختيارية عند وجودها وإعادة تعيين المفاتيح بـ as تستطيع تسميتها مثل getTitle. وكلها تُمحى وقت التشغيل ولا تتحقق من القيم الحقيقية ولا تحوّلها.",
        ),
      },
      {
        question: bi(
          "How do you design a typed field updater with keyof, and what are its limitations?",
          "كيف تصمم دالة تحديث حقول مهيكلة بـ keyof وما حدودها؟",
        ),
        answer: bi(
          "Declare function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T. T captures the object type, K is constrained to its keys and the value parameter uses indexed access T[K], so the key and value are linked: title requires string, done requires boolean and priority requires its literal union. In the body return a new object with spread and a computed key, which keeps the update immutable and leaves the original unchanged. Invalid keys such as \"missing\" and wrong values such as done: \"yes\" fail at compile time with TS2345. The limitations are that the helper is erased at runtime, so it cannot validate runtime keys or values coming from JSON, and the copy is shallow, so nested objects and Date instances remain shared. It also only updates one key per call; chain calls or use a Partial<T> patch for multiple fields.",
          "أعلن function setField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T. يلتقط T نوع الكائن وK مقيّد بمفاتيحه ومعطى القيمة يستخدم وصول الفهرسة T[K] فيرتبط المفتاح بالقيمة: title يتطلب string وdone يتطلب boolean وpriority يتطلب اتحادها الحرفي. وفي الجسم أعد كائناً جديداً بالنشر والمفتاح المحسوب فيبقى التحديث غير معدّل والأصل دون تغيير. وتفشل المفاتيح غير الصالحة مثل \"missing\" والقيم الخاطئة مثل done: \"yes\" وقت الترجمة بـ TS2345. والحدود أن الدالة تُمحى وقت التشغيل لذا لا تستطيع التحقق من مفاتيح أو قيم وقت التشغيل قادمة من JSON وأن النسخ سطحية فتبقى الكائنات المتداخلة ومثيلات Date مشتركة. كما تحدّث مفتاحاً واحداً في كل استدعاء فيمكن ربط الاستدعاءات أو استخدام رقعة Partial<T> لعدة حقول.",
        ),
      },
    ],
    summary: [
      bi(
        "Intersections require all members of every intersected type; incompatible members of the same name become never.",
        "تتطلب التقاطعات كل أعضاء كل نوع متقاطع وتصبح الأعضاء المتعارضة بالاسم نفسه never.",
      ),
      bi(
        "keyof yields a union of property names, typeof reads a value's type, and indexed access T[K] extracts one property type including undefined for optional ones.",
        "ينتج keyof اتحاد أسماء الخصائص ويقرأ typeof نوع قيمة ويستخرج وصول الفهرسة T[K] نوع خاصية واحدة بما فيه undefined للاختيارية.",
      ),
      bi(
        "Mapped types transform every property, preserve optional and readonly modifiers when homomorphic, and support modifier changes and key remapping with as.",
        "تحوّل الأنواع المعيّنة كل خاصية وتحافظ على معدّلات الاختيارية والقراءة فقط عندما تكون متماثلة وتدعم تغيير المعدّلات وإعادة تعيين المفاتيح بـ as.",
      ),
      bi(
        "setField<T, K extends keyof T>(obj, key, value: T[K]) updates immutably with key and value types linked, but is shallow and erased at runtime.",
        "تحدّث setField<T, K extends keyof T>(obj, key, value: T[K]) دون تعديل الأصل مع ربط نوعي المفتاح والقيمة لكنها سطحية وممحاة وقت التشغيل.",
      ),
    ],
    mastery: [
      bi(
        "I can compose interfaces with intersections and replace conflicting fields using Omit before intersecting.",
        "أستطيع تركيب الواجهات بالتقاطعات واستبدال الحقول المتعارضة باستخدام Omit قبل التقاطع.",
      ),
      bi(
        "I can derive key unions, literal types from typeof defaults and property types with indexed access.",
        "أستطيع اشتقاق اتحادات المفاتيح والأنواع الحرفية من typeof للقيم الافتراضية وأنواع الخصائص بوصول الفهرسة.",
      ),
      bi(
        "I can write mapped types with optional and readonly modifiers and rename keys using as with template literal types.",
        "أستطيع كتابة أنواع معيّنة بمعدّلات اختيارية وللقراءة فقط وإعادة تسمية المفاتيح بـ as مع أنواع النصوص القالبية.",
      ),
      bi(
        "I can implement setField with keyof and explain its compile-time guarantees and runtime limitations.",
        "أستطيع تنفيذ setField بـ keyof وشرح ضماناتها وقت الترجمة وحدودها وقت التشغيل.",
      ),
    ],
  },
};
