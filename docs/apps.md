# Native Lab 0.1 for Windows and Android

[Download the release](https://github.com/gamal-sherif/native-lab/releases/tag/v0.1.0) · [Try the web app](https://gamal-sherif.github.io/native-lab/) · [First exercise](../README.md#try-a-first-exercise)

Both apps bundle the same course, code runners, practice labs and Project Studio as the website. The learning app runs locally. Building an exported Expo project still requires the usual tools and dependencies.

## Windows x64

Open the portable EXE on 64-bit Windows 10 or 11. It includes .NET and uses [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/). Install the runtime if it is missing. The executable has no Authenticode signature, so Windows may show an unknown-publisher warning. Only use the official release and check the hash before opening the file.

## Android

Download the APK on Android 8.0 or later with an up-to-date Android System WebView. Open the file and follow the system installer. This is a direct download outside Google Play. The APK requests no internet or broad storage permission. Use the Android document picker to save or restore files. Individual exports are limited to 24 MB.

The package ID is `io.github.gamal_sherif.nativelab`. The SHA-256 fingerprint of the Android signing certificate is

```text
80:19:5F:B5:3F:75:44:58:FD:0E:84:4C:E0:1A:0F:4D:8C:94:1F:B6:57:D4:AE:07:3D:F8:A5:4A:92:AE:3F:6D
```

## Keep your progress

Each app and the website store progress separately. In Settings, export a full workspace backup and import it on the destination device. Keep a backup before updating, clearing app data or uninstalling. The apps use bundled files, so install a new release to update the course.

## Verify your download

Compare the result with the matching entry in SHA256SUMS.txt from the release. In PowerShell, run the command for the file you downloaded.

```powershell
Get-FileHash .\Native-Lab-0.1-Windows-x64.exe -Algorithm SHA256
Get-FileHash .\Native-Lab-0.1-Android.apk -Algorithm SHA256
```

## Build from source

Run `npm ci` and `npm run build` with Node 24.15 or later in the 24.x series and the default base path. Run the following commands from the repository root.

- Windows x64 — use the .NET 10 SDK (10.0.405), Python 3 and `python packages/windows/build.py`. The output is `exports/windows/NativeLab.exe`. Launch with `--smoke-test` on Windows to check guest onboarding and project validation in a temporary profile.
- Android — use Linux, JDK 21, zip, Android SDK Platform 35 and Build Tools 35.0.0. Set `ANDROID_HOME`, `NATIVE_LAB_KEYSTORE` (a path outside the repository) and `NATIVE_LAB_ANDROID_PASSWORD` in the environment. Use your own PKCS12 keystore with alias `native-lab`. Run `bash packages/android/build.sh`. The output is `exports/NativeLab.apk`. Locally signed builds cannot update the official APK.

The manual **Build Native Lab apps** workflow runs on main and uses the repository secrets `NATIVE_LAB_ANDROID_KEYSTORE` (base64 PKCS12) and `NATIVE_LAB_ANDROID_PASSWORD`. Only run it on reviewed code. The workflow tests both packages and stores temporary build artifacts. Publishing a release is a separate step.
