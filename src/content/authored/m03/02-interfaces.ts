import { bi, type AuthoredLesson } from "../types";

export const interfacesLesson: AuthoredLesson = {
  id: "m03-l10",
  moduleId: "m03",
  demo: "tsInterfaces",
  cover: "tsInterfaces",
  qualityVerified: true,
  overview: {
    hook: bi(
      `An interface is a named contract for an object: which properties it must have, which are optional, which cannot be changed and which methods it exposes. Define interface Task once, then let functions, components and classes use that contract.`,
      `الواجهة (Interface) عقد مسمى لكائن: ما الخصائص التي يجب أن يملكها وأيها اختياري وأيها غير قابل للتغيير وأي الدوال التي يعرضها. عرّف interface Task مرة واحدة ثم دع الدوال والمكوّنات والأصناف تستخدم ذلك العقد.`,
    ),
    why: bi(
      `Task objects flow through a real app: a list screen creates them, a detail screen edits them, a store saves them and a sync service reads them. Without a shared interface each layer guesses the shape and typos such as titel or missing methods are discovered only at runtime. With an interface the compiler checks every object literal, function parameter and class implementation as you type, and strict mode catches unsafe access to optional fields.`,
      `تنتقل كائنات المهام عبر تطبيق حقيقي: تنشئها شاشة القائمة وتعدّلها شاشة التفاصيل ويحفظها مخزن وتقرأها خدمة مزامنة. وبدون واجهة مشتركة تخمّن كل طبقة الشكل ولا تُكتشف الأخطاء المطبعية مثل titel أو الدوال المفقودة إلا وقت التشغيل. أما مع الواجهة فيتحقق المترجم من كل كائن حرفي ومعطى دالة وتنفيذ صنف أثناء الكتابة ويكتشف الوضع الصارم الوصول غير الآمن للحقول الاختيارية.`,
    ),
    useCases: [
      {
        title: bi("Task and domain models", "نماذج المهام والمجال"),
        detail: bi(
          "Describe a Task once with required fields, optional dueDate, readonly createdAt and a toggle method used by every screen.",
          "صف Task مرة واحدة بحقول مطلوبة وdueDate اختياري وreadonly createdAt ودالة toggle تستخدمها كل الشاشات.",
        ),
      },
      {
        title: bi("Function and component contracts", "عقود الدوال والمكوّنات"),
        detail: bi(
          "Functions such as summarizeTask(task: Task) and component-like functions that accept Task props reject incomplete objects before the app runs.",
          "ترفض الدوال مثل summarizeTask(task: Task) والدوال الشبيهة بالمكوّنات التي تقبل خصائص Task الكائنات الناقصة قبل تشغيل التطبيق.",
        ),
      },
      {
        title: bi("Stores and services", "المخازن والخدمات"),
        detail: bi(
          "A TaskStore interface names the methods a storage layer must provide, and an in-memory class can implement it for tests and offline demos.",
          "تسمّي واجهة TaskStore الدوال التي يجب أن توفرها طبقة التخزين ويستطيع صنف في الذاكرة تنفيذها للاختبارات والعروض دون اتصال.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can create and read objects with required and optional properties.",
        "تستطيع إنشاء الكائنات وقراءتها بخصائص مطلوبة واختيارية.",
      ),
      bi(
        "You can run npx tsc --noEmit --strict on a file and read the error messages.",
        "تستطيع تشغيل npx tsc --noEmit --strict على ملف وقراءة رسائل الخطأ.",
      ),
    ],
    objectives: [
      bi(
        "Define interfaces with required, optional, readonly and method members.",
        "عرّف واجهات بأعضاء مطلوبة واختيارية وللقراءة فقط ودوال.",
      ),
      bi(
        "Extend one or more interfaces and implement an interface in a class.",
        "وسّع واجهة أو أكثر ونفّذ واجهة في صنف.",
      ),
      bi(
        "Use interfaces as function parameter and return contracts while understanding structural typing and excess property checks.",
        "استخدم الواجهات كعقود معطيات وإعادة للدوال مع فهم الكتابة البنيوية وفحوص الخصائص الزائدة.",
      ),
    ],
    outcomes: [
      bi(
        "You can write interface Task, interface UrgentTask extends Task and a BasicTask class that implements Task.",
        "تستطيع كتابة interface Task وinterface UrgentTask extends Task وصنف BasicTask ينفّذ Task.",
      ),
      bi(
        "You can explain why a typo in a fresh object literal is rejected while an extra property on an existing variable may pass.",
        "تستطيع شرح سبب رفض الخطأ المطبعي في الكائن الحرفي الجديد بينما قد تمر خاصية زائدة على متغير موجود.",
      ),
      bi(
        "You can demonstrate strict compiler errors for missing members, wrong types, unknown properties and unsafe optional access.",
        "تستطيع إظهار أخطاء المترجم الصارمة للأعضاء المفقودة والأنواع الخاطئة والخصائص غير المعروفة والوصول غير الآمن للاختياري.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `An interface is a compile-time checklist for objects. It follows the structure of the object at runtime, not its class or name: any value with the required members and compatible types satisfies the contract. This lesson builds one realistic Task interface step by step and shows how the compiler enforces it.`,
      `الواجهة قائمة فحص وقت الترجمة للكائنات. وهي تتبع بنية الكائن وقت التشغيل لا صنفه أو اسمه: فأي قيمة تملك الأعضاء المطلوبة وأنواعاً متوافقة تحقق العقد. يبني هذا الدرس واجهة Task واقعية خطوة بخطوة ويوضح كيف يفرضها المترجم.`,
    ),
    sections: [
      {
        id: "defining-task",
        heading: bi("Defining the Task interface", "تعريف واجهة Task"),
        body: [
          bi(
            `Start with the fields every task must have: id and title as strings, done as a boolean and priority as a small union type. Add dueDate?: Date when a task may or may not have a deadline, readonly createdAt: Date for an immutable audit timestamp, and toggle(): void for the operation that flips done. Optional members use ? and read as T | undefined; methods declare a parameter list and return type.`,
            `ابدأ بالحقول التي يجب أن تملكها كل مهمة: id وtitle كنصوص وdone كقيمة منطقية وpriority كاتحاد صغير. وأضف dueDate?: Date عندما قد تملك المهمة موعداً نهائياً أو لا تملكه وreadonly createdAt: Date لطابع زمني ثابت للتدقيق وtoggle(): void للعملية التي تقلب done. وتستخدم الأعضاء الاختيارية ? وتُقرأ كـ T | undefined أما الدوال فتعلن قائمة المعطيات ونوع الإعادة.`,
          ),
          bi(
            `An interface may refer to a type alias such as type TaskPriority = "low" | "normal" | "high". The compiler checks every object literal annotated with Task: required members must exist, types must match, methods must have compatible signatures, and a fresh literal may not invent extra keys. Interfaces emit no JavaScript; after compilation only the object remains.`,
            `يمكن للواجهة الإشارة إلى اسم مستعار للنوع مثل type TaskPriority = "low" | "normal" | "high". ويتحقق المترجم من كل كائن حرفي موسوم بـ Task: يجب وجود الأعضاء المطلوبة وتطابق الأنواع وتوافق تواقيع الدوال ولا يجوز للكائن الحرفي الجديد اختراع مفاتيح زائدة. ولا تُخرج الواجهات أي JavaScript؛ فبعد الترجمة يبقى الكائن فقط.`,
          ),
        ],
        code: [
          {
            label: "The Task interface",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

const task: Task = {
  id: "t-1",
  title: "Learn interfaces",
  done: false,
  priority: "high",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  toggle() {
    this.done = !this.done;
  },
};

task.toggle();
console.log(task.title, task.done); // Learn interfaces true
console.log(task.dueDate?.toISOString() ?? "no due date"); // no due date`,
          },
        ],
        terms: [
          {
            term: "Interface",
            definition: bi(
              "A named compile-time contract describing required and optional properties and methods of an object.",
              "عقد مسمى وقت الترجمة يصف الخصائص والدوال المطلوبة والاختيارية للكائن.",
            ),
          },
          {
            term: "Method signature",
            definition: bi(
              "A function member declared inside an interface, such as toggle(): void, that every implementer must provide.",
              "عضو دالة يُعلن داخل الواجهة مثل toggle(): void ويجب على كل منفّذ توفيره.",
            ),
          },
          {
            term: "Excess property check",
            definition: bi(
              "The compiler rule that rejects unknown keys in a fresh object literal assigned directly to an interface type.",
              "قاعدة المترجم التي ترفض المفاتيح غير المعروفة في كائن حرفي جديد يُسند مباشرةً إلى نوع واجهة.",
            ),
          },
        ],
      },
      {
        id: "extending-implementing",
        heading: bi("Extending interfaces and implementing them in classes", "توسيع الواجهات وتنفيذها في الأصناف"),
        body: [
          bi(
            `An interface can extend another interface to inherit its members and add more, which models specialized domain objects such as UrgentTask extends Task with an escalationContact. Multiple inheritance is allowed with a comma list, for example interface UrgentTask extends Task, Auditable. If two parents declare the same member with incompatible types the declaration fails to compile.`,
            `تستطيع الواجهة توسيع واجهة أخرى لترث أعضاؤها وتضيف غيرها وهو ما ينمذج كائنات مجال متخصصة مثل UrgentTask extends Task بحقل escalationContact. ويُسمح بتعدد الوراثة بقائمة مفصولة بفواصل مثل interface UrgentTask extends Task, Auditable. وإذا أعلن الأبوان العضو نفسه بأنواع غير متوافقة تفشل التصريحات في الترجمة.`,
          ),
          bi(
            `A class uses implements InterfaceName to promise it provides every non-optional member with a compatible signature. The compiler reports TS2420 if a member is missing or has the wrong type, for example toggle(force: boolean): void where toggle(): void was required. Optional members such as dueDate do not have to exist on the class. A class can implement several interfaces at once, and an instance of the class can be passed anywhere the interface is expected.`,
            `يستخدم الصنف implements InterfaceName ليعد بتوفير كل عضو غير اختياري بتوقيع متوافق. ويبلّغ المترجم عن TS2420 إذا كان عضو مفقوداً أو نوعه خاطئ مثلاً toggle(force: boolean): void حيث كان المطلوب toggle(): void. ولا يجب أن توجد الأعضاء الاختيارية مثل dueDate في الصنف. ويستطيع الصنف تنفيذ عدة واجهات معاً ويمكن تمرير مثيل الصنف في أي مكان يُتوقع فيه الـ interface.`,
          ),
        ],
        code: [
          {
            label: "Extending and implementing Task",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

interface Auditable {
  updatedAt?: Date;
}

interface UrgentTask extends Task, Auditable {
  escalationContact: string;
}

class BasicTask implements Task {
  readonly createdAt = new Date("2026-01-15T09:00:00Z");
  id: string;
  title: string;
  done = false;
  priority: TaskPriority;
  dueDate?: Date;

  constructor(
    id: string,
    title: string,
    priority: TaskPriority,
    dueDate?: Date,
  ) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.dueDate = dueDate;
  }

  toggle(): void {
    this.done = !this.done;
  }
}

const urgent: UrgentTask = {
  id: "t-2",
  title: "Fix login crash",
  done: false,
  priority: "high",
  createdAt: new Date(),
  escalationContact: "lead@example.com",
  toggle() {
    this.done = !this.done;
  },
};

const basic = new BasicTask("t-3", "Write tests", "normal", new Date("2026-01-20T12:00:00Z"));
basic.toggle();
console.log(urgent.escalationContact, basic.done); // lead@example.com true`,
          },
        ],
        terms: [
          {
            term: "extends",
            definition: bi(
              "An interface clause that copies the members of one or more parent interfaces into a new contract.",
              "عبارة في الواجهة تنسخ أعضاء واجهة أب أو أكثر إلى عقد جديد.",
            ),
          },
          {
            term: "implements",
            definition: bi(
              "A class clause requiring the class to provide every non-optional member declared by an interface.",
              "عبارة في الصنف تطلب منه توفير كل عضو غير اختياري أعلنته واجهة.",
            ),
          },
        ],
      },
      {
        id: "structural-typing",
        heading: bi("Structural typing and excess property checks", "الكتابة البنيوية وفحوص الخصائص الزائدة"),
        body: [
          bi(
            `TypeScript is structurally typed: assignability depends on members, not on names or declarations. A value with at least the required members and compatible types is assignable to Task even if it was declared as another type or created from an API. This is why an object built elsewhere may carry extra properties without error when assigned through a variable.`,
            `يستخدم TypeScript الكتابة البنيوية: تعتمد قابلية الإسناد على الأعضاء لا على الأسماء أو الإعلانات. فالقيمة التي تملك الأعضاء المطلوبة على الأقل وأنواعاً متوافقة تُسند إلى Task حتى لو أُعلنت كنوع آخر أو أُنشئت من واجهة API. ولهذا قد يحمل كائن بُني في مكان آخر خصائص زائدة دون خطأ عند إسناده عبر متغير.`,
          ),
          bi(
            `Fresh object literals get an extra safeguard called excess property checks: writing { id, titl, done, ... } directly as a Task is rejected with TS2353 because titel is not a key of Task. That catches typos, but the check is bypassed through an intermediate variable: const draft = { id, titel, done }; const task: Task = draft; compiles if the required members exist. Annotate values at creation or validate them, and remember that extra properties are a warning sign rather than a runtime guarantee.`,
            `تحصل الكائنات الحرفية الجديدة على حماية إضافية تسمى فحوص الخصائص الزائدة: فكتابة { id, titl, done, ... } مباشرةً كـ Task تُرفض بـ TS2353 لأن titel ليس مفتاحاً في Task. يكتشف ذلك الأخطاء المطبعية لكن الفحص يُتجاوز عبر متغير وسيط: const draft = { id, titel, done }; const task: Task = draft; يُترجم إذا وُجدت الأعضاء المطلوبة. وسّم القيم عند إنشائها أو تحقق منها وتذكّر أن الخصائص الزائدة علامة تحذير لا ضماناً وقت التشغيل.`,
          ),
        ],
        code: [
          {
            label: "Structural assignability and excess property checks",
            language: "ts",
            code: `interface Point {
  x: number;
  y: number;
}

const withExtra = { x: 1, y: 2, label: "start" };
const point: Point = withExtra; // allowed: at least x and y are present
console.log(point.x, point.y); // 1 2
// point.label would fail with TS2339: Property 'label' does not exist on type 'Point'.

// Fresh literal with an extra key is rejected — TS2353:
// const direct: Point = { x: 1, y: 2, label: "start" };

// A variable can carry extra keys that Task never declared:
const draft = { id: "t-4", title: "Carry", done: false, titel: "Typo" };
// const task: Task = { ...draft, priority: "normal", createdAt: new Date(), toggle() {} };
// compiles structurally; titel survives even though Task has no such member`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Interfaces are erased at runtime", "تُمحى الواجهات وقت التشغيل"),
          body: bi(
            "No interface code exists when JavaScript runs, so JSON from an API is not checked by TypeScript. Use runtime guards or schema validation at the boundary before trusting data as a Task.",
            "لا يوجد كود للواجهة عند تشغيل JavaScript لذا لا يتحقق TypeScript من JSON القادم من API. استخدم حراس وقت تشغيل أو تحققاً بمخطط عند الحد قبل الثقة بالبيانات كمهمة Task.",
          ),
        },
      },
      {
        id: "interface-patterns",
        heading: bi("Using interfaces for functions, stores and props", "استخدام الواجهات للدوال والمخازن والخصائص"),
        body: [
          bi(
            `Typing function parameters with an interface gives callers autocomplete and rejects incomplete arguments. A function summarizeTask(task: Task): string can read task.title and call task.toggle(), while any object missing a member fails at the call site. Return types work the same way: a factory can declare createTask(input: NewTaskInput): Task so callers rely only on the public contract.`,
            `فهرسة معطيات الدوال بواجهة تمنح المستدعين الإكمال التلقائي وترفض المعطيات الناقصة. فالدالة summarizeTask(task: Task): string تستطيع قراءة task.title واستدعاء task.toggle() بينما يفشل أي كائن تنقصه عضو عند موقع الاستدعاء. وتعمل أنواع الإعادة بالطريقة نفسها: فيستطيع مصنع إعلان createTask(input: NewTaskInput): Task ليعتمد المستدعون على العقد العام فقط.`,
          ),
          bi(
            `Service and store contracts are another natural interface use. interface TaskStore can declare readonly tasks: readonly Task[], add(task: Task): void, find(id: string): Task | undefined and toggle(id: string): boolean. A class InMemoryTaskStore implements TaskStore and can later be replaced by an SQLite-backed store without changing callers. Avoid empty interfaces and interfaces where every member is optional, because almost any value satisfies them and they stop catching mistakes.`,
            `عقود الخدمات والمخازن استخدام طبيعي آخر للواجهات. تستطيع interface TaskStore إعلان readonly tasks: readonly Task[] وadd(task: Task): void وfind(id: string): Task | undefined وtoggle(id: string): boolean. وينفّذ الصنف InMemoryTaskStore واجهة TaskStore ويمكن لاحقاً استبداله بمخزن مدعوم بـ SQLite دون تغيير المستدعين. وتجنّب الواجهات الفارغة والواجهات التي كل أعضائها اختيارية لأن أي قيمة تقريباً تحققها فتتوقف عن اكتشاف الأخطاء.`,
          ),
        ],
        code: [
          {
            label: "TaskStore contract and an in-memory implementation",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

function createTask(id: string, title: string, priority: TaskPriority): Task {
  return {
    id,
    title,
    done: false,
    priority,
    createdAt: new Date("2026-01-15T09:00:00Z"),
    toggle() {
      this.done = !this.done;
    },
  };
}

interface TaskStore {
  readonly tasks: readonly Task[];
  add(task: Task): void;
  find(id: string): Task | undefined;
  toggle(id: string): boolean;
}

class InMemoryTaskStore implements TaskStore {
  private items: Task[] = [];

  get tasks(): readonly Task[] {
    return this.items;
  }

  add(task: Task): void {
    this.items = [...this.items, task];
  }

  find(id: string): Task | undefined {
    return this.items.find((task) => task.id === id);
  }

  toggle(id: string): boolean {
    const task = this.find(id);
    if (!task) return false;
    task.toggle();
    return true;
  }
}

const store = new InMemoryTaskStore();
store.add(createTask("t-1", "Write tests", "normal"));
store.add(createTask("t-2", "Ship build", "high"));
console.log(store.find("t-2")?.title); // Ship build
console.log(store.toggle("missing")); // false
console.log(store.tasks.length); // 2`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("A checklist at the factory gate", "قائمة فحص عند بوابة المصنع"),
      body: bi(
        `An interface is the checklist every task object must pass at the gate. Any object carrying the required labels with the right kinds of values gets through, even if it was built elsewhere and has extra stickers. A fresh object written right at the gate is inspected more closely so a misspelled label like titel is caught immediately. A class that says implements promises to verify the checklist inside its own definition.`,
        `الواجهة هي قائمة الفحص التي يجب أن يعبرها كل كائن مهمة عند البوابة. وأي كائن يحمل الملصقات المطلوبة بأنواع القيم الصحيحة يعبر حتى لو بُني في مكان آخر وعليه ملصقات إضافية. أما الكائن الجديد المكتوب عند البوابة مباشرةً فيُفحص بدقة أكبر ليُكتشف الملصق المخطئ مثل titel فوراً. والصنف الذي يعلن implements يتعهد بالتحقق من القائمة داخل تعريفه.`,
      ),
    },
    check: {
      prompt: bi("What does TypeScript say about these two declarations?", "ماذا يقول TypeScript عن هذين الإعلانين؟"),
      code: {
        label: "TypeScript (strict)",
        language: "ts",
        code: `interface Task {
  id: string;
  title: string;
  done: boolean;
  dueDate?: Date;
}
const a: Task = { id: "t1", title: "Write", done: false };
const b: Task = { id: "t2", title: "Read", done: false, dueDate: new Date() };`,
      },
      options: [
        {
          text: bi(
            "Both compile; a.dueDate has type Date | undefined and must be checked before use.",
            "كلاهما يُترجم؛ وa.dueDate نوعه Date | undefined ويجب فحصه قبل استخدامه.",
          ),
          correct: true,
          feedback: bi(
            "Correct. dueDate is optional so omitting it is valid, and reading it adds undefined under strictNullChecks.",
            "صحيح. dueDate اختيارية لذا حذفها صالح وقراءتها تضيف undefined تحت strictNullChecks.",
          ),
        },
        {
          text: bi(
            "Only b compiles because a is missing dueDate.",
            "b وحده يُترجم لأن a ينقصه dueDate.",
          ),
          feedback: bi(
            "Incorrect. The ? makes dueDate optional, so a is valid without it.",
            "غير صحيح. علامة ? تجعل dueDate اختيارية لذا a صالح بدونها.",
          ),
        },
        {
          text: bi(
            "Only a compiles because b has an extra property.",
            "a وحده يُترجم لأن b يحمل خاصية زائدة.",
          ),
          feedback: bi(
            "Incorrect. dueDate is a known optional member of Task, not an excess property.",
            "غير صحيح. dueDate عضو اختياري معروف في Task وليس خاصية زائدة.",
          ),
        },
        {
          text: bi(
            "Both fail because optional fields must be set to null.",
            "كلاهما يفشل لأن الحقول الاختيارية يجب ضبطها على null.",
          ),
          feedback: bi(
            "Incorrect. Optional means the key may be absent; null is a separate value and is not implied.",
            "غير صحيح. الاختياري يعني أن المفتاح قد يكون غائباً وnull قيمة منفصلة لا تدخل ضمنه.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the interface contract lab on the right to toggle members and watch diagnostics, then build task.ts in Command Prompt, check it with npx tsc --noEmit --strict and run the valid file with node.",
      "استخدم مختبر عقد الواجهة على اليمين لتبديل الأعضاء ومشاهدة التشخيصات ثم ابنِ task.ts في Command Prompt وافحصه بـ npx tsc --noEmit --strict وشغّل الملف الصالح بـ node.",
    ),
    steps: [
      {
        id: "define-step",
        title: bi("Define the Task interface and use it in a function", "عرّف واجهة Task واستخدمها في دالة"),
        goal: bi(
          "Create interface Task and a summarizeTask(task: Task) function that accepts only complete task objects.",
          "أنشئ interface Task والدالة summarizeTask(task: Task) التي تقبل كائنات مهام كاملة فقط.",
        ),
        explanation: [
          bi(
            "Write task.ts with type TaskPriority, interface Task and a summarizeTask function returning title, priority, done state and due state. Create one task without dueDate and call summarizeTask, then run the strict compiler and node.",
            "اكتب task.ts فيه type TaskPriority وinterface Task والدالة summarizeTask التي تعيد العنوان والأولوية وحالة الإنجاز وحالة الموعد. أنشئ مهمة بلا dueDate واستدعِ summarizeTask ثم شغّل المترجم الصارم وnode.",
          ),
        ],
        code: [
          {
            label: "task.ts",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

function summarizeTask(task: Task): string {
  const due = task.dueDate ? task.dueDate.toISOString().slice(0, 10) : "no due date";
  return task.title + " [" + task.priority + ", " + (task.done ? "done" : "open") + ", " + due + "]";
}

const task: Task = {
  id: "t-1",
  title: "Learn interfaces",
  done: false,
  priority: "high",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  toggle() {
    this.done = !this.done;
  },
};

console.log(summarizeTask(task)); // Learn interfaces [high, open, no due date]
task.toggle();
console.log(summarizeTask(task)); // Learn interfaces [high, done, no due date]`,
          },
        ],
        expected: bi(
          "Strict checking reports zero errors and the run prints the open summary, toggles done and prints the done summary.",
          "لا يبلّغ الفحص الصارم عن أخطاء ويطبع التشغيل الملخص المفتوح ثم يقلب done ويطبع الملخص المنجز.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict task.ts and node task.ts in Command Prompt; both printed lines must match exactly.",
          "شغّل npx tsc --noEmit --strict task.ts وnode task.ts في Command Prompt ويجب أن يطابق السطران المطبوعان تماماً.",
        ),
      },
      {
        id: "extend-implement-step",
        title: bi("Extend Task and implement it in a class", "وسّع Task ونفّذها في صنف"),
        goal: bi(
          "Create UrgentTask extends Task and a BasicTask class using implements Task.",
          "أنشئ UrgentTask extends Task وصنف BasicTask يستخدم implements Task.",
        ),
        explanation: [
          bi(
            "Add interface Auditable with optional updatedAt and interface UrgentTask extends Task, Auditable with escalationContact. Then implement class BasicTask implements Task with explicit fields, a constructor that assigns id, title, priority and dueDate, and a toggle method. Compile and print a task and an urgent task.",
            "أضف interface Auditable بحقل updatedAt اختياري وinterface UrgentTask extends Task, Auditable بحقل escalationContact. ثم نفّذ الصنف BasicTask implements Task بحقول صريحة وبانٍ يعيّن id وtitle وpriority وdueDate ودالة toggle. وترجم واطبع مهمة ومهمة عاجلة.",
          ),
        ],
        code: [
          {
            label: "extend.ts",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

interface Auditable {
  updatedAt?: Date;
}

interface UrgentTask extends Task, Auditable {
  escalationContact: string;
}

class BasicTask implements Task {
  readonly createdAt = new Date("2026-01-15T09:00:00Z");
  id: string;
  title: string;
  done = false;
  priority: TaskPriority;
  dueDate?: Date;

  constructor(id: string, title: string, priority: TaskPriority, dueDate?: Date) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.dueDate = dueDate;
  }

  toggle(): void {
    this.done = !this.done;
  }
}

const basic = new BasicTask("t-1", "Write tests", "normal", new Date("2026-01-20T12:00:00Z"));
basic.toggle();

const urgent: UrgentTask = {
  id: "t-2",
  title: "Fix login crash",
  done: false,
  priority: "high",
  createdAt: new Date("2026-01-15T10:00:00Z"),
  escalationContact: "lead@example.com",
  toggle() {
    this.done = !this.done;
  },
};

console.log(basic.title, basic.done, basic.dueDate?.toISOString()); // Write tests true 2026-01-20T12:00:00.000Z
console.log(urgent.title, urgent.escalationContact, urgent.priority); // Fix login crash lead@example.com high`,
          },
        ],
        expected: bi(
          "The file compiles cleanly and prints the completed basic task with its ISO due date, then the urgent task with its contact and priority.",
          "يُترجم الملف بلا أخطاء ويطبع المهمة الأساسية المنجزة مع موعدها بنص ISO ثم المهمة العاجلة مع جهة الاتصال والأولوية.",
        ),
        verify: bi(
          "Run the strict type check and node, then add another field to Task and confirm the compiler reports BasicTask and urgent as missing it until you update them.",
          "شغّل الفحص الصارم وnode ثم أضف حقلاً آخر إلى Task وتأكد من أن المترجم يبلّغ عن نقصه في BasicTask وurgent حتى تحدّثهما.",
        ),
      },
      {
        id: "errors-step",
        title: bi("Trigger and read interface compiler errors", "أحدث أخطاء الواجهة واقرأها"),
        goal: bi(
          "Understand TS2741 missing property, TS2353 excess property, TS2322 wrong type, TS2420 bad implements and TS18048 optional access.",
          "افهم TS2741 للخاصية المفقودة وTS2353 للخاصية الزائدة وTS2322 للنوع الخاطئ وTS2420 لسوء implements وTS18048 للوصول للاختياري.",
        ),
        explanation: [
          bi(
            "Create errors.ts with the valid interface and several commented invalid lines. Uncomment one line at a time, run npx tsc --noEmit --strict errors.ts and record the exact code and message. Then fix each line properly: add the missing member, rename the typo, correct the type, guard the optional dueDate.",
            "أنشئ errors.ts فيه الواجهة الصالحة وعدة أسطر غير صالحة معلّقة. أزل التعليق عن سطر واحد في كل مرة وشغّل npx tsc --noEmit --strict errors.ts وسجّل الرمز والرسالة الدقيقين. ثم أصلح كل سطر بشكل صحيح: أضف العضو المفقود وصحّح الخطأ المطبعي والنوع واحمِ dueDate الاختياري.",
          ),
        ],
        code: [
          {
            label: "errors.ts",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

// 1) Missing required member — TS2741
// const noTitle: Task = { id: "t1", done: false, priority: "low", createdAt: new Date(), toggle() {} };

// 2) Excess property typo in a literal — TS2353
// const typo: Task = { id: "t2", titel: "Oops", done: false, priority: "low", createdAt: new Date(), toggle() {} };

// 3) Wrong property type — TS2322
// const badPriority: Task = { id: "t3", title: "Hi", done: false, priority: "urgent", createdAt: new Date(), toggle() {} };

// 4) Missing method — TS2741
// const noToggle: Task = { id: "t4", title: "Hi", done: false, priority: "low", createdAt: new Date() };

// 5) Class does not satisfy the contract — TS2420
// class BrokenTask implements Task {
//   id = "t5"; title = "Hi"; done = false;
//   priority: TaskPriority = "low"; createdAt = new Date();
// }
// TS2420: Class 'BrokenTask' incorrectly implements interface 'Task'. Property 'toggle' is missing.

// 6) Optional value used without a guard — TS18048
declare const task: Task;
// task.dueDate.getTime();

// 7) Typo through a variable — the compiler still catches the missing title:
const draft = { id: "t6", titel: "Typo", done: false, priority: "low" as const, createdAt: new Date(), toggle() {} };
const hidden: Task = draft; // TS2741: Property 'title' is missing in type ... but required in type 'Task'`,
          },
        ],
        expected: bi(
          "Each uncommented case reports the documented TypeScript error code, and the final draft assignment is rejected because title is missing even though titel looks similar.",
          "تبلغ كل حالة يُزال تعليقها رمز خطأ TypeScript الموثق ويُرفض إسناد draft الأخير لأن title مفقود رغم تشابه titel.",
        ),
        verify: bi(
          "Fix each example so the file compiles with zero errors, then explain in one sentence why the compiler could not save code that casts data with as Task.",
          "أصلح كل مثال ليتحقق الملف بصفر أخطاء ثم اشرح في جملة واحدة لماذا لا يستطيع المترجم حماية الكود الذي يحوّل البيانات بـ as Task.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2741: Property 'title' is missing in type '{ ... }' but required in type 'Task'.",
              "TS2741: Property 'title' is missing in type '{ ... }' but required in type 'Task'.",
            ),
            fix: bi(
              "Check the exact property name against interface Task and add the missing member. A misspelled key such as titel or an omitted method both look like this error.",
              "تحقق من اسم الخاصية الدقيق مقابل interface Task وأضف العضو المفقود. فالمفتاح المخطئ مثل titel أو الدالة المحذوفة كلاهما يظهر بهذا الخطأ.",
            ),
          },
        ],
      },
      {
        id: "store-step",
        title: bi("Type a TaskStore contract and implement it", "اكتب عقد TaskStore ونفّذه"),
        goal: bi(
          "Define interface TaskStore and a class InMemoryTaskStore that implements it, then test add, find, toggle and a missing id.",
          "عرّف interface TaskStore وصنف InMemoryTaskStore ينفّذها ثم اختبر add وfind وtoggle ومعرفاً مفقوداً.",
        ),
        explanation: [
          bi(
            "In store.ts, keep Task and TaskPriority and add a createTask helper. Add interface TaskStore with add, find, toggle and a readonly tasks view. Implement InMemoryTaskStore without mutating the array in place. Add two tasks, toggle the existing id, call toggle and find with a missing id, and print the boundary results.",
            "في store.ts أبقِ Task وTaskPriority وأضف مساعد createTask. أضف interface TaskStore فيه add وfind وtoggle وعرض readonly للـ tasks. ونفّذ InMemoryTaskStore دون تعديل المصفوفة في مكانها. أضف مهمتين وبدّل المهمة الموجودة واختبر toggle وfind بمعرف مفقود واطبع نتائج الحدود.",
          ),
        ],
        code: [
          {
            label: "store.ts",
            language: "ts",
            code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

function createTask(id: string, title: string, priority: TaskPriority): Task {
  return {
    id,
    title,
    done: false,
    priority,
    createdAt: new Date("2026-01-15T09:00:00Z"),
    toggle() {
      this.done = !this.done;
    },
  };
}

interface TaskStore {
  readonly tasks: readonly Task[];
  add(task: Task): void;
  find(id: string): Task | undefined;
  toggle(id: string): boolean;
}

class InMemoryTaskStore implements TaskStore {
  private items: Task[] = [];

  get tasks(): readonly Task[] {
    return this.items;
  }

  add(task: Task): void {
    this.items = [...this.items, task];
  }

  find(id: string): Task | undefined {
    return this.items.find((task) => task.id === id);
  }

  toggle(id: string): boolean {
    const task = this.find(id);
    if (!task) return false;
    task.toggle();
    return true;
  }
}

const store: TaskStore = new InMemoryTaskStore();
store.add(createTask("t-1", "Write tests", "normal"));
store.add(createTask("t-2", "Ship build", "high"));

console.log(store.tasks.length); // 2
console.log(store.toggle("t-2")); // true
console.log(store.find("t-2")?.done); // true
console.log(store.toggle("missing")); // false
console.log(store.find("missing")); // undefined`,
          },
        ],
        expected: bi(
          "It prints 2, true, true, false and undefined: existing tasks toggle, while a missing id returns false and find returns undefined.",
          "تطبع 2 وtrue وtrue وfalse وundefined: تنقلب المهام الموجودة بينما يعيد المعرف المفقود false وتعيد find القيمة undefined.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict and node, then rename one TaskStore method only in the interface and confirm TS2420 points at InMemoryTaskStore.",
          "شغّل npx tsc --noEmit --strict وnode ثم أعد تسمية دالة في TaskStore في الواجهة فقط وتأكد من أن TS2420 يشير إلى InMemoryTaskStore.",
        ),
      },
    ],
    finalResult: bi(
      "You can define a Task interface with optional, readonly and method members, extend it, implement it in a class, type stores with it and read every strict compiler error it produces.",
      "تستطيع تعريف واجهة Task بأعضاء اختيارية وللقراءة فقط ودوال وتوسيعها وتنفيذها في صنف وفهرسة المخازن بها وقراءة كل خطأ صارم ينتجه المترجم.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes let invalid task objects pass the compiler or make optional and structural typing behave in surprising ways.",
      "تسمح هذه الأخطاء لكائنات مهام غير صالحة بعبور المترجم أو تجعل الأنواع الاختيارية والبنيوية تتصرف بطرق مفاجئة.",
    ),
    items: [
      {
        id: "typo-via-variable",
        title: bi("Letting extra keys slip through an intermediate variable", "تسريب مفاتيح زائدة عبر متغير وسيط"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

const draft = { id: "t1", title: "Buy milk", done: false, titel: "Buy milk" };
const task: Task = draft; // allowed: extra keys on a variable are not checked
console.log(JSON.stringify(task));
// {"id":"t1","title":"Buy milk","done":false,"titel":"Buy milk"}
// The fresh literal below is rejected with TS2353:
// const direct: Task = { id: "t2", title: "Read", done: false, titel: "Read" };`,
        },
        why: bi(
          "Excess property checks only run on fresh object literals assigned directly to a typed target. Assigning an existing variable or a spread moves the check away, so extra keys such as a duplicate titel travel silently into JSON, storage or API payloads. They do not crash by themselves, but serialized Task data then carries fields the contract never promised, and fresh literals with the same typo are rejected instead.",
          "تعمل فحوص الخصائص الزائدة فقط على الكائنات الحرفية الجديدة المسندة مباشرةً إلى هدف مهيكل. أما إسناد متغير موجود أو كائن منشور فينقل الفحص بعيداً فتدخل مفاتيح زائدة مثل titel المكررة بصمت إلى JSON أو التخزين أو حمولات API. وهي لا تسبب انهياراً بحد ذاتها لكن بيانات Task المسلسلة تحمل حقولاً لم يعد بها العقد إطلاقاً بينما تُرفض الكائنات الحرفية الجديدة بالخطأ المطبعي نفسه.",
        ),
        error: 'Unexpected "titel" key survives in JSON.stringify(task)',
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

const apiRow = { id: "t1", title: "Buy milk", done: false, titel: "Buy milk (typo)" };
const task: Task = { id: apiRow.id, title: apiRow.title, done: apiRow.done };
console.log(JSON.stringify(task));
// {"id":"t1","title":"Buy milk","done":false}`,
        },
        fixExplanation: bi(
          "Build the typed object explicitly from the fields the contract declares, or annotate it at creation, so extra keys from API rows or spreads never leak into stored or serialized Task data.",
          "ابنِ الكائن المهيكل صراحةً من الحقول التي يعلنها العقد أو وسّمه عند الإنشاء كي لا تتسرب المفاتيح الزائدة من صفوف API أو الكائنات المنشورة إلى بيانات Task المخزنة أو المسلسلة.",
        ),
      },
      {
        id: "optional-unguarded",
        title: bi("Using an optional member without checking for undefined", "استخدام عضو اختياري دون فحص undefined"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  dueDate?: Date;
}

function dueLabel(task: Task): string {
  return task.dueDate.toISOString();
  // TS18048: 'task.dueDate' is possibly 'undefined'.
}`,
        },
        why: bi(
          "dueDate is optional, so its read type is Date | undefined. StrictNullChecks refuses to call toISOString on a possibly undefined value, which prevents a runtime crash when a task has no deadline.",
          "dueDate اختيارية لذا نوع قراءتها Date | undefined. ويرفض strictNullChecks استدعاء toISOString على قيمة قد تكون undefined مما يمنع انهياراً وقت التشغيل عندما لا تملك المهمة موعداً نهائياً.",
        ),
        error: "TS18048: 'task.dueDate' is possibly 'undefined'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Task {
  dueDate?: Date;
}

function dueLabel(task: Task): string {
  if (!task.dueDate) return "no due date";
  return task.dueDate.toISOString().slice(0, 10);
}

// Or with optional chaining and a default:
const sample: Task = { dueDate: new Date("2026-01-20T12:00:00Z") };
const label = sample.dueDate?.toISOString() ?? "no due date";`,
        },
        fixExplanation: bi(
          "Narrow the optional value with an if check, optional chaining or a nullish default before calling its methods.",
          "ضيّق القيمة الاختيارية بفحص if أو التسلسل الاختياري أو قيمة افتراضية بـ ?? قبل استدعاء دوالها.",
        ),
      },
      {
        id: "implements-mismatch",
        title: bi("Class implements with a missing or mismatched member", "تنفيذ الصنف بعضو مفقود أو غير متطابق"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

class BrokenTask implements Task {
  id = "t1";
  title = "Unfinished";
  done = false;
  priority: TaskPriority = "low";
  readonly createdAt = new Date();
  // toggle() is missing
}
// TS2420: Class 'BrokenTask' incorrectly implements interface 'Task'.`,
        },
        why: bi(
          "implements is a promise the compiler verifies immediately. Missing toggle, wrong parameter types or an incompatible return type all fail at the class declaration; adding a method with the wrong signature such as toggle(force: boolean): void also fails.",
          "implements وعد يتحقق منه المترجم فوراً. فغياب toggle أو أنواع المعطيات الخاطئة أو نوع الإعادة غير المتوافق كلها تفشل عند إعلان الصنف؛ وإضافة دالة بتوقيع خاطئ مثل toggle(force: boolean): void تفشل أيضاً.",
        ),
        error: "TS2420: Class 'BrokenTask' incorrectly implements interface 'Task'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

class BasicTask implements Task {
  readonly createdAt = new Date();
  id: string;
  title: string;
  priority: TaskPriority;
  done = false;

  constructor(id: string, title: string, priority: TaskPriority) {
    this.id = id;
    this.title = title;
    this.priority = priority;
  }

  toggle(): void {
    this.done = !this.done;
  }
}`,
        },
        fixExplanation: bi(
          "Provide every non-optional member with the exact signature declared by the interface. Optional members such as dueDate may be omitted by the class.",
          "وفّر كل عضو غير اختياري بالتوقيع الدقيق الذي أعلنته الواجهة. أما الأعضاء الاختيارية مثل dueDate فيجوز أن يحذفها الصنف.",
        ),
      },
      {
        id: "optional-everything",
        title: bi("Making every member optional or leaving the interface empty", "جعل كل الأعضاء اختيارية أو ترك الواجهة فارغة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Task {
  id?: string;
  title?: string;
  done?: boolean;
}

const empty: Task = {}; // compiles because every member is optional
console.log(empty.id.length); // TS18048: 'empty.id' is possibly 'undefined'`,
        },
        why: bi(
          "When every property is optional, an empty object {} satisfies the interface and the contract stops protecting you. Missing required data flows into the app until a later undefined error appears at runtime.",
          "عندما تكون كل الخصائص اختيارية يحقق الكائن الفارغ {} الواجهة فيتوقف العقد عن حمايتك. وتتسرب البيانات المطلوبة المفقودة إلى التطبيق حتى يظهر خطأ undefined لاحقاً وقت التشغيل.",
        ),
        error: "{} is assignable to an all-optional interface; unsafe values pass compile time",
        fix: {
          label: "Fix",
          language: "ts",
          code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
}

function createTask(title: string): Task {
  return {
    id: "t-" + Date.now(),
    title: title.trim(),
    done: false,
    priority: "normal",
  };
}`,
        },
        fixExplanation: bi(
          "Keep the fields your code relies on required and reserve ? for data that is genuinely optional. Avoid empty interfaces entirely; give every contract at least the core fields it guarantees.",
          "أبقِ الحقول التي يعتمد عليها كودك مطلوبة واحتفظ بـ ? للبيانات الاختيارية فعلاً. وتجنّب الواجهات الفارغة كلياً وامنح كل عقد الحقول الأساسية التي يضمنها على الأقل.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create task-practice.ts and verify every step with npx tsc --noEmit --strict. Run the valid file with node and record the compiler errors for the invalid cases.",
      "أنشئ task-practice.ts وتحقق من كل خطوة بـ npx tsc --noEmit --strict. شغّل الملف الصالح بـ node وسجّل أخطاء المترجم للحالات غير الصالحة.",
    ),
    tasks: [
      {
        id: "task-interface",
        kind: "code",
        title: bi("Define and use an interface for a task object", "عرّف واجهة لكائن مهمة واستخدمها"),
        instructions: [
          bi(
            "Define type TaskPriority and interface Task with id, title, done, priority, optional dueDate, readonly createdAt and toggle(): void. Add interface UrgentTask extends Task with escalationContact.",
            "عرّف type TaskPriority وinterface Task فيها id وtitle وdone وpriority وdueDate اختياري وreadonly createdAt وtoggle(): void. وأضف interface UrgentTask extends Task بحقل escalationContact.",
          ),
          bi(
            "Write summarizeTask(task: Task): string and a valid Task plus a valid UrgentTask. Then test three invalid values: a fresh literal with titel typo, a Task missing toggle, and task.dueDate.getTime() without a guard. Record each compiler error and fix the line.",
            "اكتب summarizeTask(task: Task): string ومهمة Task صالحة ومهمة UrgentTask صالحة. ثم اختبر ثلاث قيم غير صالحة: كائناً حرفياً جديداً فيه الخطأ المطبعي titel ومهمة Task بلا toggle وtask.dueDate.getTime() دون حارس. سجّل كل خطأ من المترجم وأصلح السطر.",
          ),
        ],
        hints: [
          bi(
            "Methods declared in an interface are required unless marked optional with ?; keep toggle required for Task.",
            "الدوال المعلنة في الواجهة مطلوبة ما لم تُعلَّم اختيارية بـ ?؛ أبقِ toggle مطلوبة في Task.",
          ),
          bi(
            "Access dueDate through task.dueDate ? ... : ... or task.dueDate?.toISOString().",
            "وصل إلى dueDate عبر task.dueDate ? ... : ... أو task.dueDate?.toISOString().",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

interface UrgentTask extends Task {
  escalationContact: string;
}

function summarizeTask(task: Task): string {
  const due = task.dueDate ? task.dueDate.toISOString().slice(0, 10) : "none";
  return task.title + " / " + task.priority + " / " + (task.done ? "done" : "open") + " / due: " + due;
}

const task: Task = {
  id: "t-1",
  title: "Practice interfaces",
  done: false,
  priority: "normal",
  createdAt: new Date("2026-01-15T09:00:00Z"),
  toggle() {
    this.done = !this.done;
  },
};

const urgent: UrgentTask = {
  id: "t-2",
  title: "Fix crash",
  done: false,
  priority: "high",
  dueDate: new Date("2026-01-16T12:00:00Z"),
  createdAt: new Date("2026-01-15T09:30:00Z"),
  escalationContact: "lead@example.com",
  toggle() {
    this.done = !this.done;
  },
};

task.toggle();
console.log(summarizeTask(task)); // Practice interfaces / normal / done / due: none
console.log(summarizeTask(urgent)); // Fix crash / high / open / due: 2026-01-16
console.log(urgent.escalationContact); // lead@example.com

// Invalid cases to test one at a time:
// const typo: Task = { id: "t3", titel: "Typo", done: false, priority: "low", createdAt: new Date(), toggle() {} };
// TS2353: Object literal may only specify known properties, and 'titel' does not exist in type 'Task'.
// const noToggle: Task = { id: "t4", title: "No method", done: false, priority: "low", createdAt: new Date() };
// TS2741: Property 'toggle' is missing ...
// task.dueDate.getTime();
// TS18048: 'task.dueDate' is possibly 'undefined'.`,
        },
        expected: bi(
          "The valid file passes strict checking and prints the two summaries and the escalation contact; each commented invalid line produces its documented diagnostic when uncommented.",
          "يمر الملف الصالح بالفحص الصارم ويطبع الملخصين وجهة الاتصال؛ وينتج كل سطر غير صالح معلّق التشخيص الموثق عند إزالة التعليق.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict and node on the valid file, then uncomment the three invalid lines one at a time and confirm each error matches your notes.",
          "شغّل npx tsc --noEmit --strict وnode على الملف الصالح ثم أزل تعليق الأسطر الثلاثة غير الصالحة واحداً تلو الآخر وتأكد من مطابقة كل خطأ لملاحظاتك.",
        ),
      },
      {
        id: "task-store",
        kind: "code",
        title: bi("Define a TaskStore interface and implement it", "عرّف واجهة TaskStore ونفّذها"),
        instructions: [
          bi(
            "Define interface TaskStore with readonly tasks: readonly Task[], add(task), find(id), and toggle(id): boolean. Implement class InMemoryTaskStore implements TaskStore and type a variable as TaskStore.",
            "عرّف interface TaskStore فيها readonly tasks: readonly Task[] وadd(task) وfind(id) وtoggle(id): boolean. ونفّذ الصنف InMemoryTaskStore implements TaskStore واكتب متغيراً من نوع TaskStore.",
          ),
          bi(
            "Add two valid tasks, toggle one, and test the boundaries: find an unknown id returns undefined, toggle an unknown id returns false, and an empty store has zero tasks. Then temporarily remove toggle from the class and confirm TS2420 names the missing member.",
            "أضف مهمتين صالحتين وبدّل واحدة واختبر الحدود: find لمعرف غير معروف يعيد undefined وtoggle لمعرف غير معروف يعيد false والمخزن الفارغ فيه صفر مهام. ثم احذف toggle مؤقتاً من الصنف وتأكد من أن TS2420 يسمّي العضو المفقود.",
          ),
        ],
        hints: [
          bi(
            "Return readonly Task[] from the getter so callers cannot push directly into the private array.",
            "أعد readonly Task[] من الـ getter كي لا يستطيع المستدعون الدفع مباشرةً في المصفوفة الخاصة.",
          ),
          bi(
            "Keep items immutable on add with this.items = [...this.items, task]; toggle mutates the task object through its toggle() method.",
            "أبقِ items غير قابل للتعديل عند الإضافة عبر this.items = [...this.items, task]; وتعدّل toggle كائن المهمة عبر دالته toggle().",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type TaskPriority = "low" | "normal" | "high";

interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  readonly createdAt: Date;
  toggle(): void;
}

function createTask(id: string, title: string, priority: TaskPriority): Task {
  return {
    id,
    title,
    done: false,
    priority,
    createdAt: new Date("2026-01-15T09:00:00Z"),
    toggle() {
      this.done = !this.done;
    },
  };
}

interface TaskStore {
  readonly tasks: readonly Task[];
  add(task: Task): void;
  find(id: string): Task | undefined;
  toggle(id: string): boolean;
}

class InMemoryTaskStore implements TaskStore {
  private items: Task[] = [];

  get tasks(): readonly Task[] {
    return this.items;
  }

  add(task: Task): void {
    this.items = [...this.items, task];
  }

  find(id: string): Task | undefined {
    return this.items.find((task) => task.id === id);
  }

  toggle(id: string): boolean {
    const task = this.find(id);
    if (!task) return false;
    task.toggle();
    return true;
  }
}

const store: TaskStore = new InMemoryTaskStore();
console.log(store.tasks.length, store.find("missing")); // 0 undefined
store.add(createTask("t-1", "Write tests", "normal"));
store.add(createTask("t-2", "Ship build", "high"));
console.log(store.toggle("t-2"), store.find("t-2")?.done); // true true
console.log(store.toggle("missing")); // false
console.log(store.tasks.length); // 2

// Remove toggle from InMemoryTaskStore to see:
// TS2420: Class 'InMemoryTaskStore' incorrectly implements interface 'TaskStore'.`,
        },
        expected: bi(
          "The file passes strict checking and prints 0 undefined, then true true, then false, then 2. Removing toggle from the class produces TS2420 naming toggle.",
          "يمر الملف بالفحص الصارم ويطبع 0 undefined ثم true true ثم false ثم 2. وحذف toggle من الصنف ينتج TS2420 يسمّي toggle.",
        ),
        verify: bi(
          "Run the strict check and node, then restore the class and confirm zero diagnostics again.",
          "شغّل الفحص الصارم وnode ثم أعد الدالة إلى الصنف وتأكد من صفر تشخيصات مجدداً.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking, the invalid inputs were demonstrated and you can explain structural typing and excess property checks.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم وإظهار المدخلات غير الصالحة وقدرتك على شرح الكتابة البنيوية وفحوص الخصائص الزائدة.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-class-implements",
        kind: "mcq",
        prompt: bi(
          "A class declares implements Task but omits the required toggle method. What happens?",
          "يعلن صنف implements Task لكنه يحذف الدالة المطلوبة toggle. ماذا يحدث؟",
        ),
        options: [
          {
            text: bi(
              "The compiler rejects the class with TS2420 and names toggle as missing.",
              "يرفض المترجم الصنف بـ TS2420 ويسمّي toggle كمفقودة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. implements is checked at compile time and every non-optional member must be present with a compatible signature.",
              "صحيح. يُفحص implements وقت الترجمة ويجب وجود كل عضو غير اختياري بتوقيع متوافق.",
            ),
          },
          {
            text: bi(
              "It compiles, and toggle is added automatically at runtime.",
              "يُترجم وتُضاف toggle تلقائياً وقت التشغيل.",
            ),
            feedback: bi(
              "Incorrect. Interfaces emit no runtime code and never add methods.",
              "غير صحيح. لا تُخرج الواجهات كوداً وقت التشغيل ولا تضيف دوالاً أبداً.",
            ),
          },
          {
            text: bi(
              "It compiles, but only calling toggle crashes.",
              "يُترجم لكن استدعاء toggle وحده ينهار.",
            ),
            feedback: bi(
              "Incorrect. Strict type checking catches the missing member at the class declaration.",
              "غير صحيح. يكتشف الفحص الصارم العضو المفقود عند إعلان الصنف.",
            ),
          },
          {
            text: bi(
              "It compiles only if Task has an optional property.",
              "يُترجم فقط إذا كانت في Task خاصية اختيارية.",
            ),
            feedback: bi(
              "Incorrect. Optional properties do not excuse missing required methods.",
              "غير صحيح. الخصائص الاختيارية لا تعفي من الدوال المطلوبة المفقودة.",
            ),
          },
        ],
      },
      {
        id: "quiz-structural",
        kind: "mcq",
        prompt: bi(
          "Given interface Point { x: number; y: number } and const p = { x: 1, y: 2, z: 3 }, which statement is true?",
          "بمعطى interface Point { x: number; y: number } وconst p = { x: 1, y: 2, z: 3 } أي عبارة صحيحة؟",
        ),
        options: [
          {
            text: bi(
              "const q: Point = p; compiles because Point is satisfied structurally, but q.z is a type error.",
              "const q: Point = p; يُترجم لأن Point محققة بنيوياً لكن q.z خطأ نوعي.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Extra properties on an existing variable are allowed, but the Point type does not know about z.",
              "صحيح. تُسمح الخصائص الزائدة على متغير موجود لكن نوع Point لا يعرف z.",
            ),
          },
          {
            text: bi(
              "const q: Point = p; fails because z is not declared in Point.",
              "const q: Point = p; يفشل لأن z غير معلنة في Point.",
            ),
            feedback: bi(
              "Incorrect. Excess property checks apply to fresh literals, not to existing variables.",
              "غير صحيح. تُطبَّق فحوص الخصائص الزائدة على الكائنات الحرفية الجديدة لا على المتغيرات الموجودة.",
            ),
          },
          {
            text: bi(
              "const q: Point = { x: 1, y: 2, z: 3 }; compiles as well.",
              "const q: Point = { x: 1, y: 2, z: 3 }; يُترجم أيضاً.",
            ),
            feedback: bi(
              "Incorrect. A fresh object literal with z triggers an excess property error (TS2353).",
              "غير صحيح. الكائن الحرفي الجديد الذي فيه z يفعّل خطأ الخاصية الزائدة (TS2353).",
            ),
          },
          {
            text: bi(
              "Point must be a class, otherwise the assignment fails.",
              "يجب أن يكون Point صنفاً وإلا فشل الإسناد.",
            ),
            feedback: bi(
              "Incorrect. TypeScript uses structural typing and interfaces work without any runtime class.",
              "غير صحيح. يستخدم TypeScript الكتابة البنيوية وتعمل الواجهات دون أي صنف وقت التشغيل.",
            ),
          },
        ],
      },
      {
        id: "quiz-optional-access",
        kind: "mcq",
        prompt: bi(
          "Which due-date helper compiles under strict mode for interface Task { dueDate?: Date }?",
          "أي دالة مساعدة للموعد تُترجم تحت الوضع الصارم لـ interface Task { dueDate?: Date }؟",
        ),
        options: [
          {
            text: bi(
              "function due(task: Task) { return task.dueDate ? task.dueDate.toISOString() : null; }",
              "function due(task: Task) { return task.dueDate ? task.dueDate.toISOString() : null; }",
            ),
            correct: true,
            feedback: bi(
              "Correct. The if-style ternary narrows task.dueDate to Date before calling toISOString.",
              "صحيح. الشرط الثلاثي يضيّق task.dueDate إلى Date قبل استدعاء toISOString.",
            ),
          },
          {
            text: bi(
              "function due(task: Task) { return task.dueDate.toISOString(); }",
              "function due(task: Task) { return task.dueDate.toISOString(); }",
            ),
            feedback: bi(
              "Incorrect. dueDate is possibly undefined, so this fails with TS18048 under strictNullChecks.",
              "غير صحيح. قد تكون dueDate قيمة undefined لذا يفشل هذا بـ TS18048 تحت strictNullChecks.",
            ),
          },
          {
            text: bi(
              "function due(task: Task) { return task.dueDate!.toISOString(); }",
              "function due(task: Task) { return task.dueDate!.toISOString(); }",
            ),
            feedback: bi(
              "Incorrect. The non-null assertion compiles but throws at runtime whenever dueDate is absent.",
              "غير صحيح. تأكيد عدم القيمة null يُترجم لكنه يطلق خطأً وقت التشغيل كلما غابت dueDate.",
            ),
          },
          {
            text: bi(
              "function due(task: Task) { return task.dueDate as Date.toISOString(); }",
              "function due(task: Task) { return task.dueDate as Date.toISOString(); }",
            ),
            feedback: bi(
              "Incorrect. That is invalid syntax and an assertion would not make the value safe at runtime.",
              "غير صحيح. تلك صياغة غير صالحة والتأكيد لن يجعل القيمة آمنة وقت التشغيل.",
            ),
          },
        ],
      },
      {
        id: "quiz-excess-typo",
        kind: "mcq",
        prompt: bi(
          "Why is const task: Task = { id: \"t1\", titel: \"Hi\", done: false, priority: \"low\", createdAt: new Date(), toggle() {} }; rejected?",
          "لماذا يُرفض const task: Task = { id: \"t1\", titel: \"Hi\", done: false, priority: \"low\", createdAt: new Date(), toggle() {} };؟",
        ),
        options: [
          {
            text: bi(
              "The object literal has an unknown property titel and is missing the required title (TS2353/TS2741).",
              "يحتوي الكائن الحرفي خاصية غير معروفة titel وتنقصه الخاصية المطلوبة title (TS2353/TS2741).",
            ),
            correct: true,
            feedback: bi(
              "Correct. Excess property checks flag titel and the required title member is missing.",
              "صحيح. تكشف فحوص الخصائص الزائدة titel ويُفتقد العضو المطلوب title.",
            ),
          },
          {
            text: bi(
              "Interfaces do not allow object literals; you must use a class.",
              "لا تسمح الواجهات بالكائنات الحرفية ويجب استخدام صنف.",
            ),
            feedback: bi(
              "Incorrect. Object literals are the normal way to create values satisfying an interface.",
              "غير صحيح. الكائنات الحرفية هي الطريقة المعتادة لإنشاء قيم تحقق واجهة.",
            ),
          },
          {
            text: bi(
              "Methods cannot be declared inside an object literal.",
              "لا يمكن إعلان الدوال داخل كائن حرفي.",
            ),
            feedback: bi(
              "Incorrect. Method shorthand toggle() {} is valid in object literals.",
              "غير صحيح. صيغة الدالة المختصرة toggle() {} صالحة في الكائنات الحرفية.",
            ),
          },
          {
            text: bi(
              "createdAt must be a string, not a Date.",
              "يجب أن تكون createdAt نصاً لا Date.",
            ),
            feedback: bi(
              "Incorrect. The interface declares createdAt: Date and the error is about titel/title.",
              "غير صحيح. تعلن الواجهة createdAt: Date والخطأ يتعلق بـ titel وtitle.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is an interface in TypeScript, and how does structural typing decide assignability?",
          "ما هي الواجهة في TypeScript وكيف تقرر الكتابة البنيوية قابلية الإسناد؟",
        ),
        answer: bi(
          "An interface is a named compile-time contract describing the properties and methods an object must provide, including optional and readonly members. TypeScript is structurally typed, so assignability depends on members rather than class names or declarations: a value is assignable if it has every required member with a compatible type. Fresh object literals also undergo excess property checks to catch typos, while extra properties on existing variables are allowed. Interfaces are erased at runtime, so JSON or network data still needs a runtime guard before you treat it as a Task.",
          "الواجهة عقد مسمى وقت الترجمة يصف الخصائص والدوال التي يجب أن يوفرها الكائن بما فيها الأعضاء الاختيارية وللقراءة فقط. ويستخدم TypeScript الكتابة البنيوية لذا تعتمد قابلية الإسناد على الأعضاء لا على أسماء الأصناف أو الإعلانات: فالقيمة تُسند إذا ملكت كل عضو مطلوب بنوع متوافق. وتحصل الكائنات الحرفية الجديدة أيضاً على فحوص الخصائص الزائدة لكشف الأخطاء المطبعية بينما تُسمح الخصائص الزائدة على المتغيرات الموجودة. وتُمحى الواجهات وقت التشغيل لذا ما زالت بيانات JSON أو الشبكة تحتاج إلى حارس وقت تشغيل قبل معاملتها كمهمة Task.",
        ),
      },
      {
        question: bi(
          "How do extends and implements differ, and what errors appear when an interface or class does not satisfy its contract?",
          "كيف يختلف extends عن implements وما الأخطاء التي تظهر عندما لا تحقق واجهة أو صنف عقده؟",
        ),
        answer: bi(
          "An interface uses extends to inherit members from one or more parent interfaces and form a more specific object contract; incompatible duplicate members fail at the declaration. A class uses implements to promise it provides every non-optional member of an interface with a compatible signature. If a class is missing a method, has the wrong parameter or return type, or marks a required member private, the compiler reports TS2420 at the class declaration. Optional members do not need to exist on the class. A class can implement several interfaces and its instances are assignable wherever those interfaces are expected.",
          "تستخدم الواجهة extends لترث أعضاء من واجهة أب أو أكثر وتشكّل عقد كائن أكثر تخصصاً؛ وتفشل الأعضاء المكررة غير المتوافقة عند الإعلان. ويستخدم الصنف implements ليتعهد بتوفير كل عضو غير اختياري في واجهة بتوقيع متوافق. وإذا كان الصنف يفتقر إلى دالة أو يملك نوع معطى أو إعادة خاطئاً أو يجعل عضواً مطلوباً خاصاً فيبلّغ المترجم عن TS2420 عند إعلان الصنف. ولا يجب أن توجد الأعضاء الاختيارية في الصنف. ويستطيع الصنف تنفيذ عدة واجهات وتُسند مثيلاته حيث يُتوقع أي منها.",
        ),
      },
    ],
    summary: [
      bi(
        "An interface is a named object contract with required, optional, readonly and method members that exists only at compile time.",
        "الواجهة عقد كائن مسمى بأعضاء مطلوبة واختيارية وللقراءة فقط ودوال وُجوده وقت الترجمة فقط.",
      ),
      bi(
        "Interfaces extend other interfaces to inherit members, and classes implement them by providing every non-optional member with a compatible signature.",
        "توسّع الواجهات واجهات أخرى لترث أعضاءها وتنفّذها الأصناف بتوفير كل عضو غير اختياري بتوقيع متوافق.",
      ),
      bi(
        "Structural typing accepts any object with the required members; fresh literals get excess property checks while extra keys on existing variables are allowed.",
        "تقبل الكتابة البنيوية أي كائن يملك الأعضاء المطلوبة؛ وتحصل الكائنات الحرفية الجديدة على فحوص الخصائص الزائدة بينما تُسمح المفاتيح الزائدة على المتغيرات الموجودة.",
      ),
      bi(
        "Strict mode reports missing members, excess properties, wrong types and unsafe optional access; runtime validation is still required for external data.",
        "يبلّغ الوضع الصارم عن الأعضاء المفقودة والخصائص الزائدة والأنواع الخاطئة والوصول غير الآمن للاختياري؛ ويظل التحقق وقت التشغيل مطلوباً للبيانات الخارجية.",
      ),
    ],
    mastery: [
      bi(
        "I can define interface Task with optional, readonly and method members.",
        "أستطيع تعريف interface Task بأعضاء اختيارية وللقراءة فقط ودوال.",
      ),
      bi(
        "I can extend interfaces and implement one in a class correctly.",
        "أستطيع توسيع الواجهات وتنفيذ إحداها في صنف بشكل صحيح.",
      ),
      bi(
        "I can type functions and stores with interfaces and handle optional values safely.",
        "أستطيع فهرسة الدوال والمخازن بالواجهات ومعالجة القيم الاختيارية بأمان.",
      ),
      bi(
        "I can read and fix TS2741, TS2353, TS2322, TS2420 and TS18048 without unsafe casts.",
        "أستطيع قراءة وإصلاح TS2741 وTS2353 وTS2322 وTS2420 وTS18048 دون تحويلات غير آمنة.",
      ),
    ],
  },
};
