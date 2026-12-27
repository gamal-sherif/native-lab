import { bi, type AuthoredLesson } from "../types";

export const asyncConcurrency: AuthoredLesson = {
  id: "m02-v3-06",
  moduleId: "m02",
  demo: "jsCancellation",
  cover: "jsCancellation",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Real screens do several things at once and users keep changing their minds. Concurrency starts independent async work together, cancellation stops work that is no longer needed, and partial-failure handling reports every outcome. AbortController, Promise.allSettled and a latest-request guard are the three tools that make this safe.`,
      `تفعل الشاشات الحقيقية عدة أشياء في الوقت نفسه ويستمر المستخدمون في تغيير رأيهم. يبدأ التوازي الأعمال غير المتزامنة المستقلة معاً ويوقف الإلغاء العمل الذي لم تعد هناك حاجة إليه وتعرض معالجة الفشل الجزئي كل نتيجة. وAbortController وPromise.allSettled وحارس أحدث طلب هي الأدوات الثلاث التي تجعل ذلك آمناً.`,
    ),
    why: bi(
      `Without cancellation, a slow earlier search response can arrive after a newer one and overwrite the screen with stale results. Unmounting a screen while a request is pending can trigger updates on a gone component, timeouts built with Promise.race leave the slow request running, and Promise.all throws away useful successes when one task fails. Cooperative cancellation with AbortController plus stale-response guards and allSettled reports prevent all of these bugs.`,
      `بدون الإلغاء قد تصل استجابة بحث أبطأ بعد استجابة أحدث فتمسح الشاشة بنتائج قديمة. وقد يؤدي مغادرة شاشة أثناء وجود طلب معلق إلى تحديثات على مكوّن اختفى، والمهلات المبنية على Promise.race تترك الطلب البطيء يعمل، وPromise.all يرمي النجاحات المفيدة عند فشل مهمة واحدة. ويمنع الإلغاء التعاوني عبر AbortController مع حراس الاستجابات القديمة وتقارير allSettled كل هذه الأخطاء.`,
    ),
    useCases: [
      {
        title: bi("Search as you type", "البحث أثناء الكتابة"),
        detail: bi(
          "Abort the previous request on every keystroke and ignore responses whose request id is no longer the latest.",
          "ألغِ الطلب السابق عند كل ضغطة مفتاح وتجاهل الاستجابات التي لم يعد معرف طلبها هو الأحدث.",
        ),
      },
      {
        title: bi("Screen unmount cleanup", "تنظيف عند مغادرة الشاشة"),
        detail: bi(
          "Abort pending requests and clear timers when a screen loses focus, navigates away or unmounts.",
          "ألغِ الطلبات المعلقة وامسح المؤقتات عندما تفقد الشاشة التركيز أو تنتقل بعيداً أو تُزال.",
        ),
      },
      {
        title: bi("Batch partial failures", "الفشل الجزئي في الدفعات"),
        detail: bi(
          "Use Promise.allSettled to show which uploads or sync tasks succeeded, failed or were cancelled instead of losing every result to one failure.",
          "استخدم Promise.allSettled لإظهار أي الرفعات أو مهام المزامنة نجحت أو فشلت أو أُلغيت بدلاً من فقدان كل النتائج بسبب فشل واحد.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can use Promise.all, Promise.allSettled, then, catch and finally.",
        "تستطيع استخدام Promise.all وPromise.allSettled وthen وcatch وfinally.",
      ),
      bi(
        "You can handle awaited errors with try/catch/finally and know why unhandled rejections are dangerous.",
        "تستطيع معالجة الأخطاء المنتظرة بـ try/catch/finally وتعرف لماذا تشكل الرفوضات غير المعالجة خطراً.",
      ),
    ],
    objectives: [
      bi(
        "Distinguish sequential, concurrent and promise-coordinated async work and choose the right combinator.",
        "تميّز بين العمل غير المتزامن التسلسلي والمتوازي والمنسق بالوعود وتختار أداة التركيب المناسبة.",
      ),
      bi(
        "Cancel work cooperatively with AbortController and AbortSignal, handling abort reasons and cleanup correctly.",
        "تلغي العمل تعاونياً عبر AbortController وAbortSignal مع معالجة أسباب الإلغاء والتنظيف بشكل صحيح.",
      ),
      bi(
        "Prevent stale responses with request ids, add timeouts and report partial failures and cancellations with Promise.allSettled.",
        "تمنع الاستجابات القديمة بمعرفات الطلبات وتضيف المهلات وتُبلغ عن حالات الفشل الجزئي والإلغاء عبر Promise.allSettled.",
      ),
    ],
    outcomes: [
      bi(
        "You can implement latestSearch so only the newest query updates the screen even when older requests resolve late.",
        "تستطيع تنفيذ latestSearch بحيث لا يحدّث الشاشة إلا أحدث استعلام حتى عند وصول الطلبات الأقدم متأخرة.",
      ),
      bi(
        "You can write a cancellable wait helper and a timeout wrapper that aborts an in-flight request and clears its timer.",
        "تستطيع كتابة مساعد انتظار قابل للإلغاء ومغلف مهلة يلغي طلباً جارياً ويمسح مؤقته.",
      ),
      bi(
        "You can categorize Promise.allSettled outcomes into succeeded, failed and cancelled tasks.",
        "تستطيع تصنيف نتائج Promise.allSettled إلى مهام ناجحة وفاشلة ومُلغاة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Concurrency in JavaScript means starting several asynchronous operations and letting them make progress while the single thread handles events. Cancellation is cooperative: the operation must be given a signal and must listen for it. This section connects concurrency, cancellation and partial-failure reporting into one pattern.`,
      `التوازي في JavaScript يعني بدء عدة عمليات غير متزامنة والسماح لها بالتقدم بينما يعالج الخيط الواحد الأحداث. والإلغاء تعاوني: يجب منح العملية إشارة ويجب أن تصغي إليها. يربط هذا القسم التوازي والإلغاء والإبلاغ عن الفشل الجزئي في نمط واحد.`,
    ),
    sections: [
      {
        id: "concurrency-coordination",
        heading: bi("Concurrency is coordination, not threads", "التوازي تنسيق لا خيوط تنفيذ"),
        body: [
          bi(
            `JavaScript executes your code on one thread, but network requests, timers and disk operations proceed outside it. Starting two independent operations before waiting gives concurrent I/O: both waits overlap and total time is roughly the longest one. Dependent steps must stay sequential because the second needs the first result. Promise.all coordinates all results when every task is required, while Promise.allSettled reports every outcome when partial success matters.`,
            `تنفّذ JavaScript كودك على خيط واحد لكن طلبات الشبكة والمؤقتات وعمليات القرص تتقدم خارجه. وبدء عمليتين مستقلتين قبل الانتظار يمنح إدخالاً وإخراجاً متوازياً: يتداخل الانتظاران ويساوي الزمن الإجمالي تقريباً أطولَهما. أما الخطوات التابعة فتبقى تسلسلية لأن الثانية تحتاج نتيجة الأولى. وينسّق Promise.all كل النتائج عندما تكون كل المهام مطلوبة بينما يبلّغ Promise.allSettled عن كل نتيجة عندما يهم النجاح الجزئي.`,
          ),
          bi(
            `Cancellation is cooperative because a promise has no cancel method: outside code cannot force pending work to stop. The operation must accept a signal and choose to stop, clear timers and release resources when asked. Race-based timeouts do not cancel anything; the losing request continues consuming network and battery in the background. Only signal-aware APIs and your own signal-aware helpers actually stop early.`,
            `الإلغاء تعاوني لأن الوعد لا يملك دالة إلغاء: لا يستطيع الكود الخارجي إجبار عمل معلق على التوقف. يجب أن تقبل العملية إشارة وتختار التوقف ومسح المؤقتات وتحرير الموارد عند الطلب. والمهلات المبنية على التسابق لا تلغي شيئاً؛ فالطلب الخاسر يستمر في استهلاك الشبكة والبطارية في الخلفية. ولا تتوقف مبكراً فعلاً إلا واجهات API المدركة للإشارة ومساعداتك المدركة لها.`,
          ),
        ],
        code: [
          {
            label: "Sequential versus concurrent work",
            language: "ts",
            code: `function wait<T>(ms: number, value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Independent: both timers start together, about 150 ms total.
const [profile, orders] = await Promise.all([
  wait(100, "profile"),
  wait(150, "orders"),
]);

// Dependent: the second step needs the first result, about 250 ms total.
const user = await wait(100, "Alex");
const greeting = await wait(150, "Orders for " + user);`,
          },
        ],
        terms: [
          {
            term: "Concurrency",
            definition: bi(
              "Starting multiple asynchronous operations so their waits overlap while the single JavaScript thread keeps working.",
              "بدء عدة عمليات غير متزامنة بحيث تتداخل أوقات انتظارها بينما يواصل خيط JavaScript الواحد عمله.",
            ),
          },
          {
            term: "Cooperative cancellation",
            definition: bi(
              "Cancellation where the running operation must watch a signal and stop itself cleanly when requested.",
              "إلغاء يجب فيه على العملية الجارية مراقبة إشارة وإيقاف نفسها بنظافة عند الطلب.",
            ),
          },
          {
            term: "Stale response",
            definition: bi(
              "A response from an older request that arrives after a newer request has already been sent or rendered.",
              "استجابة من طلب أقدم تصل بعد إرسال طلب أحدث أو عرضه بالفعل.",
            ),
          },
        ],
      },
      {
        id: "abort-controller",
        heading: bi("AbortController and AbortSignal", "AbortController وAbortSignal"),
        body: [
          bi(
            `An AbortController owns a signal object. Pass controller.signal to fetch(url, { signal }) or to your own async function. Calling controller.abort() marks the signal as aborted, sets signal.reason to a DOMException named AbortError and fires its abort event, so pending operations can stop. If you pass an argument such as controller.abort("superseded"), that value becomes signal.reason and fetch rejects with that exact value, which is not necessarily an Error, so check signal.aborted or use a typed reason when classifying failures.`,
            `يملك AbortController كائن إشارة. مرّر controller.signal إلى fetch(url, { signal }) أو إلى دالتك غير المتزامنة. واستدعاء controller.abort() يعلّم الإشارة كمُلغاة ويضبط signal.reason على DOMException باسم AbortError ويطلق حدث abort فتتوقف العمليات المعلقة. وإذا مرّرت معطى مثل controller.abort("superseded") يصبح ذلك سبب signal.reason ويرفض fetch بذلك السبب نفسه وهو ليس بالضرورة Error لذا افحص signal.aborted أو استخدم سبباً محدد النوع عند تصنيف الإخفاقات.`,
          ),
          bi(
            `An aborted signal stays aborted, so every later request that reuses it rejects immediately; create a new controller per request. In custom async helpers, check signal.aborted before starting, listen for the abort event to clear timers or reject, and remove listeners when the work settles. Modern runtimes also provide AbortSignal.timeout(ms), which aborts with a TimeoutError, and AbortSignal.any(signals) to combine signals; verify support in your target runtime, and fall back to a controller plus setTimeout where needed.`,
            `تبقى الإشارة الملغاة ملغاة لذا يرفض كل طلب لاحق يعيد استخدامها فوراً؛ فأنشئ متحكماً جديداً لكل طلب. وفي المساعدات المخصصة افحص signal.aborted قبل البدء واستمع لحدث abort لمسح المؤقتات أو الرفض وأزل المستمعين عند حسم العمل. ويوفر وقت التشغيل الحديث أيضاً AbortSignal.timeout(ms) الذي يلغي بـ TimeoutError وAbortSignal.any(signals) لدمج الإشارات؛ تحقق من الدعم في وقت التشغيل الهدف واستخدم المتحكم مع setTimeout كبديل عند الحاجة.`,
          ),
        ],
        code: [
          {
            label: "Abort a pending fetch",
            language: "ts",
            code: `const controller = new AbortController();
const { signal } = controller;

async function fetchJson(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}

const pending = fetchJson("/api/search?q=tea", signal);
controller.abort(); // no argument: default AbortError reason

try {
  await pending;
} catch (error) {
  const name =
    error instanceof Error || error instanceof DOMException
      ? error.name
      : String(error);
  console.log(name, signal.aborted, signal.reason instanceof DOMException);
  // AbortError true true
}`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("A signal only stops code that listens", "الإشارة لا توقف إلا الكود الذي يصغي"),
          body: bi(
            "Passing a signal to fetch cancels the network request. For your own async function, pass the signal through and check it between steps; otherwise aborting changes signal.aborted but the promise keeps running to completion.",
            "تمرير إشارة إلى fetch يلغي طلب الشبكة. أما في دالتك غير المتزامنة فمرّر الإشارة وافحصها بين الخطوات وإلا فإن الإلغاء يغيّر signal.aborted فقط ويستمر الوعد حتى النهاية.",
          ),
        },
      },
      {
        id: "latest-wins",
        heading: bi("Ignore stale responses and let the latest request win", "تجاهل الاستجابات القديمة ودع أحدث طلب يفوز"),
        body: [
          bi(
            `Aborting the previous request is not always enough. The old request may have already resolved on the network before abort, an API may ignore signals, or a non-fetch promise such as storage or a timer cannot be cancelled. If an older, slower response is allowed to call setState, it overwrites the newer result: this is a race condition known as the latest-request problem.`,
            `إلغاء الطلب السابق لا يكفي دائماً. فقد تكون الاستجابة القديمة قد حُسمت على الشبكة قبل الإلغاء أو قد تتجاهل واجهة API الإشارة أو قد يكون الوعد غير التابع لـ fetch مثل التخزين أو المؤقت غير قابل للإلغاء. وإذا سُمح لاستجابة أقدم وأبطأ باستدعاء setState فإنها تمسح النتيجة الأحدث: وهذا شرط تسابق يُعرف بمشكلة أحدث طلب.`,
          ),
          bi(
            `Combine two defenses. Abort the previous controller so cooperative work stops early, and increment a request id before each call. When a promise settles, update the UI only if its id still equals the latest id. In catch, ignore both aborted signals and stale ids before treating an error as a real failure. This pattern is reusable for search fields, filters, tab switches and profile refreshes.`,
            `اجمع بين دفاعين. ألغِ المتحكم السابق ليتوقف العمل التعاوني مبكراً وزِد معرف طلب قبل كل استدعاء. وعندما يُحسم وعد فحدّث الواجهة فقط إذا كان معرفه ما زال يساوي أحدث معرف. وفي catch تجاهل كلاً من الإشارات الملغاة والمعرفات القديمة قبل معالجة الخطأ كفشل حقيقي. وهذا النمط قابل لإعادة الاستخدام في حقول البحث والفلاتر وتبديل التبويبات وتحديث الملف الشخصي.`,
          ),
        ],
        code: [
          {
            label: "Latest search wins",
            language: "ts",
            code: `let activeController: AbortController | null = null;
let latestId = 0;

async function search(query: string, render: (rows: string[]) => void) {
  activeController?.abort();
  activeController = new AbortController();
  const id = ++latestId;
  try {
    const rows = await searchApi(query, activeController.signal);
    if (id !== latestId || activeController.signal.aborted) return; // stale: ignore
    render(rows);
  } catch (error) {
    if (id !== latestId || activeController.signal.aborted) return; // cancelled: ignore
    // real failure for the newest request: show an error state
    render([]);
    console.warn("search failed", error);
  }
}`,
          },
        ],
      },
      {
        id: "timeouts-partials",
        heading: bi("Timeouts, partial failures and cleanup", "المهلات والفشل الجزئي والتنظيف"),
        body: [
          bi(
            `A timeout should abort the underlying work, not just stop waiting for it. Create a controller, start a timer that calls controller.abort with a TimeoutError reason, pass its signal to the request and clear the timer in finally. Promise.allSettled pairs naturally with cancellation: it waits for every task and returns fulfilled or rejected outcomes, and a rejected outcome whose signal was aborted is a cancellation rather than a failure.`,
            `يجب أن يلغي المهلة العمل الأساسي لا أن يتوقف عن انتظاره فقط. أنشئ متحكماً وابدأ مؤقتاً يستدعي controller.abort بسبب TimeoutError ومرّر إشارته إلى الطلب وامسح المؤقت في finally. ويتناغم Promise.allSettled طبيعياً مع الإلغاء: فهو ينتظر كل مهمة ويعيد نتائج محلولة أو مرفوضة والنتيجة المرفوضة التي أُلغيت إشارتها تعد إلغاءً لا فشلاً.`,
          ),
          bi(
            `Always clean up: clear timers with clearTimeout, abort controllers when a screen unmounts or a newer request supersedes them, and remove abort listeners once work settles. Distinguish the three outcome buckets in UI code: succeeded, failed and cancelled (or timed out). Keep cancellation silent for users, surface real failures with a retry action, and never show an error toast merely because the user typed another character.`,
            `نظّف دائماً: امسح المؤقتات بـ clearTimeout وألغِ المتحكمات عند إزالة الشاشة أو استبدال الطلب بأحدث وأزل مستمعي abort عند حسم العمل. وميّز في كود الواجهة بين ثلاث سلال: الناجح والفاشل والملغى أو المنتهي مهلته. وأبقِ الإلغاء صامتاً للمستخدم واعرض الإخفاقات الحقيقية مع إجراء إعادة محاولة ولا تعرض تنبيهاً بالخطأ لمجرد أن المستخدم كتب حرفاً آخر.`,
          ),
        ],
        code: [
          {
            label: "Cancellable wait, timeout and a settled batch",
            language: "ts",
            code: `function waitC<T>(ms: number, value: T, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(signal.reason); return; }
    const onAbort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve(value);
    }, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

function withTimeout(ms: number) {
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(new DOMException("Timed out", "TimeoutError")),
    ms
  );
  return { signal: controller.signal, clear: () => clearTimeout(timer) };
}

const timeout = withTimeout(100);
try {
  await waitC(300, "slow", timeout.signal);
} catch (error) {
  console.log(error instanceof DOMException ? error.name : error); // TimeoutError
} finally {
  timeout.clear();
}

const c = new AbortController();
setTimeout(() => c.abort(), 40);
const outcomes = await Promise.allSettled([
  waitC(120, "A", new AbortController().signal),
  waitC(90, "B", new AbortController().signal).then(() => { throw new Error("B failed"); }),
  waitC(300, "C", c.signal),
]);
// [
//   { status: "fulfilled", value: "A" },
//   { status: "rejected", reason: Error("B failed") },
//   { status: "rejected", reason: DOMException("AbortError") },
// ]`,
          },
        ],
        table: {
          caption: bi(
            "What each pattern gives you and what it does not",
            "ما يمنحك كل نمط وما لا يمنحك",
          ),
          headers: [
            bi("Pattern", "النمط"),
            bi("What it gives", "ما يمنحه"),
            bi("Limitation", "القيد"),
          ],
          rows: [
            [
              bi("Promise.all", "Promise.all"),
              bi("all values in input order, fail-fast on first rejection", "كل القيم بترتيب المدخلات ورفض سريع عند أول رفض"),
              bi("loses partial results and does not cancel other tasks", "يفقد النتائج الجزئية ولا يلغي المهام الأخرى"),
            ],
            [
              bi("Promise.allSettled", "Promise.allSettled"),
              bi("every outcome with status and value or reason", "كل نتيجة بحالة وقيمة أو سبب"),
              bi("waits for the slowest task; never throws", "ينتظر أبطأ مهمة ولا يرمي أخطاءً أبداً"),
            ],
            [
              bi("AbortController + signal", "AbortController مع signal"),
              bi("cooperative cancellation of signal-aware work", "إلغاء تعاوني للعمل المدرك للإشارة"),
              bi("only works if the API or helper listens to the signal", "يعمل فقط إذا أصغت واجهة API أو المساعد للإشارة"),
            ],
            [
              bi("Promise.race with a timer", "Promise.race مع مؤقت"),
              bi("stops waiting when the timer settles first", "يوقف الانتظار عندما يُحسم المؤقت أولاً"),
              bi("does not stop the slow request in the background", "لا يوقف الطلب البطيء في الخلفية"),
            ],
            [
              bi("Request id stale guard", "حارس معرف الطلب"),
              bi("prevents old responses from updating the UI", "يمنع الاستجابات القديمة من تحديث الواجهة"),
              bi("old work still runs unless you also abort it", "العمل القديم يستمر ما لم تلغه أيضاً"),
            ],
          ],
        },
      },
    ],
    mentalModel: {
      title: bi("Restaurant orders with a cancel bell", "طلبات مطعم مع جرس إلغاء"),
      body: bi(
        `A kitchen can cook several dishes concurrently while waiters keep serving. Each order has a ticket number; if a guest changes their mind, the waiter presses a cancel bell, but the kitchen only stops a dish if it is listening for that bell. A dish that was already finished may still arrive at the table, so the waiter also checks whether it matches the latest ticket before serving. Promise.all serves only when every dish is ready, allSettled brings a tray showing what succeeded, failed or was cancelled, and a Promise.race timer walks away while the kitchen keeps cooking.`,
        `يمكن للمطبخ طهي عدة أطباق بالتوازي بينما يواصل النادلون الخدمة. لكل طلب رقم تذكرة؛ وإذا غيّر الضيف رأيه يضغط النادل جرس إلغاء لكن المطبخ يوقف الطبق فقط إذا كان يصغي لذلك الجرس. وقد يصل طبق أُنجز بالفعل إلى الطاولة لذا يتحقق النادل أيضاً من مطابقته لأحدث تذكرة قبل تقديمه. يقدّم Promise.all فقط عندما تجهز كل الأطباق ويحضر allSettled صينية تُظهر ما نجح وما فشل وما أُلغي أما مؤقت Promise.race فيمشي مبتعداً بينما يستمر المطبخ في الطهي.`,
      ),
    },
    check: {
      prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `const controller = new AbortController();
const { signal } = controller;
controller.abort();
console.log(signal.aborted, signal.reason instanceof DOMException ? signal.reason.name : signal.reason);`,
      },
      options: [
        {
          text: bi("true AbortError", "true AbortError"),
          correct: true,
          feedback: bi(
            "Correct. abort() with no argument marks the signal aborted and sets reason to a DOMException named AbortError.",
            "صحيح. يستدعي abort() بلا معطيات يعلّم الإشارة كمُلغاة ويضبط reason على DOMException باسم AbortError.",
          ),
        },
        {
          text: bi("false AbortError", "false AbortError"),
          feedback: bi(
            "Incorrect. Calling abort() immediately sets signal.aborted to true.",
            "غير صحيح. استدعاء abort() يضبط signal.aborted على true فوراً.",
          ),
        },
        {
          text: bi("true Error", "true Error"),
          feedback: bi(
            "Incorrect. The default abort reason is a DOMException with name AbortError, not a plain Error.",
            "غير صحيح. سبب الإلغاء الافتراضي DOMException باسم AbortError لا Error عادي.",
          ),
        },
        {
          text: bi("It throws TypeError", "يرمي TypeError"),
          feedback: bi(
            "Incorrect. abort() does not throw; it updates the signal and notifies abort listeners.",
            "غير صحيح. لا يرمي abort() خطأً بل يحدّث الإشارة ويبلّغ مستمعي abort.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the cancellation lab on the right to compare safe and naive search flows, then run these Node.js scripts to see real AbortController behaviour.",
      "استخدم مختبر الإلغاء على اليمين لمقارنة تدفقي البحث الآمن والساذج ثم شغّل سكربتات Node.js هذه لرؤية سلوك AbortController الحقيقي.",
    ),
    steps: [
      {
        id: "cancellable-wait",
        title: bi("Write a cancellable wait helper", "اكتب مساعد انتظار قابلاً للإلغاء"),
        goal: bi(
          "Reject a timer promise with the abort reason when its AbortSignal fires and resolve normally when it does not.",
          "ارفض وعد المؤقت بسبب الإلغاء عند إطلاق AbortSignal الخاص به وحل بشكل طبيعي عندما لا يُطلق.",
        ),
        explanation: [
          bi(
            "Write waitC(ms, value, signal) that rejects immediately if signal.aborted, otherwise starts a timer and listens for abort. On abort, clear the timer and reject with signal.reason; on timeout success, remove the abort listener. Test both a completed wait and one aborted after 50 ms.",
            "اكتب waitC(ms, value, signal) التي ترفض فوراً إذا كان signal.aborted وإلا تبدأ مؤقتاً وتستمع لحدث abort. عند الإلغاء امسح المؤقت وارفض بسبب signal.reason وعند نجاح الانتظار أزل مستمع abort. واختبر انتظاراً مكتملاً وآخر يُلغى بعد 50 مللي ثانية.",
          ),
        ],
        code: [
          {
            label: "cancellable.mjs",
            language: "ts",
            code: `function waitC(ms, value, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(signal.reason); return; }
    const onAbort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve(value);
    }, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}
const fast = new AbortController();
console.log(await waitC(20, "fast result", fast.signal)); // fast result

const controller = new AbortController();
const pending = waitC(1000, "late result", controller.signal);
setTimeout(() => controller.abort(), 50);
try {
  await pending;
} catch (error) {
  console.log("stopped:", error.name, controller.signal.aborted); // stopped: AbortError true
}`,
          },
        ],
        expected: bi(
          "The fast wait prints fast result, and the aborted wait prints stopped: AbortError true after about 50 ms instead of waiting a full second.",
          "يطبع الانتظار السريع fast result ويطبع الانتظار الملغى stopped: AbortError true بعد نحو 50 مللي ثانية بدلاً من انتظار ثانية كاملة.",
        ),
        verify: bi(
          "Run node cancellable.mjs and confirm the aborted wait rejects with an AbortError and the timer does not keep the process alive.",
          "شغّل node cancellable.mjs وتأكد من رفض الانتظار الملغى بخطأ AbortError ومن عدم إبقاء المؤقت للعملية حية.",
        ),
      },
      {
        id: "timeout-step",
        title: bi("Add a timeout that really aborts the work", "أضف مهلة تلغي العمل فعلاً"),
        goal: bi(
          "Create a withTimeout helper that aborts with a TimeoutError reason, clears its timer in finally and leaves normal requests untouched.",
          "أنشئ مساعد withTimeout يلغي بسبب TimeoutError ويمسح مؤقته في finally ويترك الطلبات العادية دون تغيير.",
        ),
        explanation: [
          bi(
            "Write withTimeout(ms) returning a signal and a clear function. Test a fast 20 ms wait that resolves under a 100 ms timeout and a slow 300 ms wait that is aborted with TimeoutError. Always call clear in finally so a completed request does not leave a timer behind.",
            "اكتب withTimeout(ms) التي تعيد إشارة ودالة مسح. اختبر انتظاراً سريعاً 20 مللي ثانية يحل تحت مهلة 100 وانتظاراً بطيئاً 300 مللي ثانية يُلغى بـ TimeoutError. واستدعِ clear دائماً في finally كي لا يترك الطلب المكتمل مؤقتاً خلفه.",
          ),
        ],
        code: [
          {
            label: "timeout.mjs",
            language: "ts",
            code: `function withTimeout(ms) {
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(new DOMException("Request timed out", "TimeoutError")),
    ms
  );
  return { signal: controller.signal, clear: () => clearTimeout(timer) };
}
async function load(label, workMs) {
  const timeout = withTimeout(100);
  try {
    console.log(label, await waitC(workMs, "ok", timeout.signal));
  } catch (error) {
    console.log(label, error.name + ":", error.message);
  } finally {
    timeout.clear();
  }
}
await load("fast", 20); // fast ok
await load("slow", 300); // slow TimeoutError: Request timed out`,
          },
        ],
        expected: bi(
          "The fast load prints ok, while the slow load prints TimeoutError: Request timed out after about 100 ms because the timeout aborts the signal.",
          "تطبع العملية السريعة ok بينما تطبع البطيئة TimeoutError: Request timed out بعد نحو 100 مللي ثانية لأن المهلة تلغي الإشارة.",
        ),
        verify: bi(
          "Run node timeout.mjs and confirm the slow wait stops near 100 ms, not 300 ms, and no timer keeps Node alive afterwards.",
          "شغّل node timeout.mjs وتأكد من توقف الانتظار البطيء قرب 100 مللي ثانية لا 300 ومن عدم إبقاء أي مؤقت لـ Node حياً بعدها.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "A cancelled request logs an error or shows an error toast while the user is typing.",
              "يسجّل طلب ملغى خطأً أو يعرض تنبيهاً بالخطأ بينما المستخدم يكتب.",
            ),
            fix: bi(
              "Ignore AbortError (and any reason whose signal is already aborted) in catch, and skip UI updates when the request id is no longer the latest. Only show an error for a current, non-aborted request.",
              "تجاهل AbortError وأي سبب إشارته ملغاة بالفعل في catch وتخطَّ تحديثات الواجهة عندما لا يعود معرف الطلب هو الأحدث. ولا تعرض خطأً إلا لطلب حالي غير ملغى.",
            ),
          },
        ],
      },
      {
        id: "latest-wins-step",
        title: bi("Make the latest search win the race", "اجعل أحدث بحث يفوز بالسباق"),
        goal: bi(
          "Run two overlapping searches where the older slow response resolves last and confirm only the newer query renders.",
          "شغّل بحثين متداخلين حيث تحل الاستجابة القديمة البطيئة أخيراً وتأكد من عرض الاستعلام الأحدث فقط.",
        ),
        explanation: [
          bi(
            "Simulate searchApi(query, signal) with waitC so 'te' takes 120 ms and 'tea' takes 30 ms. Call latestSearch('te') then latestSearch('tea') after 10 ms. Log both completions to see the abort and the stale guard, and confirm the rendered value is only tea.",
            "حاكِ searchApi(query, signal) بـ waitC بحيث يستغرق 'te' مدة 120 مللي ثانية و'tea' مدة 30. استدعِ latestSearch('te') ثم latestSearch('tea') بعد 10 مللي ثانية. واطبع اكتمال الطلبين لترى الإلغاء وحارس القدم وتأكد من أن القيمة المعروضة هي tea فقط.",
          ),
        ],
        code: [
          {
            label: "latest.mjs",
            language: "ts",
            code: `let activeController = null;
let latestId = 0;
let shown = "(nothing)";

function searchApi(query, signal) {
  return waitC(query === "tea" ? 30 : 120, query, signal);
}
async function latestSearch(query) {
  activeController?.abort();
  activeController = new AbortController();
  const id = ++latestId;
  console.log("start", id, query);
  try {
    const rows = await searchApi(query, activeController.signal);
    if (id !== latestId || activeController.signal.aborted) return;
    shown = rows[0];
    console.log("render", shown);
  } catch (error) {
    if (id !== latestId || activeController.signal.aborted) {
      console.log("ignored abort for", query, error?.name ?? String(error));
      return;
    }
    console.log("real error", error);
  }
}
const first = latestSearch("te");
await waitC(10, null, new AbortController().signal);
const second = latestSearch("tea");
await Promise.all([first, second]);
console.log("final screen:", shown); // final screen: tea`,
          },
        ],
        expected: bi(
          "The log shows start 1 te, then start 2 tea and an ignored abort for te, render tea, and final screen: tea. The older query never reaches the screen.",
          "يعرض السجل start 1 te ثم start 2 tea وإلغاءً متجاهلاً لـ te ثم render tea وأخيراً final screen: tea. ولا يصل الاستعلام الأقدم إلى الشاشة أبداً.",
        ),
        verify: bi(
          "Change searchApi to ignore the signal (return waitC without passing signal) and rerun: the stale id guard alone must still keep final screen as tea.",
          "غيّر searchApi لتتجاهل الإشارة (أعد waitC دون تمرير signal) وأعد التشغيل: يجب أن يُبقي حارس المعرف القديم وحده الشاشة النهائية tea.",
        ),
      },
      {
        id: "settled-step",
        title: bi("Report partial failures and cancellations with allSettled", "أبلغ عن الفشل الجزئي والإلغاء بـ allSettled"),
        goal: bi(
          "Run three tasks where one succeeds, one fails and one is aborted, then categorize all outcomes into ok, failed and cancelled.",
          "شغّل ثلاث مهام تنجح إحداها وتفشل الثانية وتُلغى الثالثة ثم صنّف كل النتائج إلى ناجحة وفاشلة وملغاة.",
        ),
        explanation: [
          bi(
            "Create tasks A (120 ms resolve), B (90 ms reject with Error('B failed')) and C (300 ms) with a controller aborted at 40 ms. Await Promise.allSettled and inspect status, value and reason. Use the controller's aborted flag to label C as cancelled instead of a generic failure.",
            "أنشئ المهام A (تحل بعد 120) وB (ترفض بعد 90 بـ Error('B failed')) وC (300) مع متحكم يُلغى عند 40. انتظر Promise.allSettled وافحص status وvalue وreason. واستخدم علم aborted للمتحكم لتصنيف C كملغاة لا كفشل عام.",
          ),
        ],
        code: [
          {
            label: "batch.mjs",
            language: "ts",
            code: `const c = new AbortController();
setTimeout(() => c.abort(), 40);
const outcomes = await Promise.allSettled([
  waitC(120, "A", new AbortController().signal),
  waitC(90, "B", new AbortController().signal).then(() => { throw new Error("B failed"); }),
  waitC(300, "C", c.signal),
]);
const report = { ok: [], failed: [], cancelled: [] };
outcomes.forEach((outcome, index) => {
  const name = ["A", "B", "C"][index];
  if (outcome.status === "fulfilled") report.ok.push(name);
  else if (index === 2 && c.signal.aborted) report.cancelled.push(name);
  else report.failed.push(outcome.reason.message);
});
console.log(report);
// { ok: ["A"], failed: ["B failed"], cancelled: ["C"] }`,
          },
        ],
        expected: bi(
          "The report is ok [\"A\"], failed [\"B failed\"], cancelled [\"C\"], produced after about 120 ms when the slowest non-cancelled task has settled.",
          "التقرير هو ok [\"A\"] وfailed [\"B failed\"] وcancelled [\"C\"] ويظهر بعد نحو 120 مللي ثانية عند حسم أبطأ مهمة غير ملغاة.",
        ),
        verify: bi(
          "Run node batch.mjs and confirm the cancelled task is reported separately, not as a failure, and all three buckets are present.",
          "شغّل node batch.mjs وتأكد من الإبلاغ عن المهمة الملغاة بشكل منفصل لا كفشل ومن وجود السلال الثلاث.",
        ),
      },
    ],
    finalResult: bi(
      "You can overlap independent async work, cancel obsolete requests with AbortController, ignore stale responses with request ids, add real timeouts and report partial failures and cancellations with Promise.allSettled.",
      "تستطيع تداخل الأعمال غير المتزامنة المستقلة وإلغاء الطلبات القديمة بـ AbortController وتجاهل الاستجابات القديمة بمعرفات الطلبات وإضافة مهلات حقيقية والإبلاغ عن الفشل الجزئي والإلغاء عبر Promise.allSettled.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These four mistakes leave slow work running, hide real errors or let old responses overwrite new ones.",
      "تترك هذه الأخطاء الأربعة العمل البطيء مستمراً أو تخفي أخطاءً حقيقية أو تترك استجابات قديمة تمسح الأحدث.",
    ),
    items: [
      {
        id: "race-timeout-no-cancel",
        title: bi("Using Promise.race as if it cancelled the slow request", "استخدام Promise.race كأنه يلغي الطلب البطيء"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("timeout")), 2000)
);
const data = await Promise.race([fetchJson("/api/orders"), timeout]);
// The race rejects at 2s, but the orders request keeps running in the background.`,
        },
        why: bi(
          "Promise.race only decides which settlement your code observes. The slower fetch is not notified, keeps using the network and may later update state or hit the server again on retry.",
          "يقرر Promise.race فقط أي حسم يلاحظه كودك. فالطلب الأبطأ لا يُبلَّغ ويستمر في استخدام الشبكة وقد يحدّث الحالة لاحقاً أو يصل إلى الخادم مجدداً عند إعادة المحاولة.",
        ),
        error: "The request keeps consuming bandwidth and battery after the timeout error is shown.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const controller = new AbortController();
