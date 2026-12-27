import { bi, type AuthoredLesson } from "../types";

export const truthiness: AuthoredLesson = {
  id: "m02-l39",
  moduleId: "m02",
  demo: "jsTruthiness",
  cover: "jsTruthiness",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Every if statement, ternary and && in JavaScript first asks one question: is this value truthy or falsy? There are only a few falsy values, but the consequences of forgetting them appear everywhere in React Native screens.`,
      `تسأل كل عبارة if وعامل ثلاثي و&& في JavaScript سؤالاً واحداً أولاً: هل هذه القيمة صحيحة أم خاطئة منطقياً؟ القيم الخاطئة قليلة، لكن عواقب نسيانها تظهر في كل مكان في شاشات React Native.`,
    ),
    why: bi(
      `A price of 0, an empty search box, a false switch or a selected index of 0 are valid states. Treating them as “missing” because they are falsy hides real content or shows the wrong screen. Using explicit comparisons and ?? keeps real values visible.`,
      `السعر 0 ومربع البحث الفارغ والمفتاح false والفهرس المحدد 0 كلها حالات صالحة. معاملتها كـ«مفقودة» لأنها خاطئة منطقياً يخفي محتوى حقيقياً أو يعرض الشاشة الخطأ. واستخدام المقارنات الصريحة و?? يُبقي القيم الحقيقية ظاهرة.`,
    ),
    useCases: [
      { title: bi("React Native rendering", "العرض في React Native"), detail: bi("count && <Badge /> renders 0 when count is 0; use count > 0 && <Badge /> or a ternary.", "يعرض count && <Badge /> الرقم 0 عندما تكون count صفراً؛ استخدم count > 0 && <Badge /> أو عاملاً ثلاثياً.") },
      { title: bi("Optional values", "القيم الاختيارية"), detail: bi("A selected index may legitimately be 0; check index !== null instead of if (index).", "قد يكون الفهرس المحدد 0 بشكل صالح؛ افحص index !== null بدلاً من if (index).") },
      { title: bi("Default values", "القيم الافتراضية"), detail: bi("Use ?? for defaults so 0, false and empty text are not replaced.", "استخدم ?? للقيم الافتراضية كي لا تُستبدل 0 وfalse والنص الفارغ.") },
    ],
    prerequisites: [
      bi("You know the primitive types and strict equality.", "تعرف الأنواع الأولية والمساواة الصارمة."),
      bi("You can write if statements and logical operators.", "تستطيع كتابة عبارات if والعوامل المنطقية."),
    ],
    objectives: [
      bi("List every falsy value and predict Boolean(value).", "اسرد كل القيم الخاطئة وتوقّع Boolean(value)."),
      bi("Distinguish missing values from falsy values in conditions.", "ميّز القيم المفقودة من القيم الخاطئة منطقياً في الشروط."),
      bi("Write safe React Native rendering guards for counts and forms.", "اكتب حرّاس عرض آمنة في React Native للأعداد والنماذج."),
    ],
    outcomes: [
      bi("You can evaluate truthiness of strings, numbers, arrays and objects on sight.", "تستطيع تقييم صحة النصوص والأرقام والمصفوفات والكائنات منطقياً بنظرة واحدة."),
      bi("You can fix count && <Badge /> and similar rendering bugs.", "تستطيع إصلاح count && <Badge /> وما شابهها من أخطاء العرض."),
      bi("You can choose between explicit comparisons, ?? and Boolean() correctly.", "تستطيع الاختيار بين المقارنات الصريحة و?? وBoolean() بشكل صحيح."),
    ],
  },
  concept: {
    intro: bi(
      `Truthiness is JavaScript's automatic conversion of any value to true or false inside a boolean context such as if, while, a ternary condition, or the left side of && and ||. Only eight values are falsy; every other value is truthy.`,
      `الصحة المنطقية هي تحويل JavaScript التلقائي لأي قيمة إلى true أو false داخل سياق منطقي مثل if أو while أو شرط العامل الثلاثي أو الطرف الأيسر لـ && و||. ثماني قيم فقط خاطئة منطقياً؛ وكل قيمة أخرى صحيحة منطقياً.`,
    ),
    sections: [
      {
        id: "falsy-list",
        heading: bi("The complete falsy list", "قائمة القيم الخاطئة الكاملة"),
        body: [
          bi(
            `The falsy values are false, 0, -0, 0n (BigInt zero), "" (empty string), null, undefined and NaN. Everything else is truthy, including the strings "0" and "false", the array [] and the object {}.`,
            `القيم الخاطئة منطقياً هي false و0 و-0 و0n (صفر BigInt) و"" (النص الفارغ) وnull وundefined وNaN. وكل ما عداها صحيح منطقياً بما فيه النصان "0" و"false" والمصفوفة [] والكائن {}.`,
          ),
          bi(
            `A non-empty string is always truthy even if it contains spaces. Arrays and objects are always truthy even when empty. Use Array.isArray(value) && value.length > 0 when you mean “a non-empty array”, and value.trim() !== "" when you mean “contains real text”.`,
            `النص غير الفارغ صحيح منطقياً دائماً حتى لو احتوى مسافات. والمصفوفات والكائنات صحيحة منطقياً دائماً حتى لو كانت فارغة. استخدم Array.isArray(value) && value.length > 0 عندما تقصد «مصفوفة غير فارغة» وvalue.trim() !== "" عندما تقصد «يحتوي نصاً حقيقياً».`,
          ),
        ],
        table: {
          headers: [bi("Value", "القيمة"), bi("Boolean(value)", "Boolean(value)"), bi("Why", "السبب")],
          rows: [
            [bi("false", "false"), bi("false", "false"), bi("Already false.", "خاطئة أصلاً.")],
            [bi("0, -0, 0n, NaN", "0, -0, 0n, NaN"), bi("false", "false"), bi("Zero or invalid number.", "صفر أو رقم غير صالح.")],
            [bi('""', '""'), bi("false", "false"), bi("Empty string has no characters.", "النص الفارغ بلا أحرف.")],
            [bi("null, undefined", "null, undefined"), bi("false", "false"), bi("No value.", "لا قيمة.")],
            [bi('"0", "false", " "', '"0", "false", " "'), bi("true", "true"), bi("Non-empty strings.", "نصوص غير فارغة.")],
            [bi("[], {}", "[], {}"), bi("true", "true"), bi("All objects are truthy, even empty.", "كل الكائنات صحيحة منطقياً حتى الفارغة.")],
          ],
        },
      },
      {
        id: "missing-vs-falsy",
        heading: bi("Missing values versus valid falsy values", "القيم المفقودة مقابل القيم الخاطئة الصالحة"),
        body: [
          bi(
            `An if (value) check conflates “no value” with “a valid value that happens to be falsy”. If selectedIndex can be 0, if (selectedIndex) treats the first item as unselected. If a user enters quantity 0, if (quantity) hides the valid zero.`,
            `تخلط عبارة if (value) بين «لا قيمة» و«قيمة صالحة خاطئة منطقياً». إذا كان selectedIndex يمكن أن يساوي 0 فإن if (selectedIndex) يعامل العنصر الأول كغير محدد. وإذا أدخل المستخدم الكمية 0 فإن if (quantity) يخفي الصفر الصالح.`,
          ),
          bi(
            `Use the narrowest check that expresses your intent: value !== null && value !== undefined for presence, count > 0 for positive numbers, text.trim() !== "" for non-empty text, and selectedIndex !== null for a chosen item. Optional chaining and ?? make nullable data explicit.`,
            `استخدم أضيق فحص يعبّر عن نيتك: value !== null && value !== undefined للوجود، وcount > 0 للأعداد الموجبة، وtext.trim() !== "" للنص غير الفارغ، وselectedIndex !== null للعنصر المحدد. ويجعل التسلسل الاختياري و?? البيانات القابلة للعدم صريحة.`,
          ),
        ],
        code: [
          { label: "Prefer explicit intent", language: "ts", code: `// Ambiguous: hides 0 and ""
if (count) showBadge(count);

// Clear: only positive counts
if (count > 0) showBadge(count);

// Clear: a selected item exists at index 0
if (selectedIndex !== null) openItem(selectedIndex);

// Clear: non-empty text after trimming
if (query.trim() !== "") runSearch(query);

// Fallback only for missing values
const discount = settings.discount ?? 0;
const label = discount === 0 ? "No discount" : \`\${discount}% off\`;` },
        ],
      },
      {
        id: "react-native",
        heading: bi("Truthiness traps in React Native rendering", "فخاخ الصحة المنطقية في عرض React Native"),
        body: [
          bi(
            `In JSX, {count && <Text>{count}</Text>} is a common pattern. When count is 0, the left side is 0, && returns 0, and React Native renders the text 0 instead of nothing. The same happens with NaN. Use {count > 0 && ...} or {count > 0 ? <Text>{count}</Text> : null}.`,
            `في JSX يُعد النمط {count && <Text>{count}</Text>} شائعاً. عندما تكون count تساوي 0 يكون الطرف الأيسر 0 فيعيد && القيمة 0 ويعرض React Native النص 0 بدلاً من لا شيء. ويحدث الأمر نفسه مع NaN. استخدم {count > 0 && ...} أو {count > 0 ? <Text>{count}</Text> : null}.`,
          ),
          bi(
            `The same rule applies to error messages and search text: error && <ErrorBanner /> renders nothing harmful only if error is a boolean or a non-empty string that is also a valid React child. Convert conditions to real booleans with Boolean(error) or compare explicitly before using &&.`,
            `تنطبق القاعدة نفسها على رسائل الخطأ ونص البحث: error && <ErrorBanner /> لا يسبب ضرراً فقط إذا كان error قيمة منطقية أو نصاً غير فارغاً وصالحاً كابن React. حوّل الشروط إلى قيم منطقية حقيقية عبر Boolean(error) أو قارن صراحةً قبل استخدام &&.`,
          ),
        ],
        callout: { tone: "warning", title: bi("A number on the left of && is rendered", "الرقم على يسار && يُعرض"), body: bi("0 && x evaluates to 0 and React renders 0. Use count > 0 && x or the ternary ? : null instead of relying on truthiness of numeric state.", "تقيّم 0 && x القيمة 0 ويعرض React الرقم 0. استخدم count > 0 && x أو العامل الثلاثي ? : null بدلاً من الاعتماد على الصحة المنطقية للحالة الرقمية.") },
      },
    ],
    mentalModel: {
      title: bi("A bouncer with a very short guest list", "حارس بأقصر قائمة ضيوف"),
      body: bi(
        `The bouncer only blocks eight exact values: false, 0, -0, 0n, "", null, undefined and NaN. Every other value — including empty arrays, empty objects, "0" and "false" — is allowed through. If you need a more specific check, ask for it explicitly.`,
        `الحارس يمنع فقط ثماني قيم محددة: false و0 و-0 و0n و"" وnull وundefined وNaN. وكل قيمة أخرى — بما فيها المصفوفات الفارغة والكائنات الفارغة و"0" و"false" — تمر. وإن احتجت فحصاً أدق فاطلبه صراحةً.`,
      ),
    },
    check: {
      prompt: bi("Which of these values is falsy?", "أي من هذه القيم خاطئة منطقياً؟"),
      options: [
        { text: bi('"0"', '"0"'), feedback: bi("Incorrect. It is a non-empty string, so Boolean(\"0\") is true.", "غير صحيح. إنه نص غير فارغ لذا Boolean(\"0\") تساوي true.") },
        { text: bi("[]", "[]"), feedback: bi("Incorrect. Arrays, even empty ones, are objects and therefore truthy.", "غير صحيح. المصفوفات حتى الفارغة كائنات ولذلك صحيحة منطقياً.") },
        { text: bi("NaN", "NaN"), correct: true, feedback: bi("Correct. NaN is falsy along with 0, -0, 0n, \"\", false, null and undefined.", "صحيح. NaN خاطئة منطقياً مع 0 و-0 و0n و\"\" وfalse وnull وundefined.") },
        { text: bi("{}", "{}"), feedback: bi("Incorrect. Empty objects are truthy.", "غير صحيح. الكائنات الفارغة صحيحة منطقياً.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the truthiness lab on the right to test values, then write the same checks in Node.js with actual if/else statements.", "استخدم مختبر الصحة المنطقية على اليمين لاختبار القيم ثم اكتب الفحوص نفسها في Node.js بعبارات if/else فعلية."),
    steps: [
      { id: "classify", title: bi("Classify values as truthy or falsy", "صنّف القيم كصحيحة أو خاطئة منطقياً"), goal: bi("Memorise the eight falsy values by testing them.", "احفظ القيم الثماني الخاطئة عبر اختبارها."), explanation: [bi("Run Boolean() on false, 0, -0, 0n, \"\", null, undefined, NaN, \"0\", \"false\", \" \", [], {} and a function. Notice that only the first eight return false.", "شغّل Boolean() على false و0 و-0 و0n و\"\" وnull وundefined وNaN و\"0\" و\"false\" و\" \" و[] و{} ودالة. لاحظ أن الثمانية الأولى فقط تعيد false.")], code: [{ label: "Node.js", language: "ts", code: `for (const value of [false, 0, -0, 0n, "", null, undefined, NaN, "0", "false", " ", [], {}]) {
  console.log(JSON.stringify(value?.toString?.() ?? String(value)), Boolean(value));
}` }], expected: bi("Only false, 0, 0n, empty string, null, undefined and NaN print false; strings \"0\" and \"false\", [] and {} print true.", "فقط false و0 و0n والنص الفارغ وnull وundefined وNaN تطبع false؛ والنصوص \"0\" و\"false\" و[] و{} تطبع true."), verify: bi("Write the eight falsy values from memory and check the output.", "اكتب القيم الثماني الخاطئة من الذاكرة وتحقّق من المخرجات.") },
      { id: "guards", title: bi("Replace truthy checks with explicit guards", "استبدل فحوص الصحة بحدود صريحة"), goal: bi("Keep valid 0 and empty text values.", "أبقِ القيم الصالحة 0 والنص الفارغ ظاهرة."), explanation: [bi("Fix this function: if (count) return count + \" items\"; so that count = 0 returns \"No items\" instead of hiding the state.", "أصلح الدالة: if (count) return count + \" items\"; بحيث تعيد count = 0 العبارة \"No items\" بدلاً من إخفاء الحالة.")], code: [{ label: "Before and after", language: "ts", code: `function stockLabel(count: number): string {
  if (!Number.isFinite(count) || count < 0) return "Invalid";
  if (count === 0) return "Out of stock";
  if (count === 1) return "1 item";
  return \`\${count} items\`;
}

console.log(stockLabel(0)); // Out of stock
console.log(stockLabel(1)); // 1 item
console.log(stockLabel(4)); // 4 items` }], expected: bi("0 is handled explicitly instead of being treated as missing.", "تُعالج 0 صراحةً بدلاً من معاملتها كمفقودة."), verify: bi("Test 0, 1, 4 and -3 and confirm every branch is reachable.", "اختبر 0 و1 و4 و-3 وتأكد من إمكانية الوصول إلى كل فرع.") },
      { id: "jsx-guard", title: bi("Fix a React Native rendering guard", "أصلح حارس عرض React Native"), goal: bi("Prevent 0 from being rendered as text in JSX.", "امنع عرض 0 كنص في JSX."), explanation: [bi("Change {count && <Badge count={count} />} to {count > 0 && <Badge count={count} />}. Explain why the original renders \"0\" when count is zero.", "غيّر {count && <Badge count={count} />} إلى {count > 0 && <Badge count={count} />}. واشرح لماذا يعرض الأصل \"0\" عندما تكون count صفراً.")], code: [{ label: "BadgeScreen.tsx", language: "tsx", code: `function Badge({ count }: { count: number }) {
  return count > 0 ? <Text>{count} new</Text> : null;
}

// In a parent:
<Badge count={count} />
// or inline: {count > 0 && <Text>{count} new</Text>}` }], expected: bi("With count = 0 nothing is rendered; with count = 3 the badge shows “3 new”.", "مع count = 0 لا يُعرض شيء؛ ومع count = 3 تعرض الشارة «3 new»."), verify: bi("Explain the rule: numeric state on the left of && is returned when it is 0.", "اشرح القاعدة: الحالة الرقمية على يسار && تُعاد عندما تكون 0.") },
    ],
    finalResult: bi("You can classify any value as truthy or falsy and replace vague truthy checks with explicit comparisons and ?? fallbacks.", "تستطيع تصنيف أي قيمة كصحيحة أو خاطئة منطقياً واستبدال فحوص الصحة الغامضة بمقارنات صريحة وبدائل ??."),
  },
  pitfalls: {
    intro: bi("These three truthiness bugs appear constantly in React Native beginners' code.", "تظهر أخطاء الصحة المنطقية الثلاثة هذه باستمرار في كود مبتدئي React Native."),
    items: [
      { id: "and-zero", title: bi("Using count && <Component />", "استخدام count && <Component />"), wrong: { label: "Bug", language: "tsx", code: `{count && <Text>{count} unread</Text>}\n// count = 0 renders the text: 0` }, why: bi("0 is falsy, so 0 && anything returns 0, and React Native renders the number 0 as text on screen.", "القيمة 0 خاطئة منطقياً لذا يعيد 0 && أي_شيء القيمة 0 ويعرض React Native الرقم 0 كنص على الشاشة."), error: "A stray 0 appears above the list when there are no unread items.", fix: { label: "Fix", language: "tsx", code: `{count > 0 && <Text>{count} unread</Text>}` }, fixExplanation: bi("Make the left side a real boolean that is false when count is 0.", "اجعل الطرف الأيسر قيمة منطقية حقيقية خاطئة عندما تكون count صفراً.") },
      { id: "if-zero", title: bi("Treating 0 as missing in an if check", "معاملة 0 كمفقودة في if"), wrong: { label: "Bug", language: "ts", code: `if (selectedIndex) {\n  openItem(selectedIndex);\n}\n// selectedIndex = 0 never opens the first item` }, why: bi("0 is a valid array index. A truthy check treats it as absent, so the first item cannot be selected.", "0 فهرس صالح في المصفوفة. يعامله فحص الصحة كأنه غائب فلا يمكن اختيار العنصر الأول."), error: "The first item in a list cannot be opened.", fix: { label: "Fix", language: "ts", code: `if (selectedIndex !== null) {\n  openItem(selectedIndex);\n}` }, fixExplanation: bi("Use !== null or !== undefined so 0 remains valid and only absence is rejected.", "استخدم !== null أو !== undefined لتبقى 0 صالحة ويُرفض الغياب فقط.") },
      { id: "or-default-zero", title: bi("Defaulting a number with ||", "إعطاء قيمة افتراضية لرقم عبر ||"), wrong: { label: "Bug", language: "ts", code: `const balance = input.balance || 100;\n// balance 0 becomes 100` }, why: bi("|| replaces every falsy value, including a real 0 balance. The UI then shows money that is not there.", "يستبدل || كل قيمة خاطئة منطقياً بما فيها رصيد 0 الحقيقي. فتعرض الواجهة مالاً غير موجود."), error: "A zero account balance is displayed as 100.", fix: { label: "Fix", language: "ts", code: `const balance = input.balance ?? 100;\nconst label = balance === 0 ? "Empty" : \`\${balance} EGP\`;` }, fixExplanation: bi("?? only replaces null/undefined, and explicit zero handling displays the empty account correctly.", "لا يستبدل ?? إلا null/undefined ومعالجة الصفر الصريحة تعرض الحساب الفارغ بشكل صحيح.") },
    ],
  },
  practice: {
    intro: bi("Run the tests in Node.js or the browser console. Write down the actual outputs as evidence.", "شغّل الاختبارات في Node.js أو وحدة تحكم المتصفح. دوّن المخرجات الفعلية كدليل."),
    tasks: [
      { id: "truthiness-table", kind: "code", title: bi("Build and verify a truthiness table", "ابنِ جدول الصحة المنطقية وتحقّق منه"), instructions: [bi("Write a list of at least 12 values including 0, -0, 0n, \"\", \" \", \"0\", \"false\", null, undefined, NaN, [], {} and false. Print Boolean(value) for each.", "اكتب قائمة بـ12 قيمة على الأقل تشمل 0 و-0 و0n و\"\" و\" \" و\"0\" و\"false\" وnull وundefined وNaN و[] و{} وfalse. واطبع Boolean(value) لكل منها."), bi("Explain why [], \"0\" and \" \" are truthy even though they look empty or false-like.", "اشرح لماذا [] و\"0\" و\" \" صحيحة منطقياً رغم أنها تبدو فارغة أو شبيهة بالخطأ.")], hints: [bi("Non-empty strings are truthy regardless of their characters.", "النصوص غير الفارغة صحيحة منطقياً بغض النظر عن أحرفها."), bi("Arrays and objects are compared by reference, and references are truthy.", "تُقارن المصفوفات والكائنات بالمرجع والمراجع صحيحة منطقياً.")], solution: { label: "Reference check", language: "ts", code: `const values = [0, -0, 0n, "", " ", "0", "false", null, undefined, NaN, [], {}, false];
for (const value of values) {
  console.log(typeof value, String(value), "=>", Boolean(value));
}` }, expected: bi("A verified 13-row table and two sentences of explanation.", "جدول من 13 صفاً متحققاً وجملتا شرح."), verify: bi("Compare each row with the falsy list from the lesson.", "قارن كل صف بقائمة القيم الخاطئة من الدرس.") },
      { id: "badge-guard", kind: "code", title: bi("Fix the badge and balance guards", "أصلح حرّاس الشارة والرصيد"), instructions: [bi("Rewrite a Badge component or function so count = 0 renders nothing, count = 1 renders \"1 new\", and count = 5 renders \"5 new\".", "أعد كتابة مكوّن أو دالة Badge بحيث لا تعرض count = 0 شيئاً وتعرض count = 1 النص \"1 new\" وتعرض count = 5 النص \"5 new\"."), bi("Rewrite balanceLabel(balance: number | null) so null gives \"Unknown\", 0 gives \"Empty\", and positive values show the amount. Test all three.", "أعد كتابة balanceLabel(balance: number | null) بحيث تعطي null النص \"Unknown\" و0 النص \"Empty\" وتعرض القيم الموجبة المبلغ. واختبر الثلاث.")], hints: [bi("For the badge, make the condition a boolean count > 0 before && or return null explicitly.", "للشارة اجعل الشرط قيمة منطقية count > 0 قبل && أو أعِد null صراحةً."), bi("For the balance, check balance === null first; 0 is a valid value.", "للرصيد افحص balance === null أولاً؛ فالقيمة 0 صالحة.")], solution: { label: "Reference implementation", language: "ts", code: `function badgeText(count: number): string | null {
  if (!Number.isFinite(count) || count <= 0) return null;
  return \`\${count} new\`;
}

function balanceLabel(balance: number | null): string {
  if (balance === null) return "Unknown";
  if (balance === 0) return "Empty";
  return \`\${balance} EGP\`;
}

console.log(badgeText(0)); // null
console.log(badgeText(1)); // "1 new"
console.log(balanceLabel(null)); // "Unknown"
console.log(balanceLabel(0)); // "Empty"
console.log(balanceLabel(25)); // "25 EGP"` }, expected: bi("All five assertions match the comments; 0 is never dropped as missing.", "تطابق التأكيدات الخمسة التعليقات؛ ولا تُسقط 0 أبداً كمفقودة."), verify: bi("Write one more edge case for NaN or negative balance and explain the expected result.", "اكتب حالة حدية إضافية لـ NaN أو رصيد سالب واشرح النتيجة المتوقعة.") },
    ],
    rubricIntro: bi("Tick the rubric once your table, implementations and edge-case explanation are recorded.", "حدّد معايير بعد تسجيل جدولك وتنفيذاتك وشرح الحالة الحدية."),
  },
  review: {
    quiz: [
      { id: "quiz-falsy", kind: "mcq", prompt: bi("Which set contains only falsy values?", "أي مجموعة تحتوي قيماً خاطئة منطقياً فقط؟"), options: [{ text: bi('0, "", null, NaN', '0, ""، null، NaN'), correct: true, feedback: bi("Correct. All four are on the eight-value falsy list.", "صحيح. الأربعة ضمن قائمة القيم الثماني الخاطئة.") }, { text: bi('"0", null, undefined, false', '"0"، null، undefined، false'), feedback: bi('Incorrect. "0" is a non-empty string and is truthy.', 'غير صحيح. "0" نص غير فارغ وصحيح منطقياً.') }, { text: bi("[], {}, 0, \"\"", "[]، {}، 0، \"\""), feedback: bi("Incorrect. [] and {} are truthy objects.", "غير صحيح. [] و{} كائنان صحيحان منطقياً.") }, { text: bi("NaN, -0, \"false\", null", "NaN، -0، \"false\"، null"), feedback: bi('Incorrect. "false" is a non-empty string and truthy.', 'غير صحيح. "false" نص غير فارغ وصحيح منطقياً.') }] },
      { id: "quiz-and", kind: "mcq", prompt: bi("What does 0 && <Text>Hello</Text> evaluate to?", "إلى ماذا يقيّم 0 && <Text>Hello</Text>؟"), options: [{ text: bi("0", "0"), correct: true, feedback: bi("Correct. && returns the first falsy operand, which is 0, and React renders that number.", "صحيح. يعيد && أول معطى خاطئ وهو 0 ويعرض React ذلك الرقم.") }, { text: bi("false", "false"), feedback: bi("Incorrect. && returns the operand itself (0), not its boolean conversion.", "غير صحيح. يعيد && المعطى نفسه (0) لا تحويله المنطقي.") }, { text: bi("<Text>Hello</Text>", "<Text>Hello</Text>"), feedback: bi("Incorrect. The right side is not evaluated because the left side is falsy.", "غير صحيح. لا يقيّم الطرف الأيمن لأن الطرف الأيسر خاطئ منطقياً.") }, { text: bi("null", "null"), feedback: bi("Incorrect. Nothing in this expression produces null.", "غير صحيح. لا شيء في هذا التعبير ينتج null.") }] },
      { id: "quiz-index", kind: "mcq", prompt: bi("A list tracks selectedIndex, which can be 0. Which check correctly tests whether an item is selected?", "تتابع قائمة selectedIndex الذي يمكن أن يساوي 0. أي فحص يختبر صحة تحديد عنصر؟"), options: [{ text: bi("selectedIndex !== null", "selectedIndex !== null"), correct: true, feedback: bi("Correct. It accepts 0 and rejects only null/undefined absence.", "صحيح. يقبل 0 ويرفض الغياب null/undefined فقط.") }, { text: bi("if (selectedIndex)", "if (selectedIndex)"), feedback: bi("Incorrect. It treats index 0 as missing.", "غير صحيح. يعامل الفهرس 0 كمفقود.") }, { text: bi("selectedIndex || -1", "selectedIndex || -1"), feedback: bi("Incorrect. It converts index 0 into -1.", "غير صحيح. يحوّل الفهرس 0 إلى -1.") }, { text: bi("!selectedIndex", "!selectedIndex"), feedback: bi("Incorrect. That is true when index is 0, the opposite of what we want.", "غير صحيح. يكون صحيحاً عندما يكون الفهرس 0 وهو عكس المطلوب.") }] },
    ],
    interview: [
      { question: bi("Why does count && <Badge /> render a stray 0 in React Native, and how do you fix it?", "لماذا يعرض count && <Badge /> الرقم 0 الشارد في React Native وكيف تصلحه؟"), answer: bi("When count is 0, it is falsy, so && short-circuits and returns the left operand 0. React Native renders numbers that are returned from JSX expressions, so 0 appears on screen. Fix it by making the left operand a real boolean: count > 0 && <Badge />, or use the ternary count > 0 ? <Badge /> : null.", "عندما تكون count تساوي 0 فهي خاطئة منطقياً لذا يقيّم && تقييماً قصيراً ويعيد المعطى الأيسر 0. ويعرض React Native الأرقام المعادة من تعبيرات JSX فيظهر 0 على الشاشة. أصلحه بجعل المعطى الأيسر قيمة منطقية حقيقية: count > 0 && <Badge /> أو استخدم العامل الثلاثي count > 0 ? <Badge /> : null.") },
      { question: bi("Explain the difference between a missing value and a falsy value with an example.", "اشرح الفرق بين القيمة المفقودة والقيمة الخاطئة منطقياً بمثال."), answer: bi("Missing means null or undefined. Falsy is broader and also includes 0, -0, 0n, empty string, false and NaN, which can all be deliberate valid data. A discount of 0 or a selected index of 0 is falsy but not missing. Check presence with value !== null && value !== undefined or use ??, and check the domain with explicit comparisons such as count > 0.", "المفقودة تعني null أو undefined. أما الخاطئة منطقياً فأوسع وتشمل أيضاً 0 و-0 و0n والنص الفارغ وfalse وNaN وكلها قد تكون بيانات صالحة مقصودة. فخصم 0 أو فهرس محدد 0 خاطئ منطقياً لكنه ليس مفقوداً. افحص الوجود بـ value !== null && value !== undefined أو استخدم ??، وافحص المجال بمقارنات صريحة مثل count > 0.") },
    ],
    summary: [
      bi('Exactly eight values are falsy: false, 0, -0, 0n, "", null, undefined and NaN.', 'ثماني قيم فقط خاطئة منطقياً: false و0 و-0 و0n و"" وnull وundefined وNaN.'),
      bi('Non-empty strings like "0", empty arrays [] and empty objects {} are truthy.', 'النصوص غير الفارغة مثل "0" والمصفوفات الفارغة [] والكائنات الفارغة {} صحيحة منطقياً.'),
      bi("Use explicit comparisons (count > 0, index !== null, text.trim() !== \"\") and ?? to keep valid falsy values visible.", 'استخدم مقارنات صريحة (count > 0 وindex !== null وtext.trim() !== "") و?? لإبقاء القيم الخاطئة الصالحة ظاهرة.'),
      bi("In JSX, a number on the left of && is rendered; use a real boolean condition or a ternary with null.", "في JSX يُعرض الرقم الموجود يسار &&؛ استخدم شرطاً منطقياً حقيقياً أو عاملاً ثلاثياً مع null."),
    ],
    mastery: [
      bi("I can list all eight falsy values and classify mixed examples.", "أستطيع سرد القيم الثماني الخاطئة وتصنيف أمثلة مختلطة."),
      bi("I can explain why count && <Badge /> can render 0 and fix it.", "أستطيع شرح سبب إمكانية عرض count && <Badge /> للرقم 0 وإصلاحه."),
      bi("I can keep valid zero, false and empty-string values visible with explicit checks.", "أستطيع إبقاء القيم الصالحة 0 وfalse والنص الفارغ ظاهرة بفحوص صريحة."),
      bi("I chose between Boolean(), ?? and explicit comparisons appropriately in code.", "اخترت بين Boolean() و?? والمقارنات الصريحة بشكل مناسب في الكود."),
    ],
  },
};
