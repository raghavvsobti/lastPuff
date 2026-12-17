# LastPuff: scope of work

LastPuff is a 7-day quit-smoking and quit-vaping app. It is the sister app of LastPuff and reuses its architecture. This file fixes what each screen does. The words on screen live in `content/full_scripts.md` and `content/exercises.md` (approved copy only).

## Owner decisions (17 Dec 2026)

- Main colour: slate blue. Red only for SOS and emergencies. Apricot only for wins.
- Default emergency number: 998 (UAE ambulance).
- LastPuff and LastPuff link to each other: yes, one card in Profile.
- Repo: `raghavvsobti/lastpuff`, everything on `main`.

## Program shape

| Day | Title | Belief it breaks | Lesson parts |
|---|---|---|---|
| 0 | Getting started | (set-up) | age, data, welcome, products, your smoking (3 q), safety (6 q), mood (PHQ-2), 0.4a or 0.4b, medicines card, your why, numbers, contact |
| 1 | Why do I smoke? | "Nicotine is my choice" | video The trap, triggers, read card, notice each puff task |
| 2 | Myths about nicotine | "It calms me", "It helps me focus", "It's my only break", "Vaping is harmless", "Quitting means willpower and misery" | 5-myth quiz, video What nicotine gives you |
| 3 | What smoke does to your body | (facts, then healing) | video Inside your body, 5 fact cards, worry write-in |
| 4 | Money and time | "It's cheap / it takes no time" | calculator, goal, video The lost minutes |
| 5 | Saying no | "I'll be left out" | read cards, 4 no lines, 3 situations (boss smoke break, shisha night, wedding or majlis) |
| 6 | Cravings, sleep and medicines | "I can't cope with cravings" | video Ride the wave, 4-7-8 breathing, sleep card, medicines card, record script |
| 7 | The last puff | (the ritual) | 7.0 checks, 7.1 get ready, 7.2 reasons, 7.3 video The last puff (or the no-smoke version), 7.4 promise, 7.5 Final Script, 7.6 celebration, 7.7 first week, 7.8 tonight |

Each day stays 20 to 30 minutes. The next day opens 12 hours after the last one is done.

## Day 0 structure (code keys stay the same as LastPuff where possible)

- **0.0a Age check.** Under 18: the app blocks and stores nothing.
- **0.0b Your data.** Tick box, then "I agree".
- **0.1 Welcome.**
- **0.1b What do you use?** Tick boxes: Cigarettes / Vapes or e-cigarettes / Heated tobacco (like IQOS) / Shisha / Midwakh or dokha / Rolling tobacco or cigars / None of these. "None of these" alone shows a "not for you" reply and a share button. The answer is stored as `products` and changes lesson lines marked "Line for vapers", "Line for shisha", "Line for midwakh".
- **0.2 Your smoking.** Three single-choice questions, stored as the 3-number answer tuple:
  1. Time to first use after waking. Options in score order 0 to 3: After 60 minutes / 31 to 60 minutes / 6 to 30 minutes / Within 5 minutes [Heaviness of Smoking Index, Heatherton 1989].
  2. Uses per day. Options in score order 0 to 3: 10 or fewer / 11 to 20 / 21 to 30 / 31 or more.
  3. Times tried to stop before (not scored): Never / Once / 2 to 4 times / 5 or more.
  Score = Q1 + Q2 (0 to 6). Bands 0 to 2, 3 to 4, 5 to 6. The band changes the reply only. A band of 5 to 6 adds a strong line about medicines. The score never blocks the app.
- **0.3 Safety check.** Six yes or no questions:
  1. Pregnant, trying to get pregnant, or breastfeeding (pregnancy flag).
  2. Heart disease, or a heart attack or stroke in the last 3 months.
  3. A serious mental illness (schizophrenia, bipolar disorder, severe depression).
  4. A fit (seizure) ever, or epilepsy.
  5. Medicine every day for a long-term condition (smoking changes how some work).
  6. Other drugs, like cannabis.
