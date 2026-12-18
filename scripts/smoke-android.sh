#!/usr/bin/env bash
# Emulator smoke test. Installs the APK (built with EXPO_PUBLIC_SMOKE_SEED=1, so it
# starts as a user who finished Day 7), opens it, then opens every screen by deep
# link. Fails on a crash, on the "Something went wrong" screen, or on a JS error.
# Saves a screenshot per screen and the logcat to smoke/.
set -u
APK="$1"
PKG=app.lastpuff.mobile
mkdir -p smoke/screens
adb install -r "$APK" || exit 1
adb logcat -c
fail=0

check() {
  local name="$1" file
  file="smoke/screens/$(echo "$name" | tr '/[]' '___').png"
  adb exec-out screencap -p > "$file"
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1
  adb pull /sdcard/ui.xml smoke/ui.xml >/dev/null 2>&1
  if [ -z "$(adb shell pidof $PKG | tr -d '\r')" ]; then
    echo "::error::CRASH on $name"; fail=1
    adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; sleep 8
  elif grep -q "Something went wrong" smoke/ui.xml; then
    msg=$(grep -o 'text="[^"]*"' smoke/ui.xml | sed -n '2p')
    echo "::error::ERROR SCREEN on $name: $msg"; fail=1
  else
    echo "ok  $name"
  fi
}

adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1
sleep 25
check "launch"

ROUTES="/ /progress /community /tools /profile badges breathing clinics coach coach/book coach/rate contact crisis dev emergency evening-plan goal craving-lies groups/join groups/rules medicines mentor milestone no-line numbers reasons record script sleep slip sos story timeline trigger-scripts unwell urge-surf check-in"
for d in 0 1 2 3 4 5 6 7; do ROUTES="$ROUTES day/$d lesson/$d"; done
for r in $ROUTES; do
  path="${r#/}"
  adb shell am start -W -a android.intent.action.VIEW -d "lastpuff://$path" $PKG >/dev/null 2>&1
  sleep 5
  check "$r"
  # Leave modals and lessons so the next link starts clean.
  adb shell input keyevent KEYCODE_BACK; sleep 1
done

# Keyboard: tap the last text field on a form, then check it sits above the keyboard.
# Screenshots go to smoke/screens/kb_*.png.
kb() {
  local route="$1" name file bounds x1 y1 x2 y2 fy imetop shown h tries
  name="kb_$(echo "$route" | tr '/' '_')"
  h=$(adb shell wm size | tr -d '\r' | grep -o '[0-9][0-9]*$' | tail -1); h=${h:-2400}
  adb shell am start -W -a android.intent.action.VIEW -d "lastpuff://$route" $PKG >/dev/null 2>&1; sleep 5
  # Scroll until a text field sits in the top 60% of the screen, clear of any footer.
  bounds=""
  for tries in 1 2 3 4 5 6 7 8; do
    adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; adb pull /sdcard/ui.xml smoke/ui.xml >/dev/null 2>&1
    bounds=$(grep -o '<node [^>]*class="android.widget.EditText"[^>]*>' smoke/ui.xml | grep -o 'bounds="[^"]*"' | grep -o '[0-9]\+' | paste -d' ' - - - - | awk -v lim=$((h * 6 / 10)) '$4 < lim && $2 > 150' | tail -1)
    [ -n "$bounds" ] && break
    adb shell input swipe 540 $((h * 7 / 10)) 540 $((h * 4 / 10)) 400; sleep 1
  done
  if [ -z "$bounds" ]; then echo "::warning::$name: no text field reached"; return; fi
  read -r x1 y1 x2 y2 <<< "$bounds"
  adb shell input tap $(( (x1 + x2) / 2 )) $(( (y1 + y2) / 2 )); sleep 3
  file="smoke/screens/$name.png"; adb exec-out screencap -p > "$file"
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; adb pull /sdcard/ui.xml smoke/ui.xml >/dev/null 2>&1
  fy=$(grep -o '<node [^>]*class="android.widget.EditText"[^>]*focused="true"[^>]*>' smoke/ui.xml | grep -o 'bounds="[^"]*"' | grep -o '[0-9]\+' | sed -n '4p')
  shown=$(adb shell dumpsys input_method | grep -o 'mInputShown=[a-z]*' | head -1)
  imetop=$(adb shell dumpsys window windows | grep -A30 'Window{[^}]*InputMethod}' | grep -o 'mFrame=\[[0-9]*,[0-9]*\]\|frame=\[[0-9]*,[0-9]*\]' | head -1 | grep -o ',[0-9]*\]' | tr -d ',]')
  if [ -z "$fy" ]; then echo "::warning::$name: no focused field after tap ($shown)"
  elif [ -n "$imetop" ] && [ "$imetop" -gt 0 ] && [ "$fy" -gt "$imetop" ]; then echo "::error::$name: focused field bottom $fy is under the keyboard top $imetop"; fail=1
  else echo "ok  $name (field bottom $fy, keyboard top ${imetop:-unknown}, screen $h, $shown)"; fi
  adb shell input keyevent KEYCODE_BACK; sleep 1; adb shell input keyevent KEYCODE_BACK; sleep 1
}
for r in groups/join contact numbers coach; do kb "$r"; done

# Random taps, swipes and typing inside the app (fixed seeds, so a failure can be replayed).
for seed in 11 22 33; do
  adb shell am start -W -a android.intent.action.VIEW -d "lastpuff://" $PKG >/dev/null 2>&1; sleep 3
  adb shell monkey -p $PKG -s $seed --throttle 250 --pct-syskeys 0 --pct-appswitch 0 --pct-anyevent 0 --ignore-security-exceptions 600 > "smoke/monkey-$seed.txt" 2>&1
  sleep 3
  if grep -q "CRASH\|// Monkey aborted" "smoke/monkey-$seed.txt"; then echo "::error::Monkey seed $seed: crash"; grep -A15 "CRASH" "smoke/monkey-$seed.txt" | head -30; fail=1; fi
  check "monkey-$seed"
done

adb logcat -d > smoke/logcat-full.txt
grep -E "ReactNativeJS|AndroidRuntime|FATAL|JavascriptException" smoke/logcat-full.txt > smoke/logcat-app.txt || true
if grep -qE "AndroidRuntime: FATAL|JavascriptException| E ReactNativeJS" smoke/logcat-app.txt; then
  echo "::error::JS errors or crashes in logcat:"; grep -E "FATAL|JavascriptException| E ReactNativeJS" smoke/logcat-app.txt | head -40; fail=1
fi
exit $fail
