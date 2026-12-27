#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
version=$(node -p "require('./package.json').version")
arch=$(uname -m)
out="$PWD/exports/macos"
app="$out/Native Lab.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources/site"
cp -R dist/* "$app/Contents/Resources/site/"
cp LICENSE "$app/Contents/Resources/"
iconset="$out/NativeLab.iconset"
mkdir -p "$iconset"
for size in 16 32 128 256; do
  sips -z "$size" "$size" public/icon-512.png --out "$iconset/icon_${size}x${size}.png" >/dev/null
  doubled=$((size*2))
  sips -z "$doubled" "$doubled" public/icon-512.png --out "$iconset/icon_${size}x${size}@2x.png" >/dev/null
done
cp public/icon-512.png "$iconset/icon_512x512.png"
sips -z 1024 1024 public/icon-512.png --out "$iconset/icon_512x512@2x.png" >/dev/null
iconutil -c icns "$iconset" -o "$app/Contents/Resources/NativeLab.icns"
cat >"$app/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleIdentifier</key><string>io.github.gamal-sherif.nativelab</string>
<key>CFBundleName</key><string>Native Lab</string>
<key>CFBundleDisplayName</key><string>Native Lab</string>
<key>CFBundleExecutable</key><string>NativeLab</string>
<key>CFBundleIconFile</key><string>NativeLab.icns</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>$version</string>
<key>CFBundleVersion</key><string>$version</string>
<key>LSMinimumSystemVersion</key><string>13.0</string>
<key>NSHighResolutionCapable</key><true/>
<key>NSAppTransportSecurity</key><dict><key>NSAllowsLocalNetworking</key><true/></dict>
</dict></plist>
PLIST
xcrun clang -Wall -Wextra -Werror -mmacosx-version-min=13.0 -c packages/desktop/server.c -o "$out/server.o"
xcrun swiftc -target "$arch-apple-macosx13.0" -O -import-objc-header packages/desktop/server.h -framework AppKit -framework WebKit packages/macos/main.swift "$out/server.o" -o "$app/Contents/MacOS/NativeLab"
codesign --force --sign - "$app"
codesign --verify --strict "$app"
"$app/Contents/MacOS/NativeLab" --smoke-test
stage="$out/dmg"
mkdir -p "$stage"
ditto "$app" "$stage/Native Lab.app"
ln -s /Applications "$stage/Applications"
hdiutil create -volname "Native Lab $version" -srcfolder "$stage" -ov -format UDZO "exports/Native-Lab-$version-macOS-$arch.dmg"
