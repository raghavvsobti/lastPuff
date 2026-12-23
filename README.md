# LastPuff

A 7-day quit-smoking and quit-vaping app for iOS and Android, the sister app of LastSip (quit alcohol). Built with Expo SDK 58, React Native 0.88, TypeScript (strict) and Expo Router.

v1 is offline-first: the app works without internet and saves everything on the phone (SQLite key-value store). Builds with Supabase settings ask for Google sign-in after consent and keep a copy per user in Supabase, so progress follows the user to a new Android phone or iPhone (docs/AUTH.md). There are no analytics SDKs. The eight lesson videos play offline. Streaming from a configured host and opening external links are optional.

## What is in the app

- **Day 0**: age check (18+, nothing stored for under-18s, date of birth never stored), data consent, products (cigarettes, vapes, heated tobacco, shisha, midwakh or dokha, rolling tobacco), the smoking score (Heaviness of Smoking Index), 6 safety questions with routing to 0.4a ("Good news") or 0.4b ("Talk to a doctor or pharmacist first"), PHQ-2 mood check and crisis card, quit medicines (0.4c), your why, your numbers, emergency contact.
- **Days 1 to 7**: daily smoking diary (D.1 to D.7) and next-day task check-in, lessons that check five beliefs about nicotine, videos, quizzes, a "Today in real life" task each day. The next day opens 12 hours after the last one is done. Day 7 is never locked: nicotine withdrawal is not dangerous. Day 7 is the last puff (or the no-smoke version for pregnancy, a redo after a slip, or by choice), then everything goes in the bag, the signed promise and the Final Script.
- **SOS**: craving script, trigger scripts (coffee, meals, stress, driving, alcohol, breaks), then "How do you feel now?", 4-7-8 breathing, urge surfing, then "Talk to someone now". "I feel unwell" (chest pain, trouble breathing, stroke signs, a fit) leads to the emergency screen with a `tel:` link to the local number (default 998). Self-harm leads to the crisis card.
- **After Day 7**: daily check-in, slip flow, Progress (days free, money saved, cigarettes and vapes not used, goal bar), body healing timeline from 20 minutes to 15 years, 13 badges, milestone screens, local notifications with Private notifications on by default, share cards with the app name off by default.
- **Tools, Community, Profile**: script recording in your own voice, hard-time plan, no line, sleep help, quit medicines, coach chat (stub service), book a call, WhatsApp join (opens only after the consent tick), "Also quitting alcohol?" link to LastSip, delete all data.

## Getting started

Requirements: Node 22, npm 10. For device builds: Android Studio (Android) or Xcode 16+ on a Mac (iOS).

```bash
npm ci
cp .env.example .env    # then fill in the values you have
npm start               # Metro bundler
```

### Run on a phone with Expo Go

`npm start`, then scan the QR code with the Expo Go app (Android) or the Camera app (iOS). Use a client with SDK 58 and Skia 2.14.0. Rebuild older development clients before installing this update. Expo Go shows its own icon, splash and permission texts, so use a development build to check those, the notification icon and release behaviour.

### Run a development build

A development build includes every native module and the dev menu.

```bash
# Local, needs Android Studio / Xcode
npx expo run:android
npx expo run:ios

# Or in the cloud with EAS (needs an Expo account, see docs/RELEASE.md)
npx eas-cli@latest build --profile development --platform android
npx eas-cli@latest build --profile development-simulator --platform ios
```

Then `npm start` and open the project from the development build.

## Scripts

| Script | What it does |
|---|---|
| `npm start` | Start Metro |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (`eslint-config-expo` + React Compiler rules), zero warnings allowed |
| `npm test` | Jest: rule logic, notification plan, config plugin, and the copy fidelity test |
| `npm run check` | typecheck + lint + tests (what CI runs) |
| `npm run export:android` / `npm run export:ios` | Bundle the JS for a platform (proves the bundle builds) |
| `node scripts/build-content.mjs` | Regenerate `src/content/generated/scripts.json` and `exercises.json` from the approved copy |
| `python3 scripts/video/render.py <id> <out.mp4> <poster.jpg>` | Render a lesson video from its scene table (paper cut-out art, Kokoro voice, see docs/VIDEOS.md) |
| `python3 scripts/brand/mark.py assets/images <font.ttf>` | Re-render the icon, splash, notification icon and logo |
| `node scripts/compress-posters.mjs <folder>` | Compress video poster PNGs into `assets/posters/*.jpg` (needs ImageMagick) |

## Environment variables

All are optional and public (they end up in the JS bundle, so never put secrets in them). Copy `.env.example` to `.env` for local work. In CI they come from GitHub repository **variables** (not secrets).

