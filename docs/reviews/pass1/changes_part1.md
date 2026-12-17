# Pass 1 changes: part 1 (notes for the team, Day 0 to Day 3)

File edited: `content/_parts/part1_day0_to_3.md`. Every existing heading, screen ID, field label and table column header is kept, with one label exception (see A9). Rule checks run on the file: no banned words, no em or en dashes, no semicolons, no stray asterisks.

## RE-SYNC NEEDED in other files (read this first)

1. **Pregnancy line changed** (S9, so it is true for pregnant, trying and breastfeeding users). `content/exercises.md`, part 2 and part 3 still hold the old text. New exact text:
   `You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].`
   Old text: `You're pregnant, so please don't smoke or vape. If you find it hard, tell your midwife or doctor. Nicotine replacement is an option with their advice [NHS].`
   It appears in my file in the Pregnancy flag rule 2 and in 1.3 card 2 ("First line:").
2. **New stop-now line** (S2), used wherever the pregnancy line is used, for users with `stop_now`:
   `You told us about your heart or a stroke. So please don't smoke or vape. If you find it hard, tell your doctor or pharmacist this week. Nicotine replacement carries far less risk than smoking [NICE NG209].`
3. **Crisis card**: not touched.
4. **1-year claim** now reads "Your risk of a heart attack is about half a smoker's [NHS]" in 3.1 scene 6 and 3.2 card 4, matching the timeline.
5. **Quiz count is 6, not 5.** 1.4 says "six things", 2.3 says "Six beliefs". Any Home or push line saying "five" needs the same change.
6. **Privacy line above share buttons** ("Your name and smoking stay private.") is left as it is, because it is shared by all parts. The vaper review asks for "Your name and what you use stay private." One owner should change it everywhere.

## A. Structural changes (for wiring)

**Notes for the team**
- A1. Three new bullets: "Vape-only users.", "Stop-now flag.", "Today's truth.". "Sources." now lists MHRA. "Vaping." and "Withdrawal is not dangerous." reworded (identity "I don't smoke or vape", no "safe for everyone").
- A2. New audience rule: vape-only = "Vapes or e-cigarettes" is the only tick on 0.1b. Field `**Line for vape-only users:**` replaces the line directly above it. Field `**Extra line for vape-only users:**` is added after the line directly above it.
- A3. New field on Days 1, 2 and 3, right under "Goal:": `**Today's truth:**`.
  - Day 1: "The edgy feeling comes from the last puff. The next puff only ends it."
  - Day 2: "Nicotine gives one thing. It ends the dip it made."
  - Day 3: "A craving falls on its own. You don't have to smoke or vape to end it."

**Day 0**
- A4. New screen `## 0.1c Before you vaped` (vape-only users, after 0.1b). Fields: Title, Question, `**Answer options:**`, three replies (`Reply after "Yes, I switched"`, `Reply after "No, I never smoked"`, `Reply after "I still smoke now and then"`), Button. Stores `everSmoked` (`switched`, `never`, `both`). "both" adds Cigarettes to `products`.
- A5. 0.2: new field `**Extra line when Question 1 is "Within 5 minutes":**`. The "tried before" extra line is rewritten. Score replies rewritten (no "Thank you for being honest").
- A6. 0.3b: PHQ-2 wording set back to the standard items and answer labels ("little interest or pleasure", "down, depressed or hopeless", "Several days", "More than half the days"). Button after question 2 is now "Next" (was "See my result").
- A7. 0.4b new flag `stop_now` = safety Question 2 is "Yes". The existing field `Extra line at the top when Question 2 is "Yes"` now holds the stop-now top line. New fields: `**Plan step 1 for `stop_now` (replaces step 1):**`, `**Plan step 2 for `stop_now` (replaces step 2):**`, `**After "Remind me later" for `stop_now`:**` (reminder tomorrow, like `pregnant`). New sub-section `### Stop-now flag (safety Question 2 = "Yes")` with 4 rules: no "keep smoking" lines, Day 1 scene 2 variant voice-over, no-smoke Day 7, no "keep one cigarette" item. A user with both flags sees the pregnancy lines.
- A8. 0.4b other new fields: `**Extra line for `pregnant` when "Vapes or e-cigarettes" is ticked:**` and a `**Line for vape-only users:**` under the Question 5 line. Pregnancy flag rule 2 now also covers screen 0.1.
- A9. 0.4c: third button renamed "Not now" to "I'll try without for now" (active choice, still three buttons, stored value stays `not_now`). So the label `Reply after "Not now"` is now `Reply after "I'll try without for now"`. This is the only renamed label. New fields: `**Line for vape-only users:**` under Title ("Medicines help here too") and `**Extra line for vape-only users:**` in the body. Body gains one sentence on bupropion and one paragraph for people who tried a patch before. Bullet count stays 3.
- A10. 0.5: new fields `**Line for vape-only users:**` (helper) and `**Extra helper line when 0.2 Question 3 is not "Never":**`.
- A11. 0.7 message no longer says "Until then, nothing changes" (untrue for `pregnant` and `stop_now`).

