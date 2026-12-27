import { bi, type AuthoredLesson } from "../types";

export const utilityTypesLesson: AuthoredLesson = {
  id: "m03-l14",
  moduleId: "m03",
  demo: "tsUtilityTypes",
  cover: "tsUtilityTypes",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Utility types derive new types from an existing one. Pick chooses a few fields, Omit removes fields, Partial makes everything optional and Required makes optional fields mandatory. One Task interface can produce a list summary, a new-task input, a safe patch type and a validated form without copying field lists by hand.`,
      `تشتق الأنواع المساعدة (Utility types) أنواعاً جديدة من نوع موجود. فيختار Pick حقولاً قليلة ويحذف Omit حقولاً ويجعل Partial كل الحقول اختيارية ويجعل Required الحقول الاختيارية إلزامية. ويمكن لواجهة Task واحدة إنتاج ملخص قائمة ومدخل مهمة جديدة ونوع تعديل آمن ونموذج موثق دون نسخ قوائم الحقول يدوياً.`,
    ),
    why: bi(
      `Hand-written companion types drift as soon as a field is renamed or added, and they routinely forget to protect identifiers. A patch type built with Partial<Omit<Task, "id" | "createdAt">> updates automatically when Task changes and rejects id, createdAt and misspelled keys in fresh object literals. Pick keeps list screens from depending on heavy fields, while Required turns a loose draft into a form that cannot be submitted with gaps.`,
      `تتباعد الأنواع المرافقة المكتوبة يدوياً بمجرد إعادة تسمية حقل أو إضافته وتنسى عادةً حماية المعرفات. أما نوع التعديل المبني بـ Partial<Omit<Task, "id" | "createdAt">> فيتحدث تلقائياً عند تغير Task ويرفض id وcreatedAt والمفاتيح المخطئة في الكائنات الحرفية الجديدة. ويُبقي Pick شاشات القوائم بعيدة عن الحقول الثقيلة بينما يحوّل Required مسودة مرنة إلى نموذج لا يمكن إرساله بثغرات.`,
    ),
    useCases: [
      {
        title: bi("Safe PATCH payloads", "حمولات PATCH آمنة"),
        detail: bi(
          "A patch type derived with Partial<Omit<T, protectedKeys>> makes every editable field optional and blocks id or createdAt edits at compile time.",
          "نوع تعديل مشتق بـ Partial<Omit<T, protectedKeys>> يجعل كل حقل قابل للتعديل اختيارياً ويمنع تعديل id أو createdAt وقت الترجمة.",
        ),
      },
      {
        title: bi("Lightweight list items and DTOs", "عناصر قوائم وDTO خفيفة"),
        detail: bi(
          "Pick<Task, \"id\" | \"title\" | \"done\"> keeps list rows small and focused while staying linked to the full model.",
          "يُبقي Pick<Task, \"id\" | \"title\" | \"done\"> صفوف القوائم صغيرة ومركزة مع بقائها مرتبطة بالنموذج الكامل.",
        ),
      },
      {
        title: bi("Draft, form and readonly views", "مسودات ونماذج وعروض للقراءة فقط"),
        detail: bi(
          "Partial models in-progress drafts, Required enforces completed forms and Readonly prevents mutation of state passed to components.",
          "ينمذج Partial المسودات غير المكتملة ويفرض Required اكتمال النماذج ويمنع Readonly تعديل الحالة الممررة إلى المكوّنات.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can declare interfaces with optional and readonly properties and compose object types.",
        "تستطيع إعلان واجهات بخصائص اختيارية وأخرى للقراءة فقط وتركيب أنواع الكائنات.",
      ),
      bi(
        "You understand generic type parameters, keyof and excess property checks on fresh object literals.",
        "تفهم معطيات الأنواع العامة وkeyof وفحوص الخصائص الزائدة على الكائنات الحرفية الجديدة.",
      ),
    ],
    objectives: [
      bi(
        "Use Pick, Omit, Partial and Required to derive focused types from one source interface.",
        "استخدم Pick وOmit وPartial وRequired لاشتقاق أنواع مركزة من واجهة مصدر واحدة.",
      ),
      bi(
        "Create a TaskPatch type that keeps protected fields out and makes editable fields optional.",
        "أنشئ نوع TaskPatch يُخرج الحقول المحمية ويجعل الحقول القابلة للتعديل اختيارية.",
      ),
      bi(
        "Apply a patch immutably and demonstrate TS2353, TS2322 and TS2741 rejections under strict mode.",
        "طبّق تعديلاً دون تغيير الأصل وأظهر رفض TS2353 وTS2322 وTS2741 تحت الوضع الصارم.",
      ),
    ],
    outcomes: [
      bi(
        "You can derive TaskSummary with Pick, TaskInput with Omit and TaskPatch with Partial<Omit<...>>.",
        "تستطيع اشتقاق TaskSummary بـ Pick وTaskInput بـ Omit وTaskPatch بـ Partial<Omit<...>>.",
      ),
      bi(
        "You can build a Required form type and explain why applying Required to a whole model can make optional fields mandatory.",
        "تستطيع بناء نوع نموذج بـ Required وشرح سبب جعل Required على نموذج كامل الحقول الاختيارية إلزامية.",
      ),
      bi(
        "You can explain why utility types are erased at runtime and do not remove extra keys from real objects.",
        "تستطيع شرح سبب محو الأنواع المساعدة وقت التشغيل وعدم إزالتها للمفاتيح الزائدة من الكائنات الحقيقية.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Utility types are built-in generic types that transform another type. They operate only on types, not on values, so they add no code to the JavaScript output. Their real power appears when the source interface is the single source of truth and every view, form and patch type is derived from it.`,
      `الأنواع المساعدة أنواع عامة مدمجة تحوّل نوعاً آخر. وهي تعمل على الأنواع فقط لا على القيم لذا لا تضيف كوداً إلى مخرجات JavaScript. وتظهر قوتها الحقيقية عندما تكون واجهة المصدر المصدر الوحيد للحقيقة ويُشتق منها كل نوع عرض ونموذج وتعديل.`,
    ),
    sections: [
      {
        id: "pick-omit",
        heading: bi("Pick and Omit select fields from a source type", "يختار Pick ويحذف Omit الحقول من نوع المصدر"),
        body: [
          bi(
            `Pick<T, K> builds a new object type containing only the keys in K, which must be a subset of keyof T. Omit<T, K> does the opposite: it copies every property except the keys listed in K. Both preserve each selected property's type and modifiers such as optional or readonly. For a Task interface, Pick<Task, "id" | "title" | "done"> produces a compact summary for list rows, while Omit<Task, "id" | "createdAt"> produces the fields a caller may supply when creating a new task.`,
            `يبني Pick<T, K> نوع كائن جديداً يحتوي المفاتيح الموجودة في K فقط والتي يجب أن تكون مجموعة فرعية من keyof T. ويفعل Omit<T, K> العكس: ينسخ كل الخصائص إلا المفاتيح المذكورة في K. ويحافظ كلاهما على نوع كل خاصية مختارة ومعدّلاتها مثل الاختيارية أو القراءة فقط. فللواجهة Task ينتج Pick<Task, "id" | "title" | "done"> ملخصاً مختصراً لصفوف القوائم بينما ينتج Omit<Task, "id" | "createdAt"> الحقول التي يجوز للمستدعي تقديمها عند إنشاء مهمة جديدة.`,
          ),
          bi(
            `Derived types stay synchronized with the source. If a field is renamed in Task, every Pick or Omit that names the old key fails to compile, which is exactly the warning you want during a refactor. Use a string literal union for K, not a wide string, so TypeScript can check that every listed key exists. Pick and Omit are shallow: nested objects such as customer or owner are copied by reference to the same nested type rather than transformed.`,
            `تبقى الأنواع المشتقة متزامنة مع المصدر. فإذا أُعيدت تسمية حقل في Task فشل كل Pick أو Omit يذكر المفتاح القديم في الترجمة وهو التحذير المطلوب تماماً أثناء إعادة الهيكلة. واستخدم اتحاداً من النصوص الحرفية لـ K لا string العريض ليتمكن TypeScript من التحقق من وجود كل مفتاح مذكور. وPick وOmit سطحيان: فالكائنات المتداخلة مثل customer أو owner تُنسخ بإشارة إلى النوع المتداخل نفسه ولا تُحوَّل.`,
          ),
        ],
        code: [
          {
            label: "Pick for summaries and Omit for inputs",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

type TaskSummary = Pick<Task, "id" | "title" | "done">;
type TaskInput = Omit<Task, "id" | "createdAt">;
type EditableRecord = Omit<Task, "id" | "createdAt" | "done">;

const task: Task = {
  id: "t-1",
  title: "Learn utility types",
  done: false,
  priority: "high",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const summary: TaskSummary = { id: task.id, title: task.title, done: task.done };
const input: TaskInput = { title: "Write a guide", done: false, priority: "normal" };
const editable: EditableRecord = { title: task.title, priority: task.priority };

console.log(summary.title, summary.done); // Learn utility types false
console.log(input.title, input.priority); // Write a guide normal
console.log(editable.title, editable.priority); // Learn utility types high

// Fresh literal with an extra key is rejected — TS2353:
// const badSummary: TaskSummary = { id: "t-2", title: "Hi", done: true, priority: "low" };`,
          },
        ],
        terms: [
          {
            term: "Utility type",
            definition: bi(
              "A built-in generic type such as Pick or Partial that derives a new type from an input type.",
              "نوع عام مدمج مثل Pick أو Partial يشتق نوعاً جديداً من نوع مدخل.",
            ),
          },
          {
            term: "Pick<T, K>",
            definition: bi(
              "A utility type that keeps only the properties of T named in the key union K.",
              "نوع مساعد يُبقي فقط خصائص T المذكورة في اتحاد المفاتيح K.",
            ),
          },
          {
            term: "Omit<T, K>",
            definition: bi(
              "A utility type that copies every property of T except the keys listed in K.",
              "نوع مساعد ينسخ كل خصائص T عدا المفاتيح المذكورة في K.",
            ),
          },
        ],
      },
      {
        id: "modifiers",
        heading: bi("Partial, Required and Readonly change modifiers", "يغيّر Partial وRequired وReadonly المعدّلات"),
        body: [
          bi(
            `Partial<T> adds ? to every property, so each field becomes optional and missing fields read as T | undefined. Required<T> removes ? from every property, turning optional fields into mandatory ones. This is useful and dangerous at the same time: Required<TaskFormFields> guarantees a form is complete, but Required<Task> would also make dueDate mandatory even though it is optional on Task. Apply Required selectively with Pick to the fields that truly must be present.`,
            `تضيف Partial<T> العلامة ? إلى كل خاصية فتصبح كل الحقول اختيارية وتُقرأ الحقول الغائبة كـ T | undefined. وتزيل Required<T> العلامة ? من كل خاصية فتحوّل الحقول الاختيارية إلى إلزامية. وهذا مفيد وخطير في الوقت نفسه: فـ Required<TaskFormFields> يضمن اكتمال النموذج بينما يجعل Required<Task> الحقل dueDate إلزامياً أيضاً رغم أنه اختياري في Task. طبّق Required بشكل انتقائي مع Pick على الحقول التي يجب أن تكون موجودة فعلاً.`,
          ),
          bi(
            `Readonly<T> makes every top-level property readonly, so assignments fail with TS2540, but it is shallow: a nested object or Date can still be mutated through its methods. You can also combine utilities in one expression such as Partial<Omit<Task, "id" | "createdAt">>, Readonly<Pick<Task, "id" | "createdAt">> or Required<Pick<Task, "title" | "priority">>. TypeScript evaluates these mapped types at compile time and emits nothing for them, so they never validate data that arrives from JSON or storage.`,
            `تجعل Readonly<T> كل خاصية في المستوى الأعلى للقراءة فقط فتفشل الإسنادات بـ TS2540 لكنها سطحية: فالكائن المتداخل أو Date يمكن تعديله عبر دواله. ويمكنك أيضاً دمج الأدوات في تعبير واحد مثل Partial<Omit<Task, "id" | "createdAt">> أو Readonly<Pick<Task, "id" | "createdAt">> أو Required<Pick<Task, "title" | "priority">>. ويقيّم TypeScript هذه الأنواع المعيّنة وقت الترجمة ولا يُخرج لها شيئاً لذا لا تتحقق أبداً من البيانات القادمة من JSON أو التخزين.`,
          ),
        ],
        code: [
          {
            label: "Draft versus required form fields",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

type TaskDraftFields = Pick<Task, "title" | "priority" | "dueDate">;
type TaskDraft = Partial<TaskDraftFields>;
type TaskForm = Required<TaskDraftFields>;
type ReadonlyIdentity = Readonly<Pick<Task, "id" | "createdAt">>;

const draft: TaskDraft = { title: "Plan sprint" };
const form: TaskForm = {
  title: "Plan sprint",
  priority: "high",
  dueDate: new Date("2026-01-20T12:00:00Z"),
};
const identity: ReadonlyIdentity = {
  id: "t-1",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

console.log(draft.title, draft.priority); // Plan sprint undefined
console.log(form.title, form.dueDate.toISOString().slice(0, 10)); // Plan sprint 2026-01-20
console.log(identity.id); // t-1

// Invalid: dueDate is required by Required<TaskDraftFields> — TS2741
// const incomplete: TaskForm = { title: "Plan sprint", priority: "high" };
// identity.id = "t-2"; // TS2540: Cannot assign to 'id' because it is a read-only property.`,
          },
        ],
        terms: [
          {
            term: "Partial<T>",
            definition: bi(
              "A utility type that makes every property of T optional.",
              "نوع مساعد يجعل كل خصائص T اختيارية.",
            ),
          },
          {
            term: "Required<T>",
            definition: bi(
              "A utility type that removes optionality from every property of T, including fields marked with ?.",
              "نوع مساعد يزيل الاختيارية من كل خصائص T بما فيها الحقول المعلّمة بـ ?.",
            ),
          },
          {
            term: "Readonly<T>",
            definition: bi(
              "A utility type that marks every top-level property of T readonly; the protection is shallow.",
              "نوع مساعد يعلّم كل خصائص T في المستوى الأعلى للقراءة فقط والحماية سطحية.",
            ),
          },
        ],
      },
      {
        id: "task-patch",
        heading: bi("Composing a compile-time safe TaskPatch", "تركيب TaskPatch آمن وقت الترجمة"),
        body: [
          bi(
            `A patch is the set of changes sent to an update endpoint, so it should allow every editable field to be omitted while never exposing id or createdAt. The composition Partial<Omit<Task, "id" | "createdAt">> expresses exactly that: Omit removes the protected keys and Partial makes the remaining title, done, priority and dueDate optional. Fresh object literals passed to applyTaskPatch(task, patch) are checked for excess properties, so { id: "t-2" }, { createdAt: new Date() } and { titel: "typo" } all fail with TS2353.`,
            `التعديل هو مجموعة التغييرات المرسلة إلى نقطة تحديث لذا ينبغي أن يسمح بحذف كل حقل قابل للتعديل بينما لا يكشف id أو createdAt أبداً. ويعبّر التركيب Partial<Omit<Task, "id" | "createdAt">> عن ذلك بالضبط: يحذف Omit المفاتيح المحمية ويجعل Partial الحقول المتبقية title وdone وpriority وdueDate اختيارية. وتُفحص الكائنات الحرفية الجديدة الممررة إلى applyTaskPatch(task, patch) بحثاً عن الخصائص الزائدة لذا تفشل { id: "t-2" } و{ createdAt: new Date() } و{ titel: "typo" } جميعها بـ TS2353.`,
          ),
          bi(
            `An empty patch {} is valid because every property is optional, which models "submit with no changes". applyTaskPatch should never mutate the original task: return a new object that copies the original and applies only defined patch fields. Remember that a value typed TaskPatch can still be a whole Task at runtime if it was assigned from a variable; utility types do not strip keys during execution. Build patch objects explicitly or pick fields before sending them over the network.`,
            `التعديل الفارغ {} صالح لأن كل خاصية اختيارية وهو ما ينمذج "الإرسال بلا تغييرات". ولا يجوز أن يعدّل applyTaskPatch المهمة الأصلية: أعد كائناً جديداً ينسخ الأصل ويطبّق حقول التعديل المعرّفة فقط. وتذكّر أن قيمة من نوع TaskPatch قد تكون مهمة كاملة وقت التشغيل إذا أُسندت من متغير؛ فالأنواع المساعدة لا تحذف المفاتيح أثناء التنفيذ. ابنِ كائنات التعديل صراحةً أو اختر الحقول قبل إرسالها عبر الشبكة.`,
          ),
        ],
        code: [
          {
            label: "TaskPatch and immutable applyTaskPatch",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;

function applyTaskPatch(task: Task, patch: TaskPatch): Task {
  return {
    ...task,
    ...(patch.title !== undefined ? { title: patch.title } : {}),
    ...(patch.done !== undefined ? { done: patch.done } : {}),
    ...(patch.priority !== undefined ? { priority: patch.priority } : {}),
    ...(patch.dueDate !== undefined ? { dueDate: patch.dueDate } : {}),
  };
}

const task: Task = {
  id: "t-1",
  title: "Learn utility types",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const updated = applyTaskPatch(task, {
  title: "Learn TaskPatch",
  done: true,
  priority: "high",
});
const untouched = applyTaskPatch(task, {});

console.log(task.title, task.done); // Learn utility types false
console.log(updated.title, updated.done, updated.priority); // Learn TaskPatch true high
console.log(untouched.title, untouched !== task, untouched.done); // Learn utility types true false

// Rejected at compile time:
// const wrongId: TaskPatch = { id: "t-9" }; // TS2353
// const wrongReadonly: TaskPatch = { createdAt: new Date() }; // TS2353
// const wrongTypo: TaskPatch = { titel: "Oops" }; // TS2353
// const wrongType: TaskPatch = { done: "yes" }; // TS2322`,
          },
        ],
        terms: [
          {
            term: "Patch type",
            definition: bi(
              "A derived type describing partial updates with only editable fields allowed.",
              "نوع مشتق يصف التحديثات الجزئية ولا يسمح إلا بالحقول القابلة للتعديل.",
            ),
          },
          {
            term: "Immutable update",
            definition: bi(
              "Returning a new object with changed fields while leaving the original value untouched.",
              "إعادة كائن جديد بحقول معدّلة مع ترك القيمة الأصلية دون تغيير.",
            ),
          },
        ],
      },
      {
        id: "everyday-utilities",
        heading: bi("Everyday utilities and their runtime limits", "الأدوات اليومية وحدودها وقت التشغيل"),
        body: [
          bi(
            `Beyond the four core tools, Record<K, V> builds an object type with every key in K mapped to V, which is ideal for label maps such as Record<TaskPriority, string>. ReturnType<typeof fn> and Parameters<typeof fn> extract a function's return and parameter tuple types, and Awaited<T> unwraps promises so Awaited<ReturnType<typeof loadTask>> is Task. Exclude, Extract and NonNullable filter unions, for example Exclude<"id" | "title" | "done", "id"> becomes "title" | "done".`,
            `إلى جانب الأدوات الأربع الأساسية يبني Record<K, V> نوع كائن يربط كل مفتاح في K بالنوع V وهو مثالي لخرائط التسميات مثل Record<TaskPriority, string>. وتستخرج ReturnType<typeof fn> وParameters<typeof fn> نوع إعادة الدالة ومجموعة معطياتها ويفك Awaited<T> أغلفة الوعود لذا يكون Awaited<ReturnType<typeof loadTask>> هو Task. وتُرشّح Exclude وExtract وNonNullable الاتحادات فمثلاً يصبح Exclude<"id" | "title" | "done", "id"> هو "title" | "done".`,
          ),
          bi(
            `Every utility type is erased from the emitted JavaScript, and most of them act only on the first level of properties. None of them removes keys from an existing object, validates JSON or makes values immutable at runtime. They are strongest when a single source interface feeds views, inputs, patches and forms, so a field change propagates through the compiler. When a derived type becomes hard to read, give it a named alias such as TaskPatch and write a short comment explaining the composition.`,
            `تُمحى كل الأنواع المساعدة من JavaScript الناتجة وتعمل معظمها على المستوى الأول من الخصائص فقط. ولا يزيل أي منها المفاتيح من كائن موجود ولا يتحقق من JSON ولا يجعل القيم غير قابلة للتعديل وقت التشغيل. وتكون أقوى عندما تغذي واجهة مصدر واحدة العروض والمدخلات والتعديلات والنماذج فينتقل تغيير الحقل عبر المترجم. وعندما يصبح النوع المشتق صعب القراءة فامنحه اسماً مستعاراً مثل TaskPatch واكتب تعليقاً قصيراً يشرح التركيب.`,
          ),
        ],
        code: [
          {
            label: "Record, ReturnType, Parameters, Awaited and NonNullable",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
}

function buildTask(title: string, priority: TaskPriority): Task {
  return {
    id: "t-1",
    title,
    done: false,
    priority,
    createdAt: new Date("2026-01-15T09:00:00Z"),
  };
}

async function saveTask(task: Task): Promise<Task> {
  return task;
}

const priorityLabels: Record<TaskPriority, string> = {
  low: "Low",
  normal: "Normal",
  high: "High",
};

type NewTask = ReturnType<typeof buildTask>;
type SaveArgs = Parameters<typeof saveTask>;
type SavedTask = Awaited<ReturnType<typeof saveTask>>;
type MaybeTitle = string | null | undefined;
type DefiniteTitle = NonNullable<MaybeTitle>;

const task: NewTask = buildTask("Learn utility types", "high");
const args: SaveArgs = [task];
const saved: SavedTask = args[0];
const title: DefiniteTitle = saved.title;

function summarize(value: SavedTask): string {
  return value.title + " [" + priorityLabels[value.priority] + "]";
}

console.log(summarize(saved)); // Learn utility types [High]
console.log(title, task.id); // Learn utility types t-1`,
          },
        ],
        table: {
          caption: bi(
            "Utility types at a glance",
            "نظرة سريعة على الأنواع المساعدة",
          ),
          headers: [
            bi("Utility", "الأداة"),
            bi("Effect", "التأثير"),
            bi("Typical use", "الاستخدام النموذجي"),
          ],
          rows: [
            [bi("Pick<T, K>", "Pick<T, K>"), bi("keeps listed keys", "يُبقي المفاتيح المذكورة"), bi("list summary", "ملخص قائمة")],
            [bi("Omit<T, K>", "Omit<T, K>"), bi("removes listed keys", "يحذف المفاتيح المذكورة"), bi("create input", "مدخل إنشاء")],
            [bi("Partial<T>", "Partial<T>"), bi("all fields optional", "كل الحقول اختيارية"), bi("draft or patch", "مسودة أو تعديل")],
            [bi("Required<T>", "Required<T>"), bi("all fields mandatory", "كل الحقول إلزامية"), bi("validated form", "نموذج موثق")],
            [bi("Readonly<T>", "Readonly<T>"), bi("top-level readonly", "قراءة فقط للمستوى الأعلى"), bi("frozen props", "خصائص ثابتة")],
            [bi("Record<K, V>", "Record<K, V>"), bi("keys K mapped to V", "مفاتيح K مربوطة بـ V"), bi("label maps", "خرائط تسميات")],
          ],
        },
      },
    ],
    mentalModel: {
      title: bi("Stencils cut from one master template", "قوالب تُقص من قالب رئيسي واحد"),
      body: bi(
        `The source interface is a master stencil with every field cut out once. Pick is a smaller stencil that keeps only chosen holes; Omit is a stencil with certain holes taped over. Partial makes every hole optional, Required seals all the optional holes and Readonly locks them after filling. You never redraw the stencil by hand, so adding a new hole to the master automatically changes every derived stencil. At runtime the stencils vanish; only the filled-in values exist.`,
        `واجهة المصدر قالب رئيسي فيه كل الحقول مقصوصة مرة واحدة. وPick قالب أصغر يحتفظ بالفتحات المختارة فقط بينما Omit قالب مغطاة فيه فتحات معينة. ويجعل Partial كل فتحة اختيارية ويغلق Required كل الفتحات الاختيارية ويقفلها Readonly بعد الملء. ولا تعيد رسم القالب يدوياً أبداً لذا فإن إضافة فتحة جديدة إلى الرئيسي تغيّر كل القوالب المشتقة تلقائياً. ووقت التشغيل تختفي القوالب وتبقى القيم المملوءة فقط.`,
      ),
    },
    check: {
      prompt: bi(
        "Given TaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">>, which assignment compiles in strict mode?",
        "بمعطى TaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">> أي إسناد يُترجم تحت الوضع الصارم؟",
      ),
      code: {
        label: "TypeScript (strict)",
        language: "ts",
        code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  readonly createdAt: Date;
}
type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;`,
      },
      options: [
        {
          text: bi(
            "const patch: TaskPatch = { title: \"New title\", done: true };",
            "const patch: TaskPatch = { title: \"New title\", done: true };",
          ),
          correct: true,
          feedback: bi(
            "Correct. title and done are editable fields and Partial makes them optional.",
            "صحيح. title وdone حقلان قابلان للتعديل ويجعل Partial إدراجهما اختيارياً.",
          ),
        },
        {
          text: bi(
            "const patch: TaskPatch = { id: \"t-9\" };",
            "const patch: TaskPatch = { id: \"t-9\" };",
          ),
          feedback: bi(
            "Incorrect. Omit removed id, so a fresh literal with id fails excess property checking (TS2353).",
            "غير صحيح. حذف Omit الحقل id لذا يفشل الكائن الحرفي الجديد الذي يحتوي id في فحص الخصائص الزائدة (TS2353).",
          ),
        },
        {
          text: bi(
            "const patch: TaskPatch = { done: \"yes\" };",
            "const patch: TaskPatch = { done: \"yes\" };",
          ),
          feedback: bi(
            "Incorrect. done must be a boolean; Partial changes optionality, not the property type.",
            "غير صحيح. يجب أن تكون done قيمة منطقية فـ Partial يغيّر الاختيارية لا نوع الخاصية.",
          ),
        },
        {
          text: bi(
            "const patch: TaskPatch = { createdAt: new Date() };",
            "const patch: TaskPatch = { createdAt: new Date() };",
          ),
          feedback: bi(
            "Incorrect. createdAt is omitted and readonly, so the patch type does not contain it (TS2353).",
            "غير صحيح. الحقل createdAt محذوف وللقراءة فقط لذا لا يحتويه نوع التعديل (TS2353).",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Utility types patch lab on the right to compose a TaskPatch from the Task interface and test Required forms. Then create the four files below in Command Prompt, check each with npx tsc --noEmit --strict and run it with node.",
      "استخدم مختبر الأنواع المساعدة على اليمين لتركيب TaskPatch من واجهة Task واختبار نماذج Required. ثم أنشئ الملفات الأربعة أدناه في Command Prompt وافحص كلاً منها بـ npx tsc --noEmit --strict وشغّله بـ node.",
    ),
    steps: [
      {
        id: "views-step",
        title: bi("Derive a summary and a create input with Pick and Omit", "اشتق ملخصاً ومدخل إنشاء بـ Pick وOmit"),
        goal: bi(
          "Create Task, TaskSummary with Pick and TaskInput with Omit, then verify valid values and an excess-property rejection.",
          "أنشئ Task وTaskSummary بـ Pick وTaskInput بـ Omit ثم تحقق من القيم الصالحة ورفض خاصية زائدة.",
        ),
        explanation: [
          bi(
            "Create views.ts with the Task interface, TaskSummary, TaskInput and EditableRecord. Build a valid task, summary, input and editable record. Print selected fields, run tsc and node, then uncomment the bad summary literal and confirm TS2353 names priority as an excess property.",
            "أنشئ views.ts فيه واجهة Task وTaskSummary وTaskInput وEditableRecord. وابنِ مهمة وملخصاً ومدخلاً وسجلاً قابلاً للتعديل صالحة. واطبع حقولاً مختارة وشغّل tsc وnode ثم أزل التعليق عن الملخص الخاطئ وتأكد من أن TS2353 يسمي priority خاصية زائدة.",
          ),
        ],
        code: [
          {
            label: "views.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

type TaskSummary = Pick<Task, "id" | "title" | "done">;
type TaskInput = Omit<Task, "id" | "createdAt">;
type EditableRecord = Omit<Task, "id" | "createdAt" | "done">;

const task: Task = {
  id: "t-1",
  title: "Learn utility types",
  done: false,
  priority: "high",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const summary: TaskSummary = { id: task.id, title: task.title, done: task.done };
const input: TaskInput = { title: "Write a guide", done: false, priority: "normal" };
const editable: EditableRecord = { title: task.title, priority: task.priority };

console.log(summary.id, summary.title, summary.done); // t-1 Learn utility types false
console.log(input.title, input.priority, input.dueDate); // Write a guide normal undefined
console.log(editable.title, editable.priority); // Learn utility types high

// Excess property — TS2353:
// const badSummary: TaskSummary = { id: "t-2", title: "Hi", done: true, priority: "low" };`,
          },
        ],
        expected: bi(
          "Strict checking passes and node prints t-1 Learn utility types false, then Write a guide normal undefined, then Learn utility types high. Uncommenting badSummary produces TS2353 for priority.",
          "يمر الفحص الصارم ويطبع node القيم t-1 Learn utility types false ثم Write a guide normal undefined ثم Learn utility types high. وإزالة التعليق عن badSummary تنتج TS2353 بسبب priority.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict views.ts and node views.ts. Then uncomment badSummary and confirm the compiler rejects the field that Pick removed.",
          "شغّل npx tsc --noEmit --strict views.ts وnode views.ts ثم أزل التعليق عن badSummary وتأكد من رفض المترجم للحقل الذي حذفه Pick.",
        ),
      },
      {
        id: "forms-step",
        title: bi("Model drafts with Partial and forms with Required", "انمذج المسودات بـ Partial والنماذج بـ Required"),
        goal: bi(
          "Create TaskDraft and TaskForm from the same field pick and trigger TS2741 when a required field is missing.",
          "أنشئ TaskDraft وTaskForm من اختيار الحقول نفسه وأظهر TS2741 عند غياب حقل إلزامي.",
        ),
        explanation: [
          bi(
            "Create forms.ts with TaskDraftFields = Pick<Task, \"title\" | \"priority\" | \"dueDate\">, TaskDraft = Partial<TaskDraftFields> and TaskForm = Required<TaskDraftFields>. Create a draft with only a title and a complete form with all three fields. Print values, run tsc and node, then uncomment the incomplete form and record TS2741.",
            "أنشئ forms.ts فيه TaskDraftFields = Pick<Task, \"title\" | \"priority\" | \"dueDate\"> وTaskDraft = Partial<TaskDraftFields> وTaskForm = Required<TaskDraftFields>. وأنشئ مسودة بعنوان فقط ونموذجاً كاملاً بالحقول الثلاثة. واطبع القيم وشغّل tsc وnode ثم أزل التعليق عن النموذج الناقص وسجّل TS2741.",
          ),
        ],
        code: [
          {
            label: "forms.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

type TaskDraftFields = Pick<Task, "title" | "priority" | "dueDate">;
type TaskDraft = Partial<TaskDraftFields>;
type TaskForm = Required<TaskDraftFields>;

const draft: TaskDraft = { title: "Plan sprint" };
const form: TaskForm = {
  title: "Plan sprint",
  priority: "high",
  dueDate: new Date("2026-01-20T12:00:00Z"),
};

console.log(draft.title, draft.priority, draft.dueDate); // Plan sprint undefined undefined
console.log(form.title, form.priority, form.dueDate.toISOString().slice(0, 10)); // Plan sprint high 2026-01-20

// Required makes dueDate mandatory — TS2741:
// const incomplete: TaskForm = { title: "Plan sprint", priority: "high" };`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints Plan sprint undefined undefined followed by Plan sprint high 2026-01-20. Uncommenting incomplete reports TS2741 for the missing dueDate.",
          "يمر الفحص الصارم ويطبع node القيمة Plan sprint undefined undefined ثم Plan sprint high 2026-01-20. وإزالة التعليق عن incomplete تبلّغ عن TS2741 للحقل dueDate المفقود.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict forms.ts and node forms.ts. Then uncomment the incomplete form and confirm Required turned the optional dueDate into a required property.",
          "شغّل npx tsc --noEmit --strict forms.ts وnode forms.ts ثم أزل التعليق عن النموذج الناقص وتأكد من أن Required حوّل dueDate الاختياري إلى خاصية إلزامية.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2741: Property 'dueDate' is missing in type '{ title: string; priority: \"high\"; }' but required in type 'Required<TaskDraftFields>'.",
              "الخطأ TS2741: الخاصية 'dueDate' مفقودة من النوع '{ title: string; priority: \"high\"; }' لكنها مطلوبة في النوع 'Required<TaskDraftFields>'.",
            ),
            fix: bi(
              "Either supply dueDate in the form value or stop using Required on fields that are optional in the domain. Keep Required for fields that must be present.",
              "إما وفّر dueDate في قيمة النموذج أو توقف عن استخدام Required على حقول اختيارية في المجال. واحتفظ بـ Required للحقول التي يجب أن تكون موجودة.",
            ),
          },
        ],
      },
      {
        id: "patch-step",
        title: bi("Create TaskPatch and apply it immutably", "أنشئ TaskPatch وطبّقه دون تغيير الأصل"),
        goal: bi(
          "Compose Partial<Omit<Task, id | createdAt>>, implement applyTaskPatch and test valid, empty and invalid patches.",
          "ركّب Partial<Omit<Task, id | createdAt>> ونفّذ applyTaskPatch واختبر التعديلات الصالحة والفارغة وغير الصالحة.",
        ),
        explanation: [
          bi(
            "Create patch.ts with Task, TaskPatch and applyTaskPatch. Apply a patch that changes title, done and priority, then apply an empty patch and print values to prove the original task is unchanged and a new object is returned. Run tsc and node, then uncomment each invalid patch one at a time and record TS2353 or TS2322.",
            "أنشئ patch.ts فيه Task وTaskPatch وapplyTaskPatch. وطبّق تعديلاً يغيّر title وdone وpriority ثم طبّق تعديلاً فارغاً واطبع القيم لإثبات أن المهمة الأصلية لم تتغير وأن كائناً جديداً أُعيد. وشغّل tsc وnode ثم أزل التعليق عن كل تعديل غير صالح على حدة وسجّل TS2353 أو TS2322.",
          ),
        ],
        code: [
          {
            label: "patch.ts",
            language: "ts",
            code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
  readonly createdAt: Date;
}

type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;

function applyTaskPatch(task: Task, patch: TaskPatch): Task {
  return {
    ...task,
    ...(patch.title !== undefined ? { title: patch.title } : {}),
    ...(patch.done !== undefined ? { done: patch.done } : {}),
    ...(patch.priority !== undefined ? { priority: patch.priority } : {}),
    ...(patch.dueDate !== undefined ? { dueDate: patch.dueDate } : {}),
  };
}

const task: Task = {
  id: "t-1",
  title: "Learn utility types",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const updated = applyTaskPatch(task, { title: "Learn TaskPatch", done: true });
const untouched = applyTaskPatch(task, {});

console.log(task.title, task.done); // Learn utility types false
console.log(updated.title, updated.done, updated.priority); // Learn TaskPatch true normal
console.log(untouched.title, untouched !== task, untouched.done); // Learn utility types true false

// Invalid patches to test one at a time:
// const wrongId: TaskPatch = { id: "t-9" }; // TS2353
// const wrongReadonly: TaskPatch = { createdAt: new Date() }; // TS2353
// const wrongTypo: TaskPatch = { titel: "Oops" }; // TS2353
// const wrongType: TaskPatch = { done: "yes" }; // TS2322`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints Learn utility types false, then Learn TaskPatch true normal, then Learn utility types true false. Each invalid patch produces its documented TS2353 or TS2322 error when uncommented.",
          "يمر الفحص الصارم ويطبع node القيمة Learn utility types false ثم Learn TaskPatch true normal ثم Learn utility types true false. وينتج كل تعديل غير صالح خطأه الموثق TS2353 أو TS2322 عند إزالة التعليق.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict patch.ts and node patch.ts. Then uncomment wrongId, wrongReadonly and wrongTypo separately and confirm the compiler rejects protected keys and typos.",
          "شغّل npx tsc --noEmit --strict patch.ts وnode patch.ts ثم أزل التعليق عن wrongId وwrongReadonly وwrongTypo على حدة وتأكد من رفض المترجم للمفاتيح المحمية والأخطاء المطبعية.",
        ),
      },
      {
        id: "utility-belt-step",
        title: bi("Use Record, ReturnType, Parameters and Awaited", "استخدم Record وReturnType وParameters وAwaited"),
        goal: bi(
          "Derive helper types from a function and build a Record label map, then verify the output under strict mode.",
          "اشتق أنواعاً مساعدة من دالة وابنِ خريطة تسميات Record ثم تحقق من المخرجات تحت الوضع الصارم.",
        ),
        explanation: [
          bi(
            "Create utility-belt.ts with TaskPriority, Task, buildTask and saveTask. Derive NewTask with ReturnType, SaveArgs with Parameters and SavedTask with Awaited<ReturnType<...>>. Add a Record<TaskPriority, string> label map and NonNullable<string | null | undefined>. Print the summary and run tsc and node.",
            "أنشئ utility-belt.ts فيه TaskPriority وTask وbuildTask وsaveTask. واشتق NewTask بـ ReturnType وSaveArgs بـ Parameters وSavedTask بـ Awaited<ReturnType<...>>. وأضف خريطة تسميات Record<TaskPriority, string> وNonNullable<string | null | undefined>. واطبع الملخص وشغّل tsc وnode.",
          ),
        ],
        code: [
          {
            label: "utility-belt.ts",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
}

function buildTask(title: string, priority: TaskPriority): Task {
  return {
    id: "t-1",
    title,
    done: false,
    priority,
    createdAt: new Date("2026-01-15T09:00:00Z"),
  };
}

async function saveTask(task: Task): Promise<Task> {
  return task;
}

const priorityLabels: Record<TaskPriority, string> = {
  low: "Low",
  normal: "Normal",
  high: "High",
};

type NewTask = ReturnType<typeof buildTask>;
type SaveArgs = Parameters<typeof saveTask>;
type SavedTask = Awaited<ReturnType<typeof saveTask>>;
type MaybeTitle = string | null | undefined;
type DefiniteTitle = NonNullable<MaybeTitle>;

const task: NewTask = buildTask("Learn utility types", "high");
const args: SaveArgs = [task];
const saved: SavedTask = args[0];
const title: DefiniteTitle = saved.title;

function summarize(value: SavedTask): string {
  return value.title + " [" + priorityLabels[value.priority] + "]";
}

console.log(summarize(saved)); // Learn utility types [High]
console.log(title, task.id); // Learn utility types t-1
// priorityLabels.urgent would fail: Property 'urgent' does not exist on type 'Record<TaskPriority, string>'.`,
          },
        ],
        expected: bi(
          "Strict mode passes and node prints Learn utility types [High] followed by Learn utility types t-1. Adding a priorityLabels.urgent access would fail because Record only allows the three priority keys.",
          "يمر الوضع الصارم ويطبع node القيمة Learn utility types [High] ثم Learn utility types t-1. وإضافة الوصول priorityLabels.urgent ستفشل لأن Record لا يسمح إلا بمفاتيح الأولوية الثلاثة.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict utility-belt.ts and node utility-belt.ts, then add a priorityLabels.urgent line and confirm TS2339 rejects the unknown key.",
          "شغّل npx tsc --noEmit --strict utility-belt.ts وnode utility-belt.ts ثم أضف سطر priorityLabels.urgent وتأكد من أن TS2339 يرفض المفتاح غير المعروف.",
        ),
      },
    ],
    finalResult: bi(
      "You can derive focused types from one source interface with Pick, Omit, Partial and Required, compose a safe TaskPatch that rejects protected fields, apply patches immutably and use Record, ReturnType, Parameters and Awaited where they fit.",
      "تستطيع اشتقاق أنواع مركزة من واجهة مصدر واحدة بـ Pick وOmit وPartial وRequired وتركيب TaskPatch آمن يرفض الحقول المحمية وتطبيق التعديلات دون تغيير الأصل واستخدام Record وReturnType وParameters وAwaited حيث تناسب.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes either let hand-written types drift from the model or assume utility types change runtime values.",
      "تترك هذه الأخطاء إما الأنواع المكتوبة يدوياً تتباعد عن النموذج أو تفترض أن الأنواع المساعدة تغيّر القيم وقت التشغيل.",
    ),
    items: [
      {
        id: "handwritten-patch-drift",
        title: bi("Hand-writing a patch type that drifts from the model", "كتابة نوع تعديل يدوياً فيتباعد عن النموذج"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  readonly createdAt: Date;
}

interface TaskPatch {
  id?: string;
  title?: string;
  done?: boolean;
}

const hijack: TaskPatch = { id: "t-999" }; // compiles although id is protected
const wrongPriority: TaskPatch = { priority: "high" };
// TS2353: Object literal may only specify known properties, and 'priority' does not exist in type 'TaskPatch'.`,
        },
        why: bi(
          "A hand-written patch type is a second source of truth. It forgets new fields such as priority, accidentally allows editing the protected id and drifts further with every change to Task. The compiler cannot warn you because both types are independent.",
          "نوع التعديل المكتوب يدوياً مصدر ثانٍ للحقيقة. فينسى الحقول الجديدة مثل priority ويسمح بالخطأ بتعديل id المحمي ويتباعد أكثر مع كل تغيير في Task. ولا يستطيع المترجم تحذيرك لأن النوعين مستقلان.",
        ),
        error: "TaskPatch accepts a protected id and rejects the real priority field.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  readonly createdAt: Date;
}

