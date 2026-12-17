# Pass 1: app bug fixes

Nothing under `content/`, `src/content/` or `scripts/video` was edited. No new user-facing string was added to `src/content/app-strings.ts`.

Checks: `npx tsc --noEmit` clean, `npm run lint` clean, `npx jest --ci` 25 of 26 suites pass. The one failing suite is `src/content/content-fidelity.test.ts` (51 strings), which is the copy rewrite in progress, not these changes.

## What changed

### 1. Task placeholders never reach the screen
- `src/logic/copy.ts`: new pure helpers `dropUnfilled(text)` (drops every sentence that still holds an unfilled `[placeholder]`; source tags such as `[NHS]` are kept; a placeholder that contains a full stop is never split) and `fillOrDrop(template, vars)` (fills, capitalises a value that opens a sentence, then drops what is left unfilled). Tests in `src/logic/copy.test.ts`.
- `src/hooks/use-script-vars.ts`: new `useTaskVars()` (script vars, including `[hardest time]` with its existing fallback, plus `[contact name]`, `[trigger 1]`, `[uses per day]`, `[support name]`).
- `src/screens/lesson/task-step.tsx`: `TaskCard` title and lines, the check-in title and the check-in replies all go through `fillOrDrop`. An empty title or line is not rendered. New `filledTask()` and `src/screens/lesson/task-step.test.tsx` (every task, every variant, no bracket on screen).
- What a user sees now: Day 3 "Tell someone you trust you're stopping on Day 7. ..."; Day 4 the "Today, clear [place]." sentence is hidden; Day 7 the "[morning thing]" sentence is hidden.

### 2. No more "In 1 hours" / "In 1 days"
- `src/logic/timeline.ts`: `pluralCount()` rounds every countdown up to at least 2 (rounding up never claims a win early). `winState`/`nextWin` return display-safe counts. A win 24 hours away or less counts in hours. New `comingLabel()` picks the hours or days line. Tests in `src/logic/rules.test.ts`.
- `src/app/timeline.tsx`, `src/screens/home.tsx`, `src/app/(tabs)/progress.tsx`, `src/app/badges.tsx` use it. Home shows "In 4 hours" (the timeline's `comingHours` line) instead of "Next health win in 1 days." when the win is hours away. Progress shows "In 4 hours" and the win title on two lines in that case. Badges "In [N] days" had the same 1-day bug and is fixed.

### 3. Lesson minutes
- Checked every step. Videos already match their scene tables and the bundled mp4 files (192, 185, 323, 111, 202, 257, 116 s). Only Day 7 changed: 7.1 "Get ready" 1 to 2 min (246 words), 7.2 "Your reasons" 2 to 1 min.
- Real totals: Day 0 21 min, Days 1 to 7: 10, 13, 12, 10, 11, 16, 20 min. "about 10 min" for Day 1 is correct (diary 2, video 3, triggers 2, cards 2, complete 1). I did not pad the numbers to reach 20.
- `src/screens/lesson/steps.test.ts` now checks video minutes against the scene tables, diary 2, complete 1, and the day totals.

### 4. Lesson list numbers
- `src/app/day/[day].tsx` shows `1 · Done`, `2 · Up next`... instead of `2.0`, `0.1b`. Also fixes a duplicate React key (Day 7 had two steps with id `7.0`). Test updated.

### 5. "Community" tab label
- `src/components/app-tabs.tsx`: Android tab labels set to 10sp for both states (Material default is 12sp; selected and unselected now share a size). iOS unchanged. **Not verified on a device or emulator here.** See "Could not fix".

### 6. Cravings ridden
- `src/store/state.ts`: optional `cravingsRidden?: number`. `hydrate()` defaults it to 0 and repairs bad values. `actions.cravingRidden()`.
- Counted on SOS "Better" (`src/app/sos.tsx`) and when an urge surf ends lower (`src/app/urge-surf.tsx`, same rule as the copy's "waves ridden": after < before). Not shown anywhere.

### 7. Old saves
- `src/store/persistence.test.ts`: an old save with no `tasks`, `urgeWaits`, `products`, `diary` or `cravingsRidden` hydrates without throwing; wrong-typed values are repaired. Found and fixed one gap: `tasks` saved as an array was kept as an array.

`docs/CONTENT.md` updated for all of the above.

## Needs copy review

1. **Welcome says "Each lesson takes 20 to 30 minutes"** (`src/content/day0.ts`, welcome body). The built lessons take 10 to 20 minutes (Day 0 about 21). The estimate on Home is honest; the Welcome line is not. Suggested: "10 to 20 minutes", or build the exercises still listed as "not built" in docs/CONTENT.md.
2. **"someone you trust"** as the `[support name]` fallback. It comes from the placeholder table in `content/exercises_integration.md` ("If empty"), and lives in `src/hooks/use-script-vars.ts` (`SUPPORT_NAME_FALLBACK`) beside the existing `[hardest time]` fallback. No screen saves a support name yet (the 3.3b screen is not built), so every user sees the fallback.
3. **Singular countdown lines are missing.** With only "In [N] days" / "In [hours] hours" / "Next health win in [N] days." / "Next win in [N] days: ...", the app rounds 1 up to 2. A 20-minute win shows "In 2 hours" at the start. If copy adds "In 1 hour", "In 1 day", "In [minutes] minutes" and an hours form of the Home and Progress lines, the rounding can go.
4. **Two different fallbacks for `[hardest time]`**: `full_scripts.md` says "your hard time", `exercises_integration.md` says "18:00". The app uses "your hard time" everywhere.
5. **Day 3 check-in, "Yes" reply is empty** (`exercises.taskCheckIns[3].replies.yes` parses to ""), so tapping Yes shows no reply. This is a content/parse issue, left for the copy agents.
6. **Day 3 task after a dropped sentence**: not an issue today because of the fallback, but any task whose first sentence is only a placeholder sentence will read oddly once dropped. Tasks with `[place]` / `[morning thing]` read fine.

## Could not fix / limits

- **Tab label**: 10sp is my best estimate; I could not run an emulator to confirm "Community" fits at 360dp, and it can still be cut at a large system font size or on screens narrower than 360dp. If it still clips, code cannot do more with the native tab bar: the options are a shorter approved label or four tabs.
- **Day 7 no-smoke video** is 3 min, the standard one 4. The estimate uses 4 for everyone (`dayMinutes` does not read state).
- **Trigger scripts** (`src/app/trigger-scripts.tsx`) have no "Better" answer, so they do not add to cravings ridden.
