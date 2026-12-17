# Review: LastPuff daily exercises and integration notes

Reviewer: independent senior content editor (clinical addiction-recovery background). I did not write this copy.

Read in full:
- /home/claude/lastpuff/content/exercises.md (1,977 lines before fixes, 1,995 after)
- /home/claude/lastpuff/content/exercises_integration.md (272 lines before fixes)
- Checked against /home/claude/lastpuff/docs/SCOPE.md and the LastPuff main copy (content/full_scripts.md, sections 0.3, 0.4b, 0.4c, pregnancy flag)
- Structure compared with LastSip's approved exercises.md, exercises_integration.md and review

Line numbers below refer to the files **after** fixes, unless marked "was".

## Verdict: APPROVED WITH FIXES APPLIED

The exercises are sound and the structure is clean. Each one rests on a real method (MI rulers, trigger mapping, a behavioural experiment, stimulus control, if-then plans, urge surfing, CBT-I sleep rules, behavioural activation, chain analysis, problem solving). Withdrawal is stated as not dangerous. Chest pain and trouble breathing go to the Emergency screen. Low mood and self-harm go to the crisis card. Day 7 is never locked. No exercise before Day 7 asks for a cut-down (D.6 only asks for a return to normal). Medicines are named honestly, with "ask a doctor or pharmacist", and willpower alone is never the only route. The style scan is clean: no banned words, no em or en dashes, no semicolons, no stray asterisks. Every day is at 30 minutes or less.

I found 2 Major and 27 Minor issues and fixed all of them in the two files. IDs, screen numbers and field names are unchanged. Nothing left blocks approval. Advisor sign-off is still needed before launch (list at the end).

Counts: 0 Blocker, 2 Major, 27 Minor. All fixed.

---

## 1. Medical accuracy and honesty

| # | Severity | Location | Problem | Fix made |
|---|---|---|---|---|
| 1.1 | **Major** | exercises.md D.5 "No, it has passed" body (line 160 to 162) | It said to "see a doctor in the next few days" after chest pain or trouble breathing in a smoker. The NHS says to see a GP for chest pain that comes and goes, and to call 999 for pain that does not go away or comes with sweating, sickness or pain spreading to the arm, neck, jaw or back. "A few days" is too slow, and the red-flag signs were missing. | "Please see a doctor today or tomorrow. Tell them you smoke or vape. [NHS]" Second paragraph: "If it comes back and doesn't go away, call [local emergency number] now. Call now too if it comes with sweating, feeling sick, or pain in your arm, neck, jaw or back. [NHS]" Facts to check 7 updated (line 1967). |
| 1.2 | Minor | 0.5e doctor reply (line 388), doctor card 2 (line 1912), Facts 10 (line 1970) | "Quit medicines about double your chance" overstates single-form NRT and bupropion. Lindson 2023 Cochrane: varenicline OR 2.33, cytisine 2.21, combination NRT 1.93, patch alone 1.37, fast NRT alone 1.41, bupropion 1.43. | "The best quit medicines about double your chance of stopping" (0.5e) and "The best ones about double..." (card 2). This matches main-file 0.4c. Facts 10 now gives the figures. |
| 1.3 | Minor | 7.7b section 6 (line 1229), Facts 6 | "They are strongest in the first week, then fade." The NHS says symptoms peak in the first week (most in the first 3 days) and last 3 to 4 weeks on average. | "They are strongest in the first week. For most people, they fade within a month. [NHS]". Facts 6 updated. |
| 1.4 | Minor | 6.4c caffeine helper (line 1074), Facts 21 | True, but Swanson 1994 is a review. Add the primary study. | Added [Benowitz et al. 1989 BMJ] ("Persistent increase in caffeine concentrations in people who stop smoking"). |
| 1.5 | Minor | D.4 reply (line 138) | "People who stop feel less stress after a few weeks" stated as a rule. Taylor 2014 shows an average effect. | "People who stop often feel less stress after a few weeks." |
| 1.6 | Minor | 3.3c body (line 711) | "People who stop with someone on their side do better" had no tag. The partner-support evidence is mixed. | "Support from people around you helps lots of people stop. ... [Westmaas et al. 2010]" |
| 1.7 | Minor | O1.3 voice-over (line 1357) | "Every wave you ride makes the next one smaller." This is an unsourced promise. | "Every wave you ride shows you the urge passes." Needs a re-record of one line only. |
| 1.8 | Minor | Day 2 check-in "Yes" (line 482) | "Most people find it dips, then comes back weaker." Unsourced. | "Lots of people find the urge rises, then fades." |
| 1.9 | Minor | Unsourced "most people" claims: 0.6c (line 290), Day 1 check-in (line 321), 1.3e (line 458), 2.2b (line 530), 3.3b (line 703), 3.3c (line 717), Day 8 check-in (line 1257), doctor card Profile top line (line 1876) | Made-up norms ("Most people lose count by lunch", "Most people never plan a day this well", "Most people never need it"). The last one also undercuts the advice to ask about medicines. | Each rewritten to a plain, true line ("Lots of people...", "You planned it, and you did it.", "It's good to know."). |
| 1.10 | Minor | Day 3 check-in "Partly" (line 658) | "It tells you more than any study." Anti-evidence line. | "Your own notes show your pattern." |
| 1.11 | Minor | O2.1 quit-medicine line (line 1409), Facts 24 | Covered the patch only. The NHS lists sleep problems and abnormal dreams for varenicline too. | Added: "On varenicline and sleeping badly? Tell your doctor or pharmacist." |
| 1.12 | Minor | O5.1 Ramadan line (line 1624) | "You already go all day without smoking in Ramadan" assumes the user fasts. Pregnant women, people with illness and non-Muslims often don't. | "If you fast, you already go all day..." |
| 1.13 | Minor | Facts 4, 5, 12, 19, 28 | Textbook-only tags (Marlatt and Gordon 1985, Miller and Rollnick 2013, Beck et al. 1993). Textbooks are not on the SCOPE allowed list. | Added peer-reviewed co-sources: [Hendershot et al. 2011] for relapse prevention, [Lindson et al. 2019 Cochrane MI] for motivational interviewing. Beck 1993 is flagged for the advisor (Facts 4). All are on team-facing lines only. |

