import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * LastPuff app config.
 *
 * OTA updates (expo-updates) are configured but stay OFF until an EAS project
 * ID is provided through the EAS_PROJECT_ID environment variable. See docs/OTA.md.
 */
// Expo evaluates this file in Node. Pass the environment explicitly so it is evaluated per build,
// rather than relying on Expo's public-variable inlining or cached module evaluation.
export function validatePlayEnvironment(buildEnv: NodeJS.ProcessEnv) {
  if (buildEnv.EXPO_PUBLIC_PLAY_BUILD !== 'true') return;
  if (buildEnv.EXPO_PUBLIC_DEV_TOOLS !== 'false' || (buildEnv.EXPO_PUBLIC_SMOKE_SEED && buildEnv.EXPO_PUBLIC_SMOKE_SEED !== '0')) {
    throw new Error('Play builds require developer shortcuts and smoke seeding to be disabled.');
  }
  if (!/^https:\/\/[^\s]+$/i.test(buildEnv.EXPO_PUBLIC_PRIVACY_URL?.trim() ?? '')) {
    throw new Error('Play builds require an HTTPS public privacy policy URL.');
  }
  // Legacy LastPuff sessions use AsyncStorage. Until secure storage migration is
  // reviewed and tested, the Play build must be genuinely local-only.
  const authSettings = [buildEnv.EXPO_PUBLIC_SUPABASE_URL, buildEnv.EXPO_PUBLIC_SUPABASE_ANON_KEY, buildEnv.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID];
  if (authSettings.some((value) => Boolean(value?.trim()))) {
    throw new Error('LastPuff Play cloud sign-in is disabled pending secure session migration. Use a local-only Play build.');
  }
}


/**
 * Google sign-in on iPhone needs the iOS client ID reversed as a URL scheme.
 * Android needs no plugin. Without an iOS client ID the plugin stays off.
 */
const GOOGLE_IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() || undefined;
const GOOGLE_IOS_URL_SCHEME = GOOGLE_IOS_CLIENT_ID
  ? `com.googleusercontent.apps.${GOOGLE_IOS_CLIENT_ID.replace(/\.apps\.googleusercontent\.com$/, '')}`
  : undefined;

const BRAND = {
  slate: '#3D5A80',
  sand: '#F5F5F1',
  ink: '#0E1520',
};

export default ({ config }: ConfigContext): ExpoConfig => {
  const buildEnv = process.env;
  validatePlayEnvironment(buildEnv);
  const EAS_PROJECT_ID = buildEnv.EAS_PROJECT_ID?.trim() || undefined;
  const PLAY_BUILD = buildEnv.EXPO_PUBLIC_PLAY_BUILD === 'true';
  const UPDATES_ENABLED = !PLAY_BUILD && Boolean(EAS_PROJECT_ID);
  return ({
  ...config,
  name: 'LastPuff',
  slug: 'lastpuff',
  version: '1.0.0',
  // Web is used only to render screens for design review (docs/screens). Ship iOS and Android.
  platforms: ['ios', 'android', 'web'],
  web: { bundler: 'metro', output: 'single', favicon: './assets/images/favicon.png' },
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'lastpuff',
  userInterfaceStyle: 'automatic',
  backgroundColor: BRAND.sand,
  runtimeVersion: { policy: 'fingerprint' },
  updates: {
    enabled: UPDATES_ENABLED,
    checkAutomatically: 'ON_LOAD',
    fallbackToCacheTimeout: 0,
    ...(EAS_PROJECT_ID ? { url: `https://u.expo.dev/${EAS_PROJECT_ID}` } : {}),
  },
  ios: {
    bundleIdentifier: process.env.IOS_BUNDLE_ID ?? 'app.lastpuff.mobile',
    supportsTablet: false,
    config: { usesNonExemptEncryption: false },
  },
  android: {
    package: process.env.ANDROID_PACKAGE ?? 'app.lastpuff.mobile',
    adaptiveIcon: {
      backgroundColor: '#22364F',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
    // Local-only app: no analytics, no ad ID.
    blockedPermissions: ['com.google.android.gms.permission.AD_ID'],
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: BRAND.sand,
        image: './assets/images/splash-icon.png',
        imageWidth: 120,
        dark: {
          backgroundColor: BRAND.ink,
          image: './assets/images/splash-icon-dark.png',
        },
      },
    ],
    'expo-sqlite',
    [
      'expo-audio',
      {
        // NOT IN APPROVED COPY: OS permission prompt, needs copy review (docs/CONTENT.md).
        microphonePermission:
          'LastPuff uses the microphone so you can record your craving script in your own voice.',
      },
    ],
    'expo-video',
    [
      'expo-notifications',
      {
        icon: './assets/images/notification-icon.png',
        color: BRAND.slate,
      },
    ],
    [
      'expo-contacts',
      {
        // NOT IN APPROVED COPY: OS permission prompt, needs copy review (docs/CONTENT.md).
        contactsPermission: 'LastPuff opens your contacts so you can pick an emergency contact.',
      },
    ],
    'expo-sharing',
    'expo-localization',
    '@react-native-community/datetimepicker',
    // EAS handles upload-key signing for the dedicated Play profile. Keep local APK signing unchanged.
    ...(PLAY_BUILD ? [] : ['./plugins/with-android-release']),
    './plugins/with-gwp-asan-off',
    ...(GOOGLE_IOS_URL_SCHEME
      ? [['@react-native-google-signin/google-signin', { iosUrlScheme: GOOGLE_IOS_URL_SCHEME }] as [string, object]]
      : []),
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    ...(EAS_PROJECT_ID ? { eas: { projectId: EAS_PROJECT_ID } } : {}),
  },
  });
};
