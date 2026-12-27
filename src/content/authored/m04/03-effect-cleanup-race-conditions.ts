import { bi, type AuthoredLesson } from "../types";

export const effectCleanup: AuthoredLesson = {
  id: "m04-l22",
  moduleId: "m04",
  demo: "reactEffectCleanup",
  cover: "reactEffectCleanup",
  qualityVerified: true,
  overview: {
    hook: bi(
      `useEffect synchronizes a component with something outside React: a chat subscription, a timer, a location listener or a network request. Every effect that starts work must also stop it. Cleanup runs before the effect runs again for new dependencies and when the component unmounts, and it is also how you ignore responses that are no longer current.`,
      `يزامن useEffect المكوّن مع شيء خارج React: اشتراك دردشة أو مؤقت أو مستمع موقع أو طلب شبكة. وكل أثر يبدأ عملاً يجب أن يوقفه أيضاً. ويعمل التنظيف قبل تشغيل الأثر مجدداً عند تغير المعطيات وعند إزالة المكوّن وهو أيضاً وسيلة تجاهل الاستجابات التي لم تعد حالية.`,
    ),
    why: bi(
      `Skipping cleanup duplicates subscriptions on every room change, keeps timers running after the screen closes and causes duplicate updates or memory leaks. Async effects add a second failure mode: a slow earlier search can resolve after a newer one and overwrite the screen with stale results. Returning a cleanup that unsubscribes, clears timers, aborts or marks the work as ignored solves both problems, and StrictMode's setup-cleanup-setup cycle lets you verify the cleanup during development.`,
      `يتسبب غياب التنظيف في تكرار الاشتراكات مع كل تغيير غرفة وإبقاء المؤقتات تعمل بعد إغلاق الشاشة وفي تحديثات مكررة أو تسريبات ذاكرة. وتضيف الآثار غير المتزامنة نمط فشل ثانياً: فقد يحل بحث أبطأ سابق بعد بحث أحدث فيستبدل الشاشة بنتائج قديمة. وإعادة تنظيف يلغي الاشتراك أو يمسح المؤقتات أو يلغي الطلب أو يعلّم العمل كمتجاهل تحل المشكلتين وتتيح دورة الإعداد والتنظيف والإعداد في StrictMode التحقق من التنظيف أثناء التطوير.`,
    ),
    useCases: [
      {
        title: bi("Subscriptions and listeners", "الاشتراكات والمستمعات"),
        detail: bi(
          "Chat rooms, presence channels, keyboard listeners and location watchers created in useEffect must be removed by the returned cleanup.",
          "يجب إزالة غرف الدردشة وقنوات الحضور ومستمعات لوحة المفاتيح ومراقبات الموقع المنشأة في useEffect بالتنظيف المعاد.",
        ),
      },
      {
        title: bi("Search-as-you-type and filters", "البحث أثناء الكتابة والمرشحات"),
        detail: bi(
          "When a query changes quickly, ignore obsolete responses or abort their requests so only the latest search can set the result.",
          "عندما يتغير استعلام بسرعة تجاهل الاستجابات القديمة أو ألغِ طلباتها كي لا يضبط النتيجة إلا أحدث بحث.",
        ),
      },
      {
        title: bi("Timers and polling", "المؤقتات والاستطلاع الدوري"),
        detail: bi(
          "An interval that refreshes a dashboard must be cleared when the interval length changes or the screen unmounts.",
          "يجب مسح المؤقت الفاصل الذي يحدّث لوحة المعلومات عند تغير طول الفترة أو إزالة الشاشة.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can write useEffect with a dependency array and explain when the effect runs.",
        "تستطيع كتابة useEffect مع مصفوفة معطيات وشرح متى يعمل الأثر.",
      ),
      bi(
        "You can consume promises with then or async/await and handle errors with try/catch.",
        "تستطيع استهلاك الوعود بـ then أو async/await ومعالجة الأخطاء بـ try/catch.",
      ),
    ],
    objectives: [
      bi(
        "Return cleanup functions from effects that manage subscriptions, timers and listeners.",
        "أعد دوال تنظيف من الآثار التي تدير اشتراكات ومؤقتات ومستمعات.",
      ),
      bi(
        "Explain the effect lifecycle on mount, dependency change and unmount and verify it with StrictMode.",
        "اشرح دورة حياة الأثر عند التركيب وتغير المعطيات والإزالة وتحقق منها بـ StrictMode.",
      ),
      bi(
        "Prevent stale async responses from overwriting newer state with an ignore flag and AbortController.",
        "امنع الاستجابات غير المتزامنة القديمة من استبدال الحالة الأحدث بعلم تجاهل وAbortController.",
      ),
    ],
    outcomes: [
      bi(
        "You can write a ChatRoom effect that logs setup and cleanup and leaves exactly one active subscription under StrictMode.",
        "تستطيع كتابة أثر ChatRoom يسجّل الإعداد والتنظيف ويترك اشتراكاً واحداً نشطاً تحت StrictMode.",
      ),
      bi(
        "You can refactor a naive search effect into one that ignores stale responses and aborts obsolete requests.",
        "تستطيع إعادة هيكلة أثر بحث ساذج إلى أثر يتجاهل الاستجابات القديمة ويلغي الطلبات المتقادمة.",
      ),
      bi(
        "You can keep effect callbacks synchronous while running async work safely inside them.",
        "تستطيع إبقاء دوال رجوع الآثار متزامنة مع تشغيل العمل غير المتزامن بأمان بداخلها.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Effects connect React to the world outside the component tree. React runs the effect after the render commits, runs its cleanup before the next execution when dependencies change and runs cleanup again when the component unmounts. Cleanup is the other half of every external operation: it stops subscriptions, clears timers, removes listeners and cancels or ignores obsolete requests.`,
      `تربط الآثار React بالعالم خارج شجرة المكوّنات. يشغّل React الأثر بعد تثبيت العرض ويشغّل تنظيفه قبل التنفيذ التالي عند تغير المعطيات ثم يشغّل التنظيف مجدداً عند إزالة المكوّن. والتنظيف هو النصف الآخر لكل عملية خارجية فهو يوقف الاشتراكات ويمسح المؤقتات ويزيل المستمعات ويلغي الطلبات القديمة أو يتجاهلها.`,
    ),
    sections: [
      {
        id: "effect-lifecycle",
        heading: bi("Every effect runs setup, cleanup and setup again", "كل أثر يشغّل الإعداد والتنظيف والإعداد مجدداً"),
        body: [
          bi(
            `An effect callback runs after React commits the render to the screen. The dependency array controls when React re-runs it: an empty array [] runs setup after mount and cleanup on unmount; [roomId] runs setup after mount and again whenever roomId changes. Before running the new setup for changed dependencies, React runs the cleanup returned by the previous setup, so the old subscription is removed before the new one is created. On unmount React runs the cleanup one last time.`,
            `تعمل دالة رجوع الأثر بعد أن يثبّت React العرض على الشاشة. وتتحكم مصفوفة المعطيات في متى يعيد React تشغيله: المصفوفة الفارغة [] تشغّل الإعداد بعد التركيب والتنظيف عند الإزالة و[roomId] تشغّل الإعداد بعد التركيب ومجدداً عند تغير roomId. وقبل تشغيل الإعداد الجديد للمعطيات المتغيرة يشغّل React التنظيف المعاد من الإعداد السابق فتُزال الاشتراك القديم قبل إنشاء الجديد. وعند الإزالة يشغّل React التنظيف مرة أخيرة.`,
          ),
          bi(
            `In development StrictMode adds a diagnostic cycle: it runs setup, then cleanup, then setup again even for an empty dependency array. If cleanup is balanced, the final state is still one subscription. If setup forgets to return cleanup, StrictMode runs setup twice and leaves two live subscriptions. Cleanup should be idempotent and should capture the values from its own setup, so the cleanup for room A unsubscribes room A even if props already changed to room B.`,
            `في التطوير يضيف StrictMode دورة تشخيصية: يشغّل الإعداد ثم التنظيف ثم الإعداد مجدداً حتى مع مصفوفة معطيات فارغة. فإذا كان التنظيف متوازناً بقيت الحالة النهائية اشتراكاً واحداً. وإذا نسي الإعداد إعادة التنظيف شغّل StrictMode الإعداد مرتين وترك اشتراكين حيين. وينبغي أن يكون التنظيف متماثلاً ويجب أن يلتقط القيم من إعداده الخاص ليلغي تنظيف الغرفة A اشتراك الغرفة A حتى لو تغيرت الخصائص إلى الغرفة B.`,
          ),
        ],
        code: [
          {
            label: "ChatRoom effect with balanced subscription cleanup",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

function subscribeToRoom(
  roomId: string,
  onMessage: (text: string) => void,
): () => void {
  console.log("setup: subscribe", roomId);
  onMessage("Connected to " + roomId);
  return () => console.log("cleanup: unsubscribe", roomId);
}

export function ChatRoom({ roomId }: { roomId: string }) {
  const [lastMessage, setLastMessage] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToRoom(roomId, setLastMessage);
    return () => unsubscribe();
  }, [roomId]);

  return <Text>{lastMessage}</Text>;
}
// Mount "general": setup: subscribe general
// Change to "random":
//   cleanup: unsubscribe general
//   setup: subscribe random
// Unmount: cleanup: unsubscribe random
// StrictMode dev mount adds an extra cleanup + setup but ends with one active subscription.`,
          },
        ],
        terms: [
          {
            term: "Cleanup function",
            definition: bi(
              "The function returned from an effect callback that undoes its setup before the next run and on unmount.",
              "الدالة المعادة من دالة رجوع الأثر والتي تلغي إعداده قبل التشغيل التالي وعند الإزالة.",
            ),
          },
          {
            term: "Dependency array",
            definition: bi(
              "The second argument to useEffect listing the reactive values the effect reads; React re-runs the effect when one changes.",
              "المعطى الثاني لـ useEffect الذي يسرد القيم التفاعلية التي يقرأها الأثر ويعيد React تشغيل الأثر عند تغير أحدها.",
            ),
          },
          {
            term: "Synchronization",
            definition: bi(
              "Keeping an external system such as a subscription or network connection in step with component props and state.",
              "إبقاء نظام خارجي مثل اشتراك أو اتصال شبكة متوافقاً مع خصائص المكوّن وحالته.",
            ),
          },
        ],
      },
      {
        id: "resources-and-timers",
        heading: bi("Clean up subscriptions, timers and listeners symmetrically", "نظّف الاشتراكات والمؤقتات والمستمعات بشكل متماثل"),
        body: [
          bi(
            `Every resource created in setup needs a matching release in cleanup. A subscription returns an unsubscribe function; setInterval and setTimeout return handles cleared with clearInterval and clearTimeout; addEventListener is paired with removeEventListener using the same handler reference. If setup opens a WebSocket, cleanup closes it. If setup registers a callback, cleanup unregisters the exact same callback rather than a new inline arrow that removeEventListener cannot match.`,
            `كل مورد يُنشأ في الإعداد يحتاج إلى تحرير مطابق في التنظيف. فيعيد الاشتراك دالة إلغاء ويُعيد setInterval وsetTimeout مقابض تُمسح بـ clearInterval وclearTimeout ويُقرن addEventListener بـ removeEventListener بالمرجع نفسه للدالة. وإذا فتح الإعداد WebSocket أغلقه التنظيف. وإذا سجّل الإعداد دالة رجوع ألغى التنظيف الدالة نفسها لا سهماً مضمّناً جديداً لا يستطيع removeEventListener مطابقته.`,
          ),
          bi(
            `Cleanup should be safe to call even if the resource is already gone and should not depend on state that may have changed. Store mutable handles in local variables inside the effect. Avoid starting timers or listeners in render; start them in useEffect and stop them in cleanup. If an effect depends on a value that changes on every render, such as an inline object or function, the effect will re-run constantly; keep dependencies to primitives or stable references.`,
            `ينبغي أن يكون استدعاء التنظيف آمناً حتى لو كان المورد قد اختفى وأن لا يعتمد على حالة ربما تغيرت. وخزّن المقابض المتغيرة في متغيرات محلية داخل الأثر. وتجنّب بدء المؤقتات أو المستمعات في العرض وابدأها في useEffect وأوقفها في التنظيف. وإذا اعتمد الأثر على قيمة تتغير في كل عرض مثل كائن أو دالة مضمّنة فسيعمل الأثر باستمرار لذا أبقِ المعطيات أولية أو مراجع مستقرة.`,
          ),
        ],
        code: [
          {
            label: "A timer effect that clears its interval",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function SecondsTicker({ intervalMs }: { intervalMs: number }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((value) => value + 1);
    }, intervalMs);

    return () => {
      clearInterval(id);
    };
  }, [intervalMs]);

  return <Text>{seconds} seconds</Text>;
}
// Changing intervalMs clears the previous interval and starts a new one.
// Unmounting clears the interval, so no state updates happen after unmount.`,
          },
        ],
        table: {
          caption: bi(
            "Resources and their matching cleanup",
            "الموارد وتنظيفها المطابق",
          ),
          headers: [
            bi("Setup", "الإعداد"),
            bi("Cleanup", "التنظيف"),
          ],
          rows: [
            [bi("subscribeToRoom(roomId, handler)", "subscribeToRoom(roomId, handler)"), bi("call the returned unsubscribe function", "استدعِ دالة إلغاء الاشتراك المعادة")],
            [bi("setInterval(callback, ms)", "setInterval(callback, ms)"), bi("clearInterval(id)", "clearInterval(id)")],
            [bi("addEventListener(type, handler)", "addEventListener(type, handler)"), bi("removeEventListener(type, handler)", "removeEventListener(type, handler)")],
            [bi("new WebSocket(url)", "new WebSocket(url)"), bi("socket.close()", "socket.close()")],
            [bi("AbortController + fetch(url, { signal })", "AbortController + fetch(url, { signal })"), bi("controller.abort()", "controller.abort()")],
          ],
        },
        terms: [
          {
            term: "Resource leak",
            definition: bi(
              "A subscription, timer or listener that stays active after its component no longer needs it.",
              "اشتراك أو مؤقت أو مستمع يبقى نشطاً بعد ألا يحتاجه مكوّنه.",
            ),
          },
          {
            term: "Idempotent cleanup",
            definition: bi(
              "Cleanup that can run multiple times safely, for example during StrictMode's extra cycle, and leaves no duplicate resource.",
              "تنظيف يمكن تشغيله عدة مرات بأمان مثلاً أثناء الدورة الإضافية في StrictMode ولا يترك مورداً مكرراً.",
            ),
          },
        ],
      },
      {
        id: "race-conditions",
        heading: bi("Ignore obsolete responses so stale data cannot win", "تجاهل الاستجابات القديمة كي لا تفوز البيانات المتقادمة"),
        body: [
          bi(
            `A race condition happens when two async operations can finish in an order different from the order they started. The user types te, then tea quickly. The request for te takes 320 ms and the request for tea takes 80 ms. Results for tea appear at 80 ms, then the older te response resolves at 320 ms and calls setResult, overwriting the screen with stale data that no longer matches the input.`,
            `يحدث شرط التسابق عندما يمكن أن تنتهي عمليتان غير متزامنتين بترتيب مختلف عن ترتيب بدئهما. فيكتب المستخدم te ثم tea بسرعة. ويستغرق طلب te نحو 320 مللي ثانية وطلب tea نحو 80 مللي ثانية. فتظهر نتائج tea عند 80 مللي ثانية ثم يحل رد te الأقدم عند 320 مللي ثانية ويستدعي setResult فيستبدل الشاشة ببيانات قديمة لا تطابق المدخل.`,
          ),
          bi(
            `Each effect run can create a local ignore flag: let ignore = false at the start, check if (!ignore) before setState, and in the returned cleanup set ignore = true. When dependencies change React runs cleanup before starting the next effect, so the previous request's closure sees ignore true and skips its late update. This pattern works with any promise, including APIs that do not support cancellation, and also prevents updates after unmount.`,
            `يمكن لكل تشغيل أثر إنشاء علم تجاهل محلي: let ignore = false في البداية ثم افحص if (!ignore) قبل setState وفي التنظيف المعاد اضبط ignore = true. وعندما تتغير المعطيات يشغّل React التنظيف قبل بدء الأثر التالي فيرى إغلاق الطلب السابق أن ignore مساوية true ويتخطى تحديثه المتأخر. وتعمل هذه العادة مع أي وعد بما فيه واجهات لا تدعم الإلغاء كما تمنع التحديثات بعد الإزالة.`,
          ),
        ],
        code: [
          {
            label: "Search effect that ignores stale responses",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

function fakeSearch(query: string): Promise<string> {
  const delay = query === "te" ? 320 : 80;
  return new Promise((resolve) => {
    setTimeout(() => resolve("Results for " + query), delay);
  });
}

export function SearchResults({ query }: { query: string }) {
  const [result, setResult] = useState("Type a query");

  useEffect(() => {
    if (query.trim() === "") {
      setResult("Type a query");
      return;
    }

    let ignore = false;
    fakeSearch(query).then((text) => {
      if (!ignore) setResult(text);
    });

    return () => {
      ignore = true;
    };
  }, [query]);

  return <Text>{result}</Text>;
}
// Query "te" starts a slow request. Before it finishes, query becomes "tea":
// cleanup sets the first request's ignore = true, so its late "Results for te"
// is skipped. The screen stays on "Results for tea".`,
          },
        ],
        terms: [
          {
            term: "Race condition",
            definition: bi(
              "A bug where the final state depends on the unpredictable completion order of concurrent async work.",
              "خطأ تعتمد فيه الحالة النهائية على ترتيب اكتمال العمل غير المتزامن المتوازي غير المتوقع.",
            ),
          },
          {
            term: "Stale response",
            definition: bi(
              "A response from an earlier request that arrives after a newer request has already updated the state.",
              "استجابة لطلب أقدم تصل بعد أن حدّث طلب أحدث الحالة بالفعل.",
            ),
          },
          {
            term: "Ignore flag",
            definition: bi(
              "A local boolean set to true by effect cleanup so a superseded async callback skips its state update.",
              "قيمة منطقية محلية يضبطها تنظيف الأثر على true فتتخطى دالة الاستدعاء القديمة تحديث الحالة.",
            ),
          },
        ],
      },
      {
        id: "abort-controller",
        heading: bi("AbortController plus an ignore flag for async effects", "AbortController مع علم تجاهل للآثار غير المتزامنة"),
        body: [
          bi(
            `An effect callback must return either nothing or a cleanup function, not a Promise. Writing useEffect(async () => { ... }, [query]) is a type error and React would ignore the returned Promise instead of treating it as cleanup. Create an AbortController at the start of the effect, define an async function inside it, call the async function with void load(), and return a cleanup that sets ignore = true and calls controller.abort().`,
            `يجب أن تعيد دالة رجوع الأثر لا شيئاً أو دالة تنظيف لا Promise. فكتابة useEffect(async () => { ... }, [query]) خطأ نوعي وسيتجاهل React الـ Promise المعاد بدلاً من معاملته كتنظيف. أنشئ AbortController في بداية الأثر وعرّف دالة غير متزامنة داخله واستدعها بـ void load() وأعد تنظيفاً يضبط ignore = true ويستدعي controller.abort().`,
          ),
          bi(
            `fetch accepts a signal option and rejects with an AbortError when the controller aborts. Not every API respects an AbortSignal, so combine abort with the ignore flag: abort stops network work where supported, and the flag prevents any late setState that slips through. Create a fresh AbortController inside each effect run, never at module scope, because one shared controller would abort the next request too. Also ignore AbortError in catch so a canceled request never displays an error message.`,
            `تقبل fetch خيار signal وترفض بخطأ AbortError عندما يلغي المتحكم الطلب. ولا تحترم كل واجهة AbortSignal لذا اجمع الإلغاء مع علم التجاهل: يوقف الإلغاء عمل الشبكة حيث يُدعم ويمنع العلم أي setState متأخر يتسلل. وأنشئ AbortController جديداً داخل كل تشغيل أثر لا في نطاق الوحدة لأن المتحكم المشترك سيلغي الطلب التالي أيضاً. وتجاهل AbortError في catch كي لا تعرض طلب ملغى رسالة خطأ.`,
          ),
        ],
        code: [
          {
            label: "Abortable effect with an async inner function",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function SearchPanel({ query }: { query: string }) {
  const [result, setResult] = useState("Type a query");
  const [error, setError] = useState("");

  useEffect(() => {
    if (query.trim() === "") {
      setResult("Type a query");
      setError("");
      return;
    }

    let ignore = false;
    const controller = new AbortController();

    async function load(): Promise<void> {
      try {
        const response = await fetch(
          "https://api.example.test/search?q=" + encodeURIComponent(query),
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("HTTP " + response.status);
        const text = await response.text();
        if (!ignore) {
          setResult(text);
          setError("");
        }
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        if (!ignore) {
          setError(caught instanceof Error ? caught.message : "Request failed");
        }
      }
    }

    void load();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [query]);

  return <Text>{error ? "Error: " + error : result}</Text>;
}
// Changing query aborts the old request and ignores any late response.
// Unmounting also aborts and ignores, so no setState runs after unmount.`,
          },
        ],
        terms: [
          {
            term: "AbortController",
            definition: bi(
              "A browser and React Native API whose signal can be passed to fetch so cleanup can cancel an in-flight request.",
              "واجهة في المتصفح وReact Native يمكن تمرير إشارتها إلى fetch ليتمكن التنظيف من إلغاء طلب جارٍ.",
            ),
          },
          {
            term: "AbortError",
            definition: bi(
              "The error name produced when an aborted fetch rejects; it usually means cancellation, not a failure to show users.",
              "اسم الخطأ الناتج عندما يُرفض fetch ملغى ويعني عادةً الإلغاء لا فشلاً يجب عرضه للمستخدمين.",
            ),
          },
          {
            term: "Async effect wrapper",
            definition: bi(
              "Declaring an async function inside the effect callback, calling it immediately and returning a synchronous cleanup function.",
              "تعريف دالة غير متزامنة داخل دالة رجوع الأثر واستدعاؤها فوراً وإعادة دالة تنظيف متزامنة.",
            ),
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Cleanup also covers unmount", "يشمل التنظيف الإزالة أيضاً"),
          body: bi(
            "React runs effect cleanup when the component unmounts. An ignore flag prevents late promises from calling setState after unmount, and aborting or unsubscribing stops network and listener work that is no longer needed.",
            "يشغّل React تنظيف الأثر عند إزالة المكوّن. ويمنع علم التجاهل الوعود المتأخرة من استدعاء setState بعد الإزالة كما يوقف الإلغاء أو إلغاء الاشتراك عمل الشبكة والمستمعات الذي لم يعد مطلوباً.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("Rental equipment and numbered tickets", "معدات مستأجرة وتذاكر مرقمة"),
      body: bi(
        `An effect is a rental counter: every setup rents a subscription, timer or listener and cleanup must return it before renting the next one or leaving the building. StrictMode is the inspector who asks you to rent, return and rent again to prove nothing was pocketed. For async requests, imagine a numbered ticket: when a newer request is sent, cleanup moves the old ticket to the expired pile, so when the slow courier arrives with results for the old ticket, the flag says the ticket is expired and the result is ignored. AbortController calls the courier to cancel the trip, while the ignore flag still guards the door.`,
        `الأثر مكتب تأجير: كل إعداد يستأجر اشتراكاً أو مؤقتاً أو مستمعاً ويجب أن يعيده التنظيف قبل استئجار التالي أو مغادرة المبنى. وStrictMode مفتش يطلب منك التأجير والإرجاع والتأجير مجدداً لإثبات عدم الاحتفاظ بشيء. وللطلبات غير المتزامنة تخيل تذكرة مرقمة: فعند إرسال طلب أحدث ينقل التنظيف التذكرة القديمة إلى كومة المنتهية فيقول العلم إنها منتهية ويتجاهل النتيجة عندما يصل حاملها البطيء. وAbortController يتصل بحامل الطلب لإلغاء الرحلة بينما يظل علم التجاهل يحرس الباب.`,
      ),
    },
    check: {
      prompt: bi(
        "Which change prevents a stale search response from overwriting newer results?",
        "أي تغيير يمنع استجابة بحث قديمة من استبدال النتائج الأحدث؟",
      ),
      options: [
        {
          text: bi(
            "Set an ignore flag to true in effect cleanup and skip setState when ignored, optionally aborting the request too.",
            "اضبط علم تجاهل على true في تنظيف الأثر وتخطَّ setState عند التجاهل مع إمكانية إلغاء الطلب أيضاً.",
          ),
          correct: true,
          feedback: bi(
            "Correct. Cleanup runs before the next effect, so the superseded request's ignore flag is true when its promise resolves.",
            "صحيح. يعمل التنظيف قبل الأثر التالي فيكون علم تجاهل الطلب المتقادم true عند حل وعده.",
          ),
        },
        {
          text: bi(
            "Remove the dependency array so the effect runs after every render.",
            "احذف مصفوفة المعطيات ليعمل الأثر بعد كل عرض.",
          ),
          feedback: bi(
            "Incorrect. Running on every render starts even more overlapping requests and still lets old ones resolve late.",
            "غير صحيح. التشغيل في كل عرض يبدأ طلبات متداخلة أكثر ويظل يسمح للطلبات القديمة بالحل متأخرة.",
          ),
        },
        {
          text: bi(
            "Make the effect callback async so React waits for it before rendering.",
            "اجعل دالة رجوع الأثر غير متزامنة ليتظرها React قبل العرض.",
          ),
          feedback: bi(
            "Incorrect. Effects cannot return a Promise as cleanup and React does not wait for async work to finish before rendering.",
            "غير صحيح. لا يمكن للآثار إعادة Promise كتنظيف ولا ينتظر React انتهاء العمل غير المتزامن قبل العرض.",
          ),
        },
        {
          text: bi(
            "Store the last result in a module-level variable instead of state.",
            "خزّن آخر نتيجة في متغير على مستوى الوحدة بدلاً من الحالة.",
          ),
          feedback: bi(
            "Incorrect. Module variables do not trigger renders and still get overwritten by late responses.",
            "غير صحيح. لا تُطلق متغيرات الوحدة عروضاً وما زالت تُستبدل بالاستجابات المتأخرة.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Effect cleanup & race lab on the right to switch rooms with and without cleanup and to run guarded and naive search races. Then create the four files below in your Expo project or scratch folder and type-check each with npx tsc --noEmit --strict --jsx react-jsx.",
      "استخدم مختبر تنظيف الآثار والتسابق على اليمين لتبديل الغرف مع التنظيف وبدونه ولتشغيل سباقي البحث المحمي والساذج. ثم أنشئ الملفات الأربعة أدناه في مشروع Expo أو مجلد تجريبي وافحص كلاً منها بـ npx tsc --noEmit --strict --jsx react-jsx.",
    ),
    steps: [
      {
        id: "chat-room-step",
        title: bi("Subscribe to a room and clean up on every change", "اشترك في غرفة ونظّف عند كل تغيير"),
        goal: bi(
          "Write a ChatRoom effect that subscribes on mount and room change, unsubscribes in cleanup and logs setup and cleanup under StrictMode.",
          "اكتب أثر ChatRoom يشترك عند التركيب وتغير الغرفة ويلغي الاشتراك في التنظيف ويسجّل الإعداد والتنظيف تحت StrictMode.",
        ),
        explanation: [
          bi(
            "Create ChatRoom.tsx with subscribeToRoom returning an unsubscribe function that logs cleanup. ChatRoom calls subscribeToRoom inside useEffect([roomId]) and returns the unsubscribe. App renders a button to switch between general and random inside StrictMode. Type-check, run in development and compare the console logs for mount, room change and unmount.",
            "أنشئ ChatRoom.tsx فيه subscribeToRoom تعيد دالة إلغاء اشتراك تسجّل التنظيف. ويستدعي ChatRoom الدالة داخل useEffect([roomId]) ويعيد دالة الإلغاء. ويعرض App زراً للتبديل بين general وrandom داخل StrictMode. وافحص وشغّل في التطوير وقارن سجلات الطرفية للتركيب وتغير الغرفة والإزالة.",
          ),
        ],
        code: [
          {
            label: "ChatRoom.tsx",
            language: "tsx",
            code: `import { StrictMode, useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function subscribeToRoom(
  roomId: string,
  onMessage: (text: string) => void,
): () => void {
  console.log("setup: subscribe", roomId);
  onMessage("Connected to " + roomId);
  return () => console.log("cleanup: unsubscribe", roomId);
}

export function ChatRoom({ roomId }: { roomId: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToRoom(roomId, setMessage);
    return () => unsubscribe();
  }, [roomId]);

  return <Text>{message}</Text>;
}

export function App() {
  const [roomId, setRoomId] = useState("general");
  return (
    <StrictMode>
      <View>
        <ChatRoom roomId={roomId} />
        <Pressable
          onPress={() => setRoomId(roomId === "general" ? "random" : "general")}
        >
          <Text>Switch room</Text>
        </Pressable>
      </View>
    </StrictMode>
  );
}
// Dev mount "general": setup general, cleanup general, setup general
// Switch to "random": cleanup general, setup random
// Unmount: cleanup random`,
          },
        ],
        expected: bi(
          "The strict check passes. On a development mount StrictMode logs setup general, cleanup general and setup general, and the screen shows Connected to general. Pressing Switch room logs cleanup general then setup random and shows Connected to random; unmounting logs cleanup random.",
          "يمر الفحص الصارم. وعند التركيب في التطوير يسجّل StrictMode القيم setup general وcleanup general وsetup general وتعرض الشاشة Connected to general. والضغط على Switch room يسجّل cleanup general ثم setup random ويعرض Connected to random والإزالة تسجّل cleanup random.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx ChatRoom.tsx, open the app in development, switch rooms and check that every setup line has a matching cleanup before the next setup and on unmount.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx ChatRoom.tsx وافتح التطبيق في التطوير وبدّل الغرف وتأكد من وجود سطر تنظيف مطابق لكل إعداد قبيل الإعداد التالي وعند الإزالة.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "StrictMode logs setup twice with no cleanup and room changes create extra subscriptions.",
              "يسجّل StrictMode الإعداد مرتين دون تنظيف وتنشئ تغييرات الغرفة اشتراكات إضافية.",
            ),
            fix: bi(
              "Return the unsubscribe function from the effect callback: return () => unsubscribe(). Do not only call subscribe.",
              "أعد دالة إلغاء الاشتراك من دالة رجوع الأثر: return () => unsubscribe(). ولا تستدعِ subscribe فقط.",
            ),
          },
        ],
      },
      {
        id: "naive-search-step",
        title: bi("Reproduce a stale search response", "أعد إنتاج استجابة بحث قديمة"),
        goal: bi(
          "Show how a slow earlier search overwrites a newer fast result when the effect does not ignore obsolete responses.",
          "أظهر كيف يستبدل بحث أبطأ سابق نتيجة أحدث أسرع عندما لا يتجاهل الأثر الاستجابات المتقادمة.",
        ),
        explanation: [
          bi(
            "Create NaiveSearch.tsx with fakeSearch(query) that resolves after 320 ms for te and 80 ms for tea. NaiveSearch calls fakeSearch(query).then(setResult) inside useEffect([query]) with no ignore flag or cleanup. Add buttons to set query to te and then to tea quickly; the screen first shows Results for tea and later flips to Results for te from the older request. Record the observed log and limitation.",
            "أنشئ NaiveSearch.tsx فيه fakeSearch(query) تحل بعد 320 مللي ثانية لـ te و80 مللي ثانية لـ tea. وتستدعي NaiveSearch الدالة fakeSearch(query).then(setResult) داخل useEffect([query]) بلا علم تجاهل أو تنظيف. وأضف زرين لضبط query على te ثم على tea بسرعة فتعرض الشاشة أولاً Results for tea ثم تنقلب لاحقاً إلى Results for te من الطلب الأقدم. وسجّل الملاحظة والقيد.",
          ),
        ],
        code: [
          {
            label: "NaiveSearch.tsx (stale response wins)",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function fakeSearch(query: string): Promise<string> {
  const delay = query === "te" ? 320 : 80;
  return new Promise((resolve) => {
    setTimeout(() => resolve("Results for " + query), delay);
  });
}

export function NaiveSearch() {
  const [query, setQuery] = useState("te");
  const [result, setResult] = useState("Results for te");

  useEffect(() => {
    fakeSearch(query).then((text) => setResult(text));
  }, [query]);

  return (
    <View>
      <Text>{result}</Text>
      <Pressable onPress={() => setQuery("te")}><Text>Search te (slow)</Text></Pressable>
      <Pressable onPress={() => setQuery("tea")}><Text>Search tea (fast)</Text></Pressable>
    </View>
  );
}
// Tap "Search tea (fast)" right after launch or after "Search te (slow)":
// 80 ms: "Results for tea" appears.
// 320 ms: the earlier request resolves and overwrites with "Results for te".`,
          },
        ],
        expected: bi(
          "Strict checking passes. Starting with te then tapping Search tea (fast) shows Results for tea at about 80 ms, then flips to Results for te at about 320 ms when the older promise resolves. The final screen no longer matches the latest query and there is no cleanup to stop it.",
          "يمر الفحص الصارم. والبدء بـ te ثم الضغط على Search tea (fast) يعرض Results for tea عند نحو 80 مللي ثانية ثم ينقلب إلى Results for te عند نحو 320 مللي ثانية عندما يحل الوعد الأقدم. فلم تعد الشاشة النهائية تطابق أحدث استعلام ولا يوجد تنظيف يوقفه.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx NaiveSearch.tsx, render it, tap Search tea (fast) quickly and watch the text flip back. Record this stale overwrite as your failure case.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx NaiveSearch.tsx واعرضه واضغط Search tea (fast) سريعاً وراقب النص ينقلب عائداً. وسجّل هذا الاستبدال المتقادم كحالة فشلك.",
        ),
      },
      {
        id: "ignore-flag-step",
        title: bi("Fix the search race with an ignore flag", "أصلح تسابق البحث بعلم تجاهل"),
        goal: bi(
          "Add a local ignore flag and cleanup so the earlier request cannot overwrite the newer result.",
          "أضف علم تجاهل محلياً وتنظيفاً كي لا يستطيع الطلب الأقدم استبدال النتيجة الأحدث.",
        ),
        explanation: [
          bi(
            "Create FixedSearch.tsx from NaiveSearch. Inside useEffect declare let ignore = false, call fakeSearch(query).then((text) => { if (!ignore) setResult(text); }) and return () => { ignore = true; }. Tap Search te then Search tea quickly: Results for tea appears at 80 ms and stays even after the old request resolves at 320 ms. Confirm cleanup runs before each re-run by logging ignore = true.",
            "أنشئ FixedSearch.tsx من NaiveSearch. وداخل useEffect أعلن let ignore = false واستدعِ fakeSearch(query).then((text) => { if (!ignore) setResult(text); }) وأعد () => { ignore = true; }. واضغط Search te ثم Search tea بسرعة فتظهر Results for tea عند 80 مللي ثانية وتبقى حتى بعد حل الطلب القديم عند 320 مللي ثانية. وتأكد من عمل التنظيف قبل كل إعادة تشغيل بتسجيل ignore = true.",
          ),
        ],
        code: [
          {
            label: "FixedSearch.tsx",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function fakeSearch(query: string): Promise<string> {
  const delay = query === "te" ? 320 : 80;
  return new Promise((resolve) => {
    setTimeout(() => resolve("Results for " + query), delay);
  });
}

export function FixedSearch() {
  const [query, setQuery] = useState("te");
  const [result, setResult] = useState("Results for te");

  useEffect(() => {
    let ignore = false;
    fakeSearch(query).then((text) => {
      if (!ignore) setResult(text);
    });
    return () => {
      ignore = true;
      console.log("cleanup: ignore results for", query);
    };
  }, [query]);

  return (
    <View>
      <Text>{result}</Text>
      <Pressable onPress={() => setQuery("te")}><Text>Search te (slow)</Text></Pressable>
      <Pressable onPress={() => setQuery("tea")}><Text>Search tea (fast)</Text></Pressable>
    </View>
  );
}
// Tap Search tea (fast): cleanup logs ignore for te.
// 80 ms: "Results for tea" appears.
// 320 ms: old "te" request resolves but ignore is true, so the text stays.`,
          },
        ],
        expected: bi(
          "The strict check passes. Switching from te to tea logs cleanup: ignore results for te. Results for tea appears at about 80 ms and remains after the old request resolves at 320 ms, because the ignored callback skips setResult. Returning to te works symmetrically.",
          "يمر الفحص الصارم. والتبديل من te إلى tea يسجّل cleanup: ignore results for te. وتظهر Results for tea عند نحو 80 مللي ثانية وتبقى بعد حل الطلب القديم عند 320 مللي ثانية لأن دالة الاستدعاء المتجاهلة تتخطى setResult. والعودة إلى te تعمل بالتناظر.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx FixedSearch.tsx, switch queries quickly several times and confirm the final text always matches the last query and cleanup logs appear before each new request.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx FixedSearch.tsx وبدّل الاستعلامات بسرعة عدة مرات وتأكد من مطابقة النص النهائي لآخر استعلام دائماً ومن ظهور سجلات التنظيف قبل كل طلب جديد.",
        ),
      },
      {
        id: "abort-step",
        title: bi("Add AbortController inside the effect", "أضف AbortController داخل الأثر"),
        goal: bi(
          "Make an async effect abortable with an inner async function, an ignore flag and AbortError handling.",
          "اجعل أثراً غير متزامن قابلاً للإلغاء بدالة داخلية غير متزامنة وعلم تجاهل ومعالجة AbortError.",
        ),
        explanation: [
          bi(
            "Create AbortableSearch.tsx with SearchPanel({ query }) using fetch to a placeholder URL. Create let ignore = false and const controller = new AbortController() inside the effect, define async function load() inside the effect, call void load(), and return cleanup that sets ignore = true and calls controller.abort(). In catch, return early for AbortError and set error only when !ignore. Document the limitation that some APIs ignore AbortSignal so the ignore flag remains necessary.",
            "أنشئ AbortableSearch.tsx فيه SearchPanel({ query }) يستخدم fetch إلى عنوان مؤقت. وأنشئ let ignore = false وconst controller = new AbortController() داخل الأثر وعرّف async function load() داخله واستدعِ void load() وأعد تنظيفاً يضبط ignore = true ويستدعي controller.abort(). وفي catch اعُد مبكراً عند AbortError واضبط error فقط عندما تكون ignore خاطئة. ووثّق قيد أن بعض الواجهات تتجاهل AbortSignal لذا يبقى علم التجاهل ضرورياً.",
          ),
        ],
        code: [
          {
            label: "AbortableSearch.tsx",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function SearchPanel({ query }: { query: string }) {
  const [result, setResult] = useState("Type a query");
  const [error, setError] = useState("");

  useEffect(() => {
    if (query.trim() === "") {
      setResult("Type a query");
      setError("");
      return;
    }

    let ignore = false;
    const controller = new AbortController();

    async function load(): Promise<void> {
      try {
        const response = await fetch(
          "https://api.example.test/search?q=" + encodeURIComponent(query),
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("HTTP " + response.status);
        const text = await response.text();
        if (!ignore) {
          setResult(text);
          setError("");
        }
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        if (!ignore) {
          setError(caught instanceof Error ? caught.message : "Request failed");
        }
      }
    }

    void load();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [query]);

  return <Text>{error ? "Error: " + error : result}</Text>;
}
// Changing query or unmounting runs cleanup: ignore = true and controller.abort().
// The old request rejects with AbortError and returns without showing an error.`,
          },
        ],
        expected: bi(
          "Strict checking passes. While query changes quickly, the first request is aborted, the old callback returns early on AbortError and the screen shows only the newest successful result. Unmounting aborts any pending request and no state update runs afterward. Blank query shows Type a query and clears any previous error.",
          "يمر الفحص الصارم. وأثناء تغير query بسرعة يُلغى الطلب الأول وتعود دالة الاستدعاء القديمة مبكراً عند AbortError وتعرض الشاشة أحدث نتيجة ناجحة فقط. والإزالة تلغي أي طلب معلق ولا يعمل أي تحديث حالة بعدها. والاستعلام الفارغ يعرض Type a query ويمسح أي خطأ سابق.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx AbortableSearch.tsx, render it with a query prop or a test harness in development, change query quickly and confirm only the latest result is displayed with no error shown for aborted requests.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx AbortableSearch.tsx واعرضه بخاصية query أو أداة اختبار في التطوير وغيّر query بسرعة وتأكد من عرض أحدث نتيجة فقط دون ظهور خطأ للطلبات الملغاة.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2345: Argument of type '() => Promise<void>' is not assignable to parameter of type 'EffectCallback'.",
              "الخطأ TS2345: المعطى من النوع '() => Promise<void>' غير قابل للإسناد إلى المعطى من النوع 'EffectCallback'.",
            ),
            fix: bi(
              "Do not mark the effect callback async. Define an async function inside it, call it with void load() and return a synchronous cleanup that aborts or ignores.",
              "لا تجعل دالة رجوع الأثر غير متزامنة. عرّف دالة غير متزامنة بداخلها واستدعها بـ void load() وأعد تنظيفاً متزامناً يلغي الطلب أو يتجاهله.",
            ),
          },
        ],
      },
    ],
    finalResult: bi(
      "You can return balanced cleanup functions from effects, clear subscriptions and timers on dependency changes and unmount, and defend async effects against stale responses with an ignore flag, a per-run AbortController and proper AbortError handling.",
      "تستطيع إعادة دوال تنظيف متوازنة من الآثار ومسح الاشتراكات والمؤقتات عند تغير المعطيات والإزالة والدفاع عن الآثار غير المتزامنة ضد الاستجابات القديمة بعلم تجاهل وAbortController لكل تشغيل ومعالجة صحيحة لـ AbortError.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes leak subscriptions and timers, return the wrong thing from async effects or let old requests overwrite newer state.",
      "تسرّب هذه الأخطاء الاشتراكات والمؤقتات أو تعيد الشيء الخاطئ من الآثار غير المتزامنة أو تترك الطلبات القديمة تستبدل الحالة الأحدث.",
    ),
    items: [
      {
        id: "no-cleanup-timer",
        title: bi("Starting a timer or subscription without returning cleanup", "بدء مؤقت أو اشتراك دون إعادة تنظيف"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function Poller({ roomId }: { roomId: string }) {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setTicks((value) => value + 1);
      console.log("poll", roomId);
    }, 1000);
  }, [roomId]);

  return <Text>{ticks} ticks in {roomId}</Text>;
}
// No cleanup: StrictMode starts two intervals, changing roomId starts another
// while the old one keeps polling, and unmount leaves intervals running.`,
        },
        why: bi(
          "The interval id is discarded and nothing clears it. StrictMode's extra setup creates a second interval immediately, every room change adds another and even after unmount the callbacks keep calling setTicks on a removed component. The screen counts too fast and the app wastes battery.",
          "يُهمل معرّف المؤقت ولا شيء يمسحه. ويُنشئ إعداد StrictMode الإضافي مؤقتاً ثانياً فوراً وتضيف كل غرفة جديدة آخر ويظل الإغلاق يستدعي setTicks على مكوّن مُزال حتى بعد الإزالة فتعدّ الشاشة بسرعة أكبر ويهدر التطبيق البطارية.",
        ),
        error: "StrictMode starts two intervals and room changes accumulate more running timers.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function Poller({ roomId }: { roomId: string }) {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTicks((value) => value + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [roomId]);

  return <Text>{ticks} ticks in {roomId}</Text>;
}
// StrictMode creates, clears and recreates one interval: exactly one runs.
// Changing roomId and unmounting clear the previous interval.`,
        },
        fixExplanation: bi(
          "Capture the interval id in a local const and return a cleanup that calls clearInterval(id). Setup and cleanup stay balanced on every dependency change and unmount.",
          "التقط معرّف المؤقت في ثابت محلي وأعد تنظيفاً يستدعي clearInterval(id). فيبقى الإعداد والتنظيف متوازنين في كل تغير معطيات وإزالة.",
        ),
      },
      {
        id: "async-effect-callback",
        title: bi("Passing an async function directly to useEffect", "تمرير دالة غير متزامنة مباشرةً إلى useEffect"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

async function loadCount(): Promise<number> {
  return 42;
}

export function Counter() {
  const [count, setCount] = useState(0);

  useEffect(async () => {
    const value = await loadCount();
    setCount(value);
  }, []);

  return <Text>{count}</Text>;
}
// TS2345: Argument of type '() => Promise<void>' is not assignable to
// parameter of type 'EffectCallback'. Type 'Promise<void>' is not assignable
// to type 'void | Destructor'.`,
        },
        why: bi(
          "An async function always returns a Promise, and useEffect interprets a returned function as cleanup. React would ignore a returned Promise, leaving no way to cancel or ignore late work, and TypeScript rejects the callback because Promise<void> is not a Destructor. The effect callback must return void or a cleanup function.",
          "تعيد الدالة غير المتزامنة دائماً Promise ويفسّر useEffect الدالة المعادة كتنظيف. وسيتجاهل React الـ Promise المعاد فلا تبقى وسيلة لإلغاء العمل المتأخر أو تجاهله ويرفض TypeScript دالة الرجوع لأن Promise<void> ليست Destructor. ويجب أن تعيد دالة رجوع الأثر void أو دالة تنظيف.",
        ),
        error: "TS2345: Argument of type '() => Promise<void>' is not assignable to parameter of type 'EffectCallback'.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

async function loadCount(): Promise<number> {
  return 42;
}

export function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load(): Promise<void> {
      const value = await loadCount();
      if (!ignore) setCount(value);
    }

    void load();

    return () => {
      ignore = true;
    };
  }, []);

  return <Text>{count}</Text>;
}
// Effect callback is synchronous and returns cleanup; async work runs inside load().`,
        },
        fixExplanation: bi(
          "Keep the effect callback synchronous. Define an async function inside it, call it immediately, and return a cleanup that prevents late state updates or aborts the request.",
          "أبقِ دالة رجوع الأثر متزامنة. وعرّف دالة غير متزامنة بداخلها واستدعها فوراً وأعد تنظيفاً يمنع تحديثات الحالة المتأخرة أو يلغي الطلب.",
        ),
      },
      {
        id: "stale-response-overwrites",
        title: bi("Letting an older request update state after a newer one", "ترك طلب أقدم يحدّث الحالة بعد طلب أحدث"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

function search(query: string, delay: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Results for " + query), delay);
  });
}