**Day 1**
- A12. 1.1 video: scene count 10, total 192 s, both unchanged. Words changed in scenes 2, 3, 6, 7, 9. Scene 3 visual direction changed (teenager with nothing in hand, then the first puff). Scene 6 on-screen text is now "Puffing to feel normal". New note line "Stop-now flag:" under the table.
- A13. 1.3 card 2: new `**Line for vape-only users:**` (replaces the "before each one" paragraph) and a new "First line for users with the stop-now flag" line under the pregnancy card body.

**Day 2**
- A14. 2.1: myth count 5 to 6. New block `### Myth 6: "I enjoy it."` with the same four fields. `**Answer:**` is now "Half true" for Myths 1, 2, 5 and 6, and "False" for Myths 3 and 4. Tap options stay True / False. Replies no longer open with "Right." on half-true myths. New `**Extra line for vape-only users:**` under Myth 1.
- A15. 2.2 video: scene count 11 (unchanged). Sec changes: scene 4 23 to 22, scene 9 21 to 18, scene 10 18 to 24, scene 11 18 to 23. Total 185 to 192 s (3 min 12 s). Time label stays "3 min". Visual direction changed in scenes 2, 3, 4, 9, 10, 11: the calm feather leaves in scene 3, the pause feather leaves in scene 4, and in scene 10 the last feather fills a dip under a line marked "Normal", so the "Gives" pan ends empty. On-screen text of scene 11 is now "Did it give? Or did it end a dip?".
- A16. 2.2a: table rows 10 to 17 (7 new rows, same 4 columns). New lies: 11 shisha or midwakh, 12 enjoy, 13 damage done, 14 always fail, 15 test puff, 16 and 17 for vapers. Lie 10's "craving says" text is now "You'll put on weight, so keep smoking." Dev note extended: lie 8 hidden for vape-only, lies 16 and 17 only for users who ticked vapes, lie 11 first for shisha or midwakh users, lies 2 and 15 hidden in the Tools deck for 7 days after a logged slip.

**Day 3**
- A17. 3.1 video cut from 15 scenes to 11, total 323 s to 217 s (3 min 37 s). Time label "5 min" to "4 min" (217 s rounds to 4). New Sec values, scenes 1 to 11: 16, 16, 25, 17, 17, 16, 22, 27, 20, 20, 21. Mapping from old scenes: new 1 = old 1, new 2 = old 14 (healing, moved to the front), new 3 = old 2 + 3, new 4 = old 4, new 5 = old 5, new 6 = old 6, new 7 = old 7 + 8, new 8 = old 10, new 9 = old 11, new 10 = old 13, new 11 = old 15. Cut: old 9 (taste and smell) and old 12 (7 million deaths). New `**Extra line for vape-only users:**` above the table.
- A18. 3.2: card 4 reworded, card 5 big text is now "Why not cut down?", new row 6 "Both is not half" (dual users only). New `**Line for vape-only users:**` (replaces the intro line) and a Dev note. Screen type line updated.
- A19. 3.3: new `**Line for vape-only users:**` under the helper and under the reply. "You are 4 days away" is now "Day 7 is close." (true at any pace, and for stop-now users).

