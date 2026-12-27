import { bi, type AuthoredLesson } from "../types";

export const problemSolvingComplexity: AuthoredLesson = {
  id: "m02-v5-01",
  moduleId: "m02",
  demo: "jsComplexity",
  cover: "jsComplexity",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Before writing code, strong developers restate the problem, split it into small steps, sketch pseudocode and estimate how the work grows with input size. Big O notation describes that growth so you can pick an approach that still works when data grows from ten rows to a hundred thousand.`,
      `قبل كتابة الكود يعيد المطورون الأقوياء صياغة المشكلة ويقسّمونها إلى خطوات صغيرة ويرسمون شيفرة زائفة ويقدّرون كيف ينمو العمل مع حجم المدخلات. ويصف ترميز Big O ذلك النمو لتختار أسلوباً يظل صالحاً عندما تنمو البيانات من عشرة صفوف إلى مئة ألف.`,
    ),
    why: bi(
      `Two correct solutions can perform very differently. A linear scan costs O(n) per lookup, while building a Map index once costs O(n) and then O(1) per lookup. A nested Array.find inside a loop can turn a 100,000-row screen into billions of comparisons and freeze the UI. Decomposition, pseudocode and Big O help you choose data structures deliberately, explain tradeoffs in reviews and test edge cases instead of only the happy path.`,
      `قد يختلف أداء حلين صحيحين اختلافاً كبيراً. فالمسح الخطي يكلف O(n) لكل بحث بينما بناء فهرس Map مرة واحدة يكلف O(n) ثم O(1) لكل بحث. ويمكن لـ Array.find المتداخل داخل حلقة أن يحوّل شاشة من 100,000 صف إلى مليارات المقارنات فيجمّد الواجهة. وتساعدك المفكوكية والشيفرة الزائفة وBig O على اختيار هياكل البيانات بقصد وشرح المقايضات في المراجعات واختبار حالات الحافة بدلاً من المسار السعيد فقط.`,
    ),
    useCases: [
      {
        title: bi("Choosing a lookup strategy", "اختيار استراتيجية البحث"),
        detail: bi(
          "Decide whether a single scan is enough or repeated lookups justify building a Map index once.",
          "قرّر هل يكفي مسح واحد أم تبرر عمليات البحث المتكررة بناء فهرس Map مرة واحدة.",
        ),
      },
      {
        title: bi("Planning a feature", "تخطيط ميزة"),
        detail: bi(
          "Decompose a vague task into inputs, outputs, steps and edge cases, then write pseudocode before touching TypeScript.",
          "فكّك مهمة غامضة إلى مدخلات ومخرجات وخطوات وحالات حافة ثم اكتب شيفرة زائفة قبل لمس TypeScript.",
        ),
      },
      {
        title: bi("Spotting slow paths", "اكتشاف المسارات البطيئة"),
        detail: bi(
          "Recognise O(n²) loops, nested array searches and accidental repeated work before they reach production.",
          "تعرّف على الحلقات من رتبة O(n²) والبحث المتداخل في المصفوفات والعمل المتكرر العرضي قبل وصولها إلى الإنتاج.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can use arrays, objects, Map and Set, including has, get and spread.",
        "تستطيع استخدام المصفوفات والكائنات وMap وSet بما فيها has وget والنشر.",
      ),
      bi(
        "You can trace loops and functions step by step and test edge cases such as empty or missing input.",
        "تستطيع تتبع الحلقات والدوال خطوة بخطوة واختبار حالات حافة مثل المدخل الفارغ أو المفقود.",
      ),
    ],
    objectives: [
      bi(
        "Decompose a problem into inputs, outputs, steps and edge cases and express the plan in pseudocode.",
        "فكّك المشكلة إلى مدخلات ومخرجات وخطوات وحالات حافة وعبّر عن الخطة بشيفرة زائفة.",
      ),
      bi(
        "Describe time and space complexity with Big O for loops, nested loops, array methods, Map/Set operations and sorting.",
        "تصف تعقيد الوقت والمساحة بـ Big O للحلقات والحلقات المتداخلة ودوال المصفوفات وعمليات Map/Set والترتيب.",
      ),
      bi(
        "Compare linear search with indexed lookup using operation counts, tradeoffs and empty, duplicate and large inputs.",
        "تقارن البحث الخطي بالبحث المفهرس بعدّ العمليات والمقايضات والمدخلات الفارغة والمكررة والكبيرة.",
      ),
    ],
    outcomes: [
      bi(
        "You can write pseudocode for finding the first duplicate and trace it on normal and edge inputs.",
        "تستطيع كتابة شيفرة زائفة لإيجاد أول عنصر مكرر وتتبعها على مدخلات عادية وحافة.",
      ),
      bi(
        "You can derive operation counts showing O(n·m) linear lookups versus O(n + m) indexed lookups.",
        "تستطيع استنتاج أعداد العمليات التي تُظهر O(n·m) للبحث الخطي مقابل O(n + m) للبحث المفهرس.",
      ),
      bi(
        "You can label common code patterns with their Big O time and space cost and justify the tradeoff.",
        "تستطيع وسم أنماط الكود الشائعة بتكلفة الوقت والمساحة بـ Big O وتبرير المقايضة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Problem solving has two halves: deciding what to compute (decomposition, pseudocode, edge cases) and estimating what it costs (Big O time and space). Good solutions do both before writing code and then verify with real inputs.`,
      `لحل المشكلات نصفان: تحديد ما يجب حسابه (المفكوكية والشيفرة الزائفة وحالات الحافة) وتقدير تكلفته (زمن ومساحة Big O). والحلول الجيدة تفعل الاثنين قبل كتابة الكود ثم تتحقق بمدخلات حقيقية.`,
    ),
    sections: [
      {
        id: "decomposition",
        heading: bi("Decomposition, pseudocode and edge cases", "المفكوكية والشيفرة الزائفة وحالات الحافة"),
        body: [
          bi(
            `Start by restating the problem in one sentence, then list the inputs, the expected output and the constraints. Break the work into small named steps that each do one thing, and write them as pseudocode: plain numbered instructions with no language syntax. Pseudocode lets you check the logic with a tiny example before fighting syntax or types.`,
            `ابدأ بإعادة صياغة المشكلة في جملة واحدة ثم اسرد المدخلات والمخرجات المتوقعة والقيود. وقسّم العمل إلى خطوات صغيرة مسماة تفعل كل منها شيئاً واحداً واكتبها كشيفرة زائفة: تعليمات مرقمة عادية بلا صياغة لغة. وتتيح لك الشيفرة الزائفة فحص المنطق بمثال صغير قبل الصراع مع الصياغة أو الأنواع.`,
          ),
          bi(
            `Before coding, list edge cases: empty input, one item, duplicates, missing values, invalid types, input already sorted or very large. Trace your pseudocode by hand on one normal input and one edge input. If the steps are unclear in pseudocode, they will be worse in TypeScript, so fix the plan there first.`,
            `قبل البرمجة اسرد حالات الحافة: مدخل فارغ وعنصر واحد وقيم مكررة وقيم مفقودة وأنواعاً غير صالحة ومدخلاً مرتباً مسبقاً أو كبيراً جداً. وتتبّع شيفرتك الزائفة يدوياً على مدخل عادي ومدخل حافة. وإذا كانت الخطوات غامضة في الشيفرة الزائفة فستكون أسوأ في TypeScript لذا أصلح الخطة هناك أولاً.`,
          ),
        ],
        code: [
          {
            label: "Pseudocode: find the first duplicate",
            language: "text",
            code: `function firstDuplicate(ids):
  create an empty set called seen
  for each id in ids:
    if seen contains id:
      return id
    add id to seen
  return null

trace on ["a", "b", "a", "c"]:
  id "a": not in seen -> add
  id "b": not in seen -> add
  id "a": already in seen -> return "a"`,
          },
        ],
        terms: [
          {
            term: "Decomposition",
            definition: bi(
              "Breaking a problem into smaller named steps that can be solved, tested and explained independently.",
              "تقسيم المشكلة إلى خطوات أصغر مسماة يمكن حلها واختبارها وشرحها بشكل مستقل.",
            ),
          },
          {
            term: "Pseudocode",
            definition: bi(
              "A language-neutral numbered plan for an algorithm used to check logic before writing real code.",
              "خطة مرقمة محايدة للغة لخوارزمية تُستخدم لفحص المنطق قبل كتابة الكود الحقيقي.",
            ),
          },
          {
            term: "Edge case",
            definition: bi(
              "An unusual but valid input such as empty, single, duplicate, missing or maximum-size data that often exposes bugs.",
              "مدخل غير معتاد لكنه صالح مثل البيانات الفارغة أو المفردة أو المكررة أو المفقودة أو ذات الحجم الأقصى وغالباً ما يكشف الأخطاء.",
            ),
          },
          {
            term: "Big O",
            definition: bi(
              "Notation describing how running time or extra memory grows as input size n increases, ignoring constants and small terms.",
              "ترميز يصف كيف ينمو زمن التشغيل أو الذاكرة الإضافية مع زيادة حجم المدخل n مع تجاهل الثوابت والحدود الصغيرة.",
            ),
          },
        ],
      },
      {
        id: "big-o",
        heading: bi("Big O: how cost grows with input size", "Big O: كيف تنمو التكلفة مع حجم المدخل"),
        body: [
          bi(
            `Big O describes an upper bound on growth rate, not an exact stopwatch time. Constants and lower-order terms are dropped: 3n + 5 is O(n) and n² + 100n is O(n²). We usually state worst-case time and auxiliary space, the extra memory beyond the input. O(1) means the cost does not depend on n, O(log n) halves the problem each step, O(n) touches each item once, O(n log n) is typical of efficient sorting and O(n²) comes from nested loops over the same input.`,
            `يصف Big O حداً أعلى لمعدل النمو لا زمن ساعة إيقاف دقيقاً. وتُحذف الثوابت والحدود الدنيا: فـ 3n + 5 هي O(n) وn² + 100n هي O(n²). ونذكر عادةً زمن أسوأ حالة والمساحة الإضافية أي الذاكرة الزائدة عن المدخل. تعني O(1) أن التكلفة لا تعتمد على n وتنصّف O(log n) المشكلة كل خطوة وتلمس O(n) كل عنصر مرة وتمثل O(n log n) الترتيب الفعال النموذجي وتنتج O(n²) من الحلقات المتداخلة على المدخل نفسه.`,
          ),
          bi(
            `Know the hidden costs of built-in operations. Reading or writing arr[i], push and pop at the end of an array are O(1) amortized, while includes, indexOf, find, filter, splice, shift and unshift scan or move up to n elements and are O(n). Map and Set get, has, set and add are O(1) on average. Sorting is O(n log n) and most methods that create a new array use O(n) extra space. Two sequential loops stay O(n); a loop nested over the same n becomes O(n²).`,
            `اعرف التكاليف الخفية للعمليات المدمجة. قراءة arr[i] أو كتابتها وpush وpop في نهاية المصفوفة هي O(1) بالإطفاء بينما includes وindexOf وfind وfilter وsplice وshift وunshift تمسح أو تنقل حتى n عنصراً وهي O(n). وعمليات get وhas وset وadd في Map وSet هي O(1) في المتوسط. والترتيب هو O(n log n) ومعظم الدوال التي تنشئ مصفوفة جديدة تستخدم O(n) مساحة إضافية. وتبقى الحلقتان المتتاليتان O(n) بينما تصبح الحلقة المتداخلة على n نفسها O(n²).`,
          ),
        ],
        table: {
          caption: bi(
            "Approximate operations at different input sizes",
            "العمليات التقريبية عند أحجام مدخلات مختلفة",
          ),
          headers: [
            bi("Growth class", "رتبة النمو"),
            bi("n = 10", "n = 10"),
            bi("n = 1,000", "n = 1,000"),
            bi("n = 1,000,000", "n = 1,000,000"),
          ],
          rows: [
            [
              bi("O(1) constant", "O(1) ثابت"),
              bi("1", "1"),
              bi("1", "1"),
              bi("1", "1"),
            ],
            [
              bi("O(log n) halving", "O(log n) بالتنصيف"),
              bi("4", "4"),
              bi("10", "10"),
              bi("20", "20"),
            ],
            [
              bi("O(n) one loop", "O(n) حلقة واحدة"),
              bi("10", "10"),
              bi("1,000", "1,000"),
              bi("1,000,000", "1,000,000"),
            ],
            [
              bi("O(n log n) sorting", "O(n log n) الترتيب"),
              bi("≈40", "≈40"),
              bi("≈10,000", "≈10,000"),
              bi("≈20,000,000", "≈20,000,000"),
            ],
            [
              bi("O(n²) nested loop", "O(n²) حلقة متداخلة"),
              bi("100", "100"),
              bi("1,000,000", "1,000,000"),
              bi("1,000,000,000,000", "1,000,000,000,000"),
            ],
          ],
        },
        callout: {
          tone: "tip",
          title: bi("Big O is a growth label, not a stopwatch", "Big O وسم للنمو لا ساعة إيقاف"),
          body: bi(
            "Constants matter for small inputs: a Map build with allocation can lose to a simple scan over five records. Use Big O to reject algorithms that cannot scale, then measure real timings on realistic input before optimizing.",
            "الثوابت تهم في المدخلات الصغيرة: فقد يخسر بناء Map مع التخصيص أمام مسح بسيط على خمسة سجلات. استخدم Big O لرفض الخوارزميات التي لا تتوسع ثم قِس الأزمنة الحقيقية على مدخل واقعي قبل التحسين.",
          ),
        },
      },
      {
        id: "linear-vs-indexed",
        heading: bi("Linear search versus indexed lookup", "البحث الخطي مقابل البحث المفهرس"),
        body: [
          bi(
            `Linear search walks the array from the start and compares each item until it finds a match or reaches the end. Best case is one comparison, worst and average case are O(n); it needs no setup, no extra memory and works on unsorted data. For one lookup on a modest list, that simplicity is often the right choice.`,
            `يمشي البحث الخطي في المصفوفة من البداية ويقارن كل عنصر حتى يجد تطابقاً أو يصل إلى النهاية. أفضل حالة مقارنة واحدة وأسوأ حالة ومتوسطها O(n)؛ ولا يحتاج إعداداً ولا ذاكرة إضافية ويعمل على بيانات غير مرتبة. وللبحث مرة واحدة في قائمة متوسطة غالباً ما تكون هذه البساطة هي الخيار الصحيح.`,
          ),
          bi(
            `Indexed lookup builds a Map from key to record once in O(n) time and O(n) extra space, then answers every lookup with get in O(1) average time. For n records and m lookups, linear search costs up to O(n·m) comparisons while indexing costs O(n + m), a huge win when both grow. The tradeoffs are memory, build time and a policy for duplicate keys; when duplicates exist decide explicitly whether the first or the last record should win.`,
            `يبني البحث المفهرس Map من المفتاح إلى السجل مرة واحدة في زمن O(n) ومساحة إضافية O(n) ثم يجيب عن كل بحث بـ get في زمن O(1) في المتوسط. ولـ n سجلاً وm عملية بحث يكلف البحث الخطي حتى O(n·m) مقارنة بينما تكلف الفهرسة O(n + m) وهو مكسب ضخم عندما ينمو كلاهما. والمقايضات هي الذاكرة وزمن البناء وسياسة المفاتيح المكررة؛ وعند وجود التكرار قرر صراحة هل يفوز السجل الأول أم الأخير.`,
          ),
        ],
        code: [
          {
            label: "Linear scan versus one-time Map index",
            language: "ts",
            code: `type Record = { id: number; name: string };

function linearLookup(records: Record[], id: number): Record | undefined {
  for (const record of records) {
    if (record.id === id) return record;
  }
  return undefined;
}

function buildIndex(records: Record[]): Map<number, Record> {
  const index = new Map<number, Record>();
  for (const record of records) {
    index.set(record.id, record); // last duplicate wins
  }
  return index;
}

const records = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: "User " + (i + 1),
}));
const index = buildIndex(records);
console.log(linearLookup(records, 5)?.name); // User 5 (5 comparisons)
console.log(index.get(5)?.name);             // User 5 (1 Map probe)
console.log(index.get(99));                  // undefined`,
          },
        ],
      },
      {
        id: "space-tradeoffs",
        heading: bi("Space complexity and practical tradeoffs", "تعقيد المساحة والمقايضات العملية"),
        body: [
          bi(
            `Space complexity counts extra memory beyond the input. Swapping two variables or scanning an array uses O(1) auxiliary space. Building a new array with map or filter, deduplicating with a Set, indexing with a Map or copying an array all use O(n) extra space, and a recursive function over n items uses O(n) call-stack space. A recursive binary search uses O(log n) stack space while its iterative version uses O(1).`,
            `تحسب مساحة التعقيد الذاكرة الإضافية خارج المدخل. فتبديل متغيرين أو مسح مصفوفة يستخدم O(1) مساحة إضافية. وبناء مصفوفة جديدة بـ map أو filter وإزالة التكرار بـ Set والفهرسة بـ Map ونسخ مصفوفة كلها تستخدم O(n) مساحة إضافية والدالة العودية على n عنصراً تستخدم O(n) مساحة مكدس الاستدعاءات. ويستخدم البحث الثنائي العودي O(log n) مساحة مكدس بينما تستخدم نسخته التكرارية O(1).`,
          ),
          bi(
            `Trade space for time when lookups repeat, and trade time for space when memory is tight. A Set gives O(n) time duplicate detection in O(n) space, while a nested loop uses O(1) space but O(n²) time. Keep logic in pure reusable functions, test empty, duplicate and large inputs, and measure with performance.now() or Date.now() to confirm the theory before changing readable code.`,
            `قايض المساحة بالوقت عندما تتكرر عمليات البحث وقايض الوقت بالمساحة عندما تكون الذاكرة ضيقة. فـ Set يمنح كشف التكرار في زمن O(n) بمساحة O(n) بينما تستخدم الحلقة المتداخلة O(1) مساحة لكن O(n²) زمناً. وأبقِ المنطق في دوال نقية قابلة لإعادة الاستخدام واختبر المدخلات الفارغة والمكررة والكبيرة وقِس بـ performance.now() أو Date.now() لتأكيد النظرية قبل تغيير الكود المقروء.`,
          ),
        ],
        code: [
          {
            label: "Same task, two time-space tradeoffs",
            language: "ts",
            code: `// O(n) time, O(n) extra space
function hasDuplicateFast(values: number[]): boolean {
  const seen = new Set<number>();
  for (const value of values) {
    if (seen.has(value)) return true;
    seen.add(value);
  }
  return false;
}

// O(1) extra space, O(n^2) worst-case time
function hasDuplicateSlow(values: number[]): boolean {
  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      if (values[i] === values[j]) return true;
    }
  }
  return false;
}

const big = Array.from({ length: 50000 }, (_, i) => i);
big.push(25); // duplicate near the front
console.log(hasDuplicateFast(big), hasDuplicateSlow([1, 2, 1])); // true true`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("A guest list versus a seating chart", "قائمة ضيوف مقابل مخطط مقاعد"),
      body: bi(
        `Linear search is reading a guest list from the top for each person who arrives: quick for one guest on a short list, but slow when hundreds arrive and the name is at the bottom. Indexed lookup is preparing a name-to-seat chart once, then checking any guest with one glance. Big O tells you how the work grows when the party doubles; space complexity tells you how much extra paper the chart needs. Pseudocode is the floor plan you draw before laying bricks.`,
        `البحث الخطي هو قراءة قائمة الضيوف من الأعلى لكل ضيف يصل: سريع لضيف واحد في قائمة قصيرة لكنه بطيء عندما يصل المئات والاسم في الأسفل. أما البحث المفهرس فهو تجهيز مخطط اسم إلى مقعد مرة واحدة ثم فحص أي ضيف بنظرة واحدة. ويخبرك Big O كيف ينمو العمل عندما يتضاعف عدد الحضور بينما يخبرك تعقيد المساحة بمقدار الورق الإضافي الذي يحتاجه المخطط. والشيفرة الزائفة هي مخطط الأرضية الذي ترسمه قبل وضع الطوب.`,
      ),
    },
    check: {
      prompt: bi(
        "A function builds a Map from n records once and then performs m lookups by key. What is its time complexity?",
        "تبني دالة Map من n سجلاً مرة واحدة ثم تنفذ m عملية بحث بالمفتاح. ما تعقيدها الزمني؟",
      ),
      options: [
        {
          text: bi("O(n + m)", "O(n + m)"),
          correct: true,
          feedback: bi(
            "Correct. Building the index touches n records once and each of the m Map lookups is O(1) on average, for O(n + m) total.",
            "صحيح. يلمس بناء الفهرس n سجلاً مرة واحدة وكل بحث من m عمليات get في Map هو O(1) في المتوسط فيكون المجموع O(n + m).",
          ),
        },
        {
          text: bi("O(n × m)", "O(n × m)"),
          feedback: bi(
            "Incorrect. That is the cost of scanning all n records for each of the m lookups, not of a Map index.",
            "غير صحيح. تلك تكلفة مسح كل السجلات n لكل بحث من m عمليات وليست تكلفة فهرس Map.",
          ),
        },
        {
          text: bi("O(m log n)", "O(m log n)"),
          feedback: bi(
            "Incorrect. Map lookups are average O(1), not logarithmic; no halving happens per lookup.",
            "غير صحيح. عمليات البحث في Map هي O(1) في المتوسط لا لوغاريتمية ولا يحدث تنصيف في كل بحث.",
          ),
        },
        {
          text: bi("O(n² + m)", "O(n² + m)"),
          feedback: bi(
            "Incorrect. Building the Map is a single O(n) pass, not a nested loop.",
            "غير صحيح. بناء Map مرور واحد O(n) وليس حلقة متداخلة.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the complexity lab on the right to compare operation counts, then run these scripts in Node.js and compare the real output with your predictions.",
      "استخدم مختبر التعقيد على اليمين لمقارنة أعداد العمليات ثم شغّل هذه السكربتات في Node.js وقارن المخرجات الحقيقية بتوقعاتك.",
    ),
    steps: [
      {
        id: "decompose-step",
        title: bi("Decompose a problem and write pseudocode", "فكّك مشكلة واكتب شيفرة زائفة"),
        goal: bi(
          "State inputs, outputs, steps and edge cases for firstDuplicate, then trace the pseudocode by hand.",
          "حدّد المدخلات والمخرجات والخطوات وحالات الحافة لـ firstDuplicate ثم تتبّع الشيفرة الزائفة يدوياً.",
        ),
        explanation: [
          bi(
            "For firstDuplicate(ids) the input is an array of IDs, the output is the first repeated ID or null, and edge cases are an empty array, one item, no duplicates and duplicates far apart. Trace the pseudocode on ['a', 'b', 'a', 'c'] and on ['a', 'b'] before implementing it with a Set.",
            "في firstDuplicate(ids) المدخل مصفوفة معرفات والمخرج أول معرف مكرر أو null وحالات الحافة هي المصفوفة الفارغة والعنصر الواحد وعدم وجود تكرار وتكرار بعيد. تتبّع الشيفرة الزائفة على ['a', 'b', 'a', 'c'] وعلى ['a', 'b'] قبل تنفيذها بـ Set.",
          ),
        ],
        code: [
          {
            label: "first-duplicate.mjs",
            language: "ts",
            code: `function firstDuplicate(ids) {
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return null;
}
console.log(firstDuplicate(["a", "b", "a", "c"])); // a
console.log(firstDuplicate(["a", "b"]));            // null
console.log(firstDuplicate([]));                    // null
console.log(firstDuplicate([7]));                   // null
console.log(firstDuplicate(["a", "b", "b", "a"])); // b`,
          },
        ],
        expected: bi(
          "It prints a, null, null, null and b. The first repeated ID is returned immediately, and arrays with zero or one item return null after the loop.",
          "تطبع a ثم null ثم null ثم null ثم b. يُعاد أول معرف مكرر فوراً وتعيد المصفوفات التي فيها صفر أو عنصر واحد القيمة null بعد الحلقة.",
        ),
        verify: bi(
          "Run node first-duplicate.mjs and confirm each result matches your hand trace and that the Set version scans the array only once.",
          "شغّل node first-duplicate.mjs وتأكد من مطابقة كل نتيجة لتتبعك اليدوي ومن أن نسخة Set تمسح المصفوفة مرة واحدة فقط.",
        ),
      },
      {
        id: "compare-step",
        title: bi("Count steps for linear search versus an index", "عُدّ الخطوات للبحث الخطي مقابل الفهرس"),
        goal: bi(
          "Derive O(n·m) versus O(n + m) by counting comparisons on the same records and lookups.",
          "استنتج O(n·m) مقابل O(n + m) بعدّ المقارنات على السجلات وعمليات البحث نفسها.",
        ),
        explanation: [
          bi(
            "Create five records and three lookups: the last id, a missing id and the first id. Count one comparison per record visited by linear search, and one build step per record plus one probe per lookup for the Map index. Compare the totals and explain why repeated lookups widen the gap.",
            "أنشئ خمسة سجلات وثلاث عمليات بحث: المعرف الأخير ومعرف مفقود والمعرف الأول. اعتمد مقارنة لكل سجل يزوره البحث الخطي وخطوة بناء لكل سجل وفحصاً واحداً لكل بحث في فهرس Map. قارن المجموعين واشرح لماذا توسّع عمليات البحث المتكررة الفجوة.",
          ),
        ],
        code: [
          {
            label: "compare.mjs",
            language: "ts",
            code: `const records = [1, 2, 3, 4, 5].map((id) => ({ id, name: "User " + id }));
function linearLookup(list, id) {
  let steps = 0;
  for (const record of list) {
    steps++;
    if (record.id === id) return { record, steps };
  }
  return { record: undefined, steps };
}
let linearTotal = 0;
for (const id of [5, 99, 1]) linearTotal += linearLookup(records, id).steps;
let indexSteps = 0;
const index = new Map();
for (const record of records) {
  indexSteps++;
  index.set(record.id, record);
}
let hits = 0;
for (const id of [5, 99, 1]) {
  indexSteps++;
  if (index.get(id)) hits++;
}
console.log("linear comparisons:", linearTotal); // 5 + 5 + 1 = 11
console.log("index operations:", indexSteps, "hits:", hits); // 5 + 3 = 8, hits: 2`,
          },
        ],
        expected: bi(
          "Linear search uses 11 comparisons (5 + 5 + 1) while the index uses 8 operations (5 builds + 3 probes) and finds 2 of the 3 lookups.",
          "يستخدم البحث الخطي 11 مقارنة (5 + 5 + 1) بينما يستخدم الفهرس 8 عمليات (5 بناء + 3 فحوص) ويجد 2 من أصل 3 عمليات بحث.",
        ),
        verify: bi(
          "Change the lookup list to 100 lookups and confirm linear comparisons grow by about n per lookup while index operations grow by only 1 per lookup.",
          "غيّر قائمة البحث إلى 100 عملية بحث وتأكد من نمو مقارنات البحث الخطي بنحو n لكل بحث بينما تنمو عمليات الفهرس بمقدار 1 فقط لكل بحث.",
        ),
      },
      {
        id: "size-step",
        title: bi("Watch the gap grow with input size", "راقب اتساع الفجوة مع حجم المدخل"),
        goal: bi(
          "Compare worst-case linear lookups and index operations for n = 100, 1,000 and 10,000 with 100 lookups.",
          "قارن أسوأ حالة للبحث الخطي بعمليات الفهرس عند n = 100 و1,000 و10,000 مع 100 عملية بحث.",
        ),
        explanation: [
          bi(
            "For m = 100 lookups of the last id, linear search performs m × n comparisons, while the index performs n build steps plus m probes. Print the counts for n = 100, 1000 and 10000 and describe the growth class of each column.",
            "لـ m = 100 عملية بحث عن المعرف الأخير ينفذ البحث الخطي m × n مقارنة بينما ينفذ الفهرس n خطوة بناء زائد m فحصاً. اطبع الأعداد لـ n = 100 و1000 و10000 وصف رتبة نمو كل عمود.",
          ),
        ],
        code: [
          {
            label: "growth.mjs",
            language: "ts",
            code: `const lookups = 100;
for (const n of [100, 1000, 10000]) {
  const linear = lookups * n;        // worst case: every lookup scans all n
  const indexed = n + lookups;        // build once, then one probe per lookup
  console.log("n =", n, "linear:", linear, "indexed:", indexed);
}
// n = 100   linear: 10000   indexed: 200
// n = 1000  linear: 100000  indexed: 1100
// n = 10000 linear: 1000000 indexed: 10100`,
          },
        ],
        expected: bi(
          "Every tenfold increase in n multiplies linear work by ten while indexed work stays just above n; at n = 10,000 with 100 lookups the counts are 1,000,000 versus 10,100.",
          "كل زيادة عشرة أضعاف في n تضرب عمل البحث الخطي في عشرة بينما يبقى عمل الفهرس أعلى من n بقليل؛ وعند n = 10,000 مع 100 عملية بحث يكون العددان 1,000,000 مقابل 10,100.",
        ),
        verify: bi(
          "Run node growth.mjs and state the Big O of each column: O(m × n) for linear and O(n + m) for the index.",
          "شغّل node growth.mjs واذكر Big O لكل عمود: O(m × n) للبحث الخطي وO(n + m) للفهرس.",
        ),
      },
      {
        id: "large-step",
        title: bi("Test edge cases and a large input", "اختبر حالات الحافة ومدخلاً كبيراً"),
        goal: bi(
          "Validate firstDuplicate with empty, single, duplicate and 50,000-item inputs and explain its O(n) time and space.",
          "تحقق من firstDuplicate بمدخلات فارغة ومفردة ومكررة و50,000 عنصر واشرح زمنها O(n) ومساحتها O(n).",
        ),
        explanation: [
          bi(
            "Use performance.now() to time firstDuplicate on 50,000 unique IDs and on 50,000 IDs with a duplicate near the end. Confirm both finish quickly and state why the Set uses O(n) extra space in the worst case.",
            "استخدم performance.now() لقياس زمن firstDuplicate على 50,000 معرف فريد وعلى 50,000 معرف مع تكرار قرب النهاية. تأكد من سرعة الاثنين واذكر لماذا يستخدم Set مساحة إضافية O(n) في أسوأ حالة.",
          ),
        ],
        code: [
          {
            label: "large.mjs",
            language: "ts",
            code: `function firstDuplicate(ids) {
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return null;
}
const unique = Array.from({ length: 50000 }, (_, i) => "id-" + i);
const withDup = [...unique, "id-25"];
const start = performance.now();
console.log(firstDuplicate(unique));   // null
console.log(firstDuplicate(withDup));  // id-25
console.log("firstDuplicate ok in", Math.round(performance.now() - start), "ms");`,
          },
        ],
        expected: bi(
          "The unique list returns null, the list with the extra id-25 returns id-25, and both finish in a few milliseconds with a single pass.",
          "تعيد القائمة الفريدة القيمة null وتعيد القائمة التي فيها id-25 الإضافي القيمة id-25 وينتهي الاثنان في بضع ملي ثوانٍ بمرور واحد.",
        ),
        verify: bi(
          "Run node large.mjs and explain why the nested-loop version would take far longer on the same 50,000 items and would use O(1) extra space instead.",
          "شغّل node large.mjs واشرح لماذا تستغرق النسخة ذات الحلقتين المتداخلتين وقتاً أطول بكثير على 50,000 عنصر نفسها وتستخدم O(1) مساحة إضافية بدلاً من ذلك.",
        ),
      },
    ],
    finalResult: bi(
      "You can turn a vague problem into pseudocode, spot O(n), O(log n) and O(n²) patterns, compare linear search with a Map index using real counts and test edge cases deliberately.",
      "تستطيع تحويل مشكلة غامضة إلى شيفرة زائفة وتمييز أنماط O(n) وO(log n) وO(n²) ومقارنة البحث الخطي بفهرس Map بأعداد حقيقية واختبار حالات الحافة بقصد.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These four habits turn simple features into slow screens or brittle logic even when the code looks clean.",
      "تحوّل هذه العادات الأربع الميزات البسيطة إلى شاشات بطيئة أو منطق هش حتى عندما يبدو الكود نظيفاً.",
    ),
    items: [
      {
        id: "nested-array-search",
        title: bi("Calling find or includes inside a loop over the same data", "استدعاء find أو includes داخل حلقة على البيانات نفسها"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function markPresent(ids: number[], records: { id: number }[]) {
  return ids.map((id) => records.find((record) => record.id === id));
  // n ids × up to n records each = O(n²) comparisons
}`,
        },
        why: bi(
          "Each find scans up to n records, and it runs once per id. With 10,000 ids and 10,000 records that is up to 100 million comparisons, which can freeze a mobile JS thread and drop frames.",
          "يمسح كل find حتى n سجلاً وهو يعمل مرة لكل معرف. ومع 10,000 معرف و10,000 سجل تكون النتيجة حتى 100 مليون مقارنة قد تجمّد خيط JavaScript في الهاتف وتُسقط الإطارات.",
        ),
        error: "The screen stutters or freezes as the lists grow to thousands of rows.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function markPresent(ids: number[], records: { id: number }[]) {
  const byId = new Map(records.map((record) => [record.id, record]));
  return ids.map((id) => byId.get(id));
}`,
        },
        fixExplanation: bi(
          "Build a Map once in O(n), then look up each id in O(1) average time for O(n + m) total. The same idea applies to Set membership for dedupe.",
          "ابنِ Map مرة واحدة في O(n) ثم ابحث عن كل معرف في O(1) في المتوسط ليكون المجموع O(n + m). وتنطبق الفكرة نفسها على عضوية Set لإزالة التكرار.",
        ),
      },
      {
        id: "includes-dedupe",
        title: bi("Deduplicating with includes inside a loop", "إزالة التكرار بـ includes داخل حلقة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const unique: string[] = [];
for (const id of ids) {
  if (!unique.includes(id)) unique.push(id); // scans the growing result every time
}`,
        },
        why: bi(
          "includes scans the whole result array, which grows toward n, so the loop does roughly n² / 2 comparisons. A Set answers has in O(1) average time and already ignores duplicates.",
          "يمسح includes كل مصفوفة النتيجة التي تنمو نحو n لذا تنفذ الحلقة نحو n² / 2 مقارنة. أما Set فيجيب على has في O(1) في المتوسط ويتجاهل التكرار أصلاً.",
        ),
        error: "Deduplicating 50,000 ids takes seconds instead of milliseconds.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const unique = [...new Set(ids)]; // O(n) time, preserves first-seen order`,
        },
        fixExplanation: bi(
          "Let Set perform has/add in O(1) average time and spread the result back into an array when array methods are needed.",
          "دع Set ينفذ has/add في O(1) في المتوسط وانشر النتيجة إلى مصفوفة عند الحاجة إلى دوال المصفوفات.",
        ),
      },
      {
        id: "missing-edge-cases",
        title: bi("Assuming every lookup finds a record", "افتراض أن كل بحث يجد سجلاً"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function getUserName(users: { id: number; name: string }[], id: number) {
  return users.find((user) => user.id === id)!.name;
}
console.log(getUserName([], 1)); // TypeError: Cannot read properties of undefined`,
        },
        why: bi(
          "find returns undefined when no record matches, which happens for empty lists, stale ids and typos. Applying ! or reading a property immediately crashes at runtime; duplicate ids also mean find returns the first match and hides later ones.",
          "تعيد find القيمة undefined عندما لا يطابق أي سجل وهو ما يحدث في القوائم الفارغة والمعرفات القديمة والأخطاء المطبعية. واستخدام ! أو قراءة خاصية مباشرة ينهار وقت التشغيل؛ كما تعني المعرفات المكررة أن find يعيد أول تطابق ويخفي اللاحقين.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'name')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function findUserName(users: { id: number; name: string }[], id: number): string {
  const user = users.find((item) => item.id === id);
  return user ? user.name : "Unknown user";
}
console.log(findUserName([], 1)); // Unknown user`,
        },
        fixExplanation: bi(
          "Treat missing matches as a normal return path and test empty, missing and duplicate inputs. When duplicates matter, define whether the first or last record wins in your index policy.",
          "عامل غياب التطابق كمسار إعادة عادي واختبر المدخلات الفارغة والمفقودة والمكررة. وعندما تهم التكرارات فحدد في سياسة فهرسك هل يفوز السجل الأول أم الأخير.",
        ),
      },
      {
        id: "premature-index",
        title: bi("Building an index when a single scan is enough", "بناء فهرس عندما يكفي مسح واحد"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function findOnce(records: { id: number }[], id: number) {
  const index = new Map(records.map((record) => [record.id, record])); // O(n) build
  return index.get(id); // used exactly once
}`,
        },
        why: bi(
          "Big O hides constants and allocation cost. For one lookup on a small list, building a Map does the same O(n) pass as a linear scan plus allocations and extra memory, so it is slower and uses O(n) extra space for no benefit.",
          "يخفي Big O الثوابت وتكلفة التخصيص. فلبحث واحد في قائمة صغيرة يقوم بناء Map بالمرور O(n) نفسه الذي يقوم به المسح الخطي إضافة إلى التخصيصات والذاكرة الإضافية لذا يكون أبطأ ويستخدم O(n) مساحة إضافية بلا فائدة.",
        ),
        error: "Extra memory and setup time with no measurable speedup.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function findOnce(records: { id: number }[], id: number) {
  for (const record of records) {
    if (record.id === id) return record;
  }
  return undefined;
}
// Build a Map only when the same collection is searched repeatedly.`,
        },
        fixExplanation: bi(
          "Start with the simplest correct approach, measure with realistic input and introduce an index when repeated lookups make the O(n + m) win worth the O(n) memory.",
          "ابدأ بأبسط أسلوب صحيح وقِس بمدخل واقعي وأدخل الفهرس عندما تجعل عمليات البحث المتكررة مكسب O(n + m) يستحق ذاكرة O(n).",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write and run both tasks in Node.js, verifying normal inputs and edge cases (empty, duplicate, missing and large inputs).",
      "اكتب المهمتين وشغّلهما في Node.js مع التحقق من المدخلات العادية وحالات الحافة (الفارغة والمكررة والمفقودة والكبيرة).",
    ),
    tasks: [
      {
        id: "linear-vs-indexed",
        kind: "code",
        title: bi("Compare linear search and indexed lookup", "قارن البحث الخطي بالبحث المفهرس"),
        instructions: [
          bi(
            "Write linearSearch(records, id) that returns the matching record and the number of comparisons, and buildIndex(records) plus indexedSearch(index, id) for a Map index. Define and document which duplicate wins in the index.",
            "اكتب linearSearch(records, id) التي تعيد السجل المطابق وعدد المقارنات وbuildIndex(records) مع indexedSearch(index, id) لفهرس Map. وحدّد ووثّق أي سجل مكرر يفوز في الفهرس.",
          ),
          bi(
            "Compare total comparisons for 100 lookups at n = 100 and n = 1,000, including the first id, last id and a missing id. Test an empty records array and a list with duplicate ids.",
            "قارن إجمالي المقارنات لـ 100 عملية بحث عند n = 100 وn = 1,000 بما فيها المعرف الأول والأخير ومعرف مفقود. واختبر مصفوفة سجلات فارغة وقائمة بمعرفات مكررة.",
          ),
        ],
        hints: [
          bi(
            "Count one comparison for every record inspected by linearSearch, and one step for each Map.set plus one probe for each Map.get.",
            "اعتمد مقارنة واحدة لكل سجل يفحصه linearSearch وخطوة لكل Map.set وفحصاً واحداً لكل Map.get.",
          ),
          bi(
            "If you set duplicate keys in order with index.set, the last duplicate overwrites the value; document that policy or guard with !index.has(id) to keep the first.",
            "إذا ضبطت المفاتيح المكررة بالترتيب عبر index.set فإن آخر تكرار يستبدل القيمة؛ وثّق تلك السياسة أو احمِ بـ !index.has(id) للإبقاء على الأول.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type User = { id: number; name: string };

function linearSearch(records: User[], id: number) {
  let comparisons = 0;
  for (const record of records) {
    comparisons++;
    if (record.id === id) return { record, comparisons };
  }
  return { record: undefined, comparisons };
}

function buildIndex(records: User[]) {
  const index = new Map<number, User>();
  let steps = 0;
  for (const record of records) {
    steps++;
    index.set(record.id, record); // last duplicate wins
  }
  return { index, steps };
}

const makeRecords = (n: number): User[] =>
  Array.from({ length: n }, (_, i) => ({ id: i + 1, name: "User " + (i + 1) }));

for (const n of [100, 1000]) {
  const records = makeRecords(n);
  const lookups = Array.from({ length: 100 }, (_, i) => (i % 3 === 0 ? 1 : i % 3 === 1 ? n : n + 1));
  let linearComparisons = 0;
  for (const id of lookups) linearComparisons += linearSearch(records, id).comparisons;
  const { index, steps } = buildIndex(records);
  let probes = 0;
  for (const id of lookups) { probes++; index.get(id); }
  console.log("n =", n, "linear:", linearComparisons, "indexed:", steps + probes);
}
// n = 100  linear: 6634   indexed: 200
// n = 1000 linear: 66034  indexed: 1100
console.log(linearSearch([], 1));                       // { record: undefined, comparisons: 0 }
const dup = [{ id: 1, name: "First" }, { id: 1, name: "Last" }];
console.log(buildIndex(dup).index.get(1)?.name);       // Last (last duplicate wins)`,
        },
        expected: bi(
          "At n = 100 linear uses 6,634 comparisons versus 200 index operations, and at n = 1,000 linear uses 66,034 versus 1,100; empty input uses 0 comparisons and the documented last duplicate wins.",
          "عند n = 100 يستخدم البحث الخطي 6,634 مقارنة مقابل 200 عملية للفهرس وعند n = 1,000 يستخدم 66,034 مقابل 1,100؛ والمدخل الفارغ يستخدم 0 مقارنات ويفوز آخر تكرار موثق.",
        ),
        verify: bi(
          "Run the script, confirm the counts match the formulas, and state the time and space complexity of each approach in a comment.",
          "شغّل السكربت وتأكد من مطابقة الأعداد للصيغ واذكر تعقيد الوقت والمساحة لكل أسلوب في تعليق.",
        ),
      },
      {
        id: "first-duplicate",
        kind: "code",
        title: bi("Deduplicate and find the first duplicate in O(n)", "أزل التكرار واعثر على أول مكرر في O(n)"),
        instructions: [
          bi(
            "Write uniqueIds(ids) and firstDuplicate(ids) using a Set so each runs in a single pass. Test empty input, one item, no duplicates, duplicates adjacent and far apart, and mixed 1 and \"1\".",
            "اكتب uniqueIds(ids) وfirstDuplicate(ids) باستخدام Set ليعمل كل منهما في مرور واحد. اختبر المدخل الفارغ والعنصر الواحد وبلا تكرار وتكراراً متجاوراً وبعيداً وقيم 1 و\"1\" المختلطة.",
          ),
          bi(
            "Then create a 50,000-item array with a duplicate near the end, time firstDuplicate with performance.now() and explain its O(n) time and O(n) space.",
            "ثم أنشئ مصفوفة من 50,000 عنصر مع تكرار قرب النهاية وقِس زمن firstDuplicate بـ performance.now() واشرح زمنها O(n) ومساحتها O(n).",
          ),
        ],
        hints: [
          bi(
            "firstDuplicate: check seen.has(id) before seen.add(id); the first repeat returns immediately.",
            "firstDuplicate: افحص seen.has(id) قبل seen.add(id)؛ وأول تكرار يُعاد فوراً.",
          ),
          bi(
            "The worst case for space is all items unique, so the Set holds n entries. Mixed 1 and \"1\" stay distinct because Set uses SameValueZero.",
            "أسوأ حالة للمساحة هي أن تكون كل العناصر فريدة فيحمل Set عدد n مدخلاً. وتبقى 1 و\"1\" مختلفتين لأن Set تستخدم SameValueZero.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function uniqueIds<T>(ids: T[]): T[] {
  return [...new Set(ids)];
}
function firstDuplicate<T>(ids: T[]): T | null {
  const seen = new Set<T>();
  for (const id of ids) {
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return null;
}
console.log(uniqueIds([]));                        // []
console.log(uniqueIds([1, "1", 1, "1"]));          // [1, "1"]
console.log(firstDuplicate([]));                   // null
console.log(firstDuplicate(["a"]));                // null
console.log(firstDuplicate(["a", "b"]));           // null
console.log(firstDuplicate(["a", "b", "a", "c"])); // a
console.log(firstDuplicate(["a", "b", "b", "a"])); // b
const big = Array.from({ length: 50000 }, (_, i) => "id-" + i);
big.push("id-42");
const start = performance.now();
const duplicate = firstDuplicate(big);
console.log(duplicate, "found in", Math.round(performance.now() - start), "ms"); // id-42`,
        },
        expected: bi(
          "Edge inputs return [] and null, the first far-apart duplicate returns a, adjacent duplicates return b, and the 50,000-item array returns id-42 in a few milliseconds with one pass.",
          "تعيد مدخلات الحافة [] وnull ويعيد التكرار البعيد الأول a ويعيد التكرار المتجاور b وتعید مصفوفة 50,000 عنصر القيمة id-42 في بضع ملي ثوانٍ بمرور واحد.",
        ),
        verify: bi(
          "Run the script and explain why a nested loop would be O(n²) time but O(1) space, while the Set version is O(n) time and O(n) space.",
          "شغّل السكربت واشرح لماذا تكون الحلقة المتداخلة O(n²) زمناً وO(1) مساحة بينما نسخة Set هي O(n) زمناً وO(n) مساحة.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both tasks run with empty, duplicate, missing and large inputs and you can state each complexity.",
      "حدّد معايير بعد تشغيل المهمتين بمدخلات فارغة ومكررة ومفقودة وكبيرة وقدرتك على ذكر كل تعقيد.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-nested",
        kind: "mcq",
        prompt: bi(
          "What is the time complexity of two loops nested over the same array of length n?",
          "ما التعقيد الزمني لحلقتين متداخلتين على المصفوفة نفسها بطول n؟",
        ),
        options: [
          {
            text: bi("O(n²)", "O(n²)"),
            correct: true,
            feedback: bi(
              "Correct. The inner loop runs n times for each of the n outer iterations, giving n × n operations.",
              "صحيح. تعمل الحلقة الداخلية n مرة لكل تكرار من n في الخارج فتعطي n × n عملية.",
            ),
          },
          {
            text: bi("O(n)", "O(n)"),
            feedback: bi(
              "Incorrect. O(n) is a single loop over the array; nesting multiplies the work.",
              "غير صحيح. O(n) حلقة واحدة على المصفوفة أما التداخل فيضاعف العمل.",
            ),
          },
          {
            text: bi("O(log n)", "O(log n)"),
            feedback: bi(
              "Incorrect. Logarithmic time comes from halving the range each step, not from nested loops.",
              "غير صحيح. الزمن اللوغاريتمي يأتي من تنصيف المدى كل خطوة لا من الحلقات المتداخلة.",
            ),
          },
          {
            text: bi("O(2n)", "O(2n)"),
            feedback: bi(
              "Incorrect. Two sequential loops would be O(2n) = O(n); nested loops multiply rather than add.",
              "غير صحيح. الحلقتان المتتاليتان تكونان O(2n) = O(n) أما المتداخلتان فتضربان ولا تجمعان.",
            ),
          },
        ],
      },
      {
        id: "quiz-indexed",
        kind: "mcq",
        prompt: bi(
          "Building a Map from n records once and performing m lookups by key costs:",
          "بناء Map من n سجلاً مرة واحدة وتنفيذ m عملية بحث بالمفتاح يكلف:",
        ),
        options: [
          {
            text: bi(
              "O(n + m) time and O(n) extra space",
              "زمن O(n + m) ومساحة إضافية O(n)",
            ),
            correct: true,
            feedback: bi(
              "Correct. One O(n) build pass, m average O(1) lookups and n entries stored in the Map.",
              "صحيح. مرور بناء واحد O(n) وm عملية بحث بـ O(1) في المتوسط وn مدخلاً مخزنة في Map.",
            ),
          },
          {
            text: bi(
              "O(n × m) time and O(1) extra space",
              "زمن O(n × m) ومساحة إضافية O(1)",
            ),
            feedback: bi(
              "Incorrect. That describes scanning the whole array for every lookup, not using a Map.",
              "غير صحيح. ذلك يصف مسح المصفوفة كاملة لكل بحث لا استخدام Map.",
            ),
          },
          {
            text: bi(
              "O(m log n) time and O(1) extra space",
              "زمن O(m log n) ومساحة إضافية O(1)",
            ),
            feedback: bi(
              "Incorrect. Map lookups do not halve a range and the index itself uses O(n) space.",
              "غير صحيح. عمليات البحث في Map لا تنصّف مدى والفهرس نفسه يستخدم O(n) مساحة.",
            ),
          },
          {
            text: bi(
              "O(n) time and O(1) extra space because the Map is free",
              "زمن O(n) ومساحة إضافية O(1) لأن Map مجانية",
            ),
            feedback: bi(
              "Incorrect. The Map stores n entries, so it uses O(n) additional memory.",
              "غير صحيح. تخزّن Map عدد n مدخلاً لذا تستخدم O(n) ذاكرة إضافية.",
            ),
          },
        ],
      },
      {
        id: "quiz-array-cost",
        kind: "mcq",
        prompt: bi(
          "Which array operation is O(n) in the worst case?",
          "أي عملية مصفوفة هي O(n) في أسوأ حالة؟",
        ),
        options: [
          {
            text: bi("values.includes(target)", "values.includes(target)"),
            correct: true,
            feedback: bi(
              "Correct. includes may scan every element before deciding the target is absent.",
              "صحيح. قد تمسح includes كل عنصر قبل أن تقرر غياب الهدف.",
            ),
          },
          {
            text: bi("values[0]", "values[0]"),
            feedback: bi(
              "Incorrect. Index access is a single O(1) lookup.",
              "غير صحيح. الوصول بالفهرس بحث واحد O(1).",
            ),
          },
          {
            text: bi("values.length", "values.length"),
            feedback: bi(
              "Incorrect. Reading length is O(1).",
              "غير صحيح. قراءة length هي O(1).",
            ),
          },
          {
            text: bi("values.push(item) at the end", "values.push(item) في النهاية"),
            feedback: bi(
              "Incorrect. push at the end is O(1) amortized; only occasional resizing costs more.",
              "غير صحيح. push في النهاية O(1) بالإطفاء ولا يكلف أكثر إلا إعادة التحجيم العرضية.",
            ),
          },
        ],
      },
      {
        id: "quiz-space",
        kind: "mcq",
        prompt: bi(
          "What is the auxiliary space complexity of [...new Set(values)] for n values?",
          "ما تعقيد المساحة الإضافية لـ [...new Set(values)] لـ n قيمة؟",
        ),
        options: [
          {
            text: bi("O(n)", "O(n)"),
            correct: true,
            feedback: bi(
              "Correct. The Set and the result array can each hold up to n items, so extra memory grows linearly.",
              "صحيح. قد يحمل Set ومصفوفة النتيجة حتى n عنصراً لكل منهما لذا تنمو الذاكرة الإضافية خطياً.",
            ),
          },
          {
            text: bi("O(1)", "O(1)"),
            feedback: bi(
              "Incorrect. O(1) would mean a fixed number of extra variables regardless of n.",
              "غير صحيح. O(1) تعني عدداً ثابتاً من المتغيرات الإضافية بصرف النظر عن n.",
            ),
          },
          {
            text: bi("O(log n)", "O(log n)"),
            feedback: bi(
              "Incorrect. The collection stores all unique values, not a logarithm of them.",
              "غير صحيح. تخزّن المجموعة كل القيم الفريدة لا لوغاريتم عددها.",
            ),
          },
          {
            text: bi("O(n²)", "O(n²)"),
            feedback: bi(
              "Incorrect. Each value is stored once; there is no nested allocation per value.",
              "غير صحيح. تُخزَّن كل قيمة مرة واحدة ولا يوجد تخصيص متداخل لكل قيمة.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "How do you approach a new algorithmic problem before writing code?",
          "كيف تقارب مشكلة خوارزمية جديدة قبل كتابة الكود؟",
        ),
        answer: bi(
          "First clarify the inputs, expected output and constraints by restating the problem in one sentence. Decompose it into small named steps and write language-neutral pseudocode. List edge cases such as empty input, a single item, duplicates, missing values and maximum size, then trace the pseudocode by hand on one normal and one edge example. Estimate time and space with Big O, reject approaches that cannot scale, implement the simplest version, and test with representative inputs including a large one. If performance matters, measure timings or count operations before adding indexes or caches.",
          "أولاً وضّح المدخلات والمخرج المتوقع والقيود بإعادة صياغة المشكلة في جملة واحدة. فكّكها إلى خطوات صغيرة مسماة واكتب شيفرة زائفة محايدة للغة. اسرد حالات الحافة مثل المدخل الفارغ والعنصر الواحد والتكرار والقيم المفقودة والحجم الأقصى ثم تتبّع الشيفرة الزائفة يدوياً على مثال عادي ومثال حافة. قدّر الوقت والمساحة بـ Big O وارفض الأساليب التي لا تتوسع ونفّذ أبسط نسخة واختبر بمدخلات تمثيلية تشمل مدخلاً كبيراً. وإذا كان الأداء مهماً فقِس الأزمنة أو عُدّ العمليات قبل إضافة الفهارس أو الذاكرات المؤقتة.",
        ),
      },
      {
        question: bi(
          "Explain Big O time and space, and compare linear search with Map-indexed lookup including tradeoffs.",
          "اشرح زمن ومساحة Big O وقارن البحث الخطي بالبحث المفهرس بـ Map بما في ذلك المقايضات.",
        ),
        answer: bi(
          "Big O describes how time or extra memory grows as input size n increases, ignoring constants and lower-order terms; we usually mean worst-case time and auxiliary space. Linear search scans until a match: best O(1), worst and average O(n), with O(1) extra space and no setup, which is fine for one lookup on a small or unsorted list. Indexed lookup builds a Map once in O(n) time and O(n) space, then answers each lookup in O(1) average time, so n records and m lookups cost O(n + m) instead of O(n·m). The index adds memory and build time, depends on a stable key and forces a duplicate policy, so build it when repeated lookups justify the cost and measure rather than assume for tiny inputs.",
          "يصف Big O كيف ينمو الوقت أو الذاكرة الإضافية مع زيادة حجم المدخل n مع تجاهل الثوابت والحدود الدنيا؛ ونقصد عادةً زمن أسوأ حالة والمساحة الإضافية. يمسح البحث الخطي حتى يجد تطابقاً: أفضل حالة O(1) وأسوأ ومتوسط O(n) مع O(1) مساحة إضافية وبلا إعداد وهو مناسب لبحث واحد في قائمة صغيرة أو غير مرتبة. أما البحث المفهرس فيبني Map مرة واحدة في زمن O(n) ومساحة O(n) ثم يجيب عن كل بحث في زمن O(1) في المتوسط لذا تكلف n سجلاً وm عملية بحث O(n + m) بدلاً من O(n·m). ويضيف الفهرس ذاكرة وزمن بناء ويعتمد على مفتاح مستقر ويفرض سياسة للتكرارات فابنِه عندما تبرر عمليات البحث المتكررة التكلفة وقِس بدلاً من الافتراض للمدخلات الصغيرة.",
        ),
      },
    ],
    summary: [
      bi(
        "Restate the problem, decompose it into named steps, write pseudocode and list edge cases before coding.",
        "أعد صياغة المشكلة وفكّكها إلى خطوات مسماة واكتب شيفرة زائفة واسرد حالات الحافة قبل البرمجة.",
      ),
      bi(
        "Big O describes growth in time and auxiliary space: O(1), O(log n), O(n), O(n log n) and O(n²) are the common classes.",
        "يصف Big O النمو في الوقت والمساحة الإضافية: O(1) وO(log n) وO(n) وO(n log n) وO(n²) هي الرتب الشائعة.",
      ),
      bi(
        "Array indexes, push and pop are O(1) amortized, but includes, find, filter, splice, shift and unshift are O(n); Map and Set operations are O(1) average.",
        "فهرسة المصفوفة وpush وpop هي O(1) بالإطفاء بينما includes وfind وfilter وsplice وshift وunshift هي O(n)؛ وعمليات Map وSet هي O(1) في المتوسط.",
      ),
      bi(
        "Linear search is O(n) per lookup with O(1) extra space; a Map index costs O(n) build and O(n) space, then O(1) per lookup for O(n + m) total.",
        "البحث الخطي O(n) لكل بحث بمساحة إضافية O(1)؛ وفهرس Map يكلف بناء O(n) ومساحة O(n) ثم O(1) لكل بحث ليكون المجموع O(n + m).",
      ),
    ],
    mastery: [
      bi(
        "I can decompose a problem into pseudocode and test it on edge cases before coding.",
        "أستطيع تفكيك المشكلة إلى شيفرة زائفة واختبارها على حالات الحافة قبل البرمجة.",
      ),
      bi(
        "I can label loops, array methods and collection operations with their Big O time and space costs.",
        "أستطيع وسم الحلقات ودوال المصفوفات وعمليات المجموعات بتكاليف الوقت والمساحة بـ Big O.",
      ),
      bi(
        "I can explain why O(n²) hides in find/includes inside loops and fix it with Map or Set.",
        "أستطيع شرح سبب اختباء O(n²) في find/includes داخل الحلقات وإصلاحه بـ Map أو Set.",
      ),
      bi(
        "I can compare linear search and an indexed lookup with operation counts and choose based on repetitions and memory.",
        "أستطيع مقارنة البحث الخطي بالبحث المفهرس بأعداد العمليات والاختيار بناءً على التكرار والذاكرة.",
      ),
    ],
  },
};