export function Search({ query }: { query: string }) {
  const [result, setResult] = useState("");

  useEffect(() => {
    search(query, query === "te" ? 320 : 80).then((text) => {
      setResult(text); // no guard: old slow request still updates
    });
  }, [query]);

  return <Text>{result}</Text>;
}
// Query "te" starts a 320 ms request; "tea" starts an 80 ms request.
// "Results for tea" appears first, then "Results for te" overwrites it.`,
        },
        why: bi(
          "Both promises call setResult when they resolve, regardless of whether their query is still current. The slower earlier promise resolves last and wins the race, leaving the UI showing results for text the user already changed. There is no cleanup to mark the old run as ignored.",
          "يستدعي الوعدان setResult عند حلولهما بغض النظر عن كون استعلامهما ما زال حالياً. ويحل الوعد الأقدم الأبطأ أخيراً فيفوز بالسباق وتُظهر الواجهة نتائج نص غيّره المستخدم بالفعل. ولا يوجد تنظيف يعلّم التشغيل القديم كمتجاهل.",
        ),
        error: "Results for tea appears briefly, then Results for te overwrites it after 320 ms.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

function search(query: string, delay: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Results for " + query), delay);
  });
}

export function Search({ query }: { query: string }) {
  const [result, setResult] = useState("");

  useEffect(() => {
    let ignore = false;
    search(query, query === "te" ? 320 : 80).then((text) => {
      if (!ignore) setResult(text);
    });
    return () => {
      ignore = true;
    };
  }, [query]);

  return <Text>{result}</Text>;
}
// Cleanup sets the old run's ignore flag to true, so only the newest query updates.`,
        },
        fixExplanation: bi(
          "Each effect run owns a local ignore flag set to true by its cleanup. When the query changes, cleanup runs before the next effect, so the superseded promise sees ignore true and skips setResult.",
          "يملك كل تشغيل أثر علم تجاهل محلياً يضبطه تنظيفه على true. وعند تغير الاستعلام يعمل التنظيف قبل الأثر التالي فيرى الوعد المتقادم أن ignore مساوية true ويتخطى setResult.",
        ),
      },
      {
        id: "shared-abort-controller",
        title: bi("Creating one shared AbortController for every request", "إنشاء AbortController واحد مشترك لكل الطلبات"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

const controller = new AbortController(); // shared by every effect run

export function Search({ query }: { query: string }) {
  const [result, setResult] = useState("");

  useEffect(() => {
    fetch("https://api.example.test/search?q=" + encodeURIComponent(query), {
      signal: controller.signal,
    })
      .then((response) => response.text())
      .then((text) => setResult(text))
      .catch(() => setResult("Search failed"));
    return () => controller.abort();
  }, [query]);

  return <Text>{result}</Text>;
}
// First cleanup aborts the shared controller forever: every later fetch fails
// immediately with AbortError and the screen shows "Search failed".`,
        },
        why: bi(
          "AbortController can abort only once. A module-level controller shared across effect runs is aborted by the first cleanup, so every subsequent request starts with an already aborted signal and rejects immediately. The component shows a failure for requests that never actually ran.",
          "يستطيع AbortController الإلغاء مرة واحدة فقط. والمتحكم المشترك على مستوى الوحدة بين تشغيلات الأثر يلغيه أول تنظيف فتبدأ كل الطلبات اللاحقة بإشارة ملغاة بالفعل وتُرفض فوراً وتُظهر الواجهة فشلاً لطلبات لم تعمل أصلاً.",
        ),
        error: "Every request after the first effect cleanup fails immediately with AbortError and displays Search failed.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function Search({ query }: { query: string }) {
  const [result, setResult] = useState("");

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController(); // fresh controller per run

    async function load(): Promise<void> {
      try {
        const response = await fetch(
          "https://api.example.test/search?q=" + encodeURIComponent(query),
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("HTTP " + response.status);
        const text = await response.text();
        if (!ignore) setResult(text);
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        if (!ignore) setResult("Search failed");
      }
    }

    void load();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [query]);

  return <Text>{result}</Text>;
}
// Every effect run gets a new controller; cleanup aborts only its own request.`,
        },
        fixExplanation: bi(
          "Create the AbortController inside the effect so each run owns a fresh signal, pair abort with an ignore flag and return early for AbortError so cancellation is not shown as a failure.",
          "أنشئ AbortController داخل الأثر ليملك كل تشغيل إشارة جديدة واقرن الإلغاء بعلم تجاهل وعُد مبكراً عند AbortError كي لا يُعرض الإلغاء كفشل.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both TSX files in Command Prompt inside your Expo project or scratch folder and type-check each with npx tsc --noEmit --strict --jsx react-jsx. Verify room switches and query races in development and document one limitation.",
      "أنشئ ملفي TSX في Command Prompt داخل مشروع Expo أو مجلد تجريبي وافحص كلاً منهما بـ npx tsc --noEmit --strict --jsx react-jsx. وتحقّق من تبديل الغرف وتسابقات الاستعلام في التطوير ووثّق قيداً واحداً.",
    ),
    tasks: [
      {
        id: "room-search-cleanup",
        kind: "code",
        title: bi("Clean up subscriptions and ignore obsolete requests", "نظّف الاشتراكات وتجاهل الطلبات المتقادمة"),
        instructions: [
          bi(
            "Create RoomSearchScreen.tsx with useRoomSubscription(roomId) that subscribes on mount and room changes and returns a cleanup that unsubscribes. Log setup and cleanup so StrictMode and room switches are visible.",
            "أنشئ RoomSearchScreen.tsx فيه useRoomSubscription(roomId) تشترك عند التركيب وتغير الغرفة وتعيد تنظيفاً يلغي الاشتراك. وسجّل الإعداد والتنظيف ليظهر أثر StrictMode وتبديل الغرف.",
          ),
          bi(
            "Add useSearch(query) using fakeSearch where te takes 300 ms and tea takes 60 ms. Use an ignore flag in effect cleanup so the earlier slow request cannot overwrite newer results. Render the room connection text and search result with buttons Switch room and Run search race, and wrap the screen in StrictMode. Verify the log order and that the result stays on the latest query, then document one limitation: ignoring prevents state updates but does not cancel the underlying work unless the API supports abort signals.",
            "أضف useSearch(query) باستخدام fakeSearch حيث تستغرق te نحو 300 مللي ثانية وtea نحو 60 مللي ثانية. واستخدم علم تجاهل في تنظيف الأثر كي لا يستطيع الطلب الأبطأ الأقدم استبدال النتائج الأحدث. واعرض نص اتصال الغرفة ونتيجة البحث بزرين Switch room وRun search race وغلّف الشاشة بـ StrictMode. وتحقّق من ترتيب السجل وبقاء النتيجة على أحدث استعلام ثم وثّق قيداً واحداً: التجاهل يمنع تحديث الحالة لكنه لا يلغي العمل الأساسي ما لم تدعم الواجهة إشارات الإلغاء.",
          ),
        ],
        hints: [
          bi(
            "Return the unsubscribe function directly from the subscription effect: return subscribeToRoom(roomId, setEvent); the returned function is the cleanup.",
            "أعد دالة إلغاء الاشتراك مباشرةً من أثر الاشتراك: return subscribeToRoom(roomId, setEvent); فالدالة المعادة هي التنظيف.",
          ),
          bi(
            "In the search effect set let ignore = false before starting fakeSearch and return () => { ignore = true; }; check !ignore before setResult.",
            "في أثر البحث اضبط let ignore = false قبل بدء fakeSearch وأعد () => { ignore = true; }; وافحص !ignore قبل setResult.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "tsx",
          code: `import { StrictMode, useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function subscribeToRoom(
  roomId: string,
  onEvent: (text: string) => void,
): () => void {
  console.log("setup: subscribe", roomId);
  onEvent("Connected to " + roomId);
  return () => console.log("cleanup: unsubscribe", roomId);
}

function fakeSearch(query: string): Promise<string> {
  const delay = query === "te" ? 300 : 60;
  return new Promise((resolve) => {
    setTimeout(() => resolve("Results for " + query), delay);
  });
}

function useRoomSubscription(roomId: string): string {
  const [event, setEvent] = useState("No room");

  useEffect(() => {
    return subscribeToRoom(roomId, setEvent);
  }, [roomId]);

  return event;
}

function useSearch(query: string): string {
  const [result, setResult] = useState("Type a query");

  useEffect(() => {
    if (query.trim() === "") {
      setResult("Type a query");
      return;
    }
    let ignore = false;
    fakeSearch(query).then((text) => {
      if (!ignore) setResult(text);
    });
    return () => {
      ignore = true;
      console.log("cleanup: ignore results for", query);
    };
  }, [query]);

  return result;
}

export function RoomSearchScreen() {
  const [roomId, setRoomId] = useState("general");
  const [query, setQuery] = useState("te");
  const event = useRoomSubscription(roomId);
  const result = useSearch(query);

  return (
    <View>
      <Text>{event}</Text>
      <Pressable
        onPress={() => setRoomId(roomId === "general" ? "random" : "general")}
      >
        <Text>Switch room</Text>
      </Pressable>
      <Text>{result}</Text>
      <Pressable onPress={() => setQuery(query === "te" ? "tea" : "te")}>
        <Text>Run search race</Text>
      </Pressable>
    </View>
  );
}

export function App() {
  return (
    <StrictMode>
      <RoomSearchScreen />
    </StrictMode>
  );
}
// Dev mount: console logs setup general, cleanup general, setup general.
// StrictMode also runs the search effect twice with its cleanup, so the
// initial "te" request is ignored and the screen stays stable.
// Press Switch room: cleanup general, setup random; text "Connected to random".
// Press Run search race (te -> tea): cleanup ignore results for te, then
// "Results for tea" appears after 60 ms and stays after 300 ms.
// Press Run search race again (tea -> te): cleanup ignore results for tea,
// then "Results for te" appears after 300 ms.

// Limitation: the ignore flag stops stale setState updates but the old promise
// still runs to completion; pair it with AbortController where the API supports it.`,
        },
        expected: bi(
          "Strict checking passes. On mount the console shows setup general, cleanup general, setup general and the room text is Connected to general. Switching rooms logs cleanup general then setup random. Running the query race logs cleanup ignore for te, shows Results for tea after about 60 ms and keeps it when the older request finishes at 300 ms.",
          "يمر الفحص الصارم. وعند التركيب تعرض الطرفية setup general ثم cleanup general ثم setup general ونص الغرفة Connected to general. وتبديل الغرف يسجّل cleanup general ثم setup random. وتشغيل سباق الاستعلام يسجّل cleanup ignore for te ويعرض Results for tea بعد نحو 60 مللي ثانية ويُبقيها عند انتهاء الطلب الأقدم عند 300 مللي ثانية.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx RoomSearchScreen.tsx, render in development, switch rooms twice, press Run search race several times and confirm the result text matches the final query while every setup has a cleanup.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx RoomSearchScreen.tsx واعرضه في التطوير وبدّل الغرفتين ورتين واضغط Run search race عدة مرات وتأكد من مطابقة نص النتيجة للاستعلام النهائي ومن وجود تنظيف لكل إعداد.",
        ),
      },
      {
        id: "abortable-async-effect",
        kind: "code",
        title: bi("Make an async effect abortable and never return a Promise", "اجعل أثراً غير متزامناً قابلاً للإلغاء ولا تعِد Promise"),
        instructions: [
          bi(
            "Create AbortableSearch.tsx with searchApi(query, signal) that resolves after 300 ms for te and 60 ms for tea, rejects with an Error named AbortError when the signal aborts and clears its timer.",
            "أنشئ AbortableSearch.tsx فيه searchApi(query, signal) التي تحل بعد 300 مللي ثانية لـ te و60 مللي ثانية لـ tea وترفض بخطأ اسمه AbortError عند إلغاء الإشارة وتمسح مؤقتها.",
          ),
          bi(
            "In SearchBox hold query state defaulting to te. Use one effect with a fresh AbortController and let ignore = false, an inner async load function that calls searchApi, ignores AbortError, sets the result only when not ignored, and a cleanup that sets ignore = true and aborts. Add buttons Search tea, Search te and Clear; verify no AbortError is displayed and only the latest query wins. Document one limitation: APIs that ignore AbortSignal still need the ignore flag, and aborting stops client work but cannot undo a request already processed by a server.",
            "في SearchBox أبقِ حالة query بقيمة أولية te. واستخدم أثراً واحداً بمتحكم AbortController جديد وlet ignore = false ودالة load غير متزامنة داخلية تستدعي searchApi وتتجاهل AbortError وتضبط النتيجة فقط عند عدم التجاهل وتنظيفاً يضبط ignore = true ويلغي الطلب. وأضف أزرار Search tea وSearch te وClear وتأكد من عدم عرض AbortError ومن فوز أحدث استعلام فقط. ووثّق قيداً واحداً: الواجهات التي تتجاهل AbortSignal ما زالت تحتاج علم التجاهل والإلغاء يوقف عمل العميل لكنه لا يلغي طلباً عالجه الخادم بالفعل.",
          ),
        ],
        hints: [
          bi(
            "Declare the AbortController inside the effect, never at module scope, so cleanup aborts only the request created by that effect run.",
            "أعلن AbortController داخل الأثر لا في نطاق الوحدة كي يلغي التنظيف طلب تشغيل الأثر ذلك فقط.",
          ),
          bi(
            "Catch AbortError by checking error instanceof Error && error.name === \"AbortError\" and return before touching result or error state.",
            "التقط AbortError بفحص error instanceof Error && error.name === \"AbortError\" وعُد قبل تعديل حالة result أو error.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function searchApi(query: string, signal: AbortSignal): Promise<string> {
  return new Promise((resolve, reject) => {
    const delay = query === "te" ? 300 : 60;
    const timer = setTimeout(() => resolve("Results for " + query), delay);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        const error = new Error("Aborted");
        error.name = "AbortError";
        reject(error);
      },
      { once: true },
    );
  });
}

export function SearchBox() {
  const [query, setQuery] = useState("te");
  const [result, setResult] = useState("Searching...");
  const [error, setError] = useState("");

  useEffect(() => {
    if (query.trim() === "") {
      setResult("Type a query");
      setError("");
      return;
    }

    let ignore = false;
    const controller = new AbortController();
    setResult("Searching...");

    async function load(): Promise<void> {
      try {
        const text = await searchApi(query, controller.signal);
        if (!ignore) {
          setResult(text);
          setError("");
        }
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        if (!ignore) {
          setError(caught instanceof Error ? caught.message : "Search failed");
        }
      }
    }

    void load();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [query]);

  return (
    <View>
      <Text>{error ? "Error: " + error : result}</Text>
      <Pressable onPress={() => setQuery("tea")}><Text>Search tea</Text></Pressable>
      <Pressable onPress={() => setQuery("te")}><Text>Search te</Text></Pressable>
      <Pressable onPress={() => setQuery("")}><Text>Clear</Text></Pressable>
    </View>
  );
}
// Press Search tea while te is pending:
// cleanup runs -> controller.abort() rejects the old search with AbortError,
// which is ignored; "Results for tea" appears after 60 ms and stays.
// Press Clear: cleanup aborts, result becomes "Type a query", no error shown.
// Unmount: cleanup aborts any pending search; ignore stops any late setState.

// Limitation: APIs that do not accept AbortSignal cannot be cancelled, so the
// ignore flag remains required; aborting client work does not undo a request
// already processed by the server.`,
        },
        expected: bi(
          "Strict checking passes. Pressing Search tea while te is pending aborts the te request, ignores its AbortError and shows Results for tea after about 60 ms. Pressing Search te switches back after 300 ms. Clear shows Type a query with no error, and unmounting produces no late state updates.",
          "يمر الفحص الصارم. والضغط على Search tea أثناء تعليق te يلغي طلب te ويتجاهل AbortError الخاص به ويعرض Results for tea بعد نحو 60 مللي ثانية. والضغط على Search te يعود بعد 300 مللي ثانية. وClear يعرض Type a query دون خطأ والإزالة لا تنتج تحديثات حالة متأخرة.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx AbortableSearch.tsx, render SearchBox in development, press Search tea then immediately Search te and confirm only the latest result is displayed and no error text appears for aborted requests.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx AbortableSearch.tsx واعرض SearchBox في التطوير واضغط Search tea ثم Search te فوراً وتأكد من عرض أحدث نتيجة فقط ومن عدم ظهور نص خطأ للطلبات الملغاة.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after cleanup on unmount and room change is demonstrated, a stale response cannot overwrite current state, the async effect returns cleanup rather than a Promise and you documented one limitation.",
      "حدّد معايير بعد إظهار التنظيف عند الإزالة وتغير الغرفة وعدم قدرة الاستجابة المتقادمة على استبدال الحالة الحالية وإعادة الأثر غير المتزامن تنظيفاً لا Promise وتوثيقك لقيد واحد.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-cleanup-timing",
        kind: "mcq",
        prompt: bi(
          "When does React run the cleanup function returned by useEffect?",
          "متى يشغّل React دالة التنظيف المعادة من useEffect؟",
        ),
        options: [
          {
            text: bi(
              "Before the effect runs again for changed dependencies and when the component unmounts.",
              "قبل أن يعمل الأثر مجدداً عند تغير المعطيات وعند إزالة المكوّن.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Cleanup undoes the previous setup before the next run and one final time on unmount.",
              "صحيح. يلغي التنظيف الإعداد السابق قبل التشغيل التالي ومرة أخيرة عند الإزالة.",
            ),
          },
          {
            text: bi(
              "Only when the app process exits.",
              "فقط عند إنهاء عملية التطبيق.",
            ),
            feedback: bi(
              "Incorrect. Unmounting a component runs its effect cleanup long before the app exits.",
              "غير صحيح. إزالة المكوّن تشغّل تنظيف أثره قبل إنهاء التطبيق بوقت طويل.",
            ),
          },
          {
            text: bi(
              "Never in development because StrictMode disables cleanup.",
              "أبداً في التطوير لأن StrictMode يعطّل التنظيف.",
            ),
            feedback: bi(
              "Incorrect. StrictMode actually runs an extra cleanup and setup cycle to verify cleanup.",
              "غير صحيح. يشغّل StrictMode فعلياً دورة تنظيف وإعداد إضافية للتحقق من التنظيف.",
            ),
          },
          {
            text: bi(
              "Only when an error is thrown inside the effect.",
              "فقط عند رمي خطأ داخل الأثر.",
            ),
            feedback: bi(
              "Incorrect. Cleanup runs on dependency change and unmount regardless of errors.",
              "غير صحيح. يعمل التنظيف عند تغير المعطيات والإزالة بغض النظر عن الأخطاء.",
            ),
          },
        ],
      },
      {
        id: "quiz-stale-response",
        kind: "mcq",
        prompt: bi(
          "A search for te resolves after a newer search for tea. Which fix prevents the old response from overwriting the new result?",
          "يحل بحث عن te بعد بحث أحدث عن tea. أي إصلاح يمنع الاستجابة القديمة من استبدال النتيجة الجديدة؟",
        ),
        options: [
          {
            text: bi(
              "Use a local ignore flag set to true in effect cleanup and abort the request with a per-run AbortController.",
              "استخدم علم تجاهل محلياً يُضبط على true في تنظيف الأثر وألغِ الطلب بمتحكم AbortController لكل تشغيل.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Cleanup marks the old run ignored before the new effect starts, and abort cancels the network work when supported.",
              "صحيح. يعلّم التنظيف التشغيل القديم كمتجاهل قبل بدء الأثر الجديد ويلغي abort عمل الشبكة حيث يُدعم.",
            ),
          },
          {
            text: bi(
              "Store the result in a module-level array and render the last element.",
              "خزّن النتيجة في مصفوفة على مستوى الوحدة واعرض العنصر الأخير.",
            ),
            feedback: bi(
              "Incorrect. Module variables do not schedule renders and would still depend on resolution order.",
              "غير صحيح. متغيرات الوحدة لا تجدول العروض وما زالت تعتمد على ترتيب حل الوعود.",
            ),
          },
          {
            text: bi(
              "Delay the newer request by one second so the older one always finishes first.",
              "أخّر الطلب الأحدث ثانية واحدة ليكمل الأقدم أولاً دائماً.",
            ),
            feedback: bi(
              "Incorrect. Artificial delays make the UI slower and still fail when timing changes; they do not fix the race.",
              "غير صحيح. التأخير الاصطناعي يبطئ الواجهة ويفشل عند تغير التوقيت ولا يصلح التسابق.",
            ),
          },
          {
            text: bi(
              "Call setResult twice with both responses and let React choose the newest.",
              "استدعِ setResult مرتين بالاستجابتين ودع React يختار الأحدث.",
            ),
            feedback: bi(
              "Incorrect. React applies state updates in call order; the last setResult wins even if it came from the oldest request.",
              "غير صحيح. يطبّق React تحديثات الحالة بترتيب الاستدعاء ويفوز آخر setResult حتى لو جاء من الطلب الأقدم.",
            ),
          },
        ],
      },
      {
        id: "quiz-async-effect",
        kind: "mcq",
        prompt: bi(
          "Why does useEffect(async () => { await load(); }, [query]) fail type checking?",
          "لماذا تفشل useEffect(async () => { await load(); }, [query]) في فحص الأنواع؟",
        ),
        options: [
          {
            text: bi(
              "The async callback returns Promise<void>, but useEffect expects void or a cleanup function, not a Promise.",
              "تعيد دالة الرجوع غير المتزامنة Promise<void> بينما يتوقع useEffect قيمة void أو دالة تنظيف لا Promise.",
            ),
            correct: true,
            feedback: bi(
              "Correct. An async function always returns a Promise, which React would not call as cleanup and TypeScript rejects.",
              "صحيح. تعيد الدالة غير المتزامنة Promise دائماً ولا يستدعيها React كتنظيف ويرفضها TypeScript.",
            ),
          },
          {
            text: bi(
              "useEffect does not accept arrow functions.",
              "لا يقبل useEffect دوال الأسهم.",
            ),
            feedback: bi(
              "Incorrect. Arrow functions are the normal way to write effect callbacks; the async keyword is the problem.",
              "غير صحيح. دوال الأسهم هي الطريقة المعتادة لكتابة دوال رجوع الآثار والمشكلة هي الكلمة async.",
            ),
          },
          {
            text: bi(
              "await is not allowed inside any React component file.",
              "لا يُسمح بـ await داخل أي ملف مكوّن React.",
            ),
            feedback: bi(
              "Incorrect. await works inside async functions defined in the component, including inside effects.",
              "غير صحيح. يعمل await داخل الدوال غير المتزامنة المعرفة في المكوّن بما فيها داخل الآثار.",
            ),
          },
          {
            text: bi(
              "Effects cannot use dependency arrays with query.",
              "لا تستطيع الآثار استخدام مصفوفات معطيات فيها query.",
            ),
            feedback: bi(
              "Incorrect. Dependency arrays with query are valid; the return type of the async callback is the error.",
              "غير صحيح. مصفوفة المعطيات التي تحتوي query صالحة والخطأ في نوع إعادة دالة الرجوع غير المتزامنة.",
            ),
          },
        ],
      },
      {
        id: "quiz-shared-controller",
        kind: "mcq",
        prompt: bi(
          "Why should an AbortController be created inside each effect run rather than at module scope?",
          "لماذا ينبغي إنشاء AbortController داخل كل تشغيل أثر لا في نطاق الوحدة؟",
        ),
        options: [
          {
            text: bi(
              "A controller aborts only once; a shared one leaves every later request with an already aborted signal.",
              "يلغي المتحكم مرة واحدة فقط والمشترك يترك كل طلب لاحق بإشارة ملغاة بالفعل.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Cleanup aborts the shared controller and all subsequent requests fail immediately until a new controller is created.",
              "صحيح. يلغي التنظيف المتحكم المشترك وتفشل كل الطلبات اللاحقة فوراً حتى يُنشأ متحكم جديد.",
            ),
          },
          {
            text: bi(
              "Module scope is not allowed to hold class instances.",
              "لا يُسمح لنطاق الوحدة باحتواء نسخ الأصناف.",
            ),
            feedback: bi(
              "Incorrect. Module scope can hold instances; sharing one controller across requests is the bug.",
              "غير صحيح. يمكن لنطاق الوحدة احتواء النسخ ومشاركة متحكم واحد بين الطلبات هي الخطأ.",
            ),
          },
          {
            text: bi(
              "Creating a controller inside an effect has no effect on cancellation.",
              "إنشاء المتحكم داخل الأثر ليس له تأثير في الإلغاء.",
            ),
            feedback: bi(
              "Incorrect. A per-run controller lets cleanup cancel exactly that run's request.",
              "غير صحيح. المتحكم لكل تشغيل يتيح للتنظيف إلغاء طلب ذلك التشغيل بدقة.",
            ),
          },
          {
            text: bi(
              "AbortController only works outside effects.",
              "يعمل AbortController خارج الآثار فقط.",
            ),
            feedback: bi(
              "Incorrect. Creating and aborting controllers inside effects is the standard pattern.",
              "غير صحيح. إنشاء المتحكمات وإلغاؤها داخل الآثار هو النمط القياسي.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Explain the useEffect lifecycle, cleanup functions and how StrictMode helps verify them.",
          "اشرح دورة حياة useEffect ودوال التنظيف وكيف يساعد StrictMode في التحقق منها.",
        ),
        answer: bi(
          "After React commits a render, it runs the effect setup. When a dependency changes, React first runs the cleanup returned by the previous setup and then runs the new setup; when the component unmounts it runs the final cleanup. Cleanup must undo everything setup started: unsubscribe from subscriptions, clear intervals and timeouts, remove event listeners and close sockets. Because cleanup closes over the values of its own setup, it releases the exact resource that setup created even if props have already changed. In development StrictMode runs setup, cleanup and setup again, so a balanced effect leaves one resource while a missing cleanup leaks a second subscription or timer. Setup should be idempotent and must not depend on values that change every render; keep dependency arrays accurate and do not lie about them.",
          "بعد أن يثبّت React العرض يشغّل إعداد الأثر. وعند تغير معطى يشغّل React أولاً التنظيف المعاد من الإعداد السابق ثم يشغّل الإعداد الجديد وعند إزالة المكوّن يشغّل التنظيف النهائي. ويجب أن يلغي التنظيف كل ما بدأه الإعداد: إلغاء الاشتراكات ومسح الفواصل والمهلات وإزالة مستمعات الأحداث وإغلاق المقابس. ولأن التنظيف يغلق على قيم إعداده الخاص فإنه يحرر المورد نفسه الذي أنشأه الإعداد حتى لو تغيرت الخصائص بالفعل. وفي التطوير يشغّل StrictMode الإعداد والتنظيف والإعداد مجدداً فيترك الأثر المتوازن مورداً واحداً بينما يسرّب نقص التنظيف اشتراكاً أو مؤقتاً ثانياً. وينبغي أن يكون الإعداد متماثلاً وألا يعتمد على قيم تتغير في كل عرض وحافظ على دقة مصفوفات المعطيات ولا تكذب بشأنها.",
        ),
      },
      {
        question: bi(
          "How do you prevent stale responses and race conditions in async effects?",
          "كيف تمنع الاستجابات القديمة وحالات التسابق في الآثار غير المتزامنة؟",
        ),
        answer: bi(
          "Keep the effect callback synchronous because an async callback returns a Promise, not a cleanup function. Inside the effect, create a per-run AbortController and a local let ignore = false, then define and immediately call an inner async function. Before calling setState, check if (!ignore). Return a cleanup that sets ignore = true and calls controller.abort(). When the query changes, React runs cleanup before the next effect, so the previous request is marked ignored and aborted; when its promise resolves or rejects later, it returns early and does not touch the screen. In catch, detect AbortError by name and return without showing an error, since cancellation is expected. The ignore flag is essential even with AbortController because not every API honors cancellation signals, and it also prevents updates after unmount. Create the controller inside the effect so one shared controller never aborts the next request.",
          "أبقِ دالة رجوع الأثر متزامنة لأن دالة الرجوع غير المتزامنة تعيد Promise لا دالة تنظيف. وداخل الأثر أنشئ AbortController لكل تشغيل وlet ignore = false محلياً ثم عرّف دالة غير متزامنة داخلية واستدعها فوراً. وافحص if (!ignore) قبل استدعاء setState. وأعد تنظيفاً يضبط ignore = true ويستدعي controller.abort(). وعند تغير الاستعلام يشغّل React التنظيف قبل الأثر التالي فيُعلَّم الطلب السابق كمتجاهل ويُلغى وعندما يحل وعده أو يُرفض لاحقاً يعود مبكراً ولا يلمس الشاشة. وفي catch اكتشف AbortError بالاسم وعُد دون عرض خطأ لأن الإلغاء متوقع. وعلم التجاهل ضروري حتى مع AbortController لأن بعض الواجهات لا تحترم إشارات الإلغاء كما يمنع التحديثات بعد الإزالة. وأنشئ المتحكم داخل الأثر كي لا يلغي متحكم مشترك الطلب التالي.",
        ),
      },
    ],
    summary: [
      bi(
        "An effect runs after commit; its cleanup runs before the next execution when dependencies change and once more on unmount.",
        "يعمل الأثر بعد التثبيت ويعمل تنظيفه قبل التنفيذ التالي عند تغير المعطيات ومرة أخرى عند الإزالة.",
      ),
      bi(
        "Every subscription, timer, listener or socket created in setup needs matching cleanup so StrictMode's extra cycle leaves exactly one resource and unmount leaks nothing.",
        "كل اشتراك أو مؤقت أو مستمع أو مقبس يُنشأ في الإعداد يحتاج تنظيفاً مطابقاً لتبقي الدورة الإضافية في StrictMode مورداً واحداً والإزالة لا تسرّب شيئاً.",
      ),
      bi(
        "Race conditions let an older async response overwrite newer state; use a local ignore flag set to true in cleanup and check it before setState.",
        "تتيح حالات التسابق لاستجابة غير متزامنة أقدم استبدال الحالة الأحدث لذا استخدم علم تجاهل محلياً يُضبط على true في التنظيف وافحصه قبل setState.",
      ),
      bi(
        "Keep effect callbacks synchronous; run async work inside an inner function, create an AbortController per effect run, abort in cleanup and ignore AbortError and late results.",
        "أبقِ دوال رجوع الآثار متزامنة وشغّل العمل غير المتزامن في دالة داخلية وأنشئ AbortController لكل تشغيل أثر وألغِ في التنظيف وتجاهل AbortError والنتائج المتأخرة.",
      ),
    ],
    mastery: [
      bi(
        "I can return a cleanup from useEffect that unsubscribes or clears a timer and verify it under StrictMode.",
        "أستطيع إعادة تنظيف من useEffect يلغي الاشتراك أو يمسح المؤقت والتحقق منه تحت StrictMode.",
      ),
      bi(
        "I can explain why cleanup runs before the next effect and what values its closure captures.",
        "أستطيع شرح سبب عمل التنظيف قبل الأثر التالي وما القيم التي يلتقطها إغلاقه.",
      ),
      bi(
        "I can refactor a naive async effect so stale responses cannot overwrite newer state.",
        "أستطيع إعادة هيكلة أثر غير متزامن ساذج كي لا تستبدل الاستجابات المتقادمة الحالة الأحدث.",
      ),
      bi(
        "I can keep effect callbacks synchronous, create an AbortController inside each run and ignore AbortError from canceled requests.",
        "أستطيع إبقاء دوال رجوع الآثار متزامنة وإنشاء AbortController داخل كل تشغيل وتجاهل AbortError للطلبات الملغاة.",
      ),
    ],
  },
};
