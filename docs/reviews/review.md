# Review: LastPuff full scripts

Reviewer: independent senior content editor (clinical addiction-recovery background). I did not write this copy.

**What I read, in full:**
- `content/full_scripts.md`: all 2,850 lines (2,851 after fixes).
- `docs/SCOPE.md`.
- For structure and format: LastSip's approved `full_scripts_v2.md` and its reviews 1 to 3.
- To find contradictions: `content/exercises.md` and `content/exercises_integration.md`. I read the parts that overlap this file. I did not edit them.

**Facts checked on the web (17 Dec 2026):**
- WHO tobacco fact sheet, 26 June 2026.
- CDC "Benefits of quitting".
- NHS Better Health quit-smoking timeline, "What could happen when you quit", "Managing withdrawal" and "Find your local stop smoking service".
- NCI withdrawal fact sheet and smokefree.gov withdrawal page.
- Cochrane CD006103 (2023, nicotine receptor partial agonists).

## Verdict: APPROVED WITH FIXES APPLIED

No Blockers are left. I fixed 3 Majors in the file: an out-of-date death figure, an overstated cancer timeline, and "nicotine-free" claims that are false for people on nicotine replacement. I also fixed 1 safety-wording Major (7.0, medicines that build up after stopping) and 22 Minors.

Three things stay open for the owner, the exercises reviewer and the medical advisor (section D). None of them blocks the build:
- The pregnancy-line wording.
- The crisis card difference with exercises.md.
- A source for "withdrawal is not dangerous".

Counts: 0 Blocker. 4 Major (all fixed). 22 Minor (19 fixed, 3 left as owner or parser decisions). 5 cross-file items.

**Build impact:** `src/content/content-fidelity.test.ts` checks every exported string against this file, character for character. The changed strings listed below must be updated in `src/content/*`, or the test fails.

Line numbers below are in the fixed file.

---

## A. Medical accuracy and honesty

