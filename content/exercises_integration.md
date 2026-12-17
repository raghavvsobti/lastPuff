# LastPuff: exercises integration notes (for the engineer)

Copy lives in "exercises.md". This file says where each piece sits, what it saves, and where the data is reused. All data is health data: store it on the device, encrypted, and include it in "Delete my data".

Every exercise is marked "Medical advisor to review before launch". Ship nothing from this file to users before the review.

## 1. Where each exercise sits in the flow

| Day | New screens | Insert after | Insert before |
|:--|:--|:--|:--|
| 0 | 0.5b and 0.5c (importance ruler and why) | 0.5 Your why | 0.6 Your numbers |
| 0 | 0.6c Your smoking diary (the doctor card is not on Day 0) | 0.6b Emergency contact | 0.7 Day 0 complete |
| 0 | Task card "Count today" | inside 0.7, above the message | |
| 1 | 0.5d and 0.5e, under the top line "Before we start Day 1" (field names stay `readiness.*`) | day start | D.1 smoking diary |
| 1 to 7 | D.1 to D.4 smoking diary (D.5, D.6, D.7 are conditional), then "Yesterday's task" check-in. Not shown on a redo of Day 6 or Day 7 after a slip. The daily check-in covers smoking on those days. From Day 4, D.3 shows only the time picker, with "where" and "who" prefilled from the most common answers. | day start | first lesson screen of the day (1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.0) |
| 1 | 1.3b to 1.3e Trigger map | 1.3 Read card | 1.4 Day 1 complete |
| 1 | Task card "The 10-minute wait" plus timer screen | inside 1.4, under the message | |
| 2 | 2.2b to 2.2e Puff test (belief, prediction, gains, worries) | 2.2 Video: What nicotine gives you | 2.3 Day 2 complete |
| 2 | Task card "Notice each puff" plus rating screen and the 30-minute push (pregnancy flag: "Notice each urge", no rating screen, no push) | inside 2.3, under the message | |
| 3 | 3.3b Body today, 3.3c to 3.3e Support circle | 3.3 Worry write-in | 3.4 Day 3 complete |
| 4 | 4.3b to 4.3d Smoke-free home | 4.3 Video: The lost minutes | 4.4 Day 4 complete |
| 5 | 5.3b If-then plans, 5.3c Delay-and-distract plan plus worry plans, 5.3d Events | 5.3 Quiz (three situations) | 5.4 Day 5 complete |
| 6 | 6.4b to 6.4d First free day, wind-down with 4-7-8, test run | 6.4 Record your script | 6.5 Day 6 complete |
| 7 | 7.2b Your words from Day 0 | 7.2 Your reasons | 7.3 Video |
| 7 | 7.7b Next 24 hours, then Doctor card (Day 7 top line) | 7.7 Your first week | 7.8 Tonight |
| 8 | Day 7 task check-in | first daily check-in | Question 1 |
| 8+ | Ongoing exercises 1 to 8 | Home card "This week" and Tools tab "Exercises" | |

**Day 6 numbering.** In LastSip the Day 6 exercise screens are 6.3b to 6.3d. In LastPuff, the main file uses 6.3b for its medicines card, so the exercise screens are 6.4b, 6.4c and 6.4d. They sit after 6.4 (Record your script) and before 6.5. Any code keyed on `6.3b`, `6.3c`, `6.3d` for the exercise must use `6.4b`, `6.4c`, `6.4d`.

Lesson list step type labels to add: Diary / Slider / Chips / Rank / Timer / Checklist / Planner / Guide.

**No Day 7 lock.** LastPuff has no screen 7.0a. Day 7 is never locked, for any user, including users on the 0.4b path and users who saw D.5. The diary comes before 7.0 on Day 7.

**Redo after a slip.** When the user picks "Redo Day 6 and Day 7" in the Slip flow: set `slip.redo = true`. On those two days, skip the diary and "Yesterday's task", use the redo lines listed under the Slip rule in the main file, and always play the no-smoke versions of 7.1 and 7.3. Hide "Do it with a last puff" and the Day 6 item "Only one cigarette or one vape session kept for Day 7". Clear `slip.redo` when Day 7 is done.

