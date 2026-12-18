# Content: how the copy maps into the app

## Sources

- **Scope** (what each screen does): `docs/SCOPE.md`, "LastPuff: scope of work".
- **Copy** (every word the user sees): `content/full_scripts.md`, version 2, and `content/exercises.md` (the daily exercises), both approved by an independent reviewer. They are committed so the app and its tests always build from the same text. `content/exercises_integration.md` says where each exercise sits, what it saves and the safety rules; the rules are implemented in `src/logic/safety.ts`.

## The rule

Every user-facing string comes from `content/full_scripts.md` exactly. Nothing is paraphrased. A test enforces it.

## How it is wired

```
content/full_scripts.md
   |  node scripts/build-content.mjs        (structure only: headings, tables, **Label:** fields, bullets)
   v
src/content/generated/scripts.json
   |
   +--> src/content/generated-modules.ts    tables and script blocks, parsed, never retyped:
   |       badges, push texts (full + private), 17 craving scripts with pauses and
   |       "Screen:" lines, 8 video scene tables, Home day titles, milestones, timeline
   |
   +--> src/content/day0.ts, days.ts, app.ts, after.ts, support.ts
           screen copy copied verbatim into typed objects (one export per screen)
```

`src/content/content-fidelity.test.ts` walks every string exported from `src/content` and checks it appears character for character in `full_scripts.md` (bold markers removed). About 1,200 strings are checked on every CI run. Keys that hold identifiers (`id`, `icon`, `tags`, `days`, ...) are skipped.

### Placeholders

Placeholders keep their exact text from the copy, e.g. `Day [day X] free`, and are filled at render time by `fill()` in `src/logic/copy.ts`. The "If empty" rules from the placeholder table in the copy are applied in `src/hooks/use-script-vars.ts` and in the screens (for example `[day X]` = 0 shows "Your first day starts now." on Progress, the reasons strip hides with no reasons, `[buddy name]` falls back to "my buddy").

### Source tags

Tags such as `[NHS]` or `[WHO 2023]` are never shown inline and never spoken. `stripSources()` removes them from the text and `<SourceLinks>` shows them as "Source: NHS" links under the card. The link targets live in `src/config/sources.ts` and must be replaced by the medical advisor with the exact page for each of the 35 facts before launch.

### Pauses and spoken lines

Craving scripts are parsed into segments with their pauses (`(pause)` = 2 s, `(pause 3s)` = 3 s). Spoken text never contains personal data or source tags (tested in `src/logic/scripts.test.ts`). Personal data appears only in the on-screen "Screen:" lines.

### Recent copy additions

- Profile "Badges" row (`[earned] of 13 earned`) and the Badges screen (title, section headings, "In [N] days" locked label): `app.profile.rows.badges`, `generated.badgesScreen`, route `src/app/badges.tsx`.
- Home reasons strip with two reasons, one reason, or hidden: `reasonsStrip()` in `src/logic/copy.ts` (tested).

## Where each part of the copy lives

| Copy section | Module | Screen / route |
|---|---|---|
| Day 0 (0.0a to 0.7) | `day0.ts` | `src/app/age.tsx`, `consent.tsx`, lesson steps in `screens/lesson/day0-steps.tsx` |
| Days 1 to 7 | `days.ts`, video tables in `generated-modules.ts` | `screens/lesson/day-steps.tsx`, `day7-steps.tsx` |
| Smoking diary, daily tasks and check-ins, urge surfing | `exercises.ts` (tasks parsed from `generated/exercises.json`) | `screens/lesson/diary-step.tsx`, `task-step.tsx`, `app/urge-surf.tsx` |
| Home, lesson list, SOS, Community, Profile, clinic list | `app.ts` | `screens/home.tsx`, `app/day/[day].tsx`, `app/sos.tsx`, tabs |
| Check-in, Progress, milestones, timeline, Tools, hard-time plan, slip | `after.ts` | `app/check-in.tsx`, `(tabs)/progress.tsx`, `milestone.tsx`, `timeline.tsx`, `(tabs)/tools.tsx`, `evening-plan.tsx`, `slip.tsx` |
| Life coach, WhatsApp groups, Emergency | `support.ts` | `app/coach/*`, `app/groups/*`, `unwell.tsx`, `emergency.tsx` |
| Craving scripts, trigger scripts, push notifications, badges | `generated-modules.ts` | `components/script-player.tsx`, `app/trigger-scripts.tsx`, `logic/notify-plan.ts`, `app/badges.tsx` |

