import { course } from "./course";
import {
  customBetter,
  generatedBetter,
  practiceFunctionName,
} from "./practiceBetter";

export type PracticeTask = {
  prompt: string;
  arabicPrompt?: string;
  starter: string;
  /** Program appended after the learner's code. It should log JSON.stringify(...). */
  test: string;
  /** Expected final console.log line. */
  expected: string;
  solution: string;
  /** Cleaner typed version shown automatically after a correct answer. */
  better?: string;
  /** Why the better version is preferable. */
  why?: string;
};

const custom: Record<number, PracticeTask> = {
  1: {
    prompt: "Change quantity so the total is 30. Keep price as a const.",
    starter: "const price = 10;\nlet quantity = 2;",
    test: "console.log(JSON.stringify(price * quantity));",
    expected: "30",
    solution: "const price = 10;\nlet quantity = 3;",
  },
  2: {
    prompt: "Fix double(n) so it returns twice the number.",
    starter: "function double(n) {\n  return n;\n}",
    test: "console.log(JSON.stringify(double(4)));",
    expected: "8",
    solution: "function double(n) {\n  return n * 2;\n}",
  },
  3: {
    prompt: "Fix lastCity(cities) so it returns the last city.",
    starter: 'const cities = ["Cairo", "Riyadh", "Dubai"];\nfunction lastCity(list) {\n  return list[0];\n}',
    test: "console.log(JSON.stringify(lastCity(cities)));",
    expected: '"Dubai"',
    solution: 'const cities = ["Cairo", "Riyadh", "Dubai"];\nfunction lastCity(list) {\n  return list[list.length - 1];\n}',
  },
  4: {
    prompt: "Fix getCity(user) so it reads the city property with dot notation.",
    starter: 'const user = {name: "Omar", city: "Cairo", age: 24};\nfunction getCity(person) {\n  return person.name;\n}',
    test: "console.log(JSON.stringify(getCity(user)));",
    expected: '"Cairo"',
    solution: 'const user = {name: "Omar", city: "Cairo", age: 24};\nfunction getCity(person) {\n  return person.city;\n}',
  },
  5: {
    prompt: "Fix evenOnly(list) so it uses filter to keep only even numbers.",
    starter: "const nums = [1, 2, 3, 4];\nfunction evenOnly(list) {\n  return list.map(n => n % 2 === 0);\n}",
    test: "console.log(JSON.stringify(evenOnly(nums)));",
    expected: "[2,4]",
    solution: "const nums = [1, 2, 3, 4];\nfunction evenOnly(list) {\n  return list.filter(n => n % 2 === 0);\n}",
  },
  6: {
    prompt: "Make load() await a Promise that resolves to 'Done', then return the resolved value.",
    starter: 'async function load() {\n  return "TODO";\n}',
    test: '(async () => {\n  const value = await load();\n  console.log(JSON.stringify(value));\n})();',
    expected: '"Done"',
    solution: 'async function load() {\n  const value = await new Promise(resolve => setTimeout(() => resolve("Done"), 50));\n  return value;\n}',
  },
  7: {
    prompt: "Fix the value so age is an actual number, not text.",
    starter: 'const age: number = "24" as any;',
    test: "console.log(JSON.stringify(typeof age));",
    expected: '"number"',
    solution: "const age: number = 24;",
  },
  8: {
    prompt: "Make Greeting return 'Hello ' plus the name it receives.",
    starter: 'function Greeting(name:string) {\n  return "Hello";\n}',
    test: 'console.log(JSON.stringify(Greeting("Omar")));',
    expected: '"Hello Omar"',
    solution: 'function Greeting(name:string) {\n  return "Hello " + name;\n}',
  },
  9: {
    prompt: "Fix Hello so it greets the name passed in the props object.",
    starter: 'function Hello(props:{name:string}) {\n  return "Hello " + "Guest";\n}',
    test: 'console.log(JSON.stringify(Hello({name:"Sara"})));',
    expected: '"Hello Sara"',
    solution: 'function Hello(props:{name:string}) {\n  return "Hello " + props.name;\n}',
  },
  10: {
    prompt: "Fix bump(count) so each call increases the count by one, then build two updates from 0.",
    starter: "function bump(count:number) {\n  return count;\n}\nconst result = [bump(0), bump(bump(0))];",
    test: "console.log(JSON.stringify(result));",
    expected: "[1,2]",
    solution: "function bump(count:number) {\n  return count + 1;\n}\nconst result = [bump(0), bump(bump(0))];",
  },
  11: {
    prompt: "Fix changed(prev, next) so an effect reruns only when the previous value differs from the next.",
    starter: "function changed(prev:number, next:number) {\n  return true;\n}",
    test: "console.log(JSON.stringify([changed(1, 1), changed(1, 2)]));",
    expected: "[false,true]",
    solution: "function changed(prev:number, next:number) {\n  return !Object.is(prev, next);\n}",
  },
  12: {
    prompt: "Make safeText(label) return a non-empty Text label or 'Untitled' when the label is blank.",
    starter: "function safeText(label:string) {\n  return label;\n}",
    test: 'console.log(JSON.stringify([safeText("Hello"), safeText("   ")]));',
    expected: '["Hello","Untitled"]',
    solution: "function safeText(label:string) {\n  return label.trim() ? label : 'Untitled';\n}",
  },
  13: {
    prompt: "Fix onType(current, next) so a controlled TextInput replaces its value with the new text.",
    starter: "function onType(current:string, next:string) {\n  return current;\n}",
    test: 'console.log(JSON.stringify(onType("Hel", "Hello")));',
    expected: '"Hello"',
    solution: "function onType(current:string, next:string) {\n  return next;\n}",
  },
  14: {
    prompt: "Fix toggle(on) so pressing the button flips the boolean.",
    starter: "function toggle(on:boolean) {\n  return on;\n}",
    test: "console.log(JSON.stringify([toggle(false), toggle(true)]));",
    expected: "[true,false]",
    solution: "function toggle(on:boolean) {\n  return !on;\n}",
  },
  15: {
    prompt: "Fix keyFor(task) so FlatList receives a stable unique key built from the task id.",
    starter: "function keyFor(task:{id:number,title:string}) {\n  return 'row';\n}",
    test: 'console.log(JSON.stringify(keyFor({id:7,title:"Read"})));',
    expected: '"task-7"',
    solution: "function keyFor(task:{id:number,title:string}) {\n  return 'task-' + task.id;\n}",
  },
  16: {
    prompt: "Fix isRow(direction) so it reports true when flexDirection is row.",
    starter: "function isRow(direction:string) {\n  return false;\n}",
    test: 'console.log(JSON.stringify([isRow("row"), isRow("column")]));',
    expected: "[true,false]",
    solution: "function isRow(direction:string) {\n  return direction === 'row';\n}",
  },
  17: {
    prompt: "Fix boxWidth(label, padding) so padding on both sides is included in the total width.",
    starter: "function boxWidth(label:string, padding:number) {\n  return label.length;\n}",
    test: 'console.log(JSON.stringify(boxWidth("Text", 16)));',
    expected: "36",
    solution: "function boxWidth(label:string, padding:number) {\n  return label.length + padding * 2;\n}",
  },
  18: {
    prompt: "Fix circleRadius(side) so an 80 by 80 square becomes a circle.",
    starter: "function circleRadius(side:number) {\n  return side;\n}",
    test: "console.log(JSON.stringify(circleRadius(80)));",
    expected: "40",
    solution: "function circleRadius(side:number) {\n  return side / 2;\n}",
  },
  19: {
    prompt: "Make load() await fetch, check response.ok, and return the status code.",
    starter: "async function load() {\n  return 0;\n}",
    test: '(async () => {\n  const value = await load();\n  console.log(JSON.stringify(value));\n})();',
    expected: "200",
    solution: 'async function load() {\n  const response = await fetch("https://example.org/status");\n  if (!response.ok) throw Error("Request failed");\n  return response.status;\n}',
  },
  20: {
    prompt: "Fix screenState so it returns loading, error, empty or list in the right priority.",
    starter: 'function screenState(state:{loading:boolean,error:boolean,count:number}) {\n  return "list";\n}',
    test: 'console.log(JSON.stringify([\n  screenState({loading:true,error:false,count:0}),\n  screenState({loading:false,error:true,count:0}),\n  screenState({loading:false,error:false,count:0}),\n  screenState({loading:false,error:false,count:3}),\n]));',
    expected: '["loading","error","empty","list"]',
    solution: 'function screenState(state:{loading:boolean,error:boolean,count:number}) {\n  if (state.loading) return "loading";\n  if (state.error) return "error";\n  if (state.count === 0) return "empty";\n  return "list";\n}',
  },
  21: {
    prompt: "Fix sumTo(n) so it adds every number from 1 through n using a loop.",
    starter: "function sumTo(n:number) {\n  return 0;\n}",
    test: "console.log(JSON.stringify(sumTo(4)));",
    expected: "10",
    solution: "function sumTo(n:number) {\n  let sum = 0;\n  for (let i = 1; i <= n; i++) sum += i;\n  return sum;\n}",
  },
  22: {
    prompt: "Fix back(stack) so Back removes the top screen but never removes the root screen.",
    starter: "function back(stack:string[]) {\n  return [];\n}",
    test: 'console.log(JSON.stringify([back(["Home","Details"]), back(["Home"])]));',
    expected: '[["Home"],["Home"]]',
    solution: "function back(stack:string[]) {\n  return stack.length > 1 ? stack.slice(0, -1) : stack;\n}",
  },
  23: {
    prompt: "Fix save(value) so it returns the JSON string that local storage should keep.",
    starter: "function save(value:string[]) {\n  return value;\n}",
    test: 'console.log(JSON.stringify(save(["Read"])));',
    expected: '"[\\"Read\\"]"',
    solution: "function save(value:string[]) {\n  return JSON.stringify(value);\n}",
  },
  24: {
    prompt: "Fix formatAmount(amount) so the UI receives a currency label like '25 EGP'.",
    starter: "function formatAmount(amount:number) {\n  return String(amount);\n}",
    test: "console.log(JSON.stringify(formatAmount(25)));",
    expected: '"25 EGP"',
    solution: "function formatAmount(amount:number) {\n  return amount + ' EGP';\n}",
  },
};

