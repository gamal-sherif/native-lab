import { bi, type AuthoredLesson, type Bi, type CodeSample } from "./types";
import { profile, type TerminalId } from "../../engines/terminals";

// Keep the original lesson and assessment identifiers when switching shells.
export function terminalLesson(
  base: AuthoredLesson,
  id: TerminalId,
): AuthoredLesson {
  const s = profile(id),
    ps = id === "powershell";
  const plain = (v: string) => bi(v, v);
  const code = (code: string): CodeSample => ({
    label: s.name,
    language: "text",
    code,
  });
  const folder = '"' + s.folder + '"';
  const create = s.make + " " + folder,
    enter = "cd " + folder;
  const note = "setup-notes.md";
  const write = s.write("Terminal workflow notes", note);
  const open = s.read + " " + note;
  const setup = ['cd "$HOME"', create, enter, s.location, s.list].join("\n");
  const files = [s.create + note, write, open, s.list].join("\n");
  const error = ["node missing-file.js", s.status].join("\n");
  const cwd = s.display("native-lab-projects/mobile-lab");
  const place = bi("Check your current folder", "تحقق من المجلد الحالي");
  const inspect = bi("Write and read a note", "اكتب ملاحظة واقرأها");
  const result = bi("Read a process exit code", "اقرأ رمز خروج العملية");
  const notes = bi(
    "The file contains the words Terminal workflow notes.",
    "يحتوي الملف على النص Terminal workflow notes.",
  );
  const home = bi(
    "Your home folder may have a different username. The simulator uses " +
      s.home +
      ".",
    "قد يختلف اسم المستخدم في مجلدك الرئيسي. يستخدم المحاكي " + s.home + ".",
  );
  const status = bi(
    "Read " +
      s.status +
      " immediately after Node. Zero means success. A nonzero result indicates a problem.",
    "استخدم " +
      s.status +
      " مباشرةً بعد Node. الصفر يعني النجاح والقيمة الأخرى تشير إلى مشكلة.",
  );
  const explain = bi(
    "The terminal is the window. " +
      s.name +
      " is the shell that interprets your commands. Each session has a current folder. Relative paths start there.",
    "الطرفية هي النافذة. يفسّر " +
      s.name +
      " الأوامر التي تكتبها. لكل جلسة مجلد حالي تبدأ منه المسارات النسبية.",
  );
  const path = bi(
    "Use cd to change folders. Two dots mean the parent folder. Use double quotes around paths with spaces. $HOME expands to your home folder.",
    "استخدم cd لتغيير المجلد. تشير النقطتان إلى المجلد الأب. ضع المسار الذي يحتوي على مسافات بين علامتي اقتباس مزدوجتين. يشير $HOME إلى مجلدك الرئيسي.",
  );
  const safe = bi(
    "Use a fresh practice folder. Writing a note replaces the previous contents of that file.",
    "تدرّب في مجلد جديد. تؤدي الكتابة إلى استبدال المحتوى السابق للملف.",
  );
  const missing = bi(
    "Node cannot find the file and returns a nonzero exit code. Read the missing path before trying again.",
    "لا يجد Node الملف ويعيد رمز خروج غير صفري. اقرأ مسار الملف المفقود قبل المحاولة مجدداً.",
  );
  const record = bi(
    "Record the command, location, error and next step",
    "سجّل الأمر والموقع والخطأ والخطوة التالية",
  );
  const done = bi(
    "The path ends in native-lab-projects" + s.sep + "mobile-lab.",
    "ينتهي المسار بـ native-lab-projects" + s.sep + "mobile-lab.",
  );
  const section = (n: number, heading: Bi, body: Bi[], sample: string) => ({
    id: base.concept.sections[n].id,
    heading,
    body,
    code: [code(sample)],
  });
  const step = (
    n: number,
    title: Bi,
    goal: Bi,
    sample: string,
    expected: Bi,
    verify: Bi,
  ) => ({
    id: base.walkthrough.steps[n].id,
    title,
    goal,
    explanation: [goal],
    code: [code(sample)],
    expected,
    verify,
  });
  const pit = (n: number, title: Bi, wrong: string, fix: string, why: Bi) => ({
    id: base.pitfalls.items[n].id,
    title,
    wrong: code(wrong),
    fix: code(fix),
    why,
    fixExplanation: why,
  });
  const options = (texts: Bi[], correct: number, feedback: Bi) =>
    texts.map((text, i) => ({ text, correct: i === correct, feedback }));
  const shellCheck = bi(
    "Which program interprets your commands?",
    "أي برنامج يفسّر أوامرك؟",
  );
  const relative = "cd .." + s.sep + "recipes";
  const second = bi("Build a failure report", "اكتب تقريراً عن الخطأ");
  const practice = bi(
    "Try the simulator first. Repeat the steps in " +
      s.name +
      " on your computer. Node must be installed for the exit-code example.",
    "ابدأ بالمحاكي ثم كرّر الخطوات في " +
      s.name +
      " على جهازك. يتطلب مثال رمز الخروج تثبيت Node.",
  );
  const list = bi(
    "List the folder with " + s.list + ".",
    "اعرض محتويات المجلد باستخدام " + s.list + ".",
  );
  const outcome = bi(
    "Create a workspace and save a note",
    "أنشئ مجلد عمل واحفظ ملاحظة",
  );
  const placePrompt = bi(
    "Which command prints the current folder?",
    "ما الأمر الذي يعرض المجلد الحالي؟",
  );
  return {
    ...base,
    qualityVerified: false,
    overview: {
      ...base.overview,
      hook: bi(
        "Start in " +
          s.name +
          ". Create your first project folder, write a note and investigate a failed command.",
        "ابدأ باستخدام " +
          s.name +
          ". أنشئ مجلد مشروعك الأول واكتب ملاحظة وافحص أمراً فشل.",
      ),
      why: explain,
      prerequisites: [practice],
      objectives: [place, inspect, result],
      outcomes: [outcome, record],
    },
    concept: {
      intro: explain,
      sections: [
        section(0, place, [home, list], s.location + "\n" + s.list),
        section(
          1,
          bi("Navigate from home", "تنقّل من المجلد الرئيسي"),
          [path],
          setup,
        ),
        section(2, inspect, [safe], files),
        section(
          3,
          result,
          [
            status,
            ps
              ? bi(
                  "For a PowerShell cmdlet, inspect $? for True or False. $LASTEXITCODE refers to the last native program.",
                  "يعرض $? نجاح أمر PowerShell أو فشله. يخص $LASTEXITCODE آخر برنامج خارجي.",
                )
              : missing,
          ],
          error,
        ),
      ],
      mentalModel: { title: bi("Working folder", "مجلد العمل"), body: path },
      check: {
        prompt: placePrompt,
        options: options(
          ["mkdir app", s.location, s.list, "cd .."].map(plain),
          1,
          bi(
            "Use " + s.location + " before changing folders.",
            "استخدم " + s.location + " قبل تغيير المجلد.",
          ),
        ),
      },
    },
    walkthrough: {
      intro: practice,
      steps: [
        step(
          0,
          place,
          home,
          s.location,
          bi("An absolute path appears.", "يظهر مسار مطلق."),
          list,
        ),
        step(
          1,
          outcome,
          path,
          setup,
          done,
          bi(
            "Compare the last two folder names with " + cwd + ".",
            "قارن اسمي المجلدين الأخيرين مع " + cwd + ".",
          ),
        ),
        step(2, inspect, safe, files, notes, list),
        step(
          3,
          result,
          status,
          error,
          missing,
          bi(
            "Look for the missing file in the error.",
            "ابحث عن اسم الملف المفقود في الخطأ.",
          ),
        ),
        step(
          4,
          record,
          second,
          s.location + "\n" + s.list,
          bi("The missing file is absent.", "الملف المفقود غير موجود."),
          bi(
            "Write down how you would correct the path.",
            "دوّن كيف ستصحح المسار.",
          ),
        ),
      ],
      finalResult: notes,
    },
    pitfalls: {
      intro: practice,
      items: [
        pit(0, place, "cd ..\n" + open, enter + "\n" + open, path),
        pit(
          1,
          bi("Mixing shells", "خلط بيئات الأوامر"),
          "type nul > " + note,
          s.create + note,
          bi(
            "The nul redirect belongs to CMD. Use the file command for " +
              s.name +
              ".",
            "تخص طريقة nul بيئة CMD. استخدم أمر إنشاء الملف في " + s.name + ".",
          ),
        ),
        pit(
          2,
          bi("Spaces in folder names", "المسافات في أسماء المجلدات"),
          "cd My Projects",
          'cd "My Projects"',
          path,
        ),
        pit(
          3,
          result,
          "node missing-file.js\nnode -v\n" + s.status,
          error,
          status,
        ),
      ],
    },
    practice: {
      intro: practice,
      rubricIntro: base.practice.rubricIntro,
      tasks: [
        {
          id: base.practice.tasks[0].id,
          kind: "command",
          title: outcome,
          instructions: [place, inspect],
          hints: [path, safe],
          solution: code(setup + "\n" + files),
          expected: notes,
          verify: list,
        },
        {
          id: base.practice.tasks[1].id,
          kind: "manual",
          title: second,
          instructions: [record],
          hints: [status],
          solution: code(error),
          expected: missing,
          verify: list,
        },
      ],
    },
    review: {
      quiz: [
        {
          id: "quiz-shell",
          kind: "mcq",
          prompt: shellCheck,
          options: options(
            [s.name, "Node.js", "Android Studio", "Git"].map(plain),
            0,
            explain,
          ),
        },
        {
          id: "quiz-exit-code",
          kind: "output-prediction",
          prompt: bi(
            "With Node installed and the script missing, what does the final line print?",
            "مع تثبيت Node وعدم وجود الملف، ماذا يعرض السطر الأخير؟",
          ),
          code: code(error),
          options: options(["1", "0", s.home, note].map(plain), 0, missing),
        },
        {
          id: "quiz-relative-path",
          kind: "mcq",
          prompt: bi(
            "From mobile-lab, how do you enter its sibling folder recipes?",
            "كيف تنتقل من mobile-lab إلى المجلد المجاور recipes؟",
          ),
          options: options(
            ["cd recipes", relative, "cd ..", "cd ."].map(plain),
            1,
            path,
          ),
        },
        {
          id: "quiz-native-code",
          kind: "mcq",
          prompt: bi(
            "Which command prints Node’s numeric exit code?",
            "ما الأمر الذي يعرض رمز خروج Node الرقمي؟",
          ),
          options: options(
            [s.status, s.location, s.list, "node -v"].map(plain),
            0,
            status,
          ),
        },
      ],
      interview: [
        { question: shellCheck, answer: explain },
        { question: placePrompt, answer: plain(s.location) },
      ],
      summary: [explain, path, status],
      mastery: [place, inspect, record],
    },
  };
}