## 2. Safety

| # | Severity | Location | Problem | Fix made |
|---|---|---|---|---|
| 2.1 | **Major** | 9 pregnancy lines (lines 12, 192, 292, 312, 474, 632, 866, 989, 1136) and integration "Pregnancy flag" (line 37) | The exercises used their own pregnancy line ("the best step is to stop now...") with no source tag. The main file (full_scripts.md, pregnancy flag rule 2) fixes one line for every replacement, including "the exercise lines in exercises.md". Two different "single" lines break the rule, and one had no tag. | All 10 now use the main-file line: "You're pregnant, so please don't smoke or vape. If you find it hard, tell your midwife or doctor. Nicotine replacement is an option with their advice [NHS]." D.1 pregnancy reply (line 63) tagged [NHS]. |
| 2.2 | Minor | Day 5 task (lines 985 to 989) | The pregnancy line replaced "the words" inside the task text. This is a partial swap the engineer must splice. The rest of the sentence also stayed. | New full field "Task text for users with the pregnancy flag": "Today, when your top trigger comes, do your 'then' step first. Notice what happens to the urge." The pregnancy line goes under it. |
| 2.3 | Minor | Doctor card, card 1 (line 1893), integration rule 6 (line 268) | Safety Question 6 (other drugs) sends users to 0.4b, but the doctor card list and the trigger rule stopped at Question 5. | Card 1 bullet: "You use other drugs, like cannabis. Tell your doctor about each one." Rule 6 is now "Questions 1 to 6 ... other drugs". |
| 2.4 | Minor | Doctor card, card 1 (line 1898) | It is the "when to get help" card, but it had no emergency line for chest pain or breathing. | "Line above the red box: Chest pain or trouble breathing right now? Call [local emergency number]." |
| 2.5 | Minor | Doctor card team note (line 1924), Facts 33 | Did not say that varenicline and cytisine are not used in pregnancy or breastfeeding (the main file 0.4c says so). | Added to the team note and to Facts 33 with [BNF]. |
| 2.6 | Minor | Crisis card "Opens from" (line 1928), integration rule 4 (line 266) | The O7 self-harm word list and the D.7 "See where to get help" button were missing from the lists. | Both added. |
| 2.7 | Minor | O7 safety note (line 1808) | "if the chips 'Money' and 'Housing'": O7.1 is single choice, so this never fires. | "if the chip is 'Money' or 'Housing' and the text suggests a crisis". |

Checked and correct, no change: withdrawal "not dangerous" (notes line 11, 2.2e, D.5 dev note, 1.4 safety note, 7.7b). D.5 "Yes, right now" opens Emergency. D.7 asks directly about self-harm and routes "Yes" to the crisis card. The 0.4b extra lines are present. Day 7 is never locked (integration section 1). The 10-minute wait and "Plan first" are delays only. D.6 asks only for a return to normal. Pregnancy hides "Do it with a last puff" and the "one cigarette" item. The unsafe-home link on "Tell one person" is there. There is no sleeping-pill suggestion.

## 3. Writing rules

| # | Severity | Location | Problem | Fix made |
|---|---|---|---|---|
| 3.1 | Minor | Day 2 check-in "Partly" (was line 483) | "something to watch, not only obey" is the "not only X" pattern. | "You watched an urge, and you chose what came next." |
| 3.2 | Minor | Day 4 check-in "Yes" (line 776), O3.3 reply (line 1528), Day 5 reply (line 929) | Cliché and overclaim: "makes it real", "Thoughts aren't orders... it didn't hold up" (shown even when belief did not drop), "you won't have to think". | "Now someone knows." / "A thought is only a thought. You checked this one, and you chose your answer." / "you already know your first step." |

Grep results after fixes: banned words 0 (whole-word, case-insensitive, both files). Em or en dashes 0. Semicolons 0. Asterisks outside **Label:** markdown: 0 in exercises.md. The integration file has one, in the code name `readiness.*`, which is an engineer note. "not just / but also" 0. No user-facing sentence is over 20 words (chip lists aside).

