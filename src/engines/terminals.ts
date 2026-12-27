export const terminals = {
  cmd: {
    label: "Windows · CMD",
    name: "Command Prompt",
    home: "C:\\Users\\you",
    location: "cd",
    list: "dir /a",
    read: "type",
    create: "type nul > ",
    remove: "del",
    status: "echo %ERRORLEVEL%",
    homeArg: "%USERPROFILE%",
    prompt: ">",
  },
  powershell: {
    label: "Windows · PowerShell",
    name: "PowerShell",
    home: "C:\\Users\\you",
    location: "Get-Location",
    list: "Get-ChildItem -Force",
    read: "Get-Content",
    create: "New-Item -ItemType File -Path ",
    remove: "Remove-Item",
    status: "$LASTEXITCODE",
    homeArg: "$HOME",
    prompt: ">",
  },
  linux: {
    label: "Linux · Bash",
    name: "Bash",
    home: "/home/you",
    location: "pwd",
    list: "ls -a",
    read: "cat",
    create: "touch ",
    remove: "rm",
    status: "echo $?",
    homeArg: "$HOME",
    prompt: "$",
  },
  macos: {
    label: "macOS · Zsh",
    name: "Zsh",
    home: "/Users/you",
    location: "pwd",
    list: "ls -a",
    read: "cat",
    create: "touch ",
    remove: "rm",
    status: "echo $?",
    homeArg: "$HOME",
    prompt: "%",
  },
} as const;
export type TerminalId = keyof typeof terminals;
export function isTerminal(value: unknown): value is TerminalId {
  return typeof value === "string" && Object.hasOwn(terminals, value);
}
export function profile(id: TerminalId) {
  const spec = terminals[id];
  const unix = id === "linux" || id === "macos";
  const sep = unix ? "/" : "\\";
  const folder =
    spec.homeArg + sep + "native-lab-projects" + sep + "mobile-lab";
  const write = (text: string, file: string) =>
    id === "powershell"
      ? "Set-Content -Path " + file + ' -Value "' + text + '"'
      : id === "cmd"
        ? "echo " + text + "> " + file
        : 'echo "' + text + '" > ' + file;
  return {
    ...spec,
    id,
    unix,
    sep,
    folder,
    write,
    display: (path: string) =>
      spec.home + (path ? sep + path.replaceAll("/", sep) : ""),
    make:
      id === "powershell"
        ? "New-Item -ItemType Directory -Force -Path"
        : unix
          ? "mkdir -p"
          : "mkdir",
    help: [
      spec.location,
      spec.list,
      "cd folder",
      "mkdir folder",
      spec.create + "note.txt",
      write("Hello", "note.txt"),
      spec.read + " note.txt",
      spec.remove + " note.txt",
    ].join("\n"),
  };
}