## B. New or changed health facts

Checked on the web on 17 to 18 Dec 2026 unless marked.

| Fact | Tag | Where | Check |
|---|---|---|---|
| Smoke speeds up clearance of clozapine, olanzapine, theophylline, warfarin | [MHRA 2009] [NICE NG209] | 0.4b Q3, Q5 | Checked: MHRA Drug Safety Update and NG209 both name these four |
| Levels start to rise within days of stopping. A patch, gum or vape does not cause the effect | [NHS SPS 2023] | 0.4b Q5, vape-only line | Checked: SPS says effects within 3 days, no direct interaction with vapes or NRT |
| "Before Day 7, and again within a week of stopping" | [MHRA 2009] | 0.4b Q3, Q5 | MHRA: the effect takes about a week to wear off. SPS: repeat clozapine levels after a week. The exact timing wording is ours. Advisor to sign off |
| "Much more sleepy or dizzy? Get medical help the same day" | [NHS SPS 2023] | 0.4b Q5 | SPS lists dizziness and sedation for olanzapine and severe toxicity for clozapine. "Same day" is ours. Advisor to sign off |
| Stopping smoking with heart disease cuts the risk of another heart attack or stroke by about a third | [Cochrane 2022] | 0.4b Q2 | Checked: Wu et al., CD014936 |
| Nicotine replacement carries far less risk than smoking | [NICE NG209] | 0.4b Q2, stop-now line | Checked |
| Stillbirth, early birth, low birth weight, cot death. "Miscarriage" removed | [NHS] | 0.4b pregnant body | Checked: miscarriage is not on the NHS page |
| Patch no more than 16 hours a day, skip liquorice flavours in pregnancy | [NHS] | 0.4c pregnancy line | Checked |
| A vape is much safer than smoking in pregnancy if it keeps you off cigarettes | [NHS] | 0.4b extra pregnant line | Checked |
| NRT for at least 12 weeks | [NHS] | 0.4c | Checked |
| Varenicline starts 1 to 2 weeks before the stop day | [NICE NG209] | 0.4c body and reply | Checked |
| Bupropion helps fewer people than varenicline, cytisine and combined NRT | [NICE NG209] | 0.4c | Checked. Its rule for fits and eating disorders [BNF] did not load, so it is left out |
| A quit medicine helps light smokers too | [NICE NG209] | 0.2 score 0 to 2 | NG209 offers treatment to all adults who smoke. Advisor to confirm wording |
| 3 to 5 of 100 unaided quitters are stopped at 6 to 12 months | [Hughes 2004] | 0.2 tried-before line | Checked |
| Nearly 2 in 3 adults who ever smoked have stopped | [CDC] | 0.2, lie 14 | Checked (66.5%, 2021). Used in place of "three in five" |
| People who don't smoke should never vape. Going back to a vape is much better than smoking again | [NHS] | 0.1c, lie 17 | Checked |
| Mood improves on average after stopping smoking | [Cochrane 2021] | 0.3b intro, mood card | Existing source, reworded as an average with "tell a doctor if yours gets worse" |
| Nicotine gives a small, short, real lift in attention | [Heishman 2010] | Myth 2, lie 5 | Checked: meta-analysis, effects not explained by withdrawal relief |
| Vape mist carries nicotine, tiny particles, metals like nickel, tin and lead | [CDC] | Myth 4, 3.1 scene 8 | Checked |
| Vaping and mental health needs more research | [CDC] | Myth 1 vape-only line | Checked |
| Mean weight gain about 4 to 5 kg in year one, some gain none | [Aubin 2012] | lie 10 | Checked (4.67 kg, 16% lose weight) |
| 1-hour shisha session = 100 to 200 times the smoke volume of one cigarette. Water does not clean the smoke | [WHO 2005] | lie 11, 3.1 scene 9 | Checked on the WHO EMRO fact sheet |
| Dokha has more nicotine than cigarette tobacco | [Mahboub 2018] | lie 11, 3.1 scene 9 | Checked through a 2023 review (PMC10728422): 23.8 to 52.8 mg/g against 0.5 to 19.5 mg/g. Replaces the vague [Vupputuri 2016] line |
| Stop before 40, avoid about 90% of the extra risk of early death | [Jha 2013] | lie 13, 3.1 scene 11 | Checked (study wording: "more than 90%") |
| Stopping later still adds years | [CDC] | lie 13, 3.1 scene 11 | Checked ("as much as 10 years") |
| Coughing and shortness of breath ease over months | [CDC] | 3.1 scene 4 | Checked. Tag changed from [US Surgeon General 1990] |
| Risk of a heart attack about half a smoker's at 1 year | [NHS] | 3.1 scene 6, 3.2 card 4 | Checked |
| Vape mist has no tar and no carbon monoxide | [NHS] | 3.1 scene 8 | Checked |
| Using both does not protect health | [CDC] | 3.2 card 6 | Checked |
| Nicotine level in blood drops to zero in 24 hours | [CDC] | 3.2 vape-only line | Checked |
| Some people get a craving now and then for months | [NHS] | lie 6 | From the psychiatrist's reading of the NHS page. Not re-checked by me |
| "Breathing often feels easier" after 3 days (was "feels easier") | [NHS] | 3.1 scenes 2 and 4 | Softened per A6 |