| # | Severity | Line(s) | Problem | Fix applied |
|---|---|---|---|---|
| A1 | Major | 666, 2838 | "Tobacco kills more than 8 million people every year. About 1.3 million of them never smoked [WHO 2023]." The current WHO fact sheet (26 June 2026) says more than 7 million a year, including over 1.6 million non-smokers exposed to second-hand smoke. "Never smoked" also overstates "non-smokers". | On-screen: "7 million deaths a year". VO: "Tobacco kills more than 7 million people every year. More than 1.6 million of them did not smoke. They breathed other people's smoke [WHO 2026]." Fact 51 updated. |
| A2 | Major | 662, 1713, 2831 | Day 3 scene 8 and the 5-year timeline card said that at 5 years the mouth and throat cancer risk "is about half". The timeline card also said stroke risk "for many people, is close to a non-smoker's". CDC says the *added* risk of mouth, throat and voice box cancer drops by half within 5 to 10 years, and stroke risk "decreases". | Scene 8 VO: "Within 5 to 10 years, your extra risk of mouth, throat and voice box cancer drops by half [CDC]." Sec 17 to 19. Total 321 to 323 s, and the total line updated. 5-year card: "Your risk of a stroke keeps going down. Within 5 to 10 years, your extra risk of mouth, throat and voice box cancer drops by half." Fact 44 updated. |
| A3 | Major | 1251, 1274, 1315, 1339, 2053, 2521, 771, 2179, 2253, 2335, 2355 | "You are free of nicotine", "I am free of nicotine", the counter "Nicotine-free for [hours] hours" and "without nicotine" lines are false for users on nicotine replacement. The app tells them to keep using it after Day 7 (7.0 Q2, 7.7). | The 7.3 and no-smoke scene 12 sentence was removed. In 7.5 scene 2, Script 1A and the Final Script, "I am free of nicotine." became "I don't smoke or vape." (all three still match word for word). Counter: "Smoke-free and vape-free for [hours] hours". Script lines now say "without smoke", "without a cigarette or vape", "My lungs had a day off from smoke", "without smoking or vaping". 4.2 now says "Every day free moves it forward." |
| A4 | Minor | 593, 595, 951, 1359, 1708, 2796 | "Withdrawal is worst in the first week, then eases over 2 to 4 weeks [NHS]." NHS says symptoms are strongest in the first week, especially the first 3 days, and last 3 to 4 weeks on average. NCI says the same. exercises.md fact 6 already uses 3 to 4 weeks. | "Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]." Used in Myth 5 (both replies), 6.1 scene 10 (same length), 7.7 and the 1-week card. Fact 9 updated. |
| A5 | Minor | 561, 563, 2794 | Myth 1: "People who stop end up less anxious and less stressed than people who keep smoking [Cochrane 2021]." Taylor 2021 is an observational finding about average change after some weeks. The line read as a promise. | "On average, people who stop feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021]." Fact 7 updated. |
| A6 | Minor | 1706, 2832 | 48-hour card: "Carbon monoxide has left your body." NHS says the level has "dropped to that of a non-smoker". | "Your carbon monoxide level is now like a non-smoker's." Fact 45 updated. |
| A7 | Minor | 153, 2791 | "Most people try a few times before they stop for good [CDC]." "Most" claims a majority that the line cannot show. | "Many people try a few times..." Fact 4 updated. |
| A8 | Minor | 340, 1042, 2804 | Cytisine is listed with no caveat. exercises.md (doctor card team note, fact 35) says it is not licensed in every country. | Added "It is not sold in every country." in 0.4c and 6.3b. Fact 17 asks for a check per launch country. |
| A9 | Minor | 1337, 2844 | 7.6: "Your body started to heal 20 minutes after your last puff." 7.6 shows about 10 minutes after the last puff, so the past tense is false. | "Your body starts to heal within 20 minutes of your last puff." |
| A10 | Minor | 571, 2109 | "The next puff lifts the fog" and "It only lifted the fog it made" use a metaphor for a withdrawal symptom. | Myth 2: "the next puff brings your focus back. But your focus dropped because the last one wore off." Script 1C: "It only fixed the dip it made." |

**Checked and correct, no change:**
- 20 minutes heart rate, 8 hours carbon monoxide halves, 48 hours taste and smell, 72 hours breathing: NHS.
- 2 to 12 weeks circulation: NHS.
- 1 to 9 months cough: USSG 1990. NHS says 3 to 9 months and CDC says 1 to 12 months, so this is within range.
- 1 year heart risk halves: USSG and NHS.
- 10 years lung cancer death halves: NHS.
- 15 years heart disease close to a non-smoker's: CDC.
- 7,000 chemicals and about 70 that cause cancer: CDC.
- About 7 in 10 lung cancers: NHS.
- 2 to 4 times heart disease and stroke: CDC.
- No safe level of second-hand smoke: SG 2006.
- IARC Group 1, and the cancer sites: CDC.
- Vaping wording: NHS.
- Shisha: WHO 2005. "Far more smoke than one cigarette" understates WHO's figure, which is safe.
- "The best ones about double": Cochrane 2023 gives varenicline against placebo RR 2.32. Network meta-analysis gives cytisine OR 2.21 and combination NRT OR 1.93, as cited in exercises.md. Cytisine against placebo is RR 1.30 in CD006103. The text says "the best ones", so this holds.
- "Up to 3 times more likely" with expert help: the NHS stop smoking service page.
- NRT in pregnancy with advice: NHS.
- Varenicline and fits handled as "ask your doctor": NHS.
- Caffeine rise after stopping: Kroon 2007.
- No disgust images (3.1 art direction). No "brainwash". Medicines are offered on Day 0, Day 6, in the slip flow, in Profile and in Tools. Willpower is never the only route.

## B. Safety design

