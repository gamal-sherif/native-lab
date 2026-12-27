import { bi, type AuthoredLesson } from "../types";

export const componentComposition: AuthoredLesson = {
  id: "m04-v3-01",
  moduleId: "m04",
  demo: "reactComposition",
  cover: "reactComposition",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Composition is how React apps stay small and flexible: a Panel wraps whatever children you pass, a Screen places a header, body and footer, and a parent holds shared state so sibling inputs stay synchronized. Instead of one component with dozens of configuration flags, you combine focused components with children and controlled props.`,
      `التركيب هو ما يُبقي تطبيقات React صغيرة ومرنة: فـ Panel يغلّف أي children تمررها وScreen يضع رأساً وجسماً وتذييلاً ويملك الأب الحالة المشتركة لتبقى حقول الأشقاء متزامنة. فبدلاً من مكوّن واحد بعشرات أعلام التهيئة تجمع مكوّنات مركزة باستخدام children والخصائص المتحكَّم بها.`,
    ),
    why: bi(
      `Screens built from copy-pasted layouts drift, and boolean props such as showHeader, showFooter and compact multiply until no one can predict a component's output. The children prop lets a reusable shell accept arbitrary JSX without knowing its content. Lifting state to the closest common parent removes duplicate copies, so two fields and a preview read the same source of truth; controlled components receive value and onChange from that parent. Derived values such as a completed count are computed during render instead of stored separately, which eliminates stale values and impossible combinations.`,
      `تتباعد الشاشات المبنية من تخطيطات منسوخة وتتضاعف الخصائص المنطقية مثل showHeader وshowFooter وcompact حتى لا يستطيع أحد توقع مخرجات المكوّن. وتتيح خاصية children للغلاف القابل لإعادة الاستخدام قبول أي JSX دون معرفة محتواه. ورفع الحالة إلى أقرب أب مشترك يزيل النسخ المكررة فتقود الحقول الثلاثة ومعاينة واحدة مصدر الحقيقة نفسه وتستلم المكوّنات المتحكَّم بها القيمة onChange من ذلك الأب. وتُحسب القيم المشتقة مثل عدد المنجز أثناء العرض بدلاً من تخزينها منفصلة فتختفي القيم القديمة والتركيبات المستحيلة.`,
    ),
    useCases: [
      {
        title: bi("Reusable layout shells", "أغلفة تخطيط قابلة لإعادة الاستخدام"),
        detail: bi(
          "Build Panel, Card and Screen components that own spacing, border and title while children supply arbitrary content.",
          "ابنِ مكوّنات Panel وCard وScreen التي تملك التباعد والحدود والعنوان بينما توفر children محتوى اعتباطياً.",
        ),
      },
      {
        title: bi("Named slots instead of flags", "فتحات مسماة بدلاً من الأعلام"),
        detail: bi(
          "Pass header, footer or actions as named ReactNode props rather than adding showHeader and showFooter booleans to one component.",
          "مرّر header أو footer أو actions كخصائص ReactNode مسماة بدلاً من إضافة قيم showHeader وshowFooter المنطقية لمكوّن واحد.",
        ),
      },
      {
        title: bi("Shared drafts and controlled fields", "مسودات مشتركة وحقول متحكَّم بها"),
        detail: bi(
          "Lift a draft title or filter into the parent and pass value and onChange down so every field, preview and Save button sees one source of truth.",
          "ارفع عنوان مسودة أو مرشحاً إلى الأب ومرّر value وonChange للأسفل ليرى كل حقل ومعاينة وزر حفظ مصدر حقيقة واحداً.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can write a function component with typed props and return JSX such as View and Text.",
        "تستطيع كتابة مكوّن دالة بخصائص مهيكلة وإرجاع JSX مثل View وText.",
      ),
      bi(
        "You can declare state with useState and update it with a setter instead of assignment.",
        "تستطيع إعلان الحالة بـ useState وتحديثها بالدالة المُعيِّنة لا بالإسناد المباشر.",
      ),
    ],
    objectives: [
      bi(
        "Pass JSX and nested components through the children prop and named slot props.",
        "مرّر JSX والمكوّنات المتداخلة عبر خاصية children وخصائص الفتحات المسماة.",
      ),
      bi(
        "Lift shared state to the closest common parent and wire controlled inputs with value and onChange.",
        "ارفع الحالة المشتركة إلى أقرب أب مشترك واربط الحقول المتحكَّم بها بـ value وonChange.",
      ),
      bi(
        "Derive values during render, update state immutably and recognize when duplicated state causes disagreements.",
        "اشتق القيم أثناء العرض وحدّث الحالة دون تعديل مباشر وميّز متى تسبب الحالة المكررة اختلافات.",
      ),
    ],
    outcomes: [
      bi(
        "You can build a reusable Panel with a title, children and optional footer and reuse it with different content.",
        "تستطيع بناء Panel قابل لإعادة الاستخدام بعنوان وchildren وتذييل اختياري وإعادة استخدامه بمحتوى مختلف.",
      ),
      bi(
        "You can replace boolean configuration props with named slots such as header and footer.",
        "تستطيع استبدال الخصائص المنطقية للتهيئة بفتحات مسماة مثل header وfooter.",
      ),
      bi(
        "You can refactor two disagreeing sibling inputs into one lifted controlled draft with a matching preview.",
        "تستطيع إعادة هيكلة حقلين شقيقين متعارضين إلى مسودة واحدة مرفوعة متحكَّم بها مع معاينة مطابقة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Composition is the practice of building larger screens by combining smaller components instead of adding options to one giant component. React gives two main tools: the children prop for nesting arbitrary JSX inside a wrapper, and ordinary props including callbacks for sharing data and lifting state upward. Controlled components connect form inputs to that shared state.`,
      `التركيب ممارسة بناء الشاشات الأكبر بدمج مكوّنات أصغر بدلاً من إضافة خيارات لمكوّن عملاق واحد. ويمنح React أداتين أساسيتين: خاصية children لتداخل أي JSX داخل غلاف وخصائص عادية تشمل دوال الاستدعاء لمشاركة البيانات ورفع الحالة للأعلى. وتربط المكوّنات المتحكَّم بها حقول الإدخال بتلك الحالة المشتركة.`,
    ),
    sections: [
      {
        id: "children-prop",
        heading: bi("children lets a wrapper accept any content", "تتيح children للغلاف قبول أي محتوى"),
        body: [
          bi(
            `Every JSX element can contain nested elements between its opening and closing tags. React passes that content to the component as a special prop named children. A Panel component takes title and children: ReactNode, renders the title, renders {children} inside its body and optionally renders a footer. The Panel does not need to know whether the content is a task list, an empty-state message, a form or another Panel.`,
            `يمكن لكل عنصر JSX أن يحتوي عناصر متداخلة بين وسمي فتحه وإغلاقه. ويمرر React ذلك المحتوى إلى المكوّن كخاصية خاصة اسمها children. فيأخذ مكوّن Panel العنوان وchildren: ReactNode ويعرض العنوان ثم {children} داخل جسمه ويعرض تذييلاً اختيارياً. ولا يحتاج Panel لمعرفة هل المحتوى قائمة مهام أم رسالة حالة فارغة أم نموذجاً أم Panel آخر.`,
          ),
          bi(
            `The ReactNode type accepts strings, numbers, elements, arrays of elements, fragments, null and undefined, so wrappers stay flexible. We type children explicitly in the props type and destructure it in the parameter list. Wrapping arbitrary UI in a shared shell keeps spacing, borders, headers and accessibility consistent across screens while each screen composes only the content it needs.`,
            `يقبل النوع ReactNode النصوص والأعداد والعناصر ومصفوفات العناصر والأجزاء وnull وundefined لتبقى الأغلفة مرنة. ونهيكل children صراحةً في نوع الخصائص ونفكّكه في قائمة المعطيات. ويُبقي تغليف واجهة اعتباطية في غلاف مشترك التباعد والحدود والرؤوس وإمكانية الوصول متسقة عبر الشاشات بينما يركّب كل شاشة المحتوى الذي تحتاجه فقط.`,
          ),
        ],
        code: [
          {
            label: "Panel with title, children and optional footer",
            language: "tsx",
            code: `import type { ReactNode } from "react";
import { Text, View } from "react-native";

type PanelProps = {
  title: string;
  footer?: string;
  children: ReactNode;
};

export function Panel({ title, footer, children }: PanelProps) {
  return (
    <View>
      <Text>{title}</Text>
      <View>{children}</View>
      {footer ? <Text>{footer}</Text> : null}
    </View>
  );
}

export function TodayScreen() {
  return (
    <View>
      <Panel title="Today" footer="Updated 09:00">
        <Text>Tea</Text>
        <Text>Bread</Text>
      </Panel>
      <Panel title="Empty">
        <Text>No tasks yet</Text>
      </Panel>
    </View>
  );
}
// Rendered text: Today / Tea / Bread / Updated 09:00 / Empty / No tasks yet`,
          },
        ],
        terms: [
          {
            term: "Composition",
            definition: bi(
              "Building larger components by combining smaller components and passing content or behavior between them.",
              "بناء مكوّنات أكبر بدمج مكوّنات أصغر وتمرير المحتوى أو السلوك بينها.",
            ),
          },
          {
            term: "children prop",
            definition: bi(
              "The special prop that receives the JSX written between a component's opening and closing tags.",
              "الخاصية الخاصة التي تستلم JSX المكتوب بين وسمي فتح المكوّن وإغلاقه.",
            ),
          },
          {
            term: "ReactNode",
            definition: bi(
              "The TypeScript type for anything React can render: strings, numbers, elements, arrays, fragments, null and undefined.",
              "نوع TypeScript لأي شيء يستطيع React عرضه: النصوص والأعداد والعناصر والمصفوفات والأجزاء وnull وundefined.",
            ),
          },
        ],
      },
      {
        id: "slots-not-flags",
        heading: bi("Use named slots instead of configuration booleans", "استخدم فتحات مسماة بدلاً من القيم المنطقية للتهيئة"),
        body: [
          bi(
            `A common anti-pattern is a component with many boolean props: showHeader, showFooter, showActions, compactTitle. Each new screen adds another flag and the component fills with conditional rendering branches that interact unpredictably. Instead, expose named slots as ReactNode props: header, children, footer. Each slot is optional, and callers pass exactly the elements they want in each area.`,
            `من أنماط التعليمات السيئة الشائعة مكوّن بخصائص منطقية كثيرة: showHeader وshowFooter وshowActions وcompactTitle. فتضيف كل شاشة جديدة علماً آخر ويمتلئ المكوّن بفروع عرض شرطية تتفاعل بطرق غير متوقعة. وبدلاً من ذلك اعرض فتحات مسماة كخصائص ReactNode: header وchildren وfooter. وكل فتحة اختيارية ويمرر المستدعون العناصر التي يريدونها بالضبط في كل منطقة.`,
          ),
          bi(
            `Named slots keep layout decisions in the parent and reusable styling in the shell. A Screen renders its header slot at the top, children in the middle and footer at the bottom; a settings screen passes a title and version text, while a checkout screen passes a back action and a total button. Default content can be supplied with the nullish coalescing operator, for example footer ?? null. Use composition when areas vary independently and keep simple data props such as title or disabled for values the component itself interprets.`,
            `تُبقي الفتحات المسماة قرارات التخطيط في الأب والتنسيق القابل لإعادة الاستخدام في الغلاف. فيعرض Screen فتحة الرأس في الأعلى وchildren في الوسط والتذييل في الأسفل وتمرر شاشة الإعدادات عنواناً ونص إصدار بينما تمرر شاشة الدفع إجراء رجوع وزر إجمالي. ويمكن توفير محتوى افتراضي بمعامل الدمج الصفري مثلاً footer ?? null. استخدم التركيب عندما تختلف المناطق باستقلال وأبقِ خصائص البيانات البسيطة مثل title أو disabled للقيم التي يفسرها المكوّن نفسه.`,
          ),
        ],
        code: [
          {
            label: "A Screen with header, children and footer slots",
            language: "tsx",
            code: `import type { ReactNode } from "react";
import { Text, View } from "react-native";

type ScreenProps = {
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

export function Screen({ header, children, footer }: ScreenProps) {
  return (
    <View>
      <View>{header}</View>
      <View>{children}</View>
      {footer ? <View>{footer}</View> : null}
    </View>
  );
}

export function SettingsScreen() {
  return (
    <Screen
      header={<Text>Settings</Text>}
      footer={<Text>Version 1.0</Text>}
    >
      <Text>Notifications: on</Text>
    </Screen>
  );
}

export function CheckoutScreen() {
  return (
    <Screen header={<Text>Checkout</Text>} footer={<Text>Total: 25 EGP</Text>}>
      <Text>1 item in bag</Text>
    </Screen>
  );
}
// No showHeader / showFooter booleans: callers compose each slot directly.`,
          },
        ],
        terms: [
          {
            term: "Slot prop",
            definition: bi(
              "A named ReactNode prop such as header or footer used for a specific layout area of a component.",
              "خاصية ReactNode مسماة مثل header أو footer تُستخدم لمنطقة تخطيط محددة في المكوّن.",
            ),
          },
          {
            term: "Boolean prop explosion",
            definition: bi(
              "The anti-pattern where many show/hide flags multiply variants inside one component.",
              "نمط سيئ تتضاعف فيه المتغيرات داخل مكوّن واحد بسبب كثرة أعلام الإظهار والإخفاء.",
            ),
          },
        ],
      },
      {
        id: "lifting-state",
        heading: bi("Lift shared state and control the inputs", "ارفع الحالة المشتركة وتحكّم في الحقول"),
        body: [
          bi(
            `When two sibling components need the same changing value, each component owning its own copy is a bug: editing one leaves the other stale. Lifting state means moving the useState call up to the closest common parent and passing the value down as a prop plus a callback such as onChange for updates. The parent becomes the single source of truth and every child renders from the same value.`,
            `عندما يحتاج مكوّنان شقيقان إلى القيمة المتغيرة نفسها يكون امتلاك كل منهما نسخة مستقلة خطأً: فتعديل أحدهما يترك الآخر قديماً. ورفع الحالة يعني نقل استدعاء useState إلى أقرب أب مشترك وتمرير القيمة للأسفل كخاصية مع دالة استدعاء مثل onChange للتحديثات. فيصبح الأب مصدر الحقيقة الوحيد ويعرض كل طفل من القيمة نفسها.`,
          ),
          bi(
            `A component that receives value and calls onChange without storing its own copy is a controlled component. A first field, a second field and a preview all read title from TaskEditor and all call setTitle. In React Native a TextInput becomes controlled with value={title} and onChangeText={onChange}. If controlled inputs appear frozen, the usual cause is passing value without wiring onChange, so every keystroke is rejected by the same value prop.`,
            `المكوّن الذي يستلم value ويستدعي onChange دون تخزين نسخته الخاصة مكوّن متحكَّم به. فالحقل الأول والثاني والمعاينة تقرأ كلها title من TaskEditor وتستدعي كلها setTitle. وفي React Native يصبح TextInput متحكَّماً به بـ value={title} وonChangeText={onChange}. وإذا ظهرت الحقول المتحكَّم بها مجمدة فالسبب المعتاد تمرير value دون ربط onChange فترفض كل ضغطة مفتاح بالقيمة نفسها.`,
          ),
        ],
        code: [
          {
            label: "Lifted title state shared by two fields and a preview",
            language: "tsx",
            code: `import { useState } from "react";
import { Text, TextInput, View } from "react-native";

type TitleFieldProps = {
  value: string;
  onChange: (next: string) => void;
};

function TitleField({ value, onChange }: TitleFieldProps) {
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder="Task title"
    />
  );
}

function Preview({ title }: { title: string }) {
  return (
    <Text>{title.trim() === "" ? "Untitled task" : "Preview: " + title}</Text>
  );
}

export function TaskEditor() {
  const [title, setTitle] = useState("Buy milk");

  return (
    <View>
      <TitleField value={title} onChange={setTitle} />
      <Preview title={title} />
      <TitleField value={title} onChange={setTitle} />
    </View>
  );
}
// Typing in either field updates both fields and the preview from one state.`,
          },
        ],
        terms: [
          {
            term: "Lifting state",
            definition: bi(
              "Moving shared state up to the closest common parent and passing values and update callbacks down to children.",
              "نقل الحالة المشتركة إلى أقرب أب مشترك وتمرير القيم ودوال التحديث للأسفل إلى الأبناء.",
            ),
          },
          {
            term: "Controlled component",
            definition: bi(
              "A component whose displayed value comes from props and whose edits are reported through a callback such as onChange.",
              "مكوّن تأتي قيمته المعروضة من الخصائص وتُبلَّغ تعديلاته عبر دالة استدعاء مثل onChange.",
            ),
          },
          {
            term: "Single source of truth",
            definition: bi(
              "One state owner for each piece of changing data so every view renders the same value.",
              "مالك حالة واحد لكل قطعة بيانات متغيرة ليعرض كل عرض القيمة نفسها.",
            ),
          },
        ],
      },
      {
        id: "derived-and-boundaries",
        heading: bi("Derive values, update immutably and know composition limits", "اشتق القيم وحدّث دون تعديل واعرف حدود التركيب"),
        body: [
          bi(
            `Not every changing value belongs in state. If a value can be computed from existing props or state, compute it during render: doneCount is tasks.filter((task) => task.done).length, not a second useState that must be updated in every handler. Storing derived state creates two sources of truth that drift when one update forgets the other. Keep state only for data the user changes over time, such as the tasks array, the draft title or which task is selected.`,
            `ليست كل قيمة متغيرة مكانها الحالة. فإذا كان يمكن حساب قيمة من الخصائص أو الحالة الموجودة فاحسبها أثناء العرض: doneCount هي tasks.filter((task) => task.done).length لا useState ثانياً يجب تحديثه في كل معالج. فتخزين الحالة المشتقة يخلق مصدرَي حقيقة يتباعدان عندما ينسى تحديث أحدهما الآخر. واحتفظ بالحالة فقط للبيانات التي يغيّرها المستخدم بمرور الوقت مثل مصفوفة المهام أو عنوان المسودة أو المهمة المختارة.`,
          ),
          bi(
            `Always update state immutably: return a new array or object with spread and map instead of pushing into or assigning to the existing value, because React compares references to detect changes. Composition has tradeoffs too: every slot and wrapper adds nesting that affects layout and styling, inline JSX is recreated when the parent renders, and deeply nested screens may pass props through many layers, which is where Context later helps. Define child components at module scope, not inside another component's render, so their identity stays stable.`,
            `حدّث الحالة دائماً دون تعديل مباشر: أعد مصفوفة أو كائناً جديداً بالنشر وmap بدلاً من الدفع في القيمة الموجودة أو الإسناد إليها لأن React يقارن المراجع لكشف التغييرات. وللتركيب مقايضات أيضاً: فكل فتحة وغلاف تضيف تداخلاً يؤثر في التخطيط والتنسيق وJSX المضمّن يُعاد إنشاؤه عند عرض الأب وقد تمرر الشاشات العميقة الخصائص عبر طبقات كثيرة وهنا يساعد Context لاحقاً. وعرّف المكوّنات الابنة في نطاق الوحدة لا داخل عرض مكوّن آخر ليبقى تعريفها مستقراً.`,
          ),
        ],
        code: [
          {
            label: "Derived count and immutable task updates",
            language: "tsx",
            code: `import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type Task = { id: string; title: string; done: boolean };

const initialTasks: Task[] = [
  { id: "t-1", title: "Tea", done: false },
  { id: "t-2", title: "Bread", done: true },
];

export function TaskBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const doneCount = tasks.filter((task) => task.done).length;

  function toggle(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  return (
    <View>
      <Text>{doneCount} of {tasks.length} done</Text>
      {tasks.map((task) => (
        <Pressable key={task.id} onPress={() => toggle(task.id)}>
          <Text>{task.done ? "[x] " : "[ ] "}{task.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}
// Tapping Tea changes the text to 2 of 2 done with no extra state variable.`,
          },
        ],
        terms: [
          {
            term: "Derived state",
            definition: bi(
              "A value that can be calculated from existing props or state during render instead of being stored separately.",
              "قيمة يمكن حسابها من الخصائص أو الحالة الموجودة أثناء العرض بدلاً من تخزينها منفصلة.",
            ),
          },
          {
            term: "Immutable update",
            definition: bi(
              "Creating a new array or object with the changed value instead of mutating the existing one.",
              "إنشاء مصفوفة أو كائن جديد بالقيمة المتغيرة بدلاً من تعديل الموجود.",
            ),
          },
          {
            term: "Component identity",
            definition: bi(
              "React's notion of which component instance is which across renders, based on position, type and key; recreating a component type during render changes its identity.",
              "تصور React لأي نسخة مكوّن تقابل أي عبر العروض اعتماداً على الموضع والنوع والمفتاح وإعادة إنشاء نوع مكوّن أثناء العرض تغيّر تعريفه.",
            ),
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Picture frames, windows and a shared clipboard", "إطارات صور ونوافذ وحافظة مشتركة"),
      body: bi(
        `A wrapper component is a picture frame: the frame supplies the border, title and footer, while children are the picture you put inside, and you can hang any picture in the same frame. Named slots are separate windows for a header, main content and footer. Lifting state is moving the clipboard to the room where both people can see it: if each person keeps a private note, the notes disagree; one shared clipboard shown to both keeps every view in sync. Derived values are read off the clipboard instead of written on a second sticky note that can fall out of date.`,
        `مكوّن الغلاف إطار صورة: يوفر الإطار الحدود والعنوان والتذييل بينما children هي الصورة التي تضعها بالداخل ويمكنك تعليق أي صورة في الإطار نفسه. والفتحات المسماة نوافذ منفصلة للرأس والمحتوى الرئيسي والتذييل. ورفع الحالة نقل الحافظة إلى الغرفة حيث يراها الشخصان معاً: فإذا احتفظ كل شخص بملاحظة خاصة اختلفت الملاحظات أما الحافظة المشتركة المعروضة للاثنين فتُبقي كل العروض متزامنة. والقيم المشتقة تُقرأ من الحافظة لا تُكتب على ورقة لاصقة ثانية قد تصبح قديمة.`,
      ),
    },
    check: {
      prompt: bi(
        "Two sibling components must show and edit the same draft title. What is the correct React pattern?",
        "يجب أن يعرض مكوّنان شقيقان عنوان المسودة نفسه ويعدّلاه. ما نمط React الصحيح؟",
      ),
      options: [
        {
          text: bi(
            "Lift the title state to their common parent and pass value and onChange to both siblings.",
            "ارفع حالة العنوان إلى أبيهما المشترك ومرّر value وonChange إلى الشقيقين.",
          ),
          correct: true,
          feedback: bi(
            "Correct. One parent-owned state value with controlled props keeps both siblings synchronized.",
            "صحيح. قيمة حالة واحدة يملكها الأب مع خصائص متحكَّم بها تُبقي الشقيقين متزامنين.",
          ),
        },
        {
          text: bi(
            "Give each sibling its own useState initialized to the same string.",
            "امنح كل شقيق useState خاصاً به مهيأً بالنص نفسه.",
          ),
          feedback: bi(
            "Incorrect. Two separate states start equal but drift as soon as one sibling edits its copy.",
            "غير صحيح. تبدأ حالتان منفصلتان متساويتين لكنهما تتباعدان بمجرد أن يعدّل أحد الشقيقين نسخته.",
          ),
        },
        {
          text: bi(
            "Store the title in a module-level variable and read it in both siblings.",
            "خزّن العنوان في متغير على مستوى الوحدة واقرأه في الشقيقين.",
          ),
          feedback: bi(
            "Incorrect. Mutating a module variable does not trigger a React re-render and breaks component isolation.",
            "غير صحيح. تعديل متغير وحدة لا يُطلق إعادة عرض في React ويكسر عزل المكوّنات.",
          ),
        },
        {
          text: bi(
            "Pass the title as initialTitle and ignore later changes.",
            "مرّر العنوان كـ initialTitle وتجاهل التغييرات اللاحقة.",
          ),
          feedback: bi(
            "Incorrect. Initial-only props cannot keep siblings synchronized after the user types.",
            "غير صحيح. الخصائص الأولية فقط لا تستطيع إبقاء الشقيقين متزامنين بعد كتابة المستخدم.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Composition & lifted state lab on the right to compose panels, switch slots and synchronize controlled fields. Then create the four files below in your Expo project (or a scratch folder) and type-check each with npx tsc --noEmit --strict --jsx react-jsx.",
      "استخدم مختبر التركيب ورفع الحالة على اليمين لتركيب اللوحات وتبديل الفتحات ومزامنة الحقول المتحكَّم بها. ثم أنشئ الملفات الأربعة أدناه في مشروع Expo (أو مجلد تجريبي) وافحص كلاً منها بـ npx tsc --noEmit --strict --jsx react-jsx.",
    ),
    steps: [
      {
        id: "panel-step",
        title: bi("Build a reusable Panel with children and a footer", "ابنِ Panel قابلاً لإعادة الاستخدام مع children وتذييل"),
        goal: bi(
          "Create Panel with title, children and optional footer, then reuse it with a task list and an empty state.",
          "أنشئ Panel بعنوان وchildren وتذييل اختياري ثم أعد استخدامه بقائمة مهام وحالة فارغة.",
        ),
        explanation: [
          bi(
            "Create Panel.tsx with PanelProps { title: string; footer?: string; children: ReactNode }. Render the title, {children} and footer when present. Compose TodayScreen with one populated Panel and one empty Panel. Type-check the file and view it in your running app or Snack, then change the children of the first panel to confirm the Panel itself does not change.",
            "أنشئ Panel.tsx فيه PanelProps { title: string; footer?: string; children: ReactNode }. واعرض العنوان و{children} والتذييل عند وجوده. وركّب TodayScreen بلوحة مملوءة وأخرى فارغة. وافحص الملف وعاينه في تطبيقك العامل أو Snack ثم غيّر children اللوحة الأولى لتتأكد من أن Panel نفسه لا يتغير.",
          ),
        ],
        code: [
          {
            label: "Panel.tsx",
            language: "tsx",
            code: `import type { ReactNode } from "react";
import { Text, View } from "react-native";

type PanelProps = {
  title: string;
  footer?: string;
  children: ReactNode;
};

export function Panel({ title, footer, children }: PanelProps) {
  return (
    <View>
      <Text>{title}</Text>
      <View>{children}</View>
      {footer ? <Text>{footer}</Text> : null}
    </View>
  );
}

export function TodayScreen() {
  return (
    <View>
      <Panel title="Today" footer="Updated 09:00">
        <Text>2 tasks due</Text>
        <Text>Tea</Text>
        <Text>Bread</Text>
      </Panel>
      <Panel title="Empty">
        <Text>No tasks yet</Text>
      </Panel>
    </View>
  );
}
// Rendered text: Today / 2 tasks due / Tea / Bread / Updated 09:00 / Empty / No tasks yet`,
          },
        ],
        expected: bi(
          "TypeScript strict checking passes with no errors. The app renders the Today panel with its three child rows and footer, followed by the Empty panel with its fallback text; replacing the children in TodayScreen changes only the body while title and footer stay the same.",
          "يمر فحص TypeScript الصارم بلا أخطاء. ويعرض التطبيق لوحة Today بصفوفها الثلاثة وتذييلها ثم لوحة Empty بنصها البديل واستبدال children في TodayScreen يغيّر الجسم فقط بينما يبقى العنوان والتذييل كما هما.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx Panel.tsx in Command Prompt and open TodayScreen in Expo or Snack. Confirm the two panels show different children while sharing the same Panel component.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx Panel.tsx في Command Prompt وافتح TodayScreen في Expo أو Snack. وتأكد من أن اللوحتين تعرضان children مختلفين بينما تشتركان في مكوّن Panel نفسه.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS2322: Type '{ children: Element[]; title: string; }' is not assignable to type 'IntrinsicAttributes & PanelProps'. Property 'children' does not exist on type 'PanelProps'.",
              "الخطأ TS2322: النوع '{ children: Element[]; title: string; }' غير قابل للإسناد إلى 'IntrinsicAttributes & PanelProps'. الخاصية 'children' غير موجودة في النوع 'PanelProps'.",
            ),
            fix: bi(
              "Declare children: ReactNode in PanelProps. React passes nested JSX through that prop automatically, including arrays of elements.",
              "أعلن children: ReactNode في PanelProps. يمرر React JSX المتداخل عبر تلك الخاصية تلقائياً بما فيه مصفوفات العناصر.",
            ),
          },
        ],
      },
      {
        id: "slots-step",
        title: bi("Replace configuration flags with named slots", "استبدل أعلام التهيئة بفتحات مسماة"),
        goal: bi(
          "Create Screen with header, children and optional footer slots and compose two screens with different content.",
          "أنشئ Screen بفتحات header وchildren وتذييل اختياري وركّب شاشتين بمحتوى مختلف.",
        ),
        explanation: [
          bi(
            "Create Slots.tsx with Screen({ header, children, footer }). Compose SettingsScreen and CheckoutScreen using the same Screen with different header, body and footer nodes. Type-check the file and render both screens; note that no showHeader or showFooter boolean exists and every slot can be any ReactNode.",
            "أنشئ Slots.tsx فيه Screen({ header, children, footer }). وركّب SettingsScreen وCheckoutScreen بالشاشة نفسها مع عقد رأس وجسم وتذييل مختلفة. وافحص الملف واعرض الشاشتين ولاحظ عدم وجود قيمة showHeader أو showFooter المنطقية وأن كل فتحة يمكن أن تكون أي ReactNode.",
          ),
        ],
        code: [
          {
            label: "Slots.tsx",
            language: "tsx",
            code: `import type { ReactNode } from "react";
import { Text, View } from "react-native";

type ScreenProps = {
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

export function Screen({ header, children, footer }: ScreenProps) {
  return (
    <View>
      <View>{header}</View>
      <View>{children}</View>
      {footer ? <View>{footer}</View> : null}
    </View>
  );
}

export function SettingsScreen() {
  return (
    <Screen header={<Text>Settings</Text>} footer={<Text>Version 1.0</Text>}>
      <Text>Notifications: on</Text>
    </Screen>
  );
}

export function CheckoutScreen() {
  return (
    <Screen header={<Text>Checkout</Text>} footer={<Text>Total: 25 EGP</Text>}>
      <Text>1 item in bag</Text>
    </Screen>
  );
}
// Rendered text (Settings): Settings / Notifications: on / Version 1.0
// Rendered text (Checkout): Checkout / 1 item in bag / Total: 25 EGP`,
          },
        ],
        expected: bi(
          "Strict checking passes. SettingsScreen renders Settings, Notifications: on and Version 1.0; CheckoutScreen renders Checkout, 1 item in bag and Total: 25 EGP. Removing footer from one screen simply omits the bottom view.",
          "يمر الفحص الصارم. وتعرض SettingsScreen القيم Settings وNotifications: on وVersion 1.0 وتعرض CheckoutScreen القيم Checkout و1 item in bag وTotal: 25 EGP. وحذف footer من شاشة يحذف العرض السفلي ببساطة.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx Slots.tsx, then render each screen and confirm all three regions appear in order and that omitting footer leaves no empty footer view.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx Slots.tsx ثم اعرض كل شاشة وتأكد من ظهور المناطق الثلاث بالترتيب وأن حذف footer لا يترك عرض تذييل فارغاً.",
        ),
      },
      {
        id: "lifted-step",
        title: bi("Lift a draft title into a controlled parent", "ارفع عنوان مسودة إلى أب متحكَّم به"),
        goal: bi(
          "Wire two TitleField instances and a Preview to one title state in TaskEditor.",
          "اربط نسختين من TitleField ومعاينة بحالة عنوان واحدة في TaskEditor.",
        ),
        explanation: [
          bi(
            "Create LiftedForm.tsx with TitleField({ value, onChange }) using a controlled TextInput, and Preview({ title }). TaskEditor owns const [title, setTitle] = useState(\"Buy milk\") and passes value and setTitle to both fields and title to Preview. Type-check and run the app; type Tea in the first field and confirm the second field and preview update together.",
            "أنشئ LiftedForm.tsx فيه TitleField({ value, onChange }) باستخدام TextInput متحكَّم به وPreview({ title }). ويملك TaskEditor الحالة const [title, setTitle] = useState(\"Buy milk\") ويمرر value وsetTitle إلى الحقلين وtitle إلى Preview. وافحص وشغّل التطبيق واكتب Tea في الحقل الأول وتأكد من تحديث الحقل الثاني والمعاينة معاً.",
          ),
        ],
        code: [
          {
            label: "LiftedForm.tsx",
            language: "tsx",
            code: `import { useState } from "react";
import { Text, TextInput, View } from "react-native";

type TitleFieldProps = {
  value: string;
  onChange: (next: string) => void;
};

function TitleField({ value, onChange }: TitleFieldProps) {
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder="Task title"
    />
  );
}

function Preview({ title }: { title: string }) {
  return (
    <Text>{title.trim() === "" ? "Untitled task" : "Preview: " + title}</Text>
  );
}

export function TaskEditor() {
  const [title, setTitle] = useState("Buy milk");

  return (
    <View>
      <TitleField value={title} onChange={setTitle} />
      <Preview title={title} />
      <TitleField value={title} onChange={setTitle} />
    </View>
  );
}
// Typing "Tea" updates both fields and the preview: Preview: Tea`,
          },
        ],
        expected: bi(
          "Strict mode passes. The two fields and the preview show Buy milk initially. Typing Tea in either field shows Tea in both fields and Preview: Tea; clearing the text shows Untitled task.",
          "يمر الوضع الصارم. ويعرض الحقلان والمعاينة Buy milk في البداية. وكتابة Tea في أي حقل تعرض Tea في الحقلين وPreview: Tea ومسح النص يعرض Untitled task.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx LiftedForm.tsx, then type in the first field in your running app or Snack and confirm the second field and preview stay synchronized.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx LiftedForm.tsx ثم اكتب في الحقل الأول في تطبيقك العامل أو Snack وتأكد من بقاء الحقل الثاني والمعاينة متزامنين.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "Typing does nothing and the input stays stuck on its initial value.",
              "الكتابة لا تفعل شيئاً ويبقى الحقل عالقاً على قيمته الأولية.",
            ),
            fix: bi(
              "You passed value without onChange. Wire both props to the same parent state: value={title} and onChange={setTitle}.",
              "مرّرت value دون onChange. اربط الخاصيتين بحالة الأب نفسها: value={title} وonChange={setTitle}.",
            ),
          },
        ],
      },
      {
        id: "duplicated-failure-step",
        title: bi("Compare duplicated state with lifted state", "قارن الحالة المكررة بالحالة المرفوعة"),
        goal: bi(
          "Reproduce a stale preview caused by two independent useStates, then verify the lifted version fixes it.",
          "أعد إنتاج معاينة قديمة بسبب حالتي useState مستقلتين ثم تحقق من أن النسخة المرفوعة تصلحها.",
        ),
        explanation: [
          bi(
            "Create DuplicatedForm.tsx with FieldA and FieldB, each owning its own useState(\"Buy milk\"), plus a Preview that also owns a separate copy. Typing in FieldA changes only its copy so the preview stays stale. Record that limitation, then replace the three copies with the lifted TaskEditor from the previous step and confirm that typing updates every view. Keep a comment documenting the tradeoff: lifted state re-renders the parent on each keystroke but guarantees one source of truth.",
            "أنشئ DuplicatedForm.tsx فيه FieldA وFieldB يملك كل منهما useState(\"Buy milk\") الخاص به ومعاينة تملك نسخة منفصلة أيضاً. والكتابة في FieldA تغيّر نسختها فقط فتبقى المعاينة قديمة. وسجّل ذلك القيد ثم استبدل النسخ الثلاث بـ TaskEditor المرفوع من الخطوة السابقة وتأكد من تحديث الكتابة لكل عرض. وأبقِ تعليقاً يوثّق المقايضة: إعادة عرض الأب مع كل ضغطة مفتاح في الحالة المرفوعة تضمن مصدر حقيقة واحداً.",
          ),
        ],
        code: [
          {
            label: "DuplicatedForm.tsx (failure) and the lifted replacement",
            language: "tsx",
            code: `import { useState } from "react";
import { Text, TextInput, View } from "react-native";

// Before: three independent copies of the same draft
function FieldA() {
  const [value, setValue] = useState("Buy milk");
  return <TextInput value={value} onChangeText={setValue} />;
}

function FieldB() {
  const [value, setValue] = useState("Buy milk");
  return <TextInput value={value} onChangeText={setValue} />;
}

function StalePreview() {
  const [value] = useState("Buy milk");
  return <Text>Preview: {value}</Text>;
}

export function DuplicatedForm() {
  return (
    <View>
      <FieldA />
      <StalePreview />
      <FieldB />
    </View>
  );
}
// Typing "Tea" in FieldA leaves the preview and FieldB showing "Buy milk".

// After: one lifted state in TaskEditor (from LiftedForm.tsx) renders
// <TitleField value={title} onChange={setTitle} /> for both fields and
// <Preview title={title} /> so every view updates together.`,
          },
        ],
        expected: bi(
          "The duplicated file compiles, but typing Tea in FieldA shows Tea only in that field while the preview and FieldB still show Buy milk. The lifted version shows Tea in both fields and Preview: Tea after the same edit.",
          "يُترجم الملف المكرر لكن كتابة Tea في FieldA تعرض Tea في ذلك الحقل فقط بينما تظل المعاينة وFieldB على Buy milk. وتعرض النسخة المرفوعة Tea في الحقلين وPreview: Tea بعد التعديل نفسه.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx DuplicatedForm.tsx, type in FieldA in the running app and record the stale preview; then render TaskEditor, type again and confirm all views match. Note the limitation in your evidence.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx DuplicatedForm.tsx واكتب في FieldA في التطبيق العامل وسجّل المعاينة القديمة ثم اعرض TaskEditor واكتب مجدداً وتأكد من تطابق كل العروض. ودوّن القيد في دليلك.",
        ),
      },
    ],
    finalResult: bi(
      "You can wrap arbitrary content in reusable Panel and Screen components with children and named slots, lift shared state to a common parent, wire controlled inputs, avoid duplicated derived state and update arrays immutably.",
      "تستطيع تغليف محتوى اعتباطي في مكوّنات Panel وScreen قابلة لإعادة الاستخدام بـ children وفتحات مسماة ورفع الحالة المشتركة إلى أب مشترك وربط الحقول المتحكَّم بها وتجنّب الحالة المشتقة المكررة وتحديث المصفوفات دون تعديل مباشر.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes either duplicate the same changing value in several components or make React lose track of updates and component state.",
      "تكرر هذه الأخطاء القيمة المتغيرة نفسها في عدة مكوّنات أو تجعل React يفقد تتبع التحديثات وحالة المكوّنات.",
    ),
    items: [
      {
        id: "duplicated-sibling-state",
        title: bi("Giving sibling components independent copies of one draft", "منح مكوّنات شقيقة نسخاً مستقلة من مسودة واحدة"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useState } from "react";
import { Text, TextInput, View } from "react-native";

function TitleField() {
  const [title, setTitle] = useState("Buy milk");
  return <TextInput value={title} onChangeText={setTitle} />;
}

function Preview() {
  const [title] = useState("Buy milk");
  return <Text>Preview: {title}</Text>;
}

export function Editor() {
  return (
    <View>
      <TitleField />
      <Preview />
    </View>
  );
}
// Editing the field shows "Tea" there but the preview stays "Preview: Buy milk".`,
        },
        why: bi(
          "Each useState creates a separate memory cell. The field edits its own title while Preview keeps reading its untouched copy, so the screen shows two conflicting versions of one draft. The bug compiles cleanly because nothing links the two states.",
          "ينشئ كل useState خلية ذاكرة منفصلة. فيعدّل الحقل عنوانه الخاص بينما تستمر Preview في قراءة نسختها التي لم تُلمس فتظهر الشاشة نسختين متعارضتين من مسودة واحدة. ويُترجم الخطأ بلا شكوى لأنه لا شيء يربط الحالتين.",
        ),
        error: "Editing the field leaves Preview showing the old title.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useState } from "react";
import { Text, TextInput, View } from "react-native";

function TitleField(props: { value: string; onChange: (next: string) => void }) {
  return <TextInput value={props.value} onChangeText={props.onChange} />;
}

function Preview({ title }: { title: string }) {
  return <Text>Preview: {title}</Text>;
}

export function Editor() {
  const [title, setTitle] = useState("Buy milk");
  return (
    <View>
      <TitleField value={title} onChange={setTitle} />
      <Preview title={title} />
    </View>
  );
}
// Typing "Tea" updates the field and Preview: Tea.`,
        },
        fixExplanation: bi(
          "Lift the shared state into the parent and pass the value and setter down as props. Both children then render from one source of truth.",
          "ارفع الحالة المشتركة إلى الأب ومرّر القيمة والدالة المُعيِّنة للأسفل كخصائص. فيعرض الطفلان من مصدر حقيقة واحد.",
        ),
      },
      {
        id: "derived-state-drift",
        title: bi("Storing a derived count in its own state", "تخزين عدد مشتق في حالة خاصة به"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type Task = { id: string; title: string; done: boolean };
const initialTasks: Task[] = [
  { id: "t-1", title: "Tea", done: false },
  { id: "t-2", title: "Bread", done: true },
];

export function TaskBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [doneCount, setDoneCount] = useState(1);

  function toggle(id: string) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
    // setDoneCount is never called, so the header goes stale.
  }

  return (
    <View>
      <Text>{doneCount} of {tasks.length} done</Text>
      {tasks.map((task) => (
        <Pressable key={task.id} onPress={() => toggle(task.id)}>
          <Text>{task.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}
// Tapping Tea flips the row but the header still says "1 of 2 done".`,
        },
        why: bi(
          "A value that can be computed from tasks should not be stored in a second useState. Every handler that changes tasks must also remember to update doneCount; missing one update produces contradictory UI that no type checker can detect.",
          "لا ينبغي تخزين قيمة يمكن حسابها من tasks في useState ثانٍ. فعلى كل معالج يغيّر tasks أن يتذكر أيضاً تحديث doneCount وتفويت تحديث واحد ينتج واجهة متناقضة لا يستطيع أي مدقق أنواع كشفها.",
        ),
        error: "Header count remains 1 after toggling Tea, while the list shows both tasks done.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type Task = { id: string; title: string; done: boolean };
const initialTasks: Task[] = [
  { id: "t-1", title: "Tea", done: false },
  { id: "t-2", title: "Bread", done: true },
];

export function TaskBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const doneCount = tasks.filter((task) => task.done).length;

  function toggle(id: string) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }

  return (
    <View>
      <Text>{doneCount} of {tasks.length} done</Text>
      {tasks.map((task) => (
        <Pressable key={task.id} onPress={() => toggle(task.id)}>
          <Text>{task.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}
// Tapping Tea updates the derived count to "2 of 2 done".`,
        },
        fixExplanation: bi(
          "Compute derived values during render from the existing tasks state. They can never drift because they are recalculated on every render.",
          "احسب القيم المشتقة أثناء العرض من حالة tasks الموجودة. فلا يمكن أن تتباعد أبداً لأنها تُعاد حسابها في كل عرض.",
        ),
      },
      {
        id: "mutating-state",
        title: bi("Mutating the existing array before calling setTasks", "تعديل المصفوفة الموجودة قبل استدعاء setTasks"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type Task = { id: string; title: string; done: boolean };
const initialTasks: Task[] = [{ id: "t-1", title: "Tea", done: false }];

export function TaskList() {
  const [tasks, setTasks] = useState(initialTasks);

  function addTask() {
    tasks.push({ id: "t-2", title: "Bread", done: false });
    setTasks(tasks); // same array reference as before
  }

  return (
    <View>
      <Pressable onPress={addTask}><Text>Add bread</Text></Pressable>
      <Text>{tasks.length} tasks</Text>
    </View>
  );
}
// React sees the same array reference and may skip the re-render; the counter stays stale.`,
        },
        why: bi(
          "React compares the previous and next state with Object.is. Pushing into tasks mutates the existing array, so setTasks(tasks) passes the same reference and React can skip rendering. StrictMode and concurrent rendering make this bug appear even more unpredictably.",
          "يقارن React الحالة السابقة والتالية بـ Object.is. ويدفع العنصر في tasks فيعدّل المصفوفة الموجودة لذا يمرر setTasks(tasks) المرجع نفسه ويمكن أن يتخطى React العرض. ويجعل StrictMode والعرض المتزامن هذا الخطأ أقل قابلية للتوقع.",
        ),
        error: "The new task appears after a later unrelated render, not immediately, or appears twice under StrictMode.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type Task = { id: string; title: string; done: boolean };
const initialTasks: Task[] = [{ id: "t-1", title: "Tea", done: false }];

export function TaskList() {
  const [tasks, setTasks] = useState(initialTasks);

  function addTask() {
    setTasks((prev) => [...prev, { id: "t-2", title: "Bread", done: false }]);
  }

  return (
    <View>
      <Pressable onPress={addTask}><Text>Add bread</Text></Pressable>
      <Text>{tasks.length} tasks</Text>
    </View>
  );
}
// Each click creates a new array; the counter updates to "2 tasks" immediately.`,
        },
        fixExplanation: bi(
          "Return a new array with spread, map, filter or slice. State updates are queued and may be batched, so use the functional form setTasks(prev => ...) when the next value depends on the previous one.",
          "أعد مصفوفة جديدة بالنشر أو map أو filter أو slice. وتُصفّف تحديثات الحالة وقد تُجمَّع لذا استخدم الصيغة الدالية setTasks(prev => ...) عندما تعتمد القيمة التالية على السابقة.",
        ),
      },
      {
        id: "component-inside-render",
        title: bi("Defining a child component inside another component's render", "تعريف مكوّن ابن داخل عرض مكوّن آخر"),
        wrong: {
          label: "Bug",
          language: "tsx",
          code: `import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export function Parent({ count }: { count: number }) {
  function Toggle() {
    const [open, setOpen] = useState(false);
    return (
      <Pressable onPress={() => setOpen((value) => !value)}>
        <Text>{open ? "Hide" : "Show"} details ({count})</Text>
      </Pressable>
    );
  }

  return (
    <View>
      <Toggle />
    </View>
  );
}
// Every render of Parent creates a brand-new Toggle function, so React
// unmounts the old Toggle and its open state resets to false.`,
        },
        why: bi(
          "A component defined inside render is a new function identity on every render. React sees a different component type at that position, unmounts the previous instance and mounts a fresh one, throwing away its state. Parent re-renders caused by unrelated props make the toggle forget whether details were open.",
          "المكوّن المعرّف داخل العرض دالة بهوية جديدة في كل عرض. ويرى React نوع مكوّن مختلفاً في ذلك الموضع فيُزيل النسخة السابقة ويُركّب أخرى جديدة ويهدر حالتها. وإعادة عرض الأب بسبب خصائص غير ذات صلة تجعل زر الإظهار ينسى هل كانت التفاصيل مفتوحة.",
        ),
        error: "Toggle state resets to Show whenever Parent re-renders with a new count.",
        fix: {
          label: "Fix",
          language: "tsx",
          code: `import { useState } from "react";
import { Pressable, Text, View } from "react-native";

function Toggle({ count }: { count: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Pressable onPress={() => setOpen((value) => !value)}>
      <Text>{open ? "Hide" : "Show"} details ({count})</Text>
    </Pressable>
  );
}

export function Parent({ count }: { count: number }) {
  return (
    <View>
      <Toggle count={count} />
    </View>
  );
}
// Toggle keeps its open state across Parent re-renders; only its count prop changes.`,
        },
        fixExplanation: bi(
          "Define components at module scope and pass changing values as props. Then the component type stays stable across renders and React preserves its state.",
          "عرّف المكوّنات في نطاق الوحدة ومرّر القيم المتغيرة كخصائص. فيبقى نوع المكوّن مستقراً عبر العروض ويحافظ React على حالته.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create both TSX files in Command Prompt inside your Expo project or scratch folder, type-check each with npx tsc --noEmit --strict --jsx react-jsx and verify the rendered text in Expo or Snack. Record evidence for the state change and one limitation.",
      "أنشئ ملفي TSX في Command Prompt داخل مشروع Expo أو مجلد تجريبي وافحص كلاً منهما بـ npx tsc --noEmit --strict --jsx react-jsx وتحقّق من النص المعروض في Expo أو Snack. وسجّل دليلاً لتغير الحالة وقيداً واحداً.",
    ),
    tasks: [
      {
        id: "reusable-panel",
        kind: "code",
        title: bi("Build a reusable panel with composed children", "ابنِ لوحة قابلة لإعادة الاستخدام بمكوّنات أبناء مركّبة"),
        instructions: [
          bi(
            "Create ReusablePanel.tsx with a generic Panel component taking title, optional footer and children: ReactNode. Compose a TaskPanel screen with one populated panel (two task rows and a footer), one empty panel with fallback children and one nested panel inside another panel.",
            "أنشئ ReusablePanel.tsx فيه مكوّن Panel عام يأخذ title وتذييلاً اختيارياً وchildren: ReactNode. وركّب شاشة TaskPanel بلوحة مملوءة (صفا مهام وتذييل) ولوحة فارغة بأبناء بدلاء ولوحة متداخلة داخل أخرى.",
          ),
          bi(
            "Type-check the file and render the screen in Expo or Snack. Record the visible text for all three panels, then change one panel's children and verify the title and footer stay unchanged. Document one limitation: children are fixed at the call site, so the Panel cannot enforce what content callers pass.",
            "افحص الملف واعرض الشاشة في Expo أو Snack. وسجّل النص الظاهر للوحات الثلاث ثم غيّر children لوحة واحدة وتأكد من بقاء العنوان والتذييل دون تغيير. ووثّق قيداً واحداً: children ثابتة في موقع الاستدعاء فلا يستطيع Panel فرض نوع المحتوى الذي يمرره المستدعون.",
          ),
        ],
        hints: [
          bi(
            "Type children as ReactNode and render it directly with {children} inside a View. Render the footer only when it is provided.",
            "هيكل children كـ ReactNode واعرضه مباشرةً بـ {children} داخل View. واعرض التذييل فقط عند توفيره.",
          ),
          bi(
            "A nested panel is just another Panel element passed as a child of the outer Panel, which proves the wrapper knows nothing about its contents.",
            "اللوحة المتداخلة مجرد عنصر Panel آخر يُمرَّر كابن للوحة الخارجية وهو ما يثبت أن الغلاف لا يعرف شيئاً عن محتواه.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "tsx",
          code: `import type { ReactNode } from "react";
import { Text, View } from "react-native";

type PanelProps = {
  title: string;
  footer?: string;
  children: ReactNode;
};

export function Panel({ title, footer, children }: PanelProps) {
  return (
    <View>
      <Text>{title}</Text>
      <View>{children}</View>
      {footer ? <Text>{footer}</Text> : null}
    </View>
  );
}

export function TaskPanelScreen() {
  return (
    <View>
      <Panel title="Today" footer="Updated 09:00">
        <Text>[ ] Tea</Text>
        <Text>[x] Bread</Text>
      </Panel>

      <Panel title="Empty">
        <Text>No tasks yet</Text>
      </Panel>

      <Panel title="Outer" footer="Outer footer">
        <Text>Outer body</Text>
        <Panel title="Inner">
          <Text>Inner Tea</Text>
          <Text>Inner Bread</Text>
        </Panel>
      </Panel>
    </View>
  );
}
// Rendered text:
// Today / [ ] Tea / [x] Bread / Updated 09:00
// Empty / No tasks yet
// Outer / Outer body / Inner / Inner Tea / Inner Bread / Outer footer

// Limitation: children are untyped ReactNode, so Panel cannot enforce which
// content callers pass; a change to a child stays at that call site.`,
        },
        expected: bi(
          "Strict checking passes. The screen shows Today with two task rows and the footer, Empty with No tasks yet, and Outer containing its body plus a nested Inner panel with its own tasks and footer. Changing children updates only the body of that panel.",
          "يمر الفحص الصارم. وتعرض الشاشة Today بصفَي المهام والتذييل وEmpty مع No tasks yet وOuter بجسمها مع لوحة Inner متداخلة بمهامها وتذييلها. وتغيير children يحدّث جسم تلك اللوحة فقط.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx ReusablePanel.tsx, render TaskPanelScreen in Expo or Snack, compare the visible text with the expected lines, and edit one child row to confirm title and footer are unaffected.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx ReusablePanel.tsx واعرض TaskPanelScreen في Expo أو Snack وقارن النص الظاهر بالأسطر المتوقعة وعدّل صفاً ابناً واحداً لتتأكد من عدم تأثر العنوان والتذييل.",
        ),
      },
      {
        id: "lifted-editor",
        kind: "code",
        title: bi("Refactor duplicated form state into a lifted controlled editor", "أعد هيكلة حالة نموذج مكررة إلى محرر مرفوع متحكَّم به"),
        instructions: [
          bi(
            "Create LiftedEditor.tsx with a controlled TitleField({ value, onChange }), a Preview({ title }) and a TaskEditor that owns title state. Show how two TitleField instances plus Preview all render from the same title.",
            "أنشئ LiftedEditor.tsx فيه TitleField({ value, onChange }) متحكَّم به وPreview({ title }) وTaskEditor يملك حالة title. وأظهر كيف تعرض نسختان من TitleField مع Preview العنوان نفسه من الحالة ذاتها.",
          ),
          bi(
            "Also include a short comment showing the buggy duplicated-state version where FieldA, FieldB and Preview each called useState separately. Type Tea in the first field, verify every view updates, clear the field and verify Untitled task appears. Document one limitation: a controlled parent re-renders on every keystroke, and forgetting onChange makes the input read-only.",
            "وأضف أيضاً تعليقاً قصيراً يُظهر النسخة المعطوبة بالحالة المكررة حيث استدعى FieldA وFieldB وPreview كلاً منهما useState منفصلاً. واكتب Tea في الحقل الأول وتأكد من تحديث كل العروض وامسح الحقل وتأكد من ظهور Untitled task. ووثّق قيداً واحداً: الأب المتحكَّم به يُعاد عرضه مع كل ضغطة مفتاح ونسيان onChange يجعل الحقل للقراءة فقط.",
          ),
        ],
        hints: [
          bi(
            "Keep TitleField stateless: it receives value and calls onChange with the typed text; the parent's useState owns the only copy of title.",
            "أبقِ TitleField بلا حالة: يستلم value ويستدعي onChange بالنص المكتوب وحالة useState في الأب تملك النسخة الوحيدة من title.",
          ),
          bi(
            "Derive the preview text during render with title.trim() === \"\" ? \"Untitled task\" : \"Preview: \" + title instead of storing a second preview string.",
            "اشتق نص المعاينة أثناء العرض بـ title.trim() === \"\" ? \"Untitled task\" : \"Preview: \" + title بدلاً من تخزين نص معاينة ثانٍ.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "tsx",
          code: `import { useState } from "react";
import { Text, TextInput, View } from "react-native";

type TitleFieldProps = {
  value: string;
  onChange: (next: string) => void;
};

function TitleField({ value, onChange }: TitleFieldProps) {
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder="Task title"
      accessibilityLabel="Task title"
    />
  );
}

function Preview({ title }: { title: string }) {
  return (
    <Text>{title.trim() === "" ? "Untitled task" : "Preview: " + title}</Text>
  );
}

export function TaskEditor() {
  const [title, setTitle] = useState("Buy milk");
  const canSave = title.trim().length > 0;

  return (
    <View>
      <Text>First field</Text>
      <TitleField value={title} onChange={setTitle} />
      <Preview title={title} />
      <Text>Second field</Text>
      <TitleField value={title} onChange={setTitle} />
      <Text>{canSave ? "Ready to save" : "Title is required"}</Text>
    </View>
  );
}
// Rendered initially:
// First field / Buy milk / Preview: Buy milk / Second field / Buy milk / Ready to save
// After typing "Tea": both fields and Preview show Tea; clearing shows
// Untitled task and Title is required.

// Buggy version to avoid: FieldA, FieldB and Preview each owned a separate
// useState("Buy milk"), so editing one left the others stale.

// Limitation: every keystroke re-renders TaskEditor, and value without
// onChange would make the inputs read-only.`,
        },
        expected: bi(
          "Strict checking passes. Initially both fields show Buy milk, the preview shows Preview: Buy milk and the status shows Ready to save. After typing Tea, both fields and the preview show Tea; clearing the text shows Untitled task and Title is required.",
          "يمر الفحص الصارم. في البداية يعرض الحقلان Buy milk وتعرض المعاينة Preview: Buy milk وتعرض الحالة Ready to save. وبعد كتابة Tea يعرض الحقلان والمعاينة Tea ومسح النص يعرض Untitled task وTitle is required.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict --jsx react-jsx LiftedEditor.tsx, type Tea in the first field, confirm the second field, preview and save status update, then clear the text and confirm the empty-state warning. Document the re-render and onChange limitation.",
          "شغّل npx tsc --noEmit --strict --jsx react-jsx LiftedEditor.tsx واكتب Tea في الحقل الأول وتأكد من تحديث الحقل الثاني والمعاينة وحالة الحفظ ثم امسح النص وتأكد من تحذير الحالة الفارغة. ووثّق قيد إعادة العرض وonChange.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after the reusable panel and lifted editor type-check, the rendered state change is verified with evidence, and you documented a limitation of composition or controlled components.",
      "حدّد معايير بعد نجاح فحص اللوحة القابلة لإعادة الاستخدام والمحرر المرفوع والتحقق من تغير الحالة المعروض بالدليل وتوثيقك لقيد في التركيب أو المكوّنات المتحكَّم بها.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-children-type",
        kind: "mcq",
        prompt: bi(
          "How should a reusable Panel accept arbitrary JSX written between its tags?",
          "كيف ينبغي أن يقبل Panel قابل لإعادة الاستخدام أي JSX مكتوب بين وسميه؟",
        ),
        options: [
          {
            text: bi(
              "Declare children: ReactNode in PanelProps and render {children}.",
              "أعلن children: ReactNode في PanelProps واعرض {children}.",
            ),
            correct: true,
            feedback: bi(
              "Correct. React passes nested JSX as the children prop, and ReactNode covers all renderable content.",
              "صحيح. يمرر React JSX المتداخل كخاصية children ويغطي ReactNode كل محتوى قابل للعرض.",
            ),
          },
          {
            text: bi(
              "Declare children: string and pass only text.",
              "أعلن children: string ومرّر نصوصاً فقط.",
            ),
            feedback: bi(
              "Incorrect. string rejects elements and arrays of elements such as task rows.",
              "غير صحيح. يرفض string العناصر ومصفوفاتها مثل صفوف المهام.",
            ),
          },
          {
            text: bi(
              "Add showChildren and content props instead.",
              "أضف showChildren وcontent بدلاً من ذلك.",
            ),
            feedback: bi(
              "Incorrect. That reintroduces boolean configuration flags instead of natural composition.",
              "غير صحيح. يعيد ذلك أعلام التهيئة المنطقية بدلاً من التركيب الطبيعي.",
            ),
          },
          {
            text: bi(
              "Use a global variable to store the child elements.",
              "استخدم متغيراً عاماً لتخزين العناصر الأبناء.",
            ),
            feedback: bi(
              "Incorrect. Globals bypass React's data flow and do not trigger renders when changed.",
              "غير صحيح. تتجاوز المتغيرات العامة تدفق بيانات React ولا تُطلق عرضاً عند تغييرها.",
            ),
          },
        ],
      },
      {
        id: "quiz-lifting-state",
        kind: "mcq",
        prompt: bi(
          "Two sibling fields must edit the same title. Where should the title state live?",
          "يجب أن يعدّل حقلان شقيقان العنوان نفسه. أين ينبغي أن تعيش حالة العنوان؟",
        ),
        options: [
          {
            text: bi(
              "In their closest common parent, passed down as value and an onChange callback.",
              "في أقرب أب مشترك لهما وتُمرَّر للأسفل كـ value ودالة onChange.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Lifting the state to the common parent keeps both fields controlled by one source of truth.",
              "صحيح. رفع الحالة إلى الأب المشترك يُبقي الحقلين تحت سيطرة مصدر حقيقة واحد.",
            ),
          },
          {
            text: bi(
              "Inside each sibling field as its own useState.",
              "داخل كل حقل شقيق كـ useState خاص به.",
            ),
            feedback: bi(
              "Incorrect. Independent copies start equal but drift after the first edit.",
              "غير صحيح. تبدأ النسخ المستقلة متساوية لكنها تتباعد بعد أول تعديل.",
            ),
          },
          {
            text: bi(
              "In the first field only, with the second reading it directly.",
              "في الحقل الأول فقط مع قراءة الحقل الثاني له مباشرةً.",
            ),
            feedback: bi(
              "Incorrect. A sibling cannot read another component's private state; that is what lifting or Context solves.",
              "غير صحيح. لا يستطيع الشقيق قراءة حالة شقيقه الخاصة وهذه هي المشكلة التي يحلها الرفع أو Context.",
            ),
          },
          {
            text: bi(
              "In a module-level let variable mutated by both fields.",
              "في متغير let على مستوى الوحدة يعدّله الحقلان.",
            ),
            feedback: bi(
              "Incorrect. Module mutations bypass React state, do not schedule renders and leak between instances.",
              "غير صحيح. تعديلات الوحدة تتجاوز حالة React ولا تجدول العروض وتتسرب بين النسخ.",
            ),
          },
        ],
      },
      {
        id: "quiz-derived-state",
        kind: "mcq",
        prompt: bi(
          "A TaskBoard shows tasks and a completed count. Which implementation avoids stale values?",
          "تعرض TaskBoard المهام وعدد المنجز. أي تنفيذ يتجنب القيم القديمة؟",
        ),
        options: [
          {
            text: bi(
              "Store only tasks in state and compute doneCount with tasks.filter((task) => task.done).length during render.",
              "خزّن tasks فقط في الحالة واحسب doneCount بـ tasks.filter((task) => task.done).length أثناء العرض.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Derived values are recalculated from state on every render and cannot drift.",
              "صحيح. تُعاد القيم المشتقة حسابها من الحالة في كل عرض ولا يمكن أن تتباعد.",
            ),
          },
          {
            text: bi(
              "Store tasks and doneCount in two useStates and update doneCount in toggle.",
              "خزّن tasks وdoneCount في حالتي useState وحدّث doneCount في toggle.",
            ),
            feedback: bi(
              "Incorrect. Two stored values can fall out of sync when any handler forgets one update.",
              "غير صحيح. يمكن أن تخرج القيمتان المخزنتان عن التزامن عندما ينسى أي معالج تحديث إحداهما.",
            ),
          },
          {
            text: bi(
              "Push a new task object into tasks and call setTasks(tasks).",
              "ادفع كائن مهمة جديداً في tasks واستدعِ setTasks(tasks).",
            ),
            feedback: bi(
              "Incorrect. That mutates state in place with the same reference and can skip re-rendering.",
              "غير صحيح. ذلك يعدّل الحالة في مكانها بالمرجع نفسه ويمكن أن يتخطى إعادة العرض.",
            ),
          },
          {
            text: bi(
              "Recalculate doneCount inside every button's onPress and store it in a module variable.",
              "أعد حساب doneCount داخل onPress لكل زر وخزّنه في متغير وحدة.",
            ),
            feedback: bi(
              "Incorrect. Module variables do not trigger renders and break isolation between screens.",
              "غير صحيح. متغيرات الوحدة لا تُطلق العروض وتكسر العزل بين الشاشات.",
            ),
          },
        ],
      },
      {
        id: "quiz-controlled-input",
        kind: "mcq",
        prompt: bi(
          "A TextInput receives value={title} from a parent but typing has no effect. What is the most likely fix?",
          "يستلم TextInput القيمة value={title} من الأب لكن الكتابة بلا أثر. ما الإصلاح الأرجح؟",
        ),
        options: [
          {
            text: bi(
              "Wire onChangeText to the parent setter so the value prop updates with each edit.",
              "اربط onChangeText بدالة التعديل في الأب لتتحدث خاصية value مع كل تعديل.",
            ),
            correct: true,
            feedback: bi(
              "Correct. A controlled input always displays value; without an onChange handler the parent never updates it.",
              "صحيح. يعرض الحقل المتحكَّم به قيمة value دائماً وبدون معالج onChange لا يحدّث الأب القيمة أبداً.",
            ),
          },
          {
            text: bi(
              "Remove value from the input and let it own an uncontrolled copy.",
              "احذف value من الحقل ودعه يملك نسخة غير متحكَّم بها.",
            ),
            feedback: bi(
              "Incorrect. That breaks the shared single source of truth needed by the preview and sibling field.",
              "غير صحيح. ذلك يكسر مصدر الحقيقة المشترك الذي تحتاجه المعاينة والحقل الشقيق.",
            ),
          },
          {
            text: bi(
              "Add a second useState inside the TextInput component.",
              "أضف useState ثانياً داخل مكوّن TextInput.",
            ),
            feedback: bi(
              "Incorrect. That duplicates state and reintroduces drift between the parent and the input.",
              "غير صحيح. ذلك يكرر الحالة ويعيد التباعد بين الأب والحقل.",
            ),
          },
          {
            text: bi(
              "Change value to initialValue and keep onChangeText.",
              "غيّر value إلى initialValue وأبقِ onChangeText.",
            ),
            feedback: bi(
              "Incorrect. Initial-only props ignore later parent changes, so the preview cannot drive the field.",
              "غير صحيح. الخصائص الأولية فقط تتجاهل تغييرات الأب اللاحقة فلا تستطيع المعاينة قيادة الحقل.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "What is component composition in React, and how do children and named slots differ from configuration props?",
          "ما تركيب المكوّنات في React وكيف تختلف children والفتحات المسماة عن خصائص التهيئة؟",
        ),
        answer: bi(
          "Composition builds larger UI by combining smaller components instead of adding many options to one component. The children prop is a special prop that receives any JSX written between a component's tags, typed as ReactNode; a Panel can therefore provide a consistent title, spacing and footer while each screen supplies different content. Named slots such as header, children and footer are separate ReactNode props for distinct layout areas. They replace boolean flags like showHeader and showFooter because callers pass exactly the elements they need instead of toggling internal branches. Composition keeps layout and styling reusable while content stays flexible, but every wrapper adds nesting and inline JSX is recreated when the parent renders; define child components at module scope so their identity stays stable.",
          "يبني التركيب واجهة أكبر بدمج مكوّنات أصغر بدلاً من إضافة خيارات كثيرة لمكوّن واحد. وخاصية children خاصة تستلم أي JSX مكتوب بين وسمي المكوّن بنوع ReactNode لذا يستطيع Panel توفير عنوان وتباعد وتذييل متسقة بينما تقدم كل شاشة محتوى مختلفاً. والفتحات المسماة مثل header وchildren وfooter خصائص ReactNode منفصلة لمناطق تخطيط متمايزة. وتحل بدل الأعلام المنطقية مثل showHeader وshowFooter لأن المستدعين يمررون العناصر التي يحتاجونها بالضبط بدلاً من تبديل فروع داخلية. ويُبقي التركيب التخطيط والتنسيق قابلين لإعادة الاستخدام بينما يبقى المحتوى مرناً لكن كل غلاف يضيف تداخلاً وJSX المضمّن يُعاد إنشاؤه عند عرض الأب لذا عرّف المكوّنات الابنة في نطاق الوحدة ليبقى تعريفها مستقراً.",
        ),
      },
      {
        question: bi(
          "How do you choose between state, lifted state and derived values, and how do controlled components fit in?",
          "كيف تختار بين الحالة والحالة المرفوعة والقيم المشتقة وكيف تندرج المكوّنات المتحكَّم بها؟",
        ),
        answer: bi(
          "Use state only for values that change over time because of user interaction or external events, such as the tasks array or the draft title. If only one component needs the value, keep useState local. If two siblings or a child and a preview need the same changing value, lift the state to their closest common parent and pass value and onChange callbacks down; the parent becomes the single source of truth. The child becomes a controlled component that renders from props and reports edits upward, which also works for React Native TextInput with value and onChangeText. If a value can be computed from props or state, such as a completed count, derive it during render instead of storing it so it cannot go stale. Update arrays and objects immutably with spread and map so React detects new references, and avoid defining components inside render because each parent render creates a new component type and resets its state.",
          "استخدم الحالة فقط للقيم التي تتغير بمرور الوقت بسبب تفاعل المستخدم أو أحداث خارجية مثل مصفوفة المهام أو عنوان المسودة. وإذا احتاج مكوّن واحد فقط القيمة فأبقِ useState محلياً. وإذا احتاج شقيقان أو ابن ومعاينة القيمة المتغيرة نفسها فارفع الحالة إلى أقرب أب مشترك ومرّر value ودوال onChange للأسفل ليصبح الأب مصدر الحقيقة الوحيد. ويصبح الابن مكوّناً متحكَّماً به يعرض من الخصائص ويبلّغ التعديلات للأعلى وهذا ينطبق أيضاً على TextInput في React Native بـ value وonChangeText. وإذا أمكن حساب قيمة من الخصائص أو الحالة مثل عدد المنجز فاشتقها أثناء العرض بدلاً من تخزينها كي لا تصبح قديمة. وحدّث المصفوفات والكائنات دون تعديل مباشر بالنشر وmap ليكتشف React المراجع الجديدة وتجنّب تعريف المكوّنات داخل العرض لأن كل عرض للأب ينشئ نوع مكوّن جديداً ويعيد ضبط حالته.",
        ),
      },
    ],
    summary: [
      bi(
        "children: ReactNode lets a wrapper such as Panel or Screen receive arbitrary JSX and reuse layout, styling and titles.",
        "تتيح children: ReactNode لغلاف مثل Panel أو Screen استلام أي JSX وإعادة استخدام التخطيط والتنسيق والعناوين.",
      ),
      bi(
        "Named slots like header, children and footer replace multiplying boolean flags and keep each layout area independent.",
        "تحل الفتحات المسماة مثل header وchildren وfooter محل الأعلام المنطقية المتضاعفة وتُبقي كل منطقة تخطيط مستقلة.",
      ),
      bi(
        "Lift shared state to the closest common parent and pass value and onChange down so controlled inputs and previews read one source of truth.",
        "ارفع الحالة المشتركة إلى أقرب أب مشترك ومرّر value وonChange للأسفل ليقرأ الحقول المتحكَّم بها والمعاينات مصدر حقيقة واحداً.",
      ),
      bi(
        "Derive computable values during render, update arrays and objects immutably, and define child components at module scope to keep their identity and state.",
        "اشتق القيم القابلة للحساب أثناء العرض وحدّث المصفوفات والكائنات دون تعديل مباشر وعرّف المكوّنات الابنة في نطاق الوحدة للحفاظ على تعريفها وحالتها.",
      ),
    ],
    mastery: [
      bi(
        "I can build a reusable Panel with title, children and optional footer and compose different content inside it.",
        "أستطيع بناء Panel قابل لإعادة الاستخدام بعنوان وchildren وتذييل اختياري وتركيب محتوى مختلف بداخله.",
      ),
      bi(
        "I can refactor configuration boolean props into named slots such as header and footer.",
        "أستطيع إعادة هيكلة الخصائص المنطقية للتهيئة إلى فتحات مسماة مثل header وfooter.",
      ),
      bi(
        "I can lift state to a common parent and wire controlled inputs that update a sibling preview.",
        "أستطيع رفع الحالة إلى أب مشترك وربط حقول متحكَّم بها تحدّث معاينة شقيقة.",
      ),
      bi(
        "I can compute derived values instead of storing them and explain why mutating state or defining components inside render breaks updates.",
        "أستطيع حساب القيم المشتقة بدلاً من تخزينها وشرح سبب كسر تعديل الحالة المباشر أو تعريف المكوّنات داخل العرض للتحديثات.",
      ),
    ],
  },
};
