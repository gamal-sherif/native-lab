import { bi, type AuthoredLesson } from "../types";

export const typeAliasesInterfaces: AuthoredLesson = {
  id: "m03-l13",
  moduleId: "m03",
  demo: "tsAliases",
  cover: "tsAliases",
  qualityVerified: true,
  overview: {
    hook: bi(
      `A type alias gives a name to any type, and an interface describes the shape of an object. Both let you write a domain concept such as User, Order or Task once and reuse that contract across functions, components and services instead of repeating inline object types.`,
      `يمنح الاسم المستعار للنوع (Type alias) اسماً لأي نوع بينما يصف الـ interface شكل الكائن. وكلاهما يتيح كتابة مفهوم مجال مثل User أو Order أو Task مرة واحدة وإعادة استخدام ذلك العقد في الدوال والمكوّنات والخدمات بدلاً من تكرار أنواع الكائنات المضمّنة.`,
    ),
    why: bi(
      `Duplicated inline object types drift apart as a feature grows: one function adds a field, another keeps the old shape and the mismatch surfaces only at runtime. Aliases and interfaces document intent, catch typos through strict compiler checks and make refactors safe. Choosing the right form matters too: aliases can name unions, tuples, primitives and function types, while interfaces are designed for object contracts that are extended, implemented by classes or merged by libraries.`,
      `تتباعد أنواع الكائنات المضمّنة المكررة مع نمو الميزة: تضيف دالة حكماً وتُبقي أخرى الشكل القديم فلا يظهر عدم التطابق إلا وقت التشغيل. وتوثّق الأنواع المستعارة والـ interfaces النية وتكشف الأخطاء المطبعية عبر فحوص المترجم الصارمة وتجعل إعادة الهيكلة آمنة. واختيار الشكل الصحيح مهم أيضاً: فالأسماء المستعارة تُسمّي الاتحادات والصفوف والأساسيات وأنواع الدوال بينما صُممت الـ interfaces لعقود الكائنات التي تُوسَّع أو تنفّذها الأصناف أو تدمجها المكتبات.`,
    ),
    useCases: [
      {
        title: bi("Domain models", "نماذج المجال"),
        detail: bi(
          "Describe Order, Customer and Task once with optional and readonly fields, then reuse the same contract in screens and helpers.",
          "صف Order وCustomer وTask مرة واحدة بحقول اختيارية وأخرى للقراءة فقط ثم أعد استخدام العقد نفسه في الشاشات والدوال المساعدة.",
        ),
      },
      {
        title: bi("Unions and function types", "الاتحادات وأنواع الدوال"),
        detail: bi(
          "Name a union such as type Status = \"idle\" | \"loading\" | \"success\" | \"error\" or a callback signature so error messages stay readable.",
          "سمِّ اتحاداً مثل type Status = \"idle\" | \"loading\" | \"success\" | \"error\" أو توقيع دالة لتبقى رسائل الخطأ مقروءة.",
        ),
      },
      {
        title: bi("Extensible object contracts", "عقود كائنات قابلة للتوسيع"),
        detail: bi(
          "Use interfaces for service and props contracts that other interfaces extend or classes implement.",
          "استخدم الـ interfaces لعقود الخدمات والخصائص التي توسّعها واجهات أخرى أو تنفّذها الأصناف.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can create object literals and arrays and read properties with dot notation.",
        "تستطيع إنشاء الكائنات الحرفية والمصفوفات وقراءة الخصائص بالنقطة.",
      ),
      bi(
        "You know how to run npx tsc --noEmit --strict on a TypeScript file and read its errors.",
        "تعرف كيفية تشغيل npx tsc --noEmit --strict على ملف TypeScript وقراءة أخطائه.",
      ),
    ],
    objectives: [
      bi(
        "Declare type aliases for objects, unions, tuples and function signatures.",
        "أعلن أسماء مستعارة للأنواع للكائنات والاتحادات والصفوف وتواقيع الدوال.",
      ),
      bi(
        "Declare interfaces with optional, readonly and method members and compose them with extends.",
        "أعلن واجهات بأعضاء اختيارية وأعضاء للقراءة فقط ودوال وركّبها بـ extends.",
      ),
      bi(
        "Choose between a type alias and an interface, then verify the contract with strict compiler checks.",
        "اختر بين الاسم المستعار للنوع والواجهة ثم تحقق من العقد بفحوص المترجم الصارمة.",
      ),
    ],
    outcomes: [
      bi(
        "You can model Order and Customer with optional fields and readonly identifiers.",
        "تستطيع نمذجة Order وCustomer بحقول اختيارية ومعرفات للقراءة فقط.",
      ),
      bi(
        "You can explain when a type alias is required and when an interface is the better tool.",
        "تستطيع شرح متى يكون الاسم المستعار للنوع ضرورياً ومتى تكون الواجهة الأداة الأفضل.",
      ),
      bi(
        "You can run npx tsc --noEmit --strict and point to the exact error that rejects an invalid value.",
        "تستطيع تشغيل npx tsc --noEmit --strict وتحديد الخطأ الدقيق الذي يرفض قيمة غير صالحة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `TypeScript has two ways to name a reusable type: type aliases and interfaces. They overlap for plain object shapes but differ in what they can express. Both are erased when the code runs, so the compiler protects your code at build time while external data still needs runtime checks.`,
      `يملك TypeScript طريقتين لتسمية نوع قابل لإعادة الاستخدام: الأسماء المستعارة للأنواع والواجهات. ويتداخلان في أشكال الكائنات العادية لكنهما يختلفان فيما يستطيعان التعبير عنه. ويُمحى كلاهما عند تشغيل الكود لذا يحمي المترجم كودك وقت البناء بينما تحتاج البيانات الخارجية إلى فحوص وقت التشغيل.`,
    ),
    sections: [
      {
        id: "type-aliases",
        heading: bi("Type aliases can name any type", "الأسماء المستعارة للأنواع تسمّي أي نوع"),
        body: [
          bi(
            `A type alias binds a name to an existing type with the type keyword. It can name a primitive alias such as type UserId = string, a union such as type Status = "idle" | "loading" | "success" | "error", a tuple, a function signature or an object shape. Once declared, the alias can be used anywhere a type is expected, including parameters, return types and other aliases.`,
            `يربط الاسم المستعار للأنواع اسماً بنوع موجود عبر الكلمة المفتاحية type. ويمكنه تسمية اسم مستعار لأساس مثل type UserId = string أو اتحاد مثل type Status = "idle" | "loading" | "success" | "error" أو صف أو توقيع دالة أو شكل كائن. وبعد إعلانه يمكن استخدام الاسم المستعار في أي مكان يُتوقع فيه نوع بما في ذلك المعطيات وأنواع الإعادة والأسماء المستعارة الأخرى.`,
          ),
          bi(
            `Object type aliases support the same modifiers as interfaces: ? makes a property optional and readonly prevents reassignment after creation. Optional does not mean the value is null; it means the property may be absent, so under strictNullChecks reading it adds undefined to its type. You can compose aliases with intersections and utility types such as Pick and Omit.`,
            `تدعم الأسماء المستعارة لأنواع الكائنات المعدّلات نفسها التي تدعمها الواجهات: تجعل ? الخاصية اختيارية وتمنع readonly إعادة إسنادها بعد الإنشاء. والاختيارية لا تعني أن القيمة null بل تعني أن الخاصية قد تكون غائبة لذا تضيف قراءتها القيمة undefined إلى نوعها تحت strictNullChecks. ويمكنك تركيب الأسماء المستعارة بالتقاطعات والأدوات المساعدة مثل Pick وOmit.`,
          ),
        ],
        code: [
          {
            label: "Type aliases for primitives, unions, tuples and objects",
            language: "ts",
            code: `type UserId = string;
type Status = "idle" | "loading" | "success" | "error";
type Point = [x: number, y: number];
type Formatter = (amount: number) => string;

type Customer = {
  name: string;
  email?: string;
};

type Order = {
  id: UserId;
  customer: Customer;
  status: Status;
  total: number;
  readonly createdAt: Date;
};

const order: Order = {
  id: "o-1042",
  customer: { name: "Alex" },
  status: "loading",
  total: 25,
  createdAt: new Date("2026-01-15T10:00:00Z"),
};

const formatPrice: Formatter = (amount) => amount.toFixed(2) + " EGP";
console.log(formatPrice(order.total)); // 25.00 EGP`,
          },
        ],
        terms: [
          {
            term: "Type alias",
            definition: bi(
              "A reusable name for any type, declared with type Name = Type; it disappears from the emitted JavaScript.",
              "اسم قابل لإعادة الاستخدام لأي نوع يُعلن بـ type Name = Type ويختفي من JavaScript الناتجة.",
            ),
          },
          {
            term: "Optional property",
            definition: bi(
              "A property marked with ? that may be absent; reading it produces T | undefined under strictNullChecks.",
              "خاصية معلّمة بـ ? قد تكون غائبة وقراءتها تنتج T | undefined تحت strictNullChecks.",
            ),
          },
          {
            term: "Readonly property",
            definition: bi(
              "A property marked readonly that cannot be reassigned after the object is created.",
              "خاصية معلّمة readonly لا يمكن إعادة إسنادها بعد إنشاء الكائن.",
            ),
          },
        ],
      },
      {
        id: "interfaces",
        heading: bi("Interfaces describe object contracts", "الواجهات تصف عقود الكائنات"),
        body: [
          bi(
            `An interface declares the members an object must have: properties, optional properties, readonly properties, methods and index signatures. It can extend one or more interfaces, which copies their members into the new contract while keeping each relationship explicit. A class can implement an interface so the compiler checks every required member at the class declaration.`,
            `تعلن الواجهة الأعضاء التي يجب أن يملكها الكائن: خصائص وخصائص اختيارية وخصائص للقراءة فقط ودوال وتواقيع فهرسة. ويمكنها توسيع واجهة أو أكثر فتنسخ أعضاءها إلى العقد الجديد مع إبقاء كل علاقة واضحة. ويستطيع الصنف تنفيذ واجهة ليتحقق المترجم من كل عضو مطلوب عند إعلان الصنف.`,
          ),
          bi(
            `Interfaces are open to declaration merging: two interface declarations with the same name in the same scope combine into one type. Libraries use this for module augmentation, but in application code accidental merging can hide mistakes, so prefer one clear declaration. Interfaces cannot directly name a primitive, a union or a tuple; use a type alias for those. Both interfaces and object type aliases can extend each other where object shapes are involved.`,
            `الواجهات مفتوحة لدمج التصريحات: يتحد إعلانا واجهة بالاسم نفسه في النطاق نفسه في نوع واحد. وتستخدم المكتبات ذلك لتوسيع الوحدات لكن الدمج العرضي في كود التطبيق قد يخفي الأخطاء لذا فضّل إعلاناً واضحاً واحداً. ولا تستطيع الواجهات تسمية أساس أو اتحاد أو صف مباشرةً؛ استخدم الاسم المستعار للنوع لذلك. ويستطيع كل من الواجهات والأسماء المستعارة لأنواع الكائنات توسيع الآخر حيث توجد أشكال كائنات.`,
          ),
        ],
        code: [
          {
            label: "Extending interfaces and implementing one",
            language: "ts",
            code: `interface Entity {
  id: string;
  readonly createdAt: Date;
}

interface Customer {
  name: string;
  email?: string;
}

interface Order extends Entity {
  customer: Customer;
  status: "idle" | "loading" | "success" | "error";
  total: number;
  markPaid(paidAt: Date): void;
}

class SimpleOrder implements Order {
  readonly createdAt = new Date();
  paidAt?: Date;
  status: Order["status"] = "idle";
  id: string;
  customer: Customer;
  total: number;

  constructor(id: string, customer: Customer, total: number) {
    this.id = id;
    this.customer = customer;
    this.total = total;
  }

  markPaid(paidAt: Date): void {
    this.paidAt = paidAt;
    this.status = "success";
  }
}

const order = new SimpleOrder("o-1", { name: "Alex" }, 25);
order.markPaid(new Date());
console.log(order.status); // success`,
          },
        ],
        terms: [
          {
            term: "Interface",
            definition: bi(
              "A named object contract declared with interface; it supports extends, implements and declaration merging.",
              "عقد كائن مسمّى يُعلن بـ interface ويدعم extends وimplements ودمج التصريحات.",
            ),
          },
          {
            term: "Declaration merging",
            definition: bi(
              "The compiler combines multiple interface declarations with the same name into a single type.",
              "يدمج المترجم إعلانات واجهات متعددة بالاسم نفسه في نوع واحد.",
            ),
          },
          {
            term: "implements",
            definition: bi(
              "A class clause that asks the compiler to verify the class provides every member of an interface.",
              "عبارة في الصنف تطلب من المترجم التحقق من أن الصنف يوفر كل أعضاء الواجهة.",
            ),
          },
        ],
      },
      {
        id: "choosing",
        heading: bi("Choosing between a type alias and an interface", "الاختيار بين الاسم المستعار للنوع والواجهة"),
        body: [
          bi(
            `Use a type alias when the type is not just an object shape: literal unions, tuples, function types, mapped or conditional types and compositions with intersections or utilities must be declared with type. Use an interface when you want a named object contract that other interfaces can extend, classes can implement or library consumers can augment through declaration merging, such as props, services and public APIs.`,
            `استخدم الاسم المستعار للنوع عندما لا يكون النوع مجرد شكل كائن: فاتحادات القيم الحرفية والصفوف وأنواع الدوال والأنواع المعيّنة أو الشرطية والتركيبات بالتقاطعات أو الأدوات المساعدة يجب أن تُعلن بـ type. واستخدم الواجهة عندما تريد عقد كائن مسمى تستطيع واجهات أخرى توسيعه أو أصناف تنفيذه أو مستخدمو مكتبة زيادته عبر دمج التصريحات مثل الخصائص والخدمات والواجهات العامة.`,
          ),
          bi(
            `In practice the two forms are structurally compatible: an object that satisfies an interface satisfies a type alias with the same members and vice versa. Pick the form that communicates intent, stay consistent inside a feature and do not switch back and forth for identical shapes. When in doubt, aliases are the more flexible default for app-level data and interfaces are the safer choice for contracts others will extend or implement.`,
            `عملياً الشكلان متوافقان بنيوياً: فالكائن الذي يحقق واجهة يحقق اسماً مستعاراً له الأعضاء نفسها والعكس صحيح. اختر الشكل الذي يوضح النية وابقَ متسقاً داخل الميزة ولا تنتقل ذهاباً وإياباً لأشكال متطابقة. وعند الحيرة تكون الأسماء المستعارة الخيار الافتراضي الأكثر مرونة لبيانات التطبيق وتكون الواجهات الخيار الأكثر أماناً للعقود التي سيوسّعها أو ينفّذها آخرون.`,
          ),
        ],
        table: {
          caption: bi(
            "Capabilities compared",
            "مقارنة الإمكانات",
          ),
          headers: [
            bi("Capability", "الإمكانية"),
            bi("type alias", "الاسم المستعار type"),
            bi("interface", "الواجهة interface"),
          ],
          rows: [
            [
              bi("Describe an object shape", "وصف شكل كائن"),
              bi("yes", "نعم"),
              bi("yes", "نعم"),
            ],
            [
              bi("Name a literal union, tuple or primitive", "تسمية اتحاد حرفي أو صف أو أساس"),
              bi("yes, required", "نعم وهو الوحيد"),
              bi("no", "لا"),
            ],
            [
              bi("Name a function type", "تسمية نوع دالة"),
              bi("yes", "نعم"),
              bi("call signature only", "توقيع استدعاء فقط"),
            ],
            [
              bi("Extended by other declarations", "توسيعه بإعلانات أخرى"),
              bi("via intersections", "عبر التقاطعات"),
              bi("via extends", "عبر extends"),
            ],
            [
              bi("Implemented by a class", "تنفيذه بواسطة صنف"),
              bi("yes for object shapes", "نعم لأشكال الكائنات"),
              bi("yes", "نعم"),
            ],
            [
              bi("Declaration merging", "دمج التصريحات"),
              bi("no", "لا"),
              bi("yes", "نعم"),
            ],
          ],
        },
      },
      {
        id: "strict-feedback",
        heading: bi("Optional fields and strict compiler feedback", "الحقول الاختيارية وملاحظات المترجم الصارمة"),
        body: [
          bi(
            `An optional property such as note?: string accepts an object without that key and gives the property type string | undefined when read. A readonly property such as createdAt: Date can be set in the object literal but cannot be reassigned later. Enable strict mode in tsconfig.json or pass npx tsc --noEmit --strict file.ts so strictNullChecks and related checks report unsafe access and wrong values immediately.`,
            `تقبل الخاصية الاختيارية مثل note?: string كائناً بلا ذلك المفتاح وتعطي الخاصية النوع string | undefined عند قراءتها. ويمكن ضبط الخاصية للقراءة فقط مثل createdAt: Date في الكائن الحرفي لكن لا يمكن إعادة إسنادها لاحقاً. فعّل الوضع الصارم في tsconfig.json أو مرّر npx tsc --noEmit --strict file.ts لتبلغ فحوص strictNullChecks وما شابهها عن الوصول غير الآمن والقيم الخاطئة فوراً.`,
          ),
          bi(
            `Read each compiler error before changing code: a missing-property error means your value does not satisfy the contract, an excess-property error means the object literal has a key the contract does not know, and a readonly error means you tried to mutate protected data. Fix the data or the contract deliberately; do not silence the compiler with as any, @ts-ignore or a wrong assertion. Types are erased at runtime, so values arriving from JSON or the network still need runtime validation.`,
            `اقرأ كل خطأ من المترجم قبل تغيير الكود: خطأ الخاصية المفقودة يعني أن قيمتك لا تحقق العقد وخطأ الخاصية الزائدة يعني أن الكائن الحرفي يحمل مفتاحاً لا يعرفه العقد وخطأ readonly يعني أنك حاولت تعديل بيانات محمية. أصلح البيانات أو العقد بقصد ولا تُسكت المترجم بـ as any أو @ts-ignore أو تأكيد خاطئ. وتُمحى الأنواع وقت التشغيل لذا تحتاج القيم القادمة من JSON أو الشبكة إلى تحقق وقت التشغيل.`,
          ),
        ],
        code: [
          {
            label: "Strict mode catches invalid values at compile time",
            language: "ts",
            code: `interface Order {
  id: string;
  total: number;
  note?: string;
  readonly createdAt: Date;
}

const valid: Order = { id: "o1", total: 25, createdAt: new Date() };
valid.note = "Leave at the door"; // allowed: not readonly
// valid.createdAt = new Date();  // TS2540: Cannot assign to 'createdAt' because it is a read-only property.

// Missing required property:
// const missing: Order = { id: "o2", createdAt: new Date() };
// TS2741: Property 'total' is missing in type '{ id: string; createdAt: Date; }' but required in type 'Order'.

// Wrong property type:
// const wrongType: Order = { id: "o3", total: "25", createdAt: new Date() };
// TS2322: Type 'string' is not assignable to type 'number'.

// Typo in a fresh object literal:
// const typo: Order = { id: "o4", totl: 25, createdAt: new Date() };
// TS2353: Object literal may only specify known properties, and 'totl' does not exist in type 'Order'.

// const maybeNumber = valid.note?.length;
// valid.createdAt.getTime(); // OK: Date is always present`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Run strict checking from the terminal", "شغّل الفحص الصارم من الطرفية"),
          body: bi(
            "Run npx tsc --noEmit --strict file.ts in Command Prompt. Node 24 can also run a .ts file with erasable syntax directly with node file.ts after the type check passes. The compiler never validates data at runtime; interfaces vanish from the JavaScript output.",
            "شغّل npx tsc --noEmit --strict file.ts في Command Prompt. ويستطيع Node 24 أيضاً تشغيل ملف .ts بصياغة قابلة للمحو مباشرةً عبر node file.ts بعد نجاح فحص الأنواع. ولا يتحقق المترجم من البيانات وقت التشغيل أبداً؛ فالواجهات تختفي من مخرجات JavaScript.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Name tags and blueprint templates", "بطاقات أسماء وقوالب مخططات"),
      body: bi(
        `A type alias is a name tag you can stick on any type, whether it is a union, a tuple, a function or an object shape. An interface is a reusable blueprint for an object shape that other blueprints can extend and classes can promise to follow. Both labels exist only while the compiler works; when the program runs, the tag and blueprint are gone and only real values remain.`,
        `الاسم المستعار للنوع بطاقة اسم يمكنك لصقها على أي نوع سواء كان اتحاداً أو صفاً أو دالة أو شكل كائن. أما الواجهة فهي مخطط قابل لإعادة الاستخدام لشكل كائن تستطيع مخططات أخرى توسيعه وتستطيع الأصناف الوعد باتباعه. والملصقان موجودان فقط أثناء عمل المترجم؛ وعند تشغيل البرنامج تختفي البطاقة والمخطط وتبقى القيم الحقيقية فقط.`,
      ),
    },
    check: {
      prompt: bi(
        "Which declaration can name a union of string literals?",
        "أي إعلان يستطيع تسمية اتحاد من النصوص الحرفية؟",
      ),
      options: [
        {
          text: bi(
            'type Status = "idle" | "loading" | "success" | "error";',
            'type Status = "idle" | "loading" | "success" | "error";',
          ),
          correct: true,
          feedback: bi(
            "Correct. Type aliases can name any type, including literal unions; interfaces can only describe object shapes.",
            "صحيح. تستطيع الأسماء المستعارة تسمية أي نوع بما فيه الاتحادات الحرفية أما الواجهات فتكتفي بوصف أشكال الكائنات.",
          ),
        },
        {
          text: bi(
            "interface Status { idle; loading; success; error }",
            "interface Status { idle; loading; success; error }",
          ),
          feedback: bi(
            "Incorrect. That declares an interface with four required properties, not a union of values, and each property also lacks a type.",
            "غير صحيح. يعلن ذلك واجهة بأربع خصائص مطلوبة لا اتحاد قيم كما تفتقر كل خاصية إلى نوع.",
          ),
        },
        {
          text: bi("class Status { idle = true }", "class Status { idle = true }"),
          feedback: bi(
            "Incorrect. A class creates runtime objects, not a compile-time union of allowed strings.",
            "غير صحيح. ينشئ الصنف كائنات وقت التشغيل لا اتحاداً وقت الترجمة للنصوص المسموحة.",
          ),
        },
        {
          text: bi("enum Status { idle, loading, success, error }", "enum Status { idle, loading, success, error }"),
          feedback: bi(
            "Incorrect. An enum emits runtime objects and is a different feature; it is not a string-literal union.",
            "غير صحيح. يُخرج الـ enum كائنات وقت التشغيل وهو ميزة مختلفة وليس اتحاد نصوص حرفية.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the type alias and interface checker on the right, then create a scratch TypeScript file, run npx tsc --noEmit --strict on it, and run the valid version with node.",
      "استخدم فاحص الأسماء المستعارة والواجهات على اليمين ثم أنشئ ملف TypeScript تجريبياً وشغّل npx tsc --noEmit --strict عليه ثم شغّل النسخة الصالحة بـ node.",
    ),
    steps: [
      {
        id: "alias-step",
        title: bi("Model a domain object with a type alias", "انمذج كائن مجال باسم مستعار للنوع"),
        goal: bi(
          "Declare reusable aliases for an id, a union, a nested object and an Order with optional and readonly fields.",
          "أعلن أسماء مستعارة قابلة لإعادة الاستخدام لمعرف واتحاد وكائن متداخل وOrder بحقول اختيارية وأخرى للقراءة فقط.",
        ),
        explanation: [
          bi(
            "Create domain.ts with type OrderId, type OrderStatus, type Customer and type Order. Give Order a readonly createdAt and an optional note. Create one valid order with and without a note, print it, then check the file with npx tsc --noEmit --strict.",
            "أنشئ domain.ts يحتوي type OrderId وtype OrderStatus وtype Customer وtype Order. امنح Order حقلاً readonly createdAt وحقلاً اختيارياً note. أنشئ طلباً صالحاً مع ملاحظة وبدونها واطبعه ثم افحص الملف بـ npx tsc --noEmit --strict.",
          ),
        ],
        code: [
          {
            label: "domain.ts",
            language: "ts",
            code: `type OrderId = string;
type OrderStatus = "idle" | "loading" | "success" | "error";

type Customer = {
  name: string;
  email?: string;
};

type Order = {
  id: OrderId;
  customer: Customer;
  status: OrderStatus;
  total: number;
  note?: string;
  readonly createdAt: Date;
};

const order: Order = {
  id: "o-1042",
  customer: { name: "Alex", email: "alex@example.com" },
  status: "loading",
  total: 25,
  createdAt: new Date("2026-01-15T10:00:00Z"),
};

console.log(order.id, order.status, order.total); // o-1042 loading 25
console.log(order.customer.email?.toLowerCase() ?? "no email"); // alex@example.com`,
          },
        ],
        expected: bi(
          "The strict type check prints no errors, and running the file prints o-1042 loading 25 followed by alex@example.com.",
          "لا يطبع الفحص الصارم أي أخطاء ويطبع تشغيل الملف o-1042 loading 25 ثم alex@example.com.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict domain.ts in Command Prompt, then run node domain.ts and compare both outputs with this step.",
          "شغّل npx tsc --noEmit --strict domain.ts في Command Prompt ثم شغّل node domain.ts وقارن المخرجين بهذه الخطوة.",
        ),
      },
      {
        id: "interface-step",
        title: bi("Describe an extensible contract with interfaces", "صف عقداً قابلاً للتوسيع بالواجهات"),
        goal: bi(
          "Model Entity and Order as interfaces, extend Entity, and compose a PaidOrder that keeps every inherited member.",
          "انمذج Entity وOrder كواجهتين ووسّع Entity وركّب PaidOrder يحتفظ بكل عضو موروث.",
        ),
        explanation: [
          bi(
            "Write interface Entity with id and readonly createdAt, interface Customer with optional email, and interface Order extends Entity with total and status. Add interface PaidOrder extends Order with paidAt. Build valid objects for both and print paidAt.",
            "اكتب interface Entity بالمعرّف readonly createdAt وinterface Customer ببريد اختياري وinterface Order تمتد Entity بمجموع وحالة. أضف interface PaidOrder تمتد Order بحقل paidAt. أنشئ كائنين صالحين للاثنين واطبع paidAt.",
          ),
        ],
        code: [
          {
            label: "contracts.ts",
            language: "ts",
            code: `type OrderStatus = "idle" | "loading" | "success" | "error";

interface Entity {
  id: string;
  readonly createdAt: Date;
}

interface Customer {
  name: string;
  email?: string;
}

interface Order extends Entity {
  customer: Customer;
  status: OrderStatus;
  total: number;
}

interface PaidOrder extends Order {
  paidAt: Date;
}

const order: Order = {
  id: "o-1",
  createdAt: new Date(),
  customer: { name: "Alex" },
  status: "loading",
  total: 25,
};

const paid: PaidOrder = {
  ...order,
  status: "success",
  paidAt: new Date("2026-01-15T12:00:00Z"),
};

console.log(order.status, paid.status); // loading success
console.log(paid.paidAt.toISOString()); // 2026-01-15T12:00:00.000Z`,
          },
        ],
        expected: bi(
          "Both objects pass strict checking; the run prints loading success and the ISO string 2026-01-15T12:00:00.000Z.",
          "يمر الكائنان بالفحص الصارم ويطبع التشغيل loading success ونص ISO 2026-01-15T12:00:00.000Z.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict contracts.ts; then add a missing customer to paid and confirm the compiler names the missing property.",
          "شغّل npx tsc --noEmit --strict contracts.ts ثم احذف customer من paid وتأكد من أن المترجم يذكر الخاصية المفقودة.",
        ),
      },
      {
        id: "errors-step",
        title: bi("Let strict checking reject invalid values", "دع الفحص الصارم يرفض القيم غير الصالحة"),
        goal: bi(
          "Trigger missing-property, wrong-type, excess-property and readonly errors and explain each message.",
          "أحدث أخطاء الخاصية المفقودة والنوع الخاطئ والخاصية الزائدة وreadonly واشرح كل رسالة.",
        ),
        explanation: [
          bi(
            "Create errors.ts with the valid Order interface and four invalid examples commented out. Uncomment one at a time, run npx tsc --noEmit --strict errors.ts, copy the error code and message into notes, then fix the value instead of suppressing the error.",
            "أنشئ errors.ts فيه واجهة Order الصالحة وأربعة أمثلة غير صالحة معلّقة. أزل التعليق عن مثال واحد في كل مرة وشغّل npx tsc --noEmit --strict errors.ts وانسخ رمز الخطأ ورسالته إلى الملاحظات ثم أصلح القيمة بدلاً من إسكات الخطأ.",
          ),
        ],
        code: [
          {
            label: "errors.ts",
            language: "ts",
            code: `interface Order {
  id: string;
  total: number;
  note?: string;
  readonly createdAt: Date;
}

const valid: Order = { id: "o1", total: 25, createdAt: new Date() };

// 1) Missing required property — TS2741
// const a: Order = { id: "o2", createdAt: new Date() };

// 2) Wrong property type — TS2322
// const b: Order = { id: "o3", total: "25", createdAt: new Date() };

// 3) Excess property in a fresh literal — TS2353
// const c: Order = { id: "o4", totl: 25, createdAt: new Date() };

// 4) Mutating a readonly property — TS2540
// valid.createdAt = new Date();

// 5) Optional value used without a check — TS18048
// valid.note.toUpperCase();`,
          },
        ],
        expected: bi(
          "Each uncommented example produces the named TypeScript diagnostic, while the original valid object compiles cleanly.",
          "ينتج كل مثال يُزال تعليقه التشخيص المذكور في TypeScript بينما يُترجم الكائن الصالح الأصلي بلا أخطاء.",
        ),
        verify: bi(
          "Record the exact error code for all five cases, then fix each one (add total, use 25, fix the key to total, remove the assignment, use valid.note?.toUpperCase()) and confirm zero errors.",
          "دوّن رمز الخطأ الدقيق للحالات الخمس ثم أصلح كل واحدة (أضف total أو استخدم 25 أو صحّح المفتاح إلى total أو احذف الإسناد أو استخدم valid.note?.toUpperCase()) وتأكد من صفر أخطاء.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2353: Object literal may only specify known properties, and 'totl' does not exist in type 'Order'.",
              "الخطأ TS2353: لا يسمح الكائن الحرفي إلا بالخصائص المعروفة والخاصية 'totl' غير موجودة في النوع 'Order'.",
            ),
            fix: bi(
              "Check the property spelling against the contract. Rename totl to total; do not widen Order with an index signature just to make a typo compile.",
              "تحقق من تهجئة الخاصية مقابل العقد. أعد تسمية totl إلى total ولا توسّع Order بتوقيع فهرسة فقط لجعل خطأ مطبعي يُترجم.",
            ),
          },
        ],
      },
      {
        id: "choose-step",
        title: bi("Choose the right form for each part of a feature", "اختر الشكل المناسب لكل جزء في الميزة"),
        goal: bi(
          "Use a type alias for a result union and an interface for a service contract, then combine them.",
          "استخدم اسماً مستعاراً للنوع لاتحاد نتيجة وواجهة لعقد خدمة ثم اجمع بينهما.",
        ),
        explanation: [
          bi(
            "A repository returns either data or an error: define type OrderResult = { ok: true; order: Order } | { ok: false; error: string } with type because interfaces cannot express unions. Define interface OrderService with getOrder(id): Promise<OrderResult> because classes or mocks will implement it. Add a type alias OrderSummary via Pick and print a summary.",
            "تعيد المستودعة بيانات أو خطأً: عرّف type OrderResult = { ok: true; order: Order } | { ok: false; error: string } بـ type لأن الواجهات لا تعبّر عن الاتحادات. وعرّف interface OrderService فيه getOrder(id): Promise<OrderResult> لأن الأصناف أو المحاكاة ستنفذه. أضف اسماً مستعاراً OrderSummary عبر Pick واطبع ملخصاً.",
          ),
        ],
        code: [
          {
            label: "service.ts",
            language: "ts",
            code: `interface Order {
  id: string;
  total: number;
  status: "idle" | "loading" | "success" | "error";
  readonly createdAt: Date;
}

// A union must be a type alias:
type OrderResult =
  | { ok: true; order: Order }
  | { ok: false; error: string };

// An object contract implemented by classes is a good interface:
interface OrderService {
  getOrder(id: string): Promise<OrderResult>;
}

type OrderSummary = Pick<Order, "id" | "total">;

class FakeOrderService implements OrderService {
  async getOrder(id: string): Promise<OrderResult> {
    if (id === "missing") return { ok: false, error: "Order not found" };
    return {
      ok: true,
      order: { id, total: 25, status: "success", createdAt: new Date() },
    };
  }
}

const summary: OrderSummary = { id: "o-7", total: 25 };
console.log(summary); // { id: 'o-7', total: 25 }
const service = new FakeOrderService();
service.getOrder("missing").then((result) => {
  console.log(result.ok ? result.order.total : result.error); // Order not found
});`,
          },
        ],
        expected: bi(
          "Strict checking passes. The file prints the summary object and Order not found for the failing id.",
          "يمر الفحص الصارم ويطبع الملف كائن الملخص وOrder not found للمعرف الفاشل.",
        ),
        verify: bi(
          "Add a second method to OrderService without implementing it in FakeOrderService and confirm the compiler rejects the class; then implement it and rerun.",
          "أضف دالة ثانية إلى OrderService دون تنفيذها في FakeOrderService وتأكد من رفض المترجم للصنف ثم نفّذها وأعد التشغيل.",
        ),
      },
    ],
    finalResult: bi(
      "You can model domain objects with type aliases and interfaces, extend and implement contracts, choose the right form for unions, objects and services, and verify everything with strict compiler checks.",
      "تستطيع نمذجة كائنات المجال بالأسماء المستعارة للأنواع والواجهات وتوسيع العقود وتنفيذها واختيار الشكل المناسب للاتحادات والكائنات والخدمات والتحقق من كل ذلك بفحوص المترجم الصارمة.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These four mistakes either duplicate contracts until they drift or use the wrong declaration for the type you are describing.",
      "تؤدي هذه الأخطاء الأربعة إما إلى تكرار العقود حتى تتباعد أو إلى استخدام الإعلان الخاطئ للنوع الذي تصفه.",
    ),
    items: [
      {
        id: "duplicated-shape",
        title: bi("Repeating an inline object type until copies drift", "تكرار نوع كائن مضمّن حتى تتباعد النسخ"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function totalOf(order: { id: string; total: number }) {
  return order.total.toFixed(2);
}

const order = { id: "o1", total: 25, note: "Leave at door" };
// Later someone renames total to amount in one place only:
// Type '{ id: string; amount: number }' is not assignable to type '{ id: string; total: number }'`,
        },
        why: bi(
          "Every inline copy is a separate contract. When one place adds, renames or retypes a field, the other copies keep the old shape and the mismatch surfaces as confusing errors or runtime undefined values.",
          "كل نسخة مضمّنة عقد منفصل. وعندما يضيف مكان حقلاً أو يعيد تسميته أو يغيّر نوعه تبقى النسخ الأخرى على الشكل القديم فيظهر عدم التطابق كأخطاء مربكة أو قيم undefined وقت التشغيل.",
        ),
        error: "Property 'total' is missing or incompatible across duplicated object types",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Order {
  id: string;
  total: number;
  note?: string;
}

function totalOf(order: Order): string {
  return order.total.toFixed(2);
}

const order: Order = { id: "o1", total: 25, note: "Leave at door" };`,
        },
        fixExplanation: bi(
          "Declare the contract once and import or reference it everywhere. A single rename then updates every consumer through the compiler.",
          "أعلن العقد مرة واحدة واستورده أو أشِر إليه في كل مكان. وعندها يحدّث إعادة التسمية الواحدة كل مستخدم عبر المترجم.",
        ),
      },
      {
        id: "interface-for-union",
        title: bi("Trying to describe a value union with an interface", "محاولة وصف اتحاد قيم بواجهة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Status {
  value: "idle" | "loading" | "success" | "error";
}

const orderStatus: Status = "loading";
// TS2322: Type '"loading"' is not assignable to type 'Status'.`,
        },
        why: bi(
          "An interface always describes an object shape. Wrapping the union in a value property changes the contract so callers must pass { value: \"loading\" } instead of the plain string they expect.",
          "تصف الواجهة دائماً شكل كائن. ولف الاتحاد في خاصية value يغيّر العقد فيجب على المستدعين تمرير { value: \"loading\" } بدلاً من النص العادي المتوقع.",
        ),
        error: "Type '\"loading\"' is not assignable to type 'Status'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `type Status = "idle" | "loading" | "success" | "error";

const orderStatus: Status = "loading";
function renderStatus(value: Status): string {
  return "Status: " + value;
}
console.log(renderStatus(orderStatus)); // Status: loading`,
        },
        fixExplanation: bi(
          "Use a type alias for literal unions, tuples and primitives. Reserve interfaces for object shapes that need extends or implements.",
          "استخدم اسماً مستعاراً للنوع لاتحادات القيم الحرفية والصفوف والأساسيات واحتفظ بالواجهات لأشكال الكائنات التي تحتاج extends أو implements.",
        ),
      },
      {
        id: "optional-crash",
        title: bi("Making a required field optional and reading it unguarded", "جعل حقل مطلوب اختيارياً وقراءته دون حماية"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Order {
  id: string;
  total?: number;
}

function totalLabel(order: Order): string {
  return order.total.toFixed(2) + " EGP";
  // TS18048: 'order.total' is possibly 'undefined'.
}`,
        },
        why: bi(
          "Marking total as optional tells the compiler the property may be absent, so every read has type number | undefined under strictNullChecks. If total is actually required by the domain, making it optional weakens the contract and hides the guarantee from every consumer.",
          "تعليم total كاختياري يخبر المترجم أن الخاصية قد تكون غائبة لذا تكون قراءتها من النوع number | undefined تحت strictNullChecks. وإذا كان المجال يتطلب total فعلاً فإن جعله اختيارياً يضعف العقد ويخفي الضمان عن كل مستخدم.",
        ),
        error: "TS18048: 'order.total' is possibly 'undefined'.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Order {
  id: string;
  total: number; // required by the domain
}

function totalLabel(order: Order): string {
  return order.total.toFixed(2) + " EGP";
}

// If the field is genuinely optional, handle absence explicitly:
interface DraftOrder {
  id: string;
  total?: number;
}
function draftLabel(order: DraftOrder): string {
  return (order.total ?? 0).toFixed(2) + " EGP";
}`,
        },
        fixExplanation: bi(
          "Keep required domain fields required. When a field is truly optional, narrow it with a guard, optional chaining or a default such as ?? 0 before using it.",
          "أبقِ حقول المجال المطلوبة مطلوبة. وعندما يكون الحقل اختيارياً فعلاً فضيقه بحارس أو تسلسل اختياري أو قيمة افتراضية مثل ?? 0 قبل استخدامه.",
        ),
      },
      {
        id: "silencing-errors",
        title: bi("Silencing contract errors with any or @ts-ignore", "إسكات أخطاء العقد بـ any أو @ts-ignore"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface Order {
  id: string;
  total: number;
}

// @ts-ignore
const order: Order = { id: "o1", totl: 25 };
console.log((order as any).totl); // 25, but order.total is undefined at runtime`,
        },
        why: bi(
          "Suppressing the error keeps the typo alive in the data. TypeScript stops protecting this line, order.total is undefined at runtime and later arithmetic prints NaN or throws.",
          "إسكات الخطأ يُبقي الخطأ المطبعي حياً في البيانات. يتوقف TypeScript عن حماية هذا السطر وتصبح order.total قيمة undefined وقت التشغيل فتطبع العمليات الحسابية اللاحقة NaN أو تطلق خطأ.",
        ),
        error: "Runtime undefined or NaN caused by a typo the compiler was told to ignore",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface Order {
  id: string;
  total: number;
}

const order: Order = { id: "o1", total: 25 };
console.log(order.total.toFixed(2)); // 25.00

// For untrusted input, validate at runtime instead of asserting:
function isOrder(value: unknown): value is Order {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "string" && typeof record.total === "number";
}`,
        },
        fixExplanation: bi(
          "Fix the value to match the contract, or narrow untrusted input with a runtime guard. Never hide a contract mismatch with any, @ts-ignore or a blind as assertion.",
          "أصلح القيمة لتطابق العقد أو ضيّق المدخلات غير الموثوقة بحارس وقت تشغيل. ولا تخفِ عدم تطابق العقد أبداً بـ any أو @ts-ignore أو تأكيد as أعمى.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write both tasks in a scratch TypeScript file and verify each one with npx tsc --noEmit --strict. Run the valid version with node.",
      "اكتب المهمتين في ملف TypeScript تجريبي وتحقق من كل منهما بـ npx tsc --noEmit --strict. وشغّل النسخة الصالحة بـ node.",
    ),
    tasks: [
      {
        id: "model-domain",
        kind: "code",
        title: bi("Model domain objects with aliases and interfaces", "انمذج كائنات المجال بالأسماء المستعارة والواجهات"),
        instructions: [
          bi(
            "Create type UserId = string, type Role = \"admin\" | \"member\" | \"guest\", interface Profile with id, displayName, optional bio, readonly joinedAt and role, and interface TeamMember extends Profile with teamId.",
            "أنشئ type UserId = string وtype Role = \"admin\" | \"member\" | \"guest\" وinterface Profile فيه id وdisplayName وbio اختياري وreadonly joinedAt وrole وinterface TeamMember يمتد Profile بحقل teamId.",
          ),
          bi(
            "Create a valid Profile without bio and a valid TeamMember. Then deliberately add four invalid values in separate scratch files or commented lines: an unknown role, a missing displayName, a reassigned joinedAt and an extra emial key. Run strict checking for each and record the error codes.",
            "أنشئ Profile صالحاً بلا bio وTeamMember صالحاً. ثم أضف عمداً أربع قيم غير صالحة في ملفات مؤقتة منفصلة أو أسطر معلّقة: دور غير معروف وdisplayName مفقود وjoinedAt مُعاد إسناده ومفتاح emial زائد. شغّل الفحص الصارم لكل حالة وسجّل رموز الأخطاء.",
          ),
        ],
        hints: [
          bi(
            "Optional properties use ?: and readonly properties keep their modifier in every interface that extends the base.",
            "تستخدم الخصائص الاختيارية ?: وتحتفظ خصائص readonly بمعدّلها في كل واجهة تمتد الأساس.",
          ),
          bi(
            "Run npx tsc --noEmit --strict file.ts after removing one comment at a time so each diagnostic is easy to attribute.",
            "شغّل npx tsc --noEmit --strict file.ts بعد إزالة تعليق واحد في كل مرة ليكون عزو كل تشخيص سهلاً.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type UserId = string;
type Role = "admin" | "member" | "guest";

interface Profile {
  id: UserId;
  displayName: string;
  bio?: string;
  readonly joinedAt: Date;
  role: Role;
}

interface TeamMember extends Profile {
  teamId: string;
}

const guest: Profile = {
  id: "u-1",
  displayName: "Alex",
  joinedAt: new Date("2026-01-10T09:00:00Z"),
  role: "guest",
};

const member: TeamMember = {
  ...guest,
  displayName: "Alex Hassan",
  role: "member",
  teamId: "team-7",
};

console.log(guest.displayName, guest.bio ?? "no bio"); // Alex no bio
console.log(member.teamId, member.role); // team-7 member

// Invalid cases to test one at a time:
// const badRole: Profile = { ...guest, role: "owner" };
// TS2322: Type '"owner"' is not assignable to type 'Role'.
// const missingName: Profile = { id: "u-2", joinedAt: new Date(), role: "guest" };
// TS2741: Property 'displayName' is missing ...
// guest.joinedAt = new Date();
// TS2540: Cannot assign to 'joinedAt' because it is a read-only property.
// const typo: Profile = { ...guest, emial: "a@b.com" };
// TS2353: Object literal may only specify known properties, and 'emial' does not exist in type 'Profile'.`,
        },
        expected: bi(
          "The valid file passes strict checking and prints Alex no bio, then team-7 member. Each commented invalid line produces its documented error code when uncommented.",
          "يمر الملف الصالح بالفحص الصارم ويطبع Alex no bio ثم team-7 member. وينتج كل سطر غير صالح معلّق رمز الخطأ الموثق عند إزالة التعليق.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict on the valid file (zero errors), then run node on it and confirm both printed lines match.",
          "شغّل npx tsc --noEmit --strict على الملف الصالح (صفر أخطاء) ثم شغّله بـ node وتأكد من مطابقة السطرين المطبوعين.",
        ),
      },
      {
        id: "choose-form",
        kind: "code",
        title: bi("Choose alias or interface for a feature and explain why", "اختر الاسم المستعار أو الواجهة لميزة واشرح السبب"),
        instructions: [
          bi(
            "Model a task feature with four declarations: a Priority union, a Task object, a TaskResult union of success and failure, and a TaskService contract with getTask(id) and saveTask(task). Use the right form for each and write a one-line reason in a comment.",
            "انمذج ميزة مهام بأربعة إعلانات: اتحاد Priority وكائن Task واتحاد TaskResult للنجاح والفشل وعقد TaskService فيه getTask(id) وsaveTask(task). استخدم الشكل الصحيح لكل منها واكتب سبباً من سطر واحد في تعليق.",
          ),
          bi(
            "Implement TaskService with a small InMemoryTaskService class, save one task, read it back by id and print the result. Then add a saveTask call with a missing title and confirm the compiler rejects it.",
            "نفّذ TaskService بصنف صغير InMemoryTaskService واحفظ مهمة واحدة واقرأها بالمعرف واطبع النتيجة. ثم أضف استدعاء saveTask بمهمة بلا title وتأكد من رفض المترجم له.",
          ),
        ],
        hints: [
          bi(
            "Unions of object shapes such as TaskResult must use type; object contracts implemented by classes such as TaskService work well as interfaces.",
            "اتحادات أشكال الكائنات مثل TaskResult يجب أن تستخدم type أما عقود الكائنات التي تنفذها الأصناف مثل TaskService فتناسبها الواجهات.",
          ),
          bi(
            "TaskService methods can return Task | null and TaskResult; make InMemoryTaskService implement every declared method.",
            "تستطيع دوال TaskService إعادة Task | null وTaskResult؛ واجعل InMemoryTaskService ينفّذ كل دالة معلنة.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `// Union -> type alias (interfaces cannot describe unions):
type Priority = "low" | "normal" | "high";

// Object contract implemented by a class -> interface:
interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: Priority;
  dueDate?: Date;
}

// Result union -> type alias:
type TaskResult =
  | { ok: true; task: Task }
  | { ok: false; error: string };

// Service contract -> interface:
interface TaskService {
  getTask(id: string): TaskResult;
  saveTask(task: Task): void;
}

class InMemoryTaskService implements TaskService {
  private readonly tasks = new Map<string, Task>();

  saveTask(task: Task): void {
    this.tasks.set(task.id, task);
  }

  getTask(id: string): TaskResult {
    const task = this.tasks.get(id);
    return task ? { ok: true, task } : { ok: false, error: "Task not found" };
  }
}

const service = new InMemoryTaskService();
service.saveTask({ id: "t1", title: "Learn interfaces", done: false, priority: "high" });
const found = service.getTask("t1");
console.log(found.ok ? found.task.title : found.error); // Learn interfaces
console.log(service.getTask("missing")); // { ok: false, error: 'Task not found' }

// Invalid call — must be rejected by the compiler:
// service.saveTask({ id: "t2", done: false, priority: "high" });
// TS2345: Argument of type '{ id: string; done: boolean; priority: "high"; }' is not assignable to parameter of type 'Task'. Property 'title' is missing.`,
        },
        expected: bi(
          "The strict check passes, the file prints Learn interfaces and the Task not found result, and the invalid saveTask call fails with a missing title error.",
          "يمر الفحص الصارم ويطبع الملف Learn interfaces ونتيجة Task not found ويفشل استدعاء saveTask غير الصالح بخطأ title مفقود.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict, run node on the file, then uncomment the invalid saveTask call and confirm the compiler rejects it instead of running.",
          "شغّل npx tsc --noEmit --strict ثم شغّل node على الملف ثم أزل تعليق استدعاء saveTask غير الصالح وتأكد من رفض المترجم له بدلاً من تشغيله.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking, the invalid inputs are demonstrated and you can explain each alias-versus-interface choice.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم وإظهار المدخلات غير الصالحة وقدرتك على شرح كل اختيار بين الاسم المستعار والواجهة.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-union-declaration",
        kind: "mcq",
        prompt: bi(
          "Which declaration correctly names a union of allowed status values?",
          "أي إعلان يسمّي بشكل صحيح اتحاد قيم الحالة المسموحة؟",
        ),
        options: [
          {
            text: bi(
              'type Status = "idle" | "loading" | "success" | "error";',
              'type Status = "idle" | "loading" | "success" | "error";',
            ),
            correct: true,
            feedback: bi(
              "Correct. Type aliases can name literal unions; interfaces only describe object shapes.",
              "صحيح. تُسمّي الأسماء المستعارة الاتحادات الحرفية أما الواجهات فتكتفي بأشكال الكائنات.",
            ),
          },
          {
            text: bi(
              'interface Status = "idle" | "loading" | "success" | "error";',
              'interface Status = "idle" | "loading" | "success" | "error";',
            ),
            feedback: bi(
              "Incorrect. interface is not valid syntax for a union alias.",
              "غير صحيح. لا تصلح interface كصياغة لاسم مستعار لاتحاد.",
            ),
          },
          {
            text: bi(
              "interface Status { idle: string; loading: string }",
              "interface Status { idle: string; loading: string }",
            ),
            feedback: bi(
              "Incorrect. That describes an object with two string properties, not a value that is one of four strings.",
              "غير صحيح. يصف ذلك كائناً بخاصيتين نصيتين لا قيمة هي واحدة من أربعة نصوص.",
            ),
          },
          {
            text: bi(
              "class Status implements \"idle\" | \"loading\"",
              "class Status implements \"idle\" | \"loading\"",
            ),
            feedback: bi(
              "Incorrect. A class cannot implement literal union types.",
              "غير صحيح. لا يستطيع الصنف تنفيذ أنواع الاتحادات الحرفية.",
            ),
          },
        ],
      },
      {
        id: "quiz-optional-readonly",
        kind: "mcq",
        prompt: bi(
          "Given interface Order { id: string; total: number; readonly createdAt: Date; note?: string }, which statement compiles under strict mode?",
          "بمعطى interface Order { id: string; total: number; readonly createdAt: Date; note?: string } أي عبارة تُترجم تحت الوضع الصارم؟",
        ),
        options: [
          {
            text: bi(
              "const o: Order = { id: \"o1\", total: 25, createdAt: new Date() }; o.note = \"Gift\";",
              "const o: Order = { id: \"o1\", total: 25, createdAt: new Date() }; o.note = \"Gift\";",
            ),
            correct: true,
            feedback: bi(
              "Correct. note is optional and writable, so constructing without it and assigning later both compile.",
              "صحيح. note اختيارية وقابلة للكتابة لذا يمر الإنشاء بدونها وإسنادها لاحقاً.",
            ),
          },
          {
            text: bi(
              "const o: Order = { id: \"o1\", total: 25, createdAt: new Date() }; o.createdAt = new Date();",
              "const o: Order = { id: \"o1\", total: 25, createdAt: new Date() }; o.createdAt = new Date();",
            ),
            feedback: bi(
              "Incorrect. createdAt is readonly, so assigning to it fails with TS2540.",
              "غير صحيح. createdAt للقراءة فقط لذا يفشل الإسناد إليها بـ TS2540.",
            ),
          },
          {
            text: bi(
              "const o: Order = { id: \"o1\", createdAt: new Date() };",
              "const o: Order = { id: \"o1\", createdAt: new Date() };",
            ),
            feedback: bi(
              "Incorrect. total is required and missing, so the compiler reports TS2741.",
              "غير صحيح. total مطلوبة ومفقودة لذا يبلّغ المترجم عن TS2741.",
            ),
          },
          {
            text: bi(
              "const o: Order = { id: \"o1\", total: 25, createdAt: new Date() }; o.note.length;",
              "const o: Order = { id: \"o1\", total: 25, createdAt: new Date() }; o.note.length;",
            ),
            feedback: bi(
              "Incorrect. Reading note without a guard is TS18048 because note is possibly undefined.",
              "غير صحيح. قراءة note دون حارس تعطي TS18048 لأن note قد تكون undefined.",
            ),
          },
        ],
      },
      {
        id: "quiz-excess",
        kind: "mcq",
        prompt: bi(
          "What does the compiler report for const o: Order = { id: \"o1\", total: 25, totl: 10, createdAt: new Date() };?",
          "بماذا يبلّغ المترجم عن const o: Order = { id: \"o1\", total: 25, totl: 10, createdAt: new Date() };؟",
        ),
        options: [
          {
            text: bi(
              "TS2353: Object literal may only specify known properties ('totl').",
              "TS2353: Object literal may only specify known properties ('totl').",
            ),
            correct: true,
            feedback: bi(
              "Correct. Fresh object literals get excess property checks that catch likely typos.",
              "صحيح. تحصل الكائنات الحرفية الجديدة على فحوص الخصائص الزائدة التي تكشف الأخطاء المطبعية المحتملة.",
            ),
          },
          {
            text: bi(
              "No error, because extra properties are always allowed.",
              "لا خطأ لأن الخصائص الزائدة مسموحة دائماً.",
            ),
            feedback: bi(
              "Incorrect. Excess properties are allowed through an existing variable, but a fresh literal triggers a check.",
              "غير صحيح. تُسمح الخصائص الزائدة عبر متغير موجود لكن الكائن الحرفي الجديد يفعّل فحصاً.",
            ),
          },
          {
            text: bi(
              "TS2540: Cannot assign to 'totl' because it is a read-only property.",
              "TS2540: Cannot assign to 'totl' because it is a read-only property.",
            ),
            feedback: bi(
              "Incorrect. TS2540 is for assigning to a readonly member, not for an unknown property.",
              "غير صحيح. TS2540 لإسناد عضو للقراءة فقط لا لخاصية غير معروفة.",
            ),
          },
          {
            text: bi(
              "TS18048: 'totl' is possibly 'undefined'.",
              "TS18048: 'totl' is possibly 'undefined'.",
            ),
            feedback: bi(
              "Incorrect. TS18048 is for possibly undefined values, not excess properties.",
              "غير صحيح. TS18048 للقيم التي قد تكون undefined لا للخصائص الزائدة.",
            ),
          },
        ],
      },
      {
        id: "quiz-interface-use",
        kind: "mcq",
        prompt: bi(
          "Which situation is the strongest reason to choose an interface over a type alias?",
          "أي حالة هي أقوى سبب لاختيار interface بدلاً من الاسم المستعار type؟",
        ),
        options: [
          {
            text: bi(
              "A public object contract that other interfaces will extend and classes will implement.",
              "عقد كائن عام ستوسّعه واجهات أخرى وتنفّذه أصناف.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Interfaces are designed for extensible object contracts and give clear extends/implements relationships.",
              "صحيح. صُممت الواجهات لعقود كائنات قابلة للتوسيع وتمنح علاقات extends/implements واضحة.",
            ),
          },
          {
            text: bi(
              "A union of three string literals for a status field.",
              "اتحاد من ثلاثة نصوص حرفية لحقل حالة.",
            ),
            feedback: bi(
              "Incorrect. Unions require a type alias; an interface cannot name them.",
              "غير صحيح. تتطلب الاتحادات اسماً مستعاراً للنوع ولا تستطيع الواجهة تسميتها.",
            ),
          },
          {
            text: bi(
              "A tuple for latitude and longitude coordinates.",
              "صف لإحداثيات خط العرض وخط الطول.",
            ),
            feedback: bi(
              "Incorrect. Tuples are named with type aliases such as type Coordinates = [number, number].",
              "غير صحيح. تُسمّى الصفوف بأسماء مستعارة مثل type Coordinates = [number, number].",
            ),
          },
          {
            text: bi(
              "A function type used for a callback prop.",
              "نوع دالة يُستخدم لخاصية استدعاء.",
            ),
            feedback: bi(
              "Incorrect. Function types are usually type aliases such as type OnSave = (id: string) => void; interfaces can only mimic them with a call signature.",
              "غير صحيح. أنواع الدوال عادةً أسماء مستعارة مثل type OnSave = (id: string) => void بينما تحاكيها الواجهات بتوقيع استدعاء فقط.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is the difference between a type alias and an interface, and when do you use each?",
          "ما الفرق بين الاسم المستعار للنوع والواجهة ومتى تستخدم كلاً منهما؟",
        ),
        answer: bi(
          "A type alias names any type with type Name = Type, including primitives, literal unions, tuples, function types, mapped or conditional types and object shapes. An interface declares an object contract with interface Name { ... }; it supports extends, implementation by classes and declaration merging, which makes it a good fit for extensible public contracts such as props, services and library APIs. For plain object shapes the two are structurally interchangeable, so choose the clearer intent and stay consistent. Use aliases for unions and compositions, interfaces for contracts that others extend or implement.",
          "يسمّي الاسم المستعار للنوع أي نوع بـ type Name = Type بما في ذلك الأساسيات واتحادات القيم الحرفية والصفوف وأنواع الدوال والأنواع المعيّنة أو الشرطية وأشكال الكائنات. أما الواجهة فتعلن عقد كائن بـ interface Name { ... } وتدعم extends والتنفيذ بواسطة الأصناف ودمج التصريحات مما يجعلها مناسبة للعقود العامة القابلة للتوسيع مثل الخصائص والخدمات وواجهات المكتبات. ولأشكال الكائنات العادية يكون الشكلان متبادلين بنيوياً فاختر النية الأوضح وابقَ متسقاً. استخدم الأسماء المستعارة للاتحادات والتركيبات والواجهات للعقود التي يوسّعها أو ينفّذها آخرون.",
        ),
      },
      {
        question: bi(
          "How do optional and readonly members behave under strict mode, and what errors do they catch?",
          "كيف يتصرف الأعضاء الاختيارية وأعضاء readonly تحت الوضع الصارم وما الأخطاء التي يكتشفانها؟",
        ),
        answer: bi(
          "An optional member declared with ? may be missing; under strictNullChecks its read type is T | undefined, so using it without narrowing fails with TS18048. A default or optional chain makes the absence explicit. A readonly member can be initialized in an object literal or constructor but cannot be reassigned afterwards; an assignment fails with TS2540. Together they catch missing-property assignments (TS2741), wrong value types (TS2322), excess properties in fresh object literals (TS2353) and mutation of protected identity or timestamp fields. They are compile-time checks only: data parsed from JSON or the network still needs runtime validation.",
          "قد يكون العضو الاختياري المعلن بـ ? غائباً؛ وتحت strictNullChecks يكون نوع قراءته T | undefined لذا يفشل استخدامه دون تضييق بـ TS18048. وتجعل القيمة الافتراضية أو التسلسل الاختياري الغياب صريحاً. أما العضو readonly فيمكن تهيئته في الكائن الحرفي أو الباني لكن لا يمكن إعادة إسناده بعد ذلك ويفشل الإسناد بـ TS2540. ويكتشفان معاً إسنادات الخاصية المفقودة (TS2741) وأنواع القيم الخاطئة (TS2322) والخصائص الزائدة في الكائنات الحرفية الجديدة (TS2353) وتعديل حقول الهوية أو الطابع الزمني المحمية. وهي فحوص وقت الترجمة فقط: فالبيانات المحللة من JSON أو الشبكة ما زالت تحتاج إلى تحقق وقت التشغيل.",
        ),
      },
    ],
    summary: [
      bi(
        "A type alias names any type: primitives, literal unions, tuples, functions, intersections and object shapes.",
        "يسمّي الاسم المستعار للنوع أي نوع: الأساسيات واتحادات القيم الحرفية والصفوف والدوال والتقاطعات وأشكال الكائنات.",
      ),
      bi(
        "An interface declares an object contract with optional, readonly and method members and supports extends, implements and declaration merging.",
        "تعلن الواجهة عقد كائن بأعضاء اختيارية وللقراءة فقط ودوال وتدعم extends وimplements ودمج التصريحات.",
      ),
      bi(
        "Use aliases for unions, tuples and function types, and interfaces for extensible object contracts that classes or other interfaces build on.",
        "استخدم الأسماء المستعارة للاتحادات والصفوف وأنواع الدوال والواجهات لعقود الكائنات القابلة للتوسيع التي تبني عليها الأصناف أو الواجهات الأخرى.",
      ),
      bi(
        "Optional members add undefined under strictNullChecks, readonly blocks reassignment and fresh literals get excess property checks; all of it is erased at runtime.",
        "تضيف الأعضاء الاختيارية القيمة undefined تحت strictNullChecks ويمنع readonly إعادة الإسناد وتحصل الكائنات الحرفية الجديدة على فحص الخصائص الزائدة وكل ذلك يُمحى وقت التشغيل.",
      ),
    ],
    mastery: [
      bi(
        "I can declare type aliases for unions, tuples, functions and object shapes, including optional and readonly fields.",
        "أستطيع إعلان أسماء مستعارة للاتحادات والصفوف والدوال وأشكال الكائنات بما فيها الحقول الاختيارية وللقراءة فقط.",
      ),
      bi(
        "I can declare interfaces, extend them and implement them in a class.",
        "أستطيع إعلان الواجهات وتوسيعها وتنفيذها في صنف.",
      ),
      bi(
        "I can choose between alias and interface and justify the choice.",
        "أستطيع الاختيار بين الاسم المستعار والواجهة وتبرير الاختيار.",
      ),
      bi(
        "I can run strict TypeScript checks and fix contract errors without any or @ts-ignore.",
        "أستطيع تشغيل فحوص TypeScript الصارمة وإصلاح أخطاء العقود دون any أو @ts-ignore.",
      ),
    ],
  },
};