const practicePrompts = [
  (r: (typeof course)[number], fn: string, example: string) =>
    `${r.name}: ${r.intro} Write ${fn}(x) so every hidden input returns the expected value (for example, ${example}).`,
  (r: (typeof course)[number], fn: string, example: string) =>
    `Practice ${r.name.toLowerCase()}: ${r.explain} Complete ${fn}(x) so ${example} and every other case passes.`,
  (r: (typeof course)[number], fn: string, example: string) =>
    `A screen needs this helper. ${r.intro} Implement ${fn}(x); the first check is ${example}.`,
  (r: (typeof course)[number], fn: string, example: string) =>
    `Code drill — ${r.name}: ${r.explain} Fix ${fn}(x) and make ${example} correct.`,
  (r: (typeof course)[number], fn: string, example: string) =>
    `Build ${fn}(x) for this lesson. ${r.intro} Start with ${example}; all hidden cases must pass.`,
  (r: (typeof course)[number], fn: string, example: string) =>
    `Apply the idea behind “${r.name}”. ${r.explain} Finish ${fn}(x) so ${example} is correct.`,
  (r: (typeof course)[number], fn: string, example: string) =>
    `Your turn: ${r.intro} Make ${fn}(x) return the right result for ${example} and every other hidden input.`,
  (r: (typeof course)[number], fn: string, example: string) =>
    `Refactor ${fn}(x) to match “${r.name}”. ${r.explain} Verify it with ${example} first.`,
];

