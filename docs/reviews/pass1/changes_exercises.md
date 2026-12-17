# Pass 1 changes: exercises

Files edited: `content/exercises.md`, `content/exercises_integration.md`. No heading, screen ID, existing field label, table header, bullet label or pause marker was renamed or removed. Section count is still 103, and the O1.3 voice guide still has 18 lines. Checked with a temp copy of `scripts/build-content.mjs`.

## A. Structural changes (for the engineer)

### A1. Diary copy is hard-coded in `src/content/exercises.ts`: re-type these strings

The diary (D.1 to D.7) and the O1 replies are typed by hand in `exercises.ts`, so the fidelity test fails until they match the new copy.

| Key in `exercises.ts` | Screen | What changed |
|:--|:--|:--|
| `diary.d1.replyNo` | D.1 | New text. No longer says "Keep things as they are" (psychiatrist S3) |
| `diary.d1.replyNoPregnant` | D.1 | "for you and your baby" is now "right now" (the flag also covers trying for a baby and breastfeeding, S9) |
| `diary.d2.picture`, `diary.d2.lineVapers` | D.2 | A vape is counted in pick-ups |
| `diary.d4.replyCalmer`, `replyNotCalmer`, `replyDefault` | D.4 | New text, two source tags in `replyCalmer` |
| `diary.d6.body[2]` | D.6 | "Please don't add extra. Your normal amount, or less, is fine. Day 7 is your stop day." |
| `diary.d7.body`, `diary.d7.replyNo` | D.7 | Praise line removed. Tag moved inside the reply |
| `urgeSurfing.rateAgain.replyLower`, `replySame` | O1.4 | New text |

Not changed: D.3 chips, D.4 sliders and chips, all of D.5 (NHS wording kept), the D.7 question, O1.1, O1.2.

### A2. New fields (exact labels)

| Screen | New field label | Shows when |
|:--|:--|:--|
| D.1 | `Reply if "No", extra line for users sent to 0.4b` | route is doctor (0.4b), under the "No" reply |
| D.3 | `Line for vapers, under the row 1 label` | vapes ticked |
| D.4 | `Body for vapers (replaces the body above)` | vapes ticked |
| D.6 | `Line for vape-only users (replaces the second paragraph)` | vapes is the only product |
| Day 0 task | `Line for vapers` | parsed by `taskOf` already, no wiring |
| Day 1 task | `Line for vapers` | same |
| Day 3 task | `Line for vapers`, `Line under the task text` | same |
| Day 4 task | `Line for vapers`, `Task text for users with the pregnancy flag (replaces the task text above)`, `Dev note` | same |
| Day 5 task | `Line for vapers` | same |
| Day 6 task | `Line for vapers`, `Line under the task text` | same |
| Day 7 task | `Line for vapers`, `Line under the task text` | same |
| Check-in on Day 3 | bullet `Reply if "Yes"` (plain), plus a `Dev note` field | see A3 |
| 4.3b (not built) | `Title for vape-only users`, `Body for vape-only users`, `Checklist for vape-only users`, `Helper text for vape-only users, under "A website or delivery app"` | vapes is the only product |
| 6.4c, 7.7b, O2.1 (not built) | `Dev note for vape-only users` | hide the caffeine items |
| 7.7b (not built) | `Line for vapers, under the checklist` | vapes ticked |

Note: `TaskCard` shows "Line for vapers" to heated tobacco users too. Each new vape line starts with "For a vape" or names the vape, so it reads right for them.

### A3. Check-in on Day 3: a reply which was empty is now filled, and needs one small fix

`checkInOf` looks for the bullet `Reply if "Yes":`. Day 3 only had the two bullets with a condition, so the built app showed no reply after "Yes". A plain `Reply if "Yes"` bullet is now first in the list. Wire needed: for users with the pregnancy flag on Day 3, use the bullets `Reply if "Yes", for users with the pregnancy flag` and `Reply if "Partly", for users with the pregnancy flag`. Today the code only swaps "Not yet", so a pregnant user would see the puff-count reply.

### A4. Day 4 task changed

- `Task title` and the Day 5 `Task shown` are now "A break without nicotine" (was "Clear one place"). Both are parsed, so no code change. Suggested id: `break_no_nicotine` (integration file updated, `clear_one` parked).
- Reason: the old text needed [place] from screen 4.3c, which is not built. The new task is the psychologist's stand-in and element E6, and it carries the core idea through Day 4 (problem 11).
- The clearing step moved into the Day 6 task text. When 4.3b to 4.3d are built, the owner decides which task Day 4 shows.

### A5. Placeholders removed from built task blocks

| Block | Was | Now |
|:--|:--|:--|
| Day 3 task text | [support name] | "one person you trust" |
| Day 4 check-in "Yes" | [support name] | none |
| Day 4 task text | [place] | new task, none |
| Day 5 task text | needed a saved "then" step | names a stand-in step, and still points to the plan if one exists |
| Day 6 task text and checklist | [support name] | "one person you trust", "Told one person my hard hour" |
| Day 7 task text | [support name], [morning thing] | "one person you trust", "a glass of water, a shower or a walk" |

