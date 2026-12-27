import { bi, type AuthoredLesson } from "../types";

export const gitBranches: AuthoredLesson = {
  id: "m01-l06",
  moduleId: "m01",
  demo: "branchPr",
  cover: "branchPr",
  qualityVerified: true,
  overview: {
    hook: bi(
      `A branch is a safe copy of your project where you can try an idea without touching the version that works. A pull request is the polite proposal that asks teammates to review that idea before it joins main.`,
      `الفرع نسخة آمنة من مشروعك تجرّب فيها فكرة دون المساس بالنسخة التي تعمل. وطلب السحب اقتراح مهذب يطلب من الزملاء مراجعة الفكرة قبل انضمامها إلى main.`,
    ),
    why: bi(
      `Professionals rarely commit unfinished work directly to main. They create a short-lived feature branch, push it to GitHub, open a pull request, wait for checks and review, then merge. This keeps main deployable and gives every change a reviewable history.`,
      `نادراً ما يعتمد المحترفون عملاً غير مكتمل مباشرة على main. بل ينشئون فرع ميزة قصير العمر ويدفعونه إلى GitHub ويفتحون طلب سحب وينتظرون الفحوص والمراجعة ثم يدمجون. يُبقي ذلك main قابلاً للنشر ويمنح كل تغيير تاريخاً قابلاً للمراجعة.`,
    ),
    useCases: [
      { title: bi("Building a feature", "بناء ميزة"), detail: bi("feature/recipe-list isolates work until it is reviewed and tested.", "يعزل feature/recipe-list العمل حتى تتم مراجعته واختباره.") },
      { title: bi("Fixing a bug", "إصلاح خطأ"), detail: bi("fix/login-crash starts from main and can be merged quickly after review.", "يبدأ fix/login-crash من main ويمكن دمجه سريعاً بعد المراجعة.") },
      { title: bi("Team code review", "مراجعة كود الفريق"), detail: bi("A PR shows the diff, comments and CI status before code reaches users.", "يعرض طلب السحب الفروق والتعليقات وحالة CI قبل وصول الكود إلى المستخدمين.") },
    ],
    prerequisites: [
      bi("You can initialize a repo, commit files, add origin and push main.", "تستطيع تهيئة مستودع واعتماد ملفات وإضافة origin ودفع main."),
      bi("You have a GitHub repository with at least one commit.", "لديك مستودع GitHub فيه commit واحد على الأقل."),
    ],
    objectives: [
      bi("Explain branches as movable commit pointers and describe a feature-branch workflow.", "اشرح أن الفروع مؤشرات متحركة إلى commits وصف سير عمل فرع الميزة."),
      bi("Create, switch, push and delete branches with Git commands.", "أنشئ الفروع وبدّلها وادفعها واحذفها بأوامر Git."),
      bi("Open a pull request, respond to review and merge it safely.", "افتح طلب سحب واستجب للمراجعة وادمجه بأمان."),
    ],
    outcomes: [
      bi("A merged pull request on GitHub with a clean main branch afterward.", "طلب سحب مدموج على GitHub مع فرع main نظيف بعده."),
      bi("You resolved or explained one merge conflict and deleted the merged branch.", "حللت أو شرحت تعارض دمج واحداً وحذفت الفرع المدموج."),
      bi("You can explain why force-pushing a shared branch is dangerous.", "تستطيع شرح سبب خطورة force-push على فرع مشترك."),
    ],
  },
  concept: {
    intro: bi(
      `A branch in Git is not a folder copy. It is a lightweight movable pointer to one commit. Creating a branch writes a new name pointing at the current commit; committing on it moves that pointer forward while main stays where it was.`,
      `الفرع في Git ليس نسخة مجلد. إنه مؤشر خفيف متحرك إلى commit واحد. إنشاء فرع يكتب اسماً جديداً يشير إلى الـ commit الحالي؛ والاعتماد عليه يحرّك ذلك المؤشر للأمام بينما يبقى main حيث كان.`,
    ),
    sections: [
      {
        id: "branch-model",
        heading: bi("Branches, HEAD and upstream tracking", "الفروع وHEAD وتتبع الفرع البعيد"),
        body: [
          bi(
            `HEAD points at the branch you currently have checked out. When you run git switch -c feature/recipe-list, Git creates a new pointer at the current commit and moves HEAD to it. New commits advance feature/recipe-list only; main still points to the old commit until you merge.`,
            `يشير HEAD إلى الفرع المفتوح حالياً. عند تشغيل git switch -c feature/recipe-list ينشئ Git مؤشراً جديداً عند الـ commit الحالي وينقل HEAD إليه. تقدّم الـ commits الجديدة feature/recipe-list فقط؛ ويبقى main مشيراً إلى الـ commit القديم حتى تدمج.`,
          ),
          bi(
            `Your local branch can track a remote branch with the same name. The first git push -u origin feature/recipe-list creates origin/feature/recipe-list and sets upstream. After that git push and git pull know where to sync. Check the relationship with git branch -vv.`,
            `يستطيع فرعك المحلي تتبع فرع بعيد بالاسم نفسه. أول git push -u origin feature/recipe-list ينشئ origin/feature/recipe-list ويضبط التتبع. بعدها يعرف git push وgit pull أين يزامنان. افحص العلاقة بـ git branch -vv.`,
          ),
        ],
        code: [
          { label: "Command Prompt", language: "text", code: `git switch main
git pull --ff-only
git switch -c feature/recipe-list
# edit files, then:
git add .
git commit -m "Add recipe list screen"
git push -u origin feature/recipe-list
git branch -vv` }],
        callout: { tone: "tip", title: bi("Short names, one purpose", "أسماء قصيرة وغرض واحد"), body: bi("Name branches after the change (feature/recipe-list, fix/login-crash) and keep each branch focused on one issue.", "سمِّ الفروع حسب التغيير (feature/recipe-list أو fix/login-crash) وأبقِ كل فرع مركزاً على مسألة واحدة.") },
      },
      {
        id: "pr",
        heading: bi("Pull requests, review and checks", "طلبات السحب والمراجعة والفحوص"),
        body: [
          bi(
            `A pull request (PR) on GitHub compares your branch with a base branch such as main. It shows the commits and file diff, runs automated checks (CI, lint, tests) and lets reviewers comment line by line. A PR is not a Git command; it is a GitHub feature built on top of Git branches.`,
            `يقارن طلب السحب (PR) على GitHub فرعك بفرع أساس مثل main. يعرض الـ commits وفروق الملفات ويشغّل الفحوص الآلية (CI والفحص والاختبارات) ويتيح للمراجعين التعليق سطراً بسطر. طلب السحب ليس أمر Git؛ بل ميزة GitHub مبنية فوق فروع Git.`,
          ),
          bi(
            `A good PR is small, has a clear title and description (what changed, why, how tested), links the issue, and contains no unrelated changes or secrets. When reviewers approve and checks pass, merge it with “Squash and merge” or “Merge pull request” according to team convention, then delete the merged branch.`,
            `طلب السحب الجيد صغير وعنوانه ووصفه واضحان (ماذا تغير ولماذا وكيف اختبر) ويربط المشكلة ولا يحتوي تغييرات غير ذات صلة أو أسراراً. وعندما يوافق المراجعون وتنجح الفحوص ادمجه عبر «Squash and merge» أو «Merge pull request» حسب اصطلاح الفريق ثم احذف الفرع المدموج.`,
          ),
        ],
        bullets: [
          bi("git switch main stays untouched by your feature commits.", "يبقى git switch main غير متأثر بـ commits ميزتك."),
          bi("Reviewers can request changes; push more commits to the same branch to update the PR.", "يمكن للمراجعين طلب تغييرات؛ وادفع commits إضافية إلى الفرع نفسه لتحديث الطلب."),
          bi("GitHub Actions or another CI reports status checks on the PR.", "تُبلغ GitHub Actions أو CI آخر بحالة الفحوص على الطلب."),
          bi("Merge commits keep both branch histories; squash merges combine them into one commit on main.", "تحافظ commits الدمج على تاريخي الفرعين؛ بينما تدمج squash الـ commits في commit واحد على main."),
        ],
      },
      {
        id: "sync-conflicts",
        heading: bi("Staying in sync and resolving conflicts", "البقاء متزامناً وحل التعارضات"),
        body: [
          bi(
            `While you work, main may receive new commits. GitHub marks your PR as behind or conflicted. Fetch the latest changes, switch to main and pull, then return to your branch and integrate main with either git merge main or git rebase main. Merge creates a merge commit; rebase replays your commits on top of main for a linear history.`,
            `أثناء عملك قد يتلقى main اعتمادات جديدة. يعلّم GitHub طلبك كمتأخر أو متعارض. اجلب أحدث التغييرات وبدّل إلى main واسحب ثم عد إلى فرعك ودمج main عبر git merge main أو git rebase main. ينشئ الدمج commit دمج؛ ويعيد rebase تشغيل اعتماداتك فوق main لتاريخ خطي.`,
          ),
          bi(
            `A conflict happens when both branches edit the same lines differently. Git pauses and marks the file with <<<<<<<, ======= and >>>>>>> markers. Open the file, choose the correct combined code, remove the markers, git add the file and continue (git commit for merge, git rebase --continue for rebase). Test before pushing.`,
            `يحدث التعارض عندما يعدّل الفرعان السطور نفسها بشكل مختلف. يتوقف Git ويعلّم الملف بعلامات <<<<<<< و======= و>>>>>>>. افتح الملف واختر الكود الصحيح المدمج وأزل العلامات ثم git add للملف وأكمل (git commit للدمج أو git rebase --continue لإعادة الأساس). اختبر قبل الدفع.`,
          ),
        ],
        code: [
          { label: "Resolving a conflict", language: "text", code: `git switch main
git pull --ff-only
git switch feature/recipe-list
git merge main
# CONFLICT (content): Merge conflict in app/index.tsx
# open app/index.tsx, keep the correct lines and delete the markers
git add app/index.tsx
git commit            # completes the merge commit
git push` },
          { label: "Conflict markers", language: "text", code: [
            "<<<<<<< HEAD",
            "<Text>Recipes</Text>",
            "=======",
            "<Text>My Recipes</Text>",
            ">>>>>>> main",
          ].join("\n") },
        ],
        callout: { tone: "warning", title: bi("Never force-push shared branches", "لا تستخدم force-push على الفروع المشتركة"), body: bi("git push --force-with-lease rewrites remote history. On a shared branch it can erase teammates' commits and break their clones. Only rebase your own unshared branch; if others work on it, merge instead.", "يعيد git push --force-with-lease كتابة التاريخ البعيد. على فرع مشترك قد يمحو commits زملائك ويكسر نسخهم. أعد الأساس لفرعك غير المشترك فقط؛ وإذا عمل عليه آخرون فاستخدم الدمج.") },
      },
    ],
    mentalModel: {
      title: bi("A proposal pinned to a timeline", "اقتراح مثبّت على خط زمني"),
      body: bi(
        `main is the official timeline. A feature branch is a bookmark on that timeline that moves as you make commits. A pull request is the proposal folder showing the stretch of timeline between main and your bookmark; merging stitches that stretch into the official timeline.`,
        `main هو الخط الزمني الرسمي. وفرع الميزة إشارة مرجعية على ذلك الخط تتحرك مع اعتماداتك. وطلب السحب مجلد اقتراح يعرض امتداد الخط بين main وإشارتك؛ والدمج يخيط ذلك الامتداد في الخط الرسمي.`,
      ),
    },
    check: {
      prompt: bi("After git switch -c feature/search and two commits, where does the local main branch point?", "بعد git switch -c feature/search واعتمادين، إلى أين يشير فرع main المحلي؟"),
      options: [
        { text: bi("To the same commit it pointed to before you created the branch.", "إلى الـ commit نفسه الذي كان يشير إليه قبل إنشاء الفرع."), correct: true, feedback: bi("Correct. Commits moved feature/search forward; main was untouched until a merge.", "صحيح. حرّكت الـ commits الفرع feature/search للأمام؛ وبقي main دون تغيير حتى الدمج.") },
        { text: bi("It advanced automatically with every feature commit.", "تقدم تلقائياً مع كل commit في الميزة."), feedback: bi("Incorrect. Branches are independent pointers; main only moves when you commit on main or merge into it.", "غير صحيح. الفروع مؤشرات مستقلة؛ ولا يتحرك main إلا عند الاعتماد عليه أو الدمج فيه.") },
        { text: bi("main is deleted when a feature branch is created.", "يُحذف main عند إنشاء فرع ميزة."), feedback: bi("Incorrect. Creating a branch adds a pointer; it removes nothing.", "غير صحيح. إنشاء الفرع يضيف مؤشراً ولا يحذف شيئاً.") },
        { text: bi("It points to the remote branch origin/main only.", "يشير إلى الفرع البعيد origin/main فقط."), feedback: bi("Incorrect. Local main and origin/main are separate tracking refs until you fetch or push.", "غير صحيح. main المحلي وorigin/main مرجعان منفصلان حتى تجلب أو تدفع.") },
      ],
    },
  },
  walkthrough: {
    intro: bi("You will build a small feature on a branch, open a pull request, update the branch from main, resolve a simple conflict and merge. The simulator on the right visualizes the same commits and merge.", "ستبني ميزة صغيرة على فرع وتفتح طلب سحب وتحدّث الفرع من main وتحل تعارضاً بسيطاً وتدمج. يتصور المحاكي على اليمين الاعتمادات والدمج نفسها."),
    steps: [
      { id: "branch", title: bi("Create and push a feature branch", "أنشئ فرع ميزة وادفعه"), goal: bi("Isolate a change from main.", "اعزل تغييراً عن main."), explanation: [bi("Start from an up-to-date main. Create feature/recipe-list with git switch -c, make a focused change (add one line to README.md or a screen), commit and push with -u to set upstream. Confirm main is clean and unchanged.", "ابدأ من main محدث. أنشئ feature/recipe-list بـ git switch -c وأجرِ تغييراً مركزاً (أضف سطراً إلى README.md أو شاشة) واعتمد وادفع بـ -u لضبط التتبع. تأكد أن main نظيف ولم يتغير.")], code: [{ label: "Command Prompt", language: "text", code: `git switch main
git pull --ff-only
git switch -c feature/recipe-list
# edit README.md
git add README.md
git commit -m "Document recipe list feature"
git push -u origin feature/recipe-list` }], expected: bi("GitHub shows a new branch and offers to compare/pull request.", "يعرض GitHub فرعاً جديداً ويعرض المقارنة/طلب السحب."), verify: bi("Run git status on main and feature/recipe-list; main should have no new commit.", "شغّل git status على main وfeature/recipe-list؛ يجب ألا يكون على main commit جديد.") },
      { id: "pr", title: bi("Open a pull request with a useful description", "افتح طلب سحب بوصف مفيد"), goal: bi("Explain what changed, why and how it was tested.", "اشرح ماذا تغيّر ولماذا وكيف اختُبر."), explanation: [bi("Open the Compare & pull request banner on GitHub. Title the PR “Document recipe list feature”, describe the change in two or three bullets and mention how you verified it (for example, checked the README preview on the branch). Request a reviewer if you work in a team.", "افتح لافتة Compare & pull request على GitHub. سمِّ الطلب «Document recipe list feature» وصف التغيير في نقطتين أو ثلاث واذكر كيف تحققت منه (مثلاً معاينة README على الفرع). اطلب مراجعاً إن كنت تعمل ضمن فريق."), bi("Review the Files changed tab yourself before asking others. Look for accidental files, debug leftovers and unrelated edits.", "راجع تبويب Files changed بنفسك قبل سؤال الآخرين. ابحث عن ملفات عرضية وبقايا تصحيح وتعديلات غير ذات صلة.")], expected: bi("A PR exists with title, description, commits and Files changed diff.", "يوجد طلب سحب بعنوان ووصف واعتمادات وفروق ملفات."), verify: bi("The branch shows “Able to merge” or explains why it is behind/conflicting.", "يعرض الفرع «Able to merge» أو يشرح سبب تأخره أو تعارضه.") },
      { id: "update", title: bi("Update the branch from main and resolve a conflict", "حدّث الفرع من main وحل تعارضاً"), goal: bi("Practice integrating changes made on main while the feature was in progress.", "تدرّب على دمج تغييرات main أثناء تقدم الميزة."), explanation: [bi("On main (locally) add a different edit to the same line of README.md and push it. Now switch back to feature/recipe-list and run git merge main. Git reports a conflict in README.md. Open the file, keep a combined sentence, delete the three marker lines, git add README.md, commit and push.", "على main محلياً أضف تعديلاً مختلفاً للسطر نفسه في README.md وادفعه. ثم ارجع إلى feature/recipe-list وشغّل git merge main. يبلّغ Git عن تعارض في README.md. افتح الملف وأبقِ جملة مدمجة واحذف أسطر العلامات الثلاثة ثم git add README.md واعتمد وادفع."), bi("Refreshing GitHub shows the PR updated with the merge commit. An alternative team workflow is git rebase main before opening or updating the PR, which produces a linear history.", "تحديث GitHub يعرض الطلب محدثاً بـ commit الدمج. ومن سير عمل الفريق البديل git rebase main قبل فتح أو تحديث الطلب مما ينتج تاريخاً خطياً.")], code: [{ label: "Command Prompt", language: "text", code: `git switch feature/recipe-list
git merge main
# fix README.md markers
git add README.md
git commit -m "Merge main into feature/recipe-list"
git push` }], expected: bi("No conflict markers remain, the PR shows the new commit and GitHub says it is mergeable.", "لا تبقى علامات تعارض ويعرض الطلب الـ commit الجديد ويقول GitHub إنه قابل للدمج."), verify: bi("Open README.md and search for <<<<<<<; there must be no match.", "افتح README.md وابحث عن <<<<<<<؛ يجب ألا يوجد أي تطابق."), troubleshoot: [{ problem: bi("git merge main says “local changes would be overwritten”", "يقول git merge main إن التغييرات المحلية ستُستبدل"), fix: bi("Commit or stash your uncommitted changes first (git stash), merge, then git stash pop and resolve any new conflict.", "اعتمد تغييراتك غير المعتمدة أو خبّئها أولاً (git stash) ثم ادمج ثم git stash pop وحل أي تعارض جديد.") }] },
      { id: "merge", title: bi("Merge the pull request and clean up", "ادمج طلب السحب ونظّف"), goal: bi("Bring the reviewed change into main and return to a clean flow.", "أدخل التغيير المراجَع إلى main وعد إلى تدفق نظيف."), explanation: [bi("Click Merge pull request (or Squash and merge) on GitHub, then Delete branch. Locally switch to main, run git pull --ff-only to download the merged result, and delete your local branch with git branch -d feature/recipe-list. Run git branch --merged to confirm it was merged.", "انقر Merge pull request (أو Squash and merge) على GitHub ثم Delete branch. محلياً بدّل إلى main وشغّل git pull --ff-only لتنزيل النتيجة المدموجة واحذف فرعك المحلي عبر git branch -d feature/recipe-list. شغّل git branch --merged للتأكد من دمجه.")], code: [{ label: "Command Prompt", language: "text", code: `git switch main
git pull --ff-only
git branch -d feature/recipe-list
git log --oneline --graph --decorate -6` }], expected: bi("main contains the feature, the local branch is deleted and history shows the merge.", "يحتوي main على الميزة والفرع المحلي محذوف ويعرض التاريخ الدمج."), verify: bi("git status says your branch is up to date with origin/main and the working tree is clean.", "يقول git status إن فرعك محدث مع origin/main ومجلد العمل نظيف.") },
    ],
    finalResult: bi("You completed a full feature-branch lifecycle: branch, commit, push, PR, sync with main, resolve conflict, merge and clean up.", "أكملت دورة حياة فرع ميزة كاملة: فرع واعتماد ودفع وطلب سحب ومزامنة مع main وحل تعارض ودمج وتنظيف."),
  },
  pitfalls: {
    intro: bi("Branch problems usually mean work landed in the wrong place or two histories diverged. Read the exact Git status before acting.", "مشاكل الفروع تعني عادةً أن العمل وصل إلى المكان الخطأ أو أن تاريخين تباعدا. اقرأ حالة Git الدقيقة قبل التصرف."),
    items: [
      { id: "pitfall-commit-on-main", title: bi("Committing directly to main", "الاعتماد مباشرة على main"), wrong: { label: "Command Prompt", language: "text", code: `git switch main\ngit add .\ngit commit -m "half-finished cleanup"\n# now main has unreviewed work`, explanation: bi("Many repositories protect main and reject direct pushes; others accept it and break the shared branch.", "تحمي مستودعات كثيرة main وترفض الدفع المباشر؛ وأخرى تقبله فتكسر الفرع المشترك.") }, why: bi("main should stay deployable. Half-finished commits bypass review and CI on the PR and can block teammates from pulling.", "يجب أن يبقى main قابلاً للنشر. تتجاوز الاعتمادات غير المكتملة المراجعة وCI على طلب السحب ويمكن أن تمنع الزملاء من السحب."), error: "remote: error: GH006: Protected branch update failed for refs/heads/main.", fix: { label: "Command Prompt", language: "text", code: `git switch -c feature/salvage-cleanup
# the commits move with you; main is reset only if you already committed there:
git switch main
git reset --hard origin/main
git switch feature/salvage-cleanup` }, fixExplanation: bi("Move unfinished commits to a branch and reset main to origin/main before starting a PR; use branch protection to prevent repeats.", "انقل الاعتمادات غير المكتملة إلى فرع وأعد main إلى origin/main قبل بدء طلب السحب؛ واستخدم حماية الفروع لمنع التكرار.") },
      { id: "pitfall-behind", title: bi("Diverged branch and rejected push", "فرع متباعد ودفع مرفوض"), wrong: { label: "Command Prompt", language: "text", code: `git push origin feature/recipe-list\n# ! [rejected] feature/recipe-list -> feature/recipe-list (non-fast-forward)\ngit push --force origin feature/recipe-list`, explanation: bi("The remote branch has commits you do not have locally, and force-pushing deletes them.", "يحتوي الفرع البعيد على commits لا تملكها محلياً وforce-push يحذفها.") }, why: bi("Non-fast-forward means your local branch lacks commits from the remote. Force-pushing overwrites remote history and harms teammates using the branch.", "تعني non-fast-forward أن فرعك المحلي يفتقر إلى commits من البعيد. ويستبدل force-push التاريخ البعيد ويضر بالزملاء الذين يستخدمون الفرع."), error: "! [rejected] feature/recipe-list -> feature/recipe-list (non-fast-forward)", fix: { label: "Command Prompt", language: "text", code: `git pull --rebase origin feature/recipe-list\n# resolve any conflict, then:\ngit push origin feature/recipe-list` }, fixExplanation: bi("Pull the remote commits first and replay yours on top; only use --force-with-lease on branches that nobody else uses.", "اسحب commits البعيدة أولاً وأعد تشغيل اعتماداتك فوقها؛ ولا تستخدم --force-with-lease إلا على فروع لا يستخدمها أحد غيرك.") },
      { id: "pitfall-huge-pr", title: bi("A pull request that changes everything", "طلب سحب يغيّر كل شيء"), wrong: { label: "Command Prompt", language: "text", code: `git switch feature/everything\ngit add .\ngit commit -m "big update"\n# 38 files changed, unrelated formatting and debug logs included`, explanation: bi("A giant PR cannot be reviewed carefully and hides accidental files and secrets.", "لا يمكن مراجعة طلب سحب عملاق بعناية ويخفي الملفات العرضية والأسرار.") }, why: bi("Reviewers miss bugs in large diffs, unrelated changes make rollback hard and accidental .env or build files can leak.", "يفوّت المراجعون الأخطاء في الفروق الكبيرة وتصعّب التغييرات غير ذات الصلة التراجع ويمكن أن تنكشف ملفات .env أو البناء العرضية."), error: "Reviewer requests split into smaller PRs; checks fail on unrelated files.", fix: { label: "Command Prompt", language: "text", code: `git add app/recipe-list.tsx README.md
git commit -m "Add recipe list screen"
git status   # inspect remaining untracked files before adding more` }, fixExplanation: bi("Stage files explicitly, split unrelated work into separate branches/PRs and run git diff --staged before committing.", "جهّز الملفات صراحة واقسم العمل غير ذي الصلة إلى فروع وطلبات منفصلة وشغّل git diff --staged قبل الاعتماد.") },
    ],
  },
  practice: {
    intro: bi("Use your GitHub repository and record links to real PRs and command output. The simulator is for rehearsing the lifecycle without network access.", "استخدم مستودع GitHub وسجّل روابط طلبات سحب حقيقية ومخرجات أوامر. المحاكي للتدرب على دورة الحياة دون اتصال بالشبكة."),
    tasks: [
      { id: "practice-pr", kind: "command", title: bi("Ship one feature through a pull request", "أطلق ميزة عبر طلب سحب"), instructions: [bi("Create a feature branch from updated main, make a focused commit, push it and open a PR on GitHub with a description and a Files changed self-review.", "أنشئ فرع ميزة من main محدث واعتمد commitاً مركزاً وادفعه وافتح طلب سحب على GitHub بوصف ومراجعة ذاتية لتبويب Files changed."), bi("While the PR is open, make a second commit on main (in a separate PR or directly if allowed), merge it, then update your feature branch from main and push. Save the PR URL.", "بينما الطلب مفتوح اعتمد commitاً ثانياً على main (في طلب منفصل أو مباشرة إن سُمح) وادمجه ثم حدّث فرع ميزتك من main وادفع. احفظ رابط الطلب.")], hints: [bi("Use git fetch origin and git status to see whether main is behind before starting.", "استخدم git fetch origin وgit status لترى إن كان main متأخراً قبل البدء."), bi("If GitHub reports conflicts, resolve locally with git merge main as in the walkthrough.", "إذا أبلغ GitHub عن تعارضات فاحلها محلياً بـ git merge main كما في الشرح.")], solution: { label: "Command Prompt", language: "text", code: `git switch main\ngit pull --ff-only
git switch -c feature/shopping-list
# edit and commit
git push -u origin feature/shopping-list
# open PR on GitHub, then:
git switch main\ngit pull --ff-only
git switch feature/shopping-list
git merge main
git push` }, expected: bi("A merged PR visible on GitHub and a clean local main synced with origin/main.", "طلب سحب مدموج ظاهر على GitHub وmain محلي نظيف متزامن مع origin/main."), verify: bi("Run git branch -a and git log --oneline --graph --all -10 to see the merged topology.", "شغّل git branch -a وgit log --oneline --graph --all -10 لرؤية بنية الدمج.") },
      { id: "practice-conflict", kind: "manual", title: bi("Reproduce and document a conflict", "أعد إنتاج تعارض ووثّقه"), instructions: [bi("Create two branches from the same commit that edit the same line of README.md differently. Merge the first into main, then try to merge main into the second.", "أنشئ فرعين من الـ commit نفسه يعدّلان السطر نفسه في README.md بشكل مختلف. ادمج الأول في main ثم حاول دمج main في الثاني."), bi("Capture the conflict message, show the markers and write down each command you used to resolve and continue. Save the final README diff.", "التقط رسالة التعارض واعرض العلامات واكتب كل أمر استخدمته للحل والمتابعة. احفظ فرق README النهائي.")], hints: [bi("Use git switch -c branch-a and branch-b before editing so both start from the same base.", "استخدم git switch -c branch-a وbranch-b قبل التعديل ليبدآ من الأساس نفسه."), bi("Delete all three marker lines (<<<<<<<, =======, >>>>>>>) — forgetting one leaves invalid text.", "احذف أسطر العلامات الثلاثة كلها (<<<<<<< و======= و>>>>>>>) — نسيان واحد يترك نصاً غير صالح.")], solution: { label: "Example conflict resolution", language: "text", code: `git merge main
# both modified: README.md
# edit README.md to combine both sentences
git add README.md
git commit -m "Resolve README conflict"
git log --oneline --graph --all -6` }, expected: bi("A documented conflict with markers, resolution steps and a merge commit.", "تعارض موثق بعلاماته وخطوات حله وcommit الدمج."), verify: bi("Search README.md for conflict markers and confirm none remain; confirm both edits survived.", "ابحث في README.md عن علامات التعارض وتأكد من عدم بقائها؛ وتأكد من بقاء التعديلين.") },
    ],
    rubricIntro: bi("Attach your PR link and conflict notes, then tick the rubric below.", "أرفق رابط طلب السحب وملاحظات التعارض ثم حدّد معايير أدناه."),
  },
  review: {
    quiz: [
      { id: "quiz-branch", kind: "mcq", prompt: bi("What is a Git branch, most precisely?", "ما هو فرع Git بدقة؟"), options: [{ text: bi("A movable pointer to a commit.", "مؤشر متحرك إلى commit."), correct: true, feedback: bi("Correct. Creating a branch writes a new ref; committing advances it.", "صحيح. إنشاء فرع يكتب مرجعاً جديداً؛ والاعتماد يحرّكه للأمام.") }, { text: bi("A full copy of the project folder on disk.", "نسخة كاملة من مجلد المشروع على القرص."), feedback: bi("Incorrect. Git stores branches as tiny refs, not folder copies.", "غير صحيح. يخزّن Git الفروع كمراجع صغيرة لا نسخ مجلدات.") }, { text: bi("A GitHub-only feature that does not exist locally.", "ميزة GitHub فقط لا توجد محلياً."), feedback: bi("Incorrect. Branches are core Git; GitHub adds PRs on top.", "غير صحيح. الفروع جزء أساسي من Git؛ ويضيف GitHub طلبات السحب فوقها.") }, { text: bi("A saved stash of uncommitted changes.", "حفظ مخبأ للتغييرات غير المعتمدة."), feedback: bi("Incorrect. That describes git stash, a separate mechanism.", "غير صحيح. ذلك يصف git stash وهي آلية منفصلة.") }] },
      { id: "quiz-pr", kind: "mcq", prompt: bi("Which item does NOT belong in a good pull request?", "أي عنصر لا ينتمي إلى طلب سحب جيد؟"), options: [{ text: bi("A .env file with production API keys.", "ملف .env يحتوي مفاتيح API للإنتاج."), correct: true, feedback: bi("Correct — it must never be there. Secrets in Git history are compromised even if deleted later.", "صحيح — لا يجب أن يوجد أبداً. الأسرار في تاريخ Git مكشوفة حتى لو حُذفت لاحقاً.") }, { text: bi("A short description of what changed and why.", "وصف قصير لما تغيّر ولماذا."), feedback: bi("Incorrect. That is exactly what reviewers need.", "غير صحيح. هذا بالضبط ما يحتاجه المراجعون.") }, { text: bi("The linked issue or task.", "المشكلة أو المهمة المرتبطة."), feedback: bi("Incorrect. Linking context helps reviewers and future readers.", "غير صحيح. ربط السياق يساعد المراجعين والقراء لاحقاً.") }, { text: bi("Steps explaining how it was tested.", "خطوات توضح كيف اختُبر."), feedback: bi("Incorrect. Testing evidence belongs in a PR description.", "غير صحيح. دليل الاختبار مكانه وصف طلب السحب.") }] },
      { id: "quiz-force", kind: "mcq", prompt: bi("A teammate says your PR branch is behind main. What is the safe way to update it?", "يقول زميل إن فرع طلبك متأخر عن main. ما الطريقة الآمنة لتحديثه؟"), options: [{ text: bi("git merge main on your branch (or rebase if only you use the branch), resolve conflicts, then push.", "git merge main على فرعك (أو rebase إن كنت الوحيد الذي يستخدمه) وحل التعارضات ثم ادفع."), correct: true, feedback: bi("Correct. Merge preserves shared history; rebase is fine only for private branches.", "صحيح. يحفظ الدمج التاريخ المشترك؛ وإعادة الأساس مناسبة للفروع الخاصة فقط.") }, { text: bi("git push --force origin main.", "git push --force origin main."), feedback: bi("Incorrect. Force-pushing main can erase teammates' commits and is usually blocked.", "غير صحيح. force-push على main قد يمحو commits الزملاء ويُمنع عادةً.") }, { text: bi("Delete the branch and start over every time main changes.", "احذف الفرع وابدأ من جديد كلما تغيّر main."), feedback: bi("Incorrect. Unnecessary and loses review context.", "غير صحيح. غير ضروري ويفقد سياق المراجعة.") }, { text: bi("Copy main's files manually into your branch without Git.", "انسخ ملفات main يدوياً إلى فرعك دون Git."), feedback: bi("Incorrect. That bypasses history and hides conflicts instead of resolving them.", "غير صحيح. يتجاوز التاريخ ويخفي التعارضات بدلاً من حلها.") }] },
    ],
    interview: [
      { question: bi("Describe a feature-branch workflow from picking a task to merging it.", "صف سير عمل فرع الميزة من اختيار المهمة إلى دمجها."), answer: bi("Start from updated main (git switch main; git pull --ff-only), create a descriptive branch (git switch -c feature/xyz), commit focused changes, push with -u, open a pull request with description and test evidence, respond to review and CI. If main advanced, merge or rebase main into the branch, resolve conflicts, push, then merge the PR on GitHub and delete the branch locally and remotely. Finally pull main locally.", "ابدأ من main محدث (git switch main ثم git pull --ff-only) وأنشئ فرعاً وصفياً (git switch -c feature/xyz) واعتمد تغييرات مركزة وادفع بـ -u وافتح طلب سحب بوصف ودليل اختبار واستجب للمراجعة وCI. إذا تقدم main فادمج أو أعد أساس main في الفرع وحل التعارضات وادفع ثم ادمج الطلب على GitHub واحذف الفرع محلياً وبعيداً. وأخيراً اسحب main محلياً.") },
      { question: bi("What causes a merge conflict and how do you resolve one safely?", "ما سبب تعارض الدمج وكيف تحله بأمان؟"), answer: bi("A conflict occurs when two branches change the same lines (or one deletes a file the other edits) since their common ancestor. Git stops and inserts conflict markers. Open each conflicted file, keep the intended combination of code, remove markers, stage the file with git add and finish the merge commit (or git rebase --continue). Then run tests before pushing; never blindly choose “ours” or “theirs” without reviewing.", "يحدث التعارض عندما يغيّر فرعان السطور نفسها (أو يحذف أحدهما ملفاً يعدّله الآخر) منذ سلفهما المشترك. يتوقف Git ويدرج علامات التعارض. افتح كل ملف متعارض وأبقِ المزيج المقصود من الكود واحذف العلامات وجهّز الملف بـ git add وأكمل commit الدمج (أو git rebase --continue). ثم شغّل الاختبارات قبل الدفع؛ ولا تختر «ours» أو «theirs» عشوائياً دون مراجعة.") },
    ],
    summary: [
      bi("Branches are movable pointers; HEAD points to the checked-out branch and main stays untouched until merge.", "الفروع مؤشرات متحركة؛ وHEAD يشير إلى الفرع المفتوح ويبقى main دون تغيير حتى الدمج."),
      bi("Create feature branches from updated main, push with -u, open a PR and keep each PR small and reviewed.", "أنشئ فروع ميزات من main محدث وادفع بـ -u وافتح طلب سحب وأبقِ كل طلب صغيراً ومراجَعاً."),
      bi("Sync with main using merge or private rebase, resolve conflicts by editing markers, staging and completing the operation.", "زامن مع main بالدمج أو إعادة الأساس الخاصة وحل التعارضات بتحرير العلامات والتجهيز وإكمال العملية."),
      bi("Delete merged branches and never force-push shared history.", "احذف الفروع المدموجة ولا تستخدم force-push على التاريخ المشترك."),
    ],
    mastery: [
      bi("I created a feature branch, committed, pushed and opened a pull request.", "أنشأت فرع ميزة واعتمدت ودفعت وفتحت طلب سحب."),
      bi("I updated my branch from main and documented a resolved conflict.", "حدّثت فرعي من main ووثّقت تعارضاً محلولاً."),
      bi("I merged a PR and cleaned up the local and remote branches.", "دمجت طلب سحب ونظّفت الفروع المحلية والبعيدة."),
      bi("I can explain non-fast-forward rejections and why force-push is dangerous.", "أستطيع شرح رفض non-fast-forward ولماذا force-push خطير."),
    ],
  },
};
