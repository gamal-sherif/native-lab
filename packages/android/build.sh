#!/usr/bin/env bash
# Run at the repository root after npm run build. Never put the keystore in Git.
set -euo pipefail
cd "$(dirname "$0")/../.."
tools="${BUILD_TOOLS:-${ANDROID_HOME:?}/build-tools/35.0.0}"
platform="${ANDROID_JAR:-${ANDROID_HOME:?}/platforms/android-35/android.jar}"
src=packages/android
out="$src/build"
mkdir -p "$out" exports
work=$(mktemp -d "$out/tmp.XXXXXX")
trap 'rm -rf "$work"' EXIT
mkdir -p "$work"/{classes,assets/site,res/drawable-nodpi}
test -s dist/index.html
cp -R dist/* "$work/assets/site/"
cp LICENSE "$work/assets/"
cp public/icon-512.png "$work/res/drawable-nodpi/icon.png"
cp -R "$src/res/values" "$work/res/"
"$tools/aapt2" compile --dir "$work/res" -o "$work/res.zip"
"$tools/aapt2" link -o "$work/base.apk" -I "$platform" --manifest "$src/AndroidManifest.xml" -A "$work/assets" "$work/res.zip"
javac -source 8 -target 8 -bootclasspath "$platform:$tools/core-lambda-stubs.jar" -d "$work/classes" "$src/MainActivity.java"
"$tools/d8" --min-api 26 --lib "$platform" --output "$work" "$work/classes/io/github/gamal_sherif/nativelab/"*.class
(cd "$work" && zip -q -0 base.apk classes.dex)
"$tools/zipalign" -f 4 "$work/base.apk" "$work/aligned.apk"
"$tools/apksigner" sign --ks "${NATIVE_LAB_KEYSTORE:?}" --ks-key-alias native-lab \
  --ks-pass env:NATIVE_LAB_ANDROID_PASSWORD --out exports/NativeLab.apk "$work/aligned.apk"
"$tools/apksigner" verify --verbose --print-certs exports/NativeLab.apk
"$tools/zipalign" -c 4 exports/NativeLab.apk
