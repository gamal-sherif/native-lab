import { bi, type AuthoredLesson } from "../types";

export const operatorsControlFlow: AuthoredLesson = {
  id: "m02-v3-02",
  moduleId: "m02",
  demo: "jsOperators",
  cover: "jsOperators",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Operators combine values and control flow decides which lines run. A single missing pair of braces or a misunderstood || can make an app show the wrong screen or loop forever.`,
      `تجمع العوامل القيم ويقرر التدفق التحكمي أي الأسطر تعمل. قد يؤدي زوج أقواس ناقص أو سوء فهم || إلى عرض الشاشة الخطأ أو حلقة لا نهائية.`,
    ),
    why: bi(
      `Every React Native screen uses conditions: show a loading spinner, guard a missing user, pick an error message or render a list. JavaScript's logical operators return operands rather than booleans, and operator precedence controls how expressions are grouped. Mastering both removes a large class of subtle bugs.`,
      `تستخدم كل شاشة React Native الشروط: إظهار مؤشر تحميل أو حماية مستخدم مفقود أو اختيار رسالة خطأ أو عرض قائمة. تعيد العوامل المنطقية في JavaScript معطيات لا قيماً منطقية، وتتحكم أسبقية العوامل في تجميع التعبيرات. إتقان الاثنين يزيل فئة كبيرة من الأخطاء الخفية.`,
    ),
    useCases: [
      { title: bi("Conditional rendering", "العرض الشرطي"), detail: bi("If/else and ternaries choose between a loader, an error and content.", "تختار if/else والعامل الثلاثي بين مؤشر تحميل وخطأ ومحتوى.") },
      { title: bi("Fallback defaults", "القيم الافتراضية"), detail: bi("|| and ?? supply defaults, but they treat 0, \"\" and false differently.", "توفّر || و?? قيماً افتراضية لكنها تعامل 0 و\"\" وfalse بشكل مختلف.") },
      { title: bi("Loops and lists", "الحلقات والقوائم"), detail: bi("for, for...of and while process arrays until a condition or break stops them.", "تعالج for وfor...of وwhile المصفوفات حتى يوقفها شرط أو break.") },
    ],
    prerequisites: [
      bi("You can identify primitive types and convert strings to numbers.", "تستطيع تمييز الأنواع الأولية وتحويل النصوص إلى أرقام."),
      bi("You can read if statements and write simple functions.", "تستطيع قراءة عبارات if وكتابة دوال بسيطة."),
    ],
    objectives: [
      bi("Apply operator precedence, comparison and logical operators correctly.", "طبّق أسبقية العوامل والمقارنات والعوامل المنطقية بشكل صحيح."),
      bi("Explain the difference between ||, && and ??.", "اشرح الفرق بين || و&& و??."),
      bi("Choose between if/else, switch, ternary and loops for a task.", "اختر بين if/else وswitch والعامل الثلاثي والحلقات لمهمة ما."),
    ],
    outcomes: [
      bi("You can predict expression results using precedence and short-circuiting.", "تستطيع توقع نتائج التعبيرات بالأسبقية والتقييم القصير."),
      bi("You can write a branching function with guard clauses and a safe default.", "تستطيع كتابة دالة متفرعة بحرّاس وقيمة افتراضية آمنة."),
      bi("You can choose the right loop and avoid off-by-one errors.", "تستطيع اختيار الحلقة المناسبة وتجنب أخطاء حدود الحلقة."),
    ],
  },
  concept: {
    intro: bi(
      `An expression produces a value. Operators are symbols that combine values: arithmetic, comparison, logical and assignment. Control flow statements (if, switch, loops) decide which statements execute and how many times.`,
      `ينتج التعبير قيمة. والعوامل رموز تجمع القيم: حسابية ومقارنة ومنطقية وإسناد. وتقرر عبارات التدفق التحكمي (if وswitch والحلقات) أي العبارات تُنفَّذ وكم مرة.`,
    ),
    sections: [
      {
        id: "precedence",
        heading: bi("Operator precedence and grouping", "أسبقية العوامل والتجميع"),
        body: [
          bi(
            `JavaScript evaluates expressions by precedence: grouping (), member access, unary ! and typeof, then * / %, then + -, then comparisons < > <= >=, then equality === !==, then &&, then || and ??, and finally assignment =. When in doubt, add parentheses; they document intent and remove ambiguity.`,
            `تقيّم JavaScript التعبيرات حسب الأسبقية: التجميع () ثم الوصول للأعضاء ثم الأحاديّ ! وtypeof ثم * / % ثم + - ثم المقارنات < > <= >= ثم المساواة === !== ثم && ثم || و?? وأخيراً الإسناد =. وعند الشك أضف أقواساً؛ فهي توضح النية وتزيل الغموض.`,
          ),
          bi(
            `Arithmetic shorthand exists: += adds and assigns, ++ increments, % returns a remainder. Be careful with ++ inside expressions; prefer writing count += 1 on its own line for readability.`,
            `توجد اختصارات حسابية: += تجمع وتسند، و++ تزيد واحداً، و% تعيد الباقي. احذر ++ داخل التعبيرات؛ وفضّل كتابة count += 1 في سطر مستقل للوضوح.`,
          ),
        ],
        code: [{ label: "Predict the result", language: "ts", code: `2 + 3 * 4;          // 14, not 20
(2 + 3) * 4;        // 20
10 % 3;             // 1
2 ** 3;             // 8
"5" === 5;          // false (strict)
"5" == 5;           // true  (avoid)` }],
      },
      {
        id: "logical",
        heading: bi("Logical operators return operands and short-circuit", "العوامل المنطقية تعيد معطيات وتقيّم تقييماً قصيراً"),
        body: [
          bi(
            `&& returns the first falsy operand or the last operand if all are truthy. || returns the first truthy operand or the last operand if all are falsy. This is why isLoading && <Spinner /> renders the spinner only when isLoading is truthy, and why count || 10 returns 10 when count is 0.`,
            `يعيد && أول معطى خاطئ أو آخر معطى إذا كانت كلها صحيحة. ويعيد || أول معطى صحيح أو آخر معطى إذا كانت كلها خاطئة. لهذا يعرض isLoading && <Spinner /> المؤشر فقط عندما تكون isLoading صحيحة، ولهذا يعيد count || 10 القيمة 10 عندما تكون count صفراً.`,
          ),
          bi(
            `?? (nullish coalescing) is safer for defaults: it falls back only when the left side is null or undefined, so 0, "" and false are preserved. Optional chaining ?. stops evaluation and returns undefined when an object is null or undefined: user?.profile?.name.`,
            `إن ?? (الدمج الصامت) أكثر أماناً للقيم الافتراضية: لا يعيد القيمة البديلة إلا عندما يكون الطرف الأيسر null أو undefined، فتبقى 0 و"" وfalse كما هي. ويوقف ?. التقييم ويعيد undefined عندما يكون الكائن null أو undefined: user?.profile?.name.`,
          ),
        ],
        code: [{ label: "Logical values", language: "ts", code: `0 || 10;          // 10
0 ?? 10;          // 0
"" ?? "fallback"; // ""
false || "yes";   // "yes"
true && "next";   // "next"
null && "never";  // null
user?.profile?.name ?? "Guest";
!0;               // true` }],
        callout: { tone: "tip", title: bi("Use ?? for optional data", "استخدم ?? للبيانات الاختيارية"), body: bi("When 0, empty text or false are valid values, use ?? instead of || so those values are not replaced by the fallback.", "عندما تكون 0 أو النص الفارغ أو false قيماً صالحة استخدم ?? بدلاً من || كي لا تستبدلها القيمة البديلة.") },
      },
      {
        id: "branches-loops",
        heading: bi("Branches, switch and loops", "التفرعات وswitch والحلقات"),
        body: [
          bi(
            `Use if/else for a few boolean conditions and guard clauses to return early. Use switch when one value maps to several exact cases, and always end each case with break or return. Use a ternary only for a single simple expression; nested ternaries hurt readability.`,
            `استخدم if/else لشروط منطقية قليلة واستخدم الحرّاس للعودة مبكراً. واستخدم switch عندما تقابل قيمة واحدة عدة حالات محددة، وأنهِ كل حالة بـ break أو return. واستخدم العامل الثلاثي لتعبير بسيط واحد فقط؛ فالعوامل الثلاثية المتداخلة تضر بالقراءة.`,
          ),
          bi(
            `Loops repeat work: for(let i = 0; i < items.length; i++) is index-based; for (const item of items) iterates values directly; while repeats until a condition changes. break exits the loop, continue skips to the next iteration. Never mutate the array length inside a forward loop unless you have a specific reason.`,
            `تكرر الحلقات العمل: for(let i = 0; i < items.length; i++) تعتمد على الفهرس؛ وfor (const item of items) تمر على القيم مباشرة؛ وwhile تكرر حتى يتغير الشرط. يخرج break من الحلقة ويقفز continue للتكرار التالي. لا تعدّل طول المصفوفة داخل حلقة أمامية إلا لسبب محدد.`,
          ),
        ],
        code: [
          { label: "Guard clauses and switch", language: "ts", code: `function priceLabel(total: number | null): string {
  if (total === null) return "No order";
  if (total === 0) return "Free";
  return \`\${total} EGP\`;
}

function statusColor(status: "idle" | "loading" | "error"): string {
  switch (status) {
    case "loading": return "purple";
    case "error": return "red";
    case "idle":
    default: return "gray";
  }
}` },
          { label: "Loops", language: "ts", code: `const totals: number[] = [12, 0, 30];
let paid = 0;
for (const total of totals) {
  if (total === 0) continue;
  paid += total;
}
// paid = 42

for (let i = 0; i < totals.length; i++) {
  if (totals[i] > 20) break;
}
// stops at index 2` },
        ],
      },
    ],
    mentalModel: {
      title: bi("A recipe with if-this-then-that gates", "وصفة ببوابات إذا-حدث-فافعل"),
      body: bi(
        `An expression is a calculation; operators are the instructions inside it. Control flow is a set of railway switches: each condition sends execution down one track, and loops send it around the same track until the condition says stop.`,
        `التعبير عملية حسابية؛ والعوامل تعليمات بداخلها. والتدفق التحكمي مجموعة مفاتيح سكك حديدية: كل شرط يوجّه التنفيذ إلى مسار، وتعيد الحلقات توجيهه حول المسار نفسه حتى يقول الشرط توقف.`,
      ),
    },
    check: {
      prompt: bi("Which expression returns 0 when count is 0?", "أي تعبير يعيد 0 عندما تكون count تساوي 0؟"),
      options: [
        { text: bi("count ?? 10", "count ?? 10"), correct: true, feedback: bi("Correct. ?? falls back only for null or undefined, so 0 is preserved.", "صحيح. لا يعيد ?? البديل إلا لـ null أو undefined، فتبقى 0 كما هي.") },
        { text: bi("count || 10", "count || 10"), feedback: bi("Incorrect. 0 is falsy, so || returns 10.", "غير صحيح. 0 خاطئة منطقياً لذا يعيد || القيمة 10.") },
        { text: bi("count && 10", "count && 10"), feedback: bi("Incorrect. && returns the first falsy operand, which is 0 itself.", "غير صحيح. يعيد && أول معطى خاطئ وهو 0 نفسه.") },
        { text: bi("count + 10", "count + 10"), feedback: bi("Incorrect. That is arithmetic addition and returns 10.", "غير صحيح. هذه إضافة حسابية وتعيد 10.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("Use the expression lab on the right, then write the same checks in Node.js to confirm your intuition.", "استخدم مختبر التعبيرات على اليمين ثم اكتب الفحوص نفسها في Node.js لتأكيد حدسك."),
    steps: [
      { id: "precedence-step", title: bi("Group expressions with precedence in mind", "جمّع التعبيرات مع مراعاة الأسبقية"), goal: bi("Predict then verify arithmetic and comparisons.", "توقّع ثم تحقق من الحساب والمقارنات."), explanation: [bi("Evaluate 2 + 3 * 4 and (2 + 3) * 4. Then try \"5\" === 5 and \"5\" == 5. Explain why strict equality is safer.", "قيّم 2 + 3 * 4 و(2 + 3) * 4. ثم جرّب \"5\" === 5 و\"5\" == 5. واشرح لماذا المساواة الصارمة أكثر أماناً.")], code: [{ label: "Node.js", language: "ts", code: `console.log(2 + 3 * 4);      // 14
console.log((2 + 3) * 4);    // 20
console.log("5" === 5);       // false
console.log("5" == 5);        // true` }], expected: bi("14, 20, false, true.", "14 و20 وfalse وtrue."), verify: bi("Add parentheses where needed so a reader can see your intended grouping.", "أضف أقواساً عند الحاجة ليرى القارئ التجميع المقصود.") },
      { id: "logical-step", title: bi("Compare ||, ?? and optional chaining", "قارن بين || و?? والتسلسل الاختياري"), goal: bi("Choose the correct fallback operator for optional data.", "اختر العامل البديل الصحيح للبيانات الاختيارية."), explanation: [bi("Create an object with count: 0 and user: null. Test count || 10, count ?? 10, user?.profile?.name ?? \"Guest\" and false || true.", "أنشئ كائناً فيه count: 0 وuser: null. اختبر count || 10 وcount ?? 10 وuser?.profile?.name ?? \"Guest\" وfalse || true.")], code: [{ label: "Node.js", language: "ts", code: `const count = 0;
const user: any = null;
console.log(count || 10);                         // 10
console.log(count ?? 10);                         // 0
console.log(user?.profile?.name ?? "Guest");      // "Guest"
console.log(false || true);                      // true` }], expected: bi("10, 0, Guest, true.", "10 و0 وGuest وtrue."), verify: bi("State which operator preserves valid falsy values.", "اذكر أي عامل يحافظ على القيم الخاطئة الصالحة.") },
      { id: "branch-step", title: bi("Write branch and loop logic", "اكتب منطق التفرع والحلقة"), goal: bi("Use guard clauses and an early break correctly.", "استخدم الحرّاس وbreak المبكر بشكل صحيح."), explanation: [bi("Write priceLabel from the concept and sum an array of totals skipping zeros. Then write a loop that stops when a total exceeds 20.", "اكتب priceLabel من المفهوم واجمع مصفوفة مجاميع متجاهلاً الأصفار. ثم اكتب حلقة تتوقف عندما يتجاوز مجموع 20.")], code: [{ label: "Node.js", language: "ts", code: `const totals = [12, 0, 30];
let paid = 0;
for (const t of totals) {
  if (t === 0) continue;
  paid += t;
}
console.log(paid); // 42
for (let i = 0; i < totals.length; i++) {
  if (totals[i] > 20) {
    console.log("stop at", i); // stop at 2
    break;
  }
}` }], expected: bi("Console prints 42 and then “stop at 2”.", "تطبع الطرفية 42 ثم «stop at 2»."), verify: bi("Change the loop condition to <= by mistake and observe the off-by-one risk.", "غيّر شرط الحلقة إلى <= بالخطأ ولاحظ خطر خطأ الحدود.") },
    ],
    finalResult: bi("You can read expressions by precedence, choose between || and ??, and write branches and loops with clear stopping conditions.", "تستطيع قراءة التعبيرات حسب الأسبقية والاختيار بين || و?? وكتابة التفرعات والحلقات بشروط توقف واضحة."),
  },
  pitfalls: {
    intro: bi("Logic bugs rarely crash; they produce the wrong branch or loop count. Watch for these three.", "نادراً ما تتعطل أخطاء المنطق؛ بل تنتج الفرع الخطأ أو عدد التكرارات الخطأ. احترس من هذه الثلاثة."),
    items: [
      { id: "or-default", title: bi("Using || for numeric or boolean defaults", "استخدام || لقيم افتراضية رقمية أو منطقية"), wrong: { label: "Bug", language: "ts", code: `const discount = input.discount || 10;\n// input.discount = 0 becomes 10` }, why: bi("|| treats 0, false and empty string as missing. A legitimate 0 discount or false flag is silently replaced.", "يعامل || القيمة 0 وfalse والنص الفارغ كأنها مفقودة. فيُستبدل خصم 0 الصالح أو راية false بصمت."), error: "A 0% discount is changed to 10%.", fix: { label: "Fix", language: "ts", code: `const discount = input.discount ?? 10;` }, fixExplanation: bi("?? falls back only for null or undefined and keeps 0, false and empty string.", "لا يعيد ?? البديل إلا لـ null أو undefined ويحافظ على 0 وfalse والنص الفارغ.") },
      { id: "switch-break", title: bi("Forgetting break in a switch", "نسيان break في switch"), wrong: { label: "Bug", language: "ts", code: `switch (status) {\n  case "loading":\n    showSpinner();\n  case "error":\n    showError();\n}` }, why: bi("Without break or return, execution falls through into the next case and runs both handlers.", "بدون break أو return ينتقل التنفيذ إلى الحالة التالية وينفّذ المعالجين معاً."), error: 'Both "loading" and "error" handlers run for status "loading".', fix: { label: "Fix", language: "ts", code: `switch (status) {\n  case "loading":\n    showSpinner();\n    break;\n  case "error":\n    showError();\n    break;\n}` }, fixExplanation: bi("End each case with break or return; make the default case explicit.", "أنهِ كل حالة بـ break أو return واجعل الحالة الافتراضية صريحة.") },
      { id: "off-by-one", title: bi("Off-by-one loop bounds", "أخطاء حدود الحلقة بواحد"), wrong: { label: "Bug", language: "ts", code: `for (let i = 0; i <= items.length; i++) {\n  console.log(items[i]); // undefined on last loop\n}` }, why: bi("Array indexes run from 0 to length - 1. Using <= visits length, which is outside the array and yields undefined.", "تمتد فهارس المصفوفة من 0 إلى length - 1. استخدام <= يزور length وهو خارج المصفوفة فيعطي undefined."), error: "Last iteration logs undefined; processing may throw.", fix: { label: "Fix", language: "ts", code: `for (let i = 0; i < items.length; i++) {\n  console.log(items[i]);\n}\n// or simpler:\nfor (const item of items) {\n  console.log(item);\n}` }, fixExplanation: bi("Use < with length and prefer for...of when you do not need the index.", "استخدم < مع length وفضّل for...of عندما لا تحتاج الفهرس.") },
    ],
  },
  practice: {
    intro: bi("Do these in Node.js. They are deliberately small so you can retry until the operators feel obvious.", "أنجزها في Node.js. إنها صغيرة عمداً لتتمكن من إعادتها حتى تصبح العوامل بديهية."),
    tasks: [
      { id: "predict-expressions", kind: "code", title: bi("Predict ten expressions", "توقّع عشرة تعبيرات"), instructions: [bi("Predict the output of these expressions on paper: 2 + 3 * 4, (2 + 3) * 4, 10 % 3, \"5\" === 5, 0 || 10, 0 ?? 10, true && \"yes\", false && \"no\", null?.x ?? \"fallback\", !\"\".", "توقّع مخرجات التعبيرات على الورق: 2 + 3 * 4 و(2 + 3) * 4 و10 % 3 و\"5\" === 5 و0 || 10 و0 ?? 10 وtrue && \"yes\" وfalse && \"no\" وnull?.x ?? \"fallback\" و!\"\"."), bi("Run them and explain any surprise in one sentence.", "شغّلها واشرح أي مفاجأة في جملة واحدة.")], hints: [bi("&& returns the first falsy value or the last value.", "يعيد && أول قيمة خاطئة أو آخر قيمة."), bi("?? only checks null and undefined, not all falsy values.", "يفحص ?? القيمتين null وundefined فقط لا كل القيم الخاطئة.")], solution: { label: "Expected results", language: "ts", code: `2 + 3 * 4        // 14
(2 + 3) * 4      // 20
10 % 3           // 1
"5" === 5        // false
0 || 10          // 10
0 ?? 10          // 0
true && "yes"    // "yes"
false && "no"    // false (first falsy operand)
null?.x ?? "fallback" // "fallback"
!"".trim()       // false (non-empty string after trim)` }, expected: bi("Ten predicted values followed by actual output and explanations for mismatches.", "عشر قيم متوقعة تليها المخرجات الفعلية وشروح للاختلافات."), verify: bi("Every mismatch has a one-sentence reason named after the operator involved.", "لكل اختلاف سبب من جملة واحدة مذكور فيه العامل المسؤول.") },
      { id: "format-stock", kind: "code", title: bi("Write formatStock with guard clauses", "اكتب formatStock بحرّاس"), instructions: [bi("Implement formatStock(count: number, archived: boolean): string. Return \"Archived\" when archived is true, \"Out of stock\" when count is 0, \"Low stock\" when count is 1-3, and count + \" in stock\" otherwise.", "نفّذ formatStock(count: number, archived: boolean): string. أعِد \"Archived\" عندما archived صحيحة و\"Out of stock\" عندما count تساوي 0 و\"Low stock\" عندما count من 1 إلى 3 وcount + \" in stock\" فيما عدا ذلك."), bi("Test the four cases and add one extra case with a negative number; decide whether to return \"Invalid count\".", "اختبر الحالات الأربع وأضف حالة إضافية برقم سالب؛ وقرّر إعادة \"Invalid count\".")], hints: [bi("Use early returns for archived and invalid counts before the rest of the logic.", "استخدم عوائد مبكرة لـ archived والأعداد غير الصالحة قبل بقية المنطق."), bi("Use if/else if for ranges; a switch is clearer for exact values.", "استخدم if/else if للمجالات؛ وswitch أوضح للقيم المحددة.")], solution: { label: "Reference implementation", language: "ts", code: `function formatStock(count: number, archived: boolean): string {
  if (!Number.isFinite(count) || count < 0) return "Invalid count";
  if (archived) return "Archived";
  if (count === 0) return "Out of stock";
  if (count <= 3) return "Low stock";
  return \`\${count} in stock\`;
}

console.log(formatStock(0, false));  // Out of stock
console.log(formatStock(2, false));  // Low stock
console.log(formatStock(8, false));  // 8 in stock
console.log(formatStock(8, true));   // Archived
console.log(formatStock(-1, false)); // Invalid count` }, expected: bi("Five correct strings for the cases.", "خمس سلاسل صحيحة للحالات."), verify: bi("Test boundaries 0, 1, 3 and 4 specifically.", "اختبر الحدود 0 و1 و3 و4 تحديداً.") },
    ],
    rubricIntro: bi("Tick the rubric after you have run the code and documented at least one corrected prediction.", "حدّد معايير بعد تشغيل الكود وتوثيق توقع مصحح واحد على الأقل."),
  },
  review: {
    quiz: [
      { id: "quiz-precedence", kind: "output-prediction", prompt: bi("What does 2 + 3 * 4 evaluate to?", "ما نتيجة 2 + 3 * 4؟"), options: [{ text: bi("14", "14"), correct: true, feedback: bi("Correct. * runs before +, so 2 + 12 = 14.", "صحيح. تعمل * قبل + لذا 2 + 12 = 14.") }, { text: bi("20", "20"), feedback: bi("Incorrect. 20 would require parentheses: (2 + 3) * 4.", "غير صحيح. القيمة 20 تتطلب أقواساً: (2 + 3) * 4.") }, { text: bi("24", "24"), feedback: bi("Incorrect. 24 would be 2 * 3 * 4, which does not match operator precedence.", "غير صحيح. 24 هي 2 * 3 * 4 ولا تطابق الأسبقية.") }, { text: bi('"234"', '"234"'), feedback: bi("Incorrect. All operands are numbers, so this is numeric arithmetic.", "غير صحيح. كل المعطيات أرقام لذا فهذه عملية حسابية رقمية.") }] },
      { id: "quiz-nullish", kind: "mcq", prompt: bi("Which operator returns the fallback only for null or undefined?", "أي عامل يعيد القيمة البديلة فقط لـ null أو undefined؟"), options: [{ text: bi("??", "??"), correct: true, feedback: bi("Correct. Nullish coalescing ignores 0, false and empty strings.", "صحيح. يتجاهل الدمج الصامت 0 وfalse والنصوص الفارغة.") }, { text: bi("||", "||"), feedback: bi("Incorrect. || also falls back for 0, false, NaN and empty strings.", "غير صحيح. يعيد || البديل أيضاً لـ 0 وfalse وNaN والنصوص الفارغة.") }, { text: bi("&&", "&&"), feedback: bi("Incorrect. && returns the first falsy operand without supplying a default.", "غير صحيح. يعيد && أول معطى خاطئ دون توفير بديل.") }, { text: bi("?.", "?."), feedback: bi("Incorrect. ?. safely accesses properties and returns undefined; it does not choose a fallback.", "غير صحيح. يصل ?. للخصائص بأمان ويعيد undefined ولا يختار بديلاً.") }] },
      { id: "quiz-loop", kind: "code-reading", prompt: bi("What does this loop print?", "ماذا تطبع هذه الحلقة؟"), code: { label: "Console", language: "ts", code: `for (let i = 0; i < 4; i++) {\n  if (i === 1) continue;\n  if (i === 3) break;\n  console.log(i);\n}` }, options: [{ text: bi("0 then 2", "0 ثم 2"), correct: true, feedback: bi("Correct. 1 is skipped with continue and 3 stops the loop with break.", "صحيح. يُتخطى 1 بـ continue ويوقف 3 الحلقة بـ break.") }, { text: bi("0, 1, 2", "0 و1 و2"), feedback: bi("Incorrect. continue skips 1.", "غير صحيح. يتخطى continue القيمة 1.") }, { text: bi("0, 2, 3", "0 و2 و3"), feedback: bi("Incorrect. break stops before 3 is printed.", "غير صحيح. يوقف break قبل طباعة 3.") }, { text: bi("Nothing", "لا شيء"), feedback: bi("Incorrect. i = 0 is neither skipped nor stopped.", "غير صحيح. i = 0 لا يُتخطى ولا يوقف الحلقة.") }] },
    ],
    interview: [
      { question: bi("What is short-circuit evaluation and why does it matter for React Native rendering?", "ما هو التقييم القصير ولماذا يهم في عرض React Native؟"), answer: bi("Logical operators stop evaluating as soon as the result is known: && stops at the first falsy operand and || stops at the first truthy one. In React Native, isLoading && <Spinner /> uses this to render the spinner only when the condition is truthy. Because the left operand is also returned, 0 && <Text> renders the number 0 instead of nothing — a common bug that needs count > 0 && ... or a ternary.", "تتوقف العوامل المنطقية عن التقييم بمجرد معرفة النتيجة: يتوقف && عند أول معطى خاطئ ويتوقف || عند أول معطى صحيح. في React Native يستخدم isLoading && <Spinner /> ذلك لعرض المؤشر فقط عندما يكون الشرط صحيحاً. ولأن المعطى الأيسر يُعاد أيضاً فإن 0 && <Text> يعرض الرقم 0 بدلاً من لا شيء — وهو خطأ شائع يحتاج count > 0 && ... أو عاملاً ثلاثياً.") },
      { question: bi("When would you choose switch instead of if/else, and what must you not forget?", "متى تختار switch بدلاً من if/else وما الذي يجب ألا تنساه؟"), answer: bi("Use switch when a single value is compared against several exact cases, such as a status string or reducer action. Use if/else for ranges, combined conditions and guard clauses. Every switch case must end with break or return; otherwise execution falls through into the next case and runs unintended code.", "استخدم switch عندما تُقارن قيمة واحدة بعدة حالات محددة مثل نص حالة أو إجراء مخفّض. واستخدم if/else للمجالات والشروط المركبة والحرّاس. ويجب أن تنتهي كل حالة في switch بـ break أو return؛ وإلا انتقل التنفيذ إلى الحالة التالية ونفّذ كوداً غير مقصود.") },
    ],
    summary: [
      bi("Precedence orders operators; parentheses document grouping.", "ترتّب الأسبقية العوامل؛ والأقواس توضح التجميع."),
      bi("&& and || return operands and short-circuit; ?? falls back only for null/undefined and ?. safely accesses optional properties.", "يعيد && و|| معطيات ويقيّمان تقييماً قصيراً؛ ويعيد ?? البديل لـ null/undefined فقط ويصل ?. للخصائص الاختيارية بأمان."),
      bi("Use guard clauses and if/else for conditions, switch with break/return for exact cases, and loops with correct bounds (< length).", "استخدم الحرّاس وif/else للشروط وswitch مع break/return للحالات المحددة والحلقات بحدود صحيحة (< length)."),
    ],
    mastery: [
      bi("I can evaluate arithmetic, comparison and logical expressions using precedence.", "أستطيع تقييم التعبيرات الحسابية والمقارنة والمنطقية بالأسبقية."),
      bi("I can explain the difference between ||, &&, ?? and ?..", "أستطيع شرح الفرق بين || و&& و?? و?.."),
      bi("I wrote a branching function with guard clauses and tested all cases.", "كتبت دالة متفرعة بحرّاس واختبرت كل الحالات."),
      bi("I can choose between if/else, switch and loops for a given task.", "أستطيع الاختيار بين if/else وswitch والحلقات لمهمة معينة."),
    ],
  },
};