const timer = setTimeout(
  () => controller.abort(new DOMException("Timed out", "TimeoutError")),
  2000
);
try {
  const data = await fetchJson("/api/orders", controller.signal);
} finally {
  clearTimeout(timer);
}`,
        },
        fixExplanation: bi(
          "Pass an AbortSignal to fetch and abort it from the timeout; the network request actually stops and the timer is always cleared.",
          "مرّر AbortSignal إلى fetch وألغه من المهلة؛ فيتوقف طلب الشبكة فعلاً ويُمسح المؤقت دائماً.",
        ),
      },
      {
        id: "abort-error-toast",
        title: bi("Showing an error for an AbortError", "عرض خطأ بسبب AbortError"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `async function onQueryChange(query: string) {
  controller?.abort();
  controller = new AbortController();
  try {
    setResults(await searchApi(query, controller.signal));
  } catch (error) {
    setError("Search failed. Please try again."); // fires on every keystroke abort
  }
}`,
        },
        why: bi(
          "Aborting the previous request rejects its fetch with AbortError (or the custom abort reason). If catch treats every rejection as a failure, normal typing flashes an error toast and hides the newer in-flight results.",
          "إلغاء الطلب السابق يرفض fetch الخاص به بـ AbortError أو بسبب الإلغاء المخصص. وإذا عامل catch كل رفض كفشل فإن الكتابة العادية تومض تنبيه خطأ وتخفي النتائج الأحدث الجارية.",
        ),
        error: "The UI shows Search failed while the user is still typing.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `async function onQueryChange(query: string) {
  controller?.abort();
  controller = new AbortController();
  const id = ++latestId;
  try {
    const rows = await searchApi(query, controller.signal);
    if (id !== latestId || controller.signal.aborted) return;
    setResults(rows);
  } catch (error) {
    if (id !== latestId || controller.signal.aborted) return; // cancelled: stay silent
    setError("Search failed. Please try again.");
  }
}`,
        },
        fixExplanation: bi(
          "Check signal.aborted or the request id before treating a rejection as a real error. For the latest request, show the error; for superseded or aborted requests, return silently.",
          "افحص signal.aborted أو معرف الطلب قبل معالجة الرفض كخطأ حقيقي. وللطلب الأحدث اعرض الخطأ وللطلبات المستبدلة أو الملغاة عد بصمت.",
        ),
      },
      {
        id: "reused-aborted-signal",
        title: bi("Reusing an aborted signal or controller", "إعادة استخدام إشارة أو متحكم ملغى"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const controller = new AbortController();
async function load() {
  return fetchJson("/api/profile", controller.signal);
}
await load();
controller.abort();
await load(); // rejects immediately with AbortError, no network call happens`,
        },
        why: bi(
          "Once aborted, a signal stays aborted forever and every fetch passed that signal rejects immediately without sending a request. A single module-level controller therefore breaks every later refresh after the first cancel.",
          "بعد الإلغاء تبقى الإشارة ملغاة إلى الأبد ويرفض كل fetch يُمرَّر إليه ذلك signal فوراً دون إرسال طلب. لذا يكسر متحكم واحد على مستوى الوحدة كل تحديث لاحق بعد أول إلغاء.",
        ),
        error: "Every request after the first cancellation fails instantly with AbortError.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `let controller: AbortController | null = null;
