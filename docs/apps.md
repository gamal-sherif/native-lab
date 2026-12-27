# Native Lab desktop and Android apps

[Download the release](https://github.com/gamal-sherif/native-lab/releases/latest) · [Try the web app](https://gamal-sherif.github.io/native-lab/) · [First exercise](../README.md#try-a-first-exercise)

All installed apps bundle the same course, code runners, practice labs and Project Studio as the website. The learning app runs locally. Building an exported Expo project still requires the usual tools and dependencies.

## Windows x64

Open the portable EXE on 64-bit Windows 10 or 11. It includes .NET and uses [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/). Install the runtime if it is missing. The executable has no Authenticode signature, so Windows may show an unknown-publisher warning. Only use the official release and check the hash before opening the file.

## Android

Download the APK on Android 8.0 or later with an up-to-date Android System WebView. Open the file and follow the system installer. This is a direct download outside Google Play. The APK requests no internet or broad storage permission. Use the Android document picker to save or restore files. Individual exports are limited to 24 MB.

The package ID is `io.github.gamal_sherif.nativelab`. The SHA-256 fingerprint of the Android signing certificate is

```text
80:19:5F:B5:3F:75:44:58:FD:0E:84:4C:E0:1A:0F:4D:8C:94:1F:B6:57:D4:AE:07:3D:F8:A5:4A:92:AE:3F:6D
```

## macOS

Download the DMG matching your processor (arm64 for Apple Silicon, x86_64 for Intel). Requires macOS 13 or later with an up-to-date system WebKit. Mount the disk image and move Native Lab to Applications. The build is ad-hoc signed and is not notarized by Apple, so Gatekeeper may warn or prevent launch. Verify the published checksum and follow Apple's guidance for opening software from a known developer if needed.

## Linux x64

The DEB is built for Ubuntu 24.04 and compatible distributions using GTK 3 and WebKitGTK 4.1. Install using `sudo apt install ./Native-Lab-0.1.1-Linux-amd64.deb`. The AppImage is a portable package for compatible x86_64 systems **with GTK 3 and WebKitGTK 4.1 already installed**. On Ubuntu 24.04 install those libraries using `sudo apt install libgtk-3-0t64 libwebkit2gtk-4.1-0`. Make the AppImage executable, then open it. If FUSE is unavailable, run it with `--appimage-extract-and-run`.

Both desktop packages use a loopback-only HTTP server bound to 127.0.0.1:41873 for bundled content. Close other Native Lab instances if that port is in use. No local service stays running when the app exits.

## Keep your progress

Each app and the website store progress separately. In Settings, export a full workspace backup and import it on the destination device. Keep a backup before updating, clearing app data or uninstalling. The apps use bundled files, so install a new release to update the course.

## Verify your download

Compare the result with the matching entry in SHA256SUMS.txt from the release. In PowerShell, run the command for the file you downloaded.

```powershell
Get-FileHash .\Native-Lab-0.1.1-Windows-x64.exe -Algorithm SHA256
Get-FileHash .\Native-Lab-0.1.1-Android.apk -Algorithm SHA256
```

## Build from source

Run `npm ci` and `npm run build` with Node 24.15 or later in the 24.x series and the default base path. Run the following commands from the repository root.

- Windows x64 — use the .NET 10 SDK (10.0.405), Python 3 and `python packages/windows/build.py`. The output is `exports/windows/NativeLab.exe`. Launch with `--smoke-test` on Windows to check guest onboarding and project validation in a temporary profile.
- Android — use Linux, JDK 21, zip, Android SDK Platform 35 and Build Tools 35.0.0. Set `ANDROID_HOME`, `NATIVE_LAB_KEYSTORE` (a path outside the repository) and `NATIVE_LAB_ANDROID_PASSWORD` in the environment. Use your own PKCS12 keystore with alias `native-lab`. Run `bash packages/android/build.sh`. The output is `exports/NativeLab.apk`. Locally signed builds cannot update the official APK.

- macOS — on macOS with Xcode command line tools, run `bash packages/macos/build.sh`. The script launches its native WebKit smoke test and creates a DMG for the current architecture.
- Linux — on Ubuntu 24.04 x64, install the GTK 3 and WebKitGTK 4.1 development packages and obtain the official appimagetool. Set `APPIMAGETOOL` to its executable path and run `bash packages/linux/build.sh`.

The manual **Build Native Lab apps** workflow runs on main and uses the repository secrets `NATIVE_LAB_ANDROID_KEYSTORE` (base64 PKCS12) and `NATIVE_LAB_ANDROID_PASSWORD`. Only run it on reviewed code. The workflow tests all platforms and stores temporary build artifacts. Select its publish option to create a release only after all platform jobs succeed.
