#!/bin/sh
# Rebuilds the Korean fonts: light with only the Korean the app shows, bold with only the single letters. Run it after adding lessons.
# Needs npm, and Python with fonttools and brotli (PYTHON=/path/to/python to choose one).
set -e
cd "$(dirname "$0")/.."
root=$PWD
tmp=$(mktemp -d)
(cd "$tmp" && npm pack --silent @expo-google-fonts/noto-sans-kr@0.4.4 >/dev/null && tar xzf ./*.tgz)
# Every single letter, plus every block that appears in the app's code.
node -e '
const fs = require("fs");
const text = fs.readdirSync("js").map(f => fs.readFileSync("js/" + f, "utf8")).join("");
const letters = Array.from({ length: 51 }, (_, i) => String.fromCharCode(0x3131 + i));
fs.writeFileSync("fonts/chars.txt", [...new Set([...letters, ...text.match(/[가-힣]/g)])].sort().join("") + "\n");'
"${PYTHON:-python3}" -m fontTools.subset "$tmp/package/300Light/NotoSansKR_300Light.ttf" --text-file="$root/fonts/chars.txt" \
  --flavor=woff2 --layout-features='*' --output-file="$root/fonts/noto-sans-kr-300.woff2"
"${PYTHON:-python3}" -m fontTools.subset "$tmp/package/700Bold/NotoSansKR_700Bold.ttf" --unicodes=U+3131-3163 \
  --flavor=woff2 --output-file="$root/fonts/noto-sans-kr-700-letters.woff2"
cp "$tmp/package/LICENSE_FONT" "$root/fonts/NotoSansKR-OFL.txt"
rm -r "$tmp"
