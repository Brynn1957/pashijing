#!/usr/bin/env bash
# 打包 萌果合合乐 APK。用法：
#   ANDROID_SDK=/path/to/sdk KEYSTORE=/path/to/key.jks KS_PASS=xxx ./build.sh
# 需要：JDK 17+、Android SDK 的 platforms;android-35 和 build-tools;35.0.0。
# 游戏本体取自上一级的 ../index.html，字体用 assets/fonts 里的离线子集。
set -euo pipefail
cd "$(dirname "$0")"
SDK=${ANDROID_SDK:?请设置 ANDROID_SDK}
BT=$SDK/build-tools/35.0.0
JAR=$SDK/platforms/android-35/android.jar
OUT=${OUT:-build}
rm -rf "$OUT" && mkdir -p "$OUT"/{res,gen,classes,assets}

# 1. 游戏页面：把在线 Google Fonts 换成内嵌的离线字体子集（file:// 下外链字体会被拦截，所以用 data URI）
python3 - "$OUT/assets/index.html" <<'PY'
import re,sys,base64
s=open('../index.html',encoding='utf-8').read()
css=open('assets/fonts/fonts.css',encoding='utf-8').read()
css=re.sub(r"url\(fonts/([^)]+)\)",lambda m:"url(data:font/woff2;base64,"+base64.b64encode(open('assets/fonts/'+m.group(1),'rb').read()).decode()+")",css)
s=re.sub(r'<link rel="preconnect"[^>]*>\n?','',s)
s=re.sub(r'<link href="https://fonts.googleapis.com[^>]*>',lambda m:'<style>'+css+'</style>',s)
assert 'fonts.googleapis' not in s
open(sys.argv[1],'w',encoding='utf-8').write(s)
PY

# 2. 资源编译 + 链接
"$BT/aapt2" compile --dir res -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/unsigned.apk" -I "$JAR" --manifest AndroidManifest.xml \
  -A "$OUT/assets" --java "$OUT/gen" "$OUT/res.zip" --auto-add-overlay

# 3. Java -> dex
javac -nowarn --release 11 -classpath "$JAR" -d "$OUT/classes" \
  $(find src "$OUT/gen" -name '*.java') 2>&1 | grep -v '^Picked up' || true
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$OUT" $(find "$OUT/classes" -name '*.class')
(cd "$OUT" && zip -qj unsigned.apk classes.dex)

# 4. 对齐 + 签名
"$BT/zipalign" -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"
"$BT/apksigner" sign --ks "${KEYSTORE:?请设置 KEYSTORE}" --ks-pass "pass:${KS_PASS:?请设置 KS_PASS}" \
  --out "$OUT/mengguo-hehele.apk" "$OUT/aligned.apk"
"$BT/apksigner" verify "$OUT/mengguo-hehele.apk"
echo "完成：$OUT/mengguo-hehele.apk"
