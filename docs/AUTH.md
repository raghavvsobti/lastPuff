# Google sign-in and sync (Supabase)

The user signs in with Google after the consent screen (screen 0.0c). The app remembers the sign-in. Their whole app state, health answers included, is saved to Supabase and comes back on any Android phone or iPhone where they sign in with the same Google account.

Builds without the settings below skip sign-in and keep data on the phone only. CI smoke builds stay this way on purpose.

## How it works

| Moment | What happens |
|---|---|
| First launch | Age check → consent → "Continue with Google" → Day 0 |
| Sign-in on a phone | Saved copy in the account wins. No saved copy: this phone's copy is uploaded |
| Any change | Uploaded 1.5 s after the last change |
| App back in front | The newer copy wins (by `changedAt`) |
| App sent to the back | Upload now |
| Offline | The app works as normal and uploads later |
| Profile > Account > Sign out | Uploads, signs out, clears this phone |
| Profile > Delete my data | Deletes the Supabase user and its row, then clears this phone |

Not synced: the recorded voice file. It stays on the phone that made it. On another phone "My voice" falls back to the app voice.

Code: `src/services/auth.ts`, `src/services/cloud-sync.ts`, rules and tests in `src/logic/sync.ts`.

## One-time setup

### 1. Supabase

1. Create a project at supabase.com. Pick a region near your users.
2. SQL Editor: run `supabase/migrations/20261218000000_user_state.sql`. It makes the `user_state` table, row-level security (each user reads and writes only their own row) and `delete_my_account()`.
3. Project Settings > API: copy the Project URL and the `anon` public key.

### 2. Google Cloud (OAuth clients)

In Google Cloud Console > APIs & Services > Credentials (set up the OAuth consent screen first):

1. **Web application** client. Its client ID is `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`.
2. **Android** client, package `app.lastpuff.mobile`, with the SHA-1 of every key that signs an APK:
   - CI test APKs today use the React Native debug key: `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25`
   - Your release keystore: `keytool -list -v -keystore your.keystore`
   - Play App Signing key (Play Console > App integrity), when you publish
   Add one Android client per SHA-1. Without the right SHA-1, sign-in fails with error 10 (DEVELOPER_ERROR).
3. **iOS** client, bundle ID `app.lastpuff.mobile`. Its client ID is `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`. `app.config.ts` turns it into the URL scheme iOS needs.

### 3. Supabase > Authentication > Sign In / Providers > Google

Turn Google on. Under "Client IDs", list the Web client ID first, then the iOS client ID (comma separated). Turn on "Skip nonce checks" (the native Google SDK on iOS adds a nonce Supabase does not see).

### 4. Build settings

Set these as GitHub repository variables (Settings > Secrets and variables > Actions > Variables) for CI, and in `.env` for local builds:

```
EXPO_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJ...
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=1234-abc.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=1234-def.apps.googleusercontent.com
```

The anon key is public by design. Row-level security protects the data. Never put the `service_role` key in the app.

## Privacy

The consent screen now says data is saved to the user's account. Before release:

- Update the privacy policy: what is stored (all answers, health answers included), where (Supabase region), how long, and how to delete (Profile > Delete my data).
- Google Play Data safety form: health info and email collected, encrypted in transit, user can delete.
- Have a lawyer check it against the UAE data protection law (PDPL, Federal Decree-Law 45 of 2021). Health data is sensitive data under it.
