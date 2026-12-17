# Pass 1 independent review

Reviewed: changed and new lines only, in `content/full_scripts.md` (against `/tmp/full_scripts_before.md`, 629 new lines) and `content/exercises.md` (against `git show HEAD`, 139 new lines). Web checks done 18 Dec 2026.

## Verdict: APPROVED WITH FIXES

17 required fixes. None is a rewrite. Six are safety or accuracy fixes (1 to 6), six are overstated or wrongly tagged claims (7 to 12), five are consistency fixes (13 to 17).

## What passed

- **Writing rules.** Script scan of every new line in both files: 0 em or en dashes, 0 semicolons, 0 stray asterisks, 0 banned words (all 29, whole word, any case). "brainwash" is not used.
- **Script consistency.** Script 1 Version A, the Final Script and video 7.5 scenes 2 to 8 voice-over are word for word the same.
- **Pregnancy line.** Identical in both files (2 full hits in full_scripts.md, 9 in exercises.md). No old-version line is left.
- **Crisis card.** Title, body, three buttons, "While you wait" list and footer are identical in both files. One label near it differs (fix 15).
- **Totals.** All 8 "Total:" lines equal their Sec sums: 192, 192, 217, 120, 223, 384, 213, 116.
- **Quiz count.** "six" or "6" on 1.4, 2.1 intro, 2.1 closing card and 2.3. Home line, Day 2 push and Day 2 badge carry no number. No "five" is left.
- **Honest persuasion.** No disgust tricks, no shaming, no fear images. Vaping harm is not overstated (no cancer, COPD or popcorn lung hint for vapes).

## Claims checked on the web

| Claim | Result |
|---|---|
| NRT "at least 12 weeks" [NHS] | Confirmed. NHS stop smoking aids page: at least 12 weeks, longer if needed |
| Varenicline starts 1 to 2 weeks before the stop day | Confirmed in NICE NG209. Not found on the NHS page read (fix 12) |
| Bupropion less likely to work [NICE NG209] | Confirmed, but NG209 puts it level with single NRT, not below it (fix 4) |
| Cytisine not under 18 or from 66 [NICE NG209] | Confirmed |
| Clozapine, olanzapine, theophylline, warfarin [MHRA 2009] [NICE NG209] | Confirmed in both |
| Levels "start to rise within days" [NHS SPS 2023] | Not on the SPS page. It gives "one week" check points only (fix 1) |
| "A patch, gum or a vape does not cause this effect" [NHS SPS 2023] | Not on the SPS 2023 page. The UKMi 2020 Q&A says the effect is "not expected" with NRT or vapes (fixes 1 and 2) |
| Heart disease: stop smoking, about a third lower risk [Cochrane 2022] | Confirmed (HR 0.57 to 0.61). Evidence certainty is low for repeat events |
| Pregnancy risks, 16-hour patch, liquorice, vape "much safer" [NHS] | Confirmed. Same page says bupropion is not for pregnancy (fix 3) |
| "Nearly 2 in 3 ... have stopped for good" [CDC] | 66.5% "had quit" (US, 2021). "for good" is not in the source (fix 7) |
| 3 to 5 in 100 unaided [Hughes 2004] | Confirmed |
| Shisha 100 to 200 times [WHO 2005] | Confirmed: "typical" 1-hour session, volume of smoke (fix 10) |
| Dokha has more nicotine [Mahboub 2018] | Confirmed via the 2023 review: 23.8 to 52.8 against 0.5 to 19.5 mg/g |
| "Never swap back to cigarettes", back to a vape is better [NHS] | Confirmed. Same page adds a condition the copy leaves out (fix 5) |
| "Day 3 is often the hardest" [NHS] | NHS says "strongest during the first week, especially in the first 3 days". No peak on day 3 (fix 8) |
| First 28 days away from triggers, 3 to 4 weeks on average [NHS] | Confirmed |

Not re-checked by me (known sources, wording looks right): stroke signs (NHS FAST), Aubin 2012 weight figure, Jha 2013, Hackshaw 2018, Heishman 2010, the NHS 20-minute and 8-hour steps, CDC vape metals.

## Required fixes

All in `content/full_scripts.md` unless marked. "Current" strings are exact and grep-able.

**1. 0.4b Question 5 line: two claims carry a tag which does not support them.** (line 298)
- Current: `When you stop smoking, the level of these medicines in your blood starts to rise within days [NHS SPS 2023].`
- Replace with: `After you stop smoking, the level of these medicines in your blood rises over about a week [MHRA 2009].`
- Current: `A patch, gum or a vape does not cause this effect. Only smoke does [NHS SPS 2023].`
- Replace with: `This effect comes from tobacco smoke, not from nicotine. It is not expected with a patch, gum or a vape [UKMi 2020].`