| # | Severity | Line(s) | Problem | Fix applied |
|---|---|---|---|---|
| B1 | Major | 1142 | 7.0 "Not yet, go on" told users sent to 0.4b to see a doctor "this week". This includes users on mental health medicines (Q3) and daily medicines (Q5). Smoke speeds up the breakdown of some drugs, such as clozapine and olanzapine. Levels can rise within days of stopping. Day 7 must stay open (SCOPE), so the wording has to carry the safety. | "Okay. Stopping today is the safest step for you. Please talk to a doctor or pharmacist in the next 2 days. Some medicines build up in your blood after you stop smoking [Kroon 2007]. Ask them to check yours." Fact 12 now names this screen. |
| B2 | Minor | 1188 | Heated tobacco users get the "Line for vapers" (0.1b dev note), but the line only named pods and liquid. | Added "With heated tobacco, use one stick." The bag list now reads "device, pods, liquid, sticks and charger". |
| B3 | Minor | 1269, 1271 | No-smoke 7.3: scene 2 says "Close your eyes" and only scene 9 says "Now open your eyes". Scenes 7 and 8 ask the user to read questions and reasons on screen in between. | Scene 7 VO now starts "Open your eyes." (19 s still fits). "Now open your eyes." was removed from scene 9. |
| B4 | Minor | 245 | 0.4a says "On Day 6, we show you the medicines", but 0.4c shows them on the next screen. | "Next, and again on Day 6, we show you the medicines which make stopping easier." |

**Checked and present, no change:**
- Withdrawal is stated plainly as not dangerous (0.4a, 0.4b, 6.1 scene 11, 7.7, Emergency). There is no seizure or DT routing.
- Doctor-first cases are covered: pregnancy, heart disease or a recent heart attack or stroke, serious mental illness, epilepsy before quit medicines, and daily medicines.
- Under 18 is blocked, and nothing is stored.
- PHQ-2 mood card at 3 or more, with the crisis-card link on both questions.
- The "You're not alone" crisis card.
- "I feel unwell" covers chest pain, breathing, stroke signs and a fit, and routes self-harm to the crisis card.
- Pregnancy: no last puff, the no-smoke Day 7, and the medicine lines.
- Dual users stop everything.
- All six product groups have lines. Shisha users get no last puff.
- The Day 7 ritual, the throw-away list, the signed promise and the Final Script are all present.
- Day 7 is never locked (lines 1116, 293, 311).

## C. Writing rules and structure

| # | Severity | Line(s) | Problem | Fix applied |
|---|---|---|---|---|
| C1 | Minor | 2055, 2523, 1315 | "It's the last echo of an old habit" is a metaphor. | "It comes from an old habit." Script 1A, the Final Script and 7.5 scene 2 still match. |
| C2 | Minor | 2151, 2249, 2271, 2291, 2337, 2359, 2379, 2497 | Idioms and metaphors: "An old echo", "An old alarm going off. I don't have to get up for it", "running on empty", "It's a bill", "float past like clouds", "kept my body wired", "beat myself up", "lowers my guard". | In order: "An old habit."; "An old pattern. I don't have to follow it."; "so I'm not hungry"; "It costs me. I pay with..."; "I notice them and let them go. I don't have to follow them."; "kept my body tense and awake"; "be hard on myself"; "Alcohol makes it harder to say no." |
| C3 | Minor | 824, 945 | The clichés "Here's the thing." and "Here's the key." | "Here is why." and "Remember this." |
| C4 | Minor | 834, 1609 | Grammar: "The more calm you are" and "A few cravings is normal". | "The calmer you are" and "A few cravings are normal." |
| C5 | Minor | 37, 82, 1271, 2477 | Four user-facing sentences of 21 to 29 words. | Each was split into two sentences. |
| C6 | Minor | 619 | 2.2 scene 9 VO: "Your kids smell it... staying with them" assumes the user has children, and it is spoken to everyone. | "Children smell it on your clothes. Some evenings, you step outside instead of staying with your family." |
| C7 | Minor | 1323 | 7.5 scene 10 VO: "The day you put out your last cigarette" is wrong for vape and midwakh users. | "The day you had your last puff." |
| C8 | Minor | 1247 | 7.3 scene 10 VO needs about 26.5 s at 130 wpm with its 3 s pause. Sec was 24. | The wording was trimmed and Sec set to 25. Total 256 to 257 s (4 min 17 s), and the total line updated. |
| C9 | Minor | 1255 to 1257 | The "Line for midwakh" field mixed screen text with a visual direction. | The field now holds only the screen text, "Tap the pipe out." The visual moved to a Dev note. |
| C10 | Minor, left | 611 to 621, 1241, 1317 | The Day 2 balance scale with "feathers" and "a bad deal" is a metaphor beyond the trap and the wave. It is a visual device across three videos, carried over from LastSip's approved copy. Rewriting it means a new video. | Not changed. Owner to decide whether to keep it as an approved exception. |
| C11 | Minor, left | 872, 886, 900 | "**(best answer)**" sits inside the option line. This is the LastSip parser convention, so I left it, as a writer marker the parser strips. | Not changed. Engineering: confirm the parser strips it. |
| C12 | Minor, left | 754 | Day 4 caps "minutes per use" at 20. A shisha session is 45 to 60 minutes, so shisha users get a low time count. | Not changed (calculator logic, not copy). Owner: consider adding "About 45 minutes or more" for shisha users. |