## 4. Structure and time

| # | Severity | Location | Problem | Fix made |
|---|---|---|---|---|
| 4.1 | Minor | 2.2c (line 542) | A writer instruction sat as a screen field ("For users with the pregnancy flag: skip this screen"). | Relabelled "Dev note for users with the pregnancy flag". |
| 4.2 | Minor | Day 3 check-in, pregnancy (line 638 to 641) | Three replies were packed into one line. | Split into three labelled fields: "Reply if 'Yes', for users with the pregnancy flag" and so on. |
| 4.3 | Minor | Day 4 "Not yet" (line 779), O5.3 (lines 1660, 1664), O7.5 (line 1802), O8.2 (line 1860) | Buttons and text fields were inside the reply strings. | Each moved to its own labelled field ("Buttons after...", "Text field after..."). |
| 4.4 | Minor | Day 7 "Time" (line 1163) | It counted the doctor card inside "7 minutes" while the table also counts it in its own column. 7.2b was not counted. | "7 minutes (7.2b 1 minute, 24-hour plan 5 minutes, task card 1 minute). The doctor card adds 1 minute..." The Day 7 total stays 30. |
| 4.5 | Minor | O3.1 chip (line 1482) | `[belief from Day 2]` is not a defined placeholder. | `[belief]` (defined in integration section 4). |
| 4.6 | Minor | Integration section 4 (lines 250 to 257) | O8 table, 5.3c and O7 placeholders were undefined ([Day 0 importance], [Day 3 sleep] and the rest, [now], [worry], [problem], [n], [date]). Main-file placeholders were not marked as reused. | Rows added with sources and empty-state rules. Added a line listing the placeholders taken from the main file. |
| 4.7 | Minor | Integration `events[]` (line 147) | O5.1 has "Other", but the type enum had no `other`. | Added `other`. |

Time budget per day (unchanged after the fixes): Day 0 17, Day 1 18, Day 2 18, Day 3 21, Day 4 17, Day 5 19, Day 6 25, Day 7 30. None is over 35. Note: SCOPE says "20 to 30 minutes". Days 0, 1, 2 and 4 come in under 20, which is fine for the user. Field IDs and option IDs in integration section 2 were checked against every chip list and all match.

## 5. Psychiatric soundness

- **Urge surfing (6.4d, O1):** faithful to MBRP. It is non-judgemental, has body scanning and treats thoughts as thoughts, with pre and post ratings. Escalation at 8 or more goes to "Talk to someone now", and "same or higher" goes to 4-7-8. Sound. The overclaim was removed (row 1.7).
- **Implementation intentions (5.3b, 5.3c, O6):** proper if-then format, trigger-specific suggestions, a fixed 10-minute delay plan. Sound.
- **Behavioural experiment (2.2b to 2.2c, puff test):** a prediction, then mindful exposure, then a rating at 30 minutes. The reply only claims "the trap" when the user's own numbers show the drop. It is skipped for pregnancy. Sound and honest.
- **Sleep (6.4c, O2):** stimulus control, a fixed wake time, a caffeine cut-off, and the 3-night and 2-week tiers. It does not use sleep restriction, which is right for unsupervised self-help. No pills. Sound.
- **Problem solving (O7):** the D'Zurilla steps, with a review loop and a crisis word list. Sound once row 2.7 was fixed.
- **Motivational rulers (0.5b to 0.5e):** "why not lower" is correct MI. A low score is never argued with. Sound.
- **Chain analysis (O6):** comes after the Slip flow, never in place of it. Sound.

## 6. Items for the medical advisor

1. Pregnancy flag wording: one flag covers pregnant, trying to get pregnant and breastfeeding, but the line starts "You're pregnant". The owner and advisor decide the wording for the other two groups (integration line 37, open item).
2. D.5 timing: "see a doctor today or tomorrow" for chest pain or breathing trouble that has passed. Confirm this, and the red-flag list, for the UAE default (998) and each launch country.
3. Cytisine licensing per launch country, including the UAE (Facts 35).
4. Facts 4: Beck et al. 1993 is a textbook. Add a peer-reviewed source, or the owner widens the sources rule to "standard clinical textbook" as LastSip did.
5. Facts 13: the mindful-smoking source (Brewer et al. 2011). Confirm or replace.
6. The 2-week cut-offs for low mood and worry (Facts 34), and the PHQ-2 threshold of 3.
7. Crisis card "These people are trained to help, day or night": true only if each country's [local crisis line] runs 24 hours.
8. 4-7-8 breathing: it is presented as a coping skill with no health claim. Confirm the advisor is comfortable with this.
9. Every item on the "Facts to check" list (lines 1957 to 1995), as the SCOPE requires.

## 7. Outside my edit scope (for the owner)

- docs/SCOPE.md line 3 says "the sister app of LastPuff", and line 9 says "LastPuff and LastPuff link to each other". Both should say LastSip.
- content/full_scripts_v2.md in the LastPuff repo is still LastSip's alcohol copy (for example, its Question 9 is about drugs with alcohol). AGENTS.md says every string comes from full_scripts_v2.md. Confirm which file the app loads.
