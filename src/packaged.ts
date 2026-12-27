// Installed apps serve bundled assets from a fixed local origin.
export const androidApp = typeof location !== "undefined" && location.hostname === "appassets.androidplatform.net";
export const packagedApp = androidApp || (typeof location !== "undefined" && (location.hostname === "nativelab.example" || location.origin === "http://127.0.0.1:41873"));

type AndroidFiles = { save(name: string, data: string): void; printPage(): void };
const files = () => (window as Window & { NativeLabFiles?: AndroidFiles }).NativeLabFiles;

export function saveFile(name: string, blob: Blob) {
  const bridge = packagedApp && files();
  if (bridge) {
    const reader = new FileReader();
    reader.onload = () => bridge.save(name, String(reader.result).split(",")[1]);
    reader.onerror = () => window.alert("Could not prepare this file.");
    reader.readAsDataURL(blob);
    return;
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}

export function printPage() {
  const bridge = packagedApp && files();
  if (bridge) bridge.printPage();
  else window.print();
}