type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;

const patch: TaskPatch = { priority: "high", done: true };
// const hijack: TaskPatch = { id: "t-999" }; // TS2353
console.log(patch.priority, patch.done); // high true`,
        },
        fixExplanation: bi(
          "Derive the patch from Task with Partial<Omit<...>> so new editable fields appear automatically and protected fields stay out of fresh literals.",
          "اشتق التعديل من Task بـ Partial<Omit<...>> لتظهر الحقول الجديدة القابلة للتعديل تلقائياً وتبقى الحقول المحمية خارج الكائنات الحرفية الجديدة.",
        ),
      },
      {
        id: "partial-for-create",
        title: bi("Using Partial for a required create input", "استخدام Partial لمدخل إنشاء إلزامي"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  readonly createdAt: Date;
}

function createTask(input: Partial<Task>): Task {
  return {
    id: "t-" + Date.now(),
    title: input.title ?? "Untitled",
    done: input.done ?? false,
    priority: input.priority ?? "normal",
    createdAt: new Date(),
  };
}

console.log(createTask({}).title); // Untitled: missing title silently accepted`,
        },
        why: bi(
          "Partial<Task> makes every field optional, so an empty object is a valid call. Inventing defaults hides forgotten fields from the caller and turns a compile-time mistake into surprising runtime data. Create inputs should require every non-optional field except server-owned id and createdAt.",
          "يجعل Partial<Task> كل الحقول اختيارية لذا يكون الكائن الفارغ استدعاءً صالحاً. واختراع القيم الافتراضية يخفي الحقول المنسية عن المستدعي ويحوّل خطأ وقت الترجمة إلى بيانات مفاجئة وقت التشغيل. وينبغي أن تتطلب مدخلات الإنشاء كل حقل غير اختياري عدا id وcreatedAt المملوكين للخادم.",
        ),
        error: "createTask({}) compiles and silently fills a missing title with Untitled.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  readonly createdAt: Date;
}