**2. 0.4b vape-only line: same claim, needs the same hedge.** (line 300)
- Current: `A vape does not cause this effect [NHS SPS 2023].`
- Replace with: `A vape is not expected to cause this effect [UKMi 2020].`

**3. Pregnancy medicine line leaves out bupropion, which pass 1 added to both screens.** (lines 404 and 1214, 2 hits)
- Current: `So varenicline and cytisine are not for you.`
- Replace with: `So varenicline, bupropion and cytisine are not for you.`

**4. 0.4c bupropion line is wrong about nicotine replacement.** (line 392)
- Current: `It helps fewer people than the three above [NICE NG209].`
- Replace with: `It helps fewer people than varenicline or cytisine [NICE NG209].`

**5. 0.1c "Yes, I switched" reply drops the NHS condition for stopping a vape.** (line 135)
- Current: `This week is the next step. One rule for the hard days:`
- Replace with: `This week is the next step. The NHS says: only stop vaping when you feel sure you won't smoke [NHS]. One rule for the hard days:`

**6. Stop-now users who vape to stay off cigarettes get "don't smoke or vape" with no guard against going back to smoking.** The pregnancy flag has this guard, the stop-now flag does not. Add one field directly under the line which starts `**Extra line at the top when Question 2 is "Yes":**` (line 292):
- New line: `**Extra line for `stop_now` when "Vapes or e-cigarettes" is ticked:** Do you vape to stay off cigarettes? Then please don't go back to smoking. A vape is far less harmful than smoking [NHS]. Tell your doctor or pharmacist this week. They help you plan the next step.`

**7. "for good" is not in the CDC figure, and the figure is for the US.** (lines 182 and 730)
- Current (182): `Nearly 2 in 3 adults who ever smoked have stopped for good [CDC].`
- Replace with: `In the US, nearly 2 in 3 adults who ever smoked have stopped [CDC].`
- Current (730): `Nearly 2 in 3 adults who ever smoked have stopped for good.`
- Replace with: `In the US, nearly 2 in 3 adults who ever smoked have stopped.`

**8. "Day 3 is the peak" is not what the NHS says.** (lines 1845, 1903, 2823)
- Current (1845): `Day 3 is often the hardest. Withdrawal is often at its worst around now [NHS].`
- Replace with: `The first 3 days are often the hardest [NHS]. They are behind you.`
- Current (1903): `Day 3 is also when withdrawal is often at its worst.`
- Replace with: `Withdrawal is often strongest in the first 3 days.`
- Current (2823): `Day 3 is often the hardest. It passes.`
- Replace with: `The first 3 days are often the hardest. They are behind you.`

**9. Lie 7: unsourced claim about rising risk.** (line 723)
- Current: `It does raise the risk, and the next one raises it more.`
- Replace with: `But one often leads to the next.`
- Also add `[Kenford et al. 1994]` beside `[CDC]` in the source cell of this row.

**10. Shisha figure needs the WHO hedge "typical".** (lines 727 and 783)
- Current (727): `In a shisha session of an hour, you breathe in`
- Replace with: `In a typical shisha session of an hour, you breathe in`
- Current (783): `In a session of an hour, you breathe in`
- Replace with: `In a typical session of an hour, you breathe in`
- One extra word in the 3.1 scene 9 voice-over. Sec stays 20.

**11. 6.3b card 1 opener is overstated.** (line 1187)
- Current: `A quit medicine is the strongest help there is.`
- Replace with: `A quit medicine is strong help. With a stop smoking service, it is stronger still [NHS].`

**12. Varenicline timing carries two different tags.** 0.4c uses [NICE NG209] (confirmed). (line 1208)
- Current: `Varenicline starts 1 to 2 weeks before it [NHS].`
- Replace with: `Varenicline starts 1 to 2 weeks before it [NICE NG209].`

**13. 7.6 message is untrue for users on the no-smoke Day 7 (pregnancy, stop-now, slip redo), who stopped days ago.** (line 1508)
- Current: `In 20 minutes, your pulse starts to settle. In 8 hours, the carbon monoxide in your blood falls by half [NHS].`
- Replace with: `Within 20 minutes of a last cigarette, the pulse starts to settle. Within 8 hours, the carbon monoxide in the blood falls by half [NHS].`

**14. No-smoke 7.3 trigger list leaves out the stop-now flag.** (line 1430)
- Current: `or the user has the pregnancy flag. It replaces`
- Replace with: `or the user has the pregnancy flag or the stop-now flag. It replaces`
- Engineer note, no copy change: line 1260 (`Message for users with the pregnancy flag`) and line 1304 (pregnancy users skip 7.0 Questions 1 and 3) must also fire for `stop_now`, as stop-now rule 3 says.

