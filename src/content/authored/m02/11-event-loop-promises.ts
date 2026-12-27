import { bi, type AuthoredLesson } from "../types";

export const eventLoopPromises: AuthoredLesson = {
  id: "m02-l40",
  moduleId: "m02",
  demo: "jsEventLoop",
  cover: "jsEventLoop",
  qualityVerified: true,
  overview: {
    hook: bi(
      `JavaScript runs your code on a single call stack, yet timers, network responses and promise callbacks all wait without freezing the screen. The event loop decides the order: synchronous code finishes first, then queued microtasks such as promise reactions, then one macrotask such as a timer callback at a time.`,
      `تشغّل JavaScript كودك على مكدس استدعاءات واحد، ومع ذلك تنتظر المؤقتات واستجابات الشبكة واستدعاءات الوعود دون تجميد الشاشة. تحدد حلقة الأحداث الترتيب: ينتهي الكود المتزامن أولاً ثم المهام الدقيقة المصطفّة مثل تفاعلات الوعود ثم مهمة كبيرة واحدة مثل استدعاء مؤقت في كل مرة.`,
    ),
    why: bi(
      `Output-order questions are common in interviews, but the real payoff is debugging. Understanding the microtask and macrotask queues explains why setTimeout(..., 0) runs after an already-resolved promise, why a long synchronous loop blocks taps and animations, and why a rejected promise with no handler becomes an unhandled rejection warning or crash.`,
      `أسئلة ترتيب المخرجات شائعة في المقابلات، لكن الفائدة الحقيقية هي تصحيح الأخطاء. فهم صفّي المهام الدقيقة والكبيرة يفسر لماذا يعمل setTimeout(..., 0) بعد وعد محلول مسبقاً، ولماذا تحجب حلقة متزامنة طويلة اللمسات والحركات، ولماذا يتحول وعد مرفوض بلا معالج إلى تحذير رفض غير معالج أو انهيار.`,
    ),
    useCases: [
      {
        title: bi("Predicting console order", "توقع ترتيب الطرفية"),
        detail: bi(
          "Code reviews and tests often ask what prints first when synchronous logs, Promise.then callbacks and timers are mixed.",
          "تسأل مراجعات الكود والاختبارات غالباً عما يُطبع أولاً عند خلط سجلات متزامنة واستدعاءات Promise.then ومؤقتات.",
        ),
      },
      {
        title: bi("Ordering UI updates", "ترتيب تحديثات الواجهة"),
        detail: bi(
          "Promise reactions run before the next timer and before the next paint opportunity, which affects when a loading state clears.",
          "تعمل تفاعلات الوعود قبل المؤقت التالي وقبل فرصة الرسم التالية، ما يؤثر في وقت اختفاء حالة التحميل.",
        ),
      },
      {
        title: bi("Wrapping callback APIs", "تغليف واجهات الاستدعاء"),
        detail: bi(
          "Native callbacks and timers can be wrapped in a Promise so success, failure and cleanup flow through then, catch and finally.",
          "يمكن تغليف الاستدعاءات الأصلية والمؤقتات في Promise ليمر النجاح والفشل والتنظيف عبر then وcatch وfinally.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can write functions, pass callbacks and read arrow function syntax comfortably.",
        "تستطيع كتابة الدوال وتمرير الاستدعاءات وقراءة صياغة الدوال السهمية بارتياح.",
      ),
      bi(
        "You have seen Promise.then or await in examples and know a promise represents a future result.",
        "رأيت Promise.then أو await في الأمثلة وتعرف أن الوعد يمثل نتيجة مستقبلية.",
      ),
    ],
    objectives: [
      bi(
        "Trace execution order across synchronous code, the microtask queue and the macrotask queue.",
        "تتبع ترتيب التنفيذ بين الكود المتزامن وصف المهام الدقيقة وصف المهام الكبيرة.",
      ),
      bi(
        "Create and consume promises with then, catch and finally, including executor timing and reaction timing.",
        "تنشئ الوعود وتستهلكها عبر then وcatch وfinally مع فهم توقيت المنفّذ وتوقيت التفاعلات.",
      ),
      bi(
        "Explain rejection propagation, unhandled rejections and how synchronous blocking delays the queues.",
        "تشرح انتقال الرفض والرفض غير المعالج وكيف يؤخر الحجب المتزامن الصفوف.",
      ),
    ],
    outcomes: [
      bi(
        "You can predict the output order of a mixed snippet and justify every line with stack, microtask or macrotask.",
        "تستطيع توقع ترتيب مخرجات قطعة مختلطة وتبرير كل سطر بالمكدس أو المهمة الدقيقة أو المهمة الكبيرة.",
      ),
      bi(
        "You can write delay and failAfter promise wrappers and chain then, catch and finally correctly.",
        "تستطيع كتابة مغلفات الوعود delay وfailAfter وربط then وcatch وfinally بشكل صحيح.",
      ),
      bi(
        "You can spot a floating promise or forgotten return and fix it so errors are handled and cleanup always runs.",
        "تستطيع اكتشاف وعد معلّق أو return منسي وإصلاحه لمعالجة الأخطاء وتشغيل التنظيف دائماً.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Asynchronous JavaScript is built on a single execution thread plus queues managed by the event loop. Promises give that model a standard value: a promise is a placeholder for a future result, and its reactions are queued as microtasks that run before the next timer or event.`,
      `تُبنى JavaScript غير المتزامنة على خيط تنفيذ واحد مع صفوف تديرها حلقة الأحداث. وتمنح الوعود هذا النموذج قيمة قياسية: فالوعد بديل لنتيجة مستقبلية وتُصطف تفاعلاته كمهام دقيقة تعمل قبل المؤقت أو الحدث التالي.`,
    ),
    sections: [
      {
        id: "stack-and-queues",
        heading: bi("Call stack, microtasks and macrotasks", "مكدس الاستدعاءات والمهام الدقيقة والكبيرة"),
        body: [
          bi(
            `The JavaScript engine has one call stack. Synchronous code runs to completion on that stack, and only when the stack is empty can the event loop do its next job. Asynchronous platform APIs such as setTimeout, fetch, file I/O and touch events finish their work outside the stack and place callbacks into queues. The event loop first drains the entire microtask queue, then takes one macrotask, then drains microtasks again before the next macrotask and before rendering.`,
            `تملك محركات JavaScript مكدس استدعاءات واحداً. يعمل الكود المتزامن حتى نهايته على ذلك المكدس ولا تستطيع حلقة الأحداث أداء مهمتها التالية إلا عندما يفرغ المكدس. تنهي واجهات المنصة غير المتزامنة مثل setTimeout وfetch وقراءة الملفات ولمسات الشاشة عملها خارج المكدس وتضع الاستدعاءات في صفوف. وتستنزف حلقة الأحداث صف المهام الدقيقة كاملاً أولاً ثم تأخذ مهمة كبيرة واحدة ثم تستنزف المهام الدقيقة مجدداً قبل المهمة الكبيرة التالية وقبل الرسم.`,
          ),
          bi(
            `Two practical rules follow. First, a promise reaction always runs before a timer callback, even when the timer was scheduled first, because microtasks have priority. Second, synchronous code blocks everything: a long loop keeps the stack busy so timers, promise reactions, touches and rendering all wait. Remember that setTimeout(..., 0) means "no earlier than the next timer turn", not "immediately after this line".`,
            `تنتج عن ذلك قاعدتان عمليتان. أولاً تعمل تفاعلات الوعود دائماً قبل استدعاء المؤقت حتى لو جُدول المؤقت أولاً لأن المهام الدقيقة ذات أولوية. ثانياً يحجب الكود المتزامن كل شيء: فالحلقة الطويلة تُبقي المكدس مشغولاً فتنتظر المؤقتات وتفاعلات الوعود واللمسات والرسم. وتذكّر أن setTimeout(..., 0) تعني «ليس قبل دور المؤقت التالي» لا «فوراً بعد هذا السطر».`,
          ),
        ],
        code: [
          {
            label: "Sync, microtask and timer order",
            language: "ts",
            code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// A
// D
// C
// B`,
          },
        ],
        terms: [
          {
            term: "Call stack",
            definition: bi(
              "The LIFO structure that tracks which function is currently executing; synchronous code runs until this stack is empty.",
              "بنية الدخول والخروج الأخير التي تتبع الدالة المنفَّذة حالياً؛ ويعمل الكود المتزامن حتى يفرغ هذا المكدس.",
            ),
          },
          {
            term: "Event loop",
            definition: bi(
              "The host mechanism that repeatedly moves queued callbacks onto the call stack when synchronous work is done.",
              "آلية المضيف التي تنقل الاستدعاءات المصطفّة إلى مكدس الاستدعاءات مراراً عندما ينتهي العمل المتزامن.",
            ),
          },
          {
            term: "Microtask queue",
            definition: bi(
              "The high-priority queue drained completely after each macrotask; promise reactions and queueMicrotask callbacks live here.",
              "الصف ذو الأولوية العالية الذي يُستنزف كاملاً بعد كل مهمة كبيرة؛ وتفاعلات الوعود واستدعاءات queueMicrotask توجد هنا.",
            ),
          },
          {
            term: "Macrotask queue",
            definition: bi(
              "The queue of timer, I/O and UI event callbacks; one macrotask is processed per event-loop turn before microtasks run again.",
              "صف استدعاءات المؤقتات والإدخال والإخراج وأحداث الواجهة؛ وتُعالَج مهمة كبيرة واحدة في كل دور قبل أن تعمل المهام الدقيقة مجدداً.",
            ),
          },
          {
            term: "Blocking",
            definition: bi(
              "Keeping the call stack busy with synchronous work so queued tasks, rendering and input handling cannot run.",
              "إبقاء مكدس الاستدعاءات مشغولاً بعمل متزامن فلا تستطيع المهام المصطفّة والرسم ومعالجة الإدخال العمل.",
            ),
          },
        ],
        table: {
          caption: bi(
            "Where work runs and when",
            "أين يعمل كل شيء ومتى",
          ),
          headers: [
            bi("Queue", "الصف"),
            bi("What enters it", "ما يدخله"),
            bi("When it runs", "متى يعمل"),
            bi("Examples", "أمثلة"),
          ],
          rows: [
            [
              bi("Call stack", "مكدس الاستدعاءات"),
              bi("synchronous function calls", "استدعاءات الدوال المتزامنة"),
              bi("immediately, until the stack is empty", "فوراً حتى يفرغ المكدس"),
              bi("console.log, loops, array methods", "console.log والحلقات ودوال المصفوفات"),
            ],
            [
              bi("Microtask queue", "صف المهام الدقيقة"),
              bi("promise reactions and queueMicrotask", "تفاعلات الوعود وqueueMicrotask"),
              bi("after each macrotask, drained completely", "بعد كل مهمة كبيرة ويُستنزف كاملاً"),
              bi("then, catch, finally callbacks", "استدعاءات then وcatch وfinally"),
            ],
            [
              bi("Macrotask queue", "صف المهام الكبيرة"),
              bi("timers, I/O and UI events", "المؤقتات والإدخال والإخراج وأحداث الواجهة"),
              bi("one task per loop turn", "مهمة واحدة لكل دور"),
              bi("setTimeout, fetch completion, touch events", "setTimeout وإكمال fetch ولمسات الشاشة"),
            ],
          ],
        },
      },
      {
        id: "promise-states",
        heading: bi("Promises: states, executors and reactions", "الوعود: الحالات والمنفّذات والتفاعلات"),
        body: [
          bi(
            `A Promise represents the eventual result of one asynchronous operation. It starts pending and can settle once: fulfilled with a single value or rejected with a single reason. Passing another promise to resolve adopts that promise's state. Once settled, later resolve or reject calls are ignored, which is why a promise is a safe single-assignment box for a future value.`,
            `يمثل Promise النتيجة النهائية لعملية غير متزامنة واحدة. يبدأ معلقاً ويمكن أن يُحسم مرة واحدة: إما محلولاً بقيمة واحدة أو مرفوضاً بسبب واحد. وتمرير وعد آخر إلى resolve يتبنى حالة ذلك الوعد. وبعد الحسم تُتجاهل أي استدعاءات resolve أو reject لاحقة ولهذا يكون الوعد صندوق إسناد واحد آمناً لقيمة مستقبلية.`,
          ),
          bi(
            `The function passed to new Promise(resolve, reject) is the executor and runs synchronously during construction. In contrast, callbacks passed to then, catch and finally are reactions and are always scheduled as microtasks, even when the promise is already settled. Each of those methods returns a new promise, so chains compose: returning a value fulfills the next link, throwing rejects it, and returning another promise makes the chain wait for it.`,
            `الدالة التي تُمرَّر إلى new Promise(resolve, reject) هي المنفّذ وتعمل بشكل متزامن أثناء الإنشاء. أما الاستدعاءات التي تُمرَّر إلى then وcatch وfinally فهي تفاعلات وتُجدول دائماً كمهام دقيقة حتى عندما يكون الوعد محلولاً مسبقاً. وكل من هذه الدوال يعيد وعداً جديداً فتتركب السلاسل: إعادة قيمة تحل الوصلة التالية ورمي خطأ يرفضها وإعادة وعد آخر يجعل السلسلة تنتظره.`,
          ),
        ],
        code: [
          {
            label: "Executor timing vs reaction timing",
            language: "ts",
            code: `console.log("start");
const p = new Promise((resolve) => {
  console.log("executor");
  resolve(1);
});
p.then((v) => {
  console.log("then", v);
  return v + 1;
}).then((v) => console.log("then2", v));
console.log("end");
// start
// executor
// end
// then 1
// then2 2`,
          },
        ],
        callout: {
          tone: "info",
          title: bi("The executor is synchronous; reactions are not", "المنفّذ متزامن أما التفاعلات فلا"),
          body: bi(
            "Code before resolve runs immediately inside the constructor, but every then callback waits for the current synchronous script to finish and then runs as a microtask. That is why end prints before then 1 in the snippet.",
            "يعمل الكود قبل resolve فوراً داخل الباني، لكن كل استدعاء then ينتظر انتهاء السكربت المتزامن الحالي ثم يعمل كمهمة دقيقة. ولهذا تُطبع end قبل then 1 في القطعة.",
          ),
        },
      },
      {
        id: "wrapping-chains",
        heading: bi("Building promises and chaining results", "بناء الوعود وربط النتائج"),
        body: [
          bi(
            `Wrap a callback-based API in new Promise when you need a standard promise interface: resolve on success, reject with an Error instance on failure. Do not wrap APIs that already return promises, such as fetch or AsyncStorage helpers; return or chain the original promise instead so rejection handling stays simple. A function that creates a promise should return it so every caller can attach a handler.`,
            `غلّف واجهة تعتمد على الاستدعاءات في new Promise عندما تحتاج واجهة وعد قياسية: حل عند النجاح وارفض بمثيل Error عند الفشل. ولا تغلّف الواجهات التي تعيد وعوداً مسبقاً مثل fetch أو مساعدات AsyncStorage؛ أعد الوعد الأصلي أو اربطه بدلاً من ذلك لتبقى معالجة الرفض بسيطة. والدالة التي تنشئ وعداً يجب أن تعيده ليتمكن كل مستدعٍ من إرفاق معالج.`,
          ),
          bi(
            `A chain expresses a sequence of steps. Everything returned from a then handler becomes the input of the next then. Returning a promise makes the chain wait for it and unwraps its value; a handler that forgets to return produces undefined for the next step. A thrown error skips all following then handlers until the nearest catch, whose return value recovers the chain into a fulfilled promise. finally runs for both outcomes and is the right place for cleanup such as hiding a spinner.`,
            `تعبر السلسلة عن تتابع خطوات. وكل ما يعيده معالج then يصبح مدخل then التالي. وإعادة وعد تجعل السلسلة تنتظره وتستخرج قيمته؛ أما المعالج الذي ينسى إعادة قيمة فتنتج undefined للخطوة التالية. والخطأ المرمي يتخطى كل معالجات then التالية حتى أقرب catch الذي تعيد قيمته السلسلة إلى وعد محلول. ويعمل finally في الحالتين وهو المكان المناسب للتنظيف مثل إخفاء مؤشر التحميل.`,
          ),
        ],
        code: [
          {
            label: "Wrapping timers and chaining",
            language: "ts",
            code: `function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function failAfter(ms, message) {
  return new Promise((_resolve, reject) =>
    setTimeout(() => reject(new Error(message)), ms)
  );
}

delay(30, 2)
  .then((n) => {
    if (n !== 2) throw new Error("unexpected value");
    return n * 10;
  })
  .then((n) => console.log("value", n)) // value 20
  .catch((err) => console.log("caught", err.message))
  .finally(() => console.log("cleanup")); // cleanup

failAfter(20, "network down").catch((err) => console.log("handled:", err.message));`,
          },
        ],
      },
      {
        id: "rejections",
        heading: bi("Rejection handling and unhandled rejections", "معالجة الرفض والرفض غير المعالج"),
        body: [
          bi(
            `A promise rejects when reject(reason) is called or when a handler throws. Throwing inside a then or executor never throws synchronously to the caller; it turns into a rejected promise for that step. A rejection travels down the chain, skipping fulfillment handlers, until some catch handler is found. If no rejection handler is attached, the runtime reports an unhandled rejection: browsers and React Native log a warning or error overlay, and Node prints a warning or terminates depending on its settings.`,
            `يُرفض الوعد عند استدعاء reject(reason) أو عندما يرمي معالج خطأً. ورمي خطأ داخل then أو المنفّذ لا يرميه بشكل متزامن إلى المستدعي بل يتحول إلى وعد مرفوض لتلك الخطوة. وينتقل الرفض أسفل السلسلة متخطياً معالجات النجاح حتى يُعثر على معالج catch. وإذا لم يُرفق أي معالج رفض يبلّغ وقت التشغيل عن رفض غير معالج: فالمتصفحات وReact Native تسجل تحذيراً أو طبقة خطأ وNode تطبع تحذيراً أو تنهي العملية حسب إعداداتها.`,
          ),
          bi(
            `Attach catch in the same chain, or wrap await in try/catch, so rejections are handled in the same turn they occur. Avoid floating promises: calling a promise-returning function in an event handler or effect without returning it, awaiting it or attaching catch. For a deliberate fire-and-forget action, still attach catch and log or report the error. If a catch handler must let the caller see the failure, rethrow the error after recording it; otherwise returning a value marks the failure as recovered.`,
            `أرفق catch في السلسلة نفسها أو غلّف await بـ try/catch لتعالج الرفض في الدور نفسه الذي يحدث فيه. وتجنّب الوعود المعلّقة: أي استدعاء دالة تعيد وعداً في معالج حدث أو تأثير دون إعادته أو انتظاره أو إرفاق catch. وللإجراءات المتعمدة التي لا ينتظرها أحد أرفق catch وسجّل الخطأ أو أبلغ عنه رغم ذلك. وإذا كان على معالج catch أن يُظهر الفشل للمستدعي فأعد رمي الخطأ بعد تسجيله، وإلا فإن إعادة قيمة تعني أن الفشل قد عُولج.`,
          ),
        ],
        code: [
          {
            label: "Handled and rethrown rejections",
            language: "ts",
            code: `function loadProfile(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("network down"));
      else resolve({ name: "Alex" });
    }, 20);
  });
}

loadProfile(false)
  .then((profile) => {
    console.log("loaded", profile.name); // loaded Alex
    return profile;
  })
  .catch((err) => {
    console.error("failed", err.message);
    throw err; // keep the chain rejected so the caller sees the failure
  })
  .finally(() => console.log("cleanup")); // cleanup

loadProfile(true).catch((err) => console.log("handled:", err.message)); // handled: network down`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Floating promises hide failures", "الوعود المعلّقة تخفي الفشل"),
          body: bi(
            "Calling a promise-returning function and ignoring its result means nobody observes a rejection. In UI code the spinner may run forever and the error only appears in the console. Always return, await or catch the promise.",
            "استدعاء دالة تعيد وعداً وتجاهل نتيجتها يعني ألا يلاحظ أحد الرفض. فقد يستمر مؤشر التحميل إلى الأبد ولا يظهر الخطأ إلا في الطرفية. أعد الوعد أو انتظره أو أرفق catch دائماً.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("A single cashier with a priority tray", "أمين صندوق واحد وصينية أولوية"),
      body: bi(
        `Picture one cashier serving a queue of customers. A customer is served completely before the next one starts, which is synchronous code on the call stack. When the cashier finishes a customer, they empty a VIP tray of microtasks before taking the next regular ticket from the timer queue. Promise reactions are VIP slips, timers and UI events are regular tickets, and one very slow customer blocks the whole line.`,
        `تخيّل أمين صندوق واحداً يخدم صفاً من العملاء. يُخدم العميل بالكامل قبل أن يبدأ التالي، وهذا هو الكود المتزامن على مكدس الاستدعاءات. وعندما ينتهي أمين الصندوق من عميل يفرّغ صينية الأولوية للمهام الدقيقة قبل أخذ التذكرة العادية التالية من صف المؤقتات. فتفاعلات الوعود تذاكر أولوية والمؤقتات وأحداث الواجهة تذاكر عادية وعميل واحد بطيء جداً يحجب الصف كله.`,
      ),
    },
    check: {
      prompt: bi("What order does this snippet print?", "أي ترتيب تطبعه هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);`,
      },
      options: [
        {
          text: bi("1, 4, 3, 2", "1, 4, 3, 2"),
          correct: true,
          feedback: bi(
            "Correct. Synchronous logs 1 and 4 run first, then the promise microtask prints 3, and only then the timer prints 2.",
            "صحيح. يعمل السجلان المتزامنان 1 و4 أولاً ثم تطبع المهمة الدقيقة للوعد 3 وبعدها فقط يطبع المؤقت 2.",
          ),
        },
        {
          text: bi("1, 2, 3, 4", "1, 2, 3, 4"),
          feedback: bi(
            "Incorrect. The timer callback is a macrotask and cannot run before synchronous line 4 or the microtask.",
            "غير صحيح. استدعاء المؤقت مهمة كبيرة ولا يعمل قبل السطر المتزامن 4 أو قبل المهمة الدقيقة.",
          ),
        },
        {
          text: bi("1, 4, 2, 3", "1, 4, 2, 3"),
          feedback: bi(
            "Incorrect. Microtasks are drained before the next macrotask, so 3 prints before the timer callback 2.",
            "غير صحيح. تُستنزف المهام الدقيقة قبل المهمة الكبيرة التالية لذا تُطبع 3 قبل استدعاء المؤقت 2.",
          ),
        },
        {
          text: bi("1, 3, 4, 2", "1, 3, 4, 2"),
          feedback: bi(
            "Incorrect. Promise reactions wait until the current synchronous script finishes, so 4 prints before 3.",
            "غير صحيح. تنتظر تفاعلات الوعود انتهاء السكربت المتزامن الحالي لذا تُطبع 4 قبل 3.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the event loop lab on the right to step through the order, then run these scripts in Node.js and compare the real output with your prediction.",
      "استخدم مختبر حلقة الأحداث على اليمين لتتبع الترتيب ثم شغّل هذه السكربتات في Node.js وقارن المخرجات الحقيقية بتوقعك.",
    ),
    steps: [
      {
        id: "order-step",
        title: bi("Predict and verify the output order", "توقع ترتيب المخرجات وتحقق منه"),
        goal: bi(
          "Classify each log line as synchronous, microtask or macrotask and predict the final order before running.",
          "صنّف كل سطر سجل كمهام متزامنة أو دقيقة أو كبيرة وتوقع الترتيب النهائي قبل التشغيل.",
        ),
        explanation: [
          bi(
            "Read the script and write your predicted order first. Then run it with node. Nested promise reactions scheduled inside a then callback join the same microtask drain before the timer can run.",
            "اقرأ السكربت واكتب الترتيب المتوقع أولاً ثم شغّله بـ node. وتفاعلات الوعود المتداخلة التي تُجدول داخل استدعاء then تنضم إلى استنزاف المهام الدقيقة نفسه قبل أن يعمل المؤقت.",
          ),
        ],
        code: [
          {
            label: "order.mjs",
            language: "ts",
            code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
Promise.resolve().then(() => {
  console.log("D");
  Promise.resolve().then(() => console.log("E"));
});
console.log("F");
// Predicted: A F C D E B`,
          },
        ],
        expected: bi(
          "The output is A, F, C, D, E, B: A and F are synchronous, C and D are microtasks, E is a nested microtask and B is the timer.",
          "المخرجات هي A وF وC وD وE وB: الحرفان A وF متزامنان وC وD مهمتان دقيقتان وE مهمة دقيقة متداخلة وB هو المؤقت.",
        ),
        verify: bi(
          "Run node order.mjs and confirm the timer B prints dead last after every microtask including the nested E.",
          "شغّل node order.mjs وتأكد من أن المؤقت B يُطبع أخيراً تماماً بعد كل المهام الدقيقة بما فيها E المتداخلة.",
        ),
      },
      {
        id: "wrap-step",
        title: bi("Wrap timers in promise helpers", "غلّف المؤقتات في مساعدات وعد"),
        goal: bi(
          "Write delay and failAfter helpers that resolve or reject from a setTimeout callback.",
          "اكتب المساعدين delay وfailAfter اللذين يحلّان أو يرفضان من استدعاء setTimeout.",
        ),
        explanation: [
          bi(
            "Write delay(ms, value) resolving with value after ms, and failAfter(ms, message) rejecting with new Error(message). Call both and log the resolved value and the caught error message.",
            "اكتب delay(ms, value) التي تحل بقيمة value بعد ms وfailAfter(ms, message) التي ترفض بـ new Error(message). استدعِ الاثنين واطبع القيمة المحلولة ورسالة الخطأ الملتقطة.",
          ),
        ],
        code: [
          {
            label: "wrap.mjs",
            language: "ts",
            code: `function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, message) {
  return new Promise((_resolve, reject) =>
    setTimeout(() => reject(new Error(message)), ms)
  );
}
delay(30, "done")
  .then((value) => console.log("resolved:", value))
  .finally(() => console.log("delay cleanup"));
failAfter(20, "boom")
  .catch((err) => console.log("rejected:", err.message))
  .finally(() => console.log("fail cleanup"));`,
          },
        ],
        expected: bi(
          "rejected: boom prints first at about 20 ms, then resolved: done at about 30 ms, with each cleanup line printing right after its own handler.",
          "تُطبع rejected: boom أولاً عند نحو 20 مللي ثانية ثم resolved: done عند نحو 30 مللي ثانية مع طباعة سطر التنظيف الخاص بكل معالج بعده مباشرة.",
        ),
        verify: bi(
          "Run node wrap.mjs and change 20 to 60 to confirm the two timers overlap and finish in time order, not completion order of the source lines.",
          "شغّل node wrap.mjs وغيّر 20 إلى 60 لتتأكد من أن المؤقتين يتداخلان وينتهيان حسب ترتيب الزمن لا ترتيب أسطر المصدر.",
        ),
      },
      {
        id: "chain-step",
        title: bi("Chain then, catch and finally with returns", "اربط then وcatch وfinally مع إعادة القيم"),
        goal: bi(
          "Pass a computed value down a chain, recover from a thrown error and confirm finally always runs.",
          "مرّر قيمة محسوبة أسفل السلسلة وتعافَ من خطأ مرمي وتأكد من أن finally يعمل دائماً.",
        ),
        explanation: [
          bi(
            "Create a resolved promise, multiply its value in the first then by returning the result, throw in the second then, recover with a value in catch and log the recovered value in the next then. Run a second chain without the throw to compare. Then remove one return statement to see the next step receive undefined.",
            "أنشئ وعداً محلولاً واضرب قيمته في then الأول بإعادة الناتج ثم ارمِ خطأً في then الثاني وتعافَ بقيمة في catch واطبع القيمة المستعادة في then التالي. شغّل سلسلة ثانية بلا رمي للمقارنة. ثم احذف عبارة return واحدة لترى الخطوة التالية تستلم undefined.",
          ),
        ],
        code: [
          {
            label: "chain.mjs",
            language: "ts",
            code: `Promise.resolve(5)
  .then((n) => n * 2)
  .then((n) => {
    console.log("step", n); // step 10
    throw new Error("step failed");
  })
  .then(() => console.log("skipped"))
  .catch((err) => {
    console.log("caught", err.message); // caught step failed
    return "recovered";
  })
  .then((value) => console.log("after catch", value)); // after catch recovered

Promise.resolve(4)
  .then((n) => { n * 2; }) // missing return
  .then((n) => console.log("missing return gives", n)); // undefined`,
          },
        ],
        expected: bi(
          "The first chain prints step 10, caught step failed and after catch recovered; the skipped handler never runs. The second chain prints missing return gives undefined.",
          "تطبع السلسلة الأولى step 10 وcaught step failed وafter catch recovered، ولا يعمل المعالج المتخطى أبداً. وتطبع السلسلة الثانية missing return gives undefined.",
        ),
        verify: bi(
          "Add a return before n * 2 in the second chain, rerun, and confirm the last line prints 8.",
          "أضف return قبل n * 2 في السلسلة الثانية ثم أعد التشغيل وتأكد من أن السطر الأخير يطبع 8.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "A later then handler receives undefined and throws TypeError when reading a property.",
              "يستلم معالج then لاحق القيمة undefined ويطلق TypeError عند قراءة خاصية.",
            ),
            fix: bi(
              "Return the value from the previous handler, or use a concise arrow function such as (n) => n * 2 that returns implicitly.",
              "أعد القيمة من المعالج السابق أو استخدم دالة سهمية موجزة مثل (n) => n * 2 التي تعيد ضمنياً.",
            ),
          },
        ],
      },
      {
        id: "rejection-step",
        title: bi("Handle and propagate rejections deliberately", "تعامل مع الرفض ومرّره بقصد"),
        goal: bi(
          "Catch a rejection, log its message, optionally rethrow it and always run finally cleanup.",
          "التقط الرفض واطبع رسالته وأعد رميه عند الحاجة وشغّل تنظيف finally دائماً.",
        ),
        explanation: [
          bi(
            "Write loadProfile(shouldFail) that resolves with { name: 'Alex' } or rejects with Error('network down'). Handle the success path with then and finally, handle the failure path with catch, and observe that a rethrow after catch keeps the chain rejected so a later catch is required.",
            "اكتب loadProfile(shouldFail) التي تحل بـ { name: 'Alex' } أو ترفض بـ Error('network down'). عالج مسار النجاح عبر then وfinally ومسار الفشل عبر catch ولاحظ أن إعادة الرمي بعد catch تُبقي السلسلة مرفوضة فتحتاج إلى catch لاحق.",
          ),
        ],
        code: [
          {
            label: "rejections.mjs",
            language: "ts",
            code: `function loadProfile(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("network down"));
      else resolve({ name: "Alex" });
    }, 20);
  });
}
loadProfile(false)
  .then((profile) => console.log("loaded", profile.name))
  .catch((err) => console.log("handled:", err.message))
  .finally(() => console.log("cleanup"));
loadProfile(true)
  .catch((err) => {
    console.log("caught:", err.message);
    throw err;
  })
  .catch((err) => console.log("reported:", err.message));
// loadProfile(true); // no handler: unhandled rejection warning`,
          },
        ],
        expected: bi(
          "The success chain prints loaded Alex then cleanup. The failure chain prints caught: network down, then reported: network down, proving the rethrow kept the chain rejected until the second catch.",
          "تطبع سلسلة النجاح loaded Alex ثم cleanup. وتطبع سلسلة الفشل caught: network down ثم reported: network down ما يثبت أن إعادة الرمي أبقت السلسلة مرفوضة حتى catch الثاني.",
        ),
        verify: bi(
          "Comment out the final catch, run the file, and read the unhandled rejection warning before restoring the handler.",
          "علّق catch الأخير وشغّل الملف واقرأ تحذير الرفض غير المعالج ثم أعد المعالج.",
        ),
      },
    ],
    finalResult: bi(
      "You can predict event-loop ordering, build promise wrappers, chain results with return values and keep every rejection handled with guaranteed cleanup.",
      "تستطيع توقع ترتيب حلقة الأحداث وبناء مغلفات الوعود وربط النتائج بإعادة القيم وإبقاء كل رفض معالجاً مع تنظيف مضمون.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These four mistakes cause wrong output orders, silent undefined values and errors that never reach your UI.",
      "تسبب هذه الأخطاء الأربعة ترتيب مخرجات خاطئاً وقيم undefined صامتة وأخطاء لا تصل أبداً إلى واجهتك.",
    ),
    items: [
      {
        id: "timer-zero-myth",
        title: bi("Expecting setTimeout(..., 0) to run before promises", "توقع أن يعمل setTimeout(..., 0) قبل الوعود"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("sync");
// Actual order: sync, promise, timer — not sync, timer, promise`,
        },
        why: bi(
          "setTimeout with zero delay is still a macrotask. The engine drains all microtasks, including already-resolved promise reactions, before it picks the next timer callback.",
          "يبقى setTimeout بلا تأخير مهمة كبيرة. ويستنزف المحرك كل المهام الدقيقة بما فيها تفاعلات الوعود المحلولة مسبقاً قبل أن يختار استدعاء المؤقت التالي.",
        ),
        error: "Timer logs after promise even though it was registered first.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `// Decide by dependency, not by timer tricks:
Promise.resolve().then(() => console.log("promise step"));
setTimeout(() => console.log("timer step"), 0);
// Or await/chain when step two depends on step one.`,
        },
        fixExplanation: bi(
          "Order async steps with promise chaining or await instead of stacking zero-delay timers and hoping for a specific interleaving.",
          "رتّب الخطوات غير المتزامنة بربط الوعود أو await بدلاً من تكديس مؤقتات بصفر تأخير وأمل تداخل معين.",
        ),
      },
      {
        id: "missing-return",
        title: bi("Forgetting to return a value from then", "نسيان إعادة قيمة من then"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `Promise.resolve(5)
  .then((n) => { n * 2; }) // braces, no return
  .then((n) => console.log(n * 3)); // NaN, because n is undefined`,
        },
        why: bi(
          "An arrow function with a block body returns undefined unless it has an explicit return. The next then receives undefined, and later arithmetic or property access fails or prints NaN.",
          "الدالة السهمية بجسم كتلي تعيد undefined ما لم يكن فيها return صريح. فيستلم then التالي القيمة undefined وتفشل العمليات الحسابية أو الوصول للخصائص لاحقاً أو تطبع NaN.",
        ),
        error: "NaN or TypeError: Cannot read properties of undefined in a later handler",
        fix: {
          label: "Fix",
          language: "ts",
          code: `Promise.resolve(5)
  .then((n) => n * 2) // concise arrow returns implicitly
  .then((n) => console.log(n * 3)); // 30`,
        },
        fixExplanation: bi(
          "Return every value the next step needs. Use a concise arrow when the body is one expression, or add return inside block bodies and return inner promises so the chain waits.",
          "أعد كل قيمة تحتاجها الخطوة التالية. استخدم سهماً موجزاً عندما يكون الجسم تعبيراً واحداً أو أضف return داخل الأجسام الكتلية وأعد الوعود الداخلية لتنتظرها السلسلة.",
        ),
      },
      {
        id: "floating-promise",
        title: bi("Floating promises with no catch or await", "وعود معلّقة بلا catch أو await"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function saveOrder(order) {
  return fetch("/api/orders", { method: "POST", body: JSON.stringify(order) });
}
function onPress(order) {
  saveOrder(order);          // result ignored
  setSaved(true);            // claims success before the request finishes
}`,
        },
        why: bi(
          "Ignoring the returned promise means nobody observes rejection and nobody waits for the response. The UI reports success before the server answers and a failure surfaces only as an unhandled rejection.",
          "تجاهل الوعد المعاد يعني ألا يلاحظ أحد الرفض وألا ينتظر أحد الاستجابة. فتُبلغ الواجهة عن النجاح قبل رد الخادم ولا يظهر الفشل إلا كرفض غير معالج.",
        ),
        error: "UnhandledPromiseRejection and a success message shown for a failed save.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `async function onPress(order) {
  setSaving(true);
  try {
    const response = await saveOrder(order);
    if (!response.ok) throw new Error("Save failed: " + response.status);
    setSaved(true);
  } catch (error) {
    setError(error instanceof Error ? error.message : "Save failed");
  } finally {
    setSaving(false);
  }
}`,
        },
        fixExplanation: bi(
          "Return or await the promise and handle both rejection and HTTP error status; use finally for the loading flag so it resets on every path.",
          "أعد الوعد أو انتظره وعالج الرفض وحالة خطأ HTTP معاً؛ واستخدم finally لعلم التحميل ليعود إلى حالته الأولى في كل المسارات.",
        ),
      },
      {
        id: "blocking-loop",
        title: bi("Blocking the event loop with synchronous work", "حجب حلقة الأحداث بعمل متزامن"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
const start = Date.now();
while (Date.now() - start < 3000) {}
// Nothing prints for about 3 seconds, then promise, then timer`,
        },
        why: bi(
          "The while loop keeps the call stack busy for three seconds. Microtasks, timers, input events and rendering cannot run until the synchronous script finishes, so promise reactions are delayed just like timers.",
          "تُبقي حلقة while مكدس الاستدعاءات مشغولاً ثلاث ثوانٍ. فلا تعمل المهام الدقيقة ولا المؤقتات ولا أحداث الإدخال ولا الرسم حتى ينتهي السكربت المتزامن لذا تتأخر تفاعلات الوعود مثل المؤقتات.",
        ),
        error: "UI freezes, timers fire late and promise reactions wait for the blocking loop.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `// Keep synchronous chunks short and yield between them:
async function processInChunks(items, work, chunkSize = 50) {
  for (let i = 0; i < items.length; i += chunkSize) {
    items.slice(i, i + chunkSize).forEach(work);
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}`,
        },
        fixExplanation: bi(
          "Split heavy work into small chunks and yield to the event loop between chunks, or move truly heavy processing to a worker, so timers, promise reactions and rendering get their turns.",
          "قسّم العمل الثقيل إلى أجزاء صغيرة وتنازل عن التنفيذ لحلقة الأحداث بينها أو انقل المعالجة الثقيلة جداً إلى عامل حتى تحصل المؤقتات وتفاعلات الوعود والرسم على أدوارها.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write your predicted order before running each script, then compare with Node.js output.",
      "اكتب الترتيب المتوقع قبل تشغيل كل سكربت ثم قارن بمخرجات Node.js.",
    ),
    tasks: [
      {
        id: "predict-order",
        kind: "code",
        title: bi("Predict a mixed sync and microtask order", "توقع ترتيباً مختلطاً من المتزامن والمهام الدقيقة"),
        instructions: [
          bi(
            "Copy the snippet into order-practice.mjs, write your predicted order as a comment, then run it with node and compare.",
            "انسخ القطعة إلى order-practice.mjs واكتب ترتيبك المتوقع كتعليق ثم شغّلها بـ node وقارن.",
          ),
          bi(
            "Explain the exact position of 2 and 3 using the macrotask and microtask queues, including why 3 runs after 2 even though 2 started later.",
            "اشرح الموضع الدقيق للرقمين 2 و3 باستخدام صفي المهام الكبيرة والدقيقة بما في ذلك سبب عمل 3 بعد 2 رغم أن 2 بدأ لاحقاً.",
          ),
        ],
        hints: [
          bi(
            "Synchronous logs run first, then every queued microtask in order before the timer callback.",
            "تعمل السجلات المتزامنة أولاً ثم كل مهمة دقيقة مصطفّة بالترتيب قبل استدعاء المؤقت.",
          ),
          bi(
            "A microtask scheduled inside the timer callback runs before the next macrotask, not after it.",
            "المهمة الدقيقة التي تُجدول داخل استدعاء المؤقت تعمل قبل المهمة الكبيرة التالية لا بعدها.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `console.log("1");
setTimeout(() => {
  console.log("2");
  Promise.resolve().then(() => console.log("3"));
}, 0);
Promise.resolve().then(() => console.log("4"));
queueMicrotask(() => console.log("5"));
console.log("6");
// Output: 1 6 4 5 2 3
// sync: 1, 6; microtasks: 4, 5; timer: 2; nested microtask: 3`,
        },
        expected: bi(
          "It prints 1 6 4 5 2 3: the two synchronous logs, then microtasks 4 and 5, then the timer's 2 followed immediately by its nested microtask 3.",
          "تطبع 1 6 4 5 2 3: السجلان المتزامنان ثم المهمتان الدقيقتان 4 و5 ثم الرقم 2 من المؤقت ويتبعه فوراً الرقم 3 من المهمة الدقيقة المتداخلة.",
        ),
        verify: bi(
          "Run node order-practice.mjs and confirm the first number is 1, the second is 6 and the final two are 2 then 3.",
          "شغّل node order-practice.mjs وتأكد من أن الرقم الأول 1 والثاني 6 وأن الأخيرين 2 ثم 3.",
        ),
      },
      {
        id: "wrap-and-reject",
        kind: "code",
        title: bi("Wrap timers and handle a rejection chain", "غلّف المؤقتات وعالج سلسلة رفض"),
        instructions: [
          bi(
            "Write delay(ms, value) and rejectAfter(ms, message) helpers using new Promise and setTimeout.",
            "اكتب المساعدين delay(ms, value) وrejectAfter(ms, message) باستخدام new Promise وsetTimeout.",
          ),
          bi(
            "Chain delay(30, 'A').then(...).finally(...) and rejectAfter(20, 'boom').catch(...).finally(...). Print both results and explain which timer settles first.",
            "اربط delay(30, 'A').then(...).finally(...) وrejectAfter(20, 'boom').catch(...).finally(...). اطبع النتيجتين واشرح أي مؤقت يُحسم أولاً.",
          ),
        ],
        hints: [
          bi(
            "resolve(value) in the timer callback fulfills the promise; reject(new Error(message)) rejects it.",
            "استدعاء resolve(value) داخل استدعاء المؤقت يحل الوعد وreject(new Error(message)) يرفضه.",
          ),
          bi(
            "Attach catch directly to every promise that can reject so no rejection is left unhandled.",
            "أرفق catch مباشرة بكل وعد يمكن أن يُرفض حتى لا يبقى أي رفض غير معالج.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function rejectAfter(ms, message) {
  return new Promise((_resolve, reject) =>
    setTimeout(() => reject(new Error(message)), ms)
  );
}
delay(30, "A")
  .then((value) => console.log("resolved", value))
  .finally(() => console.log("delay finally"));
rejectAfter(20, "boom")
  .catch((error) => console.log("caught", error.message))
  .finally(() => console.log("reject finally"));`,
        },
        expected: bi(
          "The script prints caught boom then reject finally at about 20 ms, followed by resolved A then delay finally at about 30 ms.",
          "يطبع السكربت caught boom ثم reject finally عند نحو 20 مللي ثانية ويتبع ذلك resolved A ثم delay finally عند نحو 30 مللي ثانية.",
        ),
        verify: bi(
          "Run the script and confirm both finally blocks run and no unhandled rejection warning appears.",
          "شغّل السكربت وتأكد من عمل كتلتي finally وعدم ظهور تحذير رفض غير معالج.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after predicting, running and explaining both scripts with the queue model.",
      "حدّد معايير بعد توقع السكربتين وتشغيلهما وشرحهما بنموذج الصفوف.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-order",
        kind: "output-prediction",
        prompt: bi("What order does this snippet print?", "أي ترتيب تطبعه هذه القطعة؟"),
        code: {
          label: "Console",
          language: "ts",
          code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
        },
        options: [
          {
            text: bi("A, D, C, B", "A, D, C, B"),
            correct: true,
            feedback: bi(
              "Correct. Synchronous A and D finish first, the promise microtask C runs next, and the timer macrotask B runs last.",
              "صحيح. ينتهي المتزامنان A وD أولاً ثم تعمل المهمة الدقيقة C للوعد وأخيراً تعمل المهمة الكبيرة B للمؤقت.",
            ),
          },
          {
            text: bi("A, B, C, D", "A, B, C, D"),
            feedback: bi(
              "Incorrect. The timer callback cannot run before synchronous D or the microtask C.",
              "غير صحيح. لا يعمل استدعاء المؤقت قبل D المتزامن ولا قبل المهمة الدقيقة C.",
            ),
          },
          {
            text: bi("A, D, B, C", "A, D, B, C"),
            feedback: bi(
              "Incorrect. Microtasks are drained before the next macrotask, so C runs before B.",
              "غير صحيح. تُستنزف المهام الدقيقة قبل المهمة الكبيرة التالية لذا تعمل C قبل B.",
            ),
          },
          {
            text: bi("A, C, D, B", "A, C, D, B"),
            feedback: bi(
              "Incorrect. Promise reactions wait for the current synchronous script, so D prints before C.",
              "غير صحيح. تنتظر تفاعلات الوعود السكربت المتزامن الحالي لذا تُطبع D قبل C.",
            ),
          },
        ],
      },
      {
        id: "quiz-executor",
        kind: "mcq",
        prompt: bi(
          "When does the executor function passed to new Promise run?",
          "متى تعمل دالة المنفّذ التي تُمرَّر إلى new Promise؟",
        ),
        options: [
          {
            text: bi(
              "Synchronously, immediately when the Promise is constructed",
              "بشكل متزامن فوراً عند إنشاء Promise",
            ),
            correct: true,
            feedback: bi(
              "Correct. The executor runs during construction; only then, catch and finally callbacks are queued as microtasks.",
              "صحيح. يعمل المنفّذ أثناء الإنشاء أما استدعاءات then وcatch وfinally فتُصطف كمهام دقيقة.",
            ),
          },
          {
            text: bi(
              "As a microtask after the current script finishes",
              "كمهمة دقيقة بعد انتهاء السكربت الحالي",
            ),
            feedback: bi(
              "Incorrect. That describes promise reactions such as then callbacks, not the executor.",
              "غير صحيح. هذا يصف تفاعلات الوعود مثل استدعاءات then لا المنفّذ.",
            ),
          },
          {
            text: bi(
              "As a macrotask after the next timer",
              "كمهمة كبيرة بعد المؤقت التالي",
            ),
            feedback: bi(
              "Incorrect. The executor is plain synchronous code, not a timer task.",
              "غير صحيح. المنفّذ كود متزامن عادي وليس مهمة مؤقت.",
            ),
          },
          {
            text: bi(
              "Only when .then is called on the promise",
              "فقط عند استدعاء .then على الوعد",
            ),
            feedback: bi(
              "Incorrect. The executor runs at construction time whether or not anyone attaches a then handler.",
              "غير صحيح. يعمل المنفّذ وقت الإنشاء سواء أرفق أحد معالج then أم لا.",
            ),
          },
        ],
      },
      {
        id: "quiz-catch",
        kind: "mcq",
        prompt: bi(
          "What happens when a catch handler returns a normal value instead of rethrowing?",
          "ماذا يحدث عندما يعيد معالج catch قيمة عادية بدلاً من إعادة الرمي؟",
        ),
        options: [
          {
            text: bi(
              "The chain continues fulfilled with that value, so later then handlers run with it.",
              "تستمر السلسلة محلولة بتلك القيمة فتعمل معالجات then اللاحقة بها.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Returning from catch recovers the chain into a fulfilled promise carrying the returned value.",
              "صحيح. إعادة قيمة من catch تستعيد السلسلة كوعد محلول يحمل القيمة المعادة.",
            ),
          },
          {
            text: bi(
              "The chain stays rejected forever and later catch handlers never run.",
              "تبقى السلسلة مرفوضة للأبد ولا تعمل معالجات catch اللاحقة.",
            ),
            feedback: bi(
              "Incorrect. Only throwing or returning a rejected promise keeps the chain rejected.",
              "غير صحيح. رمي الخطأ أو إعادة وعد مرفوض وحدهما يُبقيان السلسلة مرفوضة.",
            ),
          },
          {
            text: bi(
              "The original error is automatically rethrown after finally.",
              "يُعاد رمي الخطأ الأصلي تلقائياً بعد finally.",
            ),
            feedback: bi(
              "Incorrect. The error is considered handled; you must throw it yourself to propagate it.",
              "غير صحيح. يُعد الخطأ معالجاً وعليك رميه بنفسك لنقله.",
            ),
          },
          {
            text: bi(
              "finally stops running because the error was handled.",
              "يتوقف finally عن العمل لأن الخطأ عولج.",
            ),
            feedback: bi(
              "Incorrect. finally runs after both fulfillment and rejection paths, including recovered chains.",
              "غير صحيح. يعمل finally بعد مساري النجاح والرفض بما في ذلك السلاسل المستعادة.",
            ),
          },
        ],
      },
      {
        id: "quiz-blocking",
        kind: "mcq",
        prompt: bi(
          "Why can a long synchronous for loop delay a setTimeout callback and a resolved promise's then callback?",
          "لماذا تستطيع حلقة for متزامنة طويلة تأخير استدعاء setTimeout واستدعاء then لوعد محلول؟",
        ),
        options: [
          {
            text: bi(
              "JavaScript has one call stack; queued microtasks and timers wait until synchronous code finishes and the stack is empty.",
              "تملك JavaScript مكدس استدعاءات واحداً؛ فتنتظر المهام الدقيقة والمؤقتات المصطفّة انتهاء الكود المتزامن وفراغ المكدس.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The event loop cannot process any queue while synchronous code is still occupying the call stack.",
              "صحيح. لا تستطيع حلقة الأحداث معالجة أي صف بينما الكود المتزامن يشغل مكدس الاستدعاءات.",
            ),
          },
          {
            text: bi(
              "Promises are disabled while a loop is running.",
              "تُعطَّل الوعود أثناء عمل الحلقة.",
            ),
            feedback: bi(
              "Incorrect. Promises remain valid; their reactions are simply waiting in the microtask queue.",
              "غير صحيح. تبقى الوعود صالحة لكن تفاعلاتها تنتظر فقط في صف المهام الدقيقة.",
            ),
          },
          {
            text: bi(
              "setTimeout only works after the garbage collector runs.",
              "لا يعمل setTimeout إلا بعد عمل جامع القمامة.",
            ),
            feedback: bi(
              "Incorrect. Timers are scheduled by the host and wait for the call stack to empty; garbage collection is unrelated.",
              "غير صحيح. يُجدول المضيف المؤقتات وتنتظر فراغ مكدس الاستدعاءات وجمع القمامة غير ذي صلة.",
            ),
          },
          {
            text: bi(
              "Loops run on a separate thread from promises.",
              "تعمل الحلقات على خيط منفصل عن الوعود.",
            ),
            feedback: bi(
              "Incorrect. JavaScript script execution and promise reactions share the same single thread.",
              "غير صحيح. يشترك تنفيذ سكربت JavaScript وتفاعلات الوعود في الخيط الواحد نفسه.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Explain the JavaScript event loop, including microtasks and macrotasks.",
          "اشرح حلقة أحداث JavaScript بما فيها المهام الدقيقة والمهام الكبيرة.",
        ),
        answer: bi(
          "JavaScript runs synchronous code on a single call stack until it is empty. The host environment (browser or Node) provides queues. When the stack empties, the event loop drains the entire microtask queue first, which includes promise reactions from then, catch, finally and queueMicrotask callbacks. Then it takes one macrotask from the task queue, such as a setTimeout callback, an I/O completion or a UI event, runs it, and drains microtasks again before the next macrotask and before rendering. So promise callbacks run before timers scheduled earlier, nested microtasks run before the next timer, and long synchronous work blocks queued work and rendering.",
          "تشغّل JavaScript الكود المتزامن على مكدس استدعاءات واحد حتى يفرغ. ويوفر المضيف (المتصفح أو Node) الصفوف. وعندما يفرغ المكدس تستنزف حلقة الأحداث صف المهام الدقيقة كاملاً أولاً بما فيه تفاعلات then وcatch وfinally واستدعاءات queueMicrotask. ثم تأخذ مهمة كبيرة واحدة من صف المهام مثل استدعاء setTimeout أو إكمال إدخال أو حدث واجهة وتشغّلها ثم تستنزف المهام الدقيقة مجدداً قبل المهمة الكبيرة التالية وقبل الرسم. لذا تعمل استدعاءات الوعود قبل المؤقتات المجدولة قبلها وتعمل المهام الدقيقة المتداخلة قبل المؤقت التالي ويحجب العمل المتزامن الطويل العمل المصطفّ والرسم.",
        ),
      },
      {
        question: bi(
          "How do rejections propagate in a promise chain, and how do you handle them?",
          "كيف ينتقل الرفض في سلسلة وعود وكيف تعالجه؟",
        ),
        answer: bi(
          "Calling reject(reason) or throwing inside an executor or then handler turns the promise into a rejected state. Rejection skips subsequent fulfillment handlers until the nearest catch, or until a second argument to then handles it. Whatever catch returns recovers the chain into a fulfilled promise, while rethrowing or returning a rejected promise keeps it rejected. finally runs on both paths and passes the original outcome through, so it is ideal for cleanup. Attach catch in the same chain or wrap await in try/catch; otherwise the runtime reports an unhandled rejection. Never leave a floating promise from an event handler or effect without catch, return or await.",
          "استدعاء reject(reason) أو رمي خطأ داخل المنفّذ أو معالج then يحوّل الوعد إلى حالة رفض. ويتخطى الرفض معالجات النجاح التالية حتى أقرب catch أو حتى المعطى الثاني لـ then. وما يعيده catch يستعيد السلسلة كوعد محلول بينما إعادة الرمي أو إعادة وعد مرفوض تُبقيها مرفوضة. ويعمل finally في المسارين ويمرر النتيجة الأصلية كما هي لذا فهو مثالي للتنظيف. أرفق catch في السلسلة نفسها أو غلّف await بـ try/catch وإلا أبلغ وقت التشغيل عن رفض غير معالج. ولا تترك أبداً وعداً معلّقاً من معالج حدث أو تأثير بلا catch أو return أو await.",
        ),
      },
    ],
    summary: [
      bi(
        "Synchronous code runs to completion on the single call stack; then the event loop drains all microtasks before taking one macrotask such as a timer callback.",
        "يعمل الكود المتزامن حتى نهايته على مكدس الاستدعاءات الواحد ثم تستنزف حلقة الأحداث كل المهام الدقيقة قبل أخذ مهمة كبيرة واحدة مثل استدعاء مؤقت.",
      ),
      bi(
        "A Promise executor runs synchronously; then, catch and finally reactions are always queued as microtasks and each returns a new promise.",
        "يعمل منفّذ Promise بشكل متزامن؛ أما تفاعلات then وcatch وfinally فتُصطف دائماً كمهام دقيقة وكل منها يعيد وعداً جديداً.",
      ),
      bi(
        "Returning from a handler passes a value to the next step, throwing rejects the chain, catch returning normally recovers it and finally runs for cleanup on both paths.",
        "إعادة قيمة من المعالج تمررها للخطوة التالية ورمي الخطأ يرفض السلسلة وcatch الذي يعيد قيمة عادية يستعيدها وfinally يعمل للتنظيف في المسارين.",
      ),
      bi(
        "Attach catch or use try/catch with await for every rejection, avoid floating promises, and keep synchronous work short so queues and rendering are not blocked.",
        "أرفق catch أو استخدم try/catch مع await لكل رفض وتجنّب الوعود المعلّقة وأبقِ العمل المتزامن قصيراً حتى لا تُحجب الصفوف والرسم.",
      ),
    ],
    mastery: [
      bi(
        "I can predict output order for mixed synchronous, promise and timer code using the three-phase model.",
        "أستطيع توقع ترتيب المخرجات للكود المختلط من المتزامن والوعود والمؤقتات باستخدام نموذج الأطوار الثلاثة.",
      ),
      bi(
        "I can write promise wrappers around timer callbacks and chain then, catch and finally correctly.",
        "أستطيع كتابة مغلفات وعود حول استدعاءات المؤقتات وربط then وcatch وfinally بشكل صحيح.",
      ),
      bi(
        "I can explain why a forgotten return produces undefined and how catch recovers a chain.",
        "أستطيع شرح سبب إنتاج return المنسي لقيمة undefined وكيف يستعيد catch السلسلة.",
      ),
      bi(
        "I can identify and fix floating promises and blocking synchronous loops.",
        "أستطيع تحديد الوعود المعلّقة والحلقات المتزامنة الحاجبة وإصلاحها.",
      ),
    ],
  },
};
