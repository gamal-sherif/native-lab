import { bi, type AuthoredLesson } from "../types";

export const rulesOfHooks: AuthoredLesson = {
  id: "m04-v3-02",
  moduleId: "m04",
  demo: "reactHookRules",
  cover: "reactHookRules",
  qualityVerified: true,
  overview: {
    hook: bi(
      `React remembers hooks by the order they are called, not by their names. That single fact explains the Rules of Hooks: call hooks at the top level of a component or custom hook, on every render, in the same order. StrictMode then helps you catch impure render logic and missing effect cleanup by deliberately repeating work in development.`,
      `يتذكر React الخطافات بالترتيب الذي تُستدعى به لا بأسمائها. وتفسّر هذه الحقيقة الواحدة قواعد الخطافات (Rules of Hooks): استدعِ الخطافات في المستوى الأعلى للمكوّن أو الخطاف المخصص وفي كل عرض وبالترتيب نفسه. ثم يساعدك StrictMode على كشف منطق العرض غير النقي ونقص تنظيف الآثار بإعادة العمل عمداً في التطوير.`,
    ),
    why: bi(
      `A hook hidden inside an if, a loop or after an early return changes the slots React uses for later hooks, producing errors such as "Rendered more hooks than during the previous render" only after a user toggles a prop. Impure components that mutate module state or props during render produce different output on every call, which breaks concurrent rendering. StrictMode runs component bodies twice and every effect setup, cleanup and setup again in development, exposing impure logic and leaks before users see them.`,
      `يؤدي خطاف مخفي داخل if أو حلقة أو بعد إعادة مبكرة إلى تغيير الفتحات التي يستخدمها React للخطافات اللاحقة فتظهر أخطاء مثل "Rendered more hooks than during the previous render" فقط بعد أن يبدّل المستخدم خاصية. والمكوّنات غير النقية التي تعدّل حالة وحدة أو خصائص أثناء العرض تنتج مخرجات مختلفة في كل استدعاء وهو ما يكسر العرض المتزامن. ويشغّل StrictMode أجسام المكوّنات مرتين وكل إعداد أثر وتنظيفه ثم إعداده مجدداً في التطوير فيكشف المنطق غير النقي والتسريبات قبل أن يراها المستخدمون.`,
    ),
    useCases: [
      {
        title: bi("Debugging hook-order crashes", "تصحيح أعطال ترتيب الخطافات"),
        detail: bi(
          "Recognize conditional hooks and early returns that call useState or useEffect only on some renders and move every hook above the branch.",
          "تعرّف الخطافات الشرطية والإعادات المبكرة التي تستدعي useState أو useEffect في بعض العروض فقط وانقل كل خطاف فوق الفرع.",
        ),
      },
      {
        title: bi("StrictMode purity checks", "فحوص النقاء في StrictMode"),
        detail: bi(
          "Wrap the app root in StrictMode so component bodies and state initializers run twice in development and impure mutations surface immediately.",
          "غلّف جذر التطبيق بـ StrictMode ليعمل جسم المكوّن ومهيئات الحالة مرتين في التطوير وتظهر التعديلات غير النقية فوراً.",
        ),
      },
      {
        title: bi("Verifying effect cleanup", "التحقق من تنظيف الآثار"),
        detail: bi(
          "Because StrictMode runs setup, cleanup and setup again, a balanced effect leaves one subscription while an effect without cleanup leaks a second one.",
          "لأن StrictMode يشغّل الإعداد والتنظيف والإعداد مجدداً يترك الأثر المتوازن اشتراكاً واحداً بينما يسرّب الأثر بلا تنظيف اشتراكاً ثانياً.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can declare state with useState and synchronize with an external system using useEffect.",
        "تستطيع إعلان الحالة بـ useState والمزامنة مع نظام خارجي باستخدام useEffect.",
      ),
      bi(
        "You can pass props and children to function components and lift shared state to a parent.",
        "تستطيع تمرير الخصائص وchildren إلى مكوّنات الدوال ورفع الحالة المشتركة إلى الأب.",
      ),
    ],
    objectives: [
      bi(
        "Explain why React matches hooks by call order and apply the Rules of Hooks in components and custom hooks.",
        "اشرح سبب مطابقة React للخطافات بترتيب الاستدعاء وطبّق قواعد الخطافات في المكوّنات والخطافات المخصصة.",
      ),
      bi(
        "Keep component render logic pure and move side effects into event handlers or useEffect.",
        "أبقِ منطق عرض المكوّن نقياً وانقل الآثار الجانبية إلى معالجات الأحداث أو useEffect.",
      ),
      bi(
        "Describe StrictMode development checks and use them to fix conditional hooks, impure renders and missing cleanup.",
        "صف فحوص StrictMode في التطوير واستخدمها لإصلاح الخطافات الشرطية والعروض غير النقية ونقص التنظيف.",
      ),
    ],
    outcomes: [
      bi(
        "You can refactor a component whose hooks run after an early return so every hook runs on every render.",
        "تستطيع إعادة هيكلة مكوّن تعمل خطافاته بعد إعادة مبكرة ليعمل كل خطاف في كل عرض.",
      ),
      bi(
        "You can explain why StrictMode runs render twice and distinguish pure output from a side effect during render.",
        "تستطيع شرح سبب تشغيل StrictMode للعرض مرتين والتمييز بين المخرجات النقية والأثر الجانبي أثناء العرض.",
      ),
      bi(
        "You can verify that an effect's cleanup balances its subscription under StrictMode.",
        "تستطيع التحقق من أن تنظيف الأثر يوازن اشتراكه تحت StrictMode.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Hooks are functions like useState and useEffect that let function components use state and lifecycle features. They only work when React can match each call to the same stored slot on every render, which is why their order must never change. StrictMode is a development wrapper that intentionally double-invokes render and re-runs effects to expose violations of purity and cleanup.`,
      `الخطافات (Hooks) دوال مثل useState وuseEffect تتيح لمكوّنات الدوال استخدام الحالة وميزات دورة الحياة. ولا تعمل إلا عندما يستطيع React مطابقة كل استدعاء بالفتحة المخزنة نفسها في كل عرض ولهذا لا يجوز أن يتغير ترتيبها أبداً. وStrictMode غلاف للتطوير يعيد عمداً استدعاء العرض مرتين ويعيد تشغيل الآثار لكشف مخالفات النقاء والتنظيف.`,
    ),
    sections: [
      {
        id: "hook-order",
        heading: bi("Hooks are matched by call order, not by name", "تتم مطابقة الخطافات بترتيب الاستدعاء لا بالاسم"),
        body: [
          bi(
            `React stores hooks in a list per component instance. On the first render, each useState or useEffect call creates the next entry in that list. On later renders React does not analyze variable names or conditions; it simply hands the first hook call the first stored slot, the second call the second slot and so on. If an early return or an if block skips a hook on one render, every later hook shifts to the wrong slot and React throws an order error or mixes state between hooks.`,
            `يخزّن React الخطافات في قائمة لكل نسخة مكوّن. ففي العرض الأول ينشئ كل استدعاء useState أو useEffect المدخل التالي في القائمة. وفي العروض اللاحقة لا يحلل React أسماء المتغيرات أو الشروط بل يمنح أول استدعاء خطاف أول فتحة مخزنة والثاني الفتحة الثانية وهكذا. وإذا تخطى إرجاع مبكر أو كتلة if خطافاً في أحد العروض انزاح كل خطاف لاحق إلى الفتحة الخاطئة فيرمي React خطأ ترتيب أو يخلط الحالة بين الخطافات.`,
          ),
          bi(
            `The Rules of Hooks follow directly: call hooks only at the top level of a React function component or a custom hook, never inside conditions, loops, nested functions or after an early return. Guard the work inside useEffect instead of guarding the useEffect call itself. The ESLint plugin react-hooks/rules-of-hooks is already part of this workspace's lint setup and flags violations before runtime. Custom hooks must also follow the same rules because they run as part of the component that calls them.`,
            `تتبع قواعد الخطافات مباشرةً: استدعِ الخطافات فقط في المستوى الأعلى لمكوّن دالة React أو خطاف مخصص ولا تستدعها داخل شروط أو حلقات أو دوال متداخلة أو بعد إرجاع مبكر. واحمِ العمل داخل useEffect بدلاً من حماية استدعاء useEffect نفسه. وإضافة ESLint react-hooks/rules-of-hooks جزء بالفعل من إعداد الفحص في هذا المشروع وتكشف المخالفات قبل التشغيل. وعلى الخطافات المخصصة اتباع القواعد نفسها لأنها تعمل كجزء من المكوّن الذي يستدعيها.`,
          ),
        ],
        code: [
          {
            label: "Every hook runs at the top level on every render",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Text, View } from "react-native";

type ProfileProps = { userId: string | null };

export function Profile({ userId }: ProfileProps) {
  const [theme] = useState("dark"); // hook 1: always
  const [status] = useState("online"); // hook 2: always
  useEffect(() => {
    if (!userId) return; // guard the work, not the hook
    console.log("sync presence for", userId);
  }, [userId]); // hook 3: always

  if (!userId) {
    return <Text>Signed out ({theme})</Text>;
  }
  return (
    <View>
      <Text>{userId}: {status}</Text>
    </View>
  );
}
// Signed out render order: useState(theme), useState(status), useEffect
// Signed in render order:  useState(theme), useState(status), useEffect`,
          },
        ],
        terms: [
          {
            term: "Hook order",
            definition: bi(
              "The sequence in which hooks are called during a render; React matches hooks to stored state by this sequence.",
              "تسلسل استدعاء الخطافات أثناء العرض ويطابق React الخطافات بالحالة المخزنة وفق هذا التسلسل.",
            ),
          },
          {
            term: "Rules of Hooks",
            definition: bi(
              "Call hooks only at the top level of React functions, never inside conditions, loops, nested functions or after early returns.",
              "استدعِ الخطافات فقط في المستوى الأعلى لدوال React ولا تستدعها داخل شروط أو حلقات أو دوال متداخلة أو بعد إرجاعات مبكرة.",
            ),
          },
          {
            term: "Custom hook",
            definition: bi(
              "A function whose name starts with use and that calls other hooks to share stateful logic; it must follow the Rules of Hooks.",
              "دالة يبدأ اسمها بـ use وتستدعي خطافات أخرى لمشاركة منطق الحالة ويجب أن تتبع قواعد الخطافات.",
            ),
          },
        ],
      },
      {
        id: "purity",
        heading: bi("Components and hooks must stay pure during render", "يجب أن تبقى المكوّنات والخطافات نقية أثناء العرض"),
        body: [
          bi(
            `A pure function returns the same output for the same input and changes nothing outside itself. React expects components and hook logic to be pure: given the same props, state and context, the component should compute the same JSX without mutating variables outside the call, modifying props or state, or starting requests during render. Reading props and state, deriving values, mapping arrays and building elements are all pure work.`,
            `تعيد الدالة النقية المخرجات نفسها للمدخلات نفسها ولا تغيّر شيئاً خارجها. ويتوقع React أن تكون المكوّنات ومنطق الخطافات نقية: فبالنظر إلى الخصائص والحالة والسياق نفسها ينبغي أن يحسب المكوّن JSX نفسه دون تعديل متغيرات خارج الاستدعاء أو تغيير الخصائص أو الحالة أو بدء طلبات أثناء العرض. وقراءة الخصائص والحالة واشتقاق القيم وربط المصفوفات وبناء العناصر كلها عمل نقي.`,
          ),
          bi(
            `Side effects belong in event handlers (user actions), useEffect (synchronizing with external systems) or, for values that must persist without causing a render, useRef. Logging, subscribing, timers, network requests and mutations during render cause duplicate work in StrictMode and inconsistent UI in production. If a calculation is expensive, derive it purely and only then consider memoization or moving it to an event handler.`,
            `تنتمي الآثار الجانبية إلى معالجات الأحداث (إجراءات المستخدم) أو useEffect (المزامنة مع الأنظمة الخارجية) أو useRef للقيم التي يجب أن تبقى دون إحداث عرض. فالتسجيل والاشتراك والمؤقتات وطلبات الشبكة والتعديلات أثناء العرض تسبب عملاً مكرراً في StrictMode وواجهة غير متسقة في الإنتاج. وإذا كان الحساب مكلفاً فاشتقه بشكل نقي وبعدها فقط فكّر في التخزين المؤقت أو نقله إلى معالج حدث.`,
          ),
        ],
        code: [
          {
            label: "Impure render mutation versus a pure calculation",
            language: "tsx",
            code: `import { Text, View } from "react-native";

const approvals: string[] = [];

export function ApprovalsImpure({ names }: { names: string[] }) {
  for (const name of names) {
    approvals.push(name); // side effect during render
  }
  return <Text>{approvals.length} approvals</Text>;
}

export function ApprovalsPure({ names }: { names: string[] }) {
  const count = names.filter((name) => name.trim().length > 0).length;
  return <Text>{count} approvals for {names.length} requests</Text>;
}

export function ApprovalsScreen() {
  const names = ["Tea", "Bread"];
  return (
    <View>
      <ApprovalsImpure names={names} />
      <ApprovalsPure names={names} />
    </View>
  );
}
// Under StrictMode, ApprovalsImpure mutates approvals twice and shows 4 approvals.
// ApprovalsPure shows 2 approvals for 2 requests on both render calls.`,
          },
        ],
        terms: [
          {
            term: "Purity",
            definition: bi(
              "A property of functions that return the same output for the same inputs and cause no observable side effects.",
              "خاصية للدوال التي تعيد المخرجات نفسها للمدخلات نفسها ولا تسبب آثاراً جانبية ملحوظة.",
            ),
          },
          {
            term: "Side effect",
            definition: bi(
              "Work that changes something outside the function, such as logging, subscribing, starting a timer or mutating shared data.",
              "عمل يغيّر شيئاً خارج الدالة مثل التسجيل أو الاشتراك أو بدء مؤقت أو تعديل بيانات مشتركة.",
            ),
          },
        ],
      },
      {
        id: "strict-mode",
        heading: bi("StrictMode deliberately repeats work in development", "يعيد StrictMode العمل عمداً في التطوير"),
        body: [
          bi(
            `StrictMode is a React component you wrap around part of your tree: <StrictMode><App /></StrictMode>. In development it intentionally calls component bodies, state initializers and useMemo calculations twice, and for every effect it runs setup, then cleanup, then setup again. It performs none of these extra repetitions in production builds. The goal is to make impure render logic and unbalanced effects fail visibly during development instead of hiding as rare production bugs.`,
            `StrictMode مكوّن React تغلّف به جزءاً من شجرتك: <StrictMode><App /></StrictMode>. وفي التطوير يستدعي عمداً أجسام المكوّنات ومهيئات الحالة وحسابات useMemo مرتين ويشغّل لكل أثر الإعداد ثم التنظيف ثم الإعداد مجدداً. ولا ينفذ أي من هذه التكرارات الإضافية في نسخ الإنتاج. والهدف جعل منطق العرض غير النقي والآثار غير المتوازنة تفشل بوضوح في التطوير بدلاً من الاختباء كأعطال إنتاجية نادرة.`,
          ),
          bi(
            `Double render means the second call must produce the same JSX and must not leave extra state behind. The extra setup-cleanup-setup cycle means every effect must clean up completely: a subscription, timer or listener created in setup must be removed by the cleanup function, and setup must be safe to run again. If StrictMode exposes a bug in your component, fix the component rather than removing StrictMode. StrictMode is a diagnostic tool, not a runtime feature your app relies on; keep it at the app root.`,
            `يعني العرض المزدوج أن الاستدعاء الثاني يجب أن ينتج JSX نفسه وألا يترك حالة إضافية. وتعني دورة الإعداد والتنظيف والإعداد الإضافية أن كل أثر يجب أن ينظف بالكامل: فالاشتراك أو المؤقت أو المستمع الذي أُنشئ في الإعداد يجب أن يزيله التنظيف وأن يكون الإعداد آمناً للتشغيل مجدداً. وإذا كشف StrictMode خطأً في مكوّنك فأصلح المكوّن لا تحذف StrictMode. وStrictMode أداة تشخيص لا ميزة تشغيل يعتمد عليها تطبيقك فأبقه في جذر التطبيق.`,
          ),
        ],
        code: [
          {
            label: "StrictMode wrappers in the app root and a symmetric effect",
            language: "tsx",
            code: `import { StrictMode, useEffect, useState } from "react";
import { Text, View } from "react-native";

function subscribeToRoom(
  roomId: string,
  onMessage: (text: string) => void,
): () => void {
  const timer = setInterval(() => onMessage("ping from " + roomId), 1000);
  return () => clearInterval(timer);
}

export function ChatRoom({ roomId }: { roomId: string }) {
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    console.log("setup: subscribe", roomId);
    const unsubscribe = subscribeToRoom(roomId, (text) => {
      setMessages((prev) => [...prev, text]);
    });
    return () => {
      console.log("cleanup: unsubscribe", roomId);
      unsubscribe();
    };
  }, [roomId]);

  return (
    <View>
      {messages.map((message) => (
        <Text key={message}>{message}</Text>
      ))}
    </View>
  );
}

export function App() {
  return (
    <StrictMode>
      <ChatRoom roomId="general" />
    </StrictMode>
  );
}
// Development order for one mount:
// setup: subscribe general
// cleanup: unsubscribe general
// setup: subscribe general
// One timer remains active; removing the cleanup would leave two.`,
          },
        ],
        terms: [
          {
            term: "StrictMode",
            definition: bi(
              "A React wrapper that enables extra development checks, including double-invoking render and re-running effects setup-cleanup-setup.",
              "غلاف في React يفعّل فحوص تطوير إضافية منها استدعاء العرض مرتين وإعادة تشغيل الآثار إعداداً وتنظيفاً وإعداداً.",
            ),
          },
          {
            term: "Double invocation",
            definition: bi(
              "Calling component and hook logic twice in development to surface impure code that would otherwise depend on call count.",
              "استدعاء منطق المكوّن والخطاف مرتين في التطوير لكشف الكود غير النقي الذي يعتمد على عدد الاستدعاءات.",
            ),
          },
          {
            term: "Idempotent effect",
            definition: bi(
              "An effect whose setup can run repeatedly with cleanup between runs without duplicating subscriptions or changing the final state.",
              "أثر يمكن تشغيل إعداده مراراً مع تنظيف بين التشغيلات دون تكرار الاشتراكات أو تغيير الحالة النهائية.",
            ),
          },
        ],
      },
      {
        id: "fixing-hooks",
        heading: bi("Fixing conditional hooks and unbalanced effects", "إصلاح الخطافات الشرطية والآثار غير المتوازنة"),
        body: [
          bi(
            `When a component crashes with "Rendered more hooks than during the previous render" or "Rendered fewer hooks than expected", look for a return statement or an if block above a hook. Move every useState, useEffect, useMemo, useCallback and useRef call above the first conditional return. If logic should run only for some props, keep the hook unconditional and put the if inside its callback or effect body, or extract the conditional UI into a separate child component that mounts only when needed.`,
            `عندما ينهار مكوّن برسالة "Rendered more hooks than during the previous render" أو "Rendered fewer hooks than expected" فابحث عن عبارة return أو كتلة if فوق خطاف. وانقل كل استدعاء useState وuseEffect وuseMemo وuseCallback وuseRef فوق أول إرجاع شرطي. وإذا كان المنطق يجب أن يعمل لبعض الخصائص فقط فأبقِ الخطاف غير مشروط وضع جملة if داخل دالة الاستدعاء أو جسم الأثر أو استخرج الواجهة الشرطية إلى مكوّن ابن منفصل يُركّب فقط عند الحاجة.`,
          ),
          bi(
            `Custom hooks are the cleanest place for shared hook logic: usePresence(userId) always calls useState and useEffect in the same order and handles the nullable userId inside the hook. For effects, pair every setup action with the matching cleanup and return it from the effect callback. An effect callback must not be async because an async function returns a Promise, not a cleanup function; define an async function inside the effect, call it and return a cleanup that marks the work as ignored or aborts it.`,
            `الخطافات المخصصة أنظف مكان لمنطق الخطافات المشترك: فـ usePresence(userId) تستدعي useState وuseEffect دائماً بالترتيب نفسه وتتعامل مع userId القابل للعدم داخل الخطاف. وللآثار اقرن كل عملية إعداد بتنظيفها المطابق وأعده من دالة رجوع الأثر. ولا يجوز أن يكون استدعاء الأثر غير متزامن لأن الدالة غير المتزامنة تعيد Promise لا دالة تنظيف فعّرّف دالة غير متزامنة داخل الأثر واستدعها وأعد تنظيفاً يعلّم العمل كمتجاهل أو يلغيه.`,
          ),
        ],
        code: [
          {
            label: "Extracting conditional hook logic into a custom hook",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

function useOnlineStatus(userId: string | null): string {
  const [status, setStatus] = useState("offline");

  useEffect(() => {
    if (userId === null) {
      setStatus("offline");
      return;
    }
    setStatus("online");
  }, [userId]);

  return status;
}

export function Profile({ userId }: { userId: string | null }) {
  const status = useOnlineStatus(userId);

  if (userId === null) {
    return <Text>Signed out ({status})</Text>;
  }
  return <Text>{userId} is {status}</Text>;
}
// The custom hook always calls useState then useEffect in the same order,
// even when userId is null; the early return happens after all hooks.`,
          },
        ],
        terms: [
          {
            term: "Early return",
            definition: bi(
              "A return statement placed before the end of a component; it must appear after every hook call so hook order never changes.",
              "عبارة return توضع قبل نهاية المكوّن ويجب أن تظهر بعد كل استدعاءات الخطافات كي لا يتغير ترتيبها.",
            ),
          },
          {
            term: "Cleanup function",
            definition: bi(
              "The function returned from an effect callback that undoes its setup before the next run and on unmount.",
              "الدالة المعادة من دالة رجوع الأثر والتي تلغي إعداده قبل التشغيل التالي وعند إزالة المكوّن.",
            ),
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Numbered lockers and a rehearsal with a safety inspector", "خزائن مرقمة وتدريب مع مفتش سلامة"),
      body: bi(
        `React keeps hooks in numbered lockers: the first hook call opens locker 1, the second opens locker 2 and so on. If a condition skips a call, a later hook tries to open the wrong locker. Purity is a kitchen rule: a cook must produce the same dish from the same ingredients and not quietly add extra salt to the pantry while cooking. StrictMode is a safety inspector who asks you to cook twice and to turn the stove on, off and on again; if nothing outside the pan changes and the stove ends in the same state, the kitchen passes.`,
        `يحتفظ React بالخطافات في خزائن مرقمة: فأول استدعاء خطاف يفتح الخزانة 1 والثاني يفتح الخزانة 2 وهكذا. وإذا تخطى شرط ما استدعاءً حاول خطاف لاحق فتح الخزانة الخاطئة. والنقاء قاعدة مطبخ: على الطاهي إنتاج الطبق نفسه من المكونات نفسها وألا يضيف سراً مزيداً من الملح إلى المؤونة أثناء الطهي. وStrictMode مفتش سلامة يطلب منك الطهي مرتين وتشغيل الموقد وإطفاءه وتشغيله مجدداً فإن لم يتغير شيء خارج المقلاة وانتهى الموقد إلى الحالة نفسها نجح المطبخ.`,
      ),
    },
    check: {
      prompt: bi(
        "Which code follows the Rules of Hooks when userId may be null?",
        "أي كود يتبع قواعد الخطافات عندما قد تكون userId مساوية لـ null؟",
      ),
      options: [
        {
          text: bi(
            "useEffect(() => sync(userId), [userId]); called at the top before any early return.",
            "useEffect(() => sync(userId), [userId]); تُستدعى في الأعلى قبل أي إرجاع مبكر.",
          ),
          correct: true,
          feedback: bi(
            "Correct. The hook runs unconditionally on every render at the top level; guard work inside the callback instead.",
            "صحيح. يعمل الخطاف بلا شرط في كل عرض في المستوى الأعلى واحمِ العمل داخل دالة الاستدعاء بدلاً من ذلك.",
          ),
        },
        {
          text: bi(
            "if (userId) { useEffect(() => sync(userId), [userId]); }",
            "if (userId) { useEffect(() => sync(userId), [userId]); }",
          ),
          feedback: bi(
            "Incorrect. The hook is skipped when userId is null, so the hook order changes between renders.",
            "غير صحيح. يُتخطى الخطاف عندما تكون userId مساوية لـ null فيتغير ترتيب الخطافات بين العروض.",
          ),
        },
        {
          text: bi(
            "if (!userId) return null; useEffect(() => sync(userId), [userId]);",
            "if (!userId) return null; useEffect(() => sync(userId), [userId]);",
          ),
          feedback: bi(
            "Incorrect. The effect is called after a conditional return; it will crash when userId changes.",
            "غير صحيح. يُستدعى الأثر بعد إرجاع شرطي وسينهار عندما تتغير userId.",
          ),
        },
        {
          text: bi(
            "for (const id of ids) { useEffect(() => sync(id), [id]); }",
            "for (const id of ids) { useEffect(() => sync(id), [id]); }",
          ),
          feedback: bi(
            "Incorrect. Calling hooks in a loop changes the number of hooks when the array length changes.",
            "غير صحيح. استدعاء الخطافات في حلقة يغيّر عدد الخطافات عند تغير طول المصفوفة.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Hook order & StrictMode lab on the right to reproduce a conditional hook crash, compare pure and impure renders and watch StrictMode setup and cleanup. Then create the four files below in your Expo project or scratch folder and type-check each with npx tsc --noEmit --strict --jsx react-jsx.",
      "استخدم مختبر ترتيب الخطافات وStrictMode على اليمين لإعادة إنتاج عطل خطاف شرطي ومقارنة العروض النقية وغير النقية ومشاهدة إعداد StrictMode وتنظيفه. ثم أنشئ الملفات الأربعة أدناه في مشروع Expo أو مجلد تجريبي وافحص كلاً منها بـ npx tsc --noEmit --strict --jsx react-jsx.",
    ),
    steps: [
      {
        id: "conditional-step",
        title: bi("Reproduce a conditional hook failure", "أعد إنتاج عطل خطاف شرطي"),
        goal: bi(
          "Render a Profile component that calls useState and useEffect only after an early return, then toggle userId and observe the crash.",
          "اعرض مكوّن Profile يستدعي useState وuseEffect فقط بعد إرجاع مبكر ثم بدّل userId ولاحظ الانهيار.",
        ),
        explanation: [
          bi(
            "Create ConditionalProfile.tsx with a parent that toggles userId between null and \"u-1\" with a Pressable. Inside Profile call useState(theme) first, then return early when userId is null, then call useState(status) and useEffect. Type-check the file, render it, start signed out, then press Sign in. Record the exact error message and the hook call order before and after.",
            "أنشئ ConditionalProfile.tsx فيه أب يبدّل userId بين null و\"u-1\" بزر Pressable. وداخل Profile استدعِ useState(theme) أولاً ثم أعد مبكراً عندما تكون userId مساوية لـ null ثم استدعِ useState(status) وuseEffect. وافحص الملف واعرضه وابدأ مسجلاً الخروج ثم اضغط Sign in. وسجّل رسالة الخطأ الدقيقة وترتيب الخطافات قبل وبعد.",
          ),
        ],
        code: [
          {
            label: "ConditionalProfile.tsx (buggy order)",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

type ProfileProps = { userId: string | null };

export function Profile({ userId }: ProfileProps) {
  const [theme] = useState("dark");

  if (!userId) {
    return <Text>Signed out ({theme})</Text>;
  }

  const [status, setStatus] = useState("online");
  useEffect(() => {
    console.log("sync presence for", userId);
    setStatus("online");
  }, [userId]);

  return (
    <View>
      <Text>{userId}: {status}</Text>
    </View>
  );
}

export function App() {
  const [userId, setUserId] = useState<string | null>(null);
  return (
    <View>
      <Profile userId={userId} />
      <Pressable onPress={() => setUserId(userId ? null : "u-1")}>
        <Text>{userId ? "Sign out" : "Sign in"}</Text>
      </Pressable>
    </View>
  );
}
// Signed out: 1 hook (useState theme). Signed in: 3 hooks.`,
          },
        ],
        expected: bi(
          "TypeScript strict checking passes because the hooks are valid TSX, but at runtime the first signed-out render stores one hook. Pressing Sign in renders three hooks and React reports an order error such as Rendered more hooks than during the previous render, or fewer when returning to signed out.",
          "يمر فحص TypeScript الصارم لأن الخطافات TSX صالحة لكن وقت التشغيل يخزّن أول عرض مسجَّل الخروج خطافاً واحداً. والضغط على Sign in يعرض ثلاثة خطافات ويبلّغ React عن خطأ ترتيب مثل Rendered more hooks than during the previous render أو خطافات أقل عند العودة لمسجل الخروج.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx ConditionalProfile.tsx, render it in Expo or Snack, press Sign in and record the error. Confirm that the signed-out screen renders first without errors.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx ConditionalProfile.tsx واعرضه في Expo أو Snack واضغط Sign in وسجّل الخطأ. وتأكد من أن شاشة مسجل الخروج تُعرض أولاً بلا أخطاء.",
        ),
      },
      {
        id: "fixed-hook-step",
        title: bi("Fix hook order and verify the toggle works", "أصلح ترتيب الخطافات وتأكد من عمل التبديل"),
        goal: bi(
          "Move every hook above the early return and confirm repeated Sign in and Sign out toggles never crash.",
          "انقل كل الخطافات فوق الإرجاع المبكر وتأكد من أن تبديل Sign in وSign out المتكرر لا ينهار أبداً.",
        ),
        explanation: [
          bi(
            "Create FixedProfile.tsx with useState(theme), useState(status) and useEffect at the top of Profile. Keep the if (!userId) return below all hooks and guard the work inside the effect or use a custom hook useOnlineStatus(userId). Render the same App, toggle Sign in and Sign out several times and confirm both screens render with no order error.",
            "أنشئ FixedProfile.tsx فيه useState(theme) وuseState(status) وuseEffect في أعلى Profile. وأبقِ if (!userId) return تحت كل الخطافات واحمِ العمل داخل الأثر أو استخدم خطافاً مخصصاً useOnlineStatus(userId). واعرض التطبيق نفسه وبدّل Sign in وSign out عدة مرات وتأكد من عرض الشاشتين دون خطأ ترتيب.",
          ),
        ],
        code: [
          {
            label: "FixedProfile.tsx",
            language: "tsx",
            code: `import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

function useOnlineStatus(userId: string | null): string {
  const [status, setStatus] = useState("offline");

  useEffect(() => {
    if (userId === null) {
      setStatus("offline");
      return;
    }
    setStatus("online");
  }, [userId]);

  return status;
}

type ProfileProps = { userId: string | null };

export function Profile({ userId }: ProfileProps) {
  const [theme] = useState("dark");
  const status = useOnlineStatus(userId);

  if (!userId) {
    return <Text>Signed out ({theme})</Text>;
  }
  return <Text>{userId}: {status}</Text>;
}

export function App() {
  const [userId, setUserId] = useState<string | null>(null);
  return (
    <View>
      <Profile userId={userId} />
      <Pressable onPress={() => setUserId(userId ? null : "u-1")}>
        <Text>{userId ? "Sign out" : "Sign in"}</Text>
      </Pressable>
    </View>
  );
}
// Signed out renders "Signed out (dark)"; signed in renders "u-1: online".
// Every render calls useState(theme), then useOnlineStatus's useState and useEffect.`,
          },
        ],
        expected: bi(
          "Strict checking passes. Signed out shows Signed out (dark). Pressing Sign in shows u-1: online and pressing Sign out returns to Signed out (dark); repeated toggles never produce a hook order error because every render calls the same hooks in the same order.",
          "يمر الفحص الصارم. تعرض حالة مسجل الخروج النص Signed out (dark) والضغط على Sign in يعرض u-1: online والضغط على Sign out يعود إلى Signed out (dark) ولا ينتج التبديل المتكرر خطأ ترتيب لأن كل عرض يستدعي الخطافات نفسها بالترتيب نفسه.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx FixedProfile.tsx, toggle Sign in and Sign out five times and confirm the UI updates with no red error screen.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx FixedProfile.tsx وبدّل Sign in وSign out خمس مرات وتأكد من تحديث الواجهة دون شاشة خطأ حمراء.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "Rendered more hooks than during the previous render.",
              "Rendered more hooks than during the previous render.",
            ),
            fix: bi(
              "A hook is called conditionally or after an early return. Move every hook above the first return and guard only the work inside the effect or callback.",
              "يُستدعى خطاف بشكل شرطي أو بعد إرجاع مبكر. انقل كل الخطافات فوق أول return واحمِ العمل داخل الأثر أو دالة الاستدعاء فقط.",
            ),
          },
        ],
      },
      {
        id: "strict-effect-step",
        title: bi("Verify effect cleanup with StrictMode", "تحقق من تنظيف الأثر باستخدام StrictMode"),
        goal: bi(
          "Wrap a ChatRoom subscription effect in StrictMode and observe setup, cleanup and setup again with one active subscription.",
          "غلّف أثر اشتراك ChatRoom بـ StrictMode ولاحظ الإعداد والتنظيف والإعداد مجدداً مع اشتراك واحد نشط.",
        ),
        explanation: [
          bi(
            "Create StrictEffect.tsx with subscribeToRoom returning an unsubscribe function, a ChatRoom component whose effect logs setup, subscribes, logs cleanup and unsubscribes, and an App wrapped in StrictMode. Run it in development and read the console order: setup, cleanup, setup. Then temporarily remove the returned cleanup and confirm StrictMode logs setup twice without cleanup.",
            "أنشئ StrictEffect.tsx فيه subscribeToRoom تعيد دالة إلغاء اشتراك ومكوّن ChatRoom يسجّل الأثر إعداداً ويشترك ويسجّل التنظيف ويلغي الاشتراك وتطبيق App مغلّفاً بـ StrictMode. وشغّله في التطوير واقرأ ترتيب الطرفية: إعداد ثم تنظيف ثم إعداد. ثم احذف التنظيف المعاد مؤقتاً وتأكد من أن StrictMode يسجّل الإعداد مرتين دون تنظيف.",
          ),
        ],
        code: [
          {
            label: "StrictEffect.tsx",
            language: "tsx",
            code: `import { StrictMode, useEffect, useState } from "react";
import { Text, View } from "react-native";

function subscribeToRoom(
  roomId: string,
  onMessage: (text: string) => void,
): () => void {
  const timer = setInterval(() => onMessage("ping from " + roomId), 1000);
  return () => clearInterval(timer);
}

export function ChatRoom({ roomId }: { roomId: string }) {
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    console.log("setup: subscribe", roomId);
    const unsubscribe = subscribeToRoom(roomId, (text) => {
      setMessages((prev) => [...prev, text]);
    });
    return () => {
      console.log("cleanup: unsubscribe", roomId);
      unsubscribe();
    };
  }, [roomId]);

  return (
    <View>
      {messages.map((message) => (
        <Text key={message}>{message}</Text>
      ))}
    </View>
  );
}

export function App() {
  return (
    <StrictMode>
      <ChatRoom roomId="general" />
    </StrictMode>
  );
}
// Development console order on mount:
// setup: subscribe general
// cleanup: unsubscribe general
// setup: subscribe general`,
          },
        ],
        expected: bi(
          "In development StrictMode logs setup: subscribe general, cleanup: unsubscribe general and setup: subscribe general in that order. The timer from the first setup is cleared, so exactly one subscription remains active; without the cleanup StrictMode logs setup twice and two timers remain.",
          "في التطوير يسجّل StrictMode القيم setup: subscribe general ثم cleanup: unsubscribe general ثم setup: subscribe general بهذا الترتيب. ويُلغى مؤقت الإعداد الأول فيبقى اشتراك واحد نشط بالضبط وبدون التنظيف يسجّل StrictMode الإعداد مرتين ويبقى مؤقتان.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx StrictEffect.tsx, open the app in development and compare the console output. Then remove the returned cleanup function and confirm the duplicate subscription appears.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx StrictEffect.tsx وافتح التطبيق في التطوير وقارن مخرجات الطرفية. ثم احذف دالة التنظيف المعادة وتأكد من ظهور الاشتراك المكرر.",
        ),
      },
      {
        id: "strict-pure-step",
        title: bi("Compare an impure and a pure component under StrictMode", "قارن مكوّناً غير نقي وآخر نقياً تحت StrictMode"),
        goal: bi(
          "Show how a module-level mutation during render doubles under StrictMode while a pure calculation stays stable.",
          "أظهر كيف يتضاعف تعديل متغير وحدة أثناء العرض تحت StrictMode بينما يبقى الحساب النقي مستقراً.",
        ),
        explanation: [
          bi(
            "Create StrictPure.tsx with ApprovalsImpure pushing every name into a module-level array during render and ApprovalsPure computing the count locally. Render both inside StrictMode with names [\"Tea\", \"Bread\"]. In development the impure version shows 4 approvals because render runs twice; the pure version shows 2 approvals for 2 requests. Fix the impure component by computing its value purely and keep StrictMode enabled.",
            "أنشئ StrictPure.tsx فيه ApprovalsImpure تدفع كل اسم إلى مصفوفة على مستوى الوحدة أثناء العرض وApprovalsPure تحسب العدد محلياً. واعرض كليهما داخل StrictMode بالأسماء [\"Tea\", \"Bread\"]. وفي التطوير تعرض النسخة غير النقية 4 approvals لأن العرض يعمل مرتين بينما تعرض النقية 2 approvals for 2 requests. وأصلح المكوّن غير النقي بحساب قيمته بشكل نقي وأبقِ StrictMode مفعّلاً.",
          ),
        ],
        code: [
          {
            label: "StrictPure.tsx",
            language: "tsx",
            code: `import { StrictMode } from "react";
import { Text, View } from "react-native";

const approvals: string[] = [];

function ApprovalsImpure({ names }: { names: string[] }) {
  for (const name of names) {
    approvals.push(name);
  }
  return <Text>{approvals.length} approvals (impure)</Text>;
}

function ApprovalsPure({ names }: { names: string[] }) {
  const count = names.filter((name) => name.trim().length > 0).length;
  return <Text>{count} approvals for {names.length} requests</Text>;
}

export function App() {
  const names = ["Tea", "Bread"];
  return (
    <StrictMode>
      <View>
        <ApprovalsImpure names={names} />
        <ApprovalsPure names={names} />
      </View>
    </StrictMode>
  );
}
// Development render twice:
// ApprovalsImpure mutates approvals twice and displays "4 approvals (impure)".
// ApprovalsPure displays "2 approvals for 2 requests" on both calls.`,
          },
        ],
        expected: bi(
          "Strict checking passes. Under development StrictMode the impure line shows 4 approvals (impure) because the render body runs twice and pushes each name twice; the pure line shows 2 approvals for 2 requests. In production the impure output would differ again because render runs once.",
          "يمر الفحص الصارم. وتحت StrictMode في التطوير يعرض السطر غير النقي 4 approvals (impure) لأن جسم العرض يعمل مرتين ويدفع كل اسم مرتين بينما يعرض السطر النقي 2 approvals for 2 requests. وفي الإنتاج سيختلف المخرج غير النقي مجدداً لأن العرض يعمل مرة واحدة.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx StrictPure.tsx, render under StrictMode and read both lines. Then replace ApprovalsImpure's body with a local count or remove it and confirm the output no longer depends on render count.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx StrictPure.tsx واعرضه تحت StrictMode واقرأ السطرين. ثم استبدل جسم ApprovalsImpure بعدّ محلي أو احذفه وتأكد من أن المخرج لم يعد يعتمد على عدد العروض.",
        ),
      },
    ],
    finalResult: bi(
      "You can apply the Rules of Hooks by keeping every hook unconditional at the top level, keep render logic pure, and use StrictMode's double render and setup-cleanup-setup cycle to catch impure code and missing cleanup.",
      "تستطيع تطبيق قواعد الخطافات بإبقاء كل خطاف غير مشروط في المستوى الأعلى وإبقاء منطق العرض نقياً واستخدام العرض المزدوج في StrictMode ودورة الإعداد والتنظيف والإعداد لكشف الكود غير النقي ونقص التنظيف.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes break React's hook matching, hide side effects inside render or leave duplicated subscriptions behind when StrictMode re-runs effects.",
      "تكسر هذه الأخطاء مطابقة React للخطافات أو تخفي آثاراً جانبية داخل العرض أو تترك اشتراكات مكررة عندما يعيد StrictMode تشغيل الآثار.",
    ),
    items: [
      {
        id: "hook-in-condition",
        title: bi("Calling a hook inside an if statement", "استدعاء خطاف داخل جملة if"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useState } from "react";
import { Text } from "react-native";

type BannerProps = { visible: boolean };

export function Banner({ visible }: BannerProps) {
  if (visible) {
    const [text, setText] = useState("Welcome");
    return <Text>{text}</Text>;
  }
  return <Text>Hidden</Text>;
  // Toggling visible changes the number of hooks between renders:
  // "Rendered fewer hooks than expected" or "Rendered more hooks than during the previous render".
}`,
        },
        why: bi(
          "React matches the first useState call to a fixed slot in the component's hook list. When visible is false the component calls zero hooks, so the slot count changes when visible flips. React cannot tell which hook was skipped and throws an order error rather than risk corrupting state.",
          "يطابق React أول استدعاء useState بفتحة ثابتة في قائمة خطافات المكوّن. وعندما تكون visible مساوية لـ false لا يستدعي المكوّن أي خطاف فيتغير عدد الفتحات عند تبديل visible. ولا يستطيع React معرفة أي خطاف تُخطي فيرمي خطأ ترتيب بدلاً من المخاطرة بإفساد الحالة.",
        ),
        error: "Rendered more hooks than during the previous render.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useState } from "react";
import { Text } from "react-native";

type BannerProps = { visible: boolean };

export function Banner({ visible }: BannerProps) {
  const [text] = useState("Welcome"); // always hook 1
  return <Text>{visible ? text : "Hidden"}</Text>;
}
// Both visible values call exactly one useState in the same position.`,
        },
        fixExplanation: bi(
          "Move the hook above the condition and use the condition only to choose the returned JSX. The hook runs on every render in the same order.",
          "انقل الخطاف فوق الشرط واستخدم الشرط فقط لاختيار JSX المعاد. فيعمل الخطاف في كل عرض بالترتيب نفسه.",
        ),
      },
      {
        id: "hook-after-early-return",
        title: bi("Calling hooks after an early return", "استدعاء الخطافات بعد إرجاع مبكر"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function TaskDetails({ taskId }: { taskId: string | null }) {
  const [loading, setLoading] = useState(false);
  if (!taskId) {
    return <Text>Select a task</Text>;
  }
  const [notes, setNotes] = useState("");
  useEffect(() => {
    setLoading(true);
    setNotes("Notes for " + taskId);
    setLoading(false);
  }, [taskId]);
  return <Text>{loading ? "Loading" : notes}</Text>;
}
// Selecting a task renders three hooks after a zero-hook render.`,
        },
        why: bi(
          "The early return looks harmless because it appears before the second useState in source order, but hooks are tracked per render, not per source line. The first render with taskId null ends after one hook; the next render calls three hooks and shifts every slot. The same error also appears when a conditionally called hook is inside a ternary or a nested helper function.",
          "تبدو الإعادة المبكرة غير ضارة لأنها تظهر قبل useState الثاني في ترتيب الكود لكن الخطافات تُتتبع لكل عرض لا لكل سطر مصدري. فأول عرض مع taskId مساوية لـ null ينتهي بعد خطاف واحد والعرض التالي يستدعي ثلاثة خطافات فتتزحزح كل الفتحات. ويظهر الخطأ نفسه أيضاً عندما يكون الخطاف الشرطي داخل معامل ثلاثي أو دالة مساعدة متداخلة.",
        ),
        error: "Rendered more hooks than during the previous render.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { Text } from "react-native";

export function TaskDetails({ taskId }: { taskId: string | null }) {
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (taskId === null) {
      setNotes("");
      return;
    }
    setNotes("Notes for " + taskId);
  }, [taskId]);

  if (!taskId) {
    return <Text>Select a task</Text>;
  }
  return <Text>{notes}</Text>;
}
// useState and useEffect always run first, in the same order.`,
        },
        fixExplanation: bi(
          "Move every hook above the earliest return. Keep the null check inside the effect or derive the rendered text from taskId so the hook order never depends on props.",
          "انقل كل الخطافات فوق أول return. وأبقِ فحص null داخل الأثر أو اشتق النص المعروض من taskId كي لا يعتمد ترتيب الخطافات على الخصائص أبداً.",
        ),
      },
      {
        id: "side-effect-in-render",
        title: bi("Mutating shared state while rendering", "تعديل حالة مشتركة أثناء العرض"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { StrictMode } from "react";
import { Text, View } from "react-native";

const approvals: string[] = [];

function Approvals({ names }: { names: string[] }) {
  for (const name of names) {
    approvals.push(name); // side effect in render
  }
  return <Text>{approvals.length} approvals</Text>;
}

export function App() {
  return (
    <StrictMode>
      <View>
        <Approvals names={["Tea", "Bread"]} />
      </View>
    </StrictMode>
  );
}
// StrictMode renders twice, so approvals.length becomes 4 for 2 names.`,
        },
        why: bi(
          "Rendering a component must be a pure calculation. Pushing into a module-level array changes data outside the component, so each render call adds more items. StrictMode intentionally renders twice in development to reveal this, and concurrent rendering may also repeat or discard renders.",
          "يجب أن يكون عرض المكوّن حساباً نقياً. ودفع العناصر في مصفوفة على مستوى الوحدة يغيّر بيانات خارج المكوّن فيضيف كل استدعاء عرض عناصر أكثر. ويعرض StrictMode مرتين عمداً في التطوير لكشف ذلك وقد يعيد العرض المتزامن العروض أو يهملها أيضاً.",
        ),
        error: "StrictMode renders twice and shows 4 approvals for 2 names.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { Text, View } from "react-native";

function Approvals({ names }: { names: string[] }) {
  const count = names.filter((name) => name.trim().length > 0).length;
  return <Text>{count} approvals</Text>;
}

export function App() {
  return (
    <View>
      <Approvals names={["Tea", "Bread"]} />
    </View>
  );
}
// Pure render: 2 approvals on every call, even when StrictMode renders twice.`,
        },
        fixExplanation: bi(
          "Compute values from props and state inside the component without changing anything outside. Keep mutations in event handlers or external-store synchronization in useEffect.",
          "احسب القيم من الخصائص والحالة داخل المكوّن دون تغيير أي شيء خارجه. وأبقِ التعديلات في معالجات الأحداث أو مزامنة المخازن الخارجية في useEffect.",
        ),
      },
      {
        id: "effect-without-cleanup",
        title: bi("Subscribing in an effect without returning cleanup", "الاشتراك في أثر دون إعادة دالة تنظيف"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useEffect } from "react";
import { Text } from "react-native";

function subscribe(roomId: string): () => void {
  console.log("subscribe", roomId);
  return () => console.log("unsubscribe", roomId);
}

export function ChatRoom({ roomId }: { roomId: string }) {
  useEffect(() => {
    subscribe(roomId); // return value is ignored: no cleanup
  }, [roomId]);

  return <Text>Room: {roomId}</Text>;
}
// StrictMode runs setup twice without cleanup, leaving two live subscriptions.
// Switching roomId also leaks the old subscription and unmount never removes it.`,
        },
        why: bi(
          "An effect callback that does not return cleanup leaves every subscription, timer or listener alive. StrictMode's extra setup exposes the duplicate in development, and every room change adds another listener because the old one was never removed. The leak causes duplicate messages, memory growth and work after unmount.",
          "تترك دالة رجوع الأثر التي لا تعيد تنظيفاً كل اشتراك أو مؤقت أو مستمع حياً. ويكشف الإعداد الإضافي في StrictMode التكرار في التطوير ويضيف كل تغيير غرفة مستمعاً آخر لأن القديم لم يُزل أبداً. ويسبب التسرب رسائل مكررة ونمو الذاكرة وعملاً بعد إزالة المكوّن.",
        ),
        error: "StrictMode logs subscribe twice with no unsubscribe; two subscriptions stay active after one mount.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useEffect } from "react";
import { Text } from "react-native";

function subscribe(roomId: string): () => void {
  console.log("subscribe", roomId);
  return () => console.log("unsubscribe", roomId);
}

export function ChatRoom({ roomId }: { roomId: string }) {
  useEffect(() => {
    const unsubscribe = subscribe(roomId);
    return () => unsubscribe();
  }, [roomId]);

  return <Text>Room: {roomId}</Text>;
}
// StrictMode logs subscribe, unsubscribe, subscribe and leaves one active subscription.
// Changing roomId or unmounting calls cleanup and removes it.`,
        },
        fixExplanation: bi(
          "Return a cleanup function from every effect that creates a subscription, timer or listener. Cleanup runs before the next effect execution and on unmount, so setup and cleanup stay balanced.",
          "أعد دالة تنظيف من كل أثر ينشئ اشتراكاً أو مؤقتاً أو مستمعاً. فالتنظيف يعمل قبل تنفيذ الأثر التالي وعند إزالة المكوّن فيبقى الإعداد والتنظيف متوازنين.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both TSX files in Command Prompt inside your Expo project or scratch folder and type-check each with npx tsc --noEmit --strict --jsx react-jsx. Then verify the toggle and console behavior in development and document one limitation.",
      "أنشئ ملفي TSX في Command Prompt داخل مشروع Expo أو مجلد تجريبي وافحص كلاً منهما بـ npx tsc --noEmit --strict --jsx react-jsx. ثم تحقق من التبديل وسلوك الطرفية في التطوير ووثّق قيداً واحداً.",
    ),
    tasks: [
      {
        id: "fix-conditional-hook",
        kind: "code",
        title: bi("Fix a conditional hook and verify cleanup", "أصلح خطافاً شرطياً وتحقّق من التنظيف"),
        instructions: [
          bi(
            "Create FixedProfile.tsx starting from a component that calls useState and useEffect only when userId is non-null. Move every hook to the top level or into a custom usePresence(userId) hook so all renders call the same hooks in the same order.",
            "أنشئ FixedProfile.tsx بدءاً من مكوّن يستدعي useState وuseEffect فقط عندما تكون userId غير null. وانقل كل الخطافات إلى المستوى الأعلى أو إلى خطاف مخصص usePresence(userId) لتدعو كل العروض الخطافات نفسها بالترتيب نفسه.",
          ),
          bi(
            "Add a presence subscription in the effect that reports online on setup and offline in cleanup, and wrap the screen in StrictMode. Toggle Sign in and Sign out several times, verify the text changes and record the setup/cleanup order. Document one limitation: StrictMode double invocation runs only in development and does not replace tests, and the ESLint hook rule catches static order violations but not all runtime leaks.",
            "أضف اشتراك حضور في الأثر يبلّغ online عند الإعداد وoffline عند التنظيف وغلّف الشاشة بـ StrictMode. وبدّل Sign in وSign out عدة مرات وتأكد من تغير النص وسجّل ترتيب الإعداد والتنظيف. ووثّق قيداً واحداً: تشغيل StrictMode المزدوج يعمل في التطوير فقط ولا يستبدل الاختبارات وقاعدة ESLint للخطافات تكشف مخالفات الترتيب الساكنة لا كل تسريبات التشغيل.",
          ),
        ],
        hints: [
          bi(
            "Put both useState calls and useEffect before the if (!userId) return; the effect can guard its own work with if (userId === null).",
            "ضع استدعاءي useState وuseEffect قبل if (!userId) return ويمكن للأثر حماية عمله بـ if (userId === null).",
          ),
          bi(
            "Return the unsubscribe function from the subscription inside the effect callback; do not mark the effect callback async.",
            "أعد دالة إلغاء الاشتراك من الاشتراك داخل دالة رجوع الأثر ولا تجعل دالة رجوع الأثر غير متزامنة.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "tsx",
          code: `import { StrictMode, useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

type PresenceStatus = "online" | "offline";

function subscribePresence(
  userId: string,
  onStatus: (status: PresenceStatus) => void,
): () => void {
  console.log("setup: subscribe presence", userId);
  onStatus("online");
  return () => {
    console.log("cleanup: unsubscribe presence", userId);
    onStatus("offline");
  };
}

function usePresence(userId: string | null): PresenceStatus {
  const [status, setStatus] = useState<PresenceStatus>("offline");

  useEffect(() => {
    if (userId === null) {
      setStatus("offline");
      return;
    }
    return subscribePresence(userId, setStatus);
  }, [userId]);

  return status;
}

export function ProfileScreen() {
  const [userId, setUserId] = useState<string | null>(null);
  const status = usePresence(userId);

  return (
    <View>
      <Text>{userId ? userId + " is " + status : "Signed out"}</Text>
      <Pressable onPress={() => setUserId(userId ? null : "u-1")}>
        <Text>{userId ? "Sign out" : "Sign in"}</Text>
      </Pressable>
    </View>
  );
}

export function App() {
  return (
    <StrictMode>
      <ProfileScreen />
    </StrictMode>
  );
}
// Signed out: "Signed out".
// Press Sign in: "u-1 is online" after setup; StrictMode logs setup, cleanup, setup.
// Press Sign out: cleanup sets offline, screen shows "Signed out" with no hook error.

// Before the fix, useState(status) and useEffect sat after if (!userId) return,
// so toggling from signed out to signed in threw "Rendered more hooks than during
// the previous render".

// Limitation: StrictMode checks run only in development; static ESLint catches
// conditional hooks but not every unbalanced subscription at runtime.`,
        },
        expected: bi(
          "Strict checking passes. The app starts on Signed out. Pressing Sign in shows u-1 is online and logs setup, cleanup, setup under StrictMode; pressing Sign out shows Signed out and logs cleanup. Repeated toggles keep working with no hook order error.",
          "يمر الفحص الصارم. يبدأ التطبيق على Signed out والضغط على Sign in يعرض u-1 is online ويسجّل setup وcleanup وsetup تحت StrictMode والضغط على Sign out يعرض Signed out ويسجّل cleanup. ويستمر التبديل المتكرر بلا خطأ ترتيب.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx FixedProfile.tsx, render in development, toggle at least four times and compare the console setup and cleanup lines. Confirm that the buggy pre-fix version throws an order error and note the development-only limitation.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx FixedProfile.tsx واعرضه في التطوير وبدّل أربع مرات على الأقل وقارن أسطر setup وcleanup في الطرفية. وتأكد من أن النسخة المعطوبة قبل الإصلاح ترمي خطأ ترتيب ودوّن قيد التطوير فقط.",
        ),
      },
      {
        id: "pure-render-cleanup",
        kind: "code",
        title: bi("Keep render pure and clean up a subscription under StrictMode", "أبقِ العرض نقياً ونظّف اشتراكاً تحت StrictMode"),
        instructions: [
          bi(
            "Create StrictAudit.tsx with an impure component that pushes names into a module-level array during render and a pure component that computes the count locally. Render both inside StrictMode and compare the text after double render.",
            "أنشئ StrictAudit.tsx فيه مكوّن غير نقي يدفع أسماءً إلى مصفوفة على مستوى الوحدة أثناء العرض ومكوّن نقي يحسب العدد محلياً. واعرض كليهما داخل StrictMode وقارن النص بعد العرض المزدوج.",
          ),
          bi(
            "Add a Room component with an effect that increments a module-level active counter in setup, logs it, decrements in cleanup and returns that cleanup. Wrap everything in StrictMode, verify the log shows setup 1, cleanup 0, setup 1 and that the final active count is 1. Remove the cleanup temporarily to see it leak to 2, then restore it. Document one limitation: StrictMode extra work occurs only in development.",
            "أضف مكوّن Room بأثر يزيد عدّاداً نشطاً على مستوى الوحدة في الإعداد ويسجّله وينقصه في التنظيف ويعيد ذلك التنظيف. وغلّف كل شيء بـ StrictMode وتأكد من ظهور setup 1 ثم cleanup 0 ثم setup 1 وأن العدد النشط النهائي 1. واحذف التنظيف مؤقتاً لتراه يتسرب إلى 2 ثم أعده. ووثّق قيداً واحداً: العمل الإضافي لـ StrictMode يحدث في التطوير فقط.",
          ),
        ],
        hints: [
          bi(
            "The module-level active counter is external state; setup increments it and cleanup decrements it, so StrictMode's setup-cleanup-setup cycle must return to 1.",
            "العدّاد النشط على مستوى الوحدة حالة خارجية يزيده الإعداد وينقصه التنظيف لذا يجب أن تعود دورة الإعداد والتنظيف والإعداد في StrictMode إلى 1.",
          ),
          bi(
            "Never call mutating functions during render. Compute the approvals count from the names prop with filter inside the pure component.",
            "لا تستدعِ دوال تعديل أثناء العرض واحسب عدد الموافقات من خاصية names باستخدام filter داخل المكوّن النقي.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "tsx",
          code: `import { StrictMode, useEffect } from "react";
import { Text, View } from "react-native";

const approvals: string[] = [];

function ApprovalsImpure({ names }: { names: string[] }) {
  for (const name of names) approvals.push(name);
  return <Text>{approvals.length} approvals (impure)</Text>;
}

function ApprovalsPure({ names }: { names: string[] }) {
  const count = names.filter((name) => name.trim().length > 0).length;
  return <Text>{count} approvals for {names.length} requests</Text>;
}

let active = 0;

function subscribeRoom(): () => void {
  active += 1;
  console.log("setup: active", active);
  return () => {
    active -= 1;
    console.log("cleanup: active", active);
  };
}

function Room() {
  useEffect(() => {
    return subscribeRoom();
  }, []);
  return <Text>Room subscription active: {active}</Text>;
}

export function App() {
  return (
    <StrictMode>
      <View>
        <ApprovalsImpure names={["Tea", "Bread"]} />
        <ApprovalsPure names={["Tea", "Bread"]} />
        <Room />
      </View>
    </StrictMode>
  );
}
// Development output after StrictMode double work:
// "4 approvals (impure)"
// "2 approvals for 2 requests"
// console: setup: active 1 / cleanup: active 0 / setup: active 1
// Final active subscription count: 1.
// Removing the returned cleanup logs setup: active 1 then setup: active 2 and leaks.

// Limitation: StrictMode extra renders and effect cycles happen only in
// development; production runs must still be verified with tests and profiling.`,
        },
        expected: bi(
          "Strict checking passes. Development shows 4 approvals (impure) for the impure component but 2 approvals for 2 requests for the pure one. Room logs setup active 1, cleanup active 0 and setup active 1; removing the cleanup logs setup twice and leaves 2 active subscriptions.",
          "يمر الفحص الصارم. ويعرض التطوير 4 approvals (impure) للمكوّن غير النقي لكن 2 approvals for 2 requests للنقي. ويسجّل Room القيم setup active 1 وcleanup active 0 وsetup active 1 وحذف التنظيف يسجّل setup مرتين ويترك اشتراكين نشطين.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx StrictAudit.tsx, render under StrictMode and read both text lines and console lines. Then comment out the returned cleanup inside Room and confirm setup runs twice and active reaches 2.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx StrictAudit.tsx واعرضه تحت StrictMode واقرأ سطري النص وأسطر الطرفية. ثم علّق التنظيف المعاد داخل Room وتأكد من تشغيل setup مرتين ووصول active إلى 2.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after the conditional hook is fixed, the toggle and cleanup logs are verified under StrictMode, the impure render is removed and you documented a limitation.",
      "حدّد معايير بعد إصلاح الخطاف الشرطي والتحقق من التبديل وسجلات التنظيف تحت StrictMode وإزالة العرض غير النقي وتوثيقك لقيد.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-hook-order",
        kind: "mcq",
        prompt: bi(
          "Why does calling useState inside an if statement break React?",
          "لماذا يكسر استدعاء useState داخل جملة if تطبيق React؟",
        ),
        options: [
          {
            text: bi(
              "React matches hooks to stored slots by call order, so skipping or adding a conditional hook shifts every later slot.",
              "يطابق React الخطافات بالفتحات المخزنة عبر ترتيب الاستدعاء فتخطي خطاف شرطي أو إضافته يزيح كل فتحة لاحقة.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Hook identity comes from call order, not names or source location, so conditional calls change the sequence.",
              "صحيح. هوية الخطاف تأتي من ترتيب الاستدعاء لا من الأسماء أو موقع المصدر لذا فالاستدعاءات الشرطية تغيّر التسلسل.",
            ),
          },
          {
            text: bi(
              "useState cannot be used with boolean values.",
              "لا يمكن استخدام useState مع القيم المنطقية.",
            ),
            feedback: bi(
              "Incorrect. useState supports booleans; the problem is calling the hook conditionally.",
              "غير صحيح. يدعم useState القيم المنطقية والمشكلة هي استدعاء الخطاف بشكل شرطي.",
            ),
          },
          {
            text: bi(
              "React only runs hooks once per app and ignores later calls.",
              "يشغّل React الخطافات مرة واحدة لكل تطبيق ويتجاهل الاستدعاءات اللاحقة.",
            ),
            feedback: bi(
              "Incorrect. Hooks run on every render of their component, which is why consistent order matters.",
              "غير صحيح. تعمل الخطافات في كل عرض لمكوّنها ولهذا يهم الترتيب المتسق.",
            ),
          },
          {
            text: bi(
              "The if keyword is reserved inside component functions.",
              "الكلمة if محجوزة داخل دوال المكوّنات.",
            ),
            feedback: bi(
              "Incorrect. If statements are normal in components; hooks simply must stay outside them.",
              "غير صحيح. جمل if عادية داخل المكوّنات لكن يجب أن تبقى الخطافات خارجها فقط.",
            ),
          },
        ],
      },
      {
        id: "quiz-allowed-hook",
        kind: "mcq",
        prompt: bi(
          "Which place is valid for calling useEffect?",
          "أي مكان صالح لاستدعاء useEffect؟",
        ),
        options: [
          {
            text: bi(
              "At the top level of a custom hook before any conditional return.",
              "في المستوى الأعلى لخطاف مخصص قبل أي إرجاع شرطي.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Custom hooks are React functions and must call hooks unconditionally at their top level.",
              "صحيح. الخطافات المخصصة دوال React ويجب أن تستدعي الخطافات بلا شرط في مستواها الأعلى.",
            ),
          },
          {
            text: bi(
              "Inside an onPress event handler.",
              "داخل معالج حدث onPress.",
            ),
            feedback: bi(
              "Incorrect. Event handlers run outside render and cannot call hooks.",
              "غير صحيح. تعمل معالجات الأحداث خارج العرض ولا تستطيع استدعاء الخطافات.",
            ),
          },
          {
            text: bi(
              "Inside a nested helper function defined during render.",
              "داخل دالة مساعدة متداخلة معرّفة أثناء العرض.",
            ),
            feedback: bi(
              "Incorrect. Nested functions may run conditionally and are not React components or hooks.",
              "غير صحيح. قد تعمل الدوال المتداخلة بشكل شرطي وليست مكوّنات React أو خطافات.",
            ),
          },
          {
            text: bi(
              "After an early return that only happens while loading.",
              "بعد إرجاع مبكر يحدث فقط أثناء التحميل.",
            ),
            feedback: bi(
              "Incorrect. Hooks after an early return change the hook count between renders.",
              "غير صحيح. الخطافات بعد إرجاع مبكر تغيّر عدد الخطافات بين العروض.",
            ),
          },
        ],
      },
      {
        id: "quiz-strictmode",
        kind: "mcq",
        prompt: bi(
          "What extra work does StrictMode perform in development?",
          "ما العمل الإضافي الذي ينفذه StrictMode في التطوير؟",
        ),
        options: [
          {
            text: bi(
              "It calls component bodies twice and runs each effect setup, cleanup and setup again.",
              "يستدعي أجسام المكوّنات مرتين ويشغّل لكل أثر الإعداد والتنظيف والإعداد مجدداً.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Double render exposes impure logic and the setup-cleanup-setup cycle verifies balanced cleanup.",
              "صحيح. يكشف العرض المزدوج المنطق غير النقي وتتحقق دورة الإعداد والتنظيف والإعداد من توازن التنظيف.",
            ),
          },
          {
            text: bi(
              "It blocks all effects from running until the user presses a button.",
              "يمنع كل الآثار من العمل حتى يضغط المستخدم زراً.",
            ),
            feedback: bi(
              "Incorrect. Effects still run; StrictMode adds an extra cleanup and setup cycle.",
              "غير صحيح. تعمل الآثار كما هي ويضيف StrictMode دورة تنظيف وإعداد إضافية.",
            ),
          },
          {
            text: bi(
              "It repeats renders in production builds as well to improve accuracy.",
              "يكرر العروض في نسخ الإنتاج أيضاً لتحسين الدقة.",
            ),
            feedback: bi(
              "Incorrect. StrictMode's extra checks are development-only and stripped from production behavior.",
              "غير صحيح. فحوص StrictMode الإضافية للتطوير فقط وتُستبعد من سلوك الإنتاج.",
            ),
          },
          {
            text: bi(
              "It automatically moves conditional hooks to the top of the file.",
              "ينقل الخطافات الشرطية تلقائياً إلى أعلى الملف.",
            ),
            feedback: bi(
              "Incorrect. StrictMode only reports problems; you must move the hooks yourself.",
              "غير صحيح. يبلّغ StrictMode عن المشكلات فقط وعليك نقل الخطافات بنفسك.",
            ),
          },
        ],
      },
      {
        id: "quiz-impure-render",
        kind: "mcq",
        prompt: bi(
          "A component increments a module-level counter during render. Why is that a bug?",
          "يزيد مكوّن عدّاداً على مستوى الوحدة أثناء العرض. لماذا يُعد ذلك خطأً؟",
        ),
        options: [
          {
            text: bi(
              "Render must be pure; StrictMode calls it twice and concurrent rendering may repeat it, so the displayed count changes unpredictably.",
              "يجب أن يكون العرض نقياً فـ StrictMode يستدعيه مرتين وقد يعيده العرض المتزامن فيتغير العدد المعروض بشكل غير متوقع.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Mutating shared data during render makes output depend on how many times React calls the component.",
              "صحيح. تعديل البيانات المشتركة أثناء العرض يجعل المخرجات تعتمد على عدد مرات استدعاء React للمكوّن.",
            ),
          },
          {
            text: bi(
              "Module-level variables are not allowed in TypeScript files.",
              "لا يُسمح بالمتغيرات على مستوى الوحدة في ملفات TypeScript.",
            ),
            feedback: bi(
              "Incorrect. Module variables are valid, but they must not be mutated during render.",
              "غير صحيح. متغيرات الوحدة صالحة لكن لا يجوز تعديلها أثناء العرض.",
            ),
          },
          {
            text: bi(
              "StrictMode removes the counter before every render.",
              "يحذف StrictMode العدّاد قبل كل عرض.",
            ),
            feedback: bi(
              "Incorrect. StrictMode does not reset your module variables; it repeats the render call.",
              "غير صحيح. لا يعيد StrictMode ضبط متغيرات وحدتك بل يكرر استدعاء العرض.",
            ),
          },
          {
            text: bi(
              "Counters should always be stored in useEffect instead of a variable.",
              "ينبغي تخزين العدّادات دائماً في useEffect بدلاً من متغير.",
            ),
            feedback: bi(
              "Incorrect. The fix is to compute render output from props or state; effects are for external synchronization.",
              "غير صحيح. الإصلاح حساب مخرجات العرض من الخصائص أو الحالة والآثار للمزامنة الخارجية.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Explain the Rules of Hooks and why React matches hooks by call order.",
          "اشرح قواعد الخطافات ولماذا يطابق React الخطافات بترتيب الاستدعاء.",
        ),
        answer: bi(
          "React stores each component instance's hooks in a list. On the first render, each hook call creates the next entry; on later renders React matches the first call to the first slot, the second to the second and so on. It does not use variable names or inspect conditions. Therefore hooks must run in the same order on every render: only at the top level of function components and custom hooks, never inside conditions, loops, nested functions or after an early return. A hook skipped by an if statement shifts all later hooks to wrong slots and causes errors like Rendered more hooks than during the previous render. The react-hooks/rules-of-hooks ESLint rule catches many violations statically. If work should be conditional, keep the hook unconditional and guard inside the effect or callback, or split conditional UI into a child component.",
          "يخزّن React خطافات كل نسخة مكوّن في قائمة. ففي العرض الأول ينشئ كل استدعاء خطاف المدخل التالي وفي العروض اللاحقة يطابق React الاستدعاء الأول بالفتحة الأولى والثاني بالثانية وهكذا ولا يستخدم أسماء المتغيرات ولا يفحص الشروط. لذا يجب أن تعمل الخطافات بالترتيب نفسه في كل عرض وفقط في المستوى الأعلى لمكوّنات الدوال والخطافات المخصصة ولا تعمل داخل الشروط أو الحلقات أو الدوال المتداخلة أو بعد إرجاع مبكر. والخطاف الذي تتخطاه جملة if يزيح كل الخطافات اللاحقة إلى فتحات خاطئة ويسبب أخطاء مثل Rendered more hooks than during the previous render. وتكشف قاعدة ESLint react-hooks/rules-of-hooks كثيراً من المخالفات ساكناً. وإذا كان العمل يجب أن يكون شرطياً فأبقِ الخطاف غير مشروط واحمِ داخل الأثر أو دالة الاستدعاء أو قسّم الواجهة الشرطية إلى مكوّن ابن.",
        ),
      },
      {
        question: bi(
          "What does StrictMode check in development, and how do you fix the problems it reveals?",
          "ما الذي يفحصه StrictMode في التطوير وكيف تصلح المشكلات التي يكشفها؟",
        ),
        answer: bi(
          "StrictMode is a wrapper around the app or subtree. In development it calls component bodies, state initializer functions and useMemo calculations twice, and for every effect it runs setup, then cleanup, then setup again. In production these repetitions do not happen. Double render exposes impure render logic: mutating module variables, mutating props or state, or starting side effects during render makes the two calls produce different results. Fix it by computing JSX purely from props and state and moving mutations to event handlers, effects or refs. The setup-cleanup-setup cycle checks that each effect cleans up completely, so subscriptions, timers and listeners must be removed in a returned cleanup function and setup must be safe to repeat. If StrictMode logs setup twice with no cleanup, return an unsubscribe or clear function. Do not remove StrictMode to silence the warning; fix the component.",
          "StrictMode غلاف حول التطبيق أو شجرة فرعية. وفي التطوير يستدعي أجسام المكوّنات ودوال تهيئة الحالة وحسابات useMemo مرتين ويشغّل لكل أثر الإعداد ثم التنظيف ثم الإعداد مجدداً. وفي الإنتاج لا تحدث هذه التكرارات. ويكشف العرض المزدوج منطق العرض غير النقي: تعديل متغيرات الوحدة أو الخصائص أو الحالة أو بدء آثار جانبية أثناء العرض يجعل الاستدعاءين ينتجان نتائج مختلفة. فأصلحه بحساب JSX بشكل نقي من الخصائص والحالة ونقل التعديلات إلى معالجات الأحداث والآثار والمراجع. وتتحقق دورة الإعداد والتنظيف والإعداد من أن كل أثر ينظف بالكامل لذا يجب إزالة الاشتراكات والمؤقتات والمستمعات في دالة تنظيف معادة وأن يكون الإعداد آمناً للتكرار. وإذا سجّل StrictMode الإعداد مرتين دون تنظيف فأعد دالة إلغاء أو مسح. ولا تحذف StrictMode لإسكات التحذير بل أصلح المكوّن.",
        ),
      },
    ],
    summary: [
      bi(
        "React matches hooks to stored slots by call order, so hooks must run unconditionally at the top level of components and custom hooks, never in conditions, loops or after early returns.",
        "يطابق React الخطافات بالفتحات المخزنة عبر ترتيب الاستدعاء لذا يجب أن تعمل الخطافات بلا شرط في المستوى الأعلى للمكوّنات والخطافات المخصصة ولا تعمل في الشروط أو الحلقات أو بعد الإرجاعات المبكرة.",
      ),
      bi(
        "Render must be pure: derive JSX from props and state without mutating external data or starting side effects; put effects in event handlers or useEffect.",
        "يجب أن يكون العرض نقياً: اشتق JSX من الخصائص والحالة دون تعديل بيانات خارجية أو بدء آثار جانبية وضع الآثار في معالجات الأحداث أو useEffect.",
      ),
      bi(
        "StrictMode development checks call components twice and run effect setup, cleanup and setup again, exposing impure renders and missing cleanup without changing production behavior.",
        "فحوص تطوير StrictMode تستدعي المكوّنات مرتين وتشغّل إعداد الأثر وتنظيفه وإعداده مجدداً فتكشف العروض غير النقية ونقص التنظيف دون تغيير سلوك الإنتاج.",
      ),
      bi(
        "Fix missing cleanup by returning a cleanup function from the effect, and fix conditional hooks by moving them above returns or into a custom hook.",
        "أصلح نقص التنظيف بإعادة دالة تنظيف من الأثر وأصلح الخطافات الشرطية بنقلها فوق الإرجاعات أو إلى خطاف مخصص.",
      ),
    ],
    mastery: [
      bi(
        "I can explain hook order and refactor a conditional hook into a top-level hook or custom hook.",
        "أستطيع شرح ترتيب الخطافات وإعادة هيكلة خطاف شرطي إلى خطاف في المستوى الأعلى أو خطاف مخصص.",
      ),
      bi(
        "I can identify impure render logic and move side effects into event handlers or useEffect.",
        "أستطيع تحديد منطق العرض غير النقي ونقل الآثار الجانبية إلى معالجات الأحداث أو useEffect.",
      ),
      bi(
        "I can describe exactly what StrictMode repeats in development and why it does not affect production.",
        "أستطيع وصف ما يعيده StrictMode في التطوير بدقة وسبب عدم تأثيره في الإنتاج.",
      ),
      bi(
        "I can verify effect cleanup using StrictMode's setup-cleanup-setup order and fix a leaking subscription.",
        "أستطيع التحقق من تنظيف الأثر باستخدام ترتيب الإعداد والتنظيف والإعداد في StrictMode وإصلاح اشتراك متسرب.",
      ),
    ],
  },
};