type TaskInput = Omit<Task, "id" | "createdAt">;

function createTask(input: TaskInput): Task {
  return { ...input, id: "t-1", createdAt: new Date("2026-01-15T09:00:00Z") };
}

console.log(createTask({ title: "Write docs", done: false, priority: "normal" }).title);
// Write docs
// createTask({ title: "Write docs" }); // TS2345: missing done and priority`,
        },
        fixExplanation: bi(
          "Use Omit to model fields the caller supplies while letting the server own id and createdAt. Required fields stay mandatory and empty calls fail at compile time.",
          "استخدم Omit لنمذجة الحقول التي يقدمها المستدعي مع ترك id وcreatedAt للخادم. وتبقى الحقول المطلوبة إلزامية وتفشل الاستدعاءات الفارغة وقت الترجمة.",
        ),
      },
      {
        id: "required-on-optional",
        title: bi("Applying Required to the whole model and making optional fields mandatory", "تطبيق Required على النموذج كامل فيصبح الحقل الاختياري إلزامياً"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  title: string;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type TaskForm = Required<Task>;

const form: TaskForm = { title: "Plan", priority: "high" };
// TS2741: Property 'dueDate' is missing in type '{ title: string; priority: "high"; }'
// but required in type 'TaskForm'.`,
        },
        why: bi(
          "Required removes ? from every property, including dueDate which is genuinely optional on Task. Applying it blindly turns an optional domain field into a mandatory form field and forces every caller to invent a due date.",
          "تزيل Required العلامة ? من كل خاصية بما فيها dueDate الاختياري فعلاً في Task. وتطبيقه بلا تمييز يحوّل حقلاً اختيارياً في المجال إلى حقل نموذج إلزامي ويجبر كل مستدعٍ على اختراع موعد نهائي.",
        ),
        error: "TS2741: Property 'dueDate' is missing in type '{ title: string; priority: \"high\"; }' but required in type 'TaskForm'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  title: string;
  priority: "low" | "normal" | "high";
  dueDate?: Date;
}

