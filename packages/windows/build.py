"""Run after npm run build, using .NET 10 and the locked WebView2 package."""
from pathlib import Path
import subprocess, zipfile, os, json
root = Path(__file__).resolve().parents[2]
os.chdir(root)
project = Path("packages/windows/NativeLab.csproj")
out = Path("exports")
out.mkdir(exist_ok=True)
assert Path("dist/index.html").is_file()
assert f'<Version>{json.loads(Path("package.json").read_text())["version"]}</Version>' in project.read_text()
subprocess.run(["dotnet", "restore", project, "--locked-mode"], check=True)
with zipfile.ZipFile(out / "desktop.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for f in sorted(Path("dist").rglob("*")):
        if f.is_file() and ".vite" not in f.parts:
            archive.write(f, f.relative_to("dist"))
    archive.write("LICENSE")
    nuget = Path(os.environ.get("NUGET_PACKAGES", Path.home() / ".nuget/packages"))
    webview = json.loads((project.parent / "packages.lock.json").read_text())["dependencies"]["net10.0-windows7.0"]["Microsoft.Web.WebView2"]["resolved"]
    archive.write(nuget / "microsoft.web.webview2" / webview / "LICENSE.txt", "WebView2-LICENSE.txt")
subprocess.run(["dotnet", "publish", project, "-c", "Release", "--no-restore", "-o", out / "windows"], check=True)
