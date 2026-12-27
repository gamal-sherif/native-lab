#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
version=$(node -p "require('./package.json').version")
out="$PWD/exports/linux"
root="$out/deb"
lib="$root/usr/lib/native-lab"
mkdir -p "$lib/site" "$root/DEBIAN" "$root/usr/bin" "$root/usr/share/applications" "$root/usr/share/icons/hicolor/512x512/apps"
cp -R dist/* "$lib/site/"
cp LICENSE "$lib/"
cc -std=c11 -O2 -Wall -Wextra -pthread packages/desktop/server.c packages/linux/main.c $(pkg-config --cflags --libs gtk+-3.0 webkit2gtk-4.1) -o "$lib/native-lab"
ln -s ../lib/native-lab/native-lab "$root/usr/bin/native-lab"
cp public/icon-512.png "$root/usr/share/icons/hicolor/512x512/apps/native-lab.png"
cat >"$root/usr/share/applications/native-lab.desktop" <<DESKTOP
[Desktop Entry]
Name=Native Lab
Comment=Interactive React Native learning
Exec=native-lab
Icon=native-lab
Terminal=false
Type=Application
Categories=Education;Development;
DESKTOP
cat >"$root/DEBIAN/control" <<CONTROL
Package: native-lab
Version: $version
Section: education
Priority: optional
Architecture: amd64
Maintainer: Native Lab <356733895+gamal-sherif@users.noreply.github.com>
Depends: libgtk-3-0t64, libwebkit2gtk-4.1-0
Description: Interactive offline React Native learning with Expo
 Native Lab bundles lessons, simulations, and practice projects.
CONTROL
dpkg-deb --root-owner-group --build "$root" "exports/Native-Lab-$version-Linux-amd64.deb"
appdir="$out/NativeLab.AppDir"
mkdir -p "$appdir"
cp -a "$root/usr" "$appdir/"
cp "$root/usr/share/applications/native-lab.desktop" "$appdir/native-lab.desktop"
cp public/icon-512.png "$appdir/native-lab.png"
cat >"$appdir/AppRun" <<'APP'
#!/bin/sh
HERE=$(dirname "$(readlink -f "$0")")
if ! ldconfig -p 2>/dev/null | grep -q libwebkit2gtk-4.1; then
  printf '%s\n' "Native Lab needs the system GTK 3 and WebKitGTK 4.1 libraries. See the installation guide." >&2
  exit 1
fi
exec "$HERE/usr/lib/native-lab/native-lab" "$@"
APP
chmod +x "$appdir/AppRun"
# AppImage distribution retains the system WebKitGTK runtime, as documented.
ARCH=x86_64 APPIMAGE_EXTRACT_AND_RUN=1 "${APPIMAGETOOL:?Provide appimagetool}" --no-appstream "$appdir" "exports/Native-Lab-$version-Linux-x86_64.AppImage"
