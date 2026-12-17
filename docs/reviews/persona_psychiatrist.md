# Persona review: consultant psychiatrist (addiction medicine)

Reviewer role: consultant psychiatrist with addiction medicine experience. This is a persona review written by an AI reviewer. It does not replace sign-off by a registered doctor (see section 6).

**Read in full:** `content/full_scripts.md` (including "Facts to check before launch"), `content/exercises.md`, `docs/SCOPE.md`, `docs/reviews/review.md`, `docs/reviews/review_exercises.md`. Read in part: `content/exercises_integration.md` (safety logic), `scripts/video/scenes.py` (outline only).

**Videos:** 16 frames pulled from the 8 files in `assets/videos/` and looked at (Day 1 at 5 s, 60 s, 150 s. Day 2 at 100 s, 160 s. Day 3 at 60 s, 150 s, 235 s. Day 4 at 40 s. Day 6 at 60 s, 175 s. Day 7 last puff at 70 s, 110 s, 240 s. No-smoke at 30 s. Final script at 60 s).

**Checked on the web today (17 Dec 2026):**

| Source | What I took from it |
|---|---|
| NICE NG209, "Treating tobacco dependence" | Stopping in one go is the best approach. More likely to work: varenicline, cytisinicline, combined long and short NRT, nicotine vapes. Less likely: bupropion, one NRT alone. Varenicline starts 1 to 2 weeks before the quit date. Cytisinicline quit date within 5 days. Bupropion within 2 weeks. NRT ready the day before. Monitor and adjust clozapine, olanzapine, theophylline, warfarin. No varenicline, cytisinicline or bupropion under 18. NRT from 12. Allen Carr's Easyway seminar is on the list of options. |
| MHRA Drug Safety Update, Oct 2009 (smoking and medicines) | The smoke (not nicotine) speeds up CYP1A2. Theophylline, clozapine, olanzapine, caffeine and warfarin matter most. The effect wears off in about 1 week. "Stopping smoking, with or without drug treatment, may cause psychiatric symptoms or worsen an existing psychiatric condition." |
| Lindson-Hawley 2016 (via PMC summary) | Abrupt arm smoked as usual until the quit date. 4 weeks: 49.0% abrupt vs 39.2% gradual. 6 months: 22.0% vs 15.5%. Both arms used a patch before the quit date. |
| Cochrane CD013183 (2019) | Cutting down first vs stopping in one go: RR 1.01 (0.87 to 1.17), moderate certainty. Neither is better. |
| NHS "Stop smoking treatments" | NRT and other products for at least 12 weeks. Vapes are named as a quit aid. Bupropion is not on the page. |
| NHS "Stop smoking in pregnancy" | Risks listed: stillbirth, early birth, low birth weight, cot death. Patch no more than 16 hours in 24. Avoid liquorice flavour. Vapes are much safer than smoking if they keep her off cigarettes. Tablets not recommended. |
| NHS "Managing nicotine withdrawal" | Strongest in week 1, 3 to 4 weeks on average, "some people feel them for a few months". The page gives no length for one craving and does not use the word "dangerous". |
| NHS "What could happen when you quit" | 72 hours: breathing "may feel easier". 1 year: risk of heart attack halved. |
| CDC "Benefits of quitting" | 1 to 2 years: heart attack risk drops sharply. 3 to 6 years: added coronary heart disease risk halves. |
| Aubin 2012, BMJ | Mean weight gain 4.67 kg at 12 months. 16% lose weight. 13% gain more than 10 kg. |
| US Surgeon General 2020, key findings | Quitting adds up to a decade of life. Long plus short NRT beats either alone. More than 3 in 5 US adults who ever smoked have quit. Under one third use medicine or counselling. |

Items marked "from the literature, advisor to confirm" come from my clinical knowledge and were not re-opened today.

All proposed copy follows the house writing rules. Proposed copy is shown as quoted blocks.

---

## 1. Overall clinical verdict

**Safe enough to build on. Not yet safe to launch.** The clinical spine is right: a set stop day, stopping in one go, medicines offered early and often, withdrawal treated as unpleasant and not dangerous, red-flag symptoms routed to emergency care, a mood screen, a crisis card with means-safety advice, pregnancy taken out of the last-puff ritual, and a slip flow built on relapse-prevention theory. The earlier two reviews fixed the factual errors I would have led with.

What is left falls into three groups.

1. **Hidden risks from absolutes.** "Stopping nicotine is safe for everyone" is true of withdrawal and false for a patient on clozapine, olanzapine or theophylline whose dose is not checked. The app knows this (0.4b) and then lets the wording slide back to "safe for you".
2. **The program quietly works against its own best tool.** Nicotine is cast as the villain in every script, NRT is described as "a little nicotine" to be tapered "over a few weeks", varenicline cannot be started in time for a 7-day program, and vapes are never treated as a quit aid. Medicine plus support is where most of the effect size lives. This is the biggest gap between the app and NICE NG209.
3. **Honesty gaps which cost trust later.** "Some people put on weight", "Nicotine helps me focus: False", "each wave makes the next one smaller", "cravings are rare these days". A user who meets the opposite in week 3 concludes the app lied or that they are broken. Both lead to a cigarette.

**On the core design (smoke as normal for 6 days, then one last cigarette).** It is clinically defensible, with conditions.

