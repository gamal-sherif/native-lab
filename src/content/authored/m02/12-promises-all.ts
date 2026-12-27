import { bi, type AuthoredLesson } from "../types";

export const promisesAll: AuthoredLesson = {
  id: "m02-l33",
  moduleId: "m02",
  demo: "jsPromiseAll",
  cover: "jsPromiseAll",
  qualityVerified: true,
  overview: {
    hook: bi(
      `A promise is a value that will arrive later. Promise.all takes an array of promises and returns one promise for all their results: it starts the independent work concurrently, keeps results in input order and rejects fast if any task fails.`,
      `الوعد قيمة ستصل لاحقاً. يأخذ Promise.all مصفوفة من الوعود ويعيد وعداً واحداً لكل نتائجها: يبدأ العمل المستقل بالتوازي ويحافظ على ترتيب النتائج حسب المدخلات ويرفض سريعاً إذا فشلت أي مهمة.`,
    ),
    why: bi(
      `Real screens rarely need one request. A dashboard loads a profile, orders and settings, and running those one after another triples the wait. Promise.all starts them together and waits for the slowest. Its fail-fast rejection, non-cancelling behavior and input-order results are easy to misuse, so choosing between all, allSettled, race and any is a core async skill.`,
      `نادراً ما تحتاج الشاشات الحقيقية طلباً واحداً. فلوحة المعلومات تحمّل الملف الشخصي والطلبات والإعدادات وتشغيلها واحداً تلو الآخر يضاعف الانتظار ثلاث مرات. يبدأها Promise.all معاً وينتظر أبطأها. ويسهل إساءة استخدام رفضه السريع وعدم إلغائه للعمليات وترتيب نتائجه حسب المدخلات لذا يعد الاختيار بين all وallSettled وrace وany مهارة أساسية في البرمجة غير المتزامنة.`,
    ),
    useCases: [
      {
        title: bi("Dashboard loading", "تحميل لوحة المعلومات"),
        detail: bi(
          "Load profile, orders and settings in parallel with Promise.all, then destructure the array in the same order.",
          "حمّل الملف الشخصي والطلبات والإعدادات بالتوازي عبر Promise.all ثم فكّك المصفوفة بالترتيب نفسه.",
        ),
      },
      {
        title: bi("Independent batches", "دفعات مستقلة"),
        detail: bi(
          "Multi-key storage reads or several image uploads run concurrently and report their results in a predictable order.",
          "تعمل قراءات التخزين متعددة المفاتيح أو رفعات الصور المتعددة بالتوازي وتعيد نتائجها بترتيب متوقع.",
        ),
      },
      {
        title: bi("Partial failure reports", "تقارير الفشل الجزئي"),
        detail: bi(
          "Promise.allSettled waits for every task and tells you which items succeeded and which failed, so the screen can still show the rest.",
          "ينتظر Promise.allSettled كل المهام ويخبرك بالعناصر الناجحة والفاشلة لتظل الشاشة قادرة على عرض الباقي.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can explain microtasks and promise reactions, including why then callbacks run after synchronous code.",
        "تستطيع شرح المهام الدقيقة وتفاعلات الوعود بما في ذلك سبب عمل استدعاءات then بعد الكود المتزامن.",
      ),
      bi(
        "You can write promise chains with then, catch and finally and map over arrays.",
        "تستطيع كتابة سلاسل الوعود عبر then وcatch وfinally والمرور على المصفوفات بـ map.",
      ),
    ],
    objectives: [
      bi(
        "Create and consume promises, including chaining and promise adoption.",
        "تنشئ الوعود وتستهلكها بما في ذلك الربط وتبني حالة الوعد.",
      ),
      bi(
        "Run independent asynchronous tasks concurrently with Promise.all and read results in input order.",
        "تشغّل المهام غير المتزامنة المستقلة بالتوازي عبر Promise.all وتقرأ النتائج بترتيب المدخلات.",
      ),
      bi(
        "Choose between Promise.all, Promise.allSettled, Promise.race and Promise.any and handle rejections correctly.",
        "تختار بين Promise.all وPromise.allSettled وPromise.race وPromise.any وتعالج الرفض بشكل صحيح.",
      ),
    ],
    outcomes: [
      bi(
        "You can write loadDashboard that loads three resources concurrently and logs results in input order with the correct timing.",
        "تستطيع كتابة loadDashboard التي تحمّل ثلاثة موارد بالتوازي وتطبع النتائج بترتيب المدخلات وبالتوقيت الصحيح.",
      ),
      bi(
        "You can compare concurrent and sequential timing using real timers and explain why concurrency finishes in roughly the longest delay.",
        "تستطيع مقارنة توقيت التوازي والتسلسل بمؤقتات حقيقية وشرح لماذا ينتهي التوازي في نحو أطول تأخير.",
      ),
      bi(
        "You can handle one rejected task with Promise.all catch and produce a partial-failure report with Promise.allSettled.",
        "تستطيع معالجة مهمة مرفوضة واحدة عبر catch مع Promise.all وإنتاج تقرير فشل جزئي باستخدام Promise.allSettled.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Promises turn asynchronous operations into first-class values. That lets you start several operations, pass their promises to combinators such as Promise.all and decide later how to wait, recover or report failures.`,
      `تحوّل الوعود العمليات غير المتزامنة إلى قيم من الدرجة الأولى. ويمكّنك ذلك من بدء عدة عمليات وتمرير وعودها إلى أدوات تركيب مثل Promise.all ثم تقرير لاحقاً كيفية الانتظار أو التعافي أو الإبلاغ عن الفشل.`,
    ),
    sections: [
      {
        id: "promise-values",
        heading: bi("Promises as values over time", "الوعود كقيم عبر الزمن"),
        body: [
          bi(
            `A promise starts pending and settles once as fulfilled with a value or rejected with a reason. Promise.resolve(value) and Promise.reject(reason) create already-settled promises. then registers a fulfillment handler, catch a rejection handler and finally a cleanup handler; each returns a new promise, which is what makes chaining and combination possible.`,
            `يبدأ الوعد معلقاً ويُحسم مرة واحدة إما محلولاً بقيمة أو مرفوضاً بسبب. وينشئ Promise.resolve(value) وPromise.reject(reason) وعدين محسومين مسبقاً. ويسجل then معالج النجاح وcatch معالج الرفض وfinally معالج التنظيف، وكل منها يعيد وعداً جديداً وهو ما يجعل الربط والتركيب ممكنين.`,
          ),
          bi(
            `If a then handler returns another promise, the outer promise adopts its state instead of resolving to the promise object. This flattening means a chain of steps behaves like a single promise that settles when the last step does. The same value flows through the chain until a handler returns a different one or throws.`,
            `إذا أعاد معالج then وعداً آخر فإن الوعد الخارجي يتبنى حالته بدلاً من أن يحل إلى كائن الوعد نفسه. ويعني هذا التسطيح أن سلسلة الخطوات تتصرف كوعد واحد يُحسم عند انتهاء الخطوة الأخيرة. وتنتقل القيمة نفسها عبر السلسلة حتى يعيد معالج قيمة مختلفة أو يرمي خطأً.`,
          ),
        ],
        code: [
          {
            label: "Promise basics",
            language: "ts",
            code: `Promise.resolve(2)
  .then((n) => n * 3)
  .then((n) => console.log(n)); // 6

Promise.reject(new Error("nope"))
  .catch((error) => console.log(error.message)); // nope

// Returning a promise adopts its result:
Promise.resolve("A")
  .then((a) => Promise.resolve(a + "B"))
  .then((value) => console.log(value)); // AB`,
          },
        ],
      },
      {
        id: "concurrency-vs-sequential",
        heading: bi("Starting work: concurrency versus sequential", "بدء العمل: التوازي مقابل التسلسل"),
        body: [
          bi(
            `Calling a function that returns a promise starts its work immediately; the promise is a handle to that already-running operation. If you wait for each operation before starting the next, total time is the sum of all delays. If you start every operation first and only then wait for all of them, total time is roughly the longest delay.`,
            `استدعاء دالة تعيد وعداً يبدأ عملها فوراً؛ فالوعد مقبض للعملية التي تعمل مسبقاً. وإذا انتظرت كل عملية قبل بدء التالية فمجموع الوقت هو مجموع كل التأخيرات. أما إذا بدأت كل العمليات أولاً ثم انتظرت جميعها فمجموع الوقت يقارب أطول تأخير.`,
          ),
          bi(
            `Promise.all takes an iterable of promises and returns one promise for an array of results. It does not start anything by itself: the promises in the array must already represent started work, which is why calling each async function inside the array literal is the usual pattern. Sequential chaining of the same three operations takes roughly the sum, while Promise.all finishes in roughly the maximum.`,
            `يأخذ Promise.all كائناً قابلاً للتكرار من الوعود ويعيد وعداً واحداً لمصفوفة النتائج. وهو لا يبدأ شيئاً بنفسه: فالوعود في المصفوفة يجب أن تمثل عملاً بدأ بالفعل ولهذا يكون استدعاء كل دالة غير متزامنة داخل المصفوفة الحرفية هو النمط المعتاد. وربط العمليات الثلاث نفسها تسلسلياً يستغرق مجموع المدد تقريباً بينما ينتهي Promise.all في نحو الحد الأقصى.`,
          ),
        ],
        code: [
          {
            label: "Sequential versus concurrent timing",
            language: "ts",
            code: `function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Sequential: each step waits for the previous one, about 640ms total.
wait(300, "A")
  .then((a) => wait(120, "B").then((b) => [a, b]))
  .then(([a, b]) => wait(220, "C").then((c) => [a, b, c]))
  .then((results) => console.log("sequential", results));

// Concurrent: all three timers start together, about 300ms total.
Promise.all([wait(300, "A"), wait(120, "B"), wait(220, "C")])
  .then((results) => console.log("concurrent", results)); // ["A", "B", "C"]`,
          },
        ],
        callout: {
          tone: "tip",
          title: bi("Start first, wait once", "ابدأ أولاً وانتظر مرة واحدة"),
          body: bi(
            "To run independent work concurrently, create every promise before waiting on any of them, then pass the array to Promise.all. Waiting inside a loop starts the next task only after the previous one finishes.",
            "لتشغيل عمل مستقل بالتوازي أنشئ كل الوعود قبل انتظار أي منها ثم مرّر المصفوفة إلى Promise.all. أما الانتظار داخل حلقة فيبدأ المهمة التالية بعد انتهاء السابقة فقط.",
          ),
        },
      },
      {
        id: "promise-all",
        heading: bi("Promise.all: input order and fail-fast", "Promise.all: ترتيب المدخلات والرفض السريع"),
        body: [
          bi(
            `Promise.all resolves with an array of results in the same order as the input promises, regardless of which promise finishes first. Plain non-promise values in the input are passed through as already-fulfilled values, and an empty iterable resolves immediately with an empty array.`,
            `يحل Promise.all بمصفوفة نتائج بالترتيب نفسه لوعود المدخلات بصرف النظر عن أي وعد ينتهي أولاً. وتمر القيم العادية غير الوعود في المدخلات كما هي كقيم محلولة مسبقاً، ويحل الكائن القابل للتكرار الفارغ فوراً بمصفوفة فارغة.`,
          ),
          bi(
            `If any input rejects, Promise.all rejects immediately with that first rejection reason; its fulfillment handler never runs. The other operations are not cancelled — they keep running in the background, but their results or later rejections are ignored by the combinator. That fail-fast behavior is ideal when every result is required and one failure makes the whole result unusable, such as loading data a screen cannot render without.`,
            `إذا رُفض أي مدخل يرفض Promise.all فوراً بسبب الرفض الأول ولا يعمل معالج النجاح أبداً. ولا تُلغى العمليات الأخرى بل تستمر في الخلفية لكن أداة التركيب تتجاهل نتائجها أو رفضها اللاحق. وسلوك الرفض السريع مثالي عندما تكون كل النتائج مطلوبة وفشل واحدة يجعل النتيجة الكلية غير قابلة للاستخدام مثل تحميل بيانات لا تستطيع الشاشة عرضها بدونها.`,
          ),
        ],
        code: [
          {
            label: "Input order, plain values and fail-fast",
            language: "ts",
            code: `function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, message) {
  return new Promise((_resolve, reject) =>
    setTimeout(() => reject(new Error(message)), ms)
  );
}

// Finishes in about 200ms, but keeps input order:
Promise.all([wait(200, "A"), wait(50, "B"), "C"])
  .then((results) => console.log(results)); // ["A", "B", "C"]

// B fails first at 40ms, so Promise.all rejects at about 40ms:
Promise.all([wait(100, "A"), failAfter(40, "B failed"), wait(80, "C")])
  .then((results) => console.log("then", results)) // never runs
  .catch((error) => console.log("catch", error.message)); // catch B failed

Promise.all([]).then((results) => console.log(results.length)); // 0`,
          },
        ],
      },
      {
        id: "combinators",
        heading: bi("allSettled, race and any", "allSettled وrace وany"),
        body: [
          bi(
            `Promise.allSettled waits for every input to settle and never rejects. It resolves with an array of outcome objects in input order: { status: "fulfilled", value } for success or { status: "rejected", reason } for failure. Use it when partial results are still useful, such as showing which uploads succeeded and which need a retry.`,
            `ينتظر Promise.allSettled حسم كل المدخلات ولا يرفض أبداً. ويحل بمصفوفة كائنات نتائج بترتيب المدخلات: { status: "fulfilled", value } للنجاح أو { status: "rejected", reason } للفشل. استخدمه عندما تبقى النتائج الجزئية مفيدة مثل إظهار الرفعات الناجحة وتلك التي تحتاج إعادة محاولة.`,
          ),
          bi(
            `Promise.race settles as soon as the first input settles, whether it fulfills or rejects, which makes it a natural fit for timeouts. Promise.any resolves with the first fulfillment and rejects with an AggregateError only when every input rejects. Remember that none of these combinators cancels the losing operations; they only decide which outcomes the returned promise observes.`,
            `يحسم Promise.race بمجرد حسم أول مدخل سواء حل أو رفض مما يجعله مناسباً للمهلات الزمنية. ويحل Promise.any بأول نجاح ولا يرفض إلا عندما تُرفض كل المدخلات بـ AggregateError. وتذكّر أن أياً من أدوات التركيب هذه لا يلغي العمليات الخاسرة بل يقرر فقط أي النتائج يلاحظها الوعد المعاد.`,
          ),
        ],
        table: {
          caption: bi(
            "Choosing a promise combinator",
            "اختيار أداة تركيب الوعود",
          ),
          headers: [
            bi("Method", "الدالة"),
            bi("Settles when", "تُحسم متى"),
            bi("Rejects when", "ترفض متى"),
            bi("Typical use", "الاستخدام المعتاد"),
          ],
          rows: [
            [
              bi("Promise.all", "Promise.all"),
              bi("all fulfill; results in input order", "تنجح كلها؛ والنتائج بترتيب المدخلات"),
              bi("first rejection, immediately", "أول رفض فوراً"),
              bi("required data that must all succeed", "بيانات مطلوبة يجب أن تنجح كلها"),
            ],
            [
              bi("Promise.allSettled", "Promise.allSettled"),
              bi("all settle; outcomes in input order", "تُحسم كلها؛ والنتائج بترتيب المدخلات"),
              bi("never rejects", "لا ترفض أبداً"),
              bi("partial-failure reports and batch retries", "تقارير الفشل الجزئي وإعادة محاولات الدفعات"),
            ],
            [
              bi("Promise.race", "Promise.race"),
              bi("first input settles", "أول مدخل يُحسم"),
              bi("if the first settled input rejects", "إذا كان أول مدخل محسوم مرفوضاً"),
              bi("timeouts and racing redundant sources", "المهلات وتسابق المصادر المكررة"),
            ],
            [
              bi("Promise.any", "Promise.any"),
              bi("first input fulfills", "أول مدخل ينجح"),
              bi("all reject, with AggregateError", "ترفض كلها بـ AggregateError"),
              bi("trying mirrors or fallback sources", "تجربة مرايا أو مصادر بديلة"),
            ],
          ],
        },
        callout: {
          tone: "warning",
          title: bi("Fail-fast is not cancellation", "الرفض السريع ليس إلغاءً"),
          body: bi(
            "When Promise.all rejects, the other tasks keep running. If you need to stop network work, pass a shared AbortController signal to the tasks and abort it in the catch handler or cleanup function.",
            "عندما يرفض Promise.all تستمر المهام الأخرى في العمل. وإذا احتجت إلى إيقاف عمل الشبكة فمرّر إشارة AbortController مشتركة إلى المهام وألغها في معالج catch أو دالة التنظيف.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("A group lunch order", "طلب غداء جماعي"),
      body: bi(
        `Imagine three friends ordering lunch. Sequentially, one person orders, waits for the food, then the next orders, so the wait adds up. Concurrently, all three order at once and the group waits roughly for the slowest meal. Promise.all hands you the meals in the order the friends were sent, not the order the kitchen finished them. If one order is cancelled, the group promise fails immediately even though the others keep cooking, while allSettled gives you every person's receipt with success or failure.`,
        `تخيّل ثلاثة أصدقاء يطلبون الغداء. في التسلسل يطلب شخص ثم ينتظر الطعام ثم يطلب التالي فيتراكم الانتظار. وفي التوازي يطلب الثلاثة معاً وتنتظر المجموعة نحو أبطأ وجبة. ويعيدك Promise.all الوجبات بترتيب إرسال الأصدقاء لا بترتيب انتهاء المطبخ. وإذا أُلغي طلب واحد يفشل وعد المجموعة فوراً رغم استمرار المطبخ في الباقي بينما يعطيك allSettled إيصال كل شخص بنجاحه أو فشله.`,
      ),
    },
    check: {
      prompt: bi(
        "What does this snippet resolve to, and roughly how long does it take?",
        "إلى ماذا تحل هذه القطعة تقريباً وكم تستغرق من الوقت؟",
      ),
      code: {
        label: "Console",
        language: "ts",
        code: `function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
Promise.all([wait(300, "A"), wait(100, "B"), wait(200, "C")])
  .then((results) => console.log(results));`,
      },
      options: [
        {
          text: bi(
            '["A", "B", "C"] after about 300 ms',
            '["A", "B", "C"] بعد نحو 300 مللي ثانية',
          ),
          correct: true,
          feedback: bi(
            "Correct. Promise.all resolves when the slowest task finishes and keeps results in input order, not completion order.",
            "صحيح. يحل Promise.all عند انتهاء أبطأ مهمة ويحافظ على ترتيب المدخلات لا ترتيب الانتهاء.",
          ),
        },
        {
          text: bi(
            '["B", "C", "A"] after about 300 ms',
            '["B", "C", "A"] بعد نحو 300 مللي ثانية',
          ),
          feedback: bi(
            "Incorrect. B, C, A is completion order; Promise.all always returns results in input order.",
            "غير صحيح. B ثم C ثم A هو ترتيب الانتهاء؛ يعيد Promise.all النتائج دائماً بترتيب المدخلات.",
          ),
        },
        {
          text: bi(
            '["A", "B", "C"] after about 600 ms',
            '["A", "B", "C"] بعد نحو 600 مللي ثانية',
          ),
          feedback: bi(
            "Incorrect. The three timers start together, so the total is roughly the longest delay, 300 ms, not their sum.",
            "غير صحيح. تبدأ المؤقتات الثلاثة معاً لذا فالمجموع نحو أطول تأخير 300 مللي ثانية لا مجموعها.",
          ),
        },
        {
          text: bi(
            "It rejects because B finishes before A.",
            "تُرفض لأن B تنتهي قبل A.",
          ),
          feedback: bi(
            "Incorrect. Finishing earlier is not a rejection; all three promises fulfill.",
            "غير صحيح. الانتهاء أبكر ليس رفضاً؛ فالوعود الثلاثة كلها تنجح.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Promise.all lab on the right to compare scenarios, then build and run these scripts in Node.js with real timers.",
      "استخدم مختبر Promise.all على اليمين لمقارنة السيناريوهات ثم ابنِ هذه السكربتات وشغّلها في Node.js بمؤقتات حقيقية.",
    ),
    steps: [
      {
        id: "start-tasks",
        title: bi("Create promise-returning tasks and start them", "أنشئ مهاماً تعيد وعوداً وابدأها"),
        goal: bi(
          "Observe that each task starts immediately when called and completes in delay order while results keep input order.",
          "لاحظ أن كل مهمة تبدأ فوراً عند استدعائها وتنتهي بترتيب التأخير بينما تحافظ النتائج على ترتيب المدخلات.",
        ),
        explanation: [
          bi(
            "Write wait(ms, value) that logs start, returns a promise resolving after a timeout and logs done when the timer fires. Start A, B and C with delays 300, 120 and 220 before passing their promises to Promise.all. Predict the order of start, done and results lines.",
            "اكتب wait(ms, value) التي تطبع start وتعيد وعداً يحل بعد مهلة وتطبع done عند عمل المؤقت. ابدأ A وB وC بتأخيرات 300 و120 و220 قبل تمرير وعودها إلى Promise.all. وتوقع ترتيب أسطر start وdone وresults.",
          ),
        ],
        code: [
          {
            label: "tasks.mjs",
            language: "ts",
            code: `function wait(ms, value) {
  console.log("start", value);
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log("done", value);
      resolve(value);
    }, ms)
  );
}
const a = wait(300, "A");
const b = wait(120, "B");
const c = wait(220, "C");
Promise.all([a, b, c]).then((results) => console.log("results", results));`,
          },
        ],
        expected: bi(
          "It logs start A, start B, start C, done B, done C, done A and finally results [\"A\", \"B\", \"C\"] in input order.",
          "يطبع start A ثم start B ثم start C ثم done B ثم done C ثم done A وأخيراً results [\"A\", \"B\", \"C\"] بترتيب المدخلات.",
        ),
        verify: bi(
          "Run node tasks.mjs and confirm all three start lines appear before the first done line.",
          "شغّل node tasks.mjs وتأكد من ظهور أسطر start الثلاثة قبل أول سطر done.",
        ),
      },
      {
        id: "compare-timing",
        title: bi("Measure sequential versus concurrent timing", "قِس توقيت التسلسل مقابل التوازي"),
        goal: bi(
          "Use Date.now to show sequential waits sum while Promise.all waits only for the slowest task.",
          "استخدم Date.now لتُظهر أن انتظارات التسلسل تتجمع بينما ينتظر Promise.all أبطأ مهمة فقط.",
        ),
        explanation: [
          bi(
            "Write startTimer helpers and run the same three waits sequentially and concurrently. Print the elapsed milliseconds for each run and compare with the expected 640 ms versus 300 ms.",
            "اكتب مساعدات startTimer وشغّل الانتظارات الثلاثة نفسها تسلسلياً وبالتوازي. اطبع الملي ثواني المنقضية لكل تشغيل وقارن بالمتوقع 640 مقابل 300.",
          ),
        ],
        code: [
          {
            label: "timing.mjs",
            language: "ts",
            code: `function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
async function sequential() {
  const t0 = Date.now();
  const a = await wait(300, "A");
  const b = await wait(120, "B");
  const c = await wait(220, "C");
  console.log("sequential", [a, b, c], Date.now() - t0, "ms");
}
async function concurrent() {
  const t0 = Date.now();
  const results = await Promise.all([wait(300, "A"), wait(120, "B"), wait(220, "C")]);
  console.log("concurrent", results, Date.now() - t0, "ms");
}
await sequential();
await concurrent();`,
          },
        ],
        expected: bi(
          "Sequential logs about 640 ms and concurrent logs about 300 ms, and both print [\"A\", \"B\", \"C\"].",
          "يطبع التسلسل نحو 640 مللي ثانية ويطبع التوازي نحو 300 مللي ثانية وكلاهما يطبع [\"A\", \"B\", \"C\"].",
        ),
        verify: bi(
          "Run node timing.mjs and confirm the concurrent elapsed time is close to 300 ms rather than 640 ms, within normal timer jitter.",
          "شغّل node timing.mjs وتأكد من أن زمن التوازي قريب من 300 مللي ثانية لا 640 ضمن تفاوت المؤقتات الطبيعي.",
        ),
      },
      {
        id: "fail-fast-settled",
        title: bi("Compare fail-fast with allSettled partial results", "قارن الرفض السريع مع النتائج الجزئية لـ allSettled"),
        goal: bi(
          "See Promise.all reject at the first failure while allSettled returns every outcome after all tasks settle.",
          "شاهد Promise.all يرفض عند أول فشل بينما يعيد allSettled كل النتائج بعد حسم جميع المهام.",
        ),
        explanation: [
          bi(
            "Create three tasks where the middle one rejects after 120 ms while the others fulfill later. Catch Promise.all and print the reason; then run the same tasks with Promise.allSettled and map each status. Notice that both runs take different times: about 120 ms versus about 300 ms.",
            "أنشئ ثلاث مهام ترفض الوسطى بعد 120 مللي ثانية بينما تنجح الأخريان لاحقاً. التقط Promise.all واطبع السبب ثم شغّل المهام نفسها بـ Promise.allSettled واستعرض كل حالة. لاحظ اختلاف زمن التشغيلين: نحو 120 مقابل نحو 300 مللي ثانية.",
          ),
        ],
        code: [
          {
            label: "settled.mjs",
            language: "ts",
            code: `function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, message) {
  return new Promise((_resolve, reject) => setTimeout(() => reject(new Error(message)), ms));
}

Promise.all([wait(300, "A"), failAfter(120, "B failed"), wait(220, "C")])
  .then((results) => console.log("then", results))
  .catch((error) => console.log("all caught:", error.message));

Promise.allSettled([wait(300, "A"), failAfter(120, "B failed"), wait(220, "C")])
  .then((outcomes) =>
    console.log(outcomes.map((o) => (o.status === "fulfilled" ? o.value : o.reason.message)))
  ); // ["A", "B failed", "C"] after about 300 ms`,
          },
        ],
        expected: bi(
          "Promise.all logs all caught: B failed at about 120 ms and never logs then. allSettled logs [\"A\", \"B failed\", \"C\"] at about 300 ms.",
          "يطبع Promise.all السطر all caught: B failed عند نحو 120 مللي ثانية ولا يطبع then أبداً. ويطبع allSettled القيمة [\"A\", \"B failed\", \"C\"] عند نحو 300 مللي ثانية.",
        ),
        verify: bi(
          "Run node settled.mjs and confirm the all-caught line appears before the settled array, and that allSettled resolves instead of rejecting.",
          "شغّل node settled.mjs وتأكد من ظهور سطر all caught قبل مصفوفة settled ومن أن allSettled يحل بدلاً من الرفض.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "UnhandledPromiseRejection in Node.js: a rejected promise had no catch handler.",
              "يظهر UnhandledPromiseRejection في Node.js عندما لا يملك وعد مرفوض معالج catch.",
            ),
            fix: bi(
              "Attach catch to the promise returned by Promise.all or await it inside try/catch. Remember that allSettled never rejects, so mixing the two patterns hides failures.",
              "أرفق catch بالوعد المعاد من Promise.all أو انتظره داخل try/catch. وتذكّر أن allSettled لا يرفض أبداً لذا خلط النمطين يخفي الفشل.",
            ),
          },
        ],
      },
    ],
    finalResult: bi(
      "You can start independent tasks together, collect their results with Promise.all in input order, measure the concurrency win and choose allSettled when partial failures must be reported instead of thrown.",
      "تستطيع بدء المهام المستقلة معاً وجمع نتائجها عبر Promise.all بترتيب المدخلات وقياس مكسب التوازي واختيار allSettled عندما يجب الإبلاغ عن الفشل الجزئي بدلاً من رميه.",
    ),
  },
  pitfalls: {
    intro: bi(
      "Promise.all is easy to call and easy to misuse. Watch for uncalled function references, hidden sequential waits and assumptions about failures.",
      "سهل الاستدعاء وسهل إساءة الاستخدام. انتبه لمراجع الدوال غير المستدعاة والانتظارات التسلسلية الخفية والافتراضات الخاطئة عن الفشل.",
    ),
    items: [
      {
        id: "uncalled-functions",
        title: bi("Passing functions instead of calling them", "تمرير الدوال بدلاً من استدعائها"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `async function loadUser() { return { name: "Alex" }; }
async function loadOrders() { return ["Tea"]; }
const [user, orders] = await Promise.all([loadUser, loadOrders]);
console.log(user.name); // undefined: user is the function itself`,
        },
        why: bi(
          "Promise.all wraps plain non-promise values as already fulfilled. An async function reference is a plain function value until you call it, so the array fulfills immediately with the two functions instead of waiting for any work.",
          "يغلّف Promise.all القيم العادية غير الوعود كقيم محلولة مسبقاً. ومرجع الدالة غير المتزامنة قيمة دالة عادية حتى تستدعيها لذا تحل المصفوفة فوراً بالدالتين بدلاً من انتظار أي عمل.",
        ),
        error: "user is [Function: loadUser] and user.name is undefined",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const [user, orders] = await Promise.all([loadUser(), loadOrders()]);
console.log(user.name); // Alex`,
        },
        fixExplanation: bi(
          "Call each function so it starts and returns a promise. The array must contain promises, not the functions that create them.",
          "استدعِ كل دالة لتبدأ وتعيد وعداً. يجب أن تحتوي المصفوفة وعوداً لا الدوال التي تنشئها.",
        ),
      },
      {
        id: "sequential-loop",
        title: bi("Awaiting inside a loop instead of running concurrently", "الانتظار داخل حلقة بدلاً من التشغيل بالتوازي"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const results = [];
for (const id of ["a", "b", "c"]) {
  results.push(await loadItem(id)); // waits for each item before starting the next
}`,
        },
        why: bi(
          "Each await pauses the loop until that one request finishes, so the tasks run one after another. Three 300 ms requests take about 900 ms instead of about 300 ms.",
          "يوقف كل await الحلقة حتى ينتهي الطلب الحالي فتعمل المهام واحدة تلو الأخرى. فتستغرق ثلاثة طلبات بمدة 300 مللي ثانية نحو 900 مللي ثانية بدلاً من نحو 300.",
        ),
        error: "Total latency is the sum of all request times.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const results = await Promise.all(["a", "b", "c"].map((id) => loadItem(id)));`,
        },
        fixExplanation: bi(
          "Map first so every loadItem call starts and returns its promise, then await Promise.all once. Results come back in the same order as the ids array.",
          "استخدم map أولاً ليبدأ كل استدعاء loadItem ويعيد وعده ثم انتظر Promise.all مرة واحدة. وتعود النتائج بالترتيب نفسه لمصفوفة المعرفات.",
        ),
      },
      {
        id: "fail-fast-assumption",
        title: bi("Expecting Promise.all to return partial results or cancel tasks", "توقع أن يعيد Promise.all نتائج جزئية أو يلغي المهام"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const results = await Promise.all([uploadA(), uploadB(), uploadC()]);
// If uploadB fails, results is never produced and A, C keep running in the background.
// Catch block receives only B's error, not the completed uploads.`,
        },
        why: bi(
          "Promise.all is all-or-nothing: the first rejection rejects the combined promise and discards the other outcomes. It also does not cancel the remaining operations, so they continue consuming network and battery after the catch runs.",
          "Promise.all إما الكل أو لا شيء: أول رفض يرفض الوعد المدمج ويتجاهل النتائج الأخرى. وهو أيضاً لا يلغي العمليات المتبقية فتستمر في استهلاك الشبكة والبطارية بعد عمل catch.",
        ),
        error: "No partial results are available, and cancelled-looking requests still complete on the server.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const outcomes = await Promise.allSettled([uploadA(), uploadB(), uploadC()]);
const uploaded = outcomes.filter((o) => o.status === "fulfilled").map((o) => o.value);
const failed = outcomes.filter((o) => o.status === "rejected").map((o) => o.reason.message);
// Show uploaded items and offer retry for failed ones. Use AbortController to truly cancel.`,
        },
        fixExplanation: bi(
          "Use Promise.allSettled when partial success matters, and pass a shared AbortController signal when the remaining operations should actually stop after a failure.",
          "استخدم Promise.allSettled عندما يهم النجاح الجزئي ومرّر إشارة AbortController مشتركة عندما يجب أن تتوقف العمليات المتبقية فعلاً بعد الفشل.",
        ),
      },
      {
        id: "settled-shape",
        title: bi("Treating allSettled results as raw values", "التعامل مع نتائج allSettled كقيم خام"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const [user, orders] = await Promise.allSettled([loadUser(), loadOrders()]);
console.log(user.name); // undefined: user is { status, value }, not the user object`,
        },
        why: bi(
          "Promise.allSettled wraps every outcome in a status object. Accessing fields directly reads status or value off the wrapper, and rejected entries have reason instead of value.",
          "يغلّف Promise.allSettled كل نتيجة في كائن حالة. والوصول المباشر للحقول يقرأ status أو value من الغلاف والمدخلات المرفوضة تملك reason بدلاً من value.",
        ),
        error: "user.name is undefined and reading value on a rejected outcome returns undefined.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const [userOutcome, ordersOutcome] = await Promise.allSettled([loadUser(), loadOrders()]);
const user = userOutcome.status === "fulfilled" ? userOutcome.value : null;
const orders = ordersOutcome.status === "fulfilled" ? ordersOutcome.value : [];
console.log(user?.name ?? "Guest", orders.length);`,
        },
        fixExplanation: bi(
          "Check status before reading value and handle the rejected branch using reason. Narrowing with a ternary or if keeps the rest of the UI code typed and safe.",
          "افحص status قبل قراءة value وعالج فرع الرفض عبر reason. والتضييق بشرط ثلاثي أو if يُبقي بقية كود الواجهة آمناً ومحدد النوع.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Build and run these two scripts in Node.js, writing predictions before running them.",
      "ابنِ هذين السكربتين وشغّلهما في Node.js واكتب توقعاتك قبل التشغيل.",
    ),
    tasks: [
      {
        id: "dashboard-parallel",
        kind: "code",
        title: bi("Load dashboard data concurrently", "حمّل بيانات لوحة المعلومات بالتوازي"),
        instructions: [
          bi(
            "Write wait(ms, value), then loadProfile (200 ms), loadOrders (80 ms) and loadSettings (140 ms) returning promise results. Use Promise.all to load all three and destructure them into profile, orders and settings, then log their names with elapsed milliseconds from Date.now.",
            "اكتب wait(ms, value) ثم loadProfile بمدة 200 مللي ثانية وloadOrders بمدة 80 وloadSettings بمدة 140 تعيد نتائج كوعود. استخدم Promise.all لتحميل الثلاثة وفكّكها إلى profile وorders وsettings ثم اطبع أسماءها مع الملي ثواني المنقضية من Date.now.",
          ),
          bi(
            "Explain why the output appears after about 200 ms and not 420 ms, and why profile is first even though settings resolves earlier than profile.",
            "اشرح لماذا تظهر المخرجات بعد نحو 200 مللي ثانية لا 420 ولماذا يأتي profile أولاً رغم أن settings تُحسم قبل profile.",
          ),
        ],
        hints: [
          bi(
            "Create the three promises inside the Promise.all array: Promise.all([loadProfile(), loadOrders(), loadSettings()]).",
            "أنشئ الوعود الثلاثة داخل مصفوفة Promise.all: Promise.all([loadProfile(), loadOrders(), loadSettings()]).",
          ),
          bi(
            "The array order is the result order; completion order only affects when the combined promise resolves.",
            "ترتيب المصفوفة هو ترتيب النتائج؛ أما ترتيب الانتهاء فيؤثر فقط في موعد حسم الوعد المدمج.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
const loadProfile = () => wait(200, { name: "profile" });
const loadOrders = () => wait(80, { name: "orders" });
const loadSettings = () => wait(140, { name: "settings" });

async function loadDashboard() {
  const started = Date.now();
  const [profile, orders, settings] = await Promise.all([
    loadProfile(),
    loadOrders(),
    loadSettings(),
  ]);
  console.log(profile.name, orders.name, settings.name, Date.now() - started, "ms");
}
await loadDashboard(); // profile orders settings ~200 ms`,
        },
        expected: bi(
          "It logs profile orders settings followed by about 200 ms, because all three timers run together and Promise.all waits for the slowest one.",
          "يطبع profile orders settings ثم نحو 200 ms لأن المؤقتات الثلاثة تعمل معاً وينتظر Promise.all أبطأها.",
        ),
        verify: bi(
          "Run the script and confirm all three logs happen together at the end and the elapsed time is near 200 ms rather than 420 ms.",
          "شغّل السكربت وتأكد من ظهور السجلات الثلاثة معاً في النهاية ومن أن الزمن المنقضي قريب من 200 مللي ثانية لا 420.",
        ),
      },
      {
        id: "partial-failure-report",
        kind: "code",
        title: bi("Build a partial-failure report with allSettled", "ابنِ تقرير فشل جزئي باستخدام allSettled"),
        instructions: [
          bi(
            "Write loadUser, loadOrders and loadSettings tasks where loadOrders rejects after 80 ms with Error('orders unavailable') while the others fulfill. Run them once with Promise.all inside try/catch and log the caught message.",
            "اكتب مهام loadUser وloadOrders وloadSettings حيث ترفض loadOrders بعد 80 مللي ثانية بـ Error('orders unavailable') بينما تنجح الأخريان. شغّلها مرة بـ Promise.all داخل try/catch واطبع الرسالة الملتقطة.",
          ),
          bi(
            "Then run the same tasks with Promise.allSettled and produce a report with fulfilled names and failed messages. Test both the failure case and an all-success variant.",
            "ثم شغّل المهام نفسها بـ Promise.allSettled وأنتج تقريراً بأسماء الناجحة ورسائل الفاشلة. واختبر حالة الفشل ونسخة النجاح الكامل.",
          ),
        ],
        hints: [
          bi(
            "Promise.all rejects with the first reason, so the catch receives 'orders unavailable' and never returns the other results.",
            "يرفض Promise.all بأول سبب لذا يستلم catch الرسالة 'orders unavailable' ولا يعيد النتائج الأخرى أبداً.",
          ),
          bi(
            "For allSettled, map outcomes: fulfilled entries expose value.name and rejected entries expose reason.message.",
            "في allSettled استعرض النتائج: المدخلات المحلولة تكشف value.name والمرفوضة تكشف reason.message.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, message) {
  return new Promise((_resolve, reject) => setTimeout(() => reject(new Error(message)), ms));
}
const loadUser = () => wait(100, { name: "user" });
const loadOrders = (shouldFail) =>
  shouldFail ? failAfter(80, "orders unavailable") : wait(80, { name: "orders" });
const loadSettings = () => wait(120, { name: "settings" });

async function report(shouldFail) {
  try {
    await Promise.all([loadUser(), loadOrders(shouldFail), loadSettings()]);
  } catch (error) {
    console.log("all failed:", error.message);
  }
  const outcomes = await Promise.allSettled([
    loadUser(),
    loadOrders(shouldFail),
    loadSettings(),
  ]);
  const loaded = outcomes.filter((o) => o.status === "fulfilled").map((o) => o.value.name);
  const failed = outcomes.filter((o) => o.status === "rejected").map((o) => o.reason.message);
  console.log("loaded:", loaded, "failed:", failed);
}
await report(true);  // all failed: orders unavailable / loaded: ["user", "settings"] failed: ["orders unavailable"]
await report(false); // no catch line / loaded: ["user", "orders", "settings"] failed: []`,
        },
        expected: bi(
          "The failure run logs all failed: orders unavailable and then loaded user, settings with failed orders unavailable; the success run logs loaded user, orders, settings with an empty failed list.",
          "يشغّل الفشل all failed: orders unavailable ثم loaded user, settings مع failed orders unavailable؛ ويشغّل النجاح loaded user, orders, settings مع قائمة فشل فارغة.",
        ),
        verify: bi(
          "Run the script, confirm the report still lists the successful profile and settings, and confirm the success variant has an empty failed list.",
          "شغّل السكربت وتأكد من أن التقرير يسرد الملف الشخصي والإعدادات الناجحين ومن أن نسخة النجاح تملك قائمة فشل فارغة.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both scripts run, including the failure and normal cases.",
      "حدّد معايير بعد تشغيل السكربتين بما فيهما حالة الفشل والحالة العادية.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-order-timing",
        kind: "mcq",
        prompt: bi(
          "What does Promise.all([wait(300, 'A'), wait(100, 'B'), wait(200, 'C')]) resolve to, and approximately when?",
          "إلى ماذا يحل Promise.all([wait(300, 'A'), wait(100, 'B'), wait(200, 'C')]) ومتى تقريباً؟",
        ),
        options: [
          {
            text: bi(
              '["A", "B", "C"] after about 300 ms',
              '["A", "B", "C"] بعد نحو 300 مللي ثانية',
            ),
            correct: true,
            feedback: bi(
              "Correct. Results keep input order and the promise resolves when the slowest task finishes.",
              "صحيح. تحافظ النتائج على ترتيب المدخلات ويحل الوعد عند انتهاء أبطأ مهمة.",
            ),
          },
          {
            text: bi(
              '["B", "C", "A"] after about 300 ms',
              '["B", "C", "A"] بعد نحو 300 مللي ثانية',
            ),
            feedback: bi(
              "Incorrect. B, C, A is the completion order; Promise.all output follows input order.",
              "غير صحيح. B ثم C ثم A هو ترتيب الانتهاء؛ ومخرجات Promise.all تتبع ترتيب المدخلات.",
            ),
          },
          {
            text: bi(
              '["A", "B", "C"] after about 600 ms',
              '["A", "B", "C"] بعد نحو 600 مللي ثانية',
            ),
            feedback: bi(
              "Incorrect. The timers overlap, so the total is about the maximum delay (300 ms), not the sum.",
              "غير صحيح. تتوازى المؤقتات لذا فالمجموع نحو أقصى تأخير 300 مللي ثانية لا مجموعها.",
            ),
          },
          {
            text: bi(
              '["A", undefined, "C"] after about 300 ms',
              '["A", undefined, "C"] بعد نحو 300 مللي ثانية',
            ),
            feedback: bi(
              "Incorrect. Every task fulfills with its value, so all three slots contain their values.",
              "غير صحيح. كل مهمة تحل بقيمتها لذا تحتوي الفتحات الثلاث على قيمها.",
            ),
          },
        ],
      },
      {
        id: "quiz-rejection",
        kind: "mcq",
        prompt: bi(
          "One promise in a Promise.all input rejects at 50 ms while two others take 300 ms. What happens?",
          "يرفض أحد الوعود في مدخلات Promise.all عند 50 مللي ثانية بينما يستغرق الآخران 300 مللي ثانية. ماذا يحدث؟",
        ),
        options: [
          {
            text: bi(
              "Promise.all rejects at about 50 ms with that reason; the other operations keep running but their results are ignored.",
              "يرفض Promise.all عند نحو 50 مللي ثانية بذلك السبب وتستمر العمليات الأخرى في العمل لكن نتائجها تُتجاهل.",
            ),
            correct: true,
            feedback: bi(
              "Correct. It fails fast with the first rejection and does not cancel the remaining tasks.",
              "صحيح. يفشل سريعاً بأول رفض ولا يلغي المهام المتبقية.",
            ),
          },
          {
            text: bi(
              "Promise.all waits 300 ms and returns the two successful values.",
              "ينتظر Promise.all مدة 300 مللي ثانية ويعيد القيمتين الناجحتين.",
            ),
            feedback: bi(
              "Incorrect. That is closer to Promise.allSettled behavior; Promise.all never returns partial results.",
              "غير صحيح. هذا أقرب إلى سلوك Promise.allSettled؛ فـ Promise.all لا يعيد نتائج جزئية أبداً.",
            ),
          },
          {
            text: bi(
              "Promise.all cancels the other two tasks immediately at 50 ms.",
              "يلغي Promise.all المهمتين الأخريين فوراً عند 50 مللي ثانية.",
            ),
            feedback: bi(
              "Incorrect. Promise combinators do not cancel the underlying operations; use AbortController to cancel.",
              "غير صحيح. أدوات تركيب الوعود لا تلغي العمليات الأساسية؛ استخدم AbortController للإلغاء.",
            ),
          },
          {
            text: bi(
              "Promise.all rejects at about 300 ms after the other tasks finish.",
              "يرفض Promise.all عند نحو 300 مللي ثانية بعد انتهاء المهام الأخرى.",
            ),
            feedback: bi(
              "Incorrect. Rejection is immediate at the first failure rather than waiting for slower tasks.",
              "غير صحيح. الرفض فوري عند أول فشل ولا ينتظر المهام الأبطأ.",
            ),
          },
        ],
      },
      {
        id: "quiz-method",
        kind: "mcq",
        prompt: bi(
          "Which method waits for every promise to settle, never rejects, and reports each outcome with a status?",
          "أي دالة تنتظر حسم كل الوعود ولا ترفض أبداً وتبلغ عن كل نتيجة بحالة؟",
        ),
        options: [
          {
            text: bi("Promise.allSettled", "Promise.allSettled"),
            correct: true,
            feedback: bi(
              "Correct. allSettled resolves with status objects for fulfilled and rejected inputs in input order.",
              "صحيح. يحل allSettled بكائنات حالة للمدخلات الناجحة والمرفوضة بترتيب المدخلات.",
            ),
          },
          {
            text: bi("Promise.all", "Promise.all"),
            feedback: bi(
              "Incorrect. Promise.all rejects immediately on the first rejection and returns only fulfilled values.",
              "غير صحيح. يرفض Promise.all فوراً عند أول رفض ويعيد القيم الناجحة فقط.",
            ),
          },
          {
            text: bi("Promise.race", "Promise.race"),
            feedback: bi(
              "Incorrect. race settles with the first input to settle and can reject.",
              "غير صحيح. تحسم race بأول مدخل يُحسم ويمكن أن ترفض.",
            ),
          },
          {
            text: bi("Promise.any", "Promise.any"),
            feedback: bi(
              "Incorrect. any resolves on the first fulfillment and rejects with AggregateError when all inputs reject.",
              "غير صحيح. تحل any بأول نجاح وترفض بـ AggregateError عندما تُرفض كل المدخلات.",
            ),
          },
        ],
      },
      {
        id: "quiz-uncalled",
        kind: "output-prediction",
        prompt: bi(
          "What does this snippet print?",
          "ماذا تطبع هذه القطعة؟",
        ),
        code: {
          label: "Console",
          language: "ts",
          code: `async function loadUser() { return { name: "Alex" }; }
Promise.all([loadUser])
  .then(([value]) => console.log(typeof value, value === loadUser));`,
        },
        options: [
          {
            text: bi("function true", "function true"),
            correct: true,
            feedback: bi(
              "Correct. loadUser was not called, so it is a plain function value passed through as an already-fulfilled member of Promise.all.",
              "صحيح. لم تُستدعَ loadUser لذا فهي قيمة دالة عادية تمررت كمكوّن محلول مسبقاً في Promise.all.",
            ),
          },
          {
            text: bi("object false", "object false"),
            feedback: bi(
              "Incorrect. The function is never invoked, so it cannot return the user object.",
              "غير صحيح. الدالة لا تُستدعى أبداً لذا لا يمكنها إعادة كائن المستخدم.",
            ),
          },
          {
            text: bi("undefined false", "undefined false"),
            feedback: bi(
              "Incorrect. Plain values in Promise.all inputs are passed through, not converted to undefined.",
              "غير صحيح. تمر القيم العادية في مدخلات Promise.all كما هي ولا تتحول إلى undefined.",
            ),
          },
          {
            text: bi("It rejects with TypeError.", "تُرفض بـ TypeError."),
            feedback: bi(
              "Incorrect. Passing a function value is valid; Promise.all only awaits promises and copies everything else.",
              "غير صحيح. تمرير قيمة دالة صالح؛ ينتظر Promise.all الوعود فقط وينسخ كل شيء آخر.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Compare Promise.all, Promise.allSettled, Promise.race and Promise.any, with a use case for each.",
          "قارن بين Promise.all وPromise.allSettled وPromise.race وPromise.any مع حالة استخدام لكل منها.",
        ),
        answer: bi(
          "Promise.all resolves with all values in input order when every promise fulfills and rejects immediately on the first rejection; use it when all results are required, such as a screen that cannot render without profile, orders and settings. Promise.allSettled waits for every promise and never rejects, returning status objects with value or reason; use it for batch uploads or partial-failure reports where successful items should still be shown. Promise.race settles with the first promise to settle, fulfill or reject; use it for timeouts such as racing a request against a timer. Promise.any resolves with the first fulfillment and rejects with AggregateError only if all inputs reject; use it for redundant sources. None of them cancels the other operations.",
          "يحل Promise.all بكل القيم بترتيب المدخلات عندما تنجح كل الوعود ويرفض فوراً عند أول رفض؛ استخدمه عندما تكون كل النتائج مطلوبة مثل شاشة لا تعرض بلا الملف الشخصي والطلبات والإعدادات. وينتظر Promise.allSettled كل الوعود ولا يرفض أبداً ويعيد كائنات حالة بقيمة value أو سبب reason؛ استخدمه لرفعات الدفعات أو تقارير الفشل الجزئي حيث يجب إظهار العناصر الناجحة. ويحسم Promise.race بأول وعد يُحسم نجاحاً أو رفضاً؛ استخدمه للمهلات الزمنية مثل تسابق طلب مع مؤقت. ويحل Promise.any بأول نجاح ولا يرفض بـ AggregateError إلا إذا رُفضت كل المدخلات؛ استخدمه للمصادر المكررة. ولا تلغي أي منها العمليات الأخرى.",
        ),
      },
      {
        question: bi(
          "Why does starting promises before awaiting or calling Promise.all matter, and how do you handle partial failures?",
          "لماذا يهم بدء الوعود قبل الانتظار أو استدعاء Promise.all وكيف تعالج الفشل الجزئي؟",
        ),
        answer: bi(
          "Calling an async function starts its work immediately and returns a promise. If you await each call inside a loop, the next operation is not started until the previous finishes, so total time is the sum of durations. Creating all promises first and awaiting Promise.all or using Promise.allSettled starts them together, so total time is about the longest delay. For partial failures use Promise.allSettled, which waits for every task and returns fulfilled or rejected status objects in input order; display successful items from value and surface retry actions from reason. With Promise.all the first rejection rejects the combined promise while the other tasks keep running, so pair it with AbortController if the remaining work should be cancelled.",
          "استدعاء الدالة غير المتزامنة يبدأ عملها فوراً ويعيد وعداً. وإذا انتظرت كل استدعاء داخل حلقة فلا تبدأ العملية التالية قبل انتهاء السابقة فيكون مجموع الوقت مجموع المدد. أما إنشاء كل الوعود أولاً ثم انتظار Promise.all أو استخدام Promise.allSettled فيبدأها معاً فيكون مجموع الوقت نحو أطول تأخير. وللفشل الجزئي استخدم Promise.allSettled الذي ينتظر كل مهمة ويعيد كائنات حالة محلولة أو مرفوضة بترتيب المدخلات؛ اعرض العناصر الناجحة من value واعرض إجراءات إعادة المحاولة من reason. وفي Promise.all يرفض الوعد المدمج عند أول رفض بينما تستمر المهام الأخرى لذا اقترنه بـ AbortController إذا وجب إلغاء العمل المتبقي.",
        ),
      },
    ],
    summary: [
      bi(
        "Calling a promise-returning function starts its work immediately; sequential waits add durations while concurrent starts finish in roughly the longest delay.",
        "استدعاء الدالة التي تعيد وعداً يبدأ عملها فوراً؛ فانتظارات التسلسل تجمع المدد بينما تنتهي البدءات المتوازية في نحو أطول تأخير.",
      ),
      bi(
        "Promise.all resolves with results in input order when all inputs fulfill, passes non-promise values through, resolves [] for an empty input and rejects fast with the first reason.",
        "يحل Promise.all بنتائج بترتيب المدخلات عندما تنجح كلها ويمرر القيم غير الوعود ويعيد [] للمدخل الفارغ ويرفض سريعاً بأول سبب.",
      ),
      bi(
        "Promise.allSettled waits for every input and never rejects, returning { status, value } or { status, reason } objects in input order.",
        "ينتظر Promise.allSettled كل المدخلات ولا يرفض أبداً ويعيد كائنات { status, value } أو { status, reason } بترتيب المدخلات.",
      ),
      bi(
        "Promise.race settles with the first input and Promise.any resolves with the first fulfillment; none of the combinators cancels the underlying operations.",
        "يحسم Promise.race بأول مدخل ويحل Promise.any بأول نجاح؛ ولا تلغي أي من أدوات التركيب العمليات الأساسية.",
      ),
    ],
    mastery: [
      bi(
        "I can start independent promises together and read Promise.all results in input order.",
        "أستطيع بدء الوعود المستقلة معاً وقراءة نتائج Promise.all بترتيب المدخلات.",
      ),
      bi(
        "I can compare sequential and concurrent timing and explain why concurrency takes roughly the longest delay.",
        "أستطيع مقارنة توقيت التسلسل والتوازي وشرح لماذا يستغرق التوازي نحو أطول تأخير.",
      ),
      bi(
        "I can handle a Promise.all rejection and still report successful items with Promise.allSettled.",
        "أستطيع معالجة رفض Promise.all والإبلاغ عن العناصر الناجحة عبر Promise.allSettled.",
      ),
      bi(
        "I can choose among all, allSettled, race and any and avoid passing uncalled functions.",
        "أستطيع الاختيار بين all وallSettled وrace وany وتجنّب تمرير الدوال غير المستدعاة.",
      ),
    ],
  },
};
