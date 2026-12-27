import type { PracticeTask } from "./practice";
// The worker executes both ordinary and promise-returning solutions.
// These supplemental drills are independent of the evidence checklist.
type Exercise = [string, string, string, unknown[], unknown[]];
const drills: Record<string, Exercise> = {
  "m02-v3-01": [
    "Convert the quantity string to a number and add one.",
    "x",
    "return Number(x)+1",
    ["0", "02", "-3"],
    [1, 3, -2],
  ],
  "m02-v3-02": [
    "Return free shipping at 50 or more, otherwise return 5.",
    "x",
    "return x>=50 ? 0 : 5",
    [49, 50, 80],
    [5, 0, 0],
  ],
  "m02-l39": [
    "Default a missing quantity to 1. Preserve zero.",
    "x",
    "return x ?? 1",
    [0, null, 4],
    [0, 1, 4],
  ],
  "m02-l35": [
    "Use a local variable to apply a 10 point bonus only to positive scores.",
    "x",
    "let score=x; if(x>0){const bonus=10; score+=bonus} return score",
    [0, -1, 3],
    [0, -1, 13],
  ],
  "m02-l36": [
    "Double each price with a map callback.",
    "x",
    "return x.map(n=>n*2)",
    [[], [2, 3], [0]],
    [[], [4, 6], [0]],
  ],
  "m02-l37": [
    "Create a copy of the input with done set to true. Inputs are frozen.",
    "x",
    "return {...x, done:true}",
    [{ id: 1, done: false }, { id: 2 }],
    [
      { id: 1, done: true },
      { id: 2, done: true },
    ],
  ],
  "m02-l34": [
    "Destructure the city, defaulting to Cairo when absent.",
    "x",
    "const {city='Cairo'}=x; return city",
    [{}, { city: "Tanta" }],
    ["Cairo", "Tanta"],
  ],
  "m02-v3-03": [
    "Copy all elements after the first using rest syntax.",
    "x",
    "const [, ...rest]=x; return rest",
    [[1, 2, 3], [], [1]],
    [[2, 3], [], []],
  ],
  "m02-l38": [
    "Read the named export title from a simulated module namespace, falling back to its default export.",
    "x",
    "return x.title ?? x.default",
    [{ title: "Lab", default: "Home" }, { default: "Home" }],
    ["Lab", "Home"],
  ],
  "m02-l41": [
    "Parse JSON and return the name, or null if it is missing.",
    "x",
    "return JSON.parse(x)?.name ?? null",
    ['{"name":"Ali"}', "{}", "null"],
    ["Ali", null, null],
  ],
  "m02-l40": [
    "Resolve a promise to the input plus one using then.",
    "x",
    "return Promise.resolve(x).then(n=>n+1)",
    [1, 4, -1],
    [2, 5, 0],
  ],
  "m02-l33": [
    "Resolve each price plus 2 concurrently and return the ordered results with Promise.all.",
    "x",
    "return Promise.all(x.map(n=>Promise.resolve(n+2)))",
    [[3, 1], [], [-2]],
    [[5, 3], [], [0]],
  ],
  "m02-l32": [
    "Parse the JSON string. Return null on invalid input.",
    "x",
    "try{return JSON.parse(x)}catch{return null}",
    ["bad", "0", "[1]"],
    [null, 0, [1]],
  ],
  "m02-v3-04": [
    "Deduplicate the IDs while keeping the order of first appearance.",
    "x",
    "return [...new Set(x)]",
    [[3, 2, 3], [], [1, 1]],
    [[3, 2], [], [1]],
  ],
  "m02-v3-05": [
    "Return the UTC day as YYYY-MM-DD from an ISO timestamp.",
    "x",
    "return new Date(x).toISOString().slice(0,10)",
    ["2026-01-01T01:00:00+02:00", "2026-03-04T00:00:00Z"],
    ["2025-12-31", "2026-03-04"],
  ],
  "m02-v3-06": [
    "Resolve to null when a simulated job was cancelled, otherwise resolve its value.",
    "x",
    "return Promise.resolve(x.cancelled?null:x.value)",
    [
      { cancelled: true, value: 3 },
      { cancelled: false, value: 0 },
    ],
    [null, 0],
  ],
  "m02-v5-01": [
    "Check for duplicate IDs in a single pass using a Set.",
    "x",
    "return new Set(x).size!==x.length",
    [[1, 3, 1], [], [1, 2]],
    [true, false, false],
  ],
  "m02-v5-02": [
    "Return the next FIFO queue item without changing the queue. Use null for an empty queue.",
    "x",
    "return x[0]??null",
    [[3, 1], [], [0]],
    [3, null, 0],
  ],
  "m03-l13": [
    "Return a label in the form ID - title for the typed task.",
    "x: {id:number;title:string}",
    "return x.id+' - '+x.title",
    [
      { id: 1, title: "Fix" },
      { id: 3, title: "Read" },
    ],
    ["1 - Fix", "3 - Read"],
  ],
  "m03-l10": [
    "Return an optional nickname if supplied, otherwise return the name.",
    "x: {name:string;nickname?:string}",
    "return x.nickname??x.name",
    [{ name: "Ali" }, { name: "Yara", nickname: "Y" }],
    ["Ali", "Y"],
  ],
  "m03-l15": [
    "Narrow an unknown input to a string and trim it. Return an empty string otherwise.",
    "x:unknown",
    "return typeof x==='string'?x.trim():''",
    [" Hi ", 7, null],
    ["Hi", "", ""],
  ],
  "m03-l11": [
    "Implement a generic last-element helper. Return null for an empty array.",
    "x: T[]",
    "return x.length?x[x.length-1]:null",
    [[1, 2], ["cat"], []],
    [2, "cat", null],
  ],
  "m03-l12": [
    "Return the IDs from a typed response envelope.",
    "x:{data:{id:number}[]}",
    "return x.data.map(item=>item.id)",
    [{ data: [] }, { data: [{ id: 4 }, { id: 6 }] }],
    [[], [4, 6]],
  ],
  "m03-l14": [
    "Return a new object containing only id and name. Do not leak other properties.",
    "x:Readonly<{id:number;name:string;token?:string}>",
    "return {id:x.id,name:x.name}",
    [
      { id: 3, name: "A", token: "test" },
      { id: 4, name: "B" },
    ],
    [
      { id: 3, name: "A" },
      { id: 4, name: "B" },
    ],
  ],
  "m03-l16": [
    "Narrow the union and return the value on success or the message on failure.",
    "x:{ok:true;value:number}|{ok:false;message:string}",
    "return x.ok?x.value:x.message",
    [
      { ok: true, value: 0 },
      { ok: false, message: "Offline" },
    ],
    [0, "Offline"],
  ],
  "m03-v3-01": [
    "Return the structural field name in uppercase.",
    "x:{name:string}",
    "return x.name.toUpperCase()",
    [{ name: "a", id: 2 }, { name: "lab" }],
    ["A", "LAB"],
  ],
  "m03-v3-02": [
    "Combine both parts of an intersection as id:name.",
    "x:{id:number}&{name:string}",
    "return x.id+':'+x.name",
    [
      { id: 0, name: "A" },
      { id: 9, name: "B" },
    ],
    ["0:A", "9:B"],
  ],
  "m03-v3-03": [
    "Check whether an unknown non-null object has a numeric id property.",
    "x:unknown",
    "return typeof x==='object' && x!==null && 'id' in x && typeof x.id==='number'",
    [null, { id: 2 }, { id: "2" }, {}],
    [false, true, false, false],
  ],
};
export const extraPractice: Record<string, PracticeTask> = Object.fromEntries(
  Object.entries(drills).map(([id, [prompt, param, body, inputs, outputs]]) => {
    const signature =
      "function solve" + (id === "m03-l11" ? "<T>" : "") + "(" + param + ")";
    return [
      id,
      {
        prompt:
          prompt +
          (id.startsWith("m03")
            ? " The runner checks runtime output only."
            : ""),
        starter: signature + " {\n  // Write your solution here\n}",
        solution: signature + " {\n  " + body + ";\n}",
        test:
          "Promise.all(" +
          JSON.stringify(inputs) +
          ".map(value=>solve(Object.freeze(value)))).then(values=>console.log(JSON.stringify(values)))",
        expected: JSON.stringify(outputs),
      },
    ];
  }),
);

export const extraPracticeInputs = Object.fromEntries(Object.entries(drills).map(([id,drill])=>[id,drill[3]]));
