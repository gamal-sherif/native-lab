import { projects } from "./catalog";
import { sourceFor } from "./snippets";
export type StudyFile = { path: string; role: string; code: string };
const names = ["Todo", "Weather", "Login", "Notes", "Movies", "Chat"];
export function projectFiles(p: number): StudyFile[] {
  const screen = names[p] + "Screen";
  let code = sourceFor(p, projects[p].steps.length - 1).replace(
    "function App()",
    "function " + screen + "()",
  );
  const files: StudyFile[] = [];
  const add = (path: string, role: string, code: string) =>
    files.push({ path, role, code });
  function extract(
    pattern: RegExp,
    path: string,
    role: string,
    imports: string,
    from: string,
  ) {
    const part = code.match(pattern);
    if (!part) throw Error("Missing " + path);
    add(path, role, imports + "export " + part[0].trim() + "\n");
    code = code.replace(part[0], "");
    code = from + "\n" + code;
  }
  if (p === 0) {
    extract(
      /type Task = \{[^\n]+\};/,
      "types/task.ts",
      "Shared task data type",
      "",
      "import type { Task } from '../types/task';",
    );
    add(
      "utils/filterTasks.ts",
      "Pure list filtering",
      "import type { Task } from '../types/task';\nexport function filterTasks(tasks: Task[], filter: string) {\n  return tasks.filter(t => filter === 'All' || t.done === (filter === 'Done'));\n}\n",
    );
    code =
      "import { filterTasks } from '../utils/filterTasks';\n" +
      code.replace(
        "tasks.filter(t => filter === 'All' || t.done === (filter === 'Done'))",
        "filterTasks(tasks, filter)",
      );
  } else if (p === 1) {
    extract(
      /function Card\([\s\S]*?\n\}/,
      "components/WeatherCard.tsx",
      "Reusable weather display",
      "import React from 'react';\nimport { Text } from 'react-native';\n",
      "import { Card } from '../components/WeatherCard';",
    );
    extract(
      /const forecast: Record<string, number> = [^\n]+;/,
      "data/forecast.ts",
      "Local sample forecast",
      "",
      "import { forecast } from '../data/forecast';",
    );
  } else if (p === 2) {
    add(
      "services/demoAuth.ts",
      "Pure validation and fictional sign-in",
      "export function validPin(user: string, pin: string) {\n  return user.trim().length > 0 && /^\\d{4}$/.test(pin);\n}\nexport function demoSignIn(user: string, pin: string) {\n  return pin === '2468' ? 'Welcome ' + user.trim() : 'Try again';\n}\n",
    );
    code =
      "import { validPin, demoSignIn } from '../services/demoAuth';\n" +
      code
        .replace(
          "user.trim().length > 0 && /^\\d{4}$/.test(pin)",
          "validPin(user, pin)",
        )
        .replace(
          'pin === "2468" ? "Welcome " + user.trim() : "Try again"',
          "demoSignIn(user, pin)",
        );
  } else if (p === 3) {
    add(
      "types/note.ts",
      "Shared note data type",
      "export type Note = { id: number; text: string };\n",
    );
    add(
      "utils/findNotes.ts",
      "Pure case-insensitive search",
      "import type { Note } from '../types/note';\nexport const findNotes = (notes: Note[], query: string) => notes.filter(a=>a.text.toLowerCase().includes(query.trim().toLowerCase()));\n",
    );
    code =
      "import type { Note } from '../types/note';\nimport { findNotes } from '../utils/findNotes';\n" +
      code
        .replace("{id:number,text:string}[]", "Note[]")
        .replace(
          "notes.filter(a=>a.text.toLowerCase().includes(query.trim().toLowerCase()))",
          "findNotes(notes, query)",
        );
  } else if (p === 4) {
    extract(
      /const catalog = \[[\s\S]*?\];/,
      "data/catalog.ts",
      "Fictional movie catalog",
      "",
      "import { catalog } from '../data/catalog';",
    );
  } else {
    add(
      "services/scriptedReply.ts",
      "Offline reply generator",
      'export const scriptedReply = () => ({ mine: false, text: "Let\'s try a component!" });\n',
    );
    code =
      "import { scriptedReply } from '../services/scriptedReply';\n" +
      code.replace(
        '{mine:false,text:"Let\'s try a component!"}',
        "scriptedReply()",
      );
  }
  return [
    {
      path: "App.tsx",
      role: "Entry point",
      code:
        "import React from 'react';\nimport " +
        screen +
        " from './screens/" +
        screen +
        "';\nexport default function App() { return <" +
        screen +
        " />; }\n",
    },
    {
      path: "screens/" + screen + ".tsx",
      role: "Screen state, actions and rendering",
      code,
    },
    ...files,
  ];
}