- It is a set quit date plus abrupt stopping. In Lindson-Hawley 2016, the abrupt arm smoked as usual until the quit date and did better than the cut-down arm (49.0% vs 39.2% at 4 weeks, 22.0% vs 15.5% at 6 months). The Cochrane 2019 pooled result shows no difference between the two (RR 1.01). NICE NG209 calls stopping in one go the best approach and lists a seminar method built on a final cigarette (Allen Carr's Easyway) among its options.
- Those trials paired the run-in with a nicotine patch and adviser support. The app's run-in has neither by default. The 6 days are an ideal window to get a medicine in hand, and the copy should say so every day.
- There is no trial evidence for the last-cigarette ritual on its own. Present it as a way to mark the day, not as a treatment.
- The design must never talk a person out of stopping sooner, and must never tell a person who has stopped to carry on smoking. Two lines currently do (S3, S2).
- Groups who should not wait: pregnant (done), a heart attack or stroke in the last 3 months (not done, S2), and anyone who has already gone a day or more without (S3).

**How to present it** (new second paragraph for 0.1, replacing "You do not have to stop today..."):

> You pick one stop day: Day 7. Until then, you don't have to change anything.
> Here is why. People who pick a day and stop all at once do as well as people who cut down slowly, or better [Lindson-Hawley 2016] [Cochrane 2019].
> Want to stop sooner? Do it. Sooner is always fine. Tap "I've already stopped" and we change your Day 7.

**On "Day 7 is never locked".** I agree. A lock delays the single most protective act and does not stop anyone from stopping. The duty of care sits in the wording before and after the stop, and in a named-medicine check (S1). Keep it unlocked. Add the S1 card.

---

## 2. Safety-critical findings

Each finding: screen, quoted line, clinical problem, source, exact rewrite.

### S1. Clozapine, olanzapine, theophylline, warfarin: the warning is too soft and too late

- **Screens:** 0.3 Q3 and Q5, 0.4b lines for Q3 and Q5, 7.0 "Not yet, go on", 7.7.
- **Lines:** "Smoke changes how some mental health medicines work, so your dose might need a check [Kroon 2007]." and "Please talk to a doctor or pharmacist in the next 2 days."
- **Problem:** Enzyme induction by smoke wears off in about a week. Clozapine and theophylline have narrow safety margins. Toxicity (heavy sedation, fits, fast heartbeat) arrives inside the first 7 to 10 days. The user is not asked which medicine they take, so the highest-risk group gets the same gentle line as a person on a statin. A patch or a vape does not keep levels down, because the smoke causes the effect. The app never says so.
- **Source:** [MHRA 2009] [NICE NG209]. [Kroon 2007] should be replaced by these two.
- **Rewrite, new follow-up question after a "Yes" to Q3 or Q5:**

> Do you take any of these? Tick all which fit.
> Clozapine / Olanzapine / Theophylline or aminophylline / Warfarin / Insulin / None of these / I'm not sure

- **Rewrite, 0.4b top line when any of the first four is ticked:**

> Smoke makes your body clear [medicine] faster. When you stop, the level in your blood goes up within about a week [MHRA 2009].
> Your dose often needs to come down. Tell your prescriber your stop day before Day 7 [NICE NG209].
> Do not change the dose on your own.
> A patch or a vape does not keep the level down. Only smoke does this.

- **Rewrite, 7.0 "Not yet, go on" for these users:**

> Stopping today is still the right step. Call your prescriber or pharmacist today or tomorrow.
> Say this: "I stopped smoking today, and I take [medicine]."
> Much more sleepy, dizzy, sick or shaky this week? Get medical help the same day [MHRA 2009].

- **Rewrite, "I'm not sure":**

> No problem. Show your medicine list to a pharmacist before Day 7. Ask: "Does stopping smoking change any of these?"

- **Insulin:** from the literature, advisor to confirm. Proposed line: "You use insulin. Check your sugar more often in the first weeks after you stop. Ask your diabetes team."

### S2. A heart attack or stroke in the last 3 months: the app says keep smoking for 6 days

- **Screen:** 0.4b plan step 1, 1.1 scene 2, every "keep smoking as normal" line.
- **Line:** "Do Days 1 to 6 now. Keep smoking or vaping as you do now, if you want."
- **Problem:** After a recent heart attack or stroke, each cigarette carries acute risk (carbon monoxide, faster heart rate, stickier blood). No clinician would endorse six more days. The first review left this to the advisor. My view: treat a "Yes" to Q2 like the pregnancy flag. Stop now, no last puff, lessons continue.
- **Source:** [NHS] (stopping is one of the best things for the heart, already cited). Stopping after a heart attack cuts the risk of death by about a third [Critchley 2003], from the literature, advisor to confirm.
- **Rewrite, 0.4b top line for Q2 "Yes":**

> You told us about your heart. The safest choice is to stop now, not on Day 7 [NHS].
> You don't need a last puff. Do one lesson a day while you stay stopped.
> Nicotine replacement is safe for most people with heart disease. Ask your doctor or pharmacist this week [NICE NG209].

- **Dev:** split Q2 into two questions. A recent event sets a `stop_now` flag which reuses the pregnancy routing (no-smoke Day 7, no "keep one cigarette"). Stable heart disease keeps the current route.

### S3. A user who has gone without is nudged back to smoking

- **Screen:** D.1 reply if "No" (exercises.md).
- **Line:** "A gap is fine. Keep things as they are this week. There's no need to cut down yet. Day 7 is your stop day."
- **Problem:** The user reports no smoking since the last lesson. "Keep things as they are this week" reads as "carry on smoking until Day 7". An app telling an abstinent person to resume is indefensible. D.6 has the same flavour ("You don't need to cut down").
- **Source:** [NICE NG209] (stopping is the goal, sooner is better).
- **Rewrite, D.1 "No":**

> Thanks for logging. You went without. Well done.
> Want to stay stopped from now? Do it. It is safe, and it is the best result.
> Tap "I've already stopped". Your Day 7 changes to the version without a last puff.

- **Rewrite, D.6 third paragraph:**

> Please don't add extra. Your normal amount, or less, is fine. Day 7 is your stop day.

- **Dev:** two "No" logs in a row set the no-smoke Day 7 and hide every "keep one cigarette" line.

### S4. Day 6 tells users to keep a cigarette, with no "don't buy one" guard

- **Screen:** 6.5 message, Day 6 task checklist, 7.1.
- **Line:** "Keep one cigarette, or your vape for one last session. Nothing more."
- **Problem:** A user who has run out will buy a pack of 20 to have one. Nineteen cigarettes then sit in the house on quit day.
- **Rewrite, add to 6.5:**

> Have none left? Good. Don't buy any. Do Day 7 without one.
> Have a pack? Keep one. Give the rest away or throw them out tonight.

### S5. The app turns nicotine into the enemy, then asks users to take nicotine

- **Screens:** 2.2 scene 10 ("Nicotine is not a friend. It's a bad deal."), 7.4 promise ("I do not need nicotine to relax, to focus or to take a break."), Script 1A and Final Script ("Nicotine never gave me much."), Script 1C, Script 4C, 0.4c ("It gives you a little nicotine").
- **Problem:** Fear of nicotine is a leading reason people refuse NRT, use too little, or stop it early. The harm comes from smoke. A user on a patch who signs "I do not need nicotine" is signing against their own treatment. The first review removed "free of nicotine" for this reason. These lines were missed.
- **Source:** [NHS] (NRT has "only nicotine, not the harmful chemicals"). [NICE NG209].
- **Rewrite, new card in 0.4c and 6.3b, above the medicine list:**

> Nicotine keeps you hooked. The smoke does the damage.
> So a patch, gum or spray is far safer than a cigarette [NHS].
> Using one is not cheating. It is treatment.

- **Rewrite, 7.4 promise line 2:**

> I do not need a cigarette or a vape to relax, to focus or to take a break.

- **Rewrite, Script 1A and Final Script (re-record needed):**

> Smoking never gave me much. A short lift. A few minutes of calm. And it took my breath, my money and my time.

- **Rewrite, 2.2 scene 10 voice-over, last three sentences:**

> Smoking is not a friend. It's a bad deal. And you have been paying for it for a long time.

### S6. NRT is under-dosed and cut short by the copy

- **Screens:** 0.4c, 6.3b, 7.7 NRT line.
- **Line:** "It gives you a little nicotine without the smoke. You lower the dose over a few weeks, then stop [NHS]."
- **Problem:** The NHS page says at least 12 weeks, or longer if needed. NICE allows NRT for as long as it prevents relapse. "A little" and "a few weeks" teach under-use, the most common reason NRT fails in practice.
- **Source:** [NHS] [NICE NG209].
- **Rewrite, all three screens:**

> Nicotine replacement: a patch, gum, lozenge or mouth spray. It gives you nicotine without the smoke.
> Use enough to stop the cravings. Use it every day for about 12 weeks [NHS].
> Lower the dose near the end, as the leaflet says. Need it for longer? It is still far safer than smoking [NICE NG209].

### S7. Varenicline and cytisine cannot be started in time

- **Screens:** 0.4c reply, 6.3b card 2, Day 6 coach message.
- **Lines:** "Try to ask before Day 7. Some medicines start before your quit day." and, on Day 6, "Tell them your quit day is tomorrow."
- **Problem:** Varenicline starts 1 to 2 weeks before the quit date. Bupropion needs up to 2 weeks. A user who asks on Day 5 or 6 either quits before the tablet works or drops the tablet. The first-line medicines in NG209 do not fit a fixed 7-day clock unless Day 7 moves.
- **Source:** [NICE NG209].
- **Rewrite, 0.4c reply after "I'll ask about it":**

> Good plan. Ask in the next 2 days.
> Varenicline starts 1 to 2 weeks before your stop day. Cytisine starts a few days before [NICE NG209].
> If your doctor picks a later stop day, tap "Move my Day 7" in Profile. Their day comes first.

- **Rewrite, 6.3b card 2, first paragraph:**

> Talk to a doctor or pharmacist. Tell them your stop day.
> Starting a tablet today? Ask which day to stop. Then move your Day 7 to their day.

- **Dev:** add "Move my Day 7" (date picker, up to 14 days out). Days 1 to 6 stay open for review.

### S8. Vapes as a quit aid: ex-smokers who vape are at risk of going back to cigarettes

- **Screens:** 0.1b helper ("On Day 7, you stop all of them"), 2.2a lie 8, pregnancy line ("please don't smoke or vape"), Slip flow.
- **Problem:** NICE and the NHS list nicotine vapes among the most effective quit aids. NICE advises people to stop vaping when they are sure they will not go back to smoking. A user who vapes to stay off cigarettes, told to stop both on one day, has a real path back to tobacco. For a pregnant woman, the NHS says a vape is much safer than smoking if it keeps her off cigarettes.
- **Source:** [NHS] [NICE NG209].
- **Rewrite, new question when "Vapes" is the only tick on 0.1b:**

> Did you switch from cigarettes to a vape? Yes / No

- **Rewrite, line after "Yes":**

> Good move. A vape is far less harmful than a cigarette [NHS].
> Stop the vape when you feel sure you won't go back to smoking [NICE NG209].
> One rule for the hard days: never pick up a cigarette to get off the vape.

- **Rewrite, 2.2a lie 8 truth:**

> A vape is far less harmful than a cigarette. But it still keeps you hooked on nicotine. Use it as a step out of smoking. Then stop it too.

- **Rewrite, add to the pregnancy line for users who ticked vapes:**

> Is a vape the only thing keeping you off cigarettes? Stay on the vape and tell your midwife. It is far safer than smoking [NHS].

### S9. One "pregnant" flag for three different groups

- **Screens:** every pregnancy line, 0.4b `pregnant` body, D.1 pregnancy reply ("the best step for you and your baby").
- **Problem:** Earlier reviews raised the wording. The clinical harm is new: a woman who is trying to conceive, perhaps after a loss or years of trying, is told "You're pregnant" and reads about "your baby" and miscarriage. A breastfeeding mother reads the same. This is false and hurtful. The NRT detail also differs by group.
- **Source:** [NHS].
- **Rewrite, three flags from one follow-up question ("Which one? Pregnant / Trying for a baby / Breastfeeding"):**

> Pregnant: You're pregnant, so please don't smoke. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

> Trying for a baby: You're trying for a baby, so the best time to stop is now. Please don't smoke. A doctor or pharmacist helps you choose a quit medicine [NHS].

> Breastfeeding: You're breastfeeding. Keep feeding your baby, and please don't smoke. Never smoke near your baby. Nicotine replacement is an option with your doctor's advice [NHS].

- **Rewrite, 0.4b `pregnant` body, first paragraph:**

> Smoking while pregnant harms you and your baby. It raises the risk of stillbirth, early birth, a baby born too small and cot death [NHS].

- **Add for the pregnant flag in 0.4c and 6.3b:**

> Using a patch? Wear it for no more than 16 hours a day. Take it off at bedtime. Skip liquorice flavours [NHS].

- "Miscarriage" is not on the NHS page I read today. Keep it only with its own source.

### S10. Mood is screened once, before quitting, and never again

- **Screens:** 0.3b, daily check-in, 7.7.
- **Problem:** The risk window for low mood is weeks 1 to 4 after the stop, most of all in people with past depression. The MHRA warns that stopping smoking, with or without medicine, may bring on psychiatric symptoms or worsen an existing condition. After Day 7, the only mood signal is "How are you today? Great / OK / Hard". D.7 runs on Days 1 to 7 only. The next structured look is week 4 (O8).
- **Source:** [MHRA 2009] [NICE NG209] [Kroenke 2003].
- **Rewrite, repeat the two mood questions on Day 14 and Day 28 after the stop, with this intro:**

> Two quick mood questions. You answered them on Day 0. Let's see how you are now.

- **Rewrite, mood card top lines after the stop (total of 3 or more, or 2 points higher than Day 0):**

> Low mood in the first weeks is often withdrawal. For most people it lifts [NHS].
> Low mood on most days for 2 weeks needs a doctor.
> Had depression before? See your doctor this week. Don't wait.

- **Rule:** check-in "Hard" on 5 of 7 days opens D.7.
- **Rewrite, add to the quit-medicine side-effect line (Emergency screen, "Not an emergency"):**

> On a quit tablet, and your mood drops or you feel agitated? Stop the tablet and call your doctor the same day [BNF].

### S11. PHQ-2 wording and what happens after a positive screen

- **Screen:** 0.3b.
- **Lines:** "little interest or joy", "felt down, sad or hopeless", "On some days".
- **Problem:** The cut-off of 3 is the validated one, and it is the right choice [Kroenke 2003]. The item wording and answer labels have been changed, which weakens the claim to validity. The standard items say "pleasure" and "depressed", and the labels are "Several days" and "More than half the days". Also: "Your answers show your mood has been low for a while" overstates a 2-item screen. And a positive screen leads to a card with a passive link, where standard practice is to ask about suicide directly. Asking does not raise risk [NICE NG225]. D.7 already asks well. Reuse it here.
- **Rewrite, questions (use the official translation in each launch language):**

> In the last 2 weeks, how often have you had little interest or pleasure in doing things?
> In the last 2 weeks, how often have you felt down, depressed or hopeless?
> Not at all / Several days / More than half the days / Nearly every day

- **Rewrite, mood card first paragraph:**

> Thank you for answering. Your answers point to low mood in the last 2 weeks. This is a quick check, not a diagnosis.

- **Add, one question before the mood card (same text as D.7):**

> In the last two weeks, have you had thoughts you'd be better off dead, or of hurting yourself? Yes / No / I'd rather not say

- **Small fix:** the button "See my result" shows no result to users who score under 3. Change it to "Next".

### S12. The route to the crisis card is hidden behind a physical-health label

- **Screens:** 7.7, 6.3, 7.7b, SOS screen, "I feel unwell".
- **Line:** "Thoughts of hurting yourself? Tap SOS, then 'I feel unwell'."
- **Problem:** A person in crisis must remember a two-step path through a button about feeling unwell. The words "hurting yourself" also miss people who think of ending their life and do not see it as "hurting". The card itself follows safe-messaging practice: no method, no detail, hope, human contact, means safety, alcohol advice. Keep it. Fix the route and four details.
- **Source:** [NICE NG225] [WHO 2014].
- **Rewrite, every place the two-step line appears:**

> Thoughts of hurting yourself or ending your life? Tap "Get support now".

  with a button "Get support now" on the same screen, opening the crisis card.

- **Rewrite, SOS screen, second fixed button under "I feel unwell":**

> I need to talk to someone now

- **Crisis card fixes:**
  1. Hide "Call my emergency contact" when no contact is saved. Do not show empty brackets.
  2. Add a button for people who are not able to speak on the phone: "Text or chat instead", where the country has such a service.
  3. Say who is told. If no alert is sent: "Opening this page tells nobody. You choose who to call." If the lead counsellor is alerted: "Your coach's team sees you opened this page. They will message you."
  4. "Trained to help, day or night" is true only for a 24-hour line. Check each country.
- **Coach reply on self-harm:** "I'm letting our lead counsellor know" is a promise. It needs a staffed rota behind it, or it must go.

### S13. "I feel unwell" triage is missing an exit and hides the stroke signs

- **Screen:** Emergency, entry point.
- **Line:** "Do you have chest pain, trouble breathing, signs of a stroke, or a fit?" with buttons Yes / No, I have a craving / I'm having thoughts of hurting myself.
- **Problem:** A user who feels faint, sick from a tablet, or has a swollen face has no button. "No, I have a craving" is the only "No", so an unwell person without a craving is sent to a craving script. Most people do not know the signs of a stroke until the next screen. Severe allergy to a quit medicine (swelling of lips, tongue or throat) is rare and time-critical, and it is absent.
- **Source:** [NHS] (stroke signs). Allergy: [BNF], from the literature, advisor to confirm.
- **Rewrite:**

> Do you have any of these right now?
> Chest pain or tightness.
> Trouble breathing.
> A drooping face, a weak arm or slurred speech.
> A fit.
> Swelling of your lips, tongue or throat.

> Buttons: Yes, right now / No, it's a craving / I feel unwell in another way / I have thoughts of hurting myself or ending my life

- "I feel unwell in another way" opens the "Not an emergency, but unwell" section, which today has no clear entry.

### S14. 998 as the default emergency number outside the UAE

- **Screens:** every [local emergency number].
- **Problem:** 998 is the UAE ambulance line. In a country where the app has no number, a person with chest pain is shown a number which does not connect. This is an owner decision I am asking to be reopened on safety grounds.
- **Rewrite, when the country has no verified number:**

> Call your local emergency number now.

  The button opens the phone's own emergency dialler. Print "998" only for users in the UAE.

### S15. After a slip, "Redo Day 6 and Day 7" leaves a gap with no instruction to stay stopped

- **Screens:** Slip 5 reply, 6.1 redo voice-over, Script 5B ("Tomorrow, I redo Day 6 and Day 7 if I want a fresh start").
- **Problem:** Day 7 reopens at least 12 hours after Day 6. Nothing says "do not smoke in between". A lapse is the moment a clear rule matters most. The slip flow also never tells a user on a patch to keep it on. Many people take the patch off after one cigarette, and the slip turns into a relapse.
- **Source:** [Kenford 1994] (already cited). "Keep using NRT after a slip": [NCSCT], from the literature, advisor to confirm.
- **Rewrite, Slip 5 reply after "Redo Day 6 and Day 7":**

> Good plan. Day 6 is open now. You stay stopped while you redo them. No cigarette and no vape between now and Day 7.

- **Rewrite, new line on Slip 1 for users with a quit medicine:**

> Using a patch, gum or a tablet? Keep using it. One slip is no reason to stop your medicine.

- **Slip 4:** the big line "Days free: 0" is the first thing the eye lands on. It feeds the all-or-nothing thought the flow is trying to defuse. Put the total first.

> Big line 1: Free days so far: [total free days]
> Big line 2: Your new run starts now.

### S16. Absolute reassurance

- **Screens:** 0.3 intro ("Stopping nicotine is safe for everyone."), 0.4b Q3 ("Stopping smoking is safe for you"), 0.4b body ("Stopping nicotine is safe for you.").
- **Problem:** True of withdrawal. Not true without a dose check for S1 medicines, and not a promise anyone should make to a person with bipolar disorder or schizophrenia. The right frame: stopping is the best step, and a few people need a check alongside it. People with serious mental illness are also told nothing about medicines working for them, though the large EAGLES trial found no significant rise in serious psychiatric side effects with varenicline or bupropion against placebo or patch [Anthenelli 2016], from the literature, advisor to confirm.
- **Rewrite, 0.3 intro:**

> Now 6 yes or no questions. Stopping is the best step for your health. A few people need a doctor to check a medicine first. These questions find out. Please answer honestly.

- **Rewrite, 0.4b Q3 line:**

> Stopping smoking is good for your mind as well as your body. On average, people feel calmer some weeks after they stop [Cochrane 2021].
> Tell your mental health team your stop day before Day 7. Some medicine doses need to come down when the smoke stops [NICE NG209].
> Quit medicines work for you too. Ask about them.

- **Rewrite, 0.4b body, second paragraph:**

> Stopping is the best step for you. Withdrawal is not dangerous [NHS]. A doctor or pharmacist helps you pick the right quit medicine and checks your other medicines.

### S17. 4-7-8 breathing for people with lung or heart disease, or in pregnancy

- **Screens:** 6.2, 6.1 scene 7, 7.3 scene 11, every script with the count.
- **Problem:** A 7-second breath hold is hard and unpleasant with COPD, asthma, heart failure or late pregnancy, and it brings on panic in some anxious people. The dizzy line only appears on second use. The skill has no trial evidence in smoking, so there is nothing to lose by offering a gentler form.
- **Rewrite, add to the 6.2 intro on first use:**

> Lung or heart problems, or pregnant? Skip the hold. Breathe in for 4 and out for 6.
> Feel dizzy? Stop and breathe normally.

### S18. Mental health history is asked too narrowly, and eating disorders are missed

- **Screen:** 0.3 Q3.
- **Line:** "Do you have a serious mental illness, like schizophrenia, bipolar disorder or severe depression?"
- **Problem:** A person with past depression, now well, answers "No" and gets no mood advice, though they carry the highest risk of a low spell after stopping. A person with an eating disorder is not asked, though weight gain after stopping (A1) is a relapse trigger for the eating disorder and bupropion is contraindicated.
- **Source:** [MHRA 2009] [BNF].
- **Rewrite, Q3:**

> Has a doctor ever treated you for a mental health condition? For example depression, bipolar disorder, schizophrenia or an eating disorder.

- This sends more users to 0.4b. The advisor decides if a lighter card is right for past, resolved conditions.

---

## 3. Accuracy findings

### A1. Weight gain is understated, and a true worry is filed as a "lie"

- **Screen:** 2.2a lie 10. **Line:** "Some people put on weight. Regular meals, water and walks help."
- **Problem:** Most quitters gain. The mean is 4.67 kg at 12 months. 16% lose weight and 13% gain more than 10 kg [Aubin 2012]. "Some" is false reassurance. The craving's statement is true, so calling it a lie costs trust. The lie is the conclusion ("so keep smoking").
- **Rewrite:**

> The craving says: "You'll put on weight, so keep smoking."
> The truth: Most people gain some weight, about 4 to 5 kg in the first year [Aubin 2012]. Some gain none. Smoking harms your body far more than these kilos [NHS]. Meals at set times, water and walks help.

### A2. "Nicotine helps me focus: False" is not fully true

- **Screens:** 2.1 Myth 2, 2.2a lie 5, Script 1C. **Line:** "The next puff brings you back to normal, so it feels like a boost."
- **Problem:** Nicotine gives a small, real, short lift in attention even in people who are not in withdrawal [Heishman 2010], from the literature, advisor to confirm. Users with ADHD or schizophrenia feel this most. A flat "False" will not match what they notice.
- **Rewrite, both replies, first sentences:**

> Mostly false. Nicotine gives a small, short lift in focus [Heishman 2010]. But most of what you feel is the end of withdrawal [NHS]. A few weeks after you stop, your focus settles without it.

- **Add to the doctor card:** "Still finding it hard to focus a month after stopping? Tell a doctor."

### A3. "Each wave you ride makes the next one smaller"

- **Screens:** 6.1 scene 10, daily check-in reply ("A few"), Script 3C ("Each time like this one makes the next one easier").
- **Problem:** The exercises review removed this claim from O1.3 as unsourced. It is still in the main file. Cravings fall on average. They do not fall in a straight line. A strong one in week 3 does not mean failure.
- **Rewrite, 6.1 scene 10:**

> Here's what happens over time. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. Over the weeks, the waves come less often. Some days, a big one still shows up. It passes like the rest.

- **Rewrite, check-in reply:** "A few cravings are normal. You rode them. Nice work."

### A4. "Cravings fade" needs its honest second half

- **Screens:** 2.2a lie 6, Script 1E ("Cravings are rare these days"), 7.7.
- **Problem:** The NHS page says some people feel symptoms for a few months. Occasional cravings set off by a place or a mood go on for longer. Script 1E states "rare" as fact in the user's own voice at day 90.
- **Rewrite, lie 6 truth:**

> Cravings get weaker and come less often. On average, withdrawal lasts 3 to 4 weeks. Some people still get a craving now and then for months [NHS]. It is normal, and each one passes.

- **Rewrite, Script 1E:** "Cravings come less often now. So when one comes, it feels like a surprise."

### A5. The 1-year heart claim uses a 1990 source and a broader term than today's sources

- **Screens:** 3.1 scene 6, 3.2 card 4, timeline 1-year card. **Line:** "Your risk of heart disease is about half a smoker's [US Surgeon General 1990]."
- **Problem:** The NHS says the risk of heart attack halves at 1 year. The CDC, from the 2020 report, says heart attack risk drops sharply at 1 to 2 years and added coronary heart disease risk halves at 3 to 6 years.
- **Rewrite:** "Your risk of a heart attack is about half a smoker's [NHS]."

### A6. "Three days after you stop, breathing feels easier"

- **Screens:** 3.1 scene 4, timeline 72-hour card, Script 1A and Final Script ("My breathing is getting easier. My taste and smell are coming back.").
- **Problem:** The NHS says breathing "may feel easier". Many people cough more in the first weeks as the airways clear. The Day 7 script has the user say "my breathing is getting easier" minutes after the last cigarette.
- **Rewrite, scene 4 and card:** "After 3 days, breathing often feels easier [NHS]. Some people cough more for a while. It is your lungs clearing."
- **Rewrite, Script 1A (re-record):** "My body is healing every day. Each day without smoke helps my lungs and my heart."

### A7. "Your body starts to heal within 20 minutes"

- **Screens:** 7.6, 3.2 card 1, 3.1 scene 6.
- **Problem:** The 20-minute change is the pulse settling as nicotine wears off. It happens after every cigarette. A smoker who thinks about it sees the spin. The 8-hour carbon monoxide fact is the first true healing step.
- **Rewrite, 7.6:** "You are a non-smoker. In 20 minutes, your pulse starts to settle. In 8 hours, the carbon monoxide in your blood halves [NHS]."

### A8. Bupropion should be named

- **Screens:** 0.4c, 6.3b, doctor card, 0.4b Q4.
- **Problem:** Bupropion is a licensed option in NG209 (less likely to work than varenicline). Doctors in many launch countries still prescribe it. It is the main reason the Q4 fit line exists, and it is contraindicated with a history of fits or an eating disorder and needs care in bipolar disorder [BNF], from the literature, advisor to confirm. Naming it lets the user have the right talk with the prescriber.
- **Rewrite, add to the medicine list:**

> Bupropion: a tablet from a doctor. It helps less than varenicline [NICE NG209]. It is not for people who have had a fit, or who have an eating disorder [BNF].

- **Rewrite, 0.4b Q4 line:**

> You told us about a fit. Bupropion is not for you. Varenicline needs care [BNF]. Nicotine replacement is the usual choice. Ask your doctor or pharmacist.

### A9. Low dependence score: false comfort and no medicine

- **Screen:** 0.2 reply, score 0 to 2. **Line:** "The pull of nicotine on your body is on the low side. Stopping now keeps it low."
- **Problem:** Light smokers also relapse. NICE offers medicine to every adult who smokes. The index is not validated for vapes or shisha (already on the facts list), so a daily vaper who counts "pick-ups" lands here often.
- **Rewrite:**

> Thank you. Your answers point to a lighter pull from nicotine. Stopping is still hard for many people in your place. A quit medicine helps you too [NICE NG209]. We show you the options in a moment.

### A10. Common early symptoms are missing from "what to expect"

- **Screen:** 7.7.
- **Problem:** More coughing, mouth ulcers, constipation and light-headedness are common in the first weeks [Ussher 2003], from the literature, advisor to confirm. Users who are not warned read them as "stopping is making me ill".
- **Rewrite, add:**

> Some people also cough more, get mouth ulcers or feel bunged up for a few weeks. It is common, and it passes. See a pharmacist if it bothers you.

### A11. Caffeine belongs in the first-week card, not only in the sleep card

- **Screen:** 7.7.
- **Problem:** Caffeine levels rise after stopping. Too much caffeine feels like withdrawal: jittery, anxious, awake. The fix is simple and the fact is already sourced.
- **Rewrite, add to "What helps":**

> Halve your coffee, tea and energy drinks this week. After you stop, the same cup feels stronger [Benowitz 1989].

### A12. Alcohol in the first two weeks

- **Screen:** 7.8 Tonight, 7.7.
- **Problem:** Alcohol is one of the best-documented settings for a first slip [Shiffman 1996]. The app covers it in a trigger script and an event planner. The first night has no line on it.
- **Rewrite, add to 7.8:**

> Skip alcohol tonight. If you drink, plan the first 2 weeks without it, or with less. A drink makes a slip far more likely [Shiffman 1996].

### A13. Cannabis with tobacco

- **Screen:** 0.4b Q6 line.
- **Problem:** The line is kind and vague. A joint rolled with tobacco restarts nicotine dependence. Users do not count it as smoking.
- **Rewrite:**

> Tell your doctor about every drug you use, so they help you plan. A joint with tobacco in it counts as smoking. If you mix the two, plan to stop both on Day 7.

### A14. "Most cravings pass within a few minutes [NHS]"

- **Screens:** exercises 5.3c, facts 18.
- **Problem:** The NHS withdrawal page I read today gives no length for a craving. The claim is widely made and likely sound. It needs the exact page, or a different tag.
- **Action:** advisor to supply the page (NHS "triggers and cravings" or NCI smokefree.gov), or change to: "A craving rises, peaks and fades. Waiting 10 minutes gets you past most of them."

### A15. A craving is called "an old habit" only

- **Screens:** 6.1 scene 2 ("It's a sign of an old habit fading"), Script 1A ("It comes from an old habit. It is not a need.").
- **Problem:** In the first weeks, cravings are also withdrawal: a body adapting to no nicotine. Calling it habit alone tells a struggling user it is "all in the head" and undersells medicine.
- **Rewrite, 6.1 scene 2 last sentence:** "It's a sign your brain is getting used to life without nicotine."

### A16. The Kenford figure and the slip flow pull against each other

- **Screens:** 2.2a lie 2 and lie 7.
- **Problem:** Lie 2 says most people who smoked in week 2 were smoking 6 months later. Lie 7 says one slip is not a failure. A user who slips remembers the first. The figure belongs before the first puff, as a reason for a firm rule. It should never appear after a slip.
- **Rewrite, lie 2 truth:**

> One often leads to the next. In one study, most people who smoked in their second week were smoking again 6 months later [Kenford et al. 1994]. So the rule is simple: not one puff.

- **Rewrite, lie 7 truth:**

> One slip is not the end. What you do in the next hour matters most. Throw the rest away and start again now [CDC].

- **Dev:** hide lie 2 from the Tools deck for 7 days after a logged slip.

### A17. "You keep all of it. Only the nicotine goes."

- **Screen:** 2.1 Myth 3.
- **Problem:** This is the "you lose nothing" promise. Day 2's video is more honest ("We won't pretend it gives you nothing"). People do miss it at first: the ritual, the relief, the excuse to step out. Naming the loss prepares them for it.
- **Rewrite, reply if False:**

> Right. The break is the good part. The fresh air, the pause, the chat. You keep all three. You'll miss the cigarette at first. It is normal, and the missing fades.

### A18. Under-18 reply

- **Screen:** 0.0a.
- **Problem:** The reply is safe. It leaves out the one useful fact: help exists for teenagers. NICE allows NRT from age 12 with support.
- **Rewrite:**

> Sorry, LastPuff is for adults 18 and over. Worried about smoking or vaping? Please talk to a doctor, a pharmacist, a school nurse or an adult you trust. They have help for your age [NICE NG209].

### A19. "Stopping smoking does not make mood worse over time"

- **Screen:** 0.3b mood card.
- **Problem:** True on average [Cochrane 2021]. Stated as a rule to a person who has screened positive for low mood. The MHRA says individuals do get worse. Pair the average with a plan.
- **Rewrite:**

> Here is some good news. On average, mood gets better after people stop smoking, not worse [Cochrane 2021]. If yours gets worse, tell a doctor soon.

### A20. Day 7 scene 6: "For most people, nothing big happens"

- **Screen:** 7.3 scene 6.
- **Problem:** Unsourced. For a user doing Day 7 as the first cigarette of the morning, relief is strong and obvious. The line then reads as false at the key moment.
- **Rewrite:**

> Wait a moment. Notice what changes. (pause 5s) A small buzz. A dry mouth. Some relief, if you waited a while for this one. The relief is the dip ending. No problem solved. Whatever you felt, notice it. The promise was always bigger than the puff.

- **Add to 7.1:** "Do this lesson after your first cigarette of the day, not as your first."

### A21. "Those minutes are not gone for good. They're waiting for you."

- **Screen:** 4.3 scene 5.
- **Problem:** Past minutes are gone. The line is comforting and untrue.
- **Rewrite:** "Here is the good news. The next minutes are all yours."

### A22. "Fighting doesn't work. Most people try to fight a craving."

- **Screen:** 6.1 scene 5.
- **Problem:** No source. The idea is supported: pushing smoking thoughts away led to more smoking later [Erskine 2010], from the literature, advisor to confirm.
- **Action:** add the tag, and change "Most people" to "Many people".

### A23. Cytisine age range and the medicine list for older users

- **Screens:** 0.4c, 6.3b.
- **Problem:** NG209 does not offer cytisinicline under 18 or from age 66. The app holds date of birth.
- **Rewrite, line for users aged 66 or over:** "Cytisine is not licensed for your age group. Ask about the other options [NICE NG209]."

### A24. Day 6 video leaves medicine out of the craving toolkit

- **Screen:** 6.1 scene 8.
- **Problem:** The four tools are notice, breathe, move, remember. The most effective tool for an acute craving in a user who has it, fast-acting NRT, is absent.
- **Rewrite, add to scene 8 voice-over (variant for users with `medicines` = using or will_ask):** "Have gum, a lozenge or a spray? Use it now. It is what it's for."

### A25. Hunger and insulin, sleep and patches: verified, no change

Checked and sound: caffeine cut-off, 20-minute rule, no sleeping pills, patch off at night for dreams, "not dangerous" for withdrawal as a clinical statement, the chest pain triage in D.5, the fit first aid, shisha and midwakh facts, the cancer list, second-hand smoke, Hackshaw one-a-day, the 15-year and 10-year claims, the Cochrane mood finding as an average.

---

## 4. Video script and frame findings

Frames match the scripts and the art direction: flat drawings, no gore, grey for damage, burned-in captions line by line. Clinical points:

| # | Video | Finding | Change |
|---|---|---|---|
| V1 | 7.3 scene 5 (frame at 70 s) | The figure smokes with closed eyes and a content smile in warm sunlight. This pairs smoking with pleasure at the exact moment the script wants "calm and curious". | Neutral mouth, open eyes looking at the cigarette. Cooler light until scene 12. |
| V2 | 6.1 scene 11 (frame at 175 s) | The emergency card shows a red cross on white and nothing else. The four danger signs appear only as passing captions. A muted or deaf user sees one sign at a time. | Hold all signs and the number on screen as a list for the full 29 s. Also replace the red cross on white. It is a protected emblem in most countries. Use a white cross on green, or a phone icon. |
| V3 | All videos | Lit cigarettes with rising smoke appear in Day 1, Day 4 and Day 7. Smoking images set off cravings in people who have stopped. | Fine before Day 7. After Day 7, never replay these videos by default. On a redo after a slip, use the no-smoke set. |
| V4 | 7.3 no-smoke (frame at 30 s) | Dashed outlines of a cigarette and a vape. Low-cue and right for pregnancy and slips. | Keep. |
| V5 | 1.1 scene 9 | "On Day 7, you walk out." A guaranteed result. | "On Day 7, you take your first step out." |
| V6 | 1.1 scene 5 | Accurate and well pitched. The see-saw drawing matches the opponent-process account of dependence. | Keep. |
| V7 | 2.2 scene 10 | "Nicotine is not a friend." See S5. | "Smoking is not a friend." |
| V8 | 3.1 scene 12 | 7 million deaths is true and distant. Risk messages work when they are personal and paired with a way out. | Replace with: "Up to 2 in 3 people who keep smoking die from it [Banks 2015]. Stopping adds up to 10 years of life [US Surgeon General 2020]." First figure from the literature, advisor to confirm. On-screen: "Stopping adds up to 10 years". |
| V9 | 3.1 scene 4 and 6 | See A5 and A6. | As rewritten. |
| V10 | 4.3 scene 3 and 6 (frame at 40 s) | A parent with a cigarette beside a child at a goal. "No smell on your hands when your child hugs you." Guilt works on some parents and shames others, and users without children are left out. The script does say "not your fault". | Keep scene 3. In scene 6, change the line to: "No smell on your hands. No stepping away from people you love." |
| V11 | 4.3 scene 5 | See A21. | As rewritten. |
| V12 | 6.1 scene 2, 8, 10 | See A15, A24, A3. | As rewritten. |
| V13 | 6.1 scene 7, 7.3 scene 11 | Breath hold. See S17. | Add the on-screen line: "Hard to hold? Skip the hold." |
| V14 | 7.3 scene 6 | See A20. | As rewritten. |
| V15 | 7.3 scene 12 | "You have walked out of the trap." Strong identity line. It needs the rule which protects it. | Add before "Next, you make your promise": "From here, one rule. Not one puff." |
| V16 | 7.3 scene 9 | "Your body starts to heal from this minute." | Keep. It is the honest form of the 20-minute claim. |
| V17 | 1.1 scene 8 (frame at 150 s) | The crowd reads as six similar young adults. The script asks for young, old, a nurse, a builder, parents. | Redraw with visible age and dress range, including older adults and women in local dress. Seeing "people like me" is part of the message. |
| V18 | 7.5 scene 6 | "My breathing is getting easier. My taste and smell are coming back." Spoken on Day 7. See A6. | As rewritten. |

---

## 5. Stronger persuasion without deception

The owner wants maximum force. The strongest lever in the evidence is not wording. It is getting the user onto a first-line medicine at a full dose for 12 weeks, with support. Combined NRT, varenicline and cytisine roughly double quit rates. Under one third of smokers use any treatment [US Surgeon General 2020]. Spend the persuasion there first.

### P1. Persuade toward medicine with an active choice (not "Not now")

- **Technique:** active choice and commitment. Today 0.4c offers "Not now" as an easy exit.
- **Copy, 0.4c buttons:**

> Which one will you ask about?
> A patch plus gum or spray / A tablet from my doctor / I'll decide with my pharmacist / I'll try without for now

- **Copy, reply to "I'll try without for now":**

> It's your choice. Lots of people start this way. If the first week is hard, a medicine is one tap away in Tools.

- **Copy, Home card on Days 1 to 6 until done:**

> One job before Day 7: get your quit medicine. People who use one are about twice as likely to stop for good [Cochrane 2023].

### P2. The "not one puff" rule as a commitment device

- **Technique:** bright-line rule plus signed commitment. UK stop smoking services use it as standard [NCSCT], from the literature, advisor to confirm.
- **Copy, 7.4 promise, new last line:**

> Not one puff. Not at a wedding. Not after a bad day. Not one.

- **Copy, if-then on Day 5:**

> If I think "one won't hurt", then I say: "Not one puff."

### P3. Identity, used honestly

- **Technique:** identity change. The app already says "I am a non-smoker". Make the user author it.
- **Copy, new write-in on Day 6:**

> Finish this sentence in your own words: "I am someone who..."
> Examples: breathes easily. Keeps promises to my kids. Doesn't pay to feel normal.

- Show the answer on Home after Day 7 and in the SOS screen. A slip does not delete it. Slip script line: "One slip doesn't change who I've chosen to be" (already there, keep it).

### P4. Motivational interviewing: evoke, don't tell

- **Technique:** change talk. The rulers on Day 0 are right. Add a looking-forward question and a values question. Avoid the righting reflex in quiz replies.
- **Copy, new question on Day 4 after the calculator:**

> Picture yourself one year from today, smoke-free. What is the first thing you notice?

- **Copy, new question on Day 3 after 3.3:**

> What matters most to you in life? How does smoking fit with it?

- **Copy, quiz replies when the user taps "True" (replace "Most people think so, and..." openers):**

> It does feel true. Let's check it together.

- **Autonomy line for 1.3 card 2 and 7.1:**

> Nobody is able to make this choice for you. It is yours.

### P5. Self-efficacy from the user's own data and from people like them

- **Technique:** mastery and modelling. Confidence predicts quitting. The app collects proof and shows little of it.
- **Copy, Day 6 card built from the diary:**

> This week you already did hard things.
> You waited 10 minutes with an urge. It went from [before] to [after].
> You went [longest gap] hours without one while you slept.
> You know more than you did 6 days ago.

- **Copy, honest social proof for 1.1 scene 8 or 0.7:**

> In the US, more than 3 in 5 adults who ever smoked have stopped [US Surgeon General 2020]. People like you do this every day.

- **Stories tab:** match stories to the user's product and dependence band. A 30-a-day smoker believes a 30-a-day ex-smoker.

### P6. Cognitive restructuring: make the lies deck personal

- **Technique:** cognitive restructuring and defusion. 2.2a is good material used once.
- **Copy, new screen after 2.2a:**

> Which 3 lies does your craving tell most? Tick them.
> Now answer each one in your own words. Short is fine.

- The user's own answers show on the SOS screen in rotation. Own words persuade more than supplied words.
- **The honest "you lose nothing" line** (for 2.2a closing card):

> You give up one thing: the relief of a craving the last cigarette made. Everything else, you keep.

- **Wording for users with psychosis:** "It sounds like your own voice" is unhelpful for people who hear voices. Use: "It sounds like your own thought."

### P7. Repetition with retrieval, not replay

- **Technique:** spaced retrieval. Recalling an answer changes belief more than rereading it.
- **Copy, one-tap card at the start of Days 3 to 6 and in weeks 2 to 4:**

> Quick check. The craving says: "You deserve it." What's the truth?
> A reward leaves me better off / I need it to cope / One won't hurt

- **Copy, reply:** "Right. You've got this one."

### P8. Implementation intentions for the two gaps the app leaves

- **Technique:** if-then plans. The app has them for triggers. Add the first cigarette of the day and alcohol.
- **Copy:**

> If I wake up and want one, then I drink water and get in the shower.
> If I have a drink in my hand, then I hold it in my smoking hand.

### P9. Fear plus a way out, made personal

- **Technique:** risk messages work when the risk feels personal and the fix feels doable. Day 3 has the right two-part shape.
- **Copy, Day 3 scene 12 replacement:** see V8.
- **Copy, 3.3 reply, using the user's own worry:**

> You wrote: "[worry]". Here is what stopping does for it. [matched healing fact with source]

### P10. Commitment devices which cost nothing

- **Copy, Day 0 after 0.5:**

> Your stop day is [Day 7 date]. Add it to your calendar?

- **Copy, Day 3 "Tell one person"** (exists). Add a second, lighter ask on Day 6: "Ask [support name] to message you at [hardest time] tomorrow."
- **Money goal** (exists). Add on Day 7: "First week's savings: [money per week]. Move it to a savings pot today?"

### P11. What to keep out, however persuasive

| Line or tactic | Why it harms | Use instead |
|---|---|---|
| "Some people put on weight" | False reassurance (A1) | The real figure, and the trade |
| "Nicotine helps me focus: False" | Contradicts what users feel (A2) | "Mostly false", with the reason |
| "Each wave makes the next one smaller" | A bad week 3 then feels like failure (A3) | "Less often over the weeks" |
| "Cravings are rare these days" (Script 1E) | The user says a thing which may be untrue for them | "Cravings come less often now" |
| "Your body starts to heal within 20 minutes" | Spin a smoker sees through (A7) | The 8-hour carbon monoxide fact |
| "Days free: 0" as the big line | Feeds all-or-nothing thinking (S15) | Total first |
| "On Day 7, you walk out" / "After this, you are a non-smoker" (0.1) | A promise of outcome. Most attempts take more than one try | "On Day 7, you stop. We help you stay stopped." |
| "No smell on your hands when your child hugs you" | Shame for some parents (V10) | The reworded line |
| "Stopping nicotine is safe for everyone" | False for a named few (S1, S16) | "The best step. A few need a check." |
| "It's quiet in here. Often a good sign." (WhatsApp) | Silence in a quit group often means slips | "It's quiet in here. How is everyone? One word is fine." |
| The word "nicotine" as the villain | Scares users off NRT (S5) | "Smoking" or "cigarettes" as the villain |

One more ethical line: the stated aim is to change beliefs as strongly as possible. Every technique above does this by having the user test claims against their own experience and data. This is what makes it durable, and it is also what makes it honest. A belief the user checked for themselves survives week 3. A belief they were handed does not.

---

## 6. What needs real medical advisor sign-off

A registered doctor with addiction or stop-smoking experience, and a pharmacist for item 1, must sign these before launch. I am a persona reviewer, not a licensed sign-off.

1. **The named-medicine check (S1):** the list of medicines, the "about a week" wording, the same-day symptom list, and whether clozapine users need a hard stop card before 7.0. Add insulin and methadone if the pharmacist agrees.
2. **Recent heart attack or stroke (S2):** stop-now routing, and the NRT wording for unstable heart disease.
3. **Day 7 never locked:** I support it. The advisor must own the decision in writing, with S1 and S2 in place.
4. **The 6-day run-in as presented to users**, including the exact claim from Lindson-Hawley 2016 and Cochrane 2019, and whether to suggest a patch during Days 1 to 6. The Cochrane NRT review found a modest gain from a patch before the quit day. This is off-label in some countries.
5. **Vapes (S8):** the position on vapes as a quit aid in each launch country, including UAE rules, and the pregnancy vape line.
6. **Pregnancy, trying to conceive and breastfeeding (S9):** three lines, the risk list, the 16-hour patch line, and a source for "miscarriage".
7. **PHQ-2 (S11):** licensed wording and translations, the cut-off of 3, the direct suicide question on Day 0, repeat screens on Day 14 and Day 28, and the thresholds in D.7 and O8.
8. **Crisis pathway (S12):** a verified 24-hour crisis line for each country, the lead counsellor rota and response time, what the coach is allowed to promise, and the text or chat option.
9. **Emergency default (S14):** no number shown outside countries where it is verified.
10. **Medicine copy:** bupropion wording and contraindications (A8), 12-week NRT (S6), start timing (S7), cytisine age limits (A23), the side-effect and mood-change line (S10), and the Anthenelli 2016 statement for users with mental illness.
11. **Mental health question (S18):** the wider Q3 and how many users it sends to 0.4b.
12. **Every "from the literature, advisor to confirm" tag in this file:** Critchley 2003, Anthenelli 2016, Heishman 2010, Ussher 2003, Erskine 2010, Banks 2015, NCSCT "not a puff" and "keep NRT after a slip", BNF lines on bupropion and varenicline allergy.
13. **Weight (A1):** the Aubin figure and a line for users with an eating disorder.
14. **4-7-8 breathing (S17):** the no-hold variant for lung and heart disease and pregnancy.
15. Everything still open from the two earlier reviews.

---

## 7. Top 5 changes

1. **Ask which medicine, and say what to do (S1).** One follow-up question and three lines protect the users who face real harm from stopping without a dose check.
2. **Stop telling anyone to keep smoking when they should not (S2, S3, S4).** Recent heart attack or stroke goes to stop-now. A user who has gone without is told to stay stopped. Nobody buys a pack for Day 7.
3. **Make smoke the villain and medicine the hero (S5, S6, S7, P1).** Change "nicotine" to "smoking" in the promise and scripts. NRT at a full dose for 12 weeks. A movable Day 7 so tablets start on time. An active choice in place of "Not now".
4. **Watch mood after the stop, and make help one tap away (S10, S11, S12).** Repeat the mood screen on Day 14 and Day 28. Ask the suicide question directly. Put "Get support now" on the screen, not behind "I feel unwell".
5. **Replace every comforting half-truth with the full truth and a plan (A1 to A4, A6, A7, A17).** Weight, focus, craving course, breathing, the 20-minute claim, "you keep all of it". Honest lines hold in week 3. The others break there.