const starterNotes = [
  "// TODO: replace this placeholder with the lesson logic",
  "// TODO: edit this function so every hidden case passes",
  "// Starter: rewrite the body using this lesson's rule",
  "// TODO: implement the computed result and remove this placeholder",
];

function generated(row: (typeof course)[number]): PracticeTask {
  const c = row.cases[0];
  const inputs = row.cases.map((x) => x.input);
  const expectedValues = row.cases.map((x) => JSON.parse(x.output));
  const fn = practiceFunctionName(row.name);
  const variant = row.id - 25;
  const example = `x = ${c.input} → ${c.output}`;
  const feedback = generatedBetter(row);
  return {
    prompt: practicePrompts[variant % practicePrompts.length](row, fn, example),
    starter: `function ${fn}(x) {\n  ${starterNotes[variant % starterNotes.length]}\n  return x;\n}`,
    test: `const __inputs = [${inputs.join(", ")}];\nconsole.log(JSON.stringify(__inputs.map(x => { const v = ${fn}(x); return v === undefined ? null : v; })));`,
    expected: JSON.stringify(expectedValues),
    solution: `const ${fn} = ${row.expression};`,
    better: feedback.better,
    why: feedback.why,
  };
}

export const practiceTasks: Record<number, PracticeTask> = { ...custom };
for (const [id, feedback] of Object.entries(customBetter)) {
  const task = practiceTasks[+id];
  if (task) Object.assign(task, feedback);
}

