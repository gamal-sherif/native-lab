import { bi, type AuthoredLesson } from "../types";

export const setsMaps: AuthoredLesson = {
  id: "m02-v3-04",
  moduleId: "m02",
  demo: "jsSetsMaps",
  cover: "jsSetsMaps",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Arrays and plain objects cover most data, but two built-in collections solve two recurring problems cleanly: Set stores unique values with fast membership checks, and Map stores key-value pairs where keys can be any type and insertion order is preserved.`,
      `تغطي المصفوفات والكائنات العادية معظم البيانات، لكن مجموعتين مدمجتين تحلان مشكلتين متكررتين بنظافة: تحفظ Set قيماً فريدة مع فحص سريع للعضوية، ويحفظ Map أزواج مفتاح وقيمة حيث يمكن أن يكون المفتاح أي نوع ويُحفظ ترتيب الإدخال.`,
    ),
    why: bi(
      `Deduplicating IDs and looking up records by ID are everyday tasks. Doing them with nested array searches is slow and easy to get wrong, while plain objects coerce every key to a string so numbers and objects collide unexpectedly. Set and Map give predictable key identity, a size property and clear methods, and they integrate with spread and React state updates when you copy them immutably.`,
      `إزالة تكرار المعرفات والبحث عن السجلات بالمعرف مهام يومية. وفعل ذلك ببحث متداخل في المصفوفات بطيء وسهل الخطأ بينما تحوّل الكائنات العادية كل مفتاح إلى نص فتتصادم الأعداد والكائنات بشكل غير متوقع. وتمنح Set وMap هوية مفاتيح متوقعة وخاصية size ودوالاً واضحة وتتكامل مع النشر وتحديثات حالة React عند نسخها دون تعديل.`,
    ),
    useCases: [
      {
        title: bi("Deduplicating values", "إزالة تكرار القيم"),
        detail: bi(
          "Turn a list of tag names or IDs into unique values while preserving first-seen order with [...new Set(values)].",
          "حوّل قائمة أسماء وسوم أو معرفات إلى قيم فريدة مع الحفاظ على ترتيب أول ظهور عبر [...new Set(values)].",
        ),
      },
      {
        title: bi("Fast membership checks", "فحوص عضوية سريعة"),
        detail: bi(
          "Track selected rows, blocked IDs or seen keys in a Set and test them with has instead of includes on every render.",
          "تتبّع الصفوف المحددة أو المعرفات المحظورة أو المفاتيح المرئية في Set واختبرها بـ has بدلاً من includes في كل عرض.",
        ),
      },
      {
        title: bi("Indexing records by ID", "فهرسة السجلات بالمعرف"),
        detail: bi(
          "Convert an array of records into a Map from id to record so repeated lookups are direct instead of scanning the array each time.",
          "حوّل مصفوفة سجلات إلى Map من المعرف إلى السجل ليصبح البحث المتكرر مباشراً بدلاً من مسح المصفوفة كل مرة.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can create arrays and objects, iterate with for...of and use spread syntax.",
        "تستطيع إنشاء المصفوفات والكائنات والمرور عليها بـ for...of واستخدام صيغة النشر.",
      ),
      bi(
        "You understand that objects are compared by reference while primitive values are compared by value.",
        "تفهم أن الكائنات تُقارن بالمرجع بينما تُقارن القيم الأولية بالقيمة.",
      ),
    ],
    objectives: [
      bi(
        "Create Sets and Maps from iterables and use add, has, delete, size, get and set correctly.",
        "أنشئ مجموعات Set وخرائط Map من كائنات قابلة للتكرار واستخدم add وhas وdelete وsize وget وset بشكل صحيح.",
      ),
      bi(
        "Explain Set and Map key identity, insertion order and how they differ from arrays and plain objects.",
        "اشرح هوية مفاتيح Set وMap وترتيب الإدخال وكيف تختلفان عن المصفوفات والكائنات العادية.",
      ),
      bi(
        "Deduplicate IDs, index records by ID and update Set/Map state immutably in app code.",
        "أزل تكرار المعرفات وافهرس السجلات بالمعرف وحدّث حالة Set/Map دون تعديل مباشر في كود التطبيق.",
      ),
    ],
    outcomes: [
      bi(
        "You can turn any ID list into unique IDs in first-seen order with a Set.",
        "تستطيع تحويل أي قائمة معرفات إلى معرفات فريدة بترتيب أول ظهور باستخدام Set.",
      ),
      bi(
        "You can build a Map index from records and distinguish a missing key from a stored falsy value.",
        "تستطيع بناء فهرس Map من السجلات والتمييز بين مفتاح مفقود وقيمة مخزّنة خاطئة منطقياً.",
      ),
      bi(
        "You can update a Set or Map stored in React state by creating a new copy first.",
        "تستطيع تحديث Set أو Map مخزّنة في حالة React بإنشاء نسخة جديدة أولاً.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Set and Map are iterable collections introduced with ES2015. They are not replacements for every array or object; they are specialized tools for unique membership and flexible key-value lookup.`,
      `Set وMap مجموعتان قابلتان للتكرار ظهرتا مع ES2015. وهما ليستا بديلاً عن كل مصفوفة أو كائن بل أداتان متخصصتان للعضوية الفريدة والبحث المرن بالمفتاح والقيمة.`,
    ),
    sections: [
      {
        id: "set",
        heading: bi("Set: unique values and fast membership", "Set: قيم فريدة وعضوية سريعة"),
        body: [
          bi(
            `A Set stores each value at most once. Pass an iterable such as an array to new Set(values) to remove duplicates, and use add(value), has(value), delete(value), size and clear() afterward. Iteration follows insertion order, and the first occurrence of a duplicate keeps its place.`,
            `يخزّن Set كل قيمة مرة واحدة على الأكثر. مرّر كائناً قابلاً للتكرار مثل مصفوفة إلى new Set(values) لإزالة التكرار واستخدم بعدها add(value) وhas(value) وdelete(value) وsize وclear(). ويتبع التكرار ترتيب الإدخال ويحتفظ أول ظهور للقيمة المكررة بمكانه.`,
          ),
          bi(
            `Membership uses SameValueZero equality: primitives match by value, objects and arrays match only the exact same reference, NaN matches NaN and +0 matches -0. A Set is not an array: it has no index access and no map or filter methods, so convert with [...set] when you need array operations. Adding an existing value is a harmless no-op, which makes Set.add safe for deduplication loops.`,
            `تستخدم العضوية مساواة SameValueZero: تتطابق القيم الأولية بالقيمة وتتطابق الكائنات والمصفوفات بالمرجع نفسه فقط وتتطابق NaN مع NaN و+0 مع -0. وSet ليست مصفوفة: فلا تملك وصولاً بالفهرس ولا دوال map أو filter لذا حوّلها بـ [...set] عند الحاجة لعمليات المصفوفة. وإضافة قيمة موجودة عملية آمنة بلا أثر مما يجعل Set.add مناسباً لحلقات إزالة التكرار.`,
          ),
        ],
        code: [
          {
            label: "Set operations and identity",
            language: "ts",
            code: `const tags = new Set(["tea", "coffee", "tea"]);
tags.add("juice");
tags.add("coffee"); // already present, ignored
console.log(tags.size, tags.has("tea"), tags.has("milk")); // 3 true false
tags.delete("coffee");
console.log([...tags]); // ["tea", "juice"]

const first = { id: 1 };
const second = { id: 1 };
const seen = new Set([first]);
console.log(seen.has(first), seen.has(second)); // true false (different references)
console.log([...new Set([3, 1, 3, 2, 1])]); // [3, 1, 2]`,
          },
        ],
        terms: [
          {
            term: "SameValueZero",
            definition: bi(
              "The equality rule used by Set and Map keys: like strict equality but NaN equals NaN and +0 equals -0.",
              "قاعدة المساواة المستخدمة لمفاتيح Set وMap: مثل المساواة الصارمة لكن NaN تساوي NaN و+0 تساوي -0.",
            ),
          },
          {
            term: "Iterable",
            definition: bi(
              "An object that can be looped over with for...of, spread or new Set/Map, such as arrays, strings, Sets and Maps.",
              "كائن يمكن المرور عليه بـ for...of أو النشر أو new Set/Map مثل المصفوفات والنصوص وSet وMap.",
            ),
          },
          {
            term: "Insertion order",
            definition: bi(
              "The order in which values or keys were first added; Set and Map iterate in that order.",
              "الترتيب الذي أُضيفت به القيم أو المفاتيح أول مرة؛ ويتكرر Set وMap بذلك الترتيب.",
            ),
          },
        ],
      },
      {
        id: "map",
        heading: bi("Map: keys of any type in insertion order", "Map: مفاتيح من أي نوع بترتيب الإدخال"),
        body: [
          bi(
            `A Map stores key-value pairs. Build one from an array of [key, value] entries or start empty and call set(key, value). Read with get(key), test with has(key), remove with delete(key), and inspect size or clear() the whole map. get returns undefined for a missing key, so use has(key) when a stored value could legitimately be undefined.`,
            `يخزّن Map أزواج مفتاح وقيمة. ابنِ واحدة من مصفوفة مدخلات [key, value] أو ابدأ فارغة واستدعِ set(key, value). واقرأ بـ get(key) وافحص بـ has(key) واحذف بـ delete(key) وافحص size أو أفرغ الكل بـ clear(). وتعيد get القيمة undefined للمفتاح المفقود لذا استخدم has(key) عندما تكون القيمة المخزّنة قد تساوي undefined فعلاً.`,
          ),
          bi(
            `Unlike plain objects, Map keys keep their original type. The number 1 key and the string "1" key are different entries. Keys follow SameValueZero equality, so object keys are matched by reference, not by identical contents. Updating an existing key with set replaces its value but keeps its original position in iteration order; new keys are appended at the end. Iterate entries with for...of, keys(), values() or entries(), and convert with [...map] or [...map.keys()].`,
            `خلافاً للكائنات العادية تحتفظ مفاتيح Map بنوعها الأصلي. فالمفتاح الرقمي 1 والمفتاح النصي "1" مدخلان مختلفان. وتتبع المفاتيح مساواة SameValueZero لذا تُطابق مفاتيح الكائنات بالمرجع لا بالمحتوى المتطابق. وتحديث مفتاح موجود بـ set يستبدل قيمته لكنه يبقي موضعه الأصلي في ترتيب التكرار؛ وتُضاف المفاتيح الجديدة في النهاية. وتكرّر المدخلات بـ for...of أو keys() أو values() أو entries() وحوّل بـ [...map] أو [...map.keys()].`,
          ),
        ],
        code: [
          {
            label: "Map operations and typed keys",
            language: "ts",
            code: `const prices = new Map([
  ["tea", 25],
  ["coffee", 30],
]);
prices.set("juice", 40);
prices.set("tea", 28); // updates value, keeps original position
console.log(prices.get("tea"), prices.get("milk")); // 28 undefined
console.log(prices.has("coffee"), prices.size);      // true 3
console.log([...prices.keys()]);                     // ["tea", "coffee", "juice"]
console.log([...prices]); // [["tea", 28], ["coffee", 30], ["juice", 40]]

const byId = new Map([
  [1, "number one"],
  ["1", "string one"],
]);
console.log(byId.get(1), "|", byId.get("1")); // number one | string one`,
          },
        ],
        callout: {
          tone: "tip",
          title: bi("Index once, look up many times", "افهرس مرة وابحث مرات كثيرة"),
          body: bi(
            "new Map(records.map((record) => [record.id, record])) turns an array into a lookup table. Use this for repeated ID lookups instead of records.find(...) inside loops or render paths.",
            "يحوّل new Map(records.map((record) => [record.id, record])) المصفوفة إلى جدول بحث. استخدمه للبحث المتكرر بالمعرف بدلاً من records.find(...) داخل الحلقات أو مسارات العرض.",
          ),
        },
      },
      {
        id: "compare",
        heading: bi("Set and Map versus arrays and plain objects", "Set وMap مقابل المصفوفات والكائنات العادية"),
        body: [
          bi(
            `Arrays keep every element in order and allow duplicates, random access by index and rich transformation methods. Sets also preserve order, but enforce uniqueness and give average constant-time has checks. Use an array when order, duplicates, indexing or map/filter transforms matter; use a Set when uniqueness and membership are the point.`,
            `تحفظ المصفوفات كل عنصر بالترتيب وتسمح بالتكرار والوصول العشوائي بالفهرس ودوال التحويل الغنية. وتحفظ Set الترتيب أيضاً لكنها تفرض التفرد وتمنح فحوص has بزمن ثابت في المتوسط. استخدم المصفوفة عندما يهم الترتيب أو التكرار أو الفهرسة أو تحويلات map وfilter واستخدم Set عندما يكون التفرد والعضوية هما الهدف.`,
          ),
          bi(
            `Plain objects coerce property keys to strings or symbols, so obj[1] and obj["1"] are the same property and using an object as a key stores the string "[object Object]". Map avoids that coercion and guarantees insertion-order iteration, which makes it the safer choice for dynamic keys and frequent additions and deletions. The tradeoff is serialization: JSON.stringify turns a Map or Set into {} because JSON has only objects and arrays, so convert to arrays before saving and rebuild after parsing.`,
            `تحوّل الكائنات العادية مفاتيح الخصائص إلى نصوص أو رموز لذا فإن obj[1] وobj["1"] الخاصية نفسها واستخدام كائن كمفتاح يخزّن النص "[object Object]". ويتجنب Map هذا التحويل ويضمن التكرار بترتيب الإدخال مما يجعله الخيار الأكثر أماناً للمفاتيح الديناميكية والإضافة والحذف المتكررين. والمقايضة هي التسلسل: يحوّل JSON.stringify خريطة Map أو Set إلى {} لأن JSON يملك الكائنات والمصفوفات فقط لذا حوّلها إلى مصفوفات قبل الحفظ وأعد بناءها بعد التحليل.`,
          ),
        ],
        table: {
          caption: bi(
            "Choosing a collection",
            "اختيار المجموعة",
          ),
          headers: [
            bi("Collection", "المجموعة"),
            bi("Duplicates", "التكرار"),
            bi("Keys", "المفاتيح"),
            bi("Best at", "الأفضل في"),
          ],
          rows: [
            [
              bi("Array", "المصفوفة"),
              bi("allowed", "مسموح"),
              bi("numeric index", "فهرس رقمي"),
              bi("ordered lists, index access, map/filter/reduce", "القوائم المرتبة والوصول بالفهرس وmap/filter/reduce"),
            ],
            [
              bi("Plain object", "الكائن العادي"),
              bi("keys unique", "المفاتيح فريدة"),
              bi("strings or symbols only", "نصوص أو رموز فقط"),
              bi("fixed records, JSON payloads", "السجلات الثابتة وحمولات JSON"),
            ],
            [
              bi("Set", "Set"),
              bi("ignored", "تُتجاهل"),
              bi("values of any type by SameValueZero", "قيم من أي نوع بمساواة SameValueZero"),
              bi("uniqueness and fast membership checks", "التفرد وفحوص العضوية السريعة"),
            ],
            [
              bi("Map", "Map"),
              bi("keys unique", "المفاتيح فريدة"),
              bi("any type, kept as typed, compared by identity for objects", "أي نوع يُحفظ بنوعه ويُقارن بالمرجع للكائنات"),
              bi("dynamic key-value lookups and indexes", "البحث الديناميكي بالمفتاح والقيمة والفهارس"),
            ],
          ],
        },
      },
      {
        id: "immutability",
        heading: bi("Using Set and Map immutably in app state", "استخدام Set وMap دون تعديل مباشر في حالة التطبيق"),
        body: [
          bi(
            `Set and Map methods mutate the instance they belong to. In React state, mutating the existing Set or Map and calling the state setter with the same reference can skip a re-render and corrupt previous state snapshots. Always create a copy first with new Set(previous) or new Map(previous), modify the copy, and store the copy.`,
            `تعدّل دوال Set وMap المثيل الذي تنتمي إليه. وفي حالة React فإن تعديل Set أو Map الموجودة واستدعاء دالة التحديث بالمرجع نفسه قد يتخطى إعادة العرض ويفسد لقطات الحالة السابقة. أنشئ نسخة أولاً دائماً عبر new Set(previous) أو new Map(previous) ثم عدّل النسخة وخزّنها.`,
          ),
          bi(
            `For simple Set toggles, new Set(prev) followed by has/add/delete is readable and returns a new reference every time. For Map updates, new Map(prev).set(key, value) works because the copy's set method returns that same new map. Remember that a shallow copy still shares nested objects stored as values, so copy the record you modify as well. structuredClone handles Map and Set when you need a deep copy of cloneable data.`,
            `لتبديل العضوية البسيط في Set يكون new Set(prev) ثم has/add/delete مقروءاً ويعيد مرجعاً جديداً في كل مرة. ولتحديثات Map يعمل new Map(prev).set(key, value) لأن دالة set الخاصة بالنسخة تعيد الخريطة الجديدة نفسها. وتذكّر أن النسخة السطحية ما زالت تشارك الكائنات المتداخلة المخزّنة كقيم لذا انسخ السجل الذي تعدّله أيضاً. ويتعامل structuredClone مع Map وSet عندما تحتاج نسخة عميقة لبيانات قابلة للاستنساخ.`,
          ),
        ],
        code: [
          {
            label: "Immutable Set and Map helpers",
            language: "ts",
            code: `function toggleSelected(selected: Set<string>, id: string): Set<string> {
  const next = new Set(selected);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

function withEntry<K, V>(map: Map<K, V>, key: K, value: V): Map<K, V> {
  const next = new Map(map);
  next.set(key, value);
  return next;
}

const selected = new Set(["a1"]);
const updated = toggleSelected(selected, "b2");
console.log([...selected], [...updated]); // ["a1"] ["a1", "b2"]

const cache = new Map<string, number>([["tea", 25]]);
const nextCache = withEntry(cache, "tea", 28);
console.log(cache.get("tea"), nextCache.get("tea")); // 25 28`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("A guest list and a coat-check room", "قائمة ضيوف وغرفة أمانات"),
      body: bi(
        `A Set is the guest list at a door: each name appears once, the bouncer answers has(name) quickly, and guests are listed in arrival order with no seat numbers. A Map is a coat-check room: each ticket is a key that maps to exactly one coat, ticket 1 and ticket "1" are different tickets, an object ticket is recognized only if it is the very same ticket, and re-hanging a coat on an existing ticket keeps the ticket's place in line.`,
        `Set هي قائمة الضيوف عند الباب: يظهر كل اسم مرة واحدة ويجيب الحارس على has(name) بسرعة ويُسرد الضيوف بترتيب الوصول بلا أرقام مقاعد. أما Map فهي غرفة أمانات: كل تذكرة مفتاح يقود إلى معطف واحد فقط والتذكرة 1 والتذكرة "1" تذكرتان مختلفتان وتُعرف تذكرة الكائن فقط إن كانت التذكرة نفسها وتغيير المعطف على تذكرة موجودة يُبقي مكان التذكرة في الصف.`,
      ),
    },
    check: {
      prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `const s = new Set([1, 2, 2, "2"]);
const m = new Map();
m.set(1, "number");
m.set("1", "string");
console.log(s.size, m.get(1), m.get("1"));`,
      },
      options: [
        {
          text: bi("3 number string", "3 number string"),
          correct: true,
          feedback: bi(
            "Correct. The Set keeps 1, 2 and \"2\" (duplicate 2 collapses), and the Map keeps numeric 1 and string \"1\" as separate keys.",
            "صحيح. تحتفظ Set بالقيم 1 و2 و\"2\" (تُدمج 2 المكررة) ويحتفظ Map بالمفتاح الرقمي 1 والنصي \"1\" كمفتاحين منفصلين.",
          ),
        },
        {
          text: bi("2 number string", "2 number string"),
          feedback: bi(
            "Incorrect. The number 2 and the string \"2\" are different Set values, so the size is 3.",
            "غير صحيح. الرقم 2 والنص \"2\" قيمتان مختلفتان في Set لذا فالحجم 3.",
          ),
        },
        {
          text: bi("3 string string", "3 string string"),
          feedback: bi(
            "Incorrect. Map keys keep their types, so m.get(1) returns \"number\", not \"string\".",
            "غير صحيح. تحتفظ مفاتيح Map بأنواعها لذا تعيد m.get(1) القيمة \"number\" لا \"string\".",
          ),
        },
        {
          text: bi("2 string string", "2 string string"),
          feedback: bi(
            "Incorrect. The Set keeps both 2 and \"2\" and the Map distinguishes 1 from \"1\".",
            "غير صحيح. تحتفظ Set بكل من 2 و\"2\" ويميز Map بين 1 و\"1\".",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Set & Map lab on the right, then run these scripts in Node.js and compare the real output.",
      "استخدم مختبر Set وMap على اليمين ثم شغّل هذه السكربتات في Node.js وقارن المخرجات الحقيقية.",
    ),
    steps: [
      {
        id: "dedupe-step",
        title: bi("Deduplicate IDs with a Set", "أزل تكرار المعرفات باستخدام Set"),
        goal: bi(
          "Write uniqueIds that removes duplicates while preserving first-seen order and keeps 1 different from \"1\".",
          "اكتب uniqueIds التي تزيل التكرار مع الحفاظ على ترتيب أول ظهور وتحافظ على اختلاف 1 عن \"1\".",
        ),
        explanation: [
          bi(
            "Write uniqueIds(ids) returning [...new Set(ids)] or Array.from(new Set(ids)). Test duplicate strings, mixed numbers and numeric strings, and an empty input. Compare the count before and after deduplication.",
            "اكتب uniqueIds(ids) التي تعيد [...new Set(ids)] أو Array.from(new Set(ids)). اختبرها بنصوص مكررة وأعداد ونصوص رقمية مختلطة ومدخل فارغ. وقارن العدد قبل إزالة التكرار وبعده.",
          ),
        ],
        code: [
          {
            label: "dedupe.mjs",
            language: "ts",
            code: `function uniqueIds(ids) {
  return [...new Set(ids)];
}
console.log(uniqueIds(["a1", "b2", "a1", "c3", "b2"])); // ["a1", "b2", "c3"]
console.log(uniqueIds([1, "1", 2, 1, "2"]));             // [1, "1", 2, "2"]
console.log(uniqueIds([]));                               // []`,
          },
        ],
        expected: bi(
          "The first call prints [\"a1\", \"b2\", \"c3\"], the mixed call keeps both 1 and \"1\" and prints [1, \"1\", 2, \"2\"], and the empty list prints [].",
          "يطبع الاستدعاء الأول [\"a1\", \"b2\", \"c3\"] ويحتفظ الاستدعاء المختلط بكل من 1 و\"1\" ويطبع [1, \"1\", 2, \"2\"] وتطبع القائمة الفارغة [].",
        ),
        verify: bi(
          "Run node dedupe.mjs and confirm the result length is smaller than the input for duplicate data and identical for unique data.",
          "شغّل node dedupe.mjs وتأكد من أن طول النتيجة أصغر من المدخل للبيانات المكررة ومطابق له للبيانات الفريدة.",
        ),
      },
      {
        id: "index-step",
        title: bi("Index records with a Map", "افهرس السجلات باستخدام Map"),
        goal: bi(
          "Build a Map from id to record, look up existing and missing IDs and distinguish missing from falsy stored values.",
          "ابنِ Map من المعرف إلى السجل وابحث عن معرفات موجودة ومفقودة وميّز المفقود من القيم المخزّنة الخاطئة منطقياً.",
        ),
        explanation: [
          bi(
            "Write indexById(records) returning new Map(records.map((record) => [record.id, record])). Look up an existing id, a missing id, and a record whose name is an empty string. Check has before reading when undefined is a valid value.",
            "اكتب indexById(records) التي تعيد new Map(records.map((record) => [record.id, record])). وابحث عن معرف موجود ومعرف مفقود وسجل اسمه نص فارغ. وافحص has قبل القراءة عندما تكون undefined قيمة صالحة.",
          ),
        ],
        code: [
          {
            label: "index.mjs",
            language: "ts",
            code: `const records = [
  { id: "u1", name: "Alex" },
  { id: "u2", name: "Sara" },
  { id: "u3", name: "" },
];
const byId = new Map(records.map((record) => [record.id, record]));
console.log(byId.get("u2"));            // { id: "u2", name: "Sara" }
console.log(byId.get("u9"));            // undefined
console.log(byId.has("u9"));            // false
console.log(byId.get("u3")?.name === ""); // true: empty string is a real value
console.log(byId.get("u9")?.name ?? "Guest"); // Guest`,
          },
        ],
        expected: bi(
          "The Map returns Sara's record for u2, undefined and has false for u9, true for the empty-string name on u3, and Guest as the fallback for u9.",
          "تعيد الخريطة سجل Sara للمعرف u2 والقيمة undefined وhas بقيمة false للمعرف u9 والقيمة true لاسم النص الفارغ في u3 والقيمة Guest كبديل للمعرف u9.",
        ),
        verify: bi(
          "Run node index.mjs and confirm has(\"u3\") is true even though its name is empty, while has(\"u9\") is false.",
          "شغّل node index.mjs وتأكد من أن has(\"u3\") قيمتها true رغم أن اسمه فارغ بينما has(\"u9\") قيمتها false.",
        ),
      },
      {
        id: "immutable-step",
        title: bi("Update Set and Map state without mutation", "حدّث حالة Set وMap دون تعديل مباشر"),
        goal: bi(
          "Toggle Set membership and update a Map entry while keeping the original collections unchanged.",
          "بدّل عضوية Set وحدّث مدخل Map مع إبقاء المجموعتين الأصليتين دون تغيير.",
        ),
        explanation: [
          bi(
            "Write toggleSelected(selected, id) and withEntry(map, key, value) that copy first. Log the original and the copy after each change and compare their references with ===. Then try mutating the original directly to see why React state updates should avoid it.",
            "اكتب toggleSelected(selected, id) وwithEntry(map, key, value) اللتين تنسخان أولاً. اطبع الأصل والنسخة بعد كل تغيير وقارن مرجعيهما بـ ===. ثم جرّب تعديل الأصل مباشرة لترى لماذا يجب أن تتجنبه تحديثات حالة React.",
          ),
        ],
        code: [
          {
            label: "immutable.mjs",
            language: "ts",
            code: `function toggleSelected(selected, id) {
  const next = new Set(selected);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}
function withEntry(map, key, value) {
  const next = new Map(map);
  next.set(key, value);
  return next;
}
const selected = new Set(["a1"]);
const updated = toggleSelected(selected, "b2");
console.log([...selected], [...updated], selected === updated); // ["a1"] ["a1", "b2"] false
const cache = new Map([["tea", 25]]);
const nextCache = withEntry(cache, "tea", 28);
console.log(cache.get("tea"), nextCache.get("tea"), cache === nextCache); // 25 28 false
console.log(toggleSelected(updated, "a1").has("a1")); // false`,
          },
        ],
        expected: bi(
          "The original Set keeps [\"a1\"] while the copy has [\"a1\", \"b2\"] and a different reference. The original Map still has 25 while the copy has 28, and toggling a1 removes it in the new Set only.",
          "تحتفظ Set الأصلية بالقيمة [\"a1\"] بينما تملك النسخة [\"a1\", \"b2\"] ومرجعاً مختلفاً. وتحتفظ Map الأصلية بـ 25 بينما تملك النسخة 28 وتبديل a1 يزيلها من Set الجديدة فقط.",
        ),
        verify: bi(
          "Run node immutable.mjs and confirm both === comparisons print false and the original values never change.",
          "شغّل node immutable.mjs وتأكد من أن مقارنتي === تطبعان false وأن القيم الأصلية لا تتغير أبداً.",
        ),
      },
      {
        id: "serialize-step",
        title: bi("Convert collections to JSON-safe arrays", "حوّل المجموعات إلى مصفوفات آمنة لـ JSON"),
        goal: bi(
          "Serialize a Set and a Map through arrays and rebuild them after JSON.parse.",
          "سلسل Set وMap عبر المصفوفات وأعد بناءهما بعد JSON.parse.",
        ),
        explanation: [
          bi(
            "Show that JSON.stringify(new Map([[\"a\", 1]])) is {}. Then serialize a Set with [...set] and a Map with [...map], parse the JSON back and rebuild with new Set(parsedArray) and new Map(parsedEntries). Confirm has and get still work after the round trip.",
            "أظهر أن JSON.stringify(new Map([[\"a\", 1]])) تساوي {}. ثم سلسل Set بـ [...set] وMap بـ [...map] وحلّل JSON مجدداً وأعد البناء بـ new Set(parsedArray) وnew Map(parsedEntries). وتأكد من أن has وget ما زالتا تعملان بعد الرحلة.",
          ),
        ],
        code: [
          {
            label: "serialize.mjs",
            language: "ts",
            code: `const tags = new Set(["tea", "juice"]);
const prices = new Map([["tea", 25], ["juice", 40]]);
console.log(JSON.stringify(prices)); // {}
const saved = JSON.stringify({ tags: [...tags], prices: [...prices] });
console.log(saved); // {"tags":["tea","juice"],"prices":[["tea",25],["juice",40]]}
const restored = JSON.parse(saved);
const tagsAgain = new Set(restored.tags);
const pricesAgain = new Map(restored.prices);
console.log(tagsAgain.has("juice"), pricesAgain.get("tea")); // true 25`,
          },
        ],
        expected: bi(
          "Stringifying the Map directly prints {}. The saved text contains two arrays, and after restoring, tagsAgain.has(\"juice\") is true and pricesAgain.get(\"tea\") is 25.",
          "طباعة Map مباشرة تطبع {}. ويحتوي النص المحفوظ على مصفوفتين وبعد الاستعادة تكون tagsAgain.has(\"juice\") قيمتها true وpricesAgain.get(\"tea\") قيمتها 25.",
        ),
        verify: bi(
          "Run node serialize.mjs and confirm the rebuilt collections answer has and get like the originals.",
          "شغّل node serialize.mjs وتأكد من أن المجموعتين المعاد بناؤهما تجيبان على has وget مثل الأصل.",
        ),
      },
    ],
    finalResult: bi(
      "You can deduplicate with Set, index records with Map, explain key identity and serialization and keep both collections immutable in app state.",
      "تستطيع إزالة التكرار بـ Set وفهرسة السجلات بـ Map وشرح هوية المفاتيح والتسلسل وإبقاء المجموعتين دون تعديل مباشر في حالة التطبيق.",
    ),
  },
  pitfalls: {
    intro: bi(
      "Set and Map behave differently from arrays and objects in a few places that regularly cause subtle bugs.",
      "تتصرف Set وMap بشكل مختلف عن المصفوفات والكائنات في مواضع قليلة تسبب أخطاء خفية متكررة.",
    ),
    items: [
      {
        id: "object-key-identity",
        title: bi("Expecting object keys to match by content", "توقع تطابق مفاتيح الكائنات بالمحتوى"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const seen = new Set();
seen.add({ id: 1 });
console.log(seen.has({ id: 1 })); // false: two different objects
console.log(seen.size);           // 1, and the set keeps growing`,
        },
        why: bi(
          "Set membership and Map keys use SameValueZero, which compares objects by reference. A freshly created object literal is never the same reference as the one stored earlier, so has returns false and adds accumulate duplicates.",
          "تستخدم عضوية Set ومفاتيح Map مساواة SameValueZero التي تقارن الكائنات بالمرجع. والكائن الحرفي الجديد ليس المرجع نفسه للكائن المخزّن سابقاً أبداً لذا تعيد has القيمة false وتتراكم الإضافات المكررة.",
        ),
        error: "has returns false for an object with identical fields; the Set keeps duplicates.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `// Key by a primitive identifier when identity is about content:
const seen = new Set<string>();
seen.add("u1");
console.log(seen.has("u1")); // true

// Or keep the same object reference / use a Map keyed by id:
const byId = new Map([["u1", { id: "u1", seen: true }]]);
console.log(byId.has("u1")); // true`,
        },
        fixExplanation: bi(
          "Store a stable primitive such as an id in the Set, or reuse the same object reference. When deduplicating by content, derive a key from the fields that identify the object.",
          "خزّن قيمة أولية مستقرة مثل المعرف في Set أو أعد استخدام مرجع الكائن نفسه. وعند إزالة التكرار بالمحتوى اشتق مفتاحاً من الحقول التي تعرّف الكائن.",
        ),
      },
      {
        id: "json-map-set",
        title: bi("Assuming JSON.stringify preserves Map and Set", "افتراض أن JSON.stringify يحافظ على Map وSet"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const cache = new Map([["tea", 25]]);
localStorage.setItem("prices", JSON.stringify(cache));
const raw = localStorage.getItem("prices") ?? "{}";
const restored = new Map(JSON.parse(raw));
console.log(restored.size, restored.get("tea")); // 0 undefined`,
        },
        why: bi(
          "JSON.stringify only understands plain objects, arrays and primitive values. A Map or Set has no enumerable own properties, so it serializes to {}. Rebuilding from {} produces an empty collection with no error.",
          "لا يفهم JSON.stringify إلا الكائنات العادية والمصفوفات والقيم الأولية. ولا يملك Map أو Set خصائص خاصة قابلة للتعداد لذا يُسلسل إلى {}. وإعادة البناء من {} تنتج مجموعة فارغة بلا خطأ.",
        ),
        error: "The saved value is \"{}\" and the restored collection is empty.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const cache = new Map([["tea", 25]]);
localStorage.setItem("prices", JSON.stringify([...cache]));
const raw = localStorage.getItem("prices") ?? "[]";
const restored = new Map(JSON.parse(raw));
console.log(restored.size, restored.get("tea")); // 1 25`,
        },
        fixExplanation: bi(
          "Convert a Map to an entries array with [...map] and a Set to a values array with [...set] before saving, then rebuild with new Map(entries) or new Set(values) after parsing.",
          "حوّل Map إلى مصفوفة مدخلات بـ [...map] وSet إلى مصفوفة قيم بـ [...set] قبل الحفظ ثم أعد البناء بـ new Map(entries) أو new Set(values) بعد التحليل.",
        ),
      },
      {
        id: "mutating-state",
        title: bi("Mutating a Set or Map held in React state", "تعديل Set أو Map موجودة في حالة React"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function selectItem(id: string) {
  selected.add(id);   // mutates the state object in place
  setSelected(selected); // same reference: React may skip the re-render
}`,
        },
        why: bi(
          "React compares state by reference. Calling add on the existing Set keeps the same reference, so React can bail out of re-rendering and earlier snapshots change silently. The same applies to map.set and delete on existing collections.",
          "تقارن React الحالة بالمرجع. فاستدعاء add على Set الموجودة يُبقي المرجع نفسه فتفقد React إعادة العرض وتتغير اللقطات السابقة بصمت. وينطبق الأمر نفسه على map.set وdelete على المجموعات الموجودة.",
        ),
        error: "The selection changes in memory but the UI does not update.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function selectItem(id: string) {
  const next = new Set(selected);
  next.add(id);
  setSelected(next);
}`,
        },
        fixExplanation: bi(
          "Copy the collection with new Set(previous) or new Map(previous), apply the change to the copy and pass the new reference to the state setter.",
          "انسخ المجموعة بـ new Set(previous) أو new Map(previous) وطبّق التغيير على النسخة ومرّر المرجع الجديد إلى دالة تحديث الحالة.",
        ),
      },
      {
        id: "set-is-not-array",
        title: bi("Treating a Set like an indexable array", "معاملة Set كمصفوفة قابلة للفهرسة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const tags = new Set(["tea", "juice"]);
console.log(tags[0]);              // undefined
console.log(tags.map((t) => t)); // TypeError: tags.map is not a function`,
        },
        why: bi(
          "A Set is iterable but not an array. It has no numeric indexes and no map, filter, reduce or slice methods, so array habits fail at runtime even though for...of and spread work.",
          "Set كائن قابل للتكرار لكنها ليست مصفوفة. فلا تملك فهارس رقمية ولا دوال map أو filter أو reduce أو slice لذا تفشل عادات المصفوفات وقت التشغيل رغم عمل for...of والنشر.",
        ),
        error: "tags[0] is undefined and tags.map throws TypeError",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const tags = new Set(["tea", "juice"]);
const first = [...tags][0];              // "tea"
const upper = [...tags].map((t) => t.toUpperCase()); // ["TEA", "JUICE"]
for (const tag of tags) console.log(tag);`,
        },
        fixExplanation: bi(
          "Spread or Array.from the Set when you need index access or array methods, or iterate it directly with for...of when you only need each value in order.",
          "انشر Set أو استخدم Array.from عند الحاجة للوصول بالفهرس أو دوال المصفوفات أو كرّرها مباشرة بـ for...of عندما تحتاج كل قيمة بالترتيب فقط.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write and run both tasks in Node.js, checking normal and edge inputs.",
      "اكتب المهمتين وشغّلهما في Node.js مع فحص المدخلات العادية والحافة.",
    ),
    tasks: [
      {
        id: "dedupe-ids",
        kind: "code",
        title: bi("Deduplicate IDs with a Set", "أزل تكرار المعرفات باستخدام Set"),
        instructions: [
          bi(
            "Write uniqueIds(ids) that returns unique IDs in first-seen order using a Set. It must keep the number 1 and the string \"1\" as different values.",
            "اكتب uniqueIds(ids) التي تعيد معرفات فريدة بترتيب أول ظهور باستخدام Set. ويجب أن تبقي الرقم 1 والنص \"1\" قيمتين مختلفتين.",
          ),
          bi(
            "Test duplicate strings, a mixed list [1, \"1\", 2, 1, \"2\", \"1\"] and an empty array. Print the input length, output length and the output itself.",
            "اختبر نصوصاً مكررة وقائمة مختلطة [1, \"1\", 2, 1, \"2\", \"1\"] ومصفوفة فارغة. واطبع طول المدخل وطول المخرج والمخرج نفسه.",
          ),
        ],
        hints: [
          bi(
            "new Set(ids) removes duplicates by SameValueZero; spread it back with [...new Set(ids)].",
            "يزيل new Set(ids) التكرار بمساواة SameValueZero؛ وانشره مجدداً عبر [...new Set(ids)].",
          ),
          bi(
            "Set preserves first-seen order, so no sorting step is needed.",
            "تحافظ Set على ترتيب أول ظهور لذا لا حاجة لخطوة ترتيب.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function uniqueIds<T>(ids: T[]): T[] {
  return [...new Set(ids)];
}
const dup = ["a1", "b2", "a1", "c3", "b2"];
console.log(dup.length, uniqueIds(dup).length, uniqueIds(dup)); // 5 3 ["a1", "b2", "c3"]
const mixed = [1, "1", 2, 1, "2", "1"];
console.log(mixed.length, uniqueIds(mixed).length, uniqueIds(mixed)); // 6 4 [1, "1", 2, "2"]
console.log(uniqueIds([]).length); // 0`,
        },
        expected: bi(
          "The duplicate list shrinks from 5 to 3 items and prints [\"a1\", \"b2\", \"c3\"]; the mixed list shrinks from 6 to 4 and keeps 1 and \"1\" separately.",
          "تتقلص قائمة التكرار من 5 إلى 3 عناصر وتطبع [\"a1\", \"b2\", \"c3\"]؛ وتتقلص القائمة المختلطة من 6 إلى 4 وتحتفظ بـ 1 و\"1\" منفصلين.",
        ),
        verify: bi(
          "Run the script and confirm first-seen order is kept, the number 1 and string \"1\" both survive, and the empty input returns [].",
          "شغّل السكربت وتأكد من بقاء ترتيب أول ظهور ونجاة الرقم 1 والنص \"1\" معاً وإعادة المدخل الفارغ القيمة [].",
        ),
      },
      {
        id: "index-records",
        kind: "code",
        title: bi("Index records by ID in a Map", "افهرس السجلات بالمعرف في Map"),
        instructions: [
          bi(
            "Write indexById(records) returning a Map from record.id to record, and findById(map, id) that returns the record or null using has before get.",
            "اكتب indexById(records) التي تعيد Map من record.id إلى السجل وfindById(map, id) التي تعيد السجل أو null باستخدام has قبل get.",
          ),
          bi(
            "Test an existing id, a missing id and a duplicate id update. For the update, return a new Map without changing the original and explain which value wins and where the key stays in iteration order.",
            "اختبر معرفاً موجوداً ومعرفاً مفقوداً وتحديث معرف مكرر. وللتحديث أعد Map جديدة دون تغيير الأصلية واشرح أي قيمة تفوز وأين يبقى المفتاح في ترتيب التكرار.",
          ),
        ],
        hints: [
          bi(
            "Build entries with records.map((record) => [record.id, record]) and pass them to new Map(entries).",
            "ابنِ المدخلات عبر records.map((record) => [record.id, record]) ومرّرها إلى new Map(entries).",
          ),
          bi(
            "A Map copy followed by set returns the copy: function upsert(map, record) { const next = new Map(map); next.set(record.id, record); return next; }",
            "نسخة Map متبوعة بـ set تعيد النسخة: function upsert(map, record) { const next = new Map(map); next.set(record.id, record); return next; }",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type User = { id: string; name: string };

function indexById(records: User[]): Map<string, User> {
  return new Map(records.map((record) => [record.id, record]));
}
function findById(map: Map<string, User>, id: string): User | null {
  return map.has(id) ? map.get(id)! : null;
}
function upsert(map: Map<string, User>, record: User): Map<string, User> {
  const next = new Map(map);
  next.set(record.id, record);
  return next;
}

const users = [
  { id: "u1", name: "Alex" },
  { id: "u2", name: "Sara" },
  { id: "u3", name: "Omar" },
];
const byId = indexById(users);
console.log(findById(byId, "u2")); // { id: "u2", name: "Sara" }
console.log(findById(byId, "u9")); // null
const updated = upsert(byId, { id: "u2", name: "Sara Hassan" });
console.log(byId.get("u2")?.name, updated.get("u2")?.name); // Sara Sara Hassan
console.log([...updated.keys()]); // ["u1", "u2", "u3"]
console.log(updated.size, byId.size); // 3 3`,
        },
        expected: bi(
          "findById returns Sara's record for u2 and null for u9. The upsert copy updates u2 to Sara Hassan while the original keeps Sara, and u2 stays second in key order.",
          "تعيد findById سجل Sara للمعرف u2 والقيمة null للمعرف u9. وتحدّث نسخة upsert المعرف u2 إلى Sara Hassan بينما تحتفظ الأصلية بـ Sara ويبقى u2 ثانياً في ترتيب المفاتيح.",
        ),
        verify: bi(
          "Run the script and confirm the original Map is unchanged, the missing id returns null, and the updated key keeps its original position.",
          "شغّل السكربت وتأكد من عدم تغير Map الأصلية ومن إعادة المعرف المفقود القيمة null ومن بقاء المفتاح المحدّث في موضعه الأصلي.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both tasks run with normal and edge inputs and you can document the JSON serialization limitation.",
      "حدّد معايير بعد تشغيل المهمتين بمدخلات عادية وحافة وقدرتك على توثيق قيد التسلسل مع JSON.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-set-order",
        kind: "output-prediction",
        prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
        code: {
          label: "Console",
          language: "ts",
          code: `console.log([...new Set([3, 1, 3, 2, 1])]);`,
        },
        options: [
          {
            text: bi("[3, 1, 2]", "[3, 1, 2]"),
            correct: true,
            feedback: bi(
              "Correct. The Set removes later duplicates and preserves first-seen order, so 3, 1, 2.",
              "صحيح. تزيل Set التكرارات اللاحقة وتحافظ على ترتيب أول ظهور لذا تكون 3 ثم 1 ثم 2.",
            ),
          },
          {
            text: bi("[1, 2, 3]", "[1, 2, 3]"),
            feedback: bi(
              "Incorrect. Set does not sort values; it keeps insertion order.",
              "غير صحيح. لا ترتب Set القيم بل تحافظ على ترتيب الإدخال.",
            ),
          },
          {
            text: bi("[3, 1, 3, 2, 1]", "[3, 1, 3, 2, 1]"),
            feedback: bi(
              "Incorrect. A Set never stores the same value twice.",
              "غير صحيح. لا تخزّن Set القيمة نفسها مرتين أبداً.",
            ),
          },
          {
            text: bi("[3, 2, 1]", "[3, 2, 1]"),
            feedback: bi(
              "Incorrect. 1 appears before 2 in the input, so 1 stays before 2 in the Set.",
              "غير صحيح. يظهر 1 قبل 2 في المدخل لذا يبقى 1 قبل 2 في Set.",
            ),
          },
        ],
      },
      {
        id: "quiz-map-key",
        kind: "output-prediction",
        prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
        code: {
          label: "Console",
          language: "ts",
          code: `const first = { id: 1 };
const map = new Map([[first, "A"]]);
console.log(map.get({ id: 1 }));`,
        },
        options: [
          {
            text: bi("undefined", "undefined"),
            correct: true,
            feedback: bi(
              "Correct. Object keys are compared by reference, and the new literal is a different object from first.",
              "صحيح. تُقارن مفاتيح الكائنات بالمرجع والكائن الحرفي الجديد كائن مختلف عن first.",
            ),
          },
          {
            text: bi('"A"', '"A"'),
            feedback: bi(
              "Incorrect. That would require content equality, which Map does not use for object keys.",
              "غير صحيح. يتطلب ذلك مساواة بالمحتوى وMap لا تستخدمها لمفاتيح الكائنات.",
            ),
          },
          {
            text: bi("TypeError", "TypeError"),
            feedback: bi(
              "Incorrect. get returns undefined for a missing key; it does not throw.",
              "غير صحيح. تعيد get القيمة undefined للمفتاح المفقود ولا تطلق خطأً.",
            ),
          },
          {
            text: bi('"{ id: 1 }"', '"{ id: 1 }"'),
            feedback: bi(
              "Incorrect. Only plain objects coerce keys to strings; Map keeps object references.",
              "غير صحيح. الكائنات العادية وحدها تحوّل المفاتيح إلى نصوص أما Map فتحفظ مراجع الكائنات.",
            ),
          },
        ],
      },
      {
        id: "quiz-json",
        kind: "mcq",
        prompt: bi(
          "What does JSON.stringify(new Map([[\"a\", 1]])) return?",
          "ماذا تعيد JSON.stringify(new Map([[\"a\", 1]]))؟",
        ),
        options: [
          {
            text: bi('"{}"', '"{}"'),
            correct: true,
            feedback: bi(
              "Correct. Maps have no enumerable own properties for JSON.stringify, so they serialize as an empty object.",
              "صحيح. لا تملك Map خصائص خاصة قابلة للتعداد لـ JSON.stringify لذا تُسلسل ككائن فارغ.",
            ),
          },
          {
            text: bi('"[["a",1]]"', '"[["a",1]]"'),
            feedback: bi(
              "Incorrect. JSON.stringify does not convert a Map into an entries array automatically.",
              "غير صحيح. لا يحوّل JSON.stringify خريطة Map إلى مصفوفة مدخلات تلقائياً.",
            ),
          },
          {
            text: bi('"{ "a": 1 }"', '"{ "a": 1 }"'),
            feedback: bi(
              "Incorrect. A Map is not treated as a plain record by JSON.stringify.",
              "غير صحيح. لا يعامل JSON.stringify خريطة Map كسجل عادي.",
            ),
          },
          {
            text: bi("It throws TypeError", "يرمي TypeError"),
            feedback: bi(
              "Incorrect. Serialization succeeds but loses all entries and returns \"{}\".",
              "غير صحيح. ينجح التسلسل لكنه يفقد كل المدخلات ويعيد \"{}\".",
            ),
          },
        ],
      },
      {
        id: "quiz-update",
        kind: "mcq",
        prompt: bi(
          "How should you add an id to a Set stored in React state?",
          "كيف تضيف معرفاً إلى Set مخزّنة في حالة React؟",
        ),
        options: [
          {
            text: bi(
              "Create a new Set from the previous one, add the id to the copy and pass the copy to the state setter.",
              "أنشئ Set جديدة من السابقة وأضف المعرف إلى النسخة ومرّر النسخة إلى دالة تحديث الحالة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. A new reference lets React detect the change and keeps previous snapshots intact.",
              "صحيح. المرجع الجديد يتيح لـ React اكتشاف التغيير ويُبقي اللقطات السابقة سليمة.",
            ),
          },
          {
            text: bi(
              "Call previous.add(id) and pass the same Set to the state setter.",
              "استدعِ previous.add(id) ومرّر Set نفسها إلى دالة تحديث الحالة.",
            ),
            feedback: bi(
              "Incorrect. That mutates state in place and reuses the same reference, so React may skip rendering.",
              "غير صحيح. هذا يعدّل الحالة مباشرة ويعيد استخدام المرجع نفسه لذا قد تتخطى React إعادة العرض.",
            ),
          },
          {
            text: bi(
              "Convert the Set to a string, append the id and store the string.",
              "حوّل Set إلى نص وألحق المعرف وخزّن النص.",
            ),
            feedback: bi(
              "Incorrect. That breaks the Set API and duplicates values like substrings.",
              "غير صحيح. هذا يكسر واجهة Set ويكرر قيماً كنصوص فرعية.",
            ),
          },
          {
            text: bi(
              "Call setSelected([...selected, id]) and keep using the old Set afterwards.",
              "استدعِ setSelected([...selected, id]) واستمر في استخدام Set القديمة بعدها.",
            ),
            feedback: bi(
              "Incorrect. The state setter stores an array here, not a Set, so later has/add calls fail.",
              "غير صحيح. تخزّن دالة التحديث مصفوفة هنا لا Set لذا تفشل استدعاءات has/add اللاحقة.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is the difference between Set and Array, and between Map and a plain object?",
          "ما الفرق بين Set والمصفوفة وبين Map والكائن العادي؟",
        ),
        answer: bi(
          "An array stores every element in order, allows duplicates, supports index access and has transformation methods such as map, filter and reduce. A Set also preserves insertion order, but it stores each value only once and provides fast has, add and delete operations by SameValueZero equality; it is not indexable and has no array methods. A plain object stores key-value pairs, but its keys are always strings or symbols, so numbers coerce to strings and object keys become \"[object Object]\". A Map keeps keys of any type, preserves insertion order, exposes size, and compares object keys by reference. Neither Map nor Set is converted by JSON.stringify, so convert them to arrays before serializing.",
          "تخزّن المصفوفة كل عنصر بالترتيب وتسمح بالتكرار وتدعم الوصول بالفهرس وتملك دوال تحويل مثل map وfilter وreduce. وتحافظ Set أيضاً على ترتيب الإدخال لكنها تخزّن كل قيمة مرة واحدة وتوفر عمليات has وadd وdelete سريعة بمساواة SameValueZero؛ وهي غير قابلة للفهرسة ولا تملك دوال المصفوفات. ويخزّن الكائن العادي أزواج مفتاح وقيمة لكن مفاتيحه دائماً نصوص أو رموز لذا تتحول الأعداد إلى نصوص وتصبح مفاتيح الكائنات \"[object Object]\". أما Map فتحفظ مفاتيح من أي نوع وتحافظ على ترتيب الإدخال وتكشف size وتقارن مفاتيح الكائنات بالمرجع. ولا يحوّل JSON.stringify خريطة Map أو Set لذا حوّلهما إلى مصفوفات قبل التسلسل.",
        ),
      },
      {
        question: bi(
          "How do you deduplicate IDs and index records by ID efficiently, including in immutable state updates?",
          "كيف تزيل تكرار المعرفات وتفهرس السجلات بالمعرف بكفاءة بما في ذلك في تحديثات الحالة غير القابلة للتعديل؟",
        ),
        answer: bi(
          "Deduplicate with [...new Set(ids)], which keeps first-seen order in one pass and treats 1 and \"1\" as different values. Index records with new Map(records.map((record) => [record.id, record])), turning repeated lookups into direct get calls; use has before get when a stored value could be undefined or use the record itself which is always an object. For React state, never mutate the existing Set or Map: copy with new Set(previous) or new Map(previous), apply add/delete/set to the copy and store the copy. For persistence, serialize [...set] or [...map] and rebuild with new Set or new Map after JSON.parse, and test duplicate, missing and mixed-type inputs.",
          "أزل التكرار عبر [...new Set(ids)] التي تحافظ على ترتيب أول ظهور في مرور واحد وتعامل 1 و\"1\" كقيمتين مختلفتين. وافهرس السجلات عبر new Map(records.map((record) => [record.id, record])) محولاً عمليات البحث المتكررة إلى استدعاءات get مباشرة؛ واستخدم has قبل get عندما تكون القيمة المخزّنة قد تساوي undefined أو استخدم السجل نفسه فهو دائماً كائن. وفي حالة React لا تعدّل Set أو Map الموجودة أبداً: انسخ بـ new Set(previous) أو new Map(previous) وطبّق add/delete/set على النسخة وخزّن النسخة. وللتخزين الدائم سلسل [...set] أو [...map] وأعد البناء بـ new Set أو new Map بعد JSON.parse واختبر المدخلات المكررة والمفقودة ومختلطة الأنواع.",
        ),
      },
    ],
    summary: [
      bi(
        "Set stores unique values in insertion order with fast add, has, delete and size using SameValueZero equality.",
        "تخزّن Set قيماً فريدة بترتيب الإدخال مع add وhas وdelete وsize سريعة باستخدام مساواة SameValueZero.",
      ),
      bi(
        "Map stores key-value pairs with keys of any type, preserves insertion order and matches object keys only by reference.",
        "يخزّن Map أزواج مفتاح وقيمة بمفاتيح من أي نوع ويحافظ على ترتيب الإدخال ويطابق مفاتيح الكائنات بالمرجع فقط.",
      ),
      bi(
        "Use Arrays for ordered lists and transforms, plain objects for fixed JSON records, Sets for uniqueness and membership, and Maps for dynamic lookup tables.",
        "استخدم المصفوفات للقوائم المرتبة والتحويلات والكائنات العادية لسجلات JSON الثابتة وSet للتفرد والعضوية وMap لجداول البحث الديناميكية.",
      ),
      bi(
        "Copy Set and Map before updating React state, and convert them to arrays before JSON.stringify because JSON serializes them as {}.",
        "انسخ Set وMap قبل تحديث حالة React وحوّلهما إلى مصفوفات قبل JSON.stringify لأن JSON يسلسلهما إلى {}.",
      ),
    ],
    mastery: [
      bi(
        "I can deduplicate IDs with Set and explain which values count as equal.",
        "أستطيع إزالة تكرار المعرفات بـ Set وشرح أي القيم تُعد متساوية.",
      ),
      bi(
        "I can build a Map index, look up records and handle missing keys safely.",
        "أستطيع بناء فهرس Map والبحث عن السجلات ومعالجة المفاتيح المفقودة بأمان.",
      ),
      bi(
        "I can convert Set and Map to JSON-safe arrays and rebuild them after parsing.",
        "أستطيع تحويل Set وMap إلى مصفوفات آمنة لـ JSON وإعادة بنائهما بعد التحليل.",
      ),
      bi(
        "I can update Set and Map state immutably without touching the previous collection.",
        "أستطيع تحديث حالة Set وMap دون تعديل مباشر ودون المساس بالمجموعة السابقة.",
      ),
    ],
  },
};
