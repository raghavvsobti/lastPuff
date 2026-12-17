import * as Linking from 'expo-linking';
import { Platform } from 'react-native';

import { env } from '@/config/env';

/** LastSip, the sister app (quit alcohol). Store link used when it is not installed. */
export const LASTSIP_SCHEME = 'lastsip://';
const STORE_URL = Platform.select({
  ios: 'https://apps.apple.com/search?term=LastSip',
  default: 'https://play.google.com/store/apps/details?id=app.lastsip.mobile',
});

/** Profile "Also quitting alcohol?": opens LastSip if installed, else its store page (or EXPO_PUBLIC_LASTSIP_URL). */
export async function openSisterApp(): Promise<void> {
  try {
    await Linking.openURL(LASTSIP_SCHEME);
  } catch {
    await Linking.openURL(env.lastSipUrl || STORE_URL).catch(() => undefined);
  }
}