async function load() {
  controller?.abort();
  controller = new AbortController();
  return fetchJson("/api/profile", controller.signal);
}`,
        },
        fixExplanation: bi(
          "Create a fresh AbortController for each new request and abort the previous one when superseding it. On unmount, abort the current controller and clear any timer.",
          "أنشئ AbortController جديداً لكل طلب وألغِ السابق عند استبداله. وعند إزالة الشاشة ألغِ المتحكم الحالي وامسح أي مؤقت.",
        ),
      },
      {
        id: "no-stale-guard",
        title: bi("Relying on abort alone and forgetting the stale-response guard", "الاعتماد على الإلغاء وحده ونسيان حارس الاستجابة القديمة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `async function onQueryChange(query: string) {
  controller?.abort();
  controller = new AbortController();
  const rows = await searchApi(query, controller.signal); // API ignores the signal
  setResults(rows); // slow older query can resolve last and overwrite newer rows
}`,
        },
        why: bi(
          "Not every API honours AbortSignal. Storage calls, timers, native bridges and simple mocked APIs may still resolve after the abort. Without comparing a request id to the latest one, an older slow response renders after a newer fast one.",
          "لا تحترم كل واجهات API الإشارة AbortSignal. فاستدعاءات التخزين والمؤقتات والجسور الأصلية وواجهات المحاكاة البسيطة قد تحل بعد الإلغاء. وبدون مقارنة معرف الطلب بأحدث معرف تُعرض استجابة قديمة بطيئة بعد استجابة أحدث سريعة.",
        ),
        error: "The screen shows results for the previous query after newer results already appeared.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `async function onQueryChange(query: string) {
  controller?.abort();
  controller = new AbortController();
  const id = ++latestId;
  try {
    const rows = await searchApi(query, controller.signal);
    if (id !== latestId || controller.signal.aborted) return;
    setResults(rows);
  } catch (error) {
    if (id !== latestId || controller.signal.aborted) return;
    setError("Search failed");
  }
}`,
        },
        fixExplanation: bi(
          "Abort for efficiency and use a monotonically increasing request id for correctness. Only the newest id may update the UI, whether the promise fulfills or rejects.",
          "ألغِ للكفاءة واستخدم معرف طلب متزايداً وحيد الاتجاه للصحة. ولا يحدّث الواجهة إلا أحدث معرف سواء حل الوعد أم رفض.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write and run both scripts in Node.js, checking the normal path and the failure or cancellation edge case.",
      "اكتب السكربتين وشغّلهما في Node.js مع فحص المسار العادي وحالة الفشل أو الإلغاء الحدية.",
    ),
    tasks: [
      {
        id: "latest-search",
        kind: "code",
        title: bi("Cancel obsolete requests and keep only the latest result", "ألغِ الطلبات القديمة واحتفظ بأحدث نتيجة فقط"),
        instructions: [
          bi(
            "Create a latestSearch() factory that keeps its own controller and request id. Every search(query) call aborts the previous controller, starts a new one, awaits searchApi(query, signal) and calls render(query) only when its id is still the latest and the signal is not aborted. Ignore aborts in catch.",
            "أنشئ مصنع latestSearch() يحتفظ بمتحكمه ومعرف طلبه الخاصين. كل استدعاء search(query) يلغي المتحكم السابق ويبدأ جديداً وينتظر searchApi(query, signal) ويستدعي render(query) فقط عندما لا يزال معرفه هو الأحدث والإشارة غير ملغاة. وتجاهل الإلغاء في catch.",
          ),
          bi(
            "Test two rapid searches where the older request is slow (120 ms) and newer is fast (30 ms), once with a signal-aware API and once with an API that ignores the signal. In both runs only the newer query must be rendered and the older response must be discarded.",
            "اختبر بحثين سريعين متتاليين حيث الطلب الأقدم بطيء (120 مللي ثانية) والأحدث سريع (30) مرة بواجهة API تدرك الإشارة ومرة بواجهة تتجاهلها. وفي التشغيلين يجب عرض الاستعلام الأحدث فقط ورفض الاستجابة الأقدم.",
          ),
        ],
        hints: [
          bi(
            "Increment the id before awaiting and compare it after every await; capture the controller in a local variable so a later call cannot change the signal you check.",
            "زِد المعرف قبل الانتظار وقارنه بعد كل await؛ واحفظ المتحكم في متغير محلي كي لا يغيّر استدعاء لاحق الإشارة التي تفحصها.",
          ),
          bi(
            "Ignore a rejection when id !== latestId or controller.signal.aborted; otherwise log or surface the real error.",
            "تجاهل الرفض عندما id !== latestId أو controller.signal.aborted وإلا فسجّل الخطأ الحقيقي أو أظهره.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function waitC<T>(ms: number, value: T, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(signal.reason); return; }
    const onAbort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve(value);
    }, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

function latestSearch(searchApi: (query: string, signal: AbortSignal) => Promise<string[]>) {
  let controller: AbortController | null = null;
  let latestId = 0;
  const rendered: string[] = [];
  async function search(query: string): Promise<void> {
    controller?.abort();
    const current = new AbortController();
    controller = current;
    const id = ++latestId;
    try {
      const rows = await searchApi(query, current.signal);
      if (id !== latestId || current.signal.aborted) return;
      rendered.push(rows[0]);
    } catch (error) {
      if (id !== latestId || current.signal.aborted) return;
      console.log("real error:", error instanceof Error ? error.message : String(error));
    }
  }
  return { search, rendered };
}

const aware = (query: string, signal: AbortSignal) =>
  waitC(query === "tea" ? 30 : 120, [query], signal);
const runs = latestSearch(aware);
const p1 = runs.search("te");
await waitC(10, null, new AbortController().signal);
const p2 = runs.search("tea");
await Promise.all([p1, p2]);
console.log(runs.rendered); // ["tea"]

const ignoresSignal = (query: string) => waitC(query === "tea" ? 30 : 120, [query], new AbortController().signal);
const runs2 = latestSearch(ignoresSignal);
const q1 = runs2.search("te");
await waitC(10, null, new AbortController().signal);
const q2 = runs2.search("tea");
await Promise.all([q1, q2]);
console.log(runs2.rendered); // ["tea"] — stale id guard alone`,
        },
        expected: bi(
          "Both runs render only [\"tea\"]: with signal-aware work the first request is aborted, and with the signal-ignoring API the stale id guard discards the late older response.",
          "يشغّل كلاهما ويعرض [\"tea\"] فقط: مع العمل المدرك للإشارة يُلغى الطلب الأول ومع واجهة API المتجاهلة للإشارة يتجاهل حارس المعرف القديم الاستجابة القديمة المتأخرة.",
        ),
        verify: bi(
          "Run the script and confirm rendered contains exactly one item in each run and no unhandled rejection appears in either case.",
          "شغّل السكربت وتأكد من احتواء rendered على عنصر واحد بالضبط في كل تشغيل ومن عدم ظهور رفض غير معالج في أي حالة.",
        ),
      },
      {
        id: "partial-failure-report",
        kind: "code",
        title: bi("Report partial failures and cancellations in a batch", "أبلغ عن الفشل الجزئي والإلغاء في دفعة"),
        instructions: [
          bi(
            "Write runBatch(tasks, cancelName) that starts every task concurrently, each receiving its own AbortController signal. For the task whose name equals cancelName, abort its controller after 40 ms. Use Promise.allSettled and return { ok, failed, cancelled } names.",
            "اكتب runBatch(tasks, cancelName) التي تبدأ كل المهام بالتوازي وكل مهمة تستلم إشارة AbortController خاصة بها. وللمهمة التي يساوي اسمها cancelName ألغِ متحكمها بعد 40 مللي ثانية. واستخدم Promise.allSettled وأعد أسماء { ok, failed, cancelled }.",
          ),
          bi(
            "Test with A resolving after 120 ms, B rejecting with Error('B failed') after 90 ms and C taking 300 ms named as the cancelled task. Then run a second batch with no cancellation and one failure, and print all three buckets each time.",
            "اختبر بمهمة A تحل بعد 120 وأخرى B ترفض بـ Error('B failed') بعد 90 وثالثة C تستغرق 300 مسمّاة كمهمة ملغاة. ثم شغّل دفعة ثانية بلا إلغاء ومع فشل واحد واطبع السلال الثلاث في كل مرة.",
          ),
        ],
        hints: [
          bi(
            "Create one AbortController per task inside the array so each signal can be checked for aborted after allSettled returns.",
            "أنشئ AbortController واحداً لكل مهمة داخل المصفوفة كي يمكن فحص aborted لكل إشارة بعد عودة allSettled.",
          ),
          bi(
            "A rejected outcome whose controller.signal.aborted is true belongs in cancelled; other rejected outcomes belong in failed with their reason message.",
            "النتيجة المرفوضة التي تكون controller.signal.aborted فيها true تنتمي إلى cancelled أما المرفوضة الأخرى فتنتمي إلى failed مع رسالة سببها.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function waitC<T>(ms: number, value: T, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(signal.reason); return; }
    const onAbort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve(value);
    }, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

type Task = { name: string; run: (signal: AbortSignal) => Promise<string> };

async function runBatch(tasks: Task[], cancelName?: string) {
  const controllers = tasks.map(() => new AbortController());
  const timers: ReturnType<typeof setTimeout>[] = [];
  if (cancelName) {
    const index = tasks.findIndex((task) => task.name === cancelName);
    if (index >= 0) {
      timers.push(setTimeout(() => controllers[index].abort(), 40));
    }
  }
  const outcomes = await Promise.allSettled(
    tasks.map((task, index) => task.run(controllers[index].signal))
  );
  timers.forEach(clearTimeout);
  const report = { ok: [] as string[], failed: [] as string[], cancelled: [] as string[] };
  outcomes.forEach((outcome, index) => {
    const name = tasks[index].name;
    if (outcome.status === "fulfilled") report.ok.push(name);
    else if (controllers[index].signal.aborted) report.cancelled.push(name);
    else report.failed.push(name + ": " + (outcome.reason instanceof Error ? outcome.reason.message : String(outcome.reason)));
  });
  return report;
}

const batch: Task[] = [
  { name: "A", run: (signal) => waitC(120, "A data", signal) },
  { name: "B", run: (signal) => waitC(90, "B data", signal).then(() => { throw new Error("B failed"); }) },
  { name: "C", run: (signal) => waitC(300, "C data", signal) },
];
console.log(await runBatch(batch, "C"));
// { ok: ["A"], failed: ["B: B failed"], cancelled: ["C"] }
console.log(await runBatch(batch.filter((t) => t.name !== "C")));
// { ok: ["A"], failed: ["B: B failed"], cancelled: [] }`,
        },
        expected: bi(
          "The first batch reports ok [\"A\"], failed [\"B: B failed\"] and cancelled [\"C\"]; the second reports ok [\"A\"], failed [\"B: B failed\"] and cancelled [].",
          "تُبلغ الدفعة الأولى عن ok [\"A\"] وfailed [\"B: B failed\"] وcancelled [\"C\"]؛ وتُبلغ الثانية عن ok [\"A\"] وfailed [\"B: B failed\"] وcancelled [].",
        ),
        verify: bi(
          "Run the script and confirm the cancelled task appears only under cancelled, the real failure includes its message, and no timers remain after each batch.",
          "شغّل السكربت وتأكد من ظهور المهمة الملغاة تحت cancelled فقط ومن تضمين الفشل الحقيقي لرسالته ومن عدم بقاء مؤقتات بعد كل دفعة.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both scripts run and you can document the stale-guard limitation for APIs that ignore AbortSignal.",
      "حدّد معايير بعد تشغيل السكربتين وقدرتك على توثيق قيد حارس القدم لواجهات API التي تتجاهل AbortSignal.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-abort",
        kind: "mcq",
        prompt: bi(
          "What happens when controller.abort() is called with no argument?",
          "ماذا يحدث عند استدعاء controller.abort() دون معطيات؟",
        ),
        options: [
          {
            text: bi(
              "signal.aborted becomes true, signal.reason becomes an AbortError DOMException and abort listeners run.",
              "يصبح signal.aborted قيمته true ويصبح signal.reason كائن DOMException باسم AbortError وتعمل مستمعات abort.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The default abort reason is a DOMException named AbortError and pending signal-aware operations are notified.",
              "صحيح. سبب الإلغاء الافتراضي DOMException باسم AbortError وتُبلَّغ العمليات المعلقة المدركة للإشارة.",
            ),
          },
          {
            text: bi(
              "All pending promises are forcibly cancelled by the JavaScript engine.",
              "تُلغى كل الوعود المعلقة قسراً بواسطة محرك JavaScript.",
            ),
            feedback: bi(
              "Incorrect. Cancellation is cooperative; only operations that listen to the signal stop.",
              "غير صحيح. الإلغاء تعاوني ولا تتوقف إلا العمليات التي تصغي للإشارة.",
            ),
          },
          {
            text: bi(
              "signal.reason becomes undefined and fetch resolves with an empty response.",
              "يصبح signal.reason قيمته undefined ويحل fetch باستجابة فارغة.",
            ),
            feedback: bi(
              "Incorrect. The default reason is AbortError and aborted fetches reject rather than resolve.",
              "غير صحيح. السبب الافتراضي AbortError وعمليات fetch الملغاة ترفض ولا تحل.",
            ),
          },
          {
            text: bi(
              "The signal can be reused normally by the next request.",
              "يمكن إعادة استخدام الإشارة بشكل طبيعي في الطلب التالي.",
            ),
            feedback: bi(
              "Incorrect. An aborted signal stays aborted; later requests need a new AbortController.",
              "غير صحيح. تبقى الإشارة الملغاة ملغاة والطلبات اللاحقة تحتاج AbortController جديداً.",
            ),
          },
        ],
      },
      {
        id: "quiz-stale",
        kind: "mcq",
        prompt: bi(
          "A slow search for 'te' resolves after a fast search for 'tea' and overwrites the newer results, even though the code calls abort() on the previous controller. What is the most reliable extra defense?",
          "حلّ بحث بطيء عن 'te' بعد بحث سريع عن 'tea' ومسح النتائج الأحدث رغم استدعاء abort() على المتحكم السابق. ما أفضل دفاع إضافي موثوق؟",
        ),
        options: [
          {
            text: bi(
              "Increment a request id per call, capture it locally and update the UI only when the settled request id still equals the latest id.",
              "زِد معرف طلب لكل استدعاء واحفظه محلياً وحدّث الواجهة فقط عندما لا يزال معرف الطلب المحسوم يساوي أحدث معرف.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Some APIs ignore AbortSignal, so the stale-id guard is what guarantees correctness.",
              "صحيح. بعض واجهات API تتجاهل AbortSignal لذا يضمن حارس المعرف القديم الصحة.",
            ),
          },
          {
            text: bi(
              "Wrap every search in Promise.race with a 100 ms timer.",
              "غلّف كل بحث بـ Promise.race مع مؤقت 100 مللي ثانية.",
            ),
            feedback: bi(
              "Incorrect. A race timer only stops waiting; the old response can still resolve later and overwrite state.",
              "غير صحيح. مؤقت التسابق يوقف الانتظار فقط ويمكن للاستجابة القديمة أن تحل لاحقاً وتمسح الحالة.",
            ),
          },
          {
            text: bi(
              "Convert the whole search chain to Promise.all.",
              "حوّل سلسلة البحث كلها إلى Promise.all.",
            ),
            feedback: bi(
              "Incorrect. Promise.all coordinates one call's results; it does not order separate calls or reject stale writes.",
              "غير صحيح. ينسّق Promise.all نتائج استدعاء واحد ولا يرتب الاستدعاءات المنفصلة ولا يمنع الكتابات القديمة.",
            ),
          },
          {
            text: bi(
              "Call abort() twice on the previous controller before starting the new search.",
              "استدعِ abort() مرتين على المتحكم السابق قبل بدء البحث الجديد.",
            ),
            feedback: bi(
              "Incorrect. Aborting twice is a harmless no-op and still cannot stop APIs that ignore the signal.",
              "غير صحيح. الإلغاء مرتين بلا أثر ولا يوقف واجهات API التي تتجاهل الإشارة.",
            ),
          },
        ],
      },
      {
        id: "quiz-settled",
        kind: "mcq",
        prompt: bi(
          "Which statement about Promise.allSettled is correct?",
          "أي عبارة عن Promise.allSettled صحيحة؟",
        ),
        options: [
          {
            text: bi(
              "It waits for every promise and resolves with status objects for fulfilled and rejected outcomes; it never rejects.",
              "ينتظر كل وعد ويحل بكائنات حالة للنتائج المحلولة والمرفوضة ولا يرفض أبداً.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Each entry is { status: \"fulfilled\", value } or { status: \"rejected\", reason } in input order.",
              "صحيح. كل مدخل هو { status: \"fulfilled\", value } أو { status: \"rejected\", reason } بترتيب المدخلات.",
            ),
          },
          {
            text: bi(
              "It rejects on the first failure and cancels the other tasks.",
              "يرفض عند أول فشل ويلغي المهام الأخرى.",
            ),
            feedback: bi(
              "Incorrect. That describes Promise.all, and even Promise.all does not cancel the other tasks.",
              "غير صحيح. هذا يصف Promise.all وحتى Promise.all لا يلغي المهام الأخرى.",
            ),
          },
          {
            text: bi(
              "It resolves with raw values only and throws on rejections.",
              "يحل بقيم خام فقط ويرمي أخطاءً عند الرفض.",
            ),
            feedback: bi(
              "Incorrect. It returns wrapper objects with status and either value or reason.",
              "غير صحيح. يعيد كائنات غلافية بالحالة وإما value أو reason.",
            ),
          },
          {
            text: bi(
              "It only works with Promise.race-style timeouts.",
              "يعمل فقط مع مهلات على نمط Promise.race.",
            ),
            feedback: bi(
              "Incorrect. allSettled is independent of race and is used for partial-failure reporting.",
              "غير صحيح. allSettled مستقل عن race ويستخدم للإبلاغ عن الفشل الجزئي.",
            ),
          },
        ],
      },
      {
        id: "quiz-cleanup",
        kind: "mcq",
        prompt: bi(
          "Which cleanup is appropriate for a timeout wrapper around a request?",
          "أي تنظيف مناسب لمغلف مهلة حول طلب؟",
        ),
        options: [
          {
            text: bi(
              "Abort the controller from the timeout and call clearTimeout in finally when the request settles.",
              "ألغِ المتحكم من المهلة واستدعِ clearTimeout في finally عند حسم الطلب.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The request actually stops on timeout and no timer is left running after success or failure.",
              "صحيح. يتوقف الطلب فعلاً عند المهلة ولا يبقى مؤقت يعمل بعد النجاح أو الفشل.",
            ),
          },
          {
            text: bi(
              "Leave the timeout running after success so it can clean up later.",
              "اترك المهلة تعمل بعد النجاح كي تنظف لاحقاً.",
            ),
            feedback: bi(
              "Incorrect. An uncancelled timer wastes resources and may abort a later unrelated operation if reused.",
              "غير صحيح. المؤقت غير الملغى يهدر الموارد وقد يلغي عملية لاحقة غير ذات صلة عند إعادة الاستخدام.",
            ),
          },
          {
            text: bi(
              "Only reject the Promise.race wrapper and ignore the underlying request.",
              "ارفض غلاف Promise.race فقط وتجاهل الطلب الأساسي.",
            ),
            feedback: bi(
              "Incorrect. That is the race pattern that leaves the request running in the background.",
              "غير صحيح. هذا نمط التسابق الذي يترك الطلب يعمل في الخلفية.",
            ),
          },
          {
            text: bi(
              "Reuse one controller and timer for every request in the app.",
              "أعد استخدام متحكم ومؤقت واحد لكل الطلبات في التطبيق.",
            ),
            feedback: bi(
              "Incorrect. One abort affects every request sharing the controller; each request needs its own.",
              "غير صحيح. الإلغاء الواحد يؤثر في كل الطلبات التي تشارك المتحكم وكل طلب يحتاج متحكماً خاصاً.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "How do you cancel an in-flight request and prevent stale responses from overwriting newer results?",
          "كيف تلغي طلباً جارياً وتمنع الاستجابات القديمة من مسح النتائج الأحدث؟",
        ),
        answer: bi(
          "Create an AbortController for each request, keep a reference to the current one and pass its signal to fetch or to the async helper. When a new request starts, abort the previous controller so cooperative work stops, then create a fresh controller and increment a request id. After awaiting the promise, update the UI only if the captured id still equals the latest id and the signal is not aborted. In catch, silently ignore aborted or stale requests and surface only real errors for the newest request. On unmount, abort the active controller and clear timers. The id guard is essential because storage APIs, timers or mocked APIs may ignore AbortSignal.",
          "أنشئ AbortController لكل طلب واحفظ مرجعاً للمتحكم الحالي ومرّر إشارته إلى fetch أو إلى المساعد غير المتزامن. وعند بدء طلب جديد ألغِ المتحكم السابق ليتوقف العمل التعاوني ثم أنشئ متحكماً جديداً وزِد معرف الطلب. وبعد انتظار الوعد حدّث الواجهة فقط إذا كان المعرف المحفوظ ما زال يساوي أحدث معرف والإشارة غير ملغاة. وفي catch تجاهل بصمت الطلبات الملغاة أو القديمة واعرض الأخطاء الحقيقية فقط لأحدث طلب. وعند إزالة الشاشة ألغِ المتحكم النشط وامسح المؤقتات. وحارس المعرف ضروري لأن واجهات التخزين والمؤقتات والمحاكاة قد تتجاهل AbortSignal.",
        ),
      },
      {
        question: bi(
          "Explain concurrency versus parallelism in JavaScript and how Promise.allSettled helps with partial failures.",
          "اشرح التوازي في JavaScript مقابل التنفيذ المتوازي الحقيقي وكيف يساعد Promise.allSettled مع الفشل الجزئي.",
        ),
        answer: bi(
          "JavaScript runs your code on one thread, so two CPU-bound loops cannot execute simultaneously in the same runtime. Asynchronous concurrency overlaps waiting instead: network requests, timers and I/O proceed outside the thread, so starting several before awaiting makes their waits overlap. CPU parallelism needs workers or native threads. For independent tasks, Promise.all gives all values in input order but rejects fast on the first failure and discards partial results without cancelling remaining work. Promise.allSettled waits for every task and resolves with status objects carrying value or reason, so you can build separate buckets for succeeded, failed and cancelled tasks and keep the successful results visible.",
          "تشغّل JavaScript كودك على خيط واحد لذا لا تستطيع حلقتان معتمدتان على المعالج التنفيذ معاً في وقت التشغيل نفسه. أما التوازي غير المتزامن فيتداخل أوقات الانتظار: فطلبات الشبكة والمؤقتات والإدخال والإخراج تتقدم خارج الخيط لذا فبدء عدة عمليات قبل الانتظار يجعل انتظاراتها تتداخل. أما التوازي الحقيقي للمعالج فيحتاج عمالاً أو خيوطاً أصلية. وللمهام المستقلة يعطي Promise.all كل القيم بترتيب المدخلات لكنه يرفض سريعاً عند أول فشل ويرمي النتائج الجزئية دون إلغاء العمل المتبقي. أما Promise.allSettled فينتظر كل مهمة ويحل بكائنات حالة تحمل value أو reason فتستطيع بناء سلال منفصلة للمهام الناجحة والفاشلة والملغاة وإبقاء النتائج الناجحة ظاهرة.",
        ),
      },
    ],
    summary: [
      bi(
        "JavaScript concurrency overlaps asynchronous waits on one thread; dependent steps stay sequential while independent tasks start together.",
        "يتداخل توازي JavaScript في الانتظار غير المتزامن على خيط واحد؛ فتبقى الخطوات التابعة تسلسلية بينما تبدأ المهام المستقلة معاً.",
      ),
      bi(
        "AbortController.abort() marks its signal aborted, sets a reason (AbortError by default) and notifies listeners; cancellation only works for signal-aware work.",
        "يعلّم AbortController.abort() إشارته كمُلغاة ويضبط سبباً (AbortError افتراضياً) ويبلّغ المستمعين؛ ولا يعمل الإلغاء إلا مع العمل المدرك للإشارة.",
      ),
      bi(
        "Abort the previous request and guard UI updates with a request id so stale responses can never overwrite newer results.",
        "ألغِ الطلب السابق واحمِ تحديثات الواجهة بمعرف طلب كي لا تمسح الاستجابات القديمة النتائج الأحدث أبداً.",
      ),
      bi(
        "Timeouts should abort the underlying request and clear their timers in finally; Promise.allSettled reports succeeded, failed and cancelled outcomes without throwing.",
        "يجب أن تلغي المهلات الطلب الأساسي وتمسح مؤقتاتها في finally؛ ويبلّغ Promise.allSettled عن النتائج الناجحة والفاشلة والملغاة دون رمي أخطاء.",
      ),
    ],
    mastery: [
      bi(
        "I can create an AbortController per request and pass its signal to a cancellable helper.",
        "أستطيع إنشاء AbortController لكل طلب وتمرير إشارته إلى مساعد قابل للإلغاء.",
      ),
      bi(
        "I can implement a latest-wins search with request ids that ignores AbortError and stale responses.",
        "أستطيع تنفيذ بحث يفوز فيه الأحدث بمعرفات طلبات تتجاهل AbortError والاستجابات القديمة.",
      ),
      bi(
        "I can add a timeout that aborts the request and always clears its timer.",
        "أستطيع إضافة مهلة تلغي الطلب وتمسح مؤقتها دائماً.",
      ),
      bi(
        "I can report succeeded, failed and cancelled tasks separately using Promise.allSettled.",
        "أستطيع الإبلاغ عن المهام الناجحة والفاشلة والملغاة بشكل منفصل باستخدام Promise.allSettled.",
      ),
    ],
  },
};