| Variable | Used for |
|---|---|
| `EXPO_PUBLIC_VIDEO_BASE_URL` | Where the lesson videos are hosted. See [docs/VIDEOS.md](docs/VIDEOS.md). Without it, video steps play the bundled files. If streaming fails, the player retries locally. |
| `EXPO_PUBLIC_WHATSAPP_INVITE_URL` | Invite for Everyone. |
| `EXPO_PUBLIC_WHATSAPP_WOMEN_INVITE_URL`, `EXPO_PUBLIC_WHATSAPP_MEN_INVITE_URL` | Optional group-specific invites. Only configured groups appear. |
| `EXPO_PUBLIC_COACH_NAME` | Coach name shown until a backend assigns one (default `Maya`). |
| `EXPO_PUBLIC_SHARE_URL` | Link shared by "Share LastPuff". |
| `EXPO_PUBLIC_LASTSIP_URL` | Where "Also quitting alcohol?" goes when LastSip is not installed (default: its store page). |
| `EXPO_PUBLIC_PRIVACY_URL` | Privacy policy page. |
| `EXPO_PUBLIC_DEFAULT_EMERGENCY_NUMBER` | Emergency number for countries not in `src/config/countries.ts` (default `998`). |
| `EXPO_PUBLIC_DEV_TOOLS` | `true` turns on developer shortcuts: tap a locked day 5 times within 3 seconds to open it (skips the 12-hour wait and, for testing only, the Day 7 doctor lock), and tap the version label at the bottom of Profile 5 times for the developer panel (jump to a day, pass the wait, reset progress, clear onboarding, fake days free). On in the CI test APK and the `development`/`preview` EAS profiles, **off** in `production`. Must be off for store builds. |
| `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`, `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`, `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` | Google sign-in and sync. All empty: no sign-in. Setup in [docs/AUTH.md](docs/AUTH.md). |
| `EAS_PROJECT_ID` | Not public. Set it only when you turn on EAS Update ([docs/OTA.md](docs/OTA.md)). Updates stay off while it is empty. |
| `IOS_BUNDLE_ID`, `ANDROID_PACKAGE` | Override the app identifiers (default `app.lastpuff.mobile`). |

## Folder layout

```
app.config.ts            App config (icons, splash, plugins, expo-updates, runtime version)
eas.json                 EAS build profiles: development, preview (APK), production
content/
  full_scripts.md     The approved, word-for-word copy. Source of truth for every string.
plugins/
  with-android-release.js  Config plugin: release signing from secrets, debug-key fallback
scripts/                 Content generator and poster compressor
assets/
  images/                Icon, adaptive icon, splash, notification icon (rendered from brand SVGs)
  posters/               Compressed video posters
  videos/               Eight offline lessons, including both versions of 7.3
src/
  app/                   Expo Router routes only
    (tabs)/              Home, Progress, Community, Tools, Profile
    lesson/[day].tsx     Lesson runner for Days 0 to 7
    sos.tsx, unwell.tsx, emergency.tsx, check-in.tsx, slip.tsx, ...
  screens/               Screen bodies (Home, lesson steps)
  components/            Reusable UI (button, cards, video exercise, script player, breathing, share card, ...)
  content/               Typed copy modules (see docs/CONTENT.md)
  logic/                 Pure rule logic with colocated Jest tests
  services/              Notifications, recording, coach stub, calls
  store/                 Typed local store (expo-sqlite key-value)
  config/                Env, countries and emergency numbers, clinics, videos, source links
  theme/                 Design tokens (colours light/dark, spacing, type, radius, shadows)
.github/workflows/       CI, Android APK, iOS, EAS Update (disabled)
docs/                    RELEASE, OTA, VIDEOS, CONTENT
```

## Design

Choose Harbour, Sienna, Nocturne, Pulse, Bloom or Grove using **Theme** on the age screen or in Profile. Until a theme is selected, the app uses Harbour in light mode and Nocturne in dark mode. Before consent, changes stay in memory. After consent they are saved on the device. Each app maintains its own preference.

The [theme guide](docs/THEMES.md) covers shared components, artwork, typography and testing. The [artwork credits](assets/themes/CREDITS.md) and [font licenses](assets/fonts/README.md) accompany the offline assets.

The [website guide](docs/SITE.md) covers the marketing site in `site/`, its download link and Vercel hosting.

The [sign-in and sync guide](docs/AUTH.md) covers Supabase, Google clients and the SHA-1 keys.

The [community plan](docs/COMMUNITY.md) covers the WhatsApp groups, the saved join requests and the CRM step.

## Rules that are tested

`src/logic/*.test.ts` cover the smoking score and products, the safety route and pregnancy flag, the age check, the 12-hour day opening rule, Day 7 never locking, the smoking diary rules D.5 to D.7, 4-7-8 breathing timing, the slip redo of Days 6 and 7, counters and slips, healing timeline unlocks after a slip, badges and milestones, money maths, check-in replies, script rotation, and the notification plan (including private notification text). `src/content/content-fidelity.test.ts` checks that every string in `src/content` appears word for word in the approved copy.

## CI/CD and releases

- `ci.yml`: typecheck, lint and tests on every PR and push to `main`.
- `android-apk.yml`: release APK with local Gradle on pushes to `main`, `v*` tags and manual runs. Artifact on every run; attached to the GitHub Release on `v*` tags.
- `ios.yml` (manual): EAS build for iOS, plus a simulator compile check on a macOS runner that needs no Apple account.
- `eas-update.yml`: publishes OTA updates, disabled until you set it up.

See [docs/RELEASE.md](docs/RELEASE.md) for signing keys, store uploads and the secrets to add, and [docs/OTA.md](docs/OTA.md) for over-the-air updates.

LastPuff does not replace a doctor. Every health fact needs medical advisor sign-off before a public release.