**15. `content/exercises.md`: crisis option label no longer matches the main file.** (line 1983)
- Current: `**Option on the "I feel unwell" screen:** I'm having thoughts of hurting myself`
- Replace with: `**Option on the "I feel unwell" screen:** I have thoughts of hurting myself or ending my life`

**16. `content/exercises.md`: the stop-now flag does not exist in this file.** The main file (line 368) says the stop-now line covers "the exercise lines in exercises.md", but a stop-now user still gets "smoke or vape one with your full attention" (Day 2 task) and "After the wait, smoke or vape if you want to". Add one bullet directly under the bullet which starts `- **Pregnancy flag.**` (line 12):
- New line: `- **Stop-now flag.** One flag, `stop_now`, from safety Question 2. These users get every task text, reply and Day 7 rule written for the pregnancy flag. Where the pregnancy line shows, they see this line instead: "You told us about your heart or a stroke. So please don't smoke or vape. If you find it hard, tell your doctor or pharmacist this week. Nicotine replacement carries far less risk than smoking [NICE NG209]." A user with both flags sees the pregnancy lines.`
- Engineer note: pregnancy replies which name a midwife (D.1 "No" reply) need "doctor or pharmacist" for stop-now users.

**17. `content/exercises.md`: one line still states pregnancy as a fact.** Not a changed line, but it now breaks the pass 1 rule "No line says you're pregnant as a fact" (main file line 354). (line 172)
- Current: `You're pregnant, so please call your midwife or doctor today. Don't wait.`
- Replace with: `You told us you're pregnant, trying for a baby or breastfeeding. So please call your midwife or doctor today. Don't wait.`

After fixes 1 and 2, update the fact table in `changes_part1.md` section B: the SPS 2023 page does not state "within 3 days" or cover vapes and nicotine replacement.

## Smaller notes (no fix required)

- Lies 12 and Myth 6 tag "much of the good feeling is the edgy feeling going away" as [NIDA]. exercises.md tags the same idea [Parrott 1999]. Pick one tag after the advisor reads both sources.
- "Today I threw it all away" (Final Script, 7.5 scene 9) is spoken while the vape bag may still sit by the door. Acceptable. Owner call.
- Coach, moderator and report-reply promises (facts item 83) stay a launch risk: hide the features until staffed.
- 6.5 and exercises Day 6 say "Don't buy any". A heavy smoker with none left is told "Do Day 7 without one", which is safe.

## For a real doctor to sign off

1. **Medicine dose-check timing** (0.4b Q3 and Q5, 7.0, 7.7): "before Day 7, and again within a week of stopping" and "Much more sleepy or dizzy? Get medical help the same day". Timing words are the writers' own. Confirm for clozapine most of all. Consider adding bleeding signs for warfarin and a fast heartbeat or feeling sick for theophylline.
2. **"The dose often needs to come down"** for clozapine and olanzapine. MHRA says "may be needed". Is "often" right?
3. **Vapes and nicotine replacement do not change medicine levels.** UKMi 2020 says "not expected". Confirm the hedge is enough, and whether the 7.7 medicine paragraph should stay hidden for vape-only users.
4. **Stop-now advice** for heart disease, or a heart attack or stroke in the last 3 months: stop today, no last puff, nicotine replacement "far less risk than smoking". Confirm for recent heart attack and unstable heart disease, and approve the new vape line in fix 6.
5. **Telling people who switched from smoking to a vape to stop vaping in 7 days.** NHS says stop vaping only when sure of not smoking. Confirm fix 5 is enough, and the UAE position on vapes.
6. **Pregnancy, trying and breastfeeding in one flag.** Cytisine "not for you" is right by licence but was not on the NHS page read. Confirm the 16-hour patch and liquorice lines for breastfeeding users too.
7. **Bupropion.** Fits, eating disorders and bipolar disorder are not mentioned anywhere. Is "a doctor decides" plus the small print enough?
8. **"A quit medicine helps you too"** for a score of 0 to 2, which includes very light and vape-only users.
9. **Keep "a tablet" after a slip** (Slip 1 line, Script 5 note). The source covers nicotine replacement only.
10. **"On a quit tablet and feeling low, angry or anxious? Call a doctor today."** Checked for varenicline only. Confirm for bupropion and cytisine.
11. **4-7-8 breathing** with "Lung or heart problems, or pregnant? Skip the hold."
12. **Emergency lists**: 6.1 scene 11 gives four signs (chest pain, trouble breathing, signs of a stroke, a fit). Confirm nothing is missing, such as swelling of the lips or throat on a new medicine.
13. **Kenford 1994 lines** (lies 2 and 15): the study was in patch users. Confirm "most people who had even one cigarette in week 2".
14. **Dokha nicotine** is a per-gram figure, not a per-pipe dose. Confirm the plain wording is fair.
15. **Alcohol "less or none for the first 2 weeks"**: the 2 weeks is the writers' own period.
