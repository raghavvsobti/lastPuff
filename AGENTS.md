This is an Expo (SDK 58) / Expo Router app. Read `README.md` and `docs/CONTENT.md` first.

- Install packages with `npx expo install <pkg>`.
- Every user-facing string comes from `content/full_scripts.md` via `src/content/*`. Never paraphrase copy.
- Rule logic lives in `src/logic/*` with colocated Jest tests.
- Before finishing: `npm run check` (typecheck, lint, tests).

## Theme maintenance

Read docs/THEMES.md before working on UI. Every screen, shared control and new feature must support Harbour, Sienna, Nocturne, Pulse, Bloom and Grove on both Android and iOS. Verify every theme, including smoke-free and vape-only states. Keep all health guidance, program logic and safety checks independent of the selected theme.
