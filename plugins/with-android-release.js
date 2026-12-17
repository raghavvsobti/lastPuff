/**
 * Config plugin: Android release signing and CI build settings.
 *
 * Release builds are signed with the keystore given by these Gradle properties or
 * environment variables (CI sets them from GitHub secrets):
 *   LASTPUFF_UPLOAD_STORE_FILE, LASTPUFF_UPLOAD_STORE_PASSWORD,
 *   LASTPUFF_UPLOAD_KEY_ALIAS, LASTPUFF_UPLOAD_KEY_PASSWORD
 * If none are set, release falls back to the debug key (fine for testing,
 * never for the Play Store) and Gradle prints a warning.
 */
const { withAppBuildGradle } = require('expo/config-plugins');

const MARKER = '// @lastpuff-release-signing';

const SIGNING_BLOCK = `
    ${MARKER}
    release {
        def ksFile = findProperty('LASTPUFF_UPLOAD_STORE_FILE') ?: System.getenv('LASTPUFF_UPLOAD_STORE_FILE')
        if (ksFile && file(ksFile).exists()) {
            storeFile file(ksFile)
            storePassword findProperty('LASTPUFF_UPLOAD_STORE_PASSWORD') ?: System.getenv('LASTPUFF_UPLOAD_STORE_PASSWORD')
            keyAlias findProperty('LASTPUFF_UPLOAD_KEY_ALIAS') ?: System.getenv('LASTPUFF_UPLOAD_KEY_ALIAS')
            keyPassword findProperty('LASTPUFF_UPLOAD_KEY_PASSWORD') ?: System.getenv('LASTPUFF_UPLOAD_KEY_PASSWORD')
        }
    }`;

function addSigning(gradle) {
  if (gradle.includes(MARKER)) return gradle;
  // 1. Add a release signing config next to the debug one.
  const withConfig = gradle.replace(/signingConfigs\s*\{/, (m) => `${m}${SIGNING_BLOCK}`);
  if (withConfig === gradle) throw new Error('with-android-release: signingConfigs block not found');
  // 2. In buildTypes.release, use it when a keystore was given, else the debug key.
  const releaseRe = /(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig\s+signingConfigs\.debug/;
  if (!releaseRe.test(withConfig)) throw new Error('with-android-release: release signingConfig not found');
  return withConfig.replace(
    releaseRe,
    `$1signingConfig signingConfigs.release.storeFile ? signingConfigs.release : signingConfigs.debug
            if (!signingConfigs.release.storeFile) {
                logger.warn("LastPuff: no upload keystore configured. The release APK is signed with the DEBUG key.")
            }`,
  );
}

module.exports = function withAndroidRelease(config) {
  return withAppBuildGradle(config, (c) => {
    if (c.modResults.language !== 'groovy') throw new Error('with-android-release: expected a Groovy build.gradle');
    c.modResults.contents = addSigning(c.modResults.contents);
    return c;
  });
};

module.exports.addSigning = addSigning;