**Grep results after fixes:**
- 0 em or en dashes, 0 semicolons and 0 stray asterisks.
- 0 banned words. All forms were checked, including can, may, just, that, could and imagine.
- No "not just X but also Y" and no "In conclusion".
- No user-facing sentence is over 20 words. Notes, dev notes and the facts list were not counted.

**Structure:**
- All 8 video tables add up to their stated totals: 192, 185, 323, 111, 202, 257, 180 and 116 s.
- No VO cell has a personal placeholder.
- All push texts are under 90 characters with long sample values filled in.
- Every private text avoids smoking, vaping, nicotine, days, money and health.
- Headings, bold field labels and table row counts match the original exactly (checked by diff).

## D. Cross-file items (exercises.md, not edited) and open decisions

| # | Item | Action |
|---|---|---|
| X1 | **Crisis card mismatch.** Line 2731 says this card "matches the crisis card in exercises.md word for word". exercises.md ("The crisis card") does not have the third "While you wait" bullet: "Try not to drink alcohol or use drugs right now..." (line 2729, fact 64). | Exercises reviewer: add the bullet to exercises.md. It is sound advice under NICE NG225. Until then the two cards differ. |
| X2 | **Pregnancy line wording.** The flag covers pregnancy, trying to get pregnant and breastfeeding. The single pregnancy line says "You're pregnant, so please don't smoke or vape." (lines 318 and 521, and 10 places in exercises.md). exercises_integration.md already lists this as open for the owner. I kept the line unchanged so both files match. I did change the two medicine lines that exist only in this file (348, 1058) to "You told us you're pregnant, trying for a baby or breastfeeding. So varenicline and cytisine are not for you." | Owner and advisor: approve one wording, then change it in both files together. Suggested: "You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape..." |
| X3 | Withdrawal duration now matches exercises.md fact 6 (3 to 4 weeks on average). exercises.md 7.7b says "For most people, they fade within a month." Both are consistent with NHS. | None. |
| X4 | Medicine sources. This file tags [Cochrane 2023] and [Kroon 2007]. exercises.md uses [Lindson et al. 2023 Cochrane], [NICE NG209] and [BNF] for the same claims. | Advisor: pick one tag style for both files. NICE NG209 and BNF would be a stronger source than Kroon 2007 for the medicine interactions. |
| X5 | Sleep: this file cites [AASM 2017], the guideline on sleep medicines. exercises.md cites [Edinger et al. 2021 AASM], the guideline on behaviour methods. "Most don't need sleeping pills" fits Edinger 2021 better. | Advisor: confirm or swap the tag. |

