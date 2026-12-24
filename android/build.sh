#!/bin/bash
# Builds a sideloadable test APK from game/dist with Ubuntu's packaged Android tools:
#   apt install aapt apksigner zipalign libandroid-23-java dalvik-exchange
# A Google Play release needs the official SDK (target API 36) and an app bundle instead.
set -euo pipefail; cd "$(dirname "$0")"
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar; KEY=${GW_KEYSTORE:-$HOME/.gravewright-test.keystore}; O=build
rm -rf $O; mkdir -p $O/cls $O/assets; cp -r ../game/dist $O/assets/www
aapt package -f -M AndroidManifest.xml -S res -A $O/assets -I $JAR -J $O -F $O/a.apk -0 webp -0 woff2 -0 arsc
javac -nowarn -source 8 -target 8 -bootclasspath $JAR -d $O/cls $O/R.java $(find java -name '*.java') 2>&1 | grep -v -i warning || true
(cd $O && dalvik-exchange --dex --output=classes.dex cls && aapt add a.apk classes.dex >/dev/null)
[ -f "$KEY" ] || keytool -genkeypair -keystore "$KEY" -storepass gravewright -alias test -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Gravewright test build" 2>/dev/null
zipalign -f 4 $O/a.apk $O/b.apk; apksigner sign --ks "$KEY" --ks-pass pass:gravewright --out $O/gravewright.apk $O/b.apk; apksigner verify --verbose $O/gravewright.apk | head -4; ls -la $O/gravewright.apk