const promptsAr: Record<number, string> = {
  1: "غيّر quantity عشان الإجمالي يبقى 30 مع الحفاظ على price كـconst.",
  2: "صلّح double(n) عشان ترجع ضعف الرقم.",
  3: "صلّح lastCity(cities) عشان ترجع آخر مدينة.",
  4: "صلّح getCity(user) عشان تقرأ خاصية city بالنقطة.",
  5: "صلّح evenOnly(list) عشان تستخدم filter وتحتفظ بالأرقام الزوجية بس.",
  6: "خلّي load() تستنى Promise يحل للنص 'Done' وترجع القيمة الناتجة.",
  7: "صلّح القيمة عشان age يبقى رقم فعلي مش نص.",
  8: "خلّي Greeting ترجع 'Hello ' زائد الاسم اللي بتستقبله.",
  9: "صلّح Hello عشان تحيي الاسم المبعوت في كائن props.",
  10: "صلّح bump(count) عشان كل نداء يزوّد العداد بواحد، وبعدين اعمل تحديثين من 0.",
  11: "صلّح changed(prev, next) عشان الـeffect يعيد التشغيل بس لما القيمة السابقة تختلف عن الجديدة.",
  12: "خلّي safeText(label) ترجع تسمية نصية غير فاضية أو 'Untitled' لو التسمية فاضية.",
  13: "صلّح onType(current, next) عشان TextInput المتحكم فيه يستبدل قيمته بالنص الجديد.",
  14: "صلّح toggle(on) عشان الضغط على الزر يقلب القيمة المنطقية.",
  15: "صلّح keyFor(task) عشان FlatList تاخد مفتاح ثابت وفريد مبني على id المهمة.",
  16: "صلّح isRow(direction) عشان ترجع true لما flexDirection تكون row.",
  17: "صلّح boxWidth(label, padding) عشان الـpadding على الجانبين يتحسب في العرض الكلي.",
  18: "صلّح circleRadius(side) عشان مربع 80×80 يبقى دايرة.",
  19: "خلّي load() تستنى fetch وتفحص response.ok وترجع كود الحالة.",
  20: "صلّح screenState عشان ترجع loading أو error أو empty أو list بالترتيب الصحيح.",
  21: "صلّح sumTo(n) عشان تجمع كل الأرقام من 1 لـn باستخدام حلقة.",
  22: "صلّح back(stack) عشان الرجوع يشيل أعلى شاشة من غير ما يشيل شاشة الجذر.",
  23: "صلّح save(value) عشان ترجع نص JSON اللي المفروض يتخزن في التخزين المحلي.",
  24: "صلّح formatAmount(amount) عشان الواجهة تستقبل تسمية عملة زي '25 EGP'.",
};

for (const [id, arabicPrompt] of Object.entries(promptsAr))
  practiceTasks[+id].arabicPrompt = arabicPrompt;

for (const row of course) {
  const fn = practiceFunctionName(row.name);
  practiceTasks[row.id] = {
    ...generated(row),
    arabicPrompt: `اكتب الدالة ${fn}(x) لهذا الدرس: ${row.ar} مثال: ${fn}(${row.cases[0].input}) يجب أن يعيد ${row.cases[0].output}. يجب أن تعمل مع كل حالات الدرس.`,
  };
}

export function taskPassed(task: PracticeTask, logs: string[]) {
  return logs.length > 0 && logs[logs.length - 1] === task.expected;
}