## E. Items for the medical advisor

1. **"Withdrawal is not dangerous" (fact 8).** The NHS, NCI and smokefree.gov pages call symptoms "temporary". None says "not dangerous". The claim is clinically sound, but it is tagged [NHS]. Attach a source that says it, or sign it off as clinical fact.
2. **Heart disease route (0.4b plan step 1, line 287).** Users with a heart attack or stroke in the last 3 months are told they may keep smoking until Day 7, as SCOPE says. Step 3 ("Follow their plan") covers doctors who say "stop now". Confirm this is acceptable.
3. **7.0 two-day medicine check (B1).** Confirm "in the next 2 days" for users on clozapine, olanzapine, theophylline or warfarin. Consider whether Q3 or Q5 users should see a firmer line before Day 7.
4. **Pregnancy wording (X2)**, and confirm that varenicline and cytisine are also avoided when trying to conceive.
5. **Cytisine availability** per launch country (fact 17).
6. **The WHO 2026 figures (fact 51).** Link the 26 June 2026 fact sheet.
7. **Title "Medicines double your chances" (0.4c, fixed by SCOPE).** Single-form NRT gives about 1.4 to 1.6 times the quit rate, not double. The body says "the best ones about double", so it is honest. Confirm the title is acceptable.
8. Everything already on the "Facts to check before launch" list (74 items, including 65 to 74 for screen 2.2a), with the updates to items 4, 7, 8, 9, 12, 17, 44, 45, 51 and 57 above.

## Addendum: 2.2a The lies a craving tells

**Verdict:** Approved with changes. Structure unchanged (heading, field labels, 4 table columns, 10 rows, quoted craving lines). The Tools row "Craving lies | What a craving says, and the truth. | Open" is fine as written. No banned words, dashes, semicolons, asterisks, disgust or fake facts. No use of "brainwash".

**Changes:**
1. Lie 2: "For most people, one leads to the next. A slip in the first weeks often turns into smoking again." was broader than the source. Kenford et al. 1994 (JAMA) found that 83% and 97% of patch users who smoked at all in week 2 were smoking at 6 months. Now: "One often leads to the next. In one study, most people who smoked in their second week of quitting were smoking again 6 months later."
2. Lie 3: "costs your money and your breath" is a health claim. Tag changed from "(no health claim)" to [CDC] (same source as fact 27).
3. Lie 4: "Most of the stress came from withdrawal" overstated the evidence and did not match Day 2 Myth 1 ("much of the stress"). Now "Much of the stress comes from withdrawal", and "less anxious and less stressed" to match Myth 1 and Cochrane 2021.
4. Lie 5: "The fog ... lifts" was a metaphor outside the core images. Now uses Day 2 Myth 2 wording: "When nicotine wears off, your focus drops. This is withdrawal. A few weeks after you stop, your focus settles."
5. Lie 8: "feeds the nicotine habit" is a metaphor and an untagged addiction claim. Now "A vape still gives you nicotine, and nicotine keeps you hooked", tagged [NHS] (fact 1, same as Day 2 Myth 4).
6. Lie 10: "gain a little weight" understated it (average gain is about 5 to 10 lb, per NIH News in Health on Framingham data). Now "Some people put on weight."
7. Facts list: added items 65 to 74 for this screen. New facts needing a link are 65 (NIDA), 66 (Kenford 1994), 73 (CDC, any age) and 74 (NHS, weight). The rest point to existing items. The total in section E item 8 is now 74, not 64.

**Checked and kept:** Lie 1 matches screen 1.3. Lie 6 matches 7.7 ("On average, ... 3 to 4 weeks"). Lie 7 matches Slip screen 2 and fact 4 ("Many people slip ... for good" [CDC]). Lie 9 matches CDC "quitting at any age". Closing card matches 1.3 ("fades on its own, whether you smoke or not").