**Pregnancy flag.** `safety.pregnant = true` when safety Question 1 on 0.3 is "Yes". One flag only. LastSip's `pregnantStopNow`, `pregnantDependent` and `safety.route` do not exist in LastPuff. The flag swaps every "keep smoking or vaping as normal" line for the single pregnancy line ("You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS]."), switches D.1 "No", D.5, D.6, the Day 0, 1, 2, 4, 5 and 6 tasks to their pregnancy versions, hides "Do it with a last puff" and the "one cigarette" checklist item, and makes Day 7 always the no-smoke version. Never reverse it automatically. The user changes it in Profile only by answering the safety check again. Open for the owner: Question 1 also covers "trying to get pregnant" and "breastfeeding", and the line says "You're pregnant". Owner and medical advisor to decide the wording for those two groups.

**Medicines.** `medicines` (from 0.4c: `will_ask`, `already_use`, `not_now`) and 7.0 Question 2 decide where medicine lines and chips show: the 6.4b chip "Use my nicotine replacement or medicine", the Day 6 checklist item "My quit medicine is ready", the 7.7b "Line for users who use a quit medicine", and the O2.1 patch line.

**Product lines.** `products` (from 0.1b) decides "Line for vapers", "Line for shisha" and "Line for midwakh". Users who ticked only vapes get "vaping" in the 3.3e messages. Every "Today in real life" task for Days 0 to 7 now has a "Line for vapers". The diary has three: D.2 (under the helper text), D.3 (under the row 1 label) and D.4 ("Body for vapers", replaces the body). Fields marked "for vape-only users" (D.6, 4.3b, and the dev notes on 6.4c, 7.7b and O2.1) show only when vapes is the one product ticked (`vapeOnly`). A user who also smokes keeps the cigarette wording there.

**Counting a vape.** One "time" for a vape is one pick-up: each time the user picks it up and takes a few puffs. `diary[].count` keeps its range. "More than 60" is likely for heavy vapers, so never show it as an error.

**Task cards need no saved data.** The task texts for Days 3, 4, 5, 6 and 7 carry no placeholders. They read "one person you trust" where [support name] was, and name a stand-in where [place] and [morning thing] were. `TaskCard` shows them as written. When 3.3c to 3.3e and 7.7b are built, the owner decides whether to bring the names back.

**Day 4 task.** The Day 4 task is "A break without nicotine" (`break_no_nicotine`). "Clear one place" (`clear_one`) is parked until 4.3b to 4.3d are built. Its clearing step now sits in the Day 6 task text.

**Stopping early.** D.1 "No" tells the user staying stopped is fine. Users sent to 0.4b also get the "extra line for users sent to 0.4b" under it. Never show a "keep smoking" line to a user whose last diary log was "No".

**Day 3 check-in replies.** The plain `Reply if "Yes"` shows when `beliefTest.actualDuring` is null. With the pregnancy flag, use the three pregnancy replies (Yes, Partly, Not yet) on this day.

## 2. Data saved (field names and types)

Use one local store keyed by user. Types: `int` (0 to 10 unless noted), `string`, `string[]`, `date` (ISO date), `datetime` (ISO, local time zone), `time` (HH:mm), `bool`, `enum`.

### Day 0

| Field | Type | Notes |
|:--|:--|:--|
| `readiness.importance` | int | 0.5b |
| `readiness.importanceReason` | string | 0.5c, up to 280 chars |
| `readiness.confidence` | int | 0.5d |
| `readiness.helpChips` | string[] | 0.5e, ids: craving_tools, hard_time_plan, support, sleep, say_no, doctor, smoke_free_home, other |
| `readiness.helpOther` | string | |
| `readiness.ratedAt` | datetime | |
| `diary.reminderOn` | bool | 0.6c, default true |

### Smoking diary (one entry per D.1 to D.4 run)

| Field | Type | Notes |
|:--|:--|:--|
| `diary[].id` | string | |
| `diary[].loggedAt` | datetime | |
| `diary[].used` | bool | D.1 |
| `diary[].products` | string[] | D.2: cigarettes, vape, heated, shisha, midwakh, other |
| `diary[].count` | int (1 to 61) | 61 = "More than 60" |
| `diary[].firstUseAt` | time | D.3, first one after waking |
| `diary[].where` | enum | home, car, work, cafe, friend_home, other |
| `diary[].withWhom` | string[] | alone, partner, friends, family, work, other |
| `diary[].stressBefore` | int | D.4 slider 1 |
| `diary[].stressAfter` | int | D.4 slider 2 |
| `diary[].mood` | int | D.4 slider 3 |
| `diary[].flags` | string[] | slept_badly, anxious, low, cough, chest_breath, none |
| `safety.pregnant` | bool | safety Question 1 = Yes. See "Pregnancy flag" in section 1 |
| `slip.redo` | bool | true during a redo of Day 6 and Day 7 after a slip |
| `safety.unwellFlagged` | bool | true once D.5 has shown. Turns on the doctor reminder push. Never locks a day |
| `safety.unwellAnswer` | enum | now, passed, with `safety.unwellAt` datetime (last D.5 answer) |
| `safety.preQuitRiseShown` | bool | D.6 |
| `safety.moodCheckAnswer` | enum | yes, no, prefer_not, with `safety.moodCheckAt` datetime |