## Decisions where the copy is silent

- **Continue buttons.** Some screens in the copy have no button after their reply (for example after "Saved. These are your reasons."). The app reuses the nearest approved label: "Next" (from 0.2) to move on, "Close" (0.7) to leave a day-complete screen, "Continue" (0.4a) after "Remind me later" on 0.4b, and "Done" after a tool.
- **Lesson list labels.** The copy defines six step labels (Video, Read card, Quiz, Write-in, Fact cards, Day complete). Steps with other screen types use the closest one: calculator (4.1) is "Fact cards"; swipe practice (5.2), breathing (6.2), 7.1 and 7.2 are "Read card"; the numbers form, contact form, recorder (6.4) and the promise (7.4) are "Write-in"; 7.0 is "Quiz".
- **Step minutes** (`src/screens/lesson/steps.ts`) are honest estimates, never padded: a video is its scene-table length rounded to the minute (tested), the diary with "Yesterday's task" is 2, a day-complete screen is 1, reading is about 1 minute per 150 words. Totals today: Day 0 about 21 min, Days 1 to 7 between 10 and 20 min. The Welcome line "Each lesson takes 20 to 30 minutes" is longer than the built lessons and needs copy review.
- **Minutes per use** (4.1): 5, 10, 15 and 20 minutes ("More than 15" counts as 20), as the copy's dev note says (team estimate).
- **Money saved and cigarettes not smoked** use all smoke-free days so far (slips included), so savings never go backwards after a slip. "Days free" is the current run.
- **Check-in "I feel unwell" link** shows on Days 8 to 14, i.e. days free 1 to 7.
- **Coach check-ins** on Days 14, 30 and 90 are counted from the Day 7 promise (Day 14 = 7 days after it).
- **Hard time card** on Home shows from 2 hours before the hardest time of day until that time.
- **Healing timeline under a day.** A win 24 hours away or less counts in hours of the current run ("In [hours] hours"), on the timeline, Home and Progress. They never send a push.
- **Countdowns never show 1.** The copy has only plural lines ("In [N] days", "In [hours] hours", "Next health win in [N] days."), so every countdown is rounded up to at least 2 (`pluralCount` in `src/logic/timeline.ts`). A singular line needs new copy.
- **Task placeholders.** Task texts and check-in replies are filled with `fillOrDrop()` (`src/logic/copy.ts`): `[support name]` uses its "If empty" text "someone you trust" (no screen saves a support name yet), and a sentence whose placeholder has no value (`[place]`, `[morning thing]`) is left out ("hide the line").
- **Lesson list numbers.** Steps show a running number (1, 2, 3...), not the internal screen ids.
- **Tab labels on Android** use 10sp so "Community" fits five tabs on a narrow screen.
- **Trigger scripts order.** Scripts matching the user's 1.2 triggers come first (`TRIGGER_FOR_SCRIPT`).
- **Sleep reset.** The 3-bad-nights "Start sleep reset" button opens the Sleep help cards; the full O2 sleep reset is not built yet.
- **Videos.** The lesson videos are rendered from the scene tables with an offline voice (`scripts/video/`, docs/VIDEOS.md). Replace them with produced videos when ready.
- **SOS "Talk to someone now"**: buttons for people who are not set are hidden. Buddy matching has no backend in v1, so "Text my buddy" is hidden; "Play my script again" and "Find a clinic near me" show when no emergency contact is set.
- **App voice.** Recorded app-voice audio for the scripts does not exist yet, so the device's text-to-speech reads the voice lines (female or male voice picked by name where the device offers one). Replace `ScriptPlayer`'s speech with recorded files when they are ready.

