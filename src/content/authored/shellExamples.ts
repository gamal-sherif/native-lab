import { profile, type TerminalId } from "../../engines/terminals";
import { terminalLesson } from "./terminalLesson";
import { bi, type AuthoredLesson } from "./types";

function platform(id: TerminalId) {
  const shell = profile(id);
  const ps = id === "powershell",
    mac = id === "macos";
  return {
    ...shell,
    ps,
    sdk: mac
      ? "$HOME/Library/Android/sdk"
      : id === "linux"
        ? "$HOME/Android/Sdk"
        : ps
          ? "$env:LOCALAPPDATA\\Android\\Sdk"
          : "%LOCALAPPDATA%\\Android\\Sdk",
    java: mac
      ? "/Applications/Android Studio.app/Contents/jbr/Contents/Home"
      : "/opt/android-studio/jbr",
    node: ps
      ? "Get-Command node"
      : shell.unix
        ? "command -v node"
        : "where node",
    env: ps
      ? "$env:ANDROID_HOME"
      : shell.unix
        ? "$ANDROID_HOME"
        : "%ANDROID_HOME%",
  };
}

// Only shell lines are adapted. Preserve source files, JS expressions and JSON as written.
export function commands(text: string, id: TerminalId) {
  const s = platform(id);
  return text
    .split("\n")
    .map((line) => {
      if (/^Start-Process emulator/.test(line) && !s.ps)
        return s.unix
          ? "emulator -avd Pixel_8_API_35 &"
          : 'start "" emulator -avd Pixel_8_API_35';
      if (/^mkdir .* \| Out-Null/.test(line)) return line.split(" |")[0];
      if (line.startsWith("adb logcat "))
        return s.unix ? line.replace(/\*:[A-Z]/g, "'$&'") : line;
      if (id === "cmd") return line;
      if (line === "echo Recipe app > README.md")
        return s.write("Recipe app", "README.md");
      if (line.startsWith('set "ANDROID_HOME='))
        return (
          (s.ps ? "$env:ANDROID_HOME = " : "export ANDROID_HOME=") +
          '"' +
          s.sdk +
          '"'
        );
      if (line.startsWith('set "Path='))
        return s.ps
          ? '$env:Path = "$env:ANDROID_HOME\\platform-tools;$env:ANDROID_HOME\\emulator;$env:Path"'
          : 'export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"';
      if (line.startsWith('set "JAVA_HOME=')) {
        if (s.ps) return line.replace('set "JAVA_HOME=', '$env:JAVA_HOME = "');
        return (
          'export JAVA_HOME="' +
          (line.includes("jdk-23") ? "/path/to/jdk-23" : s.java) +
          '"'
        );
      }
      if (/^# persist/i.test(line))
        return "# Adjust the example paths to match SDK Manager.";
      if (line.startsWith('set "ANDROID_SERIAL='))
        return s.ps
          ? '$env:ANDROID_SERIAL = "R5CT1234"'
          : 'export ANDROID_SERIAL="R5CT1234"';
      if (line.startsWith("ANDROID_HOME=")) return "ANDROID_HOME=" + s.sdk;
      if (line === "cd") return s.location;
      if (line === "where node") return s.node;
      if (line === "echo %ANDROID_HOME%")
        return s.ps ? s.env : 'echo "$ANDROID_HOME"';
      if (line.startsWith('findstr "is-number"'))
        return s.ps
          ? 'Select-String -Pattern "is-number" -Path package.json,package-lock.json'
          : 'grep "is-number" package.json package-lock.json';
      if (line.startsWith("rmdir /s /q "))
        return (
          (s.ps ? "Remove-Item -Recurse -Force " : "rm -r ") +
          line.slice("rmdir /s /q ".length)
        );
      if (line.startsWith("del ")) return s.remove + line.slice(3);
      if (/^dir(?: |$)/.test(line))
        return line.replace(/^dir/, s.ps ? "Get-ChildItem" : "ls");
      if (line.startsWith("REM ")) return "# " + line.slice(4);
      if (line.startsWith(".\\gradlew.bat") && s.unix)
        return line.replace(".\\gradlew.bat", "./gradlew");
      if (/^(?:type [\w.\\/-]+$|cd |mkdir |move |npx tsc )/.test(line)) {
        const pathLine = line
          .replace(/^type /, s.read + " ")
          .replace(/^move /, s.ps ? "Move-Item " : "mv ")
          .replaceAll("%USERPROFILE%", "$HOME");
        return s.unix ? pathLine.replaceAll("\\", "/") : pathLine;
      }
      return line;
    })
    .join("\n");
}

export function lessonForShell(
  source: AuthoredLesson | undefined,
  id: TerminalId,
) {
  if (!source) return source;
  const s = platform(id);
  if (
    (id === "cmd" && source.demo !== "androidSetup") ||
    source.moduleId === "m02"
  )
    return source;
  const data =
    source.demo === "terminal"
      ? terminalLesson(structuredClone(source), id)
      : structuredClone(source);
  function visit(obj: Record<string, unknown>) {
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === "object" && value !== null) {
        visit(value as Record<string, unknown>);
        continue;
      }
      if (typeof value !== "string") continue;
      if (key === "code") {
        if (obj.language === "text" || obj.language === "bash")
          obj[key] = commands(value, id);
      } else if (["label", "en", "ar", "output", "error"].includes(key)) {
        obj[key] = value
          .replaceAll("Command Prompt", s.name)
          .replaceAll("where node", s.node)
          .replaceAll("%ANDROID_HOME%", s.env)
          .replaceAll(
            "%ANDROID_SERIAL%",
            s.ps
              ? "$env:ANDROID_SERIAL"
              : s.unix
                ? "$ANDROID_SERIAL"
                : "%ANDROID_SERIAL%",
          );
      }
    }
  }
  visit(data);
  if (data.demo === "toolchain") {
    data.overview.prerequisites[0] = bi(
      "Check the working folder with " +
        s.location +
        " and create a directory with mkdir.",
      "تحقق من مجلد العمل باستخدام " +
        s.location +
        " وأنشئ مجلداً باستخدام mkdir.",
    );
    if (s.unix)
      data.walkthrough.steps[1].explanation[0] = bi(
        "Choose the Node.js LTS installation for " +
          (id === "macos" ? "macOS" : "Linux") +
          " at nodejs.org. Open a fresh terminal and check which Node is first on PATH.",
        "اختر إصدار Node.js LTS لنظامك من nodejs.org وافتح طرفية جديدة للتحقق من مسار Node.",
      );
  }
  if (data.demo === "expoStructure")
    data.walkthrough.steps[0].explanation[0] = bi(
      "In mobile-lab, list the project and inspect the app folder. Find the route files before opening the code.",
      "اعرض محتويات المشروع ومجلد app داخل mobile-lab وحدد ملفات المسارات قبل فتح الكود.",
    );
  if (data.demo === "androidSetup" && id !== "cmd") {
    const sdk = bi(
      "Copy Android SDK Location from SDK Manager. The example uses " +
        s.sdk +
        ". Adjust this and any JDK path to match your installation.",
      "انسخ مسار Android SDK من SDK Manager. يستخدم المثال " +
        s.sdk +
        ". عدّل مسار الحزمة وJDK حسب مكان التثبيت.",
    );
    const persist = bi(
      "These settings apply to the current session. To keep them, use " +
        (s.ps
          ? "Windows environment variables"
          : id === "macos"
            ? "~/.zshrc"
            : "~/.bashrc") +
        " and reopen " +
        s.name +
        ".",
      "تسري هذه الإعدادات على الجلسة الحالية. للحفظ استخدم " +
        (s.ps
          ? "متغيرات بيئة Windows"
          : id === "macos"
            ? "~/.zshrc"
            : "~/.bashrc") +
        " ثم أعد فتح الطرفية.",
    );
    data.concept.sections[1].body[0] = sdk;
    data.walkthrough.steps[1].explanation = [sdk, persist];
    data.walkthrough.steps[1].verify = bi(
      "Run adb --version and emulator -version. Verify the SDK path in the same session.",
      "شغّل adb --version وemulator -version وتأكد من مسار الحزمة في الجلسة نفسها.",
    );
    data.pitfalls.items[0].fixExplanation = persist;
    data.concept.check.prompt = bi(
      "Your shell cannot find adb after Android Studio installation. What should you check first?",
      "لا تعثر الطرفية على adb بعد تثبيت Android Studio. ماذا تفحص أولاً؟",
    );
  }
  return data;
}