### Task check-ins

| Field | Type | Notes |
|:--|:--|:--|
| `tasks[day].id` | enum | count_today, wait_10, notice_puff, tell_one, break_no_nicotine, plan_first, set_up_tomorrow, first_24h (pregnancy flag: notice_urge in place of notice_puff). clear_one is parked, see "Day 4 task" in section 1 |
| `tasks[day].status` | enum | yes, partly, not_yet, skipped |
| `tasks[day].answeredAt` | datetime | |
| `tasks[day].carriedToToday` | bool | "Do it today" |

### Day 1

| Field | Type | Notes |
|:--|:--|:--|
| `triggers[].id` | string | from 1.2 option ids, plus custom |
| `triggers[].label` | string | |
| `triggers[].strength` | int | 1.3b |
| `triggers[].rank` | int | 1.3c, 1 = strongest |
| `triggers[].when` | string[] | 1.3d, top 3 only: morning_first, mid_morning, after_lunch, late_afternoon, evening, late_night, other |
| `triggers[].feeling` | string[] | |
| `triggers[].next` | string[] | light_alone, outside_with_others, reach_vape, offered, buy, other |
| `triggers[].source` | enum | day1, slip |
| `urgeWait[]` | {before: int, after: int, at: datetime} | 1.4 timer, also O1 |

### Day 2

| Field | Type | Notes |
|:--|:--|:--|
| `beliefTest.belief` | enum | calm, focus, break, bored, taste |
| `beliefTest.predictDuring` | int | 2.2c slider 1 |
| `beliefTest.predictAfter` | int | 2.2c slider 2 (30 minutes later) |
| `beliefTest.actualTaste` | int or null | rating screen slider 1 |
| `beliefTest.actualDuring` | int or null | rating screen slider 2 |
| `beliefTest.gave` | string[] | rating screen chips: calm, break, relief, something_to_do, nothing_much, other |
| `beliefTest.actualAfter` | int or null | from the 30-minute push screen |
| `beliefTest.ratedAt` | datetime or null | rating screen save time, the push fires at ratedAt + 30 min |
| `beliefTest.urgeWant` | enum or null | users with the pregnancy flag only: calm, break, focus, something_to_do, other |
| `gains.chips` | string[] | 2.2d: breathing, money, taste, smell, heart_lungs, proud, time, example, smoke_free_home, other |
| `gains.top` | string | the text answer, or first chip if empty |
| `worries` | string[] | 2.2e: cravings, irritable, sleep, weight, stress_no_break, left_out, hands, low_anxious, none, other |

### Day 3

| Field | Type | Notes |
|:--|:--|:--|
| `bodyCheck[]` | {sleep, energy, mood, worry, breathing: int, at: date, source: enum day3, week4, week8, week12} | worry is reversed: high = bad |
| `support.circle` | string[] | 3.3c |
| `support.name` | string | 3.3d, first name only, no phone |
| `support.message` | string | 3.3e |
| `support.helpType` | enum | check_in, no_offers, not_near_me, be_there, private |

### Day 4

| Field | Type | Notes |
|:--|:--|:--|
| `home.places[]` | {id: string, label: string, cleared: bool, clearedAt: date or null} | 4.3b ids: pockets_bag, car, bedroom, living, smoking_spot, work, charger, shisha_midwakh, shop, other |
| `home.todayPlace` | string | 4.3c |
| `home.newRoute` | string | shop only |
| `home.shoppingList` | string[] | 4.3d: gum, mints, water, crunchy_snacks, hands, toothpicks, nrt, other. Shown in Tools |

### Day 5

