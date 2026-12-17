# Pass 1 changes: part 2 (Day 4 to Day 7)

File edited: `content/_parts/part2_day4_to_7.md`. Every heading, screen ID, existing field label, table header and existing placeholder is kept. Checked by script against the original: headings identical, no label removed, no placeholder removed.

"Vape-only users" in the new labels means users who ticked only "Vapes or e-cigarettes" or "Heated tobacco (like IQOS)" on screen 0.1b. This is a new audience rule. The existing "Line for vapers" rule (anyone who ticked a vape) is unchanged.

## (a) Structural changes

### New fields

| Screen | New field label | Notes for wiring |
|---|---|---|
| Day 4, 5, 6, 7 | `**Today's truth:**` | One line under each "Goal:" line. Four new lines. |
| 4.1 | `**Title for vape-only users:**` | Replaces the title for vape-only users. |
| 4.1 | `**Line 3 for vape-only users (big number):**` and `**Label for vape-only users:**` | New placeholder `[pick-ups per year]` = uses per day × 365, shown with "about". For vape-only users, hide the small question, Line 3 and its label. Dev note added on the screen. |
| 5.2 | `**Card 1 for vape-only users:**`, `**Card 3 for vape-only users:**` | Replace cards 1 and 3. Card count stays 4. Default line for vape-only users is "No thanks, I don't vape." (dev note updated). |
| 6.3 | `**Habit 3 for vape-only users:**` | Replaces habit 3 on card 2 (drops the caffeine and smoke sentence). |
| 6.3b | `**Line for vape-only users:**` | Shown under the card 1 body. |
| 6.5 | `**Line for vapers:**` | Shown under the message, existing "Line for vapers" rule. |
| 7.3 | `**Line for vape-only users:** Put it down` plus a dev note | Replaces the scene 9 on-screen text, same pattern as the existing midwakh line. |
| 7.6 | `**Message for vape-only users:**` | Replaces the message (no carbon monoxide fact). |
| 7.7 | `**Get support now line:**` | Was a plain sentence in the body. Now a labelled line. |
| 7.7 | `**Line for vape-only users:**` | The "never swap back to cigarettes" rule. |
| 7.7 | Button "Get support now" added to `**Buttons:**` | Now "Add an emergency contact / Get support now / Got it". Opens the crisis card directly. If the button is not built, the line still gives the working route (SOS, then "I feel unwell"). |
| 7.7 | New dev note | For vape-only users, hide the coffee bullet and the "Take a medicine every day" paragraph (both are tobacco smoke effects). |

### Changed counts

- 7.1 body: the "what you need" list goes from 5 bullets to 6 (second bag for vape things). Three short paragraphs added (why a last puff, where the bags go). No-smoke body: one paragraph added.
- 7.7 "What helps" list: 4 bullets to 6 (coffee, alcohol). Medicine moved to the top.
- 6.3b card 1 medicine list: 3 bullets to 4 (bupropion).
- 5.1 card 1 and card 2 bodies have more paragraphs. Still 2 cards.
- 7.4 promise: still 3 lines.
- 7.0: still 3 questions. 5.2: still 4 lines. 5.3: still 3 situations with A, B, C, and A is still the best answer in each.
- 5.3 Situation 2: the three options are reworded. A is now "skip the shisha café for 3 weeks" (best), B is "go, sit away, leave after an hour", C is "share the shisha". The old option "Stop seeing these friends" is gone.

### Video changes (Sec values, totals, time labels)

Rule used: Sec = words ÷ 130 × 60 + pauses + 1, rounded. Breathing scenes keep their slow count.

| Video | Scene: old Sec to new Sec | Old total | New total | Time label |
|---|---|---|---|---|
| 4.3 The lost minutes | 2: 19 to 23. 6: 15 to 16. 8: 16 to 20. | 111 s plus a 9 s music tail | 120 s, no tail | 2 min (same) |
| 6.1 Ride the wave | 2: 19 to 20. 4: 15 to 18. 5: 13 to 15. 7: 30 to 38. 8: 19 to 28. 9: 13 to 14. 10: 18 to 20. 11: 29 to 24. | 202 s | 223 s (3 min 43 s) | 3 min to 4 min |
| 7.3 The last puff | 1: 17 to 21. 5: 23 to 34. 6: 28 to 68. 7: 28 to 33. 8: 12 to 19. 9: 21 to 43. 10: 25 to 51. 11: 25 to 28. 12: 25 to 34. | 257 s | 384 s (6 min 24 s) | 4 min to 6 min |
| 7.3 No-smoke version | 3: 12 to 11. 6: 13 to 19. 7: 19 to 22. 8: 12 to 19. 10: 14 to 22. 11: 25 to 28. 12: 17 to 24. | 180 s | 213 s (3 min 33 s) | 3 min to 4 min (in the intro sentence) |
| 7.5 Your script | 2: 18 to 19. 3: 10 to 12. 4: 12 to 11. 6: 9 to 7. | 116 s | 116 s (same) | 2 min (same) |