Removed facts: 7 million deaths a year [WHO 2026], taste, teeth and gums scene, "miscarriage", [Kroon 2007], [Vupputuri 2016], [IARC] line, nicotine raising blood pressure in the heart scene.

## C. Findings not applied, and why

- Psychiatrist S1 follow-up tick list of medicines, S9 three separate flags, S11 direct suicide question, S18 wider mental health question, S2 split of Question 2: new questions and routing. Copy is in the backlog. For now every "Yes" to Question 2 gets stop-now, which is the safe side.
- Psychiatrist S7 "Move my Day 7": needs the movable Day 7. The 0.4c reply says the doctor's day comes first.
- Psychiatrist A7 (drop the 20-minute card): kept. NHS and CDC both state it, and it is the first card users expect.
- Psychiatrist A8 bupropion and fits, EAGLES line, [Critchley 2003], [Banks 2015]: not verified, left out.
- Smoker T1 "the method failed": softened, since the app does not know how the user tried before.
- Smoker T2 (screen 0.2b "What sent you back?"), T7 lie 16 with `[last reason]`, lie 13 with diary numbers: need new stored data. Backlog.
- Smoker T5 and V4 [Parrott 1999] "a non-smoker has this calm all day": not verified in this pass. Backlog.
- Smoker T12 and psychiatrist A6 "some people cough more as the lungs clear": no source found. Left out.
- Smoker V9 "head rush" line: marked unverified by the reviewer. Left out.
- Psychologist T5 (move Myth 4 to a fact card) and T6 (three answer labels): would change quiz structure and code. Myth 6 added as the brief asks, and "Half true" is told in the Answer field and replies.
- Psychologist T19 and psychiatrist P6 (pick your 3 lies), E1 "Yesterday's truth" card, E5 identity lines, spoken truth at the end of each video: backlog.
- Non-smoker T3 (a seventh, true item in the quiz), lies 13 and 14 (few a day, lucky uncle): left out to keep the deck readable. Lie 14's WHO figure was unverified.
- Non-smoker T5 (retitle Myths 3 and 5) and T38 (badge "I choose my health"): headings and badge names are read by code and shared with other parts.
- Non-smoker T1 buttons for "None of these": one button stays. The reply now speaks to helpers and to people who stopped lately.
- Vaper T14 (pod-based Question 2), T16 vape myths, T25 extra trigger options, V4 to V8 vape video cuts, 3.2 vape card set: audience tracks. Backlog.
- Vaper T6 [Cochrane 2025] varenicline for vaping: could not check. The vape-only line states the research is newer and smaller.
- "Your coach sees your chats" on 0.0b: the coach may not exist at launch. Owner decision, not changed.