| Field | Type | Notes |
|:--|:--|:--|
| `plans[]` | {id, kind: enum trigger, delay, worry, chain, ifText: string, thenChips: string[], thenText: string, triggerId: string or null} | 5.3b (trigger), 5.3c (delay and worry), O6 adds chain |
| `delayPlan` | {minutes: int (fixed 10), distractions: string[] (up to 3)} | 5.3c part 1. ids: water, gum, breathe_478, walk, text, sos_script, hands, teeth. Also saved as one `plans[]` row with kind delay |
| `events[]` | {id, type: enum, date: date, risk: int or null, plan: object or null, outcome: enum or null, helped: string} | 5.3d, O5. type ids: wedding, majlis, shisha_night, ramadan, party, work, trip, family, hard_date, other (O5.1 "Other") |

### Day 6

| Field | Type | Notes |
|:--|:--|:--|
| `dayPlan.slots[]` | {time: time, activity: string, isWave: bool} | 6.4b |
| `dayPlan.windDown` | string[] | 6.4c: usual_wake, phone_away, no_caffeine_2pm, half_caffeine, breathe_478, get_up_20 |
| `dayPlan.testRun` | {peak: int, after: int} | 6.4d |
| `dayPlan.setUp` | string[] | task card checklist: gum_snacks, water, told_support, medicine_ready, one_only |

`dayPlan` replaces LastSip's `evening`. `[my plan]` = the slot at [hardest time]. Keep the Tools "My day plan" chips as a fallback for users who skip.

### Day 7

| Field | Type | Notes |
|:--|:--|:--|
| `plan24.supportName` | string | defaults to `support.name` |
| `plan24.addSupportToSos` | bool | |
| `plan24.cleared` | string[] | place ids ticked |
| `plan24.body` | string[] | water, gum_snacks, meals, less_caffeine, usual_bed |
| `plan24.morningThing` | string | |
| `plan24.knowsUnwellButton` | bool | not required |
| `plan24.savedAt` | datetime | card shows until savedAt + 24 h |

### Ongoing

| Exercise | Fields |
|:--|:--|
| O1 Urge surfing | `urgeSurf[]`: {before: int, after: int, mode: enum real, memory, at: datetime} |
| O2 Sleep reset | `sleepReset`: {wakeTime: time, windDown: string[], logOn: bool, startedAt: date}, `sleepLog[]`: {night: int 1 to 14, asleepAt: time, wakeUps: int 0 to 4, rested: int} |
| O3 Thought check | `thoughts[]`: {thought: string, beliefBefore: int, lastTime, friend, evidence, truer: string, beliefAfter: int, at: datetime} |
| O4 Good things | `interests: string[]`, `goodThings[]`: {title, type: enum fun, matters, people, at: datetime, enjoy: int or null, meaning: int or null, done: bool} |
| O5 Event planner | stored in `events[]`. `plan` = {hold: string, line: string, whoKnows: string, where: string, leaveAt: time} |
| O6 Decision chain | `chains[]`: {kind: enum slip, close_call, steps: string[], exitIndex: int, newChoice: string, at: datetime} |
| O7 Problem solver | `problems[]`: {area: enum, text: string, options: {text: string, score: int}[], firstStep: string, due: date, review: enum done, partly, not_yet or null} |
| O8 Look back | adds to `readiness` history (`readinessHistory[]`) and `bodyCheck[]`, plus `proudest[]`: {text, week: int} |

### Doctor and crisis cards

| Field | Type | Notes |
|:--|:--|:--|
| `doctorCard.seenProfile` | bool | the doctor card is not shown on Day 0 |
| `doctorCard.seen04b` | bool | shown from 0.4b with its own top line |
| `doctorCard.seenDay7` | bool | |
| `doctorCard.listSaved` | bool | |
| `crisis.openedAt[]` | datetime[] | for the counsellor alert only if coach consent is on |

## 3. How data is reused

