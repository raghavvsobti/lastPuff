This is an Expo (SDK 58) / Expo Router app. Read `README.md` and `docs/CONTENT.md` first.

- Install packages with `npx expo install <pkg>`.
- Every user-facing string comes from `content/full_scripts.md` via `src/content/*`. Never paraphrase copy.
- Rule logic lives in `src/logic/*` with colocated Jest tests.
- Before finishing: `npm run check` (typecheck, lint, tests).

## Theme maintenance

Read docs/THEMES.md before working on UI. Every screen, shared control and new feature must support Harbour, Sienna, Nocturne, Pulse, Bloom and Grove on both Android and iOS. Verify every theme, including smoke-free and vape-only states. Keep all health guidance, program logic and safety checks independent of the selected theme.

## Website download links

The website must always offer the newest public build. `site/download.js` is the only place that holds download addresses.

- Every download button has `data-download="android"`. Never write an address with a version or build number into a page.
- The page looks up the newest `v*` release on GitHub at each visit. A new release needs no website change.
- A `v*` tag opens the app to everyone. Before the first one, finish "Before the first public release" in docs/RELEASE.md and set the repository variable `EXPO_PUBLIC_DEV_TOOLS` to `false`. Test builds have shortcuts that skip the day locks.
- Never link the website to a test build from the Actions tab.
- If you change the release tag or the APK file name, change `site/download.js` in the same commit.
- After a release, open the site and check that the button downloads the new build.