- **0.3b Your mood.** PHQ-2, mood card at 3 or more, crisis card link. Same as LastPuff.
- **0.4a Good news** (all No) or **0.4b Talk to a doctor first** (any Yes). Nicotine withdrawal is not dangerous, so 0.4b is about medicines and a check-up, not detox. Top lines per question. Pregnancy: stop now, no last puff, no-smoke Day 7.
- **Day 7 is never locked** for 0.4b users, because stopping smoking is the safest step for every one of them. 7.0 shows a reminder and "I have talked to a doctor or pharmacist" / "Not yet, go on". Medical advisor to confirm.
- **0.4c Medicines double your chances** (everyone). Names nicotine replacement (patch, gum, lozenge, spray), varenicline and cytisine. "Ask a doctor or pharmacist." Buttons: "I'll ask about it" / "I already use one" / "Not now". Stored as `medicines`.
- **0.5 Your why**, **0.6 Your numbers** (uses per day, money spent in a normal week, the hardest time of day, wake time, bed time), **0.6b emergency contact**, **0.7 Day 0 complete**.

## Pregnancy flag

One flag (`pregnant`), from safety Question 1. Every "keep smoking as normal" line is replaced with the pregnancy line. Day 7 always uses the no-smoke version. "Do it with a last puff" never shows.

## Day 7

- 7.0 Before you start: 3 yes or no checks. Q1 "Are you somewhere you're allowed to smoke, outside and away from children?" Q2 "Has a doctor or pharmacist given you a quit medicine?" (Yes: when to start it, not a no-smoke trigger). Q3 "Do you want to do Day 7 without a last puff?" (Yes: no-smoke version).
- 7.1 Get ready: one cigarette or one vape session only, a bag for everything you throw away.
- 7.3 The last puff: slow, attentive, notice each puff, then put it out and throw away every lighter, pack, pod, charger, device, shisha pipe and midwakh.
- No-smoke version for: pregnancy flag, a redo after a slip, or the user's choice.

## After Day 7

Daily check-in (Question 4: "Did you smoke or vape since your last check-in?"), slip flow (no "heavy days" danger branch), Progress (days free, money saved, cigarettes not smoked), healing timeline from 20 minutes to 15 years in time order, 13 badges, milestones, coach stub, WhatsApp groups, SOS script, scripts for coffee, after meals, stress, driving, drinking, breaks with colleagues.

## Safety design (nicotine is not alcohol)

- Withdrawal is not dangerous. Cravings, irritability, poor sleep, low mood, hunger and poor focus are normal and pass [NHS].
- The "I feel unwell" screen asks about chest pain, trouble breathing, a fit, or thoughts of self-harm. Chest pain or trouble breathing: Emergency screen. Self-harm: crisis card. "No, I have a craving": main script.
- Mood: PHQ-2 on Day 0, the crisis card, a mood line in the first week card.

## Sources

Allowed: WHO, NHS, NICE, NIH (NIDA, NCI), CDC, the US Surgeon General, Cochrane reviews, national clinical guidelines, peer-reviewed studies. Every health fact carries a tag. Every tag goes on the "Facts to check" list for the medical advisor.

## Writing rules

A 10-year-old understands every screen. Short sentences. Active voice. "You". No em dashes, semicolons or asterisks in the user text. No "not just X but also Y", no metaphors or clichés beyond the program's own images (the trap, the wave), no "in conclusion". Never use: can, may, just, that, very, really, literally, actually, certainly, probably, basically, could, maybe, delve, embark, craft, imagine, realm, unlock, discover, utilize, game-changer, revolutionize, brainwash. Honest persuasion only. Fear content only with true, sourced facts.

## Still open for the owner

Coach name, WhatsApp links, privacy policy URL, helplines per country (including UAE quit-smoking services), medical advisor sign-off.