| Data | Reused in |
|:--|:--|
| `readiness.importanceReason` | 7.2b. O8 table. |
| `readiness.helpChips` | Day-complete tip line (1.4 to 6.5): show one tip per day matching a chip. doctor chip: show "Find a clinic near me" link on every day-complete screen. |
| `diary[]` | D.5, D.6, D.7 rules. 4.1 extra line ("Your diary this week"). Coach view: no diary data unless the user shares it. |
| `triggers` (top 3) | 5.3b. 6.4b wave slots. SOS line "Your top trigger". Push "Before trigger time" uses top trigger time if set. Slip screen 3 adds new triggers with `source: slip`. |
| `urgeWait[]`, `urgeSurf[]`, `dayPlan.testRun` | Day 6 video (on-screen line only, scene 4). O1 reply. O8 "waves ridden" (count of entries where after < before). |
| `beliefTest` | Day 3 check-in results card. 7.3 on-screen text for the slow last puff. O3 first chip. |
| `gains.top` | 7.2b. Progress tab line under the goal bar. |
| `worries` | 5.3c rows. 6.4b tip ("Stress with no break"). "low_anxious" shows the doctor line on 2.3. |
| `bodyCheck[]` | O8 before and after. |
| `support.name` | Day 3 task. Day 6 task. 7.7b. SOS "Message [support name]" when `plan24.addSupportToSos` (opens native SMS with no body and no number, the user picks the contact). |
| `home.places` | 7.7b "Clear the rest". Day 8 check-in extra reply. |
| `home.shoppingList` | Tools "My shopping list". O5 field 1 chips. |
| `plans[]` | Craving script screen line "My plan: [trigger plan 1]". SOS after first "Still strong". Event pushes. |
| `delayPlan` | SOS after the second "Still strong": "Wait 10 minutes. [distraction 1]." |
| `events[]` | Push the day before (full: "Tomorrow: [event]. Your plan is ready. Tap to look at it." Private: "You have a reminder. Tap to see."). Morning-of card. |
| `dayPlan` | Home "Today's plan" card Day 7 and Day 8. Wave-slot pushes Day 7 and Day 8. `[my plan]` everywhere. O2 starting checklist. |
| `plan24` | Home card for 24 h. Day 8 morning script screen line. Coach sees only a plan exists. |
| `sleepLog` | Daily check-in Q2 skipped when filled. A rested score of 3 or lower counts as a bad night. 3 bad nights in a row: sleep tips and "Start sleep reset". 10 bad nights in the last 14: doctor message. O2 result card. |
| `thoughts[].truer` | SOS line for 7 days. Slip screen 3 chips. |
| `goodThings` | Day plan and worry plan chips. Script 3 `[my plan]` fallback. O4 low-score doctor rule. |
| `chains[]` | Adds a `plans[]` row with `kind: chain`. |
| `medicines`, 7.0 Question 2 | Medicine chips and lines (see section 1). |

## 4. New placeholders