Every voice-over, on-screen text and visual direction changed in these tables needs a new render. Key points for the video agent:

- 7.3 note line: scenes 1 to 11 use cool grey-blue light with no sun. Warm light and apricot arrive only in scene 12. The person is never drawn smiling while holding or puffing. One product per render, never a cigarette and a vape together. **The player needs a pause button on 7.3** (scene 1 now says "Pause the video and catch up").
- 7.3 scene 5 pause to light up: 3 s to 8 s. Scene 9 pause to put it out: 3 s to 8 s. Scene 10 pause to fill the bags: 3 s to 12 s. Scene 8 reasons pause: 5 s to 12 s (4 s per reason). The user no longer walks to the bin mid-video. The bags wait by the door.
- 7.3 scene 10 on-screen text: "Throw it all away" to "Bag it all". No-smoke scene 10: "Clear it all out". No vape or battery is drawn going into a household bin (also 7.5 scene 9 visual).
- 7.3 scene 12 on-screen text (both versions): "You are a non-smoker" to "You don't smoke or vape".
- 7.3 scenes 4, 8 and 11 are still word-for-word the same in both versions.
- 6.1 scene 11: card now shows a phone icon and the four signs as a list for the whole scene. No red cross. On-screen text: "A craving is safe. These 4 signs need a call."
- 6.1 on-screen text changes: scene 4 "It falls on its own", scene 5 "Fighting wears you out", scene 7 and 7.3 scene 11 add "Hard to hold? Skip the hold.", scene 10 "The waves come less often".
- 4.3 on-screen text changes: scene 5 "The next ones are yours", scene 8 "Think of one moment you want to be there for". Visual directions for scenes 1, 2, 3, 5, 6 and 7 redrawn in words (empty chair, 45°C door, child alone at the goal, grey clocks stay grey).
- 7.5 scenes 2 to 8 voice-over: scenes 2, 3, 4 and 6 use the exact shared lines. Scenes 5, 7 and 8 are unchanged. On-screen text: scene 2 "I don't smoke or vape. This is who I am now.", scene 3 "It rises. It peaks. It falls on its own.", scene 6 "I give up nothing I need". Scene 9 voice-over is unchanged ("Today I threw it all away. I don't need it back."), only its visual changed.

### Other wording changes an engineer should know

- 7.6 title: "You did it" to "You don't smoke or vape". 5.4 share card text: "Ready for anything." to "I have my line."
- 6.2: the gentler breathing option and the dizzy line are now in the intro text, shown from the first use. The old "second use" dev note is replaced.
- 6.5 message: now says "Bring one cigarette, or your vape, to tomorrow's lesson. Nothing more. Don't buy any."
- The slip-rule lines at the top of Day 7 are unchanged.

## (b) New or changed health facts

| Fact as written | Tag | Where | Checked against |
|---|---|---|---|
| Some medicine doses need a check within a week of stopping smoking. Smoke makes the body clear some medicines faster. | [NHS SPS 2023] [NICE NG209] | 7.0 "Not yet, go on" reply, 7.7 body, 7.7 extra line for 0.4b | NHS Specialist Pharmacy Service page (clozapine: repeat levels after one week, theophylline: reduce over one week). NG209 names clozapine, olanzapine, theophylline, warfarin. Replaces [Kroon 2007] in 7.0. **Advisor to sign off.** |
| Nicotine replacement: use every day for at least 12 weeks. | [NHS] | 6.3b card 2, 7.7 nicotine replacement line | NHS stop smoking aids page. Replaces "lower the dose over a few weeks, then stop". |
| Longer use of nicotine replacement is allowed. | [NICE NG209] | 6.3b card 2 | NG209: used "for as long as they help". |
| Nicotine from a patch or gum is far safer than a cigarette. The smoke does the damage. | [NHS] | 6.3b card 1 | Psychiatrist S5, NHS wording. |
| Varenicline starts 1 to 2 weeks before the stop day. | [NHS] | 6.3b card 2 | NHS varenicline page. |
| Bupropion helps, but less than varenicline. | [NICE NG209] | 6.3b card 1 | NG209 lists bupropion as less likely to work. Contraindications are NOT stated (BNF not verified), the doctor decides. |
| Cytisine is not offered under 18 or from age 66. | [NICE NG209] | 6.3b card 1 | NG209. |
| Over the weeks, cravings come less often. A big one still shows up some days. | [NCI] | 6.1 scene 10 | NCI fact sheet ("cravings will get farther apart"). Replaces the unsourced "Each wave you ride makes the next one smaller". |
| Stay away from triggers most of all in the first 4 weeks. | [NHS] | 5.3 Situation 2 reply A | NHS withdrawal page ("especially in the first 28 days"). |
| Less common signs: more coughing, dizziness, mouth ulcers, constipation. They pass. | [NHS] | 7.7 body | NHS "what to expect when you quit" page. |
| After a drink, saying no is harder. Drink less or none for the first 2 weeks. | [NCI] | 7.7 "What helps", 7.8 | NCI: resistance is impaired under alcohol, drink less or avoid in the first few weeks. "2 weeks" is our advice period, not a quoted figure. |
| After you stop smoking, the same cup of coffee feels stronger. | [Kroon 2007] | 7.7 "What helps" (already in 6.3) | Existing fact and tag, new place. Hidden for vape-only users. |
| In 20 minutes the pulse starts to settle. In 8 hours carbon monoxide in the blood falls by half. | [NHS] | 7.6 message | NHS timeline. Replaces "starts to heal within 20 minutes". Not shown to vape-only users. |
| A vape has a battery, and in a household bin it is a fire risk. | [US EPA] | 7.1 body and no-smoke body | US EPA e-cigarette disposal page. Not on the brief's source list by name, used as a national agency. **Owner to confirm the disposal rule per country** (EPA says a hazardous waste site, the copy says "battery or e-waste bin"). |
| Smoking is far more harmful than vaping. Never swap back to cigarettes. | [NHS] | 7.7 line for vape-only users | NHS "how to quit vaping" page. |
| For stopping vaping in one step, ask a pharmacist about nicotine replacement. | [NHS] | 6.3b line for vape-only users | Same NHS page. The line also says the card's numbers come from studies of people who smoke. |
| Nicotine withdrawal and cravings are not dangerous. | [NHS] | 6.1 scene 11 | Existing fact, kept. |

