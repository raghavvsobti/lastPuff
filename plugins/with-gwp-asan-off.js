/**
 * Config plugin: turns off Android's GWP-ASan sampling allocator for this app
 * (<application android:gwpAsanMode="never">).
 *
 * Why: Android 14 samples a small share of allocations in every app. When Hermes
 * frees memory on its own coroutine stack (boost fcontext), GWP-ASan's frame-pointer
 * walk faults (SIGSEGV in android_unsafe_frame_pointer_chase). It hit the emulator
 * smoke test on a cold start once, at random. GWP-ASan is a debugging aid; turning
 * it off changes nothing for users.
 */
const { withAndroidManifest } = require('expo/config-plugins');

function setGwpAsanOff(manifest) {
  const app = manifest.manifest.application?.[0];
  if (!app) throw new Error('AndroidManifest has no <application>');
  app.$ = { ...app.$, 'android:gwpAsanMode': 'never' };
  return manifest;
}

module.exports = (config) => withAndroidManifest(config, (c) => {
  c.modResults = setGwpAsanOff(c.modResults);
  return c;
});
module.exports.setGwpAsanOff = setGwpAsanOff;