type RequiredFields = Required<Pick<Task, "title" | "priority">>;
type OptionalFields = Partial<Pick<Task, "dueDate">>;
type TaskForm = RequiredFields & OptionalFields;

function submit(form: TaskForm): string {
  return form.dueDate
    ? form.title + " due " + form.dueDate.toISOString().slice(0, 10)
    : form.title + " no due date";
}

const form: TaskForm = { title: "Plan", priority: "high" };
console.log(submit(form)); // Plan no due date`,
        },
        fixExplanation: bi(
          "Apply Required only to fields that must be present and keep genuinely optional fields optional with Partial. The composed TaskForm enforces completion without inventing data.",
          "طبّق Required فقط على الحقول التي يجب أن تكون موجودة وأبقِ الحقول الاختيارية فعلاً اختيارية بـ Partial. فيفرض TaskForm المركب الاكتمال دون اختراع بيانات.",
        ),
      },
      {
        id: "runtime-keys-not-stripped",
        title: bi("Expecting utility types to strip keys at runtime", "توقّع أن الأنواع المساعدة تحذف المفاتيح وقت التشغيل"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  readonly createdAt: Date;
}

type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;

const task: Task = {
  id: "t-1",
  title: "Old title",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const patch: TaskPatch = task; // allowed structurally: extra keys on a variable are not checked
console.log(Object.keys(patch).join(", "));
// id, title, done, priority, createdAt
const payload = JSON.stringify(patch); // sends id and createdAt to the PATCH endpoint`,
        },
        why: bi(
          "Task is assignable to TaskPatch because it contains every property TaskPatch might need. Utility types are erased, so assigning a whole Task to a patch variable does not delete id or createdAt. Serializing that object sends protected fields over the wire even though the parameter type looked safe.",
          "يمكن إسناد Task إلى TaskPatch لأنه يحتوي كل خاصية قد يحتاجها TaskPatch. وتُمحى الأنواع المساعدة لذا فإن إسناد مهمة كاملة إلى متغير تعديل لا يحذف id ولا createdAt. وتسلسل ذلك الكائن يرسل حقولاً محمية عبر الشبكة رغم أن نوع المعطى بدا آمناً.",
        ),
        error: "JSON.stringify(patch) still contains id and createdAt.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "normal" | "high";
  readonly createdAt: Date;
}