Facts removed: "Each wave you ride makes the next one smaller" (6.1), "For most people, nothing big happens" (7.3), "Those minutes are not gone for good" (4.3), "My breathing is getting easier. My taste and smell are coming back." (7.5 scene 6), "Your body starts to heal within 20 minutes" (7.6), "Your body starts to heal from this minute" (7.3 scene 9, now "no more smoke or vapour goes into your body"), and the claim about why friends push (5.1).

## (c) Findings not applied, and why

- Decision table "move the emergency signs to their own card at the end of Day 6": my task said shorten and calm scene 11 in place. Done in place. The card copy is in the backlog.
- Smoker T14 and psychiatrist A20 "do this lesson after your first cigarette of the day": it tells the user to smoke more before the lesson, and it is marked "advisor to confirm". Scene 6 now covers both cases instead.
- Smoker T24 "three in five have stopped, and most needed more than one try": the Surgeon General figure is for US adults and the "more than one try" half was not verified. The "Again?" line is in 5.1 card 2 without numbers.
- Smoker T25 shisha fact "far more smoke than one cigarette [WHO 2005]": not re-verified, left out.
- Smoker V11 and psychiatrist A14 "most cravings last a few minutes": the NHS page says "up to 15 minutes". Not added to 6.1 scene 3 until one wording is agreed across parts.
- Psychiatrist A22 tag [Erskine 2010] for "fighting doesn't work": not verified. The line no longer makes a research claim.
- Psychiatrist A8 bupropion contraindications [BNF] and A12 [Shiffman 1996], A11 [Benowitz 1989], A10 [Ussher 2003]: not verified. NHS, NCI and the existing Kroon tag are used instead.
- Psychiatrist S1 "a patch or a vape does not keep the level down": true in the literature, not found on the two pages I checked. Left out.
- Psychiatrist S7 "Move my Day 7" button, S1 named-medicine tick list, P3 identity write-in: need new features or sit in part 1. Backlog.
- Smoker T13 "money so far" line: needs a new field on screen 0.6 (part 1). Backlog.
- Smoker T27 promise line "I have stopped before. This time...": needs a conditional line and breaks the three-line shape. Backlog.
- Vaper T12 and T2 "free of nicotine" identity: overruled by the decision table. "I don't smoke or vape" used.
- Vaper T6 [Cochrane 2025] varenicline for vaping: not verified. The NHS line is used.
- Vaper T22 two vape situations in 5.3, V5 vape cut of the Day 4 video, V1 vape render of Day 7, T7 vape version of the script, T29 vape 7.8 paragraph in full: audience tracks. Backlog. Shared wording was made vape-true instead.
- Psychologist V10 and V11 user-paced, audio-first Day 7: engineering. Backlog. Pauses were lengthened instead.
- Psychologist T37 "My moment" screen, E4 "What do you fear losing?", E5 identity lines, E1 "Yesterday's truth" card: new screens with data reuse. Backlog.
- Smoker T26 "bin the rest before you sleep": conflicts with the non-smoker's "smoke as normal until the lesson". 6.5 now says bring one, don't buy any, put spares by the door for tomorrow's bag.
- Smoker T32 (7.7b "hardest day") and non-smoker item 6 (SOS before Day 7): not in this file.
- Smoker T31 "Withdrawal peaks in the next 3 days" on 7.6: kept off the celebration screen so the win comes first. 7.7 carries the shared withdrawal line.