## Strings outside the approved copy (need copy review)

All of them are in `src/content/app-strings.ts` or marked `NOT IN APPROVED COPY` in code:

- The theme picker labels and six design names live in `pending.theme` for interface copy review. They are shared by the age screen and Profile.

| Where | Text |
|---|---|
| Screen-reader labels | "Back", "Close", "Play script", "SOS: help with a craving now", signature area label, "Day [N] done / locked / today", "Locked", "[N] of 5 stars" |
| Validation | "Please enter a real date.", "Please pick a time." |
| Video offline states | "This video needs the internet", offline body, "Videos are not set up in this build yet...", "Try again", "What the video says" |
| Calls | "Calls are not available on this device. Please dial [number]." |
| OS permission prompts (`app.config.ts`) | microphone and contacts permission texts |
| Android notification channel | "Reminders" |
| Small composed labels | step counters such as "2 / 7", date field hints "DD", "MM", "YYYY", "Call 998" on the empty clinic list, the "LastPuff" name on a share card when the user ticks the box |

## Changing copy

1. Change `content/full_scripts.md` (after review).
2. Run `node scripts/build-content.mjs` if a table, script, heading or push text changed.
3. Update the matching string in `src/content/*.ts` if it is hand-copied.
4. Run `npm test`. The fidelity test fails on any string that no longer matches the approved file.
5. Copy-only changes can ship over the air (docs/OTA.md).


## Safety and exercises

- **Safety check** has 6 questions (1 pregnancy, trying for a baby or breastfeeding; 2 heart; 3 serious mental illness; 4 fits or epilepsy; 5 daily medicines; 6 other drugs), then 0.3b Your mood (PHQ-2, `phq2Score`, mood card at 3 or more) and the crisis card (`src/app/crisis.tsx`, copy in `support.crisis`). The mood score never changes the route.
- **Routing** (`safetyRoute` in `src/logic/smoking.ts`; `routeKind`, `pregnancyFlag`, `noSmokeDay7`, `skipsDiary` and D.5 to D.7 in `src/logic/safety.ts`) is pure and covered by Jest. Any Yes sends the user to 0.4b. Nothing locks a day: nicotine withdrawal is not dangerous. `slipRedo` (set by "Redo Day 6 and Day 7") forces the no-smoke Day 7 and skips the diary on Days 6 and 7.
- **Smoking diary** D.1 to D.4 with D.5 (chest pain or trouble breathing: "Yes, right now" opens the Emergency screen), D.6 (using more before Day 7, asks only to go back to normal) and D.7 (low mood twice: crisis card link) is the first step of Days 1 to 7, followed by "Yesterday's task".
- **Developer shortcut** opens any day in test builds and is ignored in builds without `EXPO_PUBLIC_DEV_TOOLS`.

## Exercises built in this version

Built: smoking diary D.1 to D.7, "Today in real life" task cards on each day-complete screen (Days 0 to 7), the "Yesterday's task" check-in on Days 1 to 7, urge surfing (O1, from SOS "Surf it"), 4-7-8 breathing, trigger scripts.

Not built yet (copy approved, in `content/exercises.md`): readiness rulers 0.5b to 0.5e, the trigger map 1.3b to 1.3e, the Day 2 "Notice each puff" rating screen and 30-minute push, 2.2b to 2.2e, 3.3b to 3.3e, 4.3b to 4.3d, 5.3b to 5.3d, 6.4b to 6.4d, 7.2b, 7.7b and the doctor card, the Day 8 task check-in, and ongoing exercises O2 to O8. The task cards already tell the user what to do each day.

| Where | Text |
|---|---|
| Lesson list | "Diary" (step label named in `exercises_integration.md`) |
