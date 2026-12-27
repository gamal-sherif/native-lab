import { bi, type AuthoredLesson } from "../types";

export const dataStructuresAlgorithms: AuthoredLesson = {
  id: "m02-v5-02",
  moduleId: "m02",
  demo: "jsStructures",
  cover: "jsStructures",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Data structures decide how cheaply you can add, find and remove data; algorithms are the step-by-step procedures that use them. A stack is last-in-first-out, a queue is first-in-first-out, Map and Set give fast lookup and membership, and binary search finds a value in sorted data in O(log n) by halving the range each step.`,
      `تحدد هياكل البيانات مدى رخص إضافة البيانات والبحث عنها وحذفها؛ والخوارزميات هي الإجراءات المتسلسلة التي تستخدمها. المكدس آخر داخل أول خارج والطابور أول داخل أول خارج وMap وSet يمنحان بحثاً وعضوية سريعين والبحث الثنائي يجد قيمة في بيانات مرتبة في O(log n) بتنصيف المدى كل خطوة.`,
    ),
    why: bi(
      `Queues power offline sync, uploads and task runners where fairness means serving the oldest item first, while stacks power undo history and navigation. Binary search is the classic example of why sorted preconditions and loop boundaries matter: it is dramatically faster than a linear scan but silently returns wrong answers on unsorted data. Using array.shift() as a queue quietly turns n dequeues into O(n²), so knowing the cost of each operation prevents real frozen screens.`,
      `تشغّل الطوابير المزامنة دون اتصال والرفعات ومشغلات المهام حيث تعني العدالة خدمة أقدم عنصر أولاً بينما تشغّل المكدسات سجل التراجع والتنقل. والبحث الثنائي مثال كلاسيكي على أهمية الشروط المسبقة للبيانات المرتبة وحدود الحلقة: فهو أسرع بكثير من المسح الخطي لكنه يعيد نتائج خاطئة بصمت على البيانات غير المرتبة. واستخدام array.shift() كطابور يحوّل بصمت n عملية إزالة إلى O(n²) لذا تمنع معرفة تكلفة كل عملية تجميد الشاشات فعلاً.`,
    ),
    useCases: [
      {
        title: bi("Offline sync and upload queues", "طوابير المزامنة والرفع دون اتصال"),
        detail: bi(
          "Process pending actions in the order they happened with a FIFO queue so older edits are saved before newer ones.",
          "عالج الإجراءات المعلقة بالترتيب الذي حدثت به عبر طابور FIFO لتُحفظ التعديلات الأقدم قبل الأحدث.",
        ),
      },
      {
        title: bi("Undo history and navigation", "سجل التراجع والتنقل"),
        detail: bi(
          "Push actions onto a stack and pop the most recent one for undo or back navigation.",
          "ادفع الإجراءات إلى مكدس واختطف أحدثها للتراجع أو التنقل للخلف.",
        ),
      },
      {
        title: bi("Sorted lookup tables", "جداول بحث مرتبة"),
        detail: bi(
          "Find a price tier, date boundary or ID in a sorted array with binary search in O(log n), or use a Set for unsorted membership.",
          "اعثر على شريحة سعر أو حد تاريخ أو معرف في مصفوفة مرتبة بالبحث الثنائي في O(log n) أو استخدم Set للعضوية غير المرتبة.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can use arrays, Map and Set and explain average O(1) lookups.",
        "تستطيع استخدام المصفوفات وMap وSet وشرح البحث بـ O(1) في المتوسط.",
      ),
      bi(
        "You can read Big O notation and count loop iterations for simple algorithms.",
        "تستطيع قراءة ترميز Big O وعد تكرارات الحلقات للخوارزميات البسيطة.",
      ),
    ],
    objectives: [
      bi(
        "Implement stack and queue operations with clear LIFO and FIFO behavior and explain the cost of each operation.",
        "نفّذ عمليات المكدس والطابور بسلوك LIFO وFIFO واضح واشرح تكلفة كل عملية.",
      ),
      bi(
        "Implement binary search on sorted input, return an index or -1 and explain its precondition, invariant and O(log n) complexity.",
        "نفّذ البحث الثنائي على مدخل مرتب وأعد فهرساً أو -1 واشرح شرطه المسبق وثابته وتعقيده O(log n).",
      ),
      bi(
        "Choose between stack, queue, Map, Set and binary search for a problem and verify edge cases such as empty input and missing values.",
        "اختر بين المكدس والطابور وMap وSet والبحث الثنائي لمشكلة وتحقق من حالات الحافة مثل المدخل الفارغ والقيم المفقودة.",
      ),
    ],
    outcomes: [
      bi(
        "You can implement a Queue whose dequeue is amortized O(1) and prove FIFO order with interleaved enqueue and dequeue calls.",
        "تستطيع تنفيذ Queue تكون إزالتها من المقدمة O(1) بالإطفاء وإثبات ترتيب FIFO باستدعاءات إدخال وإزالة متداخلة.",
      ),
      bi(
        "You can write binarySearch that handles empty, single, first, last and missing targets without infinite loops.",
        "تستطيع كتابة binarySearch تتعامل مع الأهداف الفارغة والمفردة والأولى والأخيرة والمفقودة دون حلقات لا نهائية.",
      ),
      bi(
        "You can solve two-sum and first-duplicate with Map and Set in O(n) and explain the space tradeoff.",
        "تستطيع حل مجموع عددين وأول عنصر مكرر بـ Map وSet في O(n) وشرح مقايضة المساحة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `A data structure is a way of organizing values; an algorithm is a finite sequence of steps that uses it. Choosing the wrong structure makes a good algorithm slow, and ignoring an algorithm's precondition makes a fast one wrong. Stack, queue, Map, Set and binary search cover a large share of everyday app code.`,
      `هيكل البيانات طريقة لتنظيم القيم والخوارزمية تسلسل منتهٍ من الخطوات يستخدمه. واختيار الهيكل الخاطئ يُبطئ خوارزمية جيدة وتجاهل الشرط المسبق للخوارزمية يجعل السريعة خاطئة. ويغطي المكدس والطابور وMap وSet والبحث الثنائي حصة كبيرة من كود التطبيقات اليومي.`,
    ),
    sections: [
      {
        id: "stacks-queues",
        heading: bi("Stacks and queues: LIFO and FIFO", "المكدسات والطوابير: LIFO وFIFO"),
        body: [
          bi(
            `A stack is last-in, first-out: push adds to the top, pop removes and returns the top and peek reads it without removing. A plain array is an efficient stack because push and pop at the end are O(1) amortized. Use a stack for undo history, navigation back stacks, bracket matching, depth-first traversal and the call stack itself. Always handle the empty case because pop on an empty array returns undefined.`,
            `المكدس آخر داخل أول خارج: تضيف push إلى القمة وتزيل pop القمة وتعيدها وتقرأ peek القمة دون إزالتها. والمصفوفة العادية مكدس فعال لأن push وpop في النهاية O(1) بالإطفاء. واستخدم المكدس لسجل التراجع ومكدسات الرجوع في التنقل ومطابقة الأقواس والمرور بالعمق ومكدس الاستدعاءات نفسه. وعالج حالة الفراغ دائماً لأن pop على مصفوفة فارغة يعيد undefined.`,
          ),
          bi(
            `A queue is first-in, first-out: enqueue adds at the back, dequeue removes from the front and peek reads the front. Using array.shift() for dequeue is a trap: every shift moves every remaining element down one index, which is O(n) per call and O(n²) for n dequeues. Implement a queue with an array plus a head index, compacting when the head passes half the array, or use two stacks or a linked list. Then enqueue, dequeue and peek are O(1) amortized.`,
            `الطابور أول داخل أول خارج: تضيف enqueue في الخلف وتزيل dequeue من المقدمة وتقرأ peek المقدمة. واستخدام array.shift() للإزالة فخ: فكل shift ينقل كل العناصر المتبقية فهرساً للأسفل أي O(n) لكل استدعاء وO(n²) لـ n عملية إزالة. ونفّذ طابوراً بمصفوفة مع فهرس رأس مع ضغط عندما يتجاوز الرأس نصف المصفوفة أو استخدم مكدسين أو قائمة مترابطة. وعندها تكون enqueue وdequeue وpeek هي O(1) بالإطفاء.`,
          ),
        ],
        code: [
          {
            label: "Stack with an array and a queue with a head index",
            language: "ts",
            code: `const history: string[] = [];
history.push("home");
history.push("search");
history.push("detail");
console.log(history.pop());          // "detail" (LIFO)
console.log(history.at(-1));         // "search" (peek)

class Queue<T> {
  #items: T[] = [];
  #head = 0;

  enqueue(value: T): void {
    this.#items.push(value);
  }

  dequeue(): T | undefined {
    if (this.#head >= this.#items.length) return undefined;
    const value = this.#items[this.#head];
    this.#items[this.#head] = undefined as T; // release reference for GC
    this.#head += 1;
    if (this.#head * 2 >= this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }
    return value;
  }

  peek(): T | undefined {
    return this.#items[this.#head];
  }

  get size(): number {
    return this.#items.length - this.#head;
  }
}

const queue = new Queue<string>();
queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");
console.log(queue.dequeue(), queue.peek(), queue.size); // "A" "B" 2`,
          },
        ],
        terms: [
          {
            term: "Stack",
            definition: bi(
              "A last-in, first-out collection where push, pop and peek operate at the top end.",
              "مجموعة آخر داخل أول خارج حيث تعمل push وpop وpeek عند الطرف الأعلى.",
            ),
          },
          {
            term: "Queue",
            definition: bi(
              "A first-in, first-out collection where enqueue adds at the back and dequeue removes from the front.",
              "مجموعة أول داخل أول خارج حيث تضيف enqueue في الخلف وتزيل dequeue من المقدمة.",
            ),
          },
          {
            term: "Amortized cost",
            definition: bi(
              "The average cost per operation across a long sequence; an occasional expensive resize is spread over many cheap calls.",
              "متوسط تكلفة العملية عبر تسلسل طويل؛ فإعادة التحجيم المكلفة أحياناً تُوزَّع على استدعاءات رخيصة كثيرة.",
            ),
          },
          {
            term: "Loop invariant",
            definition: bi(
              "A condition that is true before and after every iteration; in binary search the target, if present, stays inside the current range.",
              "شرط يظل صحيحاً قبل كل تكرار وبعده؛ وفي البحث الثنائي يبقى الهدف إن وُجد داخل المدى الحالي.",
            ),
          },
        ],
      },
      {
        id: "map-set-tools",
        heading: bi("Map and Set as algorithm building blocks", "Map وSet كلبنات للخوارزميات"),
        body: [
          bi(
            `Set answers membership in O(1) average time, which makes it ideal for seen/visited tracking, duplicate detection and cycle checks. Map stores one value per key in O(1) average time, ideal for indexes, frequency counters, grouping and storing the position where a value was seen. Both are iterable and preserve insertion order, so you can combine them with queues and arrays without extra sorting.`,
            `تجيب Set عن العضوية في زمن O(1) في المتوسط مما يجعلها مثالية لتتبع ما رُئي أو زُور وكشف التكرار وفحص الدورات. ويخزّن Map قيمة واحدة لكل مفتاح في زمن O(1) في المتوسط وهو مثالي للفهارس وعدادات التكرار والتجميع وحفظ موضع رؤية القيمة. وكلاهما قابل للتكرار ويحافظ على ترتيب الإدخال فتدمجهما مع الطوابير والمصفوفات دون ترتيب إضافي.`,
          ),
          bi(
            `Two classic patterns show the power of these tools. Two-sum stores each number's index in a Map and checks for target - current as it scans once, giving O(n) time and O(n) space instead of nested loops. Breadth-first search keeps a queue of nodes to visit and a Set of visited nodes so each node enters the queue once. Both patterns trade O(n) extra memory for a large time win.`,
            `يُظهر نمطان كلاسيكيان قوة هاتين الأداتين. فمجموع عددين يخزّن فهرس كل عدد في Map ويفحص target - current أثناء المسح مرة واحدة فيمنح O(n) زمناً وO(n) مساحة بدلاً من الحلقات المتداخلة. والبحث بالعرض يحفظ طابوراً للعقد التي ستُزار وSet للعقد المزارة كي تدخل كل عقدة الطابور مرة واحدة. ويقايض النمطان O(n) ذاكرة إضافية بمكسب كبير في الوقت.`,
          ),
        ],
        code: [
          {
            label: "Two-sum with a Map",
            language: "ts",
            code: `function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) return [seen.get(complement)!, i];
    seen.set(nums[i], i);
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 3], 6));         // [0, 1] (duplicates work)
console.log(twoSum([], 9));             // null
console.log(twoSum([1, 2, 3], 7));      // null`,
          },
        ],
      },
      {
        id: "binary-search",
        heading: bi("Binary search: halving a sorted range", "البحث الثنائي: تنصيف مدى مرتب"),
        body: [
          bi(
            `Binary search requires the array to be sorted in ascending order according to the comparison you use. Keep two indexes, low and high, that bound the range where the target can still be. The loop invariant is that if the target exists, its index lies in [low, high]. On each step compute mid, compare sorted[mid] with target, and discard the half that cannot contain it by moving low to mid + 1 or high to mid - 1.`,
            `يتطلب البحث الثنائي أن تكون المصفوفة مرتبة تصاعدياً حسب المقارنة التي تستخدمها. احفظ فهرسين low وhigh يحدّان المدى الذي قد يوجد فيه الهدف. وثابت الحلقة هو أن فهرس الهدف إن وُجد يقع داخل [low, high]. وفي كل خطوة احسب mid وقارن sorted[mid] بالهدف واطرح النصف الذي لا يمكن أن يحتويه بنقل low إلى mid + 1 أو high إلى mid - 1.`,
          ),
          bi(
            `Each comparison halves the remaining range, so the loop runs at most O(log n) times and uses O(1) extra space in its iterative form. For one million items that is about 20 comparisons instead of a million. Duplicates are allowed but return some matching index, not necessarily the first; a lower-bound variant finds the first occurrence. Applying binary search to unsorted data fails silently, and using the default sort() on numbers sorts them as strings, so always pass a numeric comparator or sort before searching.`,
            `تقسم كل مقارنة المدى المتبقي نصفين لذا تعمل الحلقة O(log n) مرة على الأكثر وتستخدم O(1) مساحة إضافية في صيغتها التكرارية. فمليون عنصر يحتاج نحو 20 مقارنة بدلاً من مليون. والتكرارات مسموحة لكنها تعيد فهرساً مطابقاً ما لا يلزم أن يكون الأول؛ ونسخة الحد الأدنى تجد أول ظهور. وتطبيق البحث الثنائي على بيانات غير مرتبة يفشل بصمت واستخدام sort() الافتراضي على الأعداد يرتبها كنصوص لذا مرّر دائماً مقارناً رقمياً أو رتّب قبل البحث.`,
          ),
        ],
        code: [
          {
            label: "Iterative binary search",
            language: "ts",
            code: `function binarySearch(sorted: number[], target: number): number {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    const value = sorted[mid];
    if (value === target) return mid;
    if (value < target) low = mid + 1; // discard left half
    else high = mid - 1;               // discard right half
  }
  return -1;
}

const ids = [3, 8, 12, 19, 25, 31, 44];
console.log(binarySearch(ids, 19)); // 3
console.log(binarySearch(ids, 3));  // 0
console.log(binarySearch(ids, 44)); // 6
console.log(binarySearch(ids, 20)); // -1
console.log(binarySearch([], 5));   // -1
console.log([10, 9, 1].sort());              // [1, 10, 9] — string order!
console.log([10, 9, 1].sort((a, b) => a - b)); // [1, 9, 10] — numeric order`,
          },
        ],
        table: {
          caption: bi(
            "Worst-case comparisons: linear scan versus binary search",
            "مقارنات أسوأ حالة: المسح الخطي مقابل البحث الثنائي",
          ),
          headers: [
            bi("Sorted items n", "العناصر المرتبة n"),
            bi("Linear search O(n)", "البحث الخطي O(n)"),
            bi("Binary search O(log n)", "البحث الثنائي O(log n)"),
          ],
          rows: [
            [
              bi("n = 10", "n = 10"),
              bi("10 comparisons", "10 مقارنات"),
              bi("at most 4", "4 على الأكثر"),
            ],
            [
              bi("n = 1,000", "n = 1,000"),
              bi("1,000 comparisons", "1,000 مقارنة"),
              bi("at most 10", "10 على الأكثر"),
            ],
            [
              bi("n = 1,000,000", "n = 1,000,000"),
              bi("1,000,000 comparisons", "1,000,000 مقارنة"),
              bi("at most 20", "20 على الأكثر"),
            ],
          ],
        },
        callout: {
          tone: "warning",
          title: bi("Sorted is a precondition, not a suggestion", "الترتيب شرط مسبق لا اقتراح"),
          body: bi(
            "Binary search makes decisions that are only valid on sorted data. On an unsorted array it returns -1 or the wrong index without throwing. Sort a copy first with the right comparator, or scan linearly when the data is unsorted and only searched occasionally.",
            "يتخذ البحث الثنائي قرارات لا تصح إلا على بيانات مرتبة. فعلى مصفوفة غير مرتبة يعيد -1 أو فهرساً خاطئاً دون رمي خطأ. رتّب نسخة أولاً بالمقارن الصحيح أو امسح خطياً عندما تكون البيانات غير مرتبة ولا تُبحث إلا نادراً.",
          ),
        },
      },
      {
        id: "choosing",
        heading: bi("Choosing the right structure and algorithm", "اختيار الهيكل والخوارزمية المناسبين"),
        body: [
          bi(
            `Reach for a stack when the newest item must be handled first, a queue when the oldest must be handled first, a Set when uniqueness or fast membership is the point and a Map when a key maps to a value or position. Use binary search only when data is sorted and many searches happen, and prefer Map or Set when you control the data and can avoid sorting altogether.`,
            `استخدم المكدس عندما يجب معالجة أحدث عنصر أولاً والطابور عندما يجب معالجة أقدم عنصر أولاً وSet عندما يكون التفرد أو العضوية السريعة هو الهدف وMap عندما يرتبط مفتاح بقيمة أو موضع. واستخدم البحث الثنائي فقط عندما تكون البيانات مرتبة وتحدث عمليات بحث كثيرة وفضّل Map أو Set عندما تتحكم في البيانات وتستطيع تجنب الترتيب كلياً.`,
          ),
          bi(
            `State the complexity of every structure you introduce and test its failure modes: dequeue on an empty queue, binary search for a value smaller than the first item or larger than the last, duplicates in sorted input and very large arrays. Clear, tested code with the right structure beats clever micro-optimizations every time.`,
            `اذكر تعقيد كل هيكل تُدخله واختبر أنماط فشله: الإزالة من طابور فارغ والبحث الثنائي عن قيمة أصغر من أول عنصر أو أكبر من الأخير والتكرارات في المدخل المرتب والمصفوفات الكبيرة جداً. والكود الواضح المختبر بالهيكل الصحيح يتفوق دائماً على التحسينات الدقيقة البارعة.`,
          ),
        ],
        table: {
          caption: bi(
            "Quick reference for the core structures",
            "مرجع سريع للهياكل الأساسية",
          ),
          headers: [
            bi("Structure", "الهيكل"),
            bi("Order / keys", "الترتيب / المفاتيح"),
            bi("Core operations", "العمليات الأساسية"),
            bi("Typical use", "الاستخدام المعتاد"),
          ],
          rows: [
            [
              bi("Stack (array)", "المكدس (مصفوفة)"),
              bi("LIFO, newest at the top", "LIFO والأحدث في القمة"),
              bi("push, pop, peek: O(1)", "push وpop وpeek: O(1)"),
              bi("undo history, back navigation, DFS", "سجل التراجع والرجوع والمرور بالعمق"),
            ],
            [
              bi("Queue (head index)", "الطابور (فهرس رأس)"),
              bi("FIFO, oldest at the front", "FIFO والأقدم في المقدمة"),
              bi("enqueue, dequeue, peek: O(1) amortized", "enqueue وdequeue وpeek: O(1) بالإطفاء"),
              bi("offline sync, uploads, BFS", "المزامنة دون اتصال والرفع والبحث بالعرض"),
            ],
            [
              bi("Set", "Set"),
              bi("unique values, insertion order", "قيم فريدة بترتيب الإدخال"),
              bi("has, add, delete: O(1) average", "has وadd وdelete: O(1) في المتوسط"),
              bi("dedupe, visited tracking, membership", "إزالة التكرار وتتبع المزار والعضوية"),
            ],
            [
              bi("Map", "Map"),
              bi("any key type, insertion order", "أي نوع مفتاح بترتيب الإدخال"),
              bi("get, set, has: O(1) average", "get وset وhas: O(1) في المتوسط"),
              bi("indexes, counters, complement lookup", "الفهارس والعدادات والبحث عن المتمم"),
            ],
            [
              bi("Binary search", "البحث الثنائي"),
              bi("sorted array precondition", "شرط مصفوفة مرتبة"),
              bi("O(log n) time, O(1) space", "زمن O(log n) ومساحة O(1)"),
              bi("lookup in sorted IDs, tiers, ranges", "البحث في معرفات وشرائح ونطاقات مرتبة"),
            ],
          ],
        },
      },
    ],
    mentalModel: {
      title: bi("Pancakes, a ticket line and a dictionary", "فطائر وطابور تذاكر وقاموس"),
      body: bi(
        `A stack is a plate of pancakes: you add and take only from the top. A queue is a ticket line: the first person to arrive is served first, and nobody cuts in. A Map or Set is a set of index tabs you can jump to directly. Binary search is opening a dictionary in the middle, deciding which half holds the word, and repeating; it only works because the pages are sorted.`,
        `المكدس طبق فطائر تضيف وتأخذ من أعلاه فقط. والطابور صف تذاكر: يُخدم أول من وصل ولا أحد يتخطى الدور. وMap أو Set مجموعة فهارس قابلة للقفز إليها مباشرة. والبحث الثنائي فتح قاموس في المنتصف وتحديد أي نصف يحتوي الكلمة وتكرار ذلك ولا يعمل إلا لأن الصفحات مرتبة.`,
      ),
    },
    check: {
      prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `function binarySearch(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
console.log(binarySearch([1, 3, 5, 7, 9, 11], 7), binarySearch([1, 3, 5, 7, 9, 11], 8));`,
      },
      options: [
        {
          text: bi("3 -1", "3 -1"),
          correct: true,
          feedback: bi(
            "Correct. 7 is at index 3 and is found immediately at the first mid; 8 is absent and the range becomes empty after three steps, returning -1.",
            "صحيح. القيمة 7 في الفهرس 3 وتُوجد فوراً عند المنتصف الأول أما 8 فغير موجودة ويفرغ المدى بعد ثلاث خطوات فيعيد -1.",
          ),
        },
        {
          text: bi("4 -1", "4 -1"),
          feedback: bi(
            "Incorrect. 7 is at index 3, not 4 (the array is zero-indexed: 1, 3, 5, 7, 9, 11).",
            "غير صحيح. القيمة 7 في الفهرس 3 لا 4 (المصفوفة تبدأ من الصفر: 1 ثم 3 ثم 5 ثم 7 ثم 9 ثم 11).",
          ),
        },
        {
          text: bi("3 4", "3 4"),
          feedback: bi(
            "Incorrect. 8 is not in the array, so the second call returns -1 rather than an insertion index.",
            "غير صحيح. القيمة 8 غير موجودة في المصفوفة لذا يعيد الاستدعاء الثاني -1 لا فهرس الإدخال.",
          ),
        },
        {
          text: bi("3 5", "3 5"),
          feedback: bi(
            "Incorrect. The loop stops when low exceeds high and returns -1 for a missing target.",
            "غير صحيح. تتوقف الحلقة عندما يتجاوز low قيمة high وتعيد -1 للهدف المفقود.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the stack, queue and binary search lab on the right, then run these scripts in Node.js and compare the real output with your predictions.",
      "استخدم مختبر المكدس والطابور والبحث الثنائي على اليمين ثم شغّل هذه السكربتات في Node.js وقارن المخرجات الحقيقية بتوقعاتك.",
    ),
    steps: [
      {
        id: "stack-step",
        title: bi("Implement a stack with an undo history", "نفّذ مكدساً مع سجل تراجع"),
        goal: bi(
          "Push actions, pop the newest one for undo and safely handle popping an empty stack.",
          "ادفع الإجراءات واختطف أحدثها للتراجع وعالج بأمان الاختطاف من مكدس فارغ.",
        ),
        explanation: [
          bi(
            "Use an array as a stack: push three actions, peek the top with at(-1), pop the last action and print the remaining stack. Then pop until empty and show that one more pop returns undefined, which your UI must handle with a disabled undo button.",
            "استخدم مصفوفة كمكدس: ادفع ثلاثة إجراءات واقرأ القمة بـ at(-1) واختطف آخر إجراء واطبع المكدس المتبقي. ثم اختطف حتى الفراغ وأظهر أن اختطافاً إضافياً يعيد undefined وهو ما يجب أن تتعامل معه واجهتك بزر تراجع معطل.",
          ),
        ],
        code: [
          {
            label: "stack.mjs",
            language: "ts",
            code: `const history = [];
history.push("home");
history.push("search");
history.push("detail");
console.log(history.at(-1)); // detail (peek)
console.log(history.pop());  // detail (undo)
console.log(history);        // ["home", "search"]
history.pop();
history.pop();
console.log(history.pop());  // undefined: empty stack
console.log(history.length); // 0`,
          },
        ],
        expected: bi(
          "It prints detail twice, then [\"home\", \"search\"], then undefined and 0 after the empty pop, confirming last-in-first-out order.",
          "تطبع detail مرتين ثم [\"home\", \"search\"] ثم undefined و0 بعد الاختطاف من الفراغ مؤكدة ترتيب آخر داخل أول خارج.",
        ),
        verify: bi(
          "Run node stack.mjs and confirm every pop removed the most recently pushed item and no error was thrown on the empty stack.",
          "شغّل node stack.mjs وتأكد من أن كل pop أزال أحدث عنصر مدفوع ومن عدم إطلاق خطأ على المكدس الفارغ.",
        ),
      },
      {
        id: "queue-step",
        title: bi("Implement a FIFO queue with amortized O(1) dequeue", "نفّذ طابور FIFO بإزالة O(1) بالإطفاء"),
        goal: bi(
          "Enqueue and dequeue interleaved values with a head-index queue and confirm first-in-first-out order and size tracking.",
          "أدخل وأزل قيماً متداخلة بطابور فهرس الرأس وتأكد من ترتيب أول داخل أول خارج وتتبع الحجم.",
        ),
        explanation: [
          bi(
            "Implement the Queue class with an items array and head index. Enqueue A, B and C, dequeue twice, enqueue D, then print peek, size and the remaining dequeues. Explain why array.shift() would move every remaining element on each dequeue while the head index only increments.",
            "نفّذ صنف Queue بمصفوفة items وفهرس head. أدخل A وB وC وأزل مرتين ثم أدخل D واطبع peek وsize والإزالات المتبقية. واشرح لماذا ينقل array.shift() كل عنصر متبقٍ في كل إزالة بينما يزيد فهرس الرأس فقط.",
          ),
        ],
        code: [
          {
            label: "queue.mjs",
            language: "ts",
            code: `class Queue {
  items = [];
  head = 0;
  enqueue(value) { this.items.push(value); }
  dequeue() {
    if (this.head >= this.items.length) return undefined;
    const value = this.items[this.head];
    this.items[this.head] = undefined;
    this.head += 1;
    if (this.head * 2 >= this.items.length) {
      this.items = this.items.slice(this.head);
      this.head = 0;
    }
    return value;
  }
  peek() { return this.items[this.head]; }
  get size() { return this.items.length - this.head; }
}
const queue = new Queue();
queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");
console.log(queue.dequeue(), queue.dequeue()); // A B
queue.enqueue("D");
console.log(queue.peek(), queue.size);         // C 2
console.log(queue.dequeue(), queue.dequeue()); // C D
console.log(queue.dequeue(), queue.size);      // undefined 0`,
          },
        ],
        expected: bi(
          "The output is A B, then C 2, then C D, then undefined 0: items leave in arrival order, D joins the back and the empty dequeue is safe.",
          "المخرجات هي A B ثم C 2 ثم C D ثم undefined 0: تغادر العناصر بترتيب الوصول وينضم D إلى الخلف والإزالة من الفراغ آمنة.",
        ),
        verify: bi(
          "Run node queue.mjs and confirm the head index increases without shifting the array and the size equals enqueues minus dequeues at every line.",
          "شغّل node queue.mjs وتأكد من زيادة فهرس الرأس دون إزاحة المصفوفة ومن أن الحجم يساوي الإدخالات ناقص الإزالات في كل سطر.",
        ),
      },
      {
        id: "binary-step",
        title: bi("Implement binary search and count its steps", "نفّذ البحث الثنائي وعُدّ خطواته"),
        goal: bi(
          "Return the index of a target in a sorted array or -1, handle every boundary and show at most 10 steps for 1,000 items.",
          "أعد فهرس الهدف في مصفوفة مرتبة أو -1 وعالج كل الحدود وأظهر 10 خطوات على الأكثر لـ 1,000 عنصر.",
        ),
        explanation: [
          bi(
            "Write binarySearch(sorted, target) with low, high and a while loop, counting how many iterations it takes. Test an empty array, a single-element array (match and miss), the first and last elements, a middle element and missing values smaller and larger than the whole range.",
            "اكتب binarySearch(sorted, target) بـ low وhigh وحلقة while مع عدّ التكرارات. اختبر مصفوفة فارغة ومصفوفة بعنصر واحد (تطابق وعدم تطابق) والعنصرين الأول والأخير وعنصراً في المنتصف وقيمتين مفقودتين أصغر وأكبر من المدى كله.",
          ),
        ],
        code: [
          {
            label: "binary-search.mjs",
            language: "ts",
            code: `function binarySearch(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;
  let steps = 0;
  while (low <= high) {
    steps++;
    const mid = low + Math.floor((high - low) / 2);
    const value = sorted[mid];
    if (value === target) return { index: mid, steps };
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  return { index: -1, steps };
}
const ids = [3, 8, 12, 19, 25, 31, 44];
for (const target of [3, 44, 19, 20, 1, 99]) {
  console.log(target, binarySearch(ids, target));
}
const big = Array.from({ length: 1000 }, (_, i) => i * 2);
console.log(binarySearch(big, 1998)); // { index: 999, steps: 10 }
console.log(binarySearch([], 1));     // { index: -1, steps: 0 }`,
          },
        ],
        expected: bi(
          "The targets 3, 44 and 19 are found at indexes 0, 6 and 3; 20, 1 and 99 return index -1; the 1,000-item search finds 1998 at index 999 in 10 steps; the empty array returns -1 in 0 steps.",
          "تُوجد الأهداف 3 و44 و19 عند الفهارس 0 و6 و3؛ وتعيد 20 و1 و99 الفهرس -1؛ ويجد البحث في 1,000 عنصر القيمة 1998 عند الفهرس 999 في 10 خطوات؛ وتعيد المصفوفة الفارغة -1 في 0 خطوات.",
        ),
        verify: bi(
          "Run node binary-search.mjs and confirm every found index points to the target and the 1,000-item search took at most 10 iterations.",
          "شغّل node binary-search.mjs وتأكد من أن كل فهرس موجود يشير إلى الهدف ومن أن البحث في 1,000 عنصر استغرق 10 تكرارات على الأكثر.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "The binary search hangs in an infinite loop when the target is missing.",
              "يتعلق البحث الثنائي في حلقة لا نهائية عندما يكون الهدف مفقوداً.",
            ),
            fix: bi(
              "Make sure each branch strictly shrinks the range: low = mid + 1 when the value is too small and high = mid - 1 when it is too large, with while (low <= high). Never assign low = mid or high = mid.",
              "تأكد من أن كل فرع يقلّص المدى فعلاً: low = mid + 1 عندما تكون القيمة صغيرة جداً وhigh = mid - 1 عندما تكون كبيرة جداً مع while (low <= high). ولا تُسند أبداً low = mid أو high = mid.",
            ),
          },
        ],
      },
      {
        id: "two-sum-step",
        title: bi("Solve two-sum and first-duplicate with Map and Set", "حل مجموع عددين وأول مكرر بـ Map وSet"),
        goal: bi(
          "Use one pass with a Map for two-sum and one pass with a Set for firstDuplicate, then test duplicates and empty input.",
          "استخدم مروراً واحداً بـ Map لمجموع عددين ومروراً واحداً بـ Set لأول مكرر ثم اختبر التكرارات والمدخل الفارغ.",
        ),
        explanation: [
          bi(
            "For twoSum(nums, target) store each value's index in a Map and check whether target - nums[i] was already seen. For firstDuplicate(ids) check seen.has(id) before adding. Test [2, 7, 11, 15] with 9, [3, 3] with 6, an empty array and an array with no duplicates.",
            "في twoSum(nums, target) خزّن فهرس كل قيمة في Map وافحص هل رُئي target - nums[i] مسبقاً. وفي firstDuplicate(ids) افحص seen.has(id) قبل الإضافة. اختبر [2, 7, 11, 15] مع 9 و[3, 3] مع 6 ومصفوفة فارغة ومصفوفة بلا تكرار.",
          ),
        ],
        code: [
          {
            label: "two-sum.mjs",
            language: "ts",
            code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(nums[i], i);
  }
  return null;
}
function firstDuplicate(ids) {
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return null;
}
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 3], 6));         // [0, 1]
console.log(twoSum([], 9));             // null
console.log(twoSum([1, 2, 3], 7));      // null
console.log(firstDuplicate(["a", "b", "a", "c"])); // "a"
console.log(firstDuplicate(["a", "b"]));           // null`,
          },
        ],
        expected: bi(
          "twoSum returns [0, 1] for both matching cases and null for the empty and no-pair cases; firstDuplicate returns a and then null.",
          "تعيد twoSum القيمة [0, 1] في حالتي التطابق وnull في حالتي الفراغ وعدم وجود زوج؛ ويعيد firstDuplicate القيمة a ثم null.",
        ),
        verify: bi(
          "Run node two-sum.mjs and explain why each function touches every element at most once and therefore runs in O(n) time with O(n) extra space.",
          "شغّل node two-sum.mjs واشرح لماذا تلمس كل دالة كل عنصر مرة واحدة على الأكثر ولذا تعمل في زمن O(n) بمساحة إضافية O(n).",
        ),
      },
    ],
    finalResult: bi(
      "You can build working stacks and O(1) amortized queues, implement correct binary search with boundary tests, and combine Map and Set with linear scans to solve lookup problems in O(n).",
      "تستطيع بناء مكدسات عاملة وطوابير بإزالة O(1) بالإطفاء وتنفيذ بحث ثنائي صحيح باختبارات حدود ودمج Map وSet مع المسوح الخطية لحل مشاكل البحث في O(n).",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes turn efficient structures into slow loops or make binary search hang or return wrong answers without errors.",
      "تحوّل هذه الأخطاء الهياكل الفعالة إلى حلقات بطيئة أو تجعل البحث الثنائي يتعلق أو يعيد نتائج خاطئة دون أخطاء.",
    ),
    items: [
      {
        id: "shift-queue",
        title: bi("Using array.shift() as a queue inside a loop", "استخدام array.shift() كطابور داخل حلقة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const queue: string[] = [];
for (let i = 0; i < 100000; i++) queue.push("task-" + i);
while (queue.length > 0) {
  const next = queue.shift(); // O(n): reindexes every remaining element
  process(next);
}`,
        },
        why: bi(
          "shift removes the first element and moves every other element one slot toward index 0. Doing it n times costs n + (n - 1) + ... + 1 = O(n²) operations and freezes the UI on large queues.",
          "تزيل shift العنصر الأول وتنقل كل عنصر آخر خطوة نحو الفهرس 0. وتكرارها n مرة يكلف n + (n - 1) + ... + 1 = O(n²) عملية ويجمّد الواجهة على الطوابير الكبيرة.",
        ),
        error: "Draining 100,000 queued tasks takes seconds instead of milliseconds.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const items: string[] = [];
let head = 0;
for (let i = 0; i < 100000; i++) items.push("task-" + i);
while (head < items.length) {
  const next = items[head];
  items[head] = undefined as unknown as string;
  head += 1;
  process(next);
}
// or use the Queue class with periodic compaction`,
        },
        fixExplanation: bi(
          "Advance a head index instead of moving elements. Each dequeue increments the index in O(1), and occasional compaction keeps memory bounded.",
          "قدّم فهرس رأس بدلاً من نقل العناصر. فكل إزالة تزيد الفهرس في O(1) ويُبقي الضغط العرضي الذاكرة محدودة.",
        ),
      },
      {
        id: "bad-boundaries",
        title: bi("Wrong binary search boundaries cause infinite loops", "حدود البحث الثنائي الخاطئة تسبب حلقات لا نهائية"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function binarySearch(sorted: number[], target: number): number {
  let low = 0;
  let high = sorted.length - 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (sorted[mid] < target) low = mid;     // never advances when high = low + 1
    else high = mid;
  }
  return sorted[low] === target ? low : -1;
}`,
        },
        why: bi(
          "When low and high are adjacent, mid equals low, so setting low = mid or high = mid leaves the range unchanged. A missing target can loop forever. The half-open invariant also excludes the last element in some cases.",
          "عندما يكون low وhigh متجاورين يساوي mid قيمة low لذا فإن إسناد low = mid أو high = mid يترك المدى دون تغيير. ويمكن للهدف المفقود أن يدور إلى الأبد. كما يستبعد الثابت نصف المفتوح العنصر الأخير في بعض الحالات.",
        ),
        error: "The function hangs on some missing targets such as a value smaller than sorted[0].",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function binarySearch(sorted: number[], target: number): number {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
        },
        fixExplanation: bi(
          "Exclude mid from the remaining range in both directions and continue while low <= high. That guarantees the range shrinks by at least one every iteration.",
          "استبعد mid من المدى المتبقي في الاتجاهين وواصل طالما low <= high. يضمن ذلك تقلص المدى بعنصر واحد على الأقل في كل تكرار.",
        ),
      },
      {
        id: "unsorted-binary",
        title: bi("Running binary search on unsorted data", "تشغيل البحث الثنائي على بيانات غير مرتبة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const values = [8, 3, 19, 1, 12];
console.log(binarySearch(values, 12)); // -1: 12 is present but the order is wrong
console.log(binarySearch(values, 3));  // -1 as well
// Default sort compares strings, so [10, 9, 1].sort() gives [1, 10, 9]`,
        },
        why: bi(
          "Binary search discards halves based on the assumption that everything left of mid is smaller and everything right is larger. Unsorted input breaks that assumption and the search silently misses existing values. JavaScript's default sort also compares as strings, which misorders multi-digit numbers.",
          "يتجاهل البحث الثنائي أنصافاً بناءً على افتراض أن كل ما يسار mid أصغر وكل ما يمينه أكبر. والمدخل غير المرتب يكسر ذلك الافتراض فيفوّت البحث قيماً موجودة بصمت. كما يقارن sort الافتراضي في JavaScript كنصوص فيسيء ترتيب الأعداد متعددة الخانات.",
        ),
        error: "binarySearch returns -1 for values that exist in the array.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const values = [8, 3, 19, 1, 12];
const sorted = [...values].sort((a, b) => a - b); // [1, 3, 8, 12, 19]
console.log(binarySearch(sorted, 12)); // 3
// For occasional lookups on unsorted data, use includes or a Set instead.`,
        },
        fixExplanation: bi(
          "Sort a copy with a numeric comparator before binary searching, or use linear scan, Set or a Map index when the data is unsorted and lookups are rare.",
          "رتّب نسخة بمقارن رقمي قبل البحث الثنائي أو استخدم المسح الخطي أو Set أو فهرس Map عندما تكون البيانات غير مرتبة والبحث نادراً.",
        ),
      },
      {
        id: "lifo-for-fifo",
        title: bi("Using pop() when the order must be FIFO", "استخدام pop() عندما يجب أن يكون الترتيب FIFO"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const queue: string[] = [];
queue.push("first");
queue.push("second");
queue.push("third");
console.log(queue.pop()); // "third" — LIFO, not the oldest ticket`,
        },
        why: bi(
          "push and pop operate on the same end, making the array a stack. A queue must remove from the opposite end from where it adds; using pop reverses fairness and processes the newest task before earlier pending ones.",
          "تعمل push وpop على الطرف نفسه فتصبح المصفوفة مكدساً. أما الطابور فيجب أن يزيل من الطرف المقابل للإضافة؛ واستخدام pop يعكس العدالة ويعالج أحدث مهمة قبل المعلقات الأقدم.",
        ),
        error: "Pending sync tasks run in reverse order and newer edits overwrite older ones.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const queue = new Queue<string>();
queue.enqueue("first");
queue.enqueue("second");
queue.enqueue("third");
console.log(queue.dequeue()); // "first" — FIFO with amortized O(1)`,
        },
        fixExplanation: bi(
          "Use enqueue at the back and dequeue at the front through the head-index Queue, or use a two-stack queue, so the oldest item is always served first.",
          "استخدم enqueue في الخلف وdequeue من المقدمة عبر Queue بفهرس الرأس أو طابور المكدسين ليُخدم أقدم عنصر أولاً دائماً.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write and run both tasks in Node.js, verifying normal and edge inputs such as empty structures, missing targets and duplicates.",
      "اكتب المهمتين وشغّلهما في Node.js مع التحقق من المدخلات العادية وحالات الحافة مثل الهياكل الفارغة والأهداف المفقودة والتكرارات.",
    ),
    tasks: [
      {
        id: "queue-fifo",
        kind: "code",
        title: bi("Implement a queue and verify FIFO behavior", "نفّذ طابوراً وتحقق من سلوك FIFO"),
        instructions: [
          bi(
            "Implement a Queue (class or factory) with enqueue, dequeue, peek and size backed by an array and a head index, including compaction when the head passes half the array.",
            "نفّذ Queue (صنفاً أو مصنعاً) توفر enqueue وdequeue وpeek وsize مدعومة بمصفوفة وفهرس رأس مع الضغط عندما يتجاوز الرأس نصف المصفوفة.",
          ),
          bi(
            "Test FIFO order with A, B, C enqueued, two dequeues, one interleaved enqueue D, then drain everything. Verify peek and size after every operation and confirm dequeue on an empty queue returns undefined. Explain why array.shift() would be O(n²) for the drain.",
            "اختبر ترتيب FIFO بإدخال A وB وC ثم إزالتين ثم إدخال D متداخل ثم إفراغ الكل. تحقق من peek وsize بعد كل عملية وتأكد من إعادة القيمة undefined عند الإزالة من طابور فارغ. واشرح لماذا يكون array.shift() من رتبة O(n²) عند الإفراغ.",
          ),
        ],
        hints: [
          bi(
            "Keep head pointing at the first live element; never call shift or splice on the backing array.",
            "أبقِ head مشيراً إلى أول عنصر حي ولا تستدعِ shift أو splice على المصفوفة الداعمة أبداً.",
          ),
          bi(
            "Compaction: when head > 0 and head * 2 >= items.length, replace items with items.slice(head) and reset head to 0.",
            "الضغط: عندما head > 0 وhead * 2 >= items.length استبدل items بـ items.slice(head) وأعد head إلى 0.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `class Queue<T> {
  #items: T[] = [];
  #head = 0;
  enqueue(value: T): void {
    this.#items.push(value);
  }
  dequeue(): T | undefined {
    if (this.#head >= this.#items.length) return undefined;
    const value = this.#items[this.#head];
    this.#items[this.#head] = undefined as T;
    this.#head += 1;
    if (this.#head * 2 >= this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }
    return value;
  }
  peek(): T | undefined {
    return this.#items[this.#head];
  }
  get size(): number {
    return this.#items.length - this.#head;
  }
}

const q = new Queue<string>();
q.enqueue("A"); q.enqueue("B"); q.enqueue("C");
console.log(q.dequeue(), q.peek(), q.size); // A B 2
q.enqueue("D");
console.log(q.dequeue(), q.dequeue(), q.peek(), q.size); // B C C 1
console.log(q.dequeue(), q.dequeue(), q.size); // C undefined 0
q.enqueue("E");
console.log(q.peek(), q.size); // E 1`,
        },
        expected: bi(
          "The calls print A B 2, then B C C 1, then C undefined 0, and finally E 1: items leave in FIFO order regardless of interleaved enqueues and an empty dequeue is safe.",
          "تطبع الاستدعاءات A B 2 ثم B C C 1 ثم C undefined 0 وأخيراً E 1: تغادر العناصر بترتيب FIFO بصرف النظر عن الإدخالات المتداخلة والإزالة من الفراغ آمنة.",
        ),
        verify: bi(
          "Run the script and confirm the sum of enqueues minus dequeues equals size after every line and neither dequeue nor enqueue moves existing elements.",
          "شغّل السكربت وتأكد من أن مجموع الإدخالات ناقص الإزالات يساوي size بعد كل سطر ومن عدم نقل enqueue أو dequeue للعناصر الموجودة.",
        ),
      },
      {
        id: "binary-practice",
        kind: "code",
        title: bi("Binary search on sorted IDs with boundary tests", "البحث الثنائي في معرفات مرتبة مع اختبارات حدود"),
        instructions: [
          bi(
            "Write binarySearch(sorted, target) returning the index of target or -1, and returning the number of steps through a small wrapper or second output. Do not mutate the input array.",
            "اكتب binarySearch(sorted, target) تعيد فهرس target أو -1 وتعيد عدد الخطوات عبر غلاف صغير أو مخرج ثانٍ. ولا تعدّل مصفوفة المدخل.",
          ),
          bi(
            "Test an empty array, a single element that matches and one that does not, the first element, the last element, a middle element, a missing value between two items and missing values below and above the range.",
            "اختبر مصفوفة فارغة ومصفوفة بعنصر واحد يطابق وآخر لا يطابق والعنصر الأول والأخير وعنصراً في المنتصف وقيمة مفقودة بين عنصرين وقيمتين مفقودتين أقل من المدى وأعلى منه.",
          ),
          bi(
            "Build a sorted array of 1,000,000 ids and confirm a lookup takes at most 20 comparisons. Test a sorted array with duplicates and explain why binarySearch may return any matching index while still being correct as a membership test.",
            "أنشئ مصفوفة مرتبة من 1,000,000 معرف وتأكد من أن البحث يستهلك 20 مقارنة على الأكثر. اختبر مصفوفة مرتبة فيها تكرارات واشرح لماذا قد يعيد binarySearch أي فهرس مطابق بينما يبقى صحيحاً كاختبار عضوية.",
          ),
        ],
        hints: [
          bi(
            "Use low = 0, high = sorted.length - 1 and while (low <= high); move low = mid + 1 or high = mid - 1 so the range always shrinks.",
            "استخدم low = 0 وhigh = sorted.length - 1 مع while (low <= high) وحرّك low = mid + 1 أو high = mid - 1 ليتقلص المدى دائماً.",
          ),
          bi(
            "The array must already be sorted numerically; to verify your implementation on random data, compare its answer with sorted.indexOf(target).",
            "يجب أن تكون المصفوفة مرتبة رقمياً مسبقاً؛ وللتحقق من تنفيذك على بيانات عشوائية قارن إجابته بـ sorted.indexOf(target).",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function binarySearch(sorted: number[], target: number) {
  let low = 0;
  let high = sorted.length - 1;
  let steps = 0;
  while (low <= high) {
    steps++;
    const mid = low + Math.floor((high - low) / 2);
    const value = sorted[mid];
    if (value === target) return { index: mid, steps };
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  return { index: -1, steps };
}

console.log(binarySearch([], 1).index);              // -1
console.log(binarySearch([5], 5));                   // { index: 0, steps: 1 }
console.log(binarySearch([5], 4).index);             // -1
const ids = [10, 20, 30, 40, 50, 60, 70];
console.log(binarySearch(ids, 10).index);            // 0
console.log(binarySearch(ids, 70).index);            // 6
console.log(binarySearch(ids, 40).index);            // 3
console.log(binarySearch(ids, 45).index);            // -1
console.log(binarySearch(ids, 1).index);             // -1
console.log(binarySearch(ids, 99).index);            // -1
const big = Array.from({ length: 1000000 }, (_, i) => i * 3);
const result = binarySearch(big, 2999997);
console.log(result.index, result.steps <= 20);       // 999999 true
const dup = [1, 2, 2, 2, 3];
const dupIndex = binarySearch(dup, 2).index;
console.log(dupIndex >= 1 && dupIndex <= 3 && dup[dupIndex] === 2); // true`,
        },
        expected: bi(
          "All boundary checks match, the million-item lookup returns index 999999 in at most 20 steps, and the duplicate lookup returns an index between 1 and 3 whose value is 2.",
          "تتطابق كل فحوص الحدود ويعيد البحث في المليون عنصر الفهرس 999999 في 20 خطوة على الأكثر ويعيد البحث في المكرر فهرساً بين 1 و3 قيمته 2.",
        ),
        verify: bi(
          "Run the script and confirm the function never loops forever, never mutates the array and agrees with indexOf on sorted random arrays including duplicates and missing values.",
          "شغّل السكربت وتأكد من أن الدالة لا تدور إلى الأبد أبداً ولا تعدّل المصفوفة وتتفق مع indexOf على مصفوفات عشوائية مرتبة بما فيها التكرارات والقيم المفقودة.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both tasks run, including FIFO checks, missing-value binary search and the million-item step count.",
      "حدّد معايير بعد تشغيل المهمتين بما فيها فحوص FIFO والبحث الثنائي عن قيم مفقودة وعدّ خطوات المليون عنصر.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-output",
        kind: "output-prediction",
        prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
        code: {
          label: "Console",
          language: "ts",
          code: `function binarySearch(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
console.log(binarySearch([1, 3, 5, 7, 9, 11], 7), binarySearch([1, 3, 5, 7, 9, 11], 8));`,
        },
        options: [
          {
            text: bi("3 -1", "3 -1"),
            correct: true,
            feedback: bi(
              "Correct. 7 sits at index 3 and is found on the first probe; 8 is absent, the range empties and the function returns -1.",
              "صحيح. تقع 7 في الفهرس 3 وتُوجد في الفحص الأول؛ أما 8 فغير موجودة ويفرغ المدى فتعيد الدالة -1.",
            ),
          },
          {
            text: bi("4 -1", "4 -1"),
            feedback: bi(
              "Incorrect. Indexes start at 0, so the value at index 4 is 9, not 7.",
              "غير صحيح. الفهارس تبدأ من 0 لذا القيمة في الفهرس 4 هي 9 لا 7.",
            ),
          },
          {
            text: bi("3 4", "3 4"),
            feedback: bi(
              "Incorrect. The function returns -1 for a missing target; it does not return an insertion point.",
              "غير صحيح. تعيد الدالة -1 للهدف المفقود ولا تعيد موضع إدخال.",
            ),
          },
          {
            text: bi("3 5", "3 5"),
            feedback: bi(
              "Incorrect. 8 is not in the array, so the second call returns -1.",
              "غير صحيح. القيمة 8 غير موجودة في المصفوفة لذا يعيد الاستدعاء الثاني -1.",
            ),
          },
        ],
      },
      {
        id: "quiz-fifo",
        kind: "mcq",
        prompt: bi(
          "Which structure processes items in first-in, first-out order?",
          "أي هيكل يعالج العناصر بترتيب أول داخل أول خارج؟",
        ),
        options: [
          {
            text: bi("Queue", "Queue (الطابور)"),
            correct: true,
            feedback: bi(
              "Correct. A queue enqueues at the back and dequeues from the front, so the oldest item leaves first.",
              "صحيح. يدخل الطابور من الخلف ويزيل من المقدمة فيغادر أقدم عنصر أولاً.",
            ),
          },
          {
            text: bi("Stack", "Stack (المكدس)"),
            feedback: bi(
              "Incorrect. A stack is last-in, first-out: the newest item leaves first.",
              "غير صحيح. المكدس آخر داخل أول خارج: يغادر أحدث عنصر أولاً.",
            ),
          },
          {
            text: bi("Set", "Set"),
            feedback: bi(
              "Incorrect. A Set stores unique values for membership; it is not a FIFO processing order.",
              "غير صحيح. يخزّن Set قيماً فريدة للعضوية وليس ترتيب معالجة FIFO.",
            ),
          },
          {
            text: bi("Map", "Map"),
            feedback: bi(
              "Incorrect. A Map stores key-value pairs; it does not define a FIFO queue.",
              "غير صحيح. يخزّن Map أزواج مفتاح وقيمة ولا يعرّف طابور FIFO.",
            ),
          },
        ],
      },
      {
        id: "quiz-shift",
        kind: "mcq",
        prompt: bi(
          "Why is calling array.shift() for every item in a loop inefficient for large queues?",
          "لماذا يكون استدعاء array.shift() لكل عنصر في حلقة غير فعال للطوابير الكبيرة؟",
        ),
        options: [
          {
            text: bi(
              "shift is O(n) because it reindexes every remaining element, so n dequeues cost O(n²).",
              "shift من رتبة O(n) لأنه يعيد فهرسة كل عنصر متبقٍ لذا تكلف n عملية إزالة O(n²).",
            ),
            correct: true,
            feedback: bi(
              "Correct. Moving every remaining element on each call produces quadratic work. A head-index queue makes dequeue amortized O(1).",
              "صحيح. نقل كل عنصر متبقٍ في كل استدعاء ينتج عملاً تربيعياً. وطابور فهرس الرأس يجعل الإزالة O(1) بالإطفاء.",
            ),
          },
          {
            text: bi(
              "shift is O(log n) because it halves the array each time.",
              "shift من رتبة O(log n) لأنه ينصّف المصفوفة كل مرة.",
            ),
            feedback: bi(
              "Incorrect. Nothing is halved; all remaining elements shift by one.",
              "غير صحيح. لا شيء يُنصَّف بل تنزاح كل العناصر المتبقية خطوة واحدة.",
            ),
          },
          {
            text: bi(
              "shift is O(1) but creates a new closure each time.",
              "shift من رتبة O(1) لكنه ينشئ إغلاقاً جديداً كل مرة.",
            ),
            feedback: bi(
              "Incorrect. shift moves the remaining elements, which is the source of the O(n) cost.",
              "غير صحيح. ينقل shift العناصر المتبقية وهذا مصدر تكلفة O(n).",
            ),
          },
          {
            text: bi(
              "shift only fails on empty arrays.",
              "يفشل shift فقط على المصفوفات الفارغة.",
            ),
            feedback: bi(
              "Incorrect. shift works on non-empty arrays but is O(n) per call.",
              "غير صحيح. يعمل shift على المصفوفات غير الفارغة لكنه O(n) لكل استدعاء.",
            ),
          },
        ],
      },
      {
        id: "quiz-precondition",
        kind: "mcq",
        prompt: bi(
          "What is the essential precondition for binary search?",
          "ما الشرط المسبق الأساسي للبحث الثنائي؟",
        ),
        options: [
          {
            text: bi(
              "The input must be sorted according to the same comparison used in the search.",
              "يجب أن يكون المدخل مرتباً حسب المقارنة نفسها المستخدمة في البحث.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Each step discards half the range assuming smaller values are on the left and larger values on the right.",
              "صحيح. تتجاهل كل خطوة نصف المدى بافتراض أن القيم الأصغر يساراً والأكبر يميناً.",
            ),
          },
          {
            text: bi(
              "The array must contain no duplicate values.",
              "يجب ألا تحتوي المصفوفة على قيم مكررة.",
            ),
            feedback: bi(
              "Incorrect. Duplicates are allowed; binary search simply returns some matching index.",
              "غير صحيح. التكرارات مسموحة والبحث الثنائي يعيد فقط بعض الفهارس المطابقة.",
            ),
          },
          {
            text: bi(
              "The array length must be a power of two.",
              "يجب أن يكون طول المصفوفة قوة للعدد اثنين.",
            ),
            feedback: bi(
              "Incorrect. Any length works; the midpoint calculation handles odd and uneven ranges.",
              "غير صحيح. أي طول يعمل فحساب المنتصف يتعامل مع المدى الفردي وغير المتساوي.",
            ),
          },
          {
            text: bi(
              "The target must exist in the array.",
              "يجب أن يكون الهدف موجوداً في المصفوفة.",
            ),
            feedback: bi(
              "Incorrect. Missing targets are handled by returning -1 when the range becomes empty.",
              "غير صحيح. تُعالَج الأهداف المفقودة بإعادة -1 عند فراغ المدى.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Compare stacks, queues, Map and Set, and give a real use case for each.",
          "قارن بين المكدسات والطوابير وMap وSet واذكر حالة استخدام واقعية لكل منها.",
        ),
        answer: bi(
          "A stack is last-in, first-out and supports push, pop and peek in O(1) amortized with an array; use it for undo history, navigation back stacks and depth-first traversal. A queue is first-in, first-out with enqueue at the back and dequeue at the front; use it for offline sync queues, upload processing and breadth-first search. Implement it with an array plus a head index or two stacks because array.shift() is O(n) per dequeue and makes draining a queue O(n²). A Set stores unique values with average O(1) has, add and delete; use it for deduplication, visited sets and membership checks. A Map stores key-value pairs with keys of any type and average O(1) get, set and has; use it for indexes by id, frequency counters and lookup tables such as two-sum complements.",
          "المكدس آخر داخل أول خارج ويدعم push وpop وpeek في O(1) بالإطفاء بمصفوفة؛ واستخدمه لسجل التراجع ومكدسات الرجوع والمرور بالعمق. والطابور أول داخل أول خارج بإدخال في الخلف وإزالة من المقدمة؛ واستخدمه لطوابير المزامنة دون اتصال ومعالجة الرفع والبحث بالعرض. ونفّذه بمصفوفة مع فهرس رأس أو بمكدسين لأن array.shift() من رتبة O(n) لكل إزالة مما يجعل إفراغ الطابور O(n²). ويخزّن Set قيماً فريدة مع has وadd وdelete بـ O(1) في المتوسط؛ واستخدمه لإزالة التكرار ومجموعات المزار وفحوص العضوية. ويخزّن Map أزواج مفتاح وقيمة بمفاتيح من أي نوع مع get وset وhas بـ O(1) في المتوسط؛ واستخدمه للفهارس بالمعرف وعدادات التكرار وجداول البحث مثل متممات مجموع عددين.",
        ),
      },
      {
        question: bi(
          "Explain binary search: precondition, loop invariant, complexity, duplicates and common bugs.",
          "اشرح البحث الثنائي: الشرط المسبق وثابت الحلقة والتعقيد والتكرارات والأخطاء الشائعة.",
        ),
        answer: bi(
          "Binary search finds a target in a sorted array by maintaining a range [low, high] that is guaranteed to contain the target if it exists. It compares the middle value with the target and discards the half that cannot contain it by setting low = mid + 1 or high = mid - 1, continuing while low <= high. Each step halves the range, so time is O(log n) and the iterative version uses O(1) extra space; one million elements need about 20 comparisons. The precondition is that the array is sorted by the same comparison; on unsorted data the result is silently wrong. Duplicates are allowed but it returns any matching index, not necessarily the first, so use a lower-bound variant when you need the first occurrence. Common bugs are non-shrinking boundaries such as low = mid that cause infinite loops, off-by-one comparisons, and sorting numbers with the default string sort instead of a numeric comparator.",
          "يجد البحث الثنائي هدفاً في مصفوفة مرتبة بالمحافظة على مدى [low, high] مضمون احتواؤه للهدف إن وُجد. يقارن القيمة الوسطى بالهدف ويتجاهل النصف الذي لا يمكن أن يحتويه بضبط low = mid + 1 أو high = mid - 1 مع المتابعة طالما low <= high. تنصّف كل خطوة المدى فيكون الزمن O(log n) وتستخدم النسخة التكرارية O(1) مساحة إضافية ويحتاج مليون عنصر نحو 20 مقارنة. والشرط المسبق أن تكون المصفوفة مرتبة بالمقارنة نفسها؛ وعلى بيانات غير مرتبة تكون النتيجة خاطئة بصمت. والتكرارات مسموحة لكنه يعيد أي فهرس مطابق لا بالضرورة الأول لذا استخدم نسخة الحد الأدنى عند الحاجة لأول ظهور. والأخطاء الشائعة حدود لا تتقلص مثل low = mid تسبب حلقات لا نهائية وأخطاء مقارنة بفارق واحد وترتيب الأعداد بترتيب النصوص الافتراضي بدلاً من مقارن رقمي.",
        ),
      },
    ],
    summary: [
      bi(
        "A stack is LIFO with O(1) push, pop and peek at the end of an array; a queue is FIFO with O(1) amortized enqueue and dequeue when built with a head index or two stacks.",
        "المكدس LIFO بعمليات push وpop وpeek بـ O(1) عند نهاية المصفوفة؛ والطابور FIFO بإدخال وإزالة O(1) بالإطفاء عند بنائه بفهرس رأس أو مكدسين.",
      ),
      bi(
        "Avoid array.shift() for queues because it is O(n) per dequeue and O(n²) for n dequeues; advance a head index and compact occasionally instead.",
        "تجنّب array.shift() للطوابير لأنه O(n) لكل إزالة وO(n²) لـ n إزالة؛ وقدّم فهرس رأس واضغط المصفوفة عرضياً بدلاً من ذلك.",
      ),
      bi(
        "Map and Set give average O(1) lookup and membership for indexes, counters, seen tracking and complement searches such as two-sum.",
        "يمنح Map وSet بحثاً وعضوية بـ O(1) في المتوسط للفهارس والعدادات وتتبع ما رُئي والبحث عن المتممات مثل مجموع عددين.",
      ),
      bi(
        "Binary search needs sorted input, halves the range each step in O(log n) time and O(1) space, returns -1 when missing and may return any matching index when duplicates exist.",
        "يحتاج البحث الثنائي مدخلاً مرتباً وينصّف المدى كل خطوة في زمن O(log n) ومساحة O(1) ويعيد -1 عند الغياب وقد يعيد أي فهرس مطابق عند وجود تكرارات.",
      ),
    ],
    mastery: [
      bi(
        "I can implement stack and queue operations and explain why shift-based queues are O(n²).",
        "أستطيع تنفيذ عمليات المكدس والطابور وشرح لماذا تكون الطوابير المبنية على shift من رتبة O(n²).",
      ),
      bi(
        "I can implement binary search, state its precondition and invariant and test all boundaries.",
        "أستطيع تنفيذ البحث الثنائي وذكر شرطه المسبق وثابته واختبار كل الحدود.",
      ),
      bi(
        "I can verify FIFO order with interleaved enqueue and dequeue operations and handle empty results.",
        "أستطيع التحقق من ترتيب FIFO بإدخالات وإزالات متداخلة ومعالجة النتائج الفارغة.",
      ),
      bi(
        "I can solve lookup problems with Map/Set in O(n) and explain the O(n) space tradeoff.",
        "أستطيع حل مشاكل البحث بـ Map/Set في O(n) وشرح مقايضة المساحة O(n).",
      ),
    ],
  },
};
