import { bi, type AuthoredLesson } from "../types";

export const valuesReferences: AuthoredLesson = {
  id: "m02-l37",
  moduleId: "m02",
  demo: "jsReferences",
  cover: "jsReferences",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Assigning a variable does not always copy a value. Primitives are copied like a handwritten note; objects and arrays are shared like a link to the same shared document.`,
      `إسناد متغير لا ينسخ القيمة دائماً. تُنسخ الأنواع الأولية كملاحظة مكتوبة بخط اليد؛ أما الكائنات والمصفوفات فتُشارك كرابط إلى المستند المشترك نفسه.`,
    ),
    why: bi(
      `React and React Native decide whether to re-render by comparing references. Editing an array in place with push keeps the same reference, so state may not update. Conversely, accidentally changing an object through one variable silently changes every other variable pointing to it.`,
      `يقرر React وReact Native إعادة العرض بمقارنة المراجع. تعديل مصفوفة في مكانها عبر push يبقي المرجع نفسه فلا تتحدث الحالة. وبالمقابل فإن تغيير كائن بالخطأ عبر متغير يغيّر بصمت كل متغير آخر يشير إليه.`,
    ),
    useCases: [
      { title: bi("React state updates", "تحديثات حالة React"), detail: bi("Create a new array or object (spread/map/filter) so React sees a new reference.", "أنشئ مصفوفة أو كائناً جديداً (spread/map/filter) ليرى React مرجعاً جديداً.") },
      { title: bi("Avoiding accidental mutation", "تجنب التعديل العرضي"), detail: bi("Copy props or cached data before sorting or editing them.", "انسخ الخصائص أو البيانات المخزنة قبل فرزها أو تعديلها.") },
      { title: bi("Shallow vs deep copies", "النسخ السطحي مقابل العميق"), detail: bi("Spread copies top-level properties only; nested objects are still shared.", "ينسخ spread الخصائص العليا فقط؛ وتبقى الكائنات المتداخلة مشتركة.") },
    ],
    prerequisites: [
      bi("You know primitive types and objects.", "تعرف الأنواع الأولية والكائنات."),
      bi("You can use spread syntax in arrays and objects.", "تستطيع استخدام صيغة النشر في المصفوفات والكائنات."),
    ],
    objectives: [
      bi("Explain value assignment for primitives versus reference assignment for objects.", "اشرح إسناد القيمة للأنواع الأولية مقابل إسناد المرجع للكائنات."),
      bi("Predict aliasing bugs when two variables share an object.", "توقّع أخطاء التسمية المستعارة عندما يشترك متغيران في كائن."),
      bi("Create immutable updates with spread, map, filter and nested copies.", "أنشئ تحديثات غير قابلة للتغيير عبر spread وmap وfilter والنسخ المتداخل."),
    ],
    outcomes: [
      bi("You can explain why changing b also changes a after const b = a for an object.", "تستطيع شرح سبب تغيّر a أيضاً عند تغيير b بعد const b = a لكائن."),
      bi("You can update React-style state arrays and objects without mutation.", "تستطيع تحديث مصفوفات وكائنات الحالة بأسلوب React دون تعديل مباشر."),
      bi("You can identify when a shallow copy still shares nested data.", "تستطيع تحديد متى يظل النسخ السطحي يشارك البيانات المتداخلة."),
    ],
  },
  concept: {
    intro: bi(
      `JavaScript has value types (the primitives) and reference types (objects, arrays, functions, dates). Assigning a primitive copies the value. Assigning an object copies only the reference to the same underlying object in memory.`,
      `تملك JavaScript أنواع قيمة (الأنواع الأولية) وأنواع مرجع (الكائنات والمصفوفات والدوال والتواريخ). إسناد نوع أولي ينسخ القيمة. أما إسناد كائن فينسخ المرجع فقط إلى الكائن الأساسي نفسه في الذاكرة.`,
    ),
    sections: [
      {
        id: "values-refs",
        heading: bi("Copied values versus shared references", "قيم منسوخة مقابل مراجع مشتركة"),
        body: [
          bi(
            `With let a = 5; let b = a; changing b = 6 leaves a as 5 because each variable holds its own copy of the primitive. With const first = { count: 0 }; const second = first; both variables point to one object, so second.count = 1 also makes first.count 1.`,
            `مع let a = 5; let b = a; فإن تغيير b = 6 يبقي a تساوي 5 لأن كل متغير يحمل نسخته من النوع الأولي. أما مع const first = { count: 0 }; const second = first; فيشير المتغيران إلى كائن واحد لذا فإن second.count = 1 يجعل first.count تساوي 1 أيضاً.`,
          ),
          bi(
            `Equality follows the same rule. Primitives compare by value (5 === 5 is true). Objects compare by reference: { count: 0 } === { count: 0 } is false because those are two different objects, even with identical contents.`,
            `تتبع المساواة القاعدة نفسها. تُقارن الأنواع الأولية بالقيمة (5 === 5 صحيحة). أما الكائنات فتُقارن بالمرجع: { count: 0 } === { count: 0 } خاطئة لأنهما كائنان مختلفان رغم تطابق المحتوى.`,
          ),
        ],
        code: [
          {
            label: "Value vs reference",
            language: "ts",
            code: `let a = 5;
let b = a;
b = 6;
console.log(a, b); // 5 6

const first = { count: 0 };
const second = first;
second.count = 1;
console.log(first.count, second.count); // 1 1
console.log(first === second);           // true
console.log({ count: 0 } === { count: 0 }); // false`,
          },
        ],
        terms: [
          { term: "reference", definition: bi("A value that points to an object in memory rather than containing its data directly.", "قيمة تشير إلى كائن في الذاكرة بدلاً من احتواء بياناته مباشرة.") },
          { term: "mutation", definition: bi("Changing an existing object or array in place, such as push or obj.x = 1.", "تغيير كائن أو مصفوفة موجودة في مكانها مثل push أو obj.x = 1.") },
          { term: "immutable update", definition: bi("Producing a new object/array with the changes while leaving the original untouched.", "إنتاج كائن/مصفوفة جديدة بالتغييرات مع ترك الأصل دون مساس.") },
        ],
      },
      {
        id: "const-mutation",
        heading: bi("const prevents reassignment, not mutation", "const تمنع إعادة الإسناد لا التعديل"),
        body: [
          bi(
            `const freezes the binding, not the object. You cannot write cart = anotherCart, but you can write cart.items.push(item) or cart.total = 0. That is why const alone does not make your state immutable.`,
            `تجمّد const الارتباط لا الكائن. لا يمكنك كتابة cart = anotherCart لكن يمكنك كتابة cart.items.push(item) أو cart.total = 0. لهذا لا تجعل const وحدها حالتك غير قابلة للتغيير.`,
          ),
          bi(
            `To update immutably, produce a new container. For arrays use spread to add, filter to remove and map to change one item. For objects use spread to override specific keys. Avoid mutating methods such as push, splice, sort and reverse on shared or state arrays.`,
            `للتحديث دون تعديل أنتج حاوية جديدة. للمصفوفات استخدم spread للإضافة وfilter للحذف وmap لتغيير عنصر واحد. وللكائنات استخدم spread لتجاوز مفاتيح محددة. وتجنّب الدوال المعدِّلة مثل push وsplice وsort وreverse على المصفوفات المشتركة أو مصفوفات الحالة.`,
          ),
        ],
        code: [
          {
            label: "Immutable array and object updates",
            language: "ts",
            code: `const cart = { items: ["Tea"], total: 25 };
// cart = { ... }  // TypeError: assignment to constant
cart.total = 30;   // legal but mutates shared object

const added = { ...cart, items: [...cart.items, "Cup"], total: cart.total + 40 };
// cart is unchanged; added is a new object

const tasks = [
  { id: 1, title: "Read", done: false },
  { id: 2, title: "Write", done: false },
];
const toggled = tasks.map((task) =>
  task.id === 2 ? { ...task, done: true } : task,
);
// tasks unchanged; toggled has a new array and a new second task object`,
          },
        ],
        callout: { tone: "warning", title: bi("const does not mean immutable", "const لا تعني غير قابل للتغيير"), body: bi("Use const to prevent reassigning the variable. Use spreading or copying to prevent mutating the object itself.", "استخدم const لمنع إعادة إسناد المتغير. واستخدم النشر أو النسخ لمنع تعديل الكائن نفسه.") },
      },
      {
        id: "shallow-deep",
        heading: bi("Shallow copies still share nested objects", "النسخ السطحي يشارك الكائنات المتداخلة"),
        body: [
          bi(
            `The spread operator copies an array or object one level deep. Nested arrays and objects are copied as references. Editing a nested item through the copy therefore still changes the original.`,
            `ينسخ عامل النشر مصفوفة أو كائناً لمستوى واحد. أما المصفوفات والكائنات المتداخلة فتُنسخ كمراجع. لذا فإن تعديل عنصر متداخل عبر النسخة ما زال يغيّر الأصل.`,
          ),
          bi(
            `When you change one nested value, copy that nested path too: { ...user, address: { ...user.address, city: "Cairo" } }. For truly deep copies of plain data, structuredClone(value) is available in modern runtimes; it is not for functions, DOM nodes or class instances.`,
            `عند تغيير قيمة متداخلة واحدة انسخ ذلك المسار المتداخل أيضاً: { ...user, address: { ...user.address, city: "Cairo" } }. وللنسخ العميق حقاً للبيانات العادية يتوفر structuredClone(value) في بيئات التشغيل الحديثة؛ وهو ليس للدوال أو عقد DOM أو نسخ الأصناف.`,
          ),
        ],
        code: [
          {
            label: "Shallow versus nested copy",
            language: "ts",
            code: `const user = { name: "Alex", address: { city: "Cairo" } };
const shallow = { ...user };
shallow.address.city = "Giza";
console.log(user.address.city); // "Giza" — nested object shared

const fixed = { ...user, address: { ...user.address, city: "Cairo" } };
fixed.address.city = "Alexandria";
console.log(user.address.city); // still "Giza"
console.log(fixed.address.city); // "Alexandria"`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Photocopies versus shared house keys", "نسخ ورقية مقابل مفاتيح منزل مشتركة"),
      body: bi(
        `A primitive is a photocopy: writing on your copy never changes mine. An object variable is a key to a shared house: copying the variable duplicates the key, not the house. Any key holder can rearrange the furniture. To get a private house, build a new one (copy).`,
        `النوع الأولي نسخة ورقية: الكتابة على نسختك لا تغيّر نسختي. أما متغير الكائن فمفتاح لمنزل مشترك: نسخ المتغير ينسخ المفتاح لا المنزل. وأي حامل مفتاح يمكنه إعادة ترتيب الأثاث. وللحصول على منزل خاص ابنِ منزلاً جديداً (انسخ).`,
      ),
    },
    check: {
      prompt: bi("What does this print?", "ماذا تطبع هذه القطعة؟"),
      code: { label: "Console", language: "ts", code: `const a = { n: 1 };\nconst b = a;\nb.n = 2;\nconsole.log(a.n);` },
      options: [
        { text: bi("2", "2"), correct: true, feedback: bi("Correct. a and b reference the same object.", "صحيح. يشير a وb إلى الكائن نفسه.") },
        { text: bi("1", "1"), feedback: bi("Incorrect. b is not a copy; it is another reference to a's object.", "غير صحيح. b ليست نسخة بل مرجع آخر إلى كائن a.") },
        { text: bi("undefined", "undefined"), feedback: bi("Incorrect. The n property exists and was changed to 2.", "غير صحيح. الخاصية n موجودة وتغيّرت إلى 2.") },
        { text: bi("NaN", "NaN"), feedback: bi("Incorrect. No numeric conversion happens here.", "غير صحيح. لا يحدث تحويل رقمي هنا.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the reference lab on the right while reading, then reproduce both examples in Node.js.", "استخدم مختبر المراجع على اليمين أثناء القراءة ثم أعد إنتاج المثالين في Node.js."),
    steps: [
      { id: "alias", title: bi("Reproduce an aliasing mutation", "أعد إنتاج تعديل عبر اسم مستعار"), goal: bi("Observe one object changed through two variables.", "لاحظ كائناً واحداً يتغير عبر متغيرين."), explanation: [bi("Create profile, assign copy = profile, change copy.address.city, then print profile's city. Confirm === returns true because both names point to one object.", "أنشئ profile وأسند copy = profile وغيّر copy.address.city ثم اطبع مدينة profile. وتأكد أن === تعيد true لأن الاسمين يشيران إلى كائن واحد.")], code: [{ label: "Node.js", language: "ts", code: `const profile = { name: "Alex", address: { city: "Cairo" } };
const alias = profile;
alias.address.city = "Giza";
console.log(profile.address.city); // "Giza"
console.log(profile === alias);    // true` }], expected: bi("Both names show Giza and strict equality is true.", "يظهر الاسمين مدينة Giza والمساواة الصارمة true."), verify: bi("Contrast with let x = 5; let y = x; y = 6; where x stays 5.", "قارن مع let x = 5; let y = x; y = 6; حيث تبقى x تساوي 5.") },
      { id: "copy", title: bi("Copy objects and arrays immutably", "انسخ الكائنات والمصفوفات دون تعديل"), goal: bi("Update state-shaped data by producing new containers.", "حدّث بيانات بشكل الحالة بإنتاج حاويات جديدة."), explanation: [bi("Given a list of tasks, mark one task done with map and object spread. Add a new task with array spread. Then sort a copy with [...items].sort() and show the original order is unchanged.", "بالنظر إلى قائمة مهام علّم مهمة واحدة كمنجزة عبر map ونشر الكائن. وأضف مهمة جديدة بنشر المصفوفة. ثم رتّب نسخة بـ [...items].sort() وأظهر أن الترتيب الأصلي لم يتغير.")], code: [{ label: "Node.js", language: "ts", code: `const tasks = [{ id: 1, title: "Read", done: false }, { id: 2, title: "Write", done: false }];
const next = tasks.map((task) => task.id === 2 ? { ...task, done: true } : task);
console.log(next[1].done, tasks[1].done); // true false
console.log(tasks === next); // false
const nums = [3, 1, 2];
const sorted = [...nums].sort((a, b) => a - b);
console.log(nums, sorted); // [3, 1, 2] [1, 2, 3]` }], expected: bi("next is changed while tasks remains untouched, and sorted is a separate array.", "تتغير next بينما تبقى tasks دون مساس وsorted مصفوفة منفصلة."), verify: bi("Confirm tasks === next is false and the original order is preserved.", "تأكد أن tasks === next خاطئة وأن الترتيب الأصلي محفوظ.") },
      { id: "nested", title: bi("Copy a nested path", "انسخ مساراً متداخلاً"), goal: bi("Avoid mutating shared nested data with shallow copies.", "تجنّب تعديل البيانات المتداخلة المشتركة بالنسخ السطحي."), explanation: [bi("Copy a user shallowly and change address.city; observe the original changes. Then copy the nested address too and verify the original city survives. Optionally test structuredClone.", "انسخ مستخدماً نسخاً سطحياً وغيّر address.city ولاحظ تغير الأصل. ثم انسخ العنوان المتداخل أيضاً وتأكد من بقاء المدينة الأصلية. واختبر structuredClone اختيارياً.")], code: [{ label: "Node.js", language: "ts", code: `const user = { name: "Alex", address: { city: "Cairo" } };
const fixed = { ...user, address: { ...user.address, city: "Alexandria" } };
console.log(user.address.city, fixed.address.city); // Cairo Alexandria

const deep = structuredClone(user);
deep.address.city = "Dubai";
console.log(user.address.city, deep.address.city); // Cairo Dubai` }], expected: bi("Original and copy keep independent cities at every level.", "يحتفظ الأصل والنسخة بمدينتين مستقلتين في كل مستوى."), verify: bi("Explain why the first shallow copy shared address.", "اشرح لماذا شاركت النسخة السطحية الأولى العنوان.") },
    ],
    finalResult: bi("You can distinguish copied primitives from shared object references and update arrays/objects by creating new references.", "تستطيع التمييز بين الأنواع الأولية المنسوخة ومراجع الكائنات المشتركة وتحديث المصفوفات والكائنات بإنشاء مراجع جديدة."),
  },
  pitfalls: {
    intro: bi("Mutation bugs are often invisible in a single test and appear later when another part of the app changes the same object.", "غالباً لا تظهر أخطاء التعديل في اختبار واحد وتظهر لاحقاً عندما يغيّر جزء آخر من التطبيق الكائن نفسه."),
    items: [
      { id: "push-state", title: bi("Mutating a state array with push or splice", "تعديل مصفوفة الحالة بـ push أو splice"), wrong: { label: "Bug", language: "ts", code: `items.push(newItem);\nsetItems(items); // same array reference — React may skip re-render` }, why: bi("push changes the existing array and returns its length. React compares the previous and next state by reference, sees the same array and may not re-render.", "يغيّر push المصفوفة الموجودة ويعيد طولها. يقارن React الحالة السابقة والجديدة بالمرجع فيرى المصفوفة نفسها وقد لا يعيد العرض."), error: "List does not update after adding an item.", fix: { label: "Fix", language: "ts", code: `setItems((prev) => [...prev, newItem]);` }, fixExplanation: bi("Create a new array with spread so React receives a new reference.", "أنشئ مصفوفة جديدة بـ spread ليتلقى React مرجعاً جديداً.") },
      { id: "shallow-nested", title: bi("Expecting a shallow copy to clone nested data", "توقع أن النسخ السطحي ينسخ البيانات المتداخلة"), wrong: { label: "Bug", language: "ts", code: `const copy = { ...user };\ncopy.address.city = "Giza";\n// user.address.city is now "Giza" too` }, why: bi("Spread copies top-level properties only; the address property still references the same nested object.", "ينسخ spread الخصائص العليا فقط؛ وخاصية address ما زالت تشير إلى الكائن المتداخل نفسه."), error: "Editing the copy unexpectedly changes the original user.", fix: { label: "Fix", language: "ts", code: `const copy = { ...user, address: { ...user.address, city: "Giza" } };` }, fixExplanation: bi("Copy each nested object along the path you modify, or use structuredClone for plain data.", "انسخ كل كائن متداخل في المسار الذي تعدّله أو استخدم structuredClone للبيانات العادية.") },
      { id: "object-eq", title: bi("Comparing objects with === after copying", "مقارنة الكائنات بـ === بعد النسخ"), wrong: { label: "Bug", language: "ts", code: `const a = { id: 1 };\nconst b = { id: 1 };\nif (a === b) { /* never runs */ }` }, why: bi("=== asks whether both sides reference the same object, not whether their properties match. Two separate literals are different objects.", "تسأل === هل يشير الطرفان إلى الكائن نفسه لا هل تتطابق خصائصهما. والكائنان الحرفيان المنفصلان كائنان مختلفان."), error: "Equality check for identical-looking objects is false.", fix: { label: "Fix", language: "ts", code: `if (a.id === b.id) { /* compare primitive fields */ }` }, fixExplanation: bi("Compare primitive identity fields, or write an explicit equality function for your data model.", "قارن حقول الهوية الأولية أو اكتب دالة مساواة صريحة لنموذج بياناتك.") },
    ],
  },
  practice: {
    intro: bi("Run these snippets in Node.js and keep the outputs as evidence.", "شغّل هذه القطع في Node.js واحفظ المخرجات كدليل."),
    tasks: [
      { id: "value-vs-ref", kind: "code", title: bi("Prove value and reference behavior", "أثبت سلوك القيمة والمرجع"), instructions: [bi("Write one example with a number and one with an object where assigning b = a and changing b gives different results for a. Print both values and the === result for the object.", "اكتب مثالاً برقم وآخر بكائن حيث إسناد b = a وتغيير b يعطي نتائج مختلفة لـ a. واطبع القيمتين ونتيجة === للكائن."), bi("Add an array copied with spread; push into the copy and show the original length.", "وأضف مصفوفة منسوخة بـ spread؛ واستخدم push في النسخة وأظهر طول الأصل.")], hints: [bi("Primitive assignment copies the value; object assignment copies the reference.", "إسناد النوع الأولي ينسخ القيمة وإسناد الكائن ينسخ المرجع."), bi("Spread creates a new outer array, so push on the copy does not change the original length.", "ينشئ spread مصفوفة خارجية جديدة لذا لا يغيّر push في النسخة طول الأصل.")], solution: { label: "Reference", language: "ts", code: `let x = 1;
let y = x;
y = 2;
console.log(x, y); // 1 2

const objA = { n: 1 };
const objB = objA;
objB.n = 2;
console.log(objA.n, objA === objB); // 2 true

const arrA = [1];
const arrB = [...arrA];
arrB.push(2);
console.log(arrA.length, arrB.length); // 1 2` }, expected: bi("1 2; 2 true; 1 2 — with a one-sentence explanation for each.", "1 2؛ 2 true؛ 1 2 — مع جملة شرح لكل حالة."), verify: bi("Every printed output matches your prediction and explanation.", "كل مخرج مطبوع يطابق توقعك وشرحك.") },
      {
        id: "immutable-state",
        kind: "code",
        title: bi("Write immutable state updaters", "اكتب محدّثات حالة غير معدِّلة"),
        instructions: [
          bi("Write addTask(tasks, task) returning a new array with task appended, toggleTask(tasks, id) returning a new array where only that task's done flips, and removeTask(tasks, id) returning a new array without it.", "اكتب addTask(tasks, task) تعيد مصفوفة جديدة بإضافة task وtoggleTask(tasks, id) تعيد مصفوفة جديدة ينقلب فيها done للمهمة المحددة فقط وremoveTask(tasks, id) تعيد مصفوفة جديدة دونها."),
          bi("Call all three on an original list, print the original and results, and confirm the original is unchanged after every call.", "استدعِ الثلاثة على قائمة أصلية واطبع الأصل والنتائج وتأكد من أن الأصل لم يتغير بعد كل استدعاء."),
        ],
        hints: [
          bi("addTask: [...tasks, task]. removeTask: tasks.filter((t) => t.id !== id).", "addTask: [...tasks, task]. وremoveTask: tasks.filter((t) => t.id !== id)."),
          bi("toggleTask: tasks.map((t) => t.id === id ? { ...t, done: !t.done } : t).", "toggleTask: استخدم tasks.map((t) => t.id === id ? { ...t, done: !t.done } : t)."),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type Task = { id: number; title: string; done: boolean };
const addTask = (tasks: Task[], task: Task): Task[] => [...tasks, task];
const toggleTask = (tasks: Task[], id: number): Task[] =>
  tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
const removeTask = (tasks: Task[], id: number): Task[] =>
  tasks.filter((task) => task.id !== id);

let tasks: Task[] = [{ id: 1, title: "Read", done: false }];
const added = addTask(tasks, { id: 2, title: "Write", done: false });
const toggled = toggleTask(added, 2);
const removed = removeTask(toggled, 1);
console.log(tasks.length, added.length, toggled[1].done, removed.length); // 1 2 true 1` }, expected: bi("1 2 true 1 and the original tasks array still has one unfinished task.", "1 2 true 1 وما زالت مصفوفة tasks الأصلية فيها مهمة واحدة غير منجزة."), verify: bi("Check no original task or array is mutated after each call.", "تحقق من عدم تعديل أي مهمة أو مصفوفة أصلية بعد كل استدعاء.") },
    ],
    rubricIntro: bi("Tick the rubric after running both tasks and explaining why each update creates a new reference.", "حدّد معايير بعد تشغيل المهمتين وشرح سبب إنشاء كل تحديث لمرجع جديد."),
  },
  review: {
    quiz: [
      { id: "quiz-shallow", kind: "output-prediction", prompt: bi("What does this print?", "ماذا تطبع هذه القطعة؟"), code: { label: "Console", language: "ts", code: `const a = { inner: { n: 1 } };\nconst b = { ...a };\nb.inner.n = 9;\nconsole.log(a.inner.n);` }, options: [{ text: bi("9", "9"), correct: true, feedback: bi("Correct. Shallow spread shares the nested inner object.", "صحيح. يشارك النشر السطحي الكائن المتداخل inner.") }, { text: bi("1", "1"), feedback: bi("Incorrect. Spread does not deep-clone nested objects.", "غير صحيح. لا ينسخ spread الكائنات المتداخلة نسخاً عميقاً.") }, { text: bi("undefined", "undefined"), feedback: bi("Incorrect. The property exists and holds the shared object.", "غير صحيح. الخاصية موجودة وتحتوي الكائن المشترك.") }, { text: bi("TypeError", "TypeError"), feedback: bi("Incorrect. The copy is a valid object and inner is mutable.", "غير صحيح. النسخة كائن صالح وinner قابل للتعديل.") }] },
      { id: "quiz-const", kind: "mcq", prompt: bi("Which statement about const is true?", "أي عبارة عن const صحيحة؟"), options: [{ text: bi("It prevents reassigning the variable but does not prevent mutating an object it points to.", "تمنع إعادة إسناد المتغير لكنها لا تمنع تعديل الكائن الذي يشير إليه."), correct: true, feedback: bi("Correct. const binds the name, not the object's contents.", "صحيح. تربط const الاسم لا محتويات الكائن.") }, { text: bi("It makes arrays and objects immutable automatically.", "تجعل المصفوفات والكائنات غير قابلة للتغيير تلقائياً."), feedback: bi("Incorrect. Object.freeze or immutable updates are needed for that.", "غير صحيح. يلزم Object.freeze أو تحديثات غير معدِّلة لذلك.") }, { text: bi("It copies the object when assigning.", "تنسخ الكائن عند الإسناد."), feedback: bi("Incorrect. Assignment still copies the reference.", "غير صحيح. الإسناد ما زال ينسخ المرجع.") }, { text: bi("It only works for numbers.", "تعمل للأرقام فقط."), feedback: bi("Incorrect. const can bind any value type.", "غير صحيح. يمكن لـ const ربط أي نوع قيمة.") }] },
      { id: "quiz-immutable", kind: "mcq", prompt: bi("Which update correctly adds an item to React state array items without mutation?", "أي تحديث يضيف عنصراً إلى مصفوفة الحالة items في React دون تعديل مباشر؟"), options: [{ text: bi("setItems((prev) => [...prev, item])", "setItems((prev) => [...prev, item])"), correct: true, feedback: bi("Correct. Spread creates a new array reference.", "صحيح. ينشئ spread مرجع مصفوفة جديداً.") }, { text: bi("items.push(item); setItems(items);", "items.push(item); setItems(items);"), feedback: bi("Incorrect. push mutates the same array and passes the same reference.", "غير صحيح. يعدّل push المصفوفة نفسها ويمرّر المرجع نفسه.") }, { text: bi("items[items.length] = item; setItems(items);", "items[items.length] = item; setItems(items);"), feedback: bi("Incorrect. That still mutates the existing array.", "غير صحيح. هذا ما زال يعدّل المصفوفة الموجودة.") }, { text: bi("setItems(items);", "setItems(items);"), feedback: bi("Incorrect. Passing the same reference does not add anything and may skip rendering.", "غير صحيح. تمرير المرجع نفسه لا يضيف شيئاً وقد يتجاهل إعادة العرض.") }] },
    ],
    interview: [
      { question: bi("Explain the difference between primitive assignment and object assignment with an example.", "اشرح الفرق بين إسناد النوع الأولي وإسناد الكائن بمثال."), answer: bi("Assigning a primitive copies the value, so changing the copy does not affect the original. Assigning an object copies only the reference to the same object in memory, so mutating a property through either variable is visible through both. Equality mirrors this: primitives compare by value, objects compare by reference identity.", "إسناد النوع الأولي ينسخ القيمة فتغيير النسخة لا يؤثر في الأصل. أما إسناد الكائن فينسخ المرجع فقط للكائن نفسه في الذاكرة فتعديل خاصية عبر أي متغير يظهر عبر كليهما. وتعكس المساواة ذلك: تُقارن الأنواع الأولية بالقيمة والكائنات بهوية المرجع.") },
      { question: bi("Why does React state need immutable updates, and how do you update a nested object?", "لماذا تحتاج حالة React تحديثات غير معدِّلة وكيف تحدّث كائناً متداخلاً؟"), answer: bi("React uses Object.is-style reference comparison to decide whether state changed. Mutating an existing array or object keeps the same reference, so React can skip re-rendering. Immutable updates create new arrays/objects with methods like spread, map, filter and slice. For a nested object, copy every level along the path, e.g. { ...user, address: { ...user.address, city: 'Giza' } }, or use structuredClone when appropriate.", "يستخدم React مقارنة المراجع بأسلوب Object.is ليقرر هل تغيرت الحالة. تعديل مصفوفة أو كائن موجود يبقي المرجع نفسه فقد يتجاهل React إعادة العرض. والتحديثات غير المعدِّلة تنشئ مصفوفات/كائنات جديدة بـ spread وmap وfilter وslice. وللكائن المتداخل انسخ كل مستوى في المسار مثل { ...user, address: { ...user.address, city: 'Giza' } } أو استخدم structuredClone عند المناسبة.") },
    ],
    summary: [
      bi("Primitives copy by value; objects, arrays and functions copy by reference.", "تُنسخ الأنواع الأولية بالقيمة؛ وتُنسخ الكائنات والمصفوفات والدوال بالمرجع."),
      bi("const prevents reassigning a variable but does not prevent mutating the object.", "تمنع const إعادة إسناد المتغير لكنها لا تمنع تعديل الكائن."),
      bi("Spread makes shallow copies; nested objects still need their own copies along the changed path.", "ينشئ spread نسخاً سطحية؛ وتحتاج الكائنات المتداخلة نسخاً خاصة بها في المسار المتغير."),
      bi("React state updates should create new references with spread/map/filter/slice instead of push, splice or direct assignment.", "يجب أن تنشئ تحديثات حالة React مراجع جديدة بـ spread/map/filter/slice بدلاً من push أو splice أو الإسناد المباشر."),
    ],
    mastery: [
      bi("I can predict aliasing results for primitive and object assignments.", "أستطيع توقع نتائج التسمية المستعارة لإسناد الأنواع الأولية والكائنات."),
      bi("I can explain why const does not make an object immutable.", "أستطيع شرح سبب عدم جعل const للكائن غير قابل للتغيير."),
      bi("I can write add, toggle and remove array updates without mutating the original.", "أستطيع كتابة تحديثات إضافة وقلب وحذف للمصفوفة دون تعديل الأصل."),
      bi("I can copy a nested object path and explain shallow versus deep copies.", "أستطيع نسخ مسار كائن متداخل وشرح النسخ السطحي مقابل العميق."),
    ],
  },
};