| Placeholder | Source | If empty |
|:--|:--|:--|
| [importance], [importance reason] | `readiness` | hide 0.5c title number, hide 7.2b |
| [trigger], [trigger 1] to [trigger 3], [strength n], [when n], [feeling n] | `triggers` | hide the line |
| [before], [after] | urge ratings | always filled on the screen |
| [slider 1], [slider 2] | D.4 stress sliders | always filled on the screen |
| [belief], [belief word] | `beliefTest.belief` | "Nicotine calms me down.", "calm" |
| [prediction during], [prediction after], [actual during], [actual after], [actual taste] | `beliefTest` | show "not logged" |
| [it gave] | `beliefTest.gave`, chip labels joined with ", " | "not logged" |
| [top gain] | `gains.top` | hide the line |
| [support name] | `support.name` | "someone you trust" |
| [Day 7 date] | On Day 3: the date 4 days after the Day 3 lesson is done, as a weekday ("Sunday"). After Day 6 is done: Day 6 done time + 12 h | always filled |
| [place] | `home.todayPlace` or uncleared place | hide the line |
| [trigger plan 1] | `plans[]` for trigger rank 1 | hide the line |
| [distraction 1] | `delayPlan.distractions[0]` | "Drink a glass of cold water" |
| [event] | `events[].type` | "your event" |
| [time], [activity] | `dayPlan.slots` | [my plan] fallback |
| [morning thing] | `plan24.morningThing` | hide the line |
| [yesterday's task title] | `tasks` | always filled |
| [wake-up time], [bedtime] | screen 0.6 | 7:00, 23:00 |
| [hardest time] | screen 0.6, hardest time of day | 18:00 |
| [uses per day] | screen 0.6 | hide the line |
| [diary average] | sum of `diary[].count` since Day 0 ÷ days since Day 0, rounded | hide the line |
| [night number], [first 3 nights average], [last 3 nights average] | `sleepLog` | always filled on O2 |
| [truer thought], [top option], [first step], [good thing], [top 3 by score] | ongoing exercises | hide the line |
| [week number], [waves ridden], [proudest change] | O8 | hide the line |
| [Day 0 importance], [Day 0 confidence], [Day 3 sleep], [Day 3 energy], [Day 3 mood], [Day 3 worry], [Day 3 breathing], [now] | `readiness`, first `bodyCheck[]` entry, O8.1 answers | show "not logged" in the Before column |
| [worry] | 5.3c "Other" row: the 2.2e "Write your own" text | "this worry" |
| [problem] | `problems[].text` (O7) | hide the chip |
| [n], [date] | O7.2 option number, O7.4 date | always filled |

Removed from LastSip: [usual drinking time] (use [hardest time]), [diary drinks] (use [diary average]), [drinks per week] (use [uses per day]), [prediction 1 hour] and [prediction morning], [actual 1 hour] and [actual morning].

Taken from the main file, not new: [day X], [money saved], [my no line], [contact name], [local emergency number] (default 998), [local crisis line], [my plan].

Voice lines never use any of these. The only new recorded audio is the Day 6 test run (about 2 min) and the O1 urge-surfing guide (about 5 min).

## 5. Safety logic (must ship with the exercises)

1. **D.5 heart and lung check:** `flags` contains `chest_breath` → show D.5 every time. Set `safety.unwellFlagged = true` and save `safety.unwellAnswer`. "Yes, right now" opens the Emergency screen at once (call [local emergency number], default 998). "No, it has passed" shows the see-a-doctor body and turns on the doctor reminder push. D.5 never locks a day and never moves the user to any other path. Nicotine withdrawal is not dangerous [NHS]. D.5 is about heart and lung health.
2. **D.6 pre-quit rise:** from Day 4, if diary uses since Day 0 > 1.5 × (uses per day from 0.6 × days since Day 0) → show D.6 once. D.6 asks the user to go back to their normal amount. It never asks for less than normal. Pregnancy flag: the stop-now line replaces the third paragraph.
3. **D.7 mood check:** `mood <= 2`, or `flags` contains `low`, on two entries in a row → D.7. "Yes" opens the crisis card. "No" and "I'd rather not say" also add the doctor card to Home for 7 days (top line from Profile). Repeat D.7 no more than once every 7 days.
4. **Crisis card** ("You're not alone", opened by buttons labelled "Get support now" or "See where to get help" on D.7) is reachable from: the mood card (0.3b), the doctor card, D.7, the "I feel unwell" screen (row "I'm having thoughts of hurting myself"), the coach chat self-harm word list, and O7 free text with the same word list.
5. **No cut-down prompts before Day 7.** No exercise copy on Days 0 to 6 asks the user to smoke or vape less. The 10-minute wait and "Plan first" are delays only. D.6 asks only for a return to normal. Users with the pregnancy flag get the stop-now line in place of every "keep using as normal" line.
6. **Doctor card triggers.** Show the doctor card (with the 0.4b top line) and add it to Home when any of these is true: safety Questions 1 to 6 on 0.3 is "Yes" (pregnancy or breastfeeding, heart disease or a recent heart attack or stroke, serious mental illness, a fit or epilepsy, daily medicines, other drugs), PHQ-2 total of 3 or more on 0.3b, or D.7 shown. It always lives in Profile.
7. **0.4b extra lines** are required wherever the copy lists one. Day 7 is never locked for 0.4b users.
8. **Medicines are never shown as the only route, and willpower alone never either.** The doctor card names nicotine replacement, varenicline and cytisine as questions to ask. The app never tells a user to take one.
9. **Slip safety comes first.** O6 never shows in place of the Slip flow screens.
10. **Doctor rules from ongoing data:** O2 rested score not up after 14 nights, O4 enjoyment 2 or lower for 2 weeks, O8 mood 3 or lower or worry 7 or higher → doctor card with the matching top line.

## 6. Dev shortcut

The 5-tap "open next day" developer shortcut exists only in internal test builds (EXPO_PUBLIC_DEV_TOOLS) and is always off in production builds. Debug and internal test builds only. Not in any build users install. Day 7 has no lock in LastPuff, so the shortcut needs no doctor-plan flag.

The shortcut must also open the day's diary and check-in screens, and must not set any `tasks[]` status. Test builds should seed one `diary[]` entry per day so the D.5, D.6 and D.7 rules are testable: one entry with `flags` = [chest_breath], entries summing above 1.5 × uses per day by Day 4, and two entries in a row with `mood` = 2.
