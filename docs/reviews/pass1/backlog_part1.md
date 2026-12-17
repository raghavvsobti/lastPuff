# Pass 1 backlog: part 1 (Day 0 to Day 3)

Copy for features which need engineering or an owner decision. None of it is in the content file.

## 1. Safety follow-up questions (psychiatrist S1, S2, S9, S11, S18)

**After "Yes" to safety Question 3 or 5**

> Do you take any of these? Tick all which fit.
> Clozapine / Olanzapine / Theophylline or aminophylline / Warfarin / Insulin / None of these / I'm not sure

> Reply if any of the first four: "Smoke makes your body clear [medicine] faster. When you stop, the level in your blood goes up within days [MHRA 2009]. Your dose often needs to come down. Tell your prescriber your stop day before Day 7, and again within a week of stopping. Do not change the dose on your own."

> Reply if "I'm not sure": "Show your medicine list to a pharmacist before Day 7. Ask: 'Does stopping smoking change any of these?'"

> Insulin (advisor to confirm): "You use insulin. Check your sugar more often in the first weeks after you stop. Ask your diabetes team."

**Split safety Question 2** so stable heart disease keeps the last-puff route and only a recent event sets `stop_now`:

> Question 2a: Do you have heart disease?
> Question 2b: Have you had a heart attack or a stroke in the last 3 months?

**Three pregnancy flags** from one follow-up ("Which one? Pregnant / Trying for a baby / Breastfeeding"):

> Pregnant: You're pregnant, so please don't smoke. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].
> Trying for a baby: You're trying for a baby, so the best time to stop is now. Please don't smoke. A doctor or pharmacist helps you choose a quit medicine [NHS].
> Breastfeeding: You're breastfeeding. Keep feeding your baby, and please don't smoke. Never smoke near your baby. Nicotine replacement is an option with your doctor's advice [NHS].

**Direct question before the mood card** (same text as D.7):

> In the last two weeks, have you had thoughts you'd be better off dead, or of hurting yourself? Yes / No / I'd rather not say

**Wider Question 3** (sends more users to 0.4b, advisor to decide):

> Has a doctor ever treated you for a mental health condition? For example depression, bipolar disorder, schizophrenia or an eating disorder.

## 2. Movable Day 7 (psychiatrist S7)

> 0.4c reply: "If your doctor picks a later stop day, tap 'Move my Day 7' in Profile. Their day comes first."

## 3. "What sent you back last time?" (smoker T2), new screen 0.2b

> Title: What sent you back last time?
> Body: No blame here. This is the most useful thing you know. Tick all which fit.
> Chips: One with friends, to test myself / A drink / A bad day / Shisha or midwakh "only" / Weight / I felt fine and thought one was safe / Someone at home smokes / I ran out of patches or gum / Other
> Second question: What is the longest you have stayed stopped? A few days / A few weeks / A few months / A year or more
> Reply: Saved. You stayed stopped for [longest quit]. So your body knows how. This week, we build a plan for "[last reason]". You see it again on Day 5.

Personal lie for 2.2a once this exists: "You're fine now. One is safe." Truth: "Last time, it was '[last reason]'. You know how this one ends."

## 4. Supporter mode (non-smoker T1 and section 5)

> 0.1b buttons after "None of these": I want to help someone stop / I stopped a short time ago / Close
> After "I want to help someone stop": "Your support helps them stop. Send them LastPuff, then read 5 ways to help."

The 5 supporter cards are drafted in `persona_non_smoker.md`, section 5.

## 5. Today's truth card and identity lines (psychologist E1, E5)

> Label: Yesterday's truth. [yesterday's line] Question: Did you see it in your own day? Options: Yes / A little / Not yet
> Reply if "Yes" or "A little": "You saw it with your own eyes. Keep watching."
> Reply if "Not yet": "Keep watching today. Your own day is the test."

Speak each day's truth as the last line of the day's video (adds about 4 s per video).

"Who you are today" lines for Days 1 to 3: "Today, I am a person who sees the trap." / "Today, I am a person who checks what a craving says." / "Today, I am a person who looks after my body."

## 6. Pick your craving's 3 lies (psychologist T19, psychiatrist P6)

> Question after the 2.2a deck: Which of these has your craving said to you this week? Tick up to 3.
> Reply: "Saved. These are your craving's most used lies. They show on your SOS screen, each with its truth."
> SOS line: Your craving's most used lie: [lie]. The truth: [truth].

Lie 12 with the user's own count, once the "how many did you enjoy?" stepper exists: "You counted this week. You enjoyed [enjoyed] of [total]. The rest ended a dip."

## 7. Vape track (vaper T14, T16, T25, V4 to V8)

- Vape-only Question 2 on 0.2: "How long does one pod or one disposable vape last you? More than a week / 4 to 7 days / 2 to 3 days / One day or less". Bands need the advisor.
- Vape-only myths for 2.1: "It's only flavoured water vapour." and "I'm not hooked. I vape because I like it." Full replies in `persona_vaper.md` T16.
- Extra 1.2 trigger options for vapers: As soon as I wake up / In bed / At my desk / With my phone in my hand / While I game or watch something / Whenever it is in reach.
- Vape cuts of the Day 1, Day 2 and Day 3 videos. Scene tables are in `persona_vaper.md` T17, T20 and V4. The Day 3 vape cut is about 154 s.
- Vape-only fact cards for 3.2: table in `persona_vaper.md` 3b.
- Play 3.1 scene 8 only for users who ticked vapes or heated tobacco, and scene 9 only for shisha or midwakh users (saves up to 47 s for everyone else).

## 8. Day 1 video additions (psychologist V2, V4, smoker V4)

> Pause after scene 6: "Think of your last one. (pause 3s) Did it make you feel good? Or did it make you feel normal again? (pause 3s)"

One shared "dip chart" (flat line marked Normal, a line which sags and comes back up to it) in Day 1 scene 6, Day 2 scene 10 (now in the script), Day 6 and Day 7. The line "A non-smoker sits at normal all day" needs [Parrott 1999] checked first.

## 9. Day 3 extras (psychiatrist P4, P9, smoker V7)

> New question after 3.3: What matters most to you in life? How does smoking fit with it?
> 3.3 reply matched to the worry: You wrote: "[worry]". Here is what stopping does for it. [matched healing fact with source]
> Lie 13 by age band from the date of birth: under 40 as written. Older bands need figures checked against [Jha 2013] first.

## 10. Owner decisions

- 0.0b says "Your coach sees your chats with them". Hide it until a coach exists.
- Privacy line above share buttons: "Your name and what you use stay private."
- Day 3 badge "I choose my body" (non-smoker asks for "I choose my health").
