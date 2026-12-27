import { bi, type AuthoredLesson } from "../types";

export const gitGithubBasics: AuthoredLesson = {
  id: "m01-l01",
  moduleId: "m01",
  demo: "git",
  cover: "git",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Imagine editing the only copy of an important file, saving over it, and then discovering that yesterday's version worked. Version control prevents that. Git records snapshots of your project so you can inspect, compare and restore any earlier state.`,
      `تخيّل أنك تعدّل النسخة الوحيدة من ملف مهم، وتحفظ فوقه، ثم تكتشف أن نسخة الأمس كانت تعمل. يمنع التحكم بالإصدارات ذلك. يسجّل Git لقطات لمشروعك لتتمكن من فحص أي حالة سابقة ومقارنتها واستعادتها.`,
    ),
    why: bi(
      `Every professional React Native codebase lives in Git. It lets you experiment on a branch without breaking working code, collaborate through pull requests and hand your project to a teammate or CI server. Knowing the three Git areas (working directory, staging area and repository) turns confusing commands such as git add and git commit into a simple mental picture.`,
      `كل مشروع React Native احترافي يعيش في Git. يتيح لك التجربة على فرع دون كسر الكود العامل، والتعاون عبر طلبات السحب، وتسليم مشروعك لزميل أو خادم CI. ومعرفة مناطق Git الثلاث (مجلد العمل ومنطقة التجهيز والمستودع) تحوّل أوامر مربكة مثل git add وgit commit إلى صورة ذهنية بسيطة.`,
    ),
    useCases: [
      {
        title: bi("Undo a mistake safely", "التراجع عن خطأ بأمان"),
        detail: bi(
          "Restore a deleted file or return to a commit that worked before a broken dependency change.",
          "استعد ملفاً محذوفاً أو ارجع إلى commit كان يعمل قبل تغيير تبعية كسر المشروع.",
        ),
      },
      {
        title: bi("Collaborate on the same app", "التعاون على التطبيق نفسه"),
        detail: bi(
          "Each developer works on a branch, pushes commits to GitHub and merges reviewed changes into main.",
          "يعمل كل مطور على فرع، ويدفع الـ commits إلى GitHub، ثم تُدمج التغييرات المراجَعة في main.",
        ),
      },
      {
        title: bi("Back up and share code", "النسخ الاحتياطي ومشاركة الكود"),
        detail: bi(
          "A remote repository on GitHub keeps a copy outside your laptop and lets others clone the project.",
          "يحتفظ المستودع البعيد على GitHub بنسخة خارج حاسوبك ويتيح للآخرين استنساخ المشروع.",
        ),
      },
    ],
    prerequisites: [
      bi("You can navigate folders and read command output in a terminal.", "تستطيع التنقل بين المجلدات وقراءة مخرجات الأوامر في الطرفية."),
      bi("You have verified your Node and Git tools are reachable from the terminal.", "تأكدت من إمكانية الوصول إلى Node وGit من الطرفية."),
    ],
    objectives: [
      bi("Distinguish Git from GitHub and local from remote repositories.", "ميّز بين Git وGitHub والمستودع المحلي والبعيد."),
      bi("Explain commits, the working directory, the staging area and HEAD.", "اشرح الـ commits ومجلد العمل ومنطقة التجهيز وHEAD."),
      bi("Initialize a repo, stage and commit files, connect a remote and push a branch.", "هيّئ مستودعاً وجهّز الملفات واعتمد commits واربط مستودعاً بعيداً وادفع فرعاً."),
      bi("Diagnose common Git failures using its exact error messages.", "شخّص أعطال Git الشائعة باستخدام رسائل خطئه الدقيقة."),
    ],
    outcomes: [
      bi("A local repository with at least one commit and a clean status.", "مستودع محلي فيه commit واحد على الأقل وحالة نظيفة."),
      bi("A remote origin configured and a main branch pushed to GitHub.", "أصل origin مهيأ وفرع main مدفوع إلى GitHub."),
      bi("A short troubleshooting note explaining one Git failure you reproduced.", "ملاحظة استكشاف أخطاء قصيرة تشرح فشلاً واحداً في Git أعدت إنتاجه."),
    ],
  },
  concept: {
    intro: bi(
      `Git is a distributed version control system that runs on your computer. GitHub is a website that hosts Git repositories so teams can share them. You can use Git for years without GitHub; GitHub simply gives your repository a remote home.`,
      `Git نظام تحكم بالإصدارات موزّع يعمل على حاسوبك. أما GitHub فموقع يستضيف مستودعات Git لتتمكن الفرق من مشاركتها. يمكنك استخدام Git سنوات دون GitHub؛ فـ GitHub يمنح مستودعك مقراً بعيداً فقط.`,
    ),
    sections: [
      {
        id: "git-vs-github",
        heading: bi("Git versus GitHub, local versus remote", "Git مقابل GitHub، المحلي مقابل البعيد"),
        body: [
          bi(
            `A Git repository is a folder containing a hidden .git directory. That directory stores every commit, branch and configuration for the project. It lives on your computer, so it is called a local repository and works offline.`,
            `مستودع Git هو مجلد يحتوي دليلاً مخفياً اسمه .git. يخزّن هذا الدليل كل commit وفرع وإعداد للمشروع. يعيش على حاسوبك لذا يُسمى مستودعاً محلياً ويعمل دون إنترنت.`,
          ),
          bi(
            `A remote repository is another copy of the same history stored on a server such as GitHub, GitLab or a company server. By convention the main remote is named origin. Pushing uploads local commits to origin; pulling downloads remote commits. Git never uploads automatically unless you run a command such as git push.`,
            `المستودع البعيد نسخة أخرى من التاريخ نفسه مخزّنة على خادم مثل GitHub أو GitLab أو خادم الشركة. بالاصطلاح يُسمّى المستودع البعيد الرئيسي origin. يرفع push الـ commits المحلية إلى origin، وينزّل pull الـ commits البعيدة. لا يرفع Git شيئاً تلقائياً إلا عندما تشغّل أمراً مثل git push.`,
          ),
        ],
        terms: [
          { term: "Git", definition: bi("The version control program installed on your computer.", "برنامج التحكم بالإصدارات المثبت على حاسوبك.") },
          { term: "GitHub", definition: bi("A hosting service for remote Git repositories, issues and pull requests.", "خدمة استضافة لمستودعات Git البعيدة والقضايا وطلبات السحب.") },
          { term: "origin", definition: bi("The default nickname Git gives the remote repository you clone from or add.", "الاسم المختصر الافتراضي الذي يعطيه Git للمستودع البعيد الذي تستنسخه أو تضيفه.") },
          { term: "clone", definition: bi("Download a full copy of a remote repository, including its history, to your computer.", "تنزيل نسخة كاملة من مستودع بعيد مع تاريخه إلى حاسوبك.") },
        ],
      },
      {
        id: "three-trees",
        heading: bi("Working directory, staging area and commit history", "مجلد العمل ومنطقة التجهيز وتاريخ الـ commits"),
        body: [
          bi(
            `Git tracks your project through three places. The working directory is the folder you edit in your editor. The staging area (also called the index) is the list of changes you have selected for the next commit. The repository is the permanent history of commits stored inside .git.`,
            `يتابع Git مشروعك عبر ثلاثة أماكن. مجلد العمل هو المجلد الذي تعدّل فيه في محررك. منطقة التجهيز (وتسمى الفهرس) هي قائمة التغييرات التي اخترتها للـ commit التالي. أما المستودع فهو التاريخ الدائم للـ commits المخزّنة داخل .git.`,
          ),
          bi(
            `A commit is a named snapshot of the staged files plus metadata: author, date, message and a unique hash such as 7c1e9ab. It is not a copy of the whole folder on disk; Git stores compressed objects and only records the differences efficiently. HEAD is a pointer to the commit you currently have checked out, usually the tip of your current branch.`,
            `الـ commit لقطة مسماة للملفات المجهّزة مع بيانات وصفية: المؤلف والتاريخ والرسالة وبصمة فريدة مثل 7c1e9ab. ليس نسخة من المجلد كله على القرص؛ بل يخزّن Git كائنات مضغوطة ويسجّل الفروق بكفاءة. وHEAD مؤشر إلى الـ commit الذي تعمل عليه حالياً، وعادةً يكون طرف فرعك الحالي.`,
          ),
          bi(
            `Git does not commit automatically. You first edit files, then select changes with git add, then save them as a commit with git commit. This two-step flow lets you commit only related changes even when other unfinished edits are still in your folder.`,
            `لا يعتمد Git الـ commits تلقائياً. تعدّل الملفات أولاً، ثم تختار التغييرات عبر git add، ثم تحفظها كـ commit عبر git commit. يتيح لك هذا التدفق المكوّن من خطوتين اعتماد تغييرات مترابطة فقط حتى مع وجود تعديلات غير مكتملة أخرى في مجلدك.`,
          ),
        ],
        table: {
          caption: bi("The three Git areas", "مناطق Git الثلاث"),
          headers: [bi("Area", "المنطقة"), bi("What it contains", "ما تحتويه")],
          rows: [
            [
              bi("Working directory", "مجلد العمل"),
              bi("Your real files and unsaved Git changes: untracked, modified or deleted.", "ملفاتك الحقيقية وتغييرات Git غير المحفوظة: غير متتبعة أو معدّلة أو محذوفة."),
            ],
            [
              bi("Staging area (index)", "منطقة التجهيز (الفهرس)"),
              bi("A preview of the exact snapshot that the next commit will record.", "معاينة دقيقة للقطة التي سيسجّلها الـ commit التالي."),
            ],
            [
              bi("Repository (.git)", "المستودع (.git)"),
              bi("Permanent commits, branches, tags and the remote configuration.", "الـ commits الدائمة والفروع والوسوم وإعداد المستودع البعيد."),
            ],
          ],
        },
        callout: {
          tone: "tip",
          title: bi("Commit is a photograph, not an afternoon", "الـ commit صورة وليس فترة زمنية"),
          body: bi(
            `A commit records the staged snapshot at one moment with one message. It does not record a video of your editing session, and unstaged edits stay out of it.`,
            `يسجّل الـ commit لقطة المجهّز في لحظة واحدة برسالة واحدة. لا يسجّل فيديو لجلسة تحريرك، وتبقى التعديلات غير المجهّزة خارجه.`,
          ),
        },
      },
      {
        id: "how-git-tracks",
        heading: bi("How Git recognises changes", "كيف يتعرّف Git على التغييرات"),
        body: [
          bi(
            `Git compares file contents against the last committed snapshot. It does not watch you type; whenever you run git status or git add, it hashes files and compares them. A file is untracked when it is not in HEAD and not staged, modified when its contents differ from the staged or committed version, and staged when the current version has been added to the index.`,
            `يقارن Git محتويات الملفات بآخر لقطة معتمدة. لا يراقبك أثناء الكتابة؛ بل عند تشغيل git status أو git add يجزّئ الملفات ويقارنها. الملف غير متتبع عندما لا يكون في HEAD ولا مجهّزاً، ومعدّلاً عندما تختلف محتوياته عن النسخة المجهّزة أو المعتمدة، ومجهّزاً عندما تُضاف نسخته الحالية إلى الفهرس.`,
          ),
          bi(
            `That is why renaming a file and editing it in the same step appears as a delete plus an add or a rename detection. It also explains why .gitignore exists: you can exclude node_modules, build output and secret files so Git never tracks them. A commit only ever includes what you explicitly add.`,
            `لهذا يظهر إعادة تسمية ملف وتعديله معاً كحذف وإضافة أو كإعادة تسمية مكتشفة. ويفسّر ذلك وجود .gitignore: يمكنك استثناء node_modules ومخرجات البناء والملفات السرية كي لا يتتبعها Git أبداً. لا يتضمن الـ commit إلا ما تضيفه صراحة.`,
          ),
        ],
        code: [
          {
            label: "Typical state transitions",
            language: "text",
            code: `# Edit App.tsx (modified in working directory)
git add App.tsx          # stage only App.tsx
git status               # Changes to be committed: modified: App.tsx
git commit -m "Update welcome screen"
git status               # nothing to commit, working tree clean`,
            output: "Only staged changes enter the commit. Other edited files stay in the working directory.",
          },
        ],
      },
      {
        id: "branch-push",
        heading: bi("Branches, remotes and pushing", "الفروع والمستودعات البعيدة والدفع"),
        body: [
          bi(
            `A branch is a movable pointer to a commit. When you initialize a repository, Git creates an initial branch named main on current versions (older tutorials call it master). Running git remote add origin URL stores the remote address under the name origin without contacting the network.`,
            "الفرع مؤشر متحرك إلى commit. عند تهيئة مستودع ينشئ Git فرعاً ابتدائياً اسمه main في الإصدارات الحالية (وتسميه الشروحات الأقدم master). الأمر git remote add origin URL يخزّن عنوان المستودع البعيد تحت اسم origin دون اتصال بالشبكة.",
          ),
          bi(
            `The first push needs -u so Git remembers that your local main tracks origin/main. After that, git push and git pull work with no arguments. If you created a repository on GitHub first, clone it instead of running git init, so the remote is configured for you.`,
            `يحتاج الدفع الأول إلى -u ليتذكر Git أن main المحلي يتتبع origin/main. بعد ذلك يعمل git push وgit pull دون معطيات. إذا أنشأت المستودع على GitHub أولاً فاستنسخه بدلاً من تشغيل git init ليكون المستودع البعيد مهيأً لك.`,
          ),
        ],
        code: [
          {
            label: "First push",
            language: "text",
            code: `git init -b main
git remote add origin https://github.com/your-name/recipe-app.git
git push -u origin main
# later pushes only need:
git push`,
            explanation: bi(
              "git init -b main names the initial branch immediately. If your Git version does not support -b, run git init then git branch -M main.",
              "يسمّي git init -b main الفرع الابتدائي فوراً. إذا لم يدعم إصدار Git لديك الخيار -b فشغّل git init ثم git branch -M main.",
            ),
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Never commit secrets", "لا تعتمد أسراراً أبداً"),
          body: bi(
            "Tokens, passwords, signing keys and private API URLs do not belong in Git. Once pushed, assume a secret is compromised and rotate it. Add .env files and keystores to .gitignore before the first commit.",
            "الرموز وكلمات المرور ومفاتيح التوقيع وعناوين API الخاصة لا مكان لها في Git. بمجرد الدفع افترض أن السر انكشف واستبدله. أضف ملفات .env ومفاتيح التوقيع إلى .gitignore قبل أول commit.",
          ),
        },
      },
    ],
    mentalModel: {
      title: bi("A photo album with a waiting room", "ألبوم صور مع غرفة انتظار"),
      body: bi(
        `Think of commits as photographs in an album. The staging area is the waiting room where you place the exact scenes you want in the next photograph. The working directory is the live world you keep editing. Pushing sends copies of the album to a cloud locker called origin.`,
        "تخيّل الـ commits صوراً في ألبوم. منطقة التجهيز غرفة انتظار تضع فيها المشاهد التي تريدها في الصورة التالية بالضبط. مجلد العمل هو العالم الحي الذي تستمر في تعديله. أما الدفع فيرسل نسخاً من الألبوم إلى خزانة سحابية تسمى origin.",
      ),
    },
    check: {
      prompt: bi(
        "You edited two files, ran git add one.js, and then ran git commit -m \"Fix\". What does the commit contain?",
        "عدّلت ملفين، ثم شغّلت git add one.js، ثم شغّلت git commit -m \"Fix\". ماذا يحتوي الـ commit؟",
      ),
      options: [
        {
          text: bi("Both edited files, because Git knows about all changes in the folder.", "الملفين المعدّلين معاً لأن Git يعرف كل التغييرات في المجلد."),
          feedback: bi("Incorrect. Only staged changes are committed; the other edited file remains in the working directory.", "غير صحيح. تُعتمد التغييرات المجهّزة فقط؛ ويبقى الملف المعدّل الآخر في مجلد العمل."),
        },
        {
          text: bi("Only one.js; the other edited file is still unstaged and not in the commit.", "one.js فقط؛ أما الملف المعدّل الآخر فما زال غير مجهّز وليس في الـ commit."),
          correct: true,
          feedback: bi("Correct. git add stages one.js; git commit records the staged snapshot.", "صحيح. يجعل git add الملف one.js مجهّزاً؛ ويسجّل git commit اللقطة المجهّزة."),
        },
        {
          text: bi("Neither file, because you must push before committing.", "لا شيء منهما لأنك يجب أن تدفع قبل الاعتماد."),
          feedback: bi("Incorrect. Local commits do not need a remote; pushing is a separate step.", "غير صحيح. الـ commits المحلية لا تحتاج مستودعاً بعيداً؛ والدفع خطوة منفصلة."),
        },
        {
          text: bi("Only one.js, and Git automatically commits the other file next time.", "one.js فقط، وسيعتمد Git الملف الآخر تلقائياً في المرة القادمة."),
          feedback: bi("Incorrect. Git never commits unstaged changes automatically; you must stage them in a later commit.", "غير صحيح. لا يعتمد Git التغييرات غير المجهّزة تلقائياً؛ بل تجهّزها في commit لاحق."),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "You will build a tiny local repository, make two commits and publish main to a remote. Use a new folder called recipe-app so the practice is isolated. You can follow along in the right-hand Git simulator while reading, then repeat on your machine.",
      "ستنشئ مستودعاً محلياً صغيراً، وتنشئ commitين، وتنشر main إلى مستودع بعيد. استخدم مجلداً جديداً اسمه recipe-app ليكون التدريب معزولاً. يمكنك المتابعة في محاكي Git على اليمين أثناء القراءة ثم الإعادة على جهازك.",
    ),
    steps: [
      {
        id: "configure",
        title: bi("Set your identity and create the project folder", "اضبط هويتك وأنشئ مجلد المشروع"),
        goal: bi("Give commits an author and start in an empty folder.", "امنح الـ commits مؤلفاً وابدأ من مجلد فارغ."),
        explanation: [
          bi("Run these commands once on a new computer. They set the name and email recorded in every commit you create. Then create and enter an empty project folder.", "شغّل هذه الأوامر مرة واحدة على كل حاسوب جديد. تضبط الاسم والبريد المسجّلين في كل commit تنشئه. ثم أنشئ مجلد مشروع فارغاً وادخله."),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `git config --global user.name "Your Name"
git config --global user.email "you@example.com"
mkdir recipe-app
cd recipe-app
git init -b main`,
            output: "Initialized empty Git repository in /home/you/recipe-app/.git/",
          },
        ],
        expected: bi("A hidden .git folder exists and the prompt or default branch is main.", "يوجد مجلد .git مخفي والفرع الافتراضي هو main."),
        verify: bi("Run git status. It says On branch main and No commits yet.", "شغّل git status. سيقول On branch main وNo commits yet."),
      },
      {
        id: "first-commit",
        title: bi("Create a file, stage it and make the first commit", "أنشئ ملفاً وجهّزه واعتمد أول commit"),
        goal: bi("Observe untracked → staged → committed transitions.", "لاحظ انتقالات غير متتبع ← مجهّز ← معتمد."),
        explanation: [
          bi("Create README.md with a heading. Before git add it is untracked, so Git ignores its contents. After git add . it is staged. git status shows it in green under Changes to be committed. git commit records the staged snapshot.", "أنشئ README.md بعنوان. قبل git add يكون غير متتبع فلا يتجاهل Git محتوياته. بعد git add . يصبح مجهّزاً. يعرضه git status بالأخضر تحت Changes to be committed. ويسجّل git commit اللقطة المجهّزة."),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `# create README.md in your editor with one line, for example:
# # Recipe App
git status
git add README.md
git status
git commit -m "Initial project README"
git log --oneline`,
            output: `On branch main
No commits yet
Untracked files:
  README.md

Changes to be committed:
  new file:   README.md

[main 7c1e9ab] Initial project README
 1 file changed, 1 insertion(+)
7c1e9ab (HEAD -> main) Initial project README`,
          },
        ],
        expected: bi("status becomes clean after the commit and log shows one commit with its message.", "تصبح status نظيفة بعد الـ commit ويعرض log اعتماداً واحداً برسالته."),
        verify: bi("Run git log --oneline and confirm HEAD points to main and your message.", "شغّل git log --oneline وتأكد أن HEAD يشير إلى main وإلى رسالتك."),
      },
      {
        id: "second-commit",
        title: bi("Edit, inspect the diff and commit a focused change", "عدّل وافحص الفروق واعتمد تغييراً مركزاً"),
        goal: bi("Separate unfinished edits from the change you commit.", "افصل التعديلات غير المكتملة عن التغيير الذي تعتمده."),
        explanation: [
          bi("Append a bullet line to README.md and create a second file .gitignore containing node_modules/ and .env. Run git diff to see exactly what changed before staging. Stage only README.md and commit it; .gitignore remains untracked until you add it in the next commit.", "أضف سطراً نقطياً إلى README.md وأنشئ ملفاً ثانياً .gitignore يحتوي node_modules/ و.env. شغّل git diff لترى ما تغير بالضبط قبل التجهيز. جهّز README.md فقط واعتمده؛ ويبقى .gitignore غير متتبع حتى تضيفه في commit التالي."),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `git diff
git add README.md
git commit -m "Document recipe idea"
git add .gitignore
git commit -m "Ignore dependencies and local env files"
git log --oneline`,
            output: `diff --git a/README.md b/README.md
+# Recipe App
+- Track ingredients and cooking steps
...
[main 4af20d1] Document recipe idea
[main 9b3ce72] Ignore dependencies and local env files
9b3ce72 (HEAD -> main) Ignore dependencies and local env files
4af20d1 Document recipe idea
7c1e9ab (HEAD -> main) Initial project README`,
          },
        ],
        expected: bi("Two additional commits, each focused on one idea, and a clean working tree.", "commitان إضافيان كل منهما مركز على فكرة واحدة، ومجلد عمل نظيف."),
        verify: bi("Run git status and git log --oneline; status should be clean with three commits.", "شغّل git status وgit log --oneline؛ يجب أن تكون status نظيفة مع ثلاثة commits."),
      },
      {
        id: "remote-push",
        title: bi("Create a GitHub repository, add origin and push", "أنشئ مستودع GitHub وأضف origin وادفع"),
        goal: bi("Publish the local history to a remote repository.", "انشر التاريخ المحلي إلى مستودع بعيد."),
        explanation: [
          bi("Create an empty repository on GitHub (no README, no .gitignore, no license) so you can push your existing history without conflicts. Copy its HTTPS or SSH URL and run git remote add origin URL, then git push -u origin main. If you already created a GitHub repo with a README, clone it and copy your files into it instead.", "أنشئ مستودعاً فارغاً على GitHub (بدون README أو .gitignore أو ترخيص) لتتمكن من دفع تاريخك الحالي دون تعارضات. انسخ رابط HTTPS أو SSH وشغّل git remote add origin URL ثم git push -u origin main. إذا أنشأت مستودع GitHub مع README فاستنسخه وانسخ ملفاتك إليه بدلاً من ذلك."),
          bi("The -u flag records upstream tracking. From then on git push and git pull know to talk to origin/main. Refresh the GitHub page and your commits, README and .gitignore appear.", "تسجّل راية -u تتبع الفرع البعيد. بعدها يعرف git push وgit pull التحدث إلى origin/main. حدّث صفحة GitHub فتظهر commitاتك وREADME و.gitignore."),
        ],
        code: [
          {
            label: "Command Prompt",
            language: "text",
            code: `git remote add origin https://github.com/your-name/recipe-app.git
git remote -v
git push -u origin main
git status`,
            output: `origin  https://github.com/your-name/recipe-app.git (fetch)
origin  https://github.com/your-name/recipe-app.git (push)
Enumerating objects: 9, done.
...
To https://github.com/your-name/recipe-app.git
 * [new branch]      main -> main
Branch 'main' set up to track 'origin/main'.
On branch main
Your branch is up to date with 'origin/main'.
nothing to commit, working tree clean`,
          },
        ],
        expected: bi("origin appears in git remote -v and GitHub shows three commits on main.", "يظهر origin في git remote -v ويعرض GitHub ثلاثة commits على main."),
        verify: bi("Run git status: Your branch is up to date with origin/main and working tree clean.", "شغّل git status: يجب أن يظهر Your branch is up to date with origin/main وworking tree clean."),
        troubleshoot: [
          {
            problem: bi("remote origin already exists", "remote origin already exists"),
            fix: bi("Inspect it with git remote -v. If the URL is wrong run git remote set-url origin <correct-url>; do not add origin twice.", "افحصه بـ git remote -v. إذا كان الرابط خاطئاً شغّل git remote set-url origin <correct-url>؛ ولا تضف origin مرتين."),
          },
          {
            problem: bi("Updates were rejected because the remote contains work that you do not have locally", "Updates were rejected because the remote contains work that you do not have locally"),
            fix: bi("The GitHub repo is not empty. Clone it into a new folder, copy your project files there (not .git), commit and push; or pull with --allow-unrelated-histories if you intentionally merged two histories.", "مستودع GitHub ليس فارغاً. استنسخه في مجلد جديد وانسخ ملفات مشروعك إليه (دون .git) ثم اعتمد وادفع؛ أو اسحب بـ --allow-unrelated-histories إذا أردت دمج تاريخين عمداً."),
          },
          {
            problem: bi("Support for password authentication was removed", "Support for password authentication was removed"),
            fix: bi("GitHub no longer accepts account passwords for Git over HTTPS. Use a personal access token with repo scope, SSH keys or the GitHub CLI login flow.", "لم يعد GitHub يقبل كلمة مرور الحساب لـ Git عبر HTTPS. استخدم رمز وصول شخصياً بصلاحية repo أو مفاتيح SSH أو تسجيل الدخول عبر GitHub CLI."),
          },
        ],
      },
    ],
    finalResult: bi(
      "You have a local repository with three commits, an origin pointing to GitHub and a main branch that tracks origin/main. The simulator on the right lets you repeat the same flow and watch files move from working directory to staging area to remote.",
      "أصبح لديك مستودع محلي بثلاثة commits، وأصل origin يشير إلى GitHub، وفرع main يتتبع origin/main. يتيح لك المحاكي على اليمين تكرار التدفق نفسه ومشاهدة الملفات تنتقل من مجلد العمل إلى منطقة التجهيز إلى المستودع البعيد.",
    ),
  },
  pitfalls: {
    intro: bi("Git errors are usually specific. Read the exact first line before searching, and compare it with these common failures.", "أخطاء Git محددة عادةً. اقرأ السطر الأول الدقيق قبل البحث وقارنه بهذه الأعطال الشائعة."),
    items: [
      {
        id: "pitfall-not-repo",
        title: bi("Running Git outside a repository", "تشغيل Git خارج المستودع"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `cd "%USERPROFILE%\\native-lab-projects"
git status
# fatal: not a git repository (or any of the parent directories): .git`,
        },
        why: bi("Git looks for a .git directory in the current folder or a parent. Running status, add or commit from the parent workspace folder has no repository to act on.", "يبحث Git عن دليل .git في المجلد الحالي أو أحد آبائه. تشغيل status أو add أو commit من مجلد مساحة العمل الأب لا يجد مستودعاً ليعمل عليه."),
        error: "fatal: not a git repository (or any of the parent directories): .git",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `cd
cd recipe-app
git status`,
        },
        fixExplanation: bi("Check where you are with cd and use cd to enter the project folder that contains .git. Do not run git init in a parent folder by mistake; it would create a nested repository in the wrong place.", "تحقق من موقعك بـ cd واستخدم cd لدخول مجلد المشروع الذي يحتوي .git. لا تشغّل git init في المجلد الأب بالخطأ؛ فسيُنشئ مستودعاً متداخلاً في المكان الخاطئ."),
      },
      {
        id: "pitfall-nothing-to-commit",
        title: bi("Committing before staging", "الاعتماد قبل التجهيز"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `# edited App.tsx, then:
git commit -m "Update app"
# On branch main
# Changes not staged for commit:
#   modified: App.tsx
# no changes added to commit`,
        },
        why: bi("git commit only records the staging area. If you edited files but never ran git add, the commit command refuses and reminds you what is not staged.", "يسجّل git commit منطقة التجهيز فقط. إذا عدّلت ملفات ولم تشغّل git add فإن أمر الاعتماد يرفض ويذكّرك بما هو غير مجهّز."),
        error: "no changes added to commit (use \"git add\" and/or \"git commit -a\")",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `git status
git add App.tsx
git commit -m "Update app"`,
        },
        fixExplanation: bi("Stage the files you want in this commit first, then re-run git status to confirm they are green before committing.", "جهّز الملفات التي تريدها في هذا الـ commit أولاً، ثم أعد git status لتتأكد من ظهورها بالأخضر قبل الاعتماد."),
      },
      {
        id: "pitfall-no-identity",
        title: bi("Committing without an author identity", "الاعتماد دون هوية مؤلف"),
        wrong: {
          label: "Command Prompt",
          language: "text",
          code: `git init -b main
git add README.md
git commit -m "Initial commit"
# Author identity unknown
# *** Please tell me who you are.`,
        },
        why: bi("Git embeds an author name and email in every commit. On a fresh machine the global configuration is empty, so Git stops rather than writing an invalid author.", "يضمّن Git اسم المؤلف وبريده في كل commit. على جهاز جديد يكون الإعداد العالمي فارغاً لذا يتوقف Git بدلاً من كتابة مؤلف غير صالح."),
        error: "Author identity unknown / Please tell me who you are.",
        fix: {
          label: "Command Prompt",
          language: "text",
          code: `git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git commit -m "Initial commit"`,
        },
        fixExplanation: bi("Run the two config commands once. Use an email you own; if you want to keep your real address private on GitHub, use the noreply address from GitHub's email settings.", "شغّل أمري الإعداد مرة واحدة. استخدم بريداً تملكه؛ وإذا أردت إخفاء بريدك الحقيقي على GitHub فاستخدم عنوان noreply من إعدادات البريد في GitHub."),
      },
    ],
  },
  practice: {
    intro: bi("Complete these tasks on your own computer. The simulator on the right is for rehearsal; your GitHub repository and terminal output are the real evidence.", "أنجز هذه المهام على حاسوبك. المحاكي على اليمين للتدريب؛ أما مستودع GitHub ومخرجات طرفيتك فهما الدليل الحقيقي."),
    tasks: [
      {
        id: "practice-local-git",
        kind: "command",
        title: bi("Create a local repo with staged and unstaged changes", "أنشئ مستودعاً محلياً بتغييرات مجهّزة وغير مجهّزة"),
        instructions: [
          bi("In a new folder called git-practice, run git init -b main, create README.md and notes.txt, and make one commit containing only README.md.", "في مجلد جديد اسمه git-practice شغّل git init -b main وأنشئ README.md وnotes.txt واعتمد commitاً واحداً يحتوي README.md فقط."),
          bi("Run git status and git log --oneline. Save the output and explain why notes.txt is still untracked.", "شغّل git status وgit log --oneline. احفظ المخرجات واشرح لماذا ما زال notes.txt غير متتبع."),
        ],
        hints: [
          bi("git add accepts one file name: git add README.md.", "يقبل git add اسم ملف واحد: git add README.md."),
          bi("If Git complains about identity, run the two git config commands from the walkthrough.", "إذا شكا Git من الهوية فشغّل أمري git config من الشرح العملي."),
        ],
        solution: {
          label: "Command Prompt",
          language: "text",
          code: `mkdir git-practice
cd git-practice
git init -b main
# create README.md and notes.txt in your editor
git add README.md
git commit -m "Add README"
git status
git log --oneline`,
          output: `On branch main
Untracked files:
  notes.txt
nothing added to commit but untracked files present
a1b2c3d (HEAD -> main) Add README`,
        },
        expected: bi("One commit exists and notes.txt is listed as untracked, not in the commit.", "يوجد commit واحد وnotes.txt مدرج كغير متتبع وليس ضمن الـ commit."),
        verify: bi("Run git show --stat HEAD and confirm only README.md was changed.", "شغّل git show --stat HEAD وتأكد أن README.md فقط هو الذي تغيّر."),
      },
      {
        id: "practice-push-remote",
        kind: "manual",
        title: bi("Publish the repository to GitHub", "انشر المستودع إلى GitHub"),
        instructions: [
          bi("Create an empty public or private repository named recipe-app on GitHub. Add it as origin, push main and verify on github.com that your commits are visible.", "أنشئ مستودعاً فارغاً عاماً أو خاصاً اسمه recipe-app على GitHub. أضفه كـ origin وادفع main وتحقق على github.com من ظهور commitاتك."),
          bi("Then edit README.md, stage, commit and push again. Write down the exact error when you try to push without first committing (empty push), and how you resolved it.", "ثم عدّل README.md وجهّز واعتمد وادفع مجدداً. دوّن الخطأ الدقيق عند محاولة الدفع دون اعتماد أولاً (دفع فارغ) وكيف حللته."),
        ],
        hints: [
          bi("If GitHub already put a README in the repository, clone it instead and copy your files in without the old .git folder.", "إذا وضع GitHub ملف README في المستودع فاستنسخه بدلاً من ذلك وانسخ ملفاتك إليه دون مجلد .git القديم."),
          bi("If push is rejected as non-fast-forward, pull or rebase before pushing; do not force-push shared main.", "إذا رُفض الدفع بسبب non-fast-forward فاسحب أو أعد الأساس قبل الدفع؛ ولا تستخدم force-push على main المشترك."),
        ],
        solution: {
          label: "Command Prompt",
          language: "text",
          code: `git remote add origin https://github.com/your-name/recipe-app.git
git push -u origin main
# edit README.md
git add README.md
git commit -m "Expand README"
git push`,
          output: "Refresh GitHub: both commits are visible and main is up to date.",
        },
        expected: bi("A GitHub repository showing your commit history and a clean local git status that tracks origin/main.", "مستودع GitHub يعرض تاريخ commitاتك وحالة git نظيفة محلياً تتتبع origin/main."),
        verify: bi("Run git status and click your latest commit on GitHub to verify the message and author.", "شغّل git status وانقر أحدث commit على GitHub للتحقق من الرسالة والمؤلف."),
      },
    ],
    rubricIntro: bi("Tick the preserved rubric below after your local and remote evidence is ready.", "حدّد معايير المحفوظة أدناه بعد جهوزية أدلتك المحلية والبعيدة."),
  },
  review: {
    quiz: [
      {
        id: "quiz-areas",
        kind: "mcq",
        prompt: bi("A file changed in your editor appears under “Changes not staged for commit”. What does that mean?", "يظهر ملف عدّلته في المحرر تحت «Changes not staged for commit». ماذا يعني ذلك؟"),
        options: [
          { text: bi("It is in the working directory only; the next commit would not include it until you run git add.", "هو في مجلد العمل فقط؛ ولن يتضمنه الـ commit التالي حتى تشغّل git add."), correct: true, feedback: bi("Correct. Unstaged edits live in the working directory and are excluded from the next commit.", "صحيح. التعديلات غير المجهّزة تعيش في مجلد العمل وتُستبعد من الـ commit التالي.") },
          { text: bi("It is already in the staging area and will be committed.", "هو بالفعل في منطقة التجهيز وسيُعتمد."), feedback: bi("Incorrect. Staged changes appear under “Changes to be committed” in green.", "غير صحيح. التغييرات المجهّزة تظهر تحت «Changes to be committed» بالأخضر.") },
          { text: bi("It was committed, then deleted from the repository.", "اعتُمد ثم حُذف من المستودع."), feedback: bi("Incorrect. That would appear as a deletion in status, not as an unstaged modification.", "غير صحيح. سيظهر ذلك كحذف في status لا كتعديل غير مجهّز.") },
          { text: bi("Git has already pushed the file to origin.", "Git دفع الملف إلى origin بالفعل."), feedback: bi("Incorrect. Pushing is a separate explicit step; status does not push.", "غير صحيح. الدفع خطوة صريحة منفصلة؛ وstatus لا يدفع.") },
        ],
      },
      {
        id: "quiz-git-vs-github",
        kind: "mcq",
        prompt: bi("Which sentence is accurate?", "أي جملة صحيحة؟"),
        options: [
          { text: bi("Git works offline on your computer; GitHub hosts remote repositories you can push to.", "يعمل Git دون إنترنت على حاسوبك؛ ويستضيف GitHub مستودعات بعيدة يمكنك الدفع إليها."), correct: true, feedback: bi("Correct. Git is the version control system; GitHub is a hosting service for remotes.", "صحيح. Git نظام التحكم بالإصدارات وGitHub خدمة استضافة للمستودعات البعيدة.") },
          { text: bi("You cannot commit without an internet connection.", "لا يمكنك الاعتماد دون اتصال بالإنترنت."), feedback: bi("Incorrect. Commits are local; only network commands such as push, pull and fetch need connectivity.", "غير صحيح. الـ commits محلية؛ فقط الأوامر الشبكية مثل push وpull وfetch تحتاج اتصالاً.") },
          { text: bi("GitHub is the program that runs git status on your laptop.", "GitHub هو البرنامج الذي يشغّل git status على حاسوبك."), feedback: bi("Incorrect. The git program on your computer runs status; GitHub is a separate hosting platform.", "غير صحيح. برنامج git على حاسوبك يشغّل status؛ وGitHub منصة استضافة منفصلة.") },
          { text: bi("A push automatically creates a commit from unstaged changes.", "الدفع ينشئ تلقائياً commit من التغييرات غير المجهّزة."), feedback: bi("Incorrect. Push uploads existing commits only; it never creates or stages commits.", "غير صحيح. يرفع push الـ commits الموجودة فقط؛ ولا ينشئ أو يجهّز commits أبداً.") },
        ],
      },
      {
        id: "quiz-remote-order",
        kind: "code-reading",
        prompt: bi("What is the correct order for publishing a brand-new local project to an empty GitHub repository?", "ما الترتيب الصحيح لنشر مشروع محلي جديد إلى مستودع GitHub فارغ؟"),
        options: [
          { text: bi("git add . → git commit -m \"Initial\" → git remote add origin URL → git push -u origin main", "git add . → git commit -m \"Initial\" → git remote add origin URL → git push -u origin main"), correct: true, feedback: bi("Correct. Stage and commit locally first, then connect origin and push main.", "صحيح. جهّز واعتمد محلياً أولاً ثم اربط origin وادفع main.") },
          { text: bi("git push -u origin main → git add . → git commit -m \"Initial\" → git remote add origin URL", "git push -u origin main → git add . → git commit -m \"Initial\" → git remote add origin URL"), feedback: bi("Incorrect. You cannot push before a commit exists or before origin is configured.", "غير صحيح. لا يمكنك الدفع قبل وجود commit أو قبل تهيئة origin.") },
          { text: bi("git remote add origin URL → git push → git add . → git commit", "git remote add origin URL → git push → git add . → git commit"), feedback: bi("Incorrect. push uploads commits; files must be staged and committed before pushing.", "غير صحيح. يرفع push الـ commits؛ ويجب تجهيز الملفات واعتمادها قبل الدفع.") },
          { text: bi("git clone URL → git init → git push", "git clone URL → git init → git push"), feedback: bi("Incorrect. Cloning already creates a repo; running git init inside it is unnecessary and pushes nothing new.", "غير صحيح. الاستنساخ ينشئ مستودعاً بالفعل؛ وتشغيل git init داخله غير ضروري ولا يدفع شيئاً جديداً.") },
        ],
      },
    ],
    interview: [
      {
        question: bi("Explain the three Git areas and how a change moves through them.", "اشرح مناطق Git الثلاث وكيف ينتقل التغيير خلالها."),
        answer: bi("You edit files in the working directory. git add copies the selected changes into the staging area (index). git commit writes the staged snapshot into the repository as a new commit with a message, author and hash; HEAD and the current branch pointer move to it. Push then uploads commits to a remote such as origin on GitHub.", "تعدّل الملفات في مجلد العمل. ينسخ git add التغييرات المختارة إلى منطقة التجهيز (الفهرس). يكتب git commit اللقطة المجهّزة في المستودع كـ commit جديد برسالة ومؤلف وبصمة؛ وينتقل HEAD ومؤشر الفرع الحالي إليه. ثم يرفع push الـ commits إلى مستودع بعيد مثل origin على GitHub."),
      },
      {
        question: bi("A push fails with “Updates were rejected because the remote contains work that you do not have locally”. What happened and how do you recover safely?", "فشل push برسالة «Updates were rejected because the remote contains work that you do not have locally». ماذا حدث وكيف تتعافى بأمان؟"),
        answer: bi("The remote branch has commits that your local branch lacks, usually because a teammate pushed or the GitHub repo was initialized with a README. Do not force-push. Run git pull (or git pull --rebase) to integrate the remote commits, resolve any conflicts, test, commit if needed, then push again.", "يحتوي الفرع البعيد على commits لا يملكها فرعك المحلي، غالباً لأن زميلاً دفع أو لأن مستودع GitHub أُنشئ مع README. لا تستخدم force-push. شغّل git pull (أو git pull --rebase) لدمج الـ commits البعيدة وحل أي تعارضات واختبر ثم اعتمد عند الحاجة وأعد الدفع."),
      },
    ],
    summary: [
      bi("Git is local version control; GitHub hosts remote repositories. origin is the default remote name.", "Git تحكم محلي بالإصدارات؛ وGitHub يستضيف المستودعات البعيدة. وorigin اسم المستودع البعيد الافتراضي."),
      bi("Files move from working directory → staging area (git add) → commit (git commit) → remote (git push).", "تنتقل الملفات من مجلد العمل ← منطقة التجهيز (git add) ← commit (git commit) ← المستودع البعيد (git push)."),
      bi("A commit is an immutable snapshot with a hash, author, date and message; HEAD points to the checked-out commit.", "الـ commit لقطة ثابتة ببصمة ومؤلف وتاريخ ورسالة؛ وHEAD يشير إلى الـ commit المفتوح."),
      bi("Read the first error line: not a repository, nothing staged, identity unknown, existing origin and rejected pushes each have exact fixes.", "اقرأ أول سطر خطأ: ليس مستودعاً، لا شيء مجهّز، هوية مجهولة، origin موجود، ودفع مرفوض، لكل منها حل دقيق."),
    ],
    mastery: [
      bi("I can explain Git vs GitHub, local vs remote and the three Git areas.", "أستطيع شرح Git مقابل GitHub والمحلي مقابل البعيد ومناطق Git الثلاث."),
      bi("I independently initialized a repo, staged a subset of files and created two focused commits.", "هيّأت مستودعاً بشك مستقل وجهّزت مجموعة فرعية من الملفات وأنشأت commitين مركزين."),
      bi("I created a GitHub remote, pushed main with -u and verified the commits online.", "أنشأت مستودعاً بعيداً على GitHub ودفعت main بـ -u وتحققت من الـ commits عبر الإنترنت."),
      bi("I reproduced at least one Git error and documented its exact fix.", "أعدت إنتاج خطأ Git واحد على الأقل ووثّقت حله الدقيق."),
    ],
  },
};
