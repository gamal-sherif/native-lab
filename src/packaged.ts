// Only the two installed apps map these HTTPS origins to bundled assets.
export const androidApp = typeof location !== "undefined" && location.hostname === "appassets.androidplatform.net";
export const packagedApp = androidApp || (typeof location !== "undefined" && location.hostname === "nativelab.example");

type AndroidFiles = { save(name: string, data: string): void; printPage(): void };
const files = () => (window as Window & { NativeLabFiles?: AndroidFiles }).NativeLabFiles;

export function saveFile(name: string, blob: Blob) {
  const bridge = androidApp && files();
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
  const bridge = androidApp && files();
  if (bridge) bridge.printPage();
  else window.print();
}