type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;

const task: Task = {
  id: "t-1",
  title: "Old title",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const patch: TaskPatch = { title: "New title", done: true };
console.log(Object.keys(patch).join(", ")); // title, done
console.log(JSON.stringify(patch)); // {"title":"New title","done":true}`,
        },
        fixExplanation: bi(
          "Create patch objects explicitly from the editable fields you intend to change, or sanitize keys at the network boundary. Use types to prevent mistakes earlier, not as a runtime filter.",
          "أنشئ كائنات التعديل صراحةً من الحقول القابلة للتعديل التي تنوي تغييرها أو نظّف المفاتيح عند حد الشبكة. واستخدم الأنواع لمنع الأخطاء مبكراً لا كمرشح وقت تشغيل.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both files in Command Prompt and verify them with npx tsc --noEmit --strict before running node. Keep the invalid cases as comments and record the exact error codes.",
      "أنشئ الملفين في Command Prompt وتحقّق منهما بـ npx tsc --noEmit --strict قبل تشغيل node. وأبقِ الحالات غير الصالحة كتعليقات وسجّل رموز الأخطاء الدقيقة.",
    ),
    tasks: [
      {
        id: "derive-types",
        kind: "code",
        title: bi("Use Pick, Omit, Partial and Required on a task model", "استخدم Pick وOmit وPartial وRequired على نموذج مهمة"),
        instructions: [
          bi(
            "Create task-types.ts with Task and derive TaskSummary = Pick<Task, \"id\" | \"title\" | \"done\">, TaskInput = Omit<Task, \"id\" | \"createdAt\">, TaskDraft = Partial<Pick<Task, \"title\" | \"priority\" | \"dueDate\">>, TaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">> and TaskForm = Required<Pick<Task, \"title\" | \"priority\">> & Partial<Pick<Task, \"dueDate\">>.",
            "أنشئ task-types.ts فيه Task واشتق TaskSummary = Pick<Task, \"id\" | \"title\" | \"done\"> وTaskInput = Omit<Task, \"id\" | \"createdAt\"> وTaskDraft = Partial<Pick<Task, \"title\" | \"priority\" | \"dueDate\">> وTaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">> وTaskForm = Required<Pick<Task, \"title\" | \"priority\">> & Partial<Pick<Task, \"dueDate\">>.",
          ),
          bi(
            "Create one valid value for each type and print selected fields. Then show three compile-time rejections as commented lines: a TaskSummary with an extra priority key, a TaskPatch with id, and a TaskForm without priority. Record TS2353 and TS2741 for each.",
            "أنشئ قيمة صالحة لكل نوع واطبع حقولاً مختارة. ثم أظهر ثلاثة رفضات وقت الترجمة كأسطر معلّقة: TaskSummary بمفتاح priority زائد وTaskPatch يحتوي id وTaskForm بلا priority. وسجّل TS2353 وTS2741 لكل حالة.",
          ),
        ],
        hints: [
          bi(
            "Fresh object literals get excess property checks; a variable built from a whole Task does not, so test protected keys with fresh literals.",
            "تحصل الكائنات الحرفية الجديدة على فحوص الخصائص الزائدة بعكس المتغير المبني من Task كامل لذا اختبر المفاتيح المحمية بكائنات حرفية جديدة.",
          ),
          bi(
            "Required<Pick<Task, \"title\" | \"priority\">> makes only those two fields mandatory; intersecting with Partial<Pick<Task, \"dueDate\">> keeps dueDate optional.",
            "يجعل Required<Pick<Task, \"title\" | \"priority\">> الحقلين فقط إلزاميين بينما يُبقي تقاطعه مع Partial<Pick<Task, \"dueDate\">> الحقل dueDate اختيارياً.",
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

type TaskSummary = Pick<Task, "id" | "title" | "done">;
type TaskInput = Omit<Task, "id" | "createdAt">;
type TaskDraft = Partial<Pick<Task, "title" | "priority" | "dueDate">>;
type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;
type TaskForm = Required<Pick<Task, "title" | "priority">> & Partial<Pick<Task, "dueDate">>;

const task: Task = {
  id: "t-1",
  title: "Learn utility types",
  done: false,
  priority: "high",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const summary: TaskSummary = { id: task.id, title: task.title, done: task.done };
const input: TaskInput = { title: "Write a guide", done: false, priority: "normal" };
const draft: TaskDraft = { title: "Draft title" };
const patch: TaskPatch = { done: true };
const form: TaskForm = { title: "Plan sprint", priority: "high" };

console.log(summary.id, summary.title, summary.done); // t-1 Learn utility types false
console.log(input.title, input.priority, input.dueDate); // Write a guide normal undefined
console.log(draft.title, draft.priority); // Draft title undefined
console.log(patch.done, form.title, form.priority); // true Plan sprint high

// Invalid cases — test one at a time:
// const extraSummary: TaskSummary = { id: "t-2", title: "Hi", done: true, priority: "low" }; // TS2353
// const protectedPatch: TaskPatch = { id: "t-9" }; // TS2353
// const incompleteForm: TaskForm = { title: "Plan sprint" }; // TS2741`,
        },
        expected: bi(
          "Strict mode passes and node prints t-1 Learn utility types false, Write a guide normal undefined, Draft title undefined and true Plan sprint high. Each uncommented invalid line reports TS2353 or TS2741.",
          "يمر الوضع الصارم ويطبع node القيم t-1 Learn utility types false وWrite a guide normal undefined وDraft title undefined وtrue Plan sprint high. ويبلّغ كل سطر غير صالح يُزال تعليقه عن TS2353 أو TS2741.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict task-types.ts and node task-types.ts, then uncomment each invalid line separately and match the error code with your notes.",
          "شغّل npx tsc --noEmit --strict task-types.ts وnode task-types.ts ثم أزل التعليق عن كل سطر غير صالح على حدة وطابق رمز الخطأ مع ملاحظاتك.",
        ),
      },
      {
        id: "apply-patch",
        kind: "code",
        title: bi("Create a patch type and apply it without mutating the task", "أنشئ نوع تعديل وطبّقه دون تعديل المهمة"),
        instructions: [
          bi(
            "Create apply-patch.ts with Task, TaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">> and applyTaskPatch(task: Task, patch: TaskPatch): Task that returns a new object and never mutates the original.",
            "أنشئ apply-patch.ts فيه Task وTaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">> والدالة applyTaskPatch(task: Task, patch: TaskPatch): Task التي تعيد كائناً جديداً ولا تعدّل الأصل أبداً.",
          ),
          bi(
            "Test applying a normal patch with title and dueDate, an empty patch {} and a patch that leaves protected fields absent. Print original and updated fields, verify object identity differs, and add commented invalid patches for id, createdAt, titel and a wrong done type with TS2353 or TS2322.",
            "اختبر تطبيق تعديل عادي يحتوي title وdueDate وتعديلاً فارغاً {} وتعديلاً لا يحتوي حقولاً محمية. واطبع حقول الأصل والمحدّث وتأكد من اختلاف هوية الكائن وأضف تعديلات غير صالحة معلّقة لـ id وcreatedAt وtitel ونوع done خاطئ مع TS2353 أو TS2322.",
          ),
        ],
        hints: [
          bi(
            "Use explicit undefined checks for each patch field so an omitted key never overwrites the original value.",
            "استخدم فحوص undefined الصريحة لكل حقل تعديل كي لا يستبدل مفتاح محذوف القيمة الأصلية أبداً.",
          ),
          bi(
            "Return a new object with spread. A helper that mutates task.title would hide bugs and violate readonly createdAt expectations.",
            "أعد كائناً جديداً بالنشر. فالدالة التي تعدّل task.title ستخفي الأخطاء وتنتهك توقعات readonly createdAt.",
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

type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;

function applyTaskPatch(task: Task, patch: TaskPatch): Task {
  return {
    ...task,
    ...(patch.title !== undefined ? { title: patch.title } : {}),
    ...(patch.done !== undefined ? { done: patch.done } : {}),
    ...(patch.priority !== undefined ? { priority: patch.priority } : {}),
    ...(patch.dueDate !== undefined ? { dueDate: patch.dueDate } : {}),
  };
}

const task: Task = {
  id: "t-1",
  title: "Learn utility types",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
};

const updated = applyTaskPatch(task, {
  title: "Updated title",
  done: true,
  dueDate: new Date("2026-01-20T12:00:00Z"),
});
const untouched = applyTaskPatch(task, {});

console.log(task.title, task.done, task.dueDate); // Learn utility types false undefined
console.log(updated.title, updated.done, updated.dueDate?.toISOString().slice(0, 10)); // Updated title true 2026-01-20
console.log(updated.id, updated.createdAt === task.createdAt); // t-1 true
console.log(untouched !== task, untouched.title, untouched.done); // true Learn utility types false

// Invalid patches — test one at a time:
// const wrongId: TaskPatch = { id: "t-9" }; // TS2353
// const wrongReadonly: TaskPatch = { createdAt: new Date() }; // TS2353
// const wrongTypo: TaskPatch = { titel: "Oops" }; // TS2353
// const wrongDone: TaskPatch = { done: "yes" }; // TS2322`,
        },
        expected: bi(
          "The strict check passes and node prints Learn utility types false undefined, then Updated title true 2026-01-20, then t-1 true, then true Learn utility types false. Each invalid patch fails with TS2353 or TS2322 when uncommented.",
          "يمر الفحص الصارم ويطبع node القيمة Learn utility types false undefined ثم Updated title true 2026-01-20 ثم t-1 true ثم true Learn utility types false. ويفشل كل تعديل غير صالح بـ TS2353 أو TS2322 عند إزالة التعليق.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict apply-patch.ts and node apply-patch.ts. Then uncomment each invalid patch and confirm the compiler protects id, createdAt and field types.",
          "شغّل npx tsc --noEmit --strict apply-patch.ts وnode apply-patch.ts ثم أزل التعليق عن كل تعديل غير صالح وتأكد من أن المترجم يحمي id وcreatedAt وأنواع الحقول.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking, the patch type rejects invalid fields and you can explain how each utility type is composed.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم ورفض نوع التعديل للحقول غير الصالحة وقدرتك على شرح تركيب كل نوع مساعد.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-pick-omit",
        kind: "mcq",
        prompt: bi(
          "Given interface Task { id: string; title: string; done: boolean; priority: \"low\" | \"normal\" | \"high\"; readonly createdAt: Date }, what does Omit<Task, \"id\" | \"createdAt\"> contain?",
          "بمعطى interface Task { id: string; title: string; done: boolean; priority: \"low\" | \"normal\" | \"high\"; readonly createdAt: Date } ماذا يحتوي Omit<Task, \"id\" | \"createdAt\">؟",
        ),
        options: [
          {
            text: bi(
              "title, done and priority with their original types.",
              "الحقول title وdone وpriority بأنواعها الأصلية.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Omit removes the two listed keys and keeps every other property unchanged.",
              "صحيح. يحذف Omit المفتاحين المذكورين ويُبقي كل خاصية أخرى دون تغيير.",
            ),
          },
          {
            text: bi(
              "Only id and createdAt.",
              "الحقلين id وcreatedAt فقط.",
            ),
            feedback: bi(
              "Incorrect. That describes Pick<Task, \"id\" | \"createdAt\">, the opposite selection.",
              "غير صحيح. يصف ذلك Pick<Task, \"id\" | \"createdAt\"> وهو الاختيار المعاكس.",
            ),
          },
          {
            text: bi(
              "title, done and priority, all optional.",
              "الحقول title وdone وpriority وكلها اختيارية.",
            ),
            feedback: bi(
              "Incorrect. Omit does not change optionality; combining it with Partial would make them optional.",
              "غير صحيح. لا يغيّر Omit الاختيارية ودمجه مع Partial هو ما يجعلها اختيارية.",
            ),
          },
          {
            text: bi(
              "An empty object type, because Omit removes all fields.",
              "نوع كائن فارغ لأن Omit يحذف كل الحقول.",
            ),
            feedback: bi(
              "Incorrect. Omit removes only the keys listed in the second type argument, not all keys.",
              "غير صحيح. يحذف Omit المفاتيح المذكورة في معطى النوع الثاني فقط لا كل المفاتيح.",
            ),
          },
        ],
      },
      {
        id: "quiz-required",
        kind: "mcq",
        prompt: bi(
          "What happens when you define type TaskForm = Required<Task> where dueDate is optional on Task?",
          "ماذا يحدث عند تعريف type TaskForm = Required<Task> حيث يكون dueDate اختيارياً في Task؟",
        ),
        options: [
          {
            text: bi(
              "dueDate becomes a mandatory property, so TaskForm values without it fail with TS2741.",
              "يصبح dueDate خاصية إلزامية فتفشل قيم TaskForm التي لا تحتويه بـ TS2741.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Required strips ? from every property, including dueDate.",
              "صحيح. تزيل Required العلامة ? من كل خاصية بما فيها dueDate.",
            ),
          },
          {
            text: bi(
              "dueDate stays optional because it was declared optional in the source interface.",
              "يبقى dueDate اختيارياً لأنه أُعلن اختيارياً في واجهة المصدر.",
            ),
            feedback: bi(
              "Incorrect. Required overrides the source modifier and makes every property mandatory.",
              "غير صحيح. تتجاوز Required معدّل المصدر وتجعل كل خاصية إلزامية.",
            ),
          },
          {
            text: bi(
              "Required only affects readonly properties and leaves optional ones unchanged.",
              "تؤثر Required فقط في خصائص readonly وتترك الاختيارية دون تغيير.",
            ),
            feedback: bi(
              "Incorrect. Required specifically removes optionality; Readonly is the tool for readonly.",
              "غير صحيح. تزيل Required الاختيارية تحديداً بينما Readonly هي أداة القراءة فقط.",
            ),
          },
          {
            text: bi(
              "TaskForm becomes identical to Readonly<Task>.",
              "يصبح TaskForm مطابقاً لـ Readonly<Task>.",
            ),
            feedback: bi(
              "Incorrect. Required changes optional modifiers, not readonly modifiers.",
              "غير صحيح. تغيّر Required معدّلات الاختيارية لا معدّلات القراءة فقط.",
            ),
          },
        ],
      },
      {
        id: "quiz-patch-reject",
        kind: "mcq",
        prompt: bi(
          "With type TaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">>, which assignment fails with an excess property error?",
          "بمعطى type TaskPatch = Partial<Omit<Task, \"id\" | \"createdAt\">> أي إسناد يفشل بخطأ خاصية زائدة؟",
        ),
        options: [
          {
            text: bi(
              "const patch: TaskPatch = { title: \"New\" };",
              "const patch: TaskPatch = { title: \"New\" };",
            ),
            feedback: bi(
              "Incorrect. title is an editable field and Partial allows it to be supplied alone.",
              "غير صحيح. title حقل قابل للتعديل ويتيح Partial تقديمه وحده.",
            ),
          },
          {
            text: bi(
              "const patch: TaskPatch = {};",
              "const patch: TaskPatch = {};",
            ),
            feedback: bi(
              "Incorrect. Because Partial makes every field optional, an empty patch is valid.",
              "غير صحيح. لأن Partial يجعل كل الحقول اختيارية يكون التعديل الفارغ صالحاً.",
            ),
          },
          {
            text: bi(
              "const patch: TaskPatch = { id: \"t-9\" };",
              "const patch: TaskPatch = { id: \"t-9\" };",
            ),
            correct: true,
            feedback: bi(
              "Correct. Omit removed id, so a fresh literal containing id triggers TS2353.",
              "صحيح. حذف Omit الحقل id لذا يفشل الكائن الحرفي الجديد الذي يحتوي id بـ TS2353.",
            ),
          },
          {
            text: bi(
              "const patch: TaskPatch = { done: false };",
              "const patch: TaskPatch = { done: false };",
            ),
            feedback: bi(
              "Incorrect. done exists on TaskPatch as an optional boolean, so the assignment compiles.",
              "غير صحيح. الحقل done موجود في TaskPatch كقيمة منطقية اختيارية لذا يمر الإسناد.",
            ),
          },
        ],
      },
      {
        id: "quiz-runtime-erasure",
        kind: "mcq",
        prompt: bi(
          "Why can a JSON payload sent from a variable typed TaskPatch still contain an id property?",
          "لماذا قد تحتوي حمولة JSON المرسلة من متغير من نوع TaskPatch على خاصية id رغم ذلك؟",
        ),
        options: [
          {
            text: bi(
              "Utility types exist only at compile time and do not delete runtime keys; assigning a whole Task variable bypasses excess property checks.",
              "توجد الأنواع المساعدة وقت الترجمة فقط ولا تحذف مفاتيح وقت التشغيل وإسناد متغير Task كامل يتجاوز فحوص الخصائص الزائدة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The object is still the original value at runtime, so build explicit patches or sanitize keys.",
              "صحيح. يبقى الكائن القيمة الأصلية وقت التشغيل لذا ابنِ تعديلات صريحة أو نظّف المفاتيح.",
            ),
          },
          {
            text: bi(
              "Partial<T> automatically copies all nested fields into arrays at runtime.",
              "تنسخ Partial<T> تلقائياً كل الحقول المتداخلة إلى مصفوفات وقت التشغيل.",
            ),
            feedback: bi(
              "Incorrect. Partial is a compile-time mapped type and emits no runtime code.",
              "غير صحيح. Partial نوع معيّن وقت الترجمة ولا يُخرج كوداً وقت التشغيل.",
            ),
          },
          {
            text: bi(
              "Omit only works for interfaces with fewer than five fields.",
              "يعمل Omit فقط مع الواجهات التي تملك أقل من خمسة حقول.",
            ),
            feedback: bi(
              "Incorrect. Omit has no such limit; it is a compile-time key remapping utility.",
              "غير صحيح. لا يوجد مثل هذا الحد في Omit فهو أداة إعادة تعيين مفاتيح وقت الترجمة.",
            ),
          },
          {
            text: bi(
              "JSON.stringify reads the TypeScript type at runtime and respects its fields.",
              "تقرأ JSON.stringify نوع TypeScript وقت التشغيل وتحترم حقوله.",
            ),
            feedback: bi(
              "Incorrect. JSON.stringify only enumerates the object's real runtime keys.",
              "غير صحيح. تعدّد JSON.stringify مفاتيح الكائن الحقيقية وقت التشغيل فقط.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "How do Pick, Omit, Partial and Required differ, and how would you compose a safe patch type?",
          "كيف يختلف Pick وOmit وPartial وRequired وكيف تركّب نوع تعديل آمناً؟",
        ),
        answer: bi(
          "Pick<T, K> keeps only the listed keys, while Omit<T, K> copies every key except the listed ones; both take a string literal union K so TypeScript can verify the keys exist in keyof T. Partial<T> makes every property optional and Required<T> makes every property mandatory, including fields that were optional in the source. For a patch sent to an update endpoint, compose Partial<Omit<Task, \"id\" | \"createdAt\">>: Omit removes server-owned or protected keys and Partial lets the caller send only the fields that change, including {}. Fresh object literals with id, createdAt or a typo then fail with TS2353, and applyTaskPatch returns a new Task without mutating the original. Because utility types are compile-time only and shallow, I still build patch objects explicitly and never rely on them to strip runtime keys.",
          "يبقي Pick<T, K> المفاتيح المذكورة فقط بينما ينسخ Omit<T, K> كل مفتاح إلا المذكورة وكلاهما يأخذ اتحاد نصوص حرفية K ليتحقق TypeScript من وجود المفاتيح في keyof T. وتجعل Partial<T> كل خاصية اختيارية بينما تجعل Required<T> كل خاصية إلزامية بما فيها الحقول الاختيارية في المصدر. وللتعديل المرسل إلى نقطة تحديث ركّب Partial<Omit<Task, \"id\" | \"createdAt\">>: يحذف Omit المفاتيح المحمية أو المملوكة للخادم ويتيح Partial للمستدعي إرسال الحقول المتغيرة فقط بما فيها {}. فتفشل الكائنات الحرفية الجديدة التي تحتوي id أو createdAt أو خطأً مطبعياً بـ TS2353 وتعيد applyTaskPatch مهمة جديدة دون تعديل الأصل. ولأن الأنواع المساعدة وقت الترجمة فقط وسطحيحة ما زلت أبني كائنات التعديل صراحةً ولا أعتمد عليها لحذف مفاتيح وقت التشغيل.",
        ),
      },
      {
        question: bi(
          "What are the limits of TypeScript utility types, and how do they relate to runtime validation?",
          "ما حدود الأنواع المساعدة في TypeScript وكيف ترتبط بالتحقق وقت التشغيل؟",
        ),
        answer: bi(
          "Utility types are erased when TypeScript emits JavaScript. They transform type information only, so Partial<T>, Omit<T, K> and Required<T> produce no runtime code, do not delete keys from objects, do not make nested objects immutable and do not inspect JSON, storage or network payloads. A value typed Required<Task> can still be produced from a JSON payload that lacks dueDate if you use a cast; likewise a Task assigned to a TaskPatch variable still carries id at runtime because structural typing allows extra keys on variables. Use utility types to model derived compile-time views such as summaries, inputs, patches and forms from one source interface, and pair them with runtime guards and explicit mappers at the boundary so real data is validated before it is treated as a domain model.",
          "تُمحى الأنواع المساعدة عند إخراج TypeScript لجافاسكربت. وهي تحوّل معلومات الأنواع فقط لذا لا تُخرج Partial<T> وOmit<T, K> وRequired<T> أي كود وقت التشغيل ولا تحذف مفاتيح من الكائنات ولا تجعل الكائنات المتداخلة غير قابلة للتعديل ولا تفحص JSON أو التخزين أو حمولات الشبكة. فالقيمة من نوع Required<Task> يمكن أن تأتي من حمولة JSON تفتقر إلى dueDate إن استخدمت تحويلاً وكذلك المهمة المسندة إلى متغير TaskPatch ما زالت تحمل id وقت التشغيل لأن الكتابة البنيوية تسمح بمفاتيح زائدة على المتغيرات. استخدم الأنواع المساعدة لنمذجة عروض وقت الترجمة المشتقة مثل الملخصات والمدخلات والتعديلات والنماذج من واجهة مصدر واحدة واقرنها بحرّاس وقت تشغيل ودوال ربط صريحة عند الحد لتُتحقق من البيانات الحقيقية قبل معاملتها كنموذج مجال.",
        ),
      },
    ],
    summary: [
      bi(
        "Pick keeps listed keys and Omit removes listed keys, both staying synchronized with the source interface.",
        "يُبقي Pick المفاتيح المذكورة ويحذف Omit المفاتيح المذكورة وكلاهما يبقى متزامناً مع واجهة المصدر.",
      ),
      bi(
        "Partial makes all properties optional, Required makes them all mandatory and Readonly locks top-level properties; all three are shallow.",
        "تجعل Partial كل الخصائص اختيارية وتجعل Required كلها إلزامية وتقفل Readonly خصائص المستوى الأعلى وكلها سطحية.",
      ),
      bi(
        "Partial<Omit<Task, \"id\" | \"createdAt\">> is the standard safe patch type: editable fields optional, protected keys excluded and typos rejected with TS2353.",
        "Partial<Omit<Task, \"id\" | \"createdAt\">> هو نوع التعديل الآمن القياسي: حقول قابلة للتعديل اختيارية ومفاتيح محمية مستبعدة وأخطاء مطبعية مرفوضة بـ TS2353.",
      ),
      bi(
        "Utility types are erased at runtime and never strip keys or validate values; compose explicit patches and validate external data with guards.",
        "تُمحى الأنواع المساعدة وقت التشغيل ولا تحذف المفاتيح ولا تتحقق من القيم أبداً لذا ركّب تعديلات صريحة وتحقّق من البيانات الخارجية بحرّاس.",
      ),
    ],
    mastery: [
      bi(
        "I can derive summary, input, draft, form and patch types from a single Task interface.",
        "أستطيع اشتقاق أنواع الملخص والمدخل والمسودة والنموذج والتعديل من واجهة Task واحدة.",
      ),
      bi(
        "I can compose a TaskPatch that rejects id, createdAt and typos while accepting {} and partial editable fields.",
        "أستطيع تركيب TaskPatch يرفض id وcreatedAt والأخطاء المطبعية بينما يقبل {} والحقول الجزئية القابلة للتعديل.",
      ),
      bi(
        "I can apply a patch immutably and explain why Required must be applied selectively.",
        "أستطيع تطبيق تعديل دون تغيير الأصل وشرح سبب وجوب تطبيق Required بشكل انتقائي.",
      ),
      bi(
        "I can explain why utility types do not remove runtime keys or validate network data.",
        "أستطيع شرح سبب عدم إزالة الأنواع المساعدة لمفاتيح وقت التشغيل أو التحقق من بيانات الشبكة.",
      ),
    ],
  },
};
