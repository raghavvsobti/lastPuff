/** Public, non-secret build-time settings (see .env.example). */
import { devToolsEnabled } from '@/logic/dev-unlock';

const trim = (v: string | undefined) => (v ?? '').trim();

export const env = {
  playBuild: process.env.EXPO_PUBLIC_PLAY_BUILD === 'true',
  videoBaseUrl: trim(process.env.EXPO_PUBLIC_VIDEO_BASE_URL).replace(/\/+$/, ''),
  whatsappInviteUrl: trim(process.env.EXPO_PUBLIC_WHATSAPP_INVITE_URL),
  coachName: trim(process.env.EXPO_PUBLIC_COACH_NAME) || 'Maya',
  shareUrl: trim(process.env.EXPO_PUBLIC_SHARE_URL),
  privacyUrl: trim(process.env.EXPO_PUBLIC_PRIVACY_URL),
  /** Where "Also quitting alcohol?" goes when LastSip is not installed (default: its store page). */
  lastSipUrl: trim(process.env.EXPO_PUBLIC_LASTSIP_URL),
  /** Developer shortcuts (5-tap day unlock, developer panel). Must be false in store builds. */
  devTools: process.env.EXPO_PUBLIC_PLAY_BUILD !== 'true' && devToolsEnabled(process.env.EXPO_PUBLIC_DEV_TOOLS),
  /** Supabase project URL and public anon key (Project Settings > API). Both empty: no sign-in, data stays on the phone. */
  supabaseUrl: trim(process.env.EXPO_PUBLIC_SUPABASE_URL).replace(/\/+$/, ''),
  supabaseAnonKey: trim(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY),
  /** Google OAuth "Web application" client ID. Supabase checks the Google token against it. */
  googleWebClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID),
  /** Google OAuth "iOS" client ID (iPhone builds only). */
  googleIosClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID),
  defaultEmergencyNumber: trim(process.env.EXPO_PUBLIC_DEFAULT_EMERGENCY_NUMBER) || '998',
};

/** Sign-in with Google and cloud sync are on only when the build has all three settings. */
export const authEnabled = process.env.EXPO_PUBLIC_PLAY_BUILD !== 'true' && Boolean(env.supabaseUrl && env.supabaseAnonKey && env.googleWebClientId);