Placeholders in screens not built yet (3.3e, 7.7b, "Where it comes back" lists, the Day 8 extra reply with [place]) are unchanged.

### A6. Other wiring notes

- Day 1 "Not yet" reply no longer says "Tap the timer on Home". The timer is not built.
- Day 2 task text no longer says "rate it in the app". The rating screen is not built. The "Button on the task card" and "Rating screen" fields are kept for when it is.
- O1.3: two voice lines changed ("I need one." and the line before "When you're ready"). If the urge surfing audio is pre-rendered, render those two again. Line count and pause markers are the same.
- Bullets `Buttons after "Not yet": Message my coach / Do it today / Skip it` (Day 4 check-in) kept as structure. The reply text no longer points at the coach, because the coach is not live yet.
- No Sec values, video totals or time budgets changed.

## B. New or changed health facts

| Fact | Tag | Where |
|:--|:--|:--|
| Nicotine withdrawal is not dangerous | [NHS] (fact 6, already in the file) | D.1 "No" reply |
| Some medicine doses need a check after stopping smoking | [NICE NG209] (fact 30) | D.1 extra line for 0.4b users |
| The nicotine ended a dip the last one made | [Parrott 1999] (fact 2) | D.4 reply, Day 3 check-in "Yes" |
| On average, people who stop feel less stress after a few weeks | [Taylor et al. 2014 BMJ] (fact 3). "often" became "on average" | D.4 reply |
| A craving usually lasts a few minutes | [NHS]. Checked today on the NHS Better Health page "Understand your smoking triggers and cravings": "Cravings usually only last a few minutes". This answers psychiatrist A14 for 5.3c and fact 18 | Day 2 check-in "Yes", fact 18 |
| Support from people around you is linked to stopping | [Westmaas et al. 2010] (fact 14) | Day 4 check-in "Yes" |
| Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks | [NHS] (shared wording) | Day 8 check-in "Yes" |
| The caffeine change after stopping comes from tobacco smoke, not nicotine, so it is hidden for vape-only users | [Benowitz et al. 1989 BMJ], advisor to confirm | Dev notes on 6.4c, 7.7b, O2.1. Fact 21 |
| A vape has a battery and does not go in a home bin | No health tag. New fact 36, owner to confirm per country | Day 7 task, 7.7b |

Removed claims: "Each wave you ride teaches your brain the urge passes" (O1.4), "Lots of people find the urge rises, then fades" (Day 2 check-in), "This is how people make it through the first day" (Day 7 check-in).

## C. Shared lines to keep in sync

- **Crisis card:** not touched. It is still word for word the same as the crisis card in `content/full_scripts.md` (checked with diff). If part 3 changes the main card (psychiatrist S12), copy the new text here.
- **Pregnancy line:** not touched. It matches the main file's current line in every place. Part 1 may change it (S9, three groups). If it does, replace it here in the team notes, 0.6c, D.6 and the Day 0, 1, 2, 4, 5 and 6 tasks, and in section 1 of the integration file.
- **7.7b "If I feel unwell" line** still says 'tap SOS, then "I feel unwell"'. Re-sync with the main file once the "Get support now" route is decided there.
- **D.5:** unchanged.

## D. Findings not applied, and why

- Psychiatrist S3 button "I've already stopped" and the rule "two No logs set the no-smoke Day 7": needs new state and a new button. In backlog.
- Smoker T4 diary stepper "How many did you enjoy?" and Day 7 totals: D.4 structure is frozen. The count now lives in the Day 2 task and Day 3 check-in. Stepper in backlog.
- Psychologist E2 chip row in D.4 and screen 7.2c: structure change in a built screen. In backlog.
- Psychologist E1 "Today's truth" cards: new feature in the main flow, not in this file.
- Smoker T34 chip "I'd rather keep it private for now" on 3.3c: changes a chip count. The idea is in the Day 3 task line and "Not yet" reply. Chip in backlog.
- Psychiatrist S9 three pregnancy flags: needs a follow-up question. Only the D.1 reply was made true for all three groups.
- Psychiatrist S10 "Hard on 5 of 7 days opens D.7", S12 crisis card fixes: main file and engineering.
- Psychiatrist P5 Day 6 card from diary data: new screen with new data. In backlog.
- Vaper T35 "More nicotine now makes the first days harder": no source. Left out. The vape-only D.6 line makes no health claim.
- Vaper T33 rename "Your smoking diary" to "Your diary": the title sits in a heading and in built strings. In backlog.
- D.3 chips for vapers (bed, desk): chip list and its enum are frozen. A vaper line was added in its place.
- Coach and buddy lines in screens not built (3.3c, 5.3c row, O8): they depend on the coach going live. Left for the owner.
