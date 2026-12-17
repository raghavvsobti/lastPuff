# LastPuff: five-persona review and improvement plan

17 Dec 2026. Five reviewers went through every screen, script and video: a smoker, a non-smoker, a vape user, a psychiatrist and a psychologist. Their full reviews, with the quoted line and an exact rewrite for each finding, are next to this file:

| Persona | File | Findings |
|---|---|---|
| Smoker (38, pack a day, 4 failed tries) | `persona_smoker.md` | 39 text, 17 video |
| Non-smoker (partner, outsider) | `persona_non_smoker.md` | 39 text, 16 video |
| Vape user (26, vape-only) | `persona_vaper.md` | 37 text, 12 video, claim table |
| Psychiatrist | `persona_psychiatrist.md` | 18 safety, 25 accuracy, 11 persuasion |
| Psychologist | `persona_psychologist.md` | 38 text, 12 video, belief map |

## The verdict in one paragraph

The safety spine is right, and the app never lies. But it tells the user what is true and rarely lets them find it out. The psychologist scores belief change 6 out of 10. The vape user finishes Day 7 thinking "good app for smokers, and vaping is the safe one". The psychiatrist says: safe to build on, not yet safe to launch.

## On the goal ("brainwash")

All five agree on how to get the strongest belief change, and it is not more claims. It is the user's own evidence, repeated. A smoker who rates their own cigarette 3 out of 10 believes it. A smoker who reads "you don't enjoy it" argues back. So the plan keeps every fact true and sourced, and adds proof from the user's own life, daily repetition and a clear identity. One false or inflated line breaks trust in the rest: three reviewers named lines where this already happens.

## The 12 biggest problems

1. **The app concedes the benefit and never takes it back.** The Day 2 video ends with three feathers as gains. The user's own recorded SOS voice says nicotine gave "a few minutes of calm". Fix: "Nicotine gave me one thing. It ended the dip it made."
2. **"I lose nothing" is never said.** Lines like "It takes courage" and "nothing to give up yet" imply a sacrifice. Fix: add "I give up nothing I need" to the promise and scripts, and remove the sacrifice wording.
3. **"I enjoy it" is never addressed.** It is the belief smokers hold most. Fix: a sixth myth, a daily "how many did you enjoy?" count, and the count shown back on Day 7.
4. **Day 7 predicts the wrong feeling.** "For most people, nothing big happens" is wrong for a pack-a-day smoker, at the key minute. The puff brings relief. Fix: predict the relief and name it as the dip ending.
5. **Half-truths are filed as lies.** All five quiz answers are "False". "You'll put on weight" is called a lie, then admitted. Fix: say "half true", give the full truth and a plan (weight, focus, how long cravings last).
6. **Vape-only users get cigarette facts.** The carbon monoxide cards and the heart and cancer cards are not true for them. "Non-smoker" means nothing to them. Fix: a vape track for facts, timeline, numbers and Day 7, with "I don't smoke or vape" as the identity. Never overstate vaping harm.
7. **Three safety gaps (psychiatrist).** (a) Users on clozapine, olanzapine or theophylline need a dose check within days of stopping: the warning is soft and late. (b) A user with a heart attack or stroke in the last 3 months is told to keep smoking for 6 days. (c) A user who went a day without is nudged back to smoking. All three get fixed first.
8. **The app fights its own best tool.** Scripts make nicotine the villain, then ask users to take nicotine replacement. Tablets need to start before the quit day, and the 7-day pace leaves no time. Fix: smoke is the villain, nicotine replacement at a full dose for the full course, and "ask this week" from Day 0.
9. **Mood is checked once, before the quit.** Fix: repeat the mood check on Day 14 and Day 28, and put "Get support now" one tap away.
10. **The slip flow leads with "Days free: 0".** This is the moment people delete the app. Fix: lead with total free days, ask "Did it deliver?", bin the rest, sign again. Add a "never swap back to cigarettes" rule for ex-smokers who vape.
11. **The middle of the week drops the core idea.** Days 3 and 4 are fear and cost, which is the willpower model. Day 3's video is 5 min 23 s and loses the smoker. Fix: a "Today's truth" line at the start and end of every day, and a shorter Day 3 led by healing.
12. **The videos are still pictures with a computer voice.** The drawing fills a quarter of the frame. One cloned man plays every role. Named bugs: the Day 1 trap is baited with a cigarette (the script says cheese), Day 7's puff frame looks like a cigarette advert, the breathing circle does not move, one scene renders empty.

## Smaller things worth fixing

- Praise inflation: "Well done", "Great" and "being honest" about a dozen times each. Replies should give information.
- Day 0 is 11 steps before one idea. The emergency contact and mood questions give no reason.
- Day 5 is too hopeful: "I've stopped, and I feel great", "Smile when you say it". Missing: friends who tease "Again?".
- "Whether you smoke or not" appears 7 times and confuses. Use "It falls on its own. I don't have to smoke to end it."
- Day 7 tells users to bin vapes: a battery fire risk. Say "take it to a battery or e-waste bin".
- Screen 0.1b is a dead end for a non-smoker who wants to help someone.
- Coach, stories and group lines promise people who do not exist yet.
- Bugs: task cards show `[support name]` style placeholders, the timeline says "In 1 hours", Home says "about 10 min" where Welcome says "20 to 30 minutes", the lesson list shows internal numbers like "2.0".

## Where reviewers disagreed, and the call

| Question | Views | Decision |
|---|---|---|
| "You lose nothing" | Psychologist: say it often. Psychiatrist: absolutes break in week 3. | "I give up nothing I need." True, and still strong. |
| "Free of nicotine" identity | Vaper: wants it. Psychiatrist: wrong for users on nicotine replacement. | "I don't smoke or vape." |
| Emergency signs inside the Day 6 craving video | Psychologist and smoker: move them, they prime fear. Psychiatrist: keep the content. | Keep the content, move it to the end of Day 6 as its own short card. |
| Day 7 never locked | All agree: keep it unlocked. | No change. |

## What happens now (pass 1, started)

Parallel agents are applying the fixes, each on its own part of the copy:

1. Days 0 to 3: safety fixes 7a to 7c, half-truths, the "I enjoy it" myth, more craving lies, a shorter Day 3 script, vape lines.
2. Days 4 to 7: the Day 7 feeling fix, "nothing I need", the promise, Day 5 realism, medicines as the hero, safe disposal.
3. After Day 7, scripts and pushes: the SOS script fix, slip flow order, vape-true timeline cards, mood re-check, praise trimmed.
4. Exercises: task wording, "how many did you enjoy?", no nudge back to smoking.
5. Videos: bigger drawings, movement, varied people, the named bugs.
6. App bugs from the list above.

Then an independent reviewer checks every changed line, I wire the changes into the app, render the videos again, run the tests and the emulator smoke test, and send a new APK.

## Needs your decision (not started)

- **A recorded human voice and produced animation.** Every reviewer named the computer voice. This needs a voice actor or a paid voice service.
- **A movable Day 7**, so tablets like varenicline start on time. It changes the 7-day promise.
- **A supporter mode** for partners and parents (5 cards are drafted in `persona_non_smoker.md`).
- **Build the unbuilt exercises.** First: the Day 2 puff test with its rating screen, then the 10-minute timer. The psychologist ranks these as the biggest gain of all.
- **Recycling rules per country** for vapes, and AED as the example currency.
- **A real medical advisor.** The psychiatrist review lists what needs sign-off in its section 6. New facts added in this pass are tagged and listed for them.
