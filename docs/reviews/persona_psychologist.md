# LastPuff review: clinical and health psychologist persona

Reviewer stance: behaviour change and smoking cessation (CBT, motivational interviewing, relapse prevention, ACT, habit science, Allen Carr style belief change). Target: by the end of Day 7 the user believes "I am a non-smoker and I lose nothing by stopping", as far as honest persuasion reaches.

Read in full: `content/full_scripts.md`, `content/exercises.md`, `docs/SCOPE.md`, `docs/CONTENT.md`. Read in part: `content/exercises_integration.md` (flow table and data reuse), `scripts/video/scenes.py`, `src/screens/lesson/task-step.tsx`. Looked at: 23 frames from 7 of the 8 videos in `assets/videos/` (not the no-smoke Day 7 file), 6 emulator screenshots in `/tmp/smoke3/screens/`.

Not done: I did not watch any video end to end or listen to the audio. Comments on voice and pacing come from the scene tables, the frame samples and `docs/VIDEOS.md`. I did not run the app.

How to read the proposed copy: every block marked with `>` is proposed user-facing text and follows the writing rules (I ran a banned-word check on those lines). Any new health claim carries a source tag and needs the medical advisor before it ships.

---

## 1. Overall verdict

**As built: 6 out of 10 for belief change. On paper, with the approved exercises built: 8 out of 10.**

The clinical skeleton is right. The trap model (withdrawal relief is not pleasure) is explained early and well. Tone is warm, non-shaming and autonomy-friendly. Safety, medicines and slip compassion are handled better than in most quit apps. The craving scripts are first person, present tense and use if-then plans.

The main weakness is one pattern, repeated: **the app tells the user what is true, and rarely lets the user find it out.** The parts which turn an argument into an experience (prediction, attentive smoking, rating, seeing your own result on Day 7) are approved but not built. So today the persuasion is a well-written lecture plus a ritual.

Five structural problems:

1. **"Nothing is given up" is the goal, and the copy almost never says it.** I found one clear statement ("You keep the break. Only the nicotine goes.", Myth 3). Against it, several lines imply a sacrifice: "There is nothing to give up yet" (1.1), "It takes courage" (0.1), "Willpower is not the only way" (0.4c, Myth 5), "It's a strong choice" (7.1), "your reasons are stronger" (6.1).
2. **The app concedes a benefit and never takes it back.** The Day 2 video ends with three feathers still counted as gains. Script 1A, which the user records and hears at every SOS, says "A short lift. A few minutes of calm." A user in a craving hears their own voice confirm nicotine gives calm.
3. **The core reframe is taught on Days 1 and 2, then goes quiet for Days 3, 4 and 5.** There is no spaced repetition. Day 3 (harm) and Day 4 (cost) are reasons to stop, which is the willpower model. Reasons do not remove the wish to smoke.
4. **Three false beliefs are never tested: "I enjoy it", "it's who I am", "I'll gain weight".** The first is the one most smokers give first.
5. **Days 6 and 7 prime suffering.** Day 6 is cravings, bad sleep, medicines and emergency signs. Minutes after "You did it", screen 7.7 lists grumpy, restless, hungry, low, self-harm and stroke. Expectation shapes withdrawal. The safety content must stay. Its order and framing should change.

One implementation risk found while reading code: `TaskCard` in `src/screens/lesson/task-step.tsx` renders task text without `fill()`. The Day 3, 4, 6 and 7 tasks contain `[support name]`, `[place]` and `[morning thing]`, which come from screens not built yet. From the code, these appear to show as literal bracket text. I did not confirm on a device. Either way, the Day 3, 4 and 5 tasks ask the user to act on data the app never collected, so three of the seven real-life experiments do not work today.

### Score per day (persuasive strength, as built)

| Day | Score | What works | What holds it back |
|:--|:--|:--|:--|
| 0 | 5 | Warm, safe, collects reasons | No belief baseline, no readiness rulers, "courage" frames a sacrifice, strong-pull users leave with lower confidence |
| 1 | 7 | Best day. Trap model is clear, no blame, "notice each puff" starts self-observation | All assertion in the video. The 10-minute wait has no timer and no rating, so "it fades on its own" stays a claim |
| 2 | 6 | Names 5 beliefs and 10 lies, fair tone | 26 propositions in one sitting, zero experience. True or False labels invite reactance. Feathers left on the scale. No "I enjoy it" |
| 3 | 4 | Harm paired with healing, no gore | Longest video, least belief change. Fear raises the urge to smoke. Global death count is distant. Nothing ties back to the trap |
| 4 | 6 | Lost minutes video is the strongest emotional piece. Own numbers | Cost is a reason, not a belief change. The moment the user pictures is never saved or shown again |
| 5 | 6 | Practical, culturally fitted, says the line out loud | "I'll lose my friends" is answered by advice. No if-then plans built. One line is not believable on Day 8 |
| 6 | 6 | Wave model, in-video breathing, own-voice recording | Threat-heavy. Emergency signs inside the craving video. "Reasons are stronger" is a fight frame. User records lines which are not yet true |
| 7 | 7 | Attention, three questions, disposal, signed promise read aloud, own voice | App tells the user what the puff feels like. Fixed short pauses. No "not one puff" rule. No public pledge. Emotional drop at 7.7 |
| After | 6 | Slip compassion, total free days kept, staged scripts at 30 and 90 days | "Days free: 0" shown first. No proof of cravings passing. Daily "did you smoke?" question. Thought check, decision chain not built |

---

## 2. Belief map

Strength scale: **asserted** (the app says it), **tested** (the user answers a question or makes a choice about it), **experienced** (the user collects their own data and sees it).

| False belief | Where it is addressed | Strength as built | Gap |
|:--|:--|:--|:--|
| It calms me | 1.1 scenes 5 to 6, 1.3, Myth 1, 2.2 scene 3, lies 1 and 4, diary D.4 stress sliders, Scripts 1C and Stress | **Experienced** (D.4 is the only built experiment with feedback) | D.4 result is shown once and never again. Not shown on Day 7 or in SOS. Day 2 video and Script 1A still credit nicotine with "calm" |
| It helps me focus | Myth 2, lie 5, Script 1C | Asserted | No test. Diary has no focus item. Puff test (2.2b to 2.2c) would cover it, not built |
| It's my only break | Myth 3, 2.2 scene 4, Script 3A, 3C, Breaks script, hard-time post 6 | Asserted, with a good line | Easy to make experienced: one break without nicotine before Day 7. Not in the plan |
| I enjoy it (taste, ritual) | Named in 1.1 scene 7. 1.3 task asks "How does it taste?" 7.3 scene 5 | Asserted. Partly tested on Day 7, too late | Not in the quiz, not in the lies. Rating screen for "Notice each puff" not built, so the Day 2 task gives no feedback |
| I'll be miserable without it | Myth 5, lie 6, 7.7, Cochrane mood fact | Asserted. Days 6 and 7 partly argue the opposite | No "what do you fear losing" screen. No look-back. First-week card leads with symptoms |
| I need willpower | 1.1 scene 9, Myth 5, 0.4c, 6.3b | Asserted, and muddled | The answer given is "medicines", not "nothing to resist once the belief goes". "Willpower is not the only way" keeps willpower as a way |
| One won't hurt | Lie 2 (Kenford), 3.2 card 5, 5.3 replies, Script 5B | Asserted with one good statistic | Not in the Day 7 promise. No "not one puff" rule. Thought check (O3) not built |
| I'll gain weight | Lie 10 only | Asserted, weakly ("Some people put on weight") | No plan, no reframe, no number. Worry chips (2.2e) and worry plans (5.3c) not built |
| I'll lose my friends | Day 5 in full | **Tested** (3 situations, pick a line, say it aloud) | No real-life rehearsal before Day 7. One sample line is not yet true |
| It's who I am | 7.3 scene 12, 7.4, scripts, badges in first person | Asserted on Day 7 | No identity work on Days 1 to 6. Jump from "smoker doing lessons" to "non-smoker" in one sentence. "Non-smoker" does not fit a user who only vapes |
| Now is a bad time, too late for me | Lie 9, Day 3 healing facts | Asserted | Fine for now |
| Vaping doesn't count | Myth 4, lie 8, 3.1 scene 10 | Asserted | Fine. Myth 4 sits in the wrong day (see T5) |
| Cravings never end, I'm not able to cope | 1.3, lie 6, Day 6 video, 6.2, urge surfing | **Experienced** in part (4-7-8 in session, urge surf rating) | 10-minute wait has no timer or rating. SOS collects no before and after number, so the user never sees their own record of cravings falling |

**Core reframes and their repetition**

| Reframe | Day 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | After |
|:--|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Relief of withdrawal is not pleasure | no | yes | yes | no | no | no | weak | weak | scripts |
| The craving passes, smoke or not | no | yes | closing card | no | no | no | yes | script | scripts |
| Nothing is given up | no | no | Myth 3 only | no | no | weak | no | promise, in part | Breaks script |

The fix for the empty cells is element E1 in section 5.

---

## 3. Text findings (38), in priority order

Each has: screen, the quoted line, the problem, the rewrite.

### High priority

**T1. Screen 1.1, scene 2 (also the Day 1 video voice-over)**
Quote: "There is nothing to give up yet."
Problem: "yet" tells the user a sacrifice is coming on Day 7. This is the opposite of the target belief, in the first two minutes of the program.
Rewrite:
> Welcome to Day 1. Today, you keep smoking or vaping as normal. There is nothing to change today. Your only job is to watch, and to be honest with yourself.

**T2. Screen 0.1 Welcome**
Quote: "You want to stop smoking or vaping. It takes courage."
Problem: frames stopping as hard and brave before any lesson. Also the welcome never tells the user to test the claims, which is the best guard against reactance.
Rewrite of the first two paragraphs:
> You want to stop smoking or vaping. Good. You are in the right place.
>
> Here is how this works. You do one short lesson a day for 7 days. Each lesson takes 20 to 30 minutes.
>
> Don't take our word for anything. Each day, we look at one thing people believe about nicotine. Then you check it against your own next cigarette or vape.

**T3. Script 1, Version A, and Final Script (the line the user records)**
Quote: "Nicotine never gave me much. A short lift. A few minutes of calm. And it took my breath, my money and my time."
Problem: at the moment of craving, the user's own voice says nicotine gives calm. This keeps the belief alive in the highest-risk moment. It also conflicts with Script 1C ("Nicotine didn't calm me").
Rewrite:
> Nicotine never gave me calm. It eased a tension it made. And it took my breath, my money and my time.

**T4. Script 1, Version A, and Final Script**
Quote: "My body is healing every day. My breathing is getting easier. My taste and smell are coming back."
Problem: the user records this on Day 6 while still smoking, hears it minutes after the last puff at 7.5, and at every SOS in the first 48 hours. It is not true yet. A first-person script must be believable or the whole script loses weight.
Rewrite (true from the first hour):
> My body started to heal 20 minutes after my last puff. Every hour without smoke helps it.

**T5. Screen 2.1, Myth 4, and the missing belief "I enjoy it"**
Quote: "Myth 4: 'Vaping is harmless.'"
Problem: this is a health fact, not a belief which keeps people using. It does nothing for "I lose nothing". The belief most users hold, "I enjoy it", has no slot. Move the vaping fact to a sixth fact card in 3.2 (same words, same source). Put this in its place.
New Myth 4:
> Myth 4: "I smoke or vape because I enjoy it."
>
> Answer: Not the whole story
>
> Reply if the user taps True: "It feels this way, and nobody doubts you. Here is a test. Think about your last 10. How many did you enjoy? And how many did you hardly notice? Most people say they enjoy one or two a day. The rest feed the edgy feeling. Today's task checks this with your own next one."
>
> Reply if the user taps False: "Right. Most people enjoy one or two a day, often the first one or the one after a meal. Those come after the longest gap, when the edgy feeling is strongest. The good feeling is the edgy feeling going away. Today's task checks this with your own next one."

Advisor note: "Most people say they enjoy one or two a day" is a clinical commonplace. It needs a source or a softer wording ("Many people say").

**T6. Screen 2.1, answer labels and intro**
Quote: "For each one, tap True or False... This is about the facts, not about being right." and "Answer: False" for "Smoking calms me."
Problem: telling a smoker their daily experience is "False" is the fastest route to reactance. The replies are kind, the label is not.
Rewrite of the intro and the answer labels:
> Here are 5 things people often believe about nicotine. Each one feels true. For each, tap what you believe today. There is no score. We look at what sits behind the feeling.
>
> Answer options (every question): Feels true to me / Not sure / Doesn't feel true

> Label shown above each reply: Here is what sits behind it

**T7. Screen 2.1, closing card**
Quote: "Well done. Each of these beliefs kept the trap shut. Now you know the facts."
Problem: knowing is not believing. The card closes the question when it should open the experiment.
Rewrite:
> Five beliefs, five answers. Don't take our word for them. Your own next cigarette or vape is the test. Next, a short video.

**T8. Screen 2.1, Myth 5**
Quote: "Right. Willpower is not the only way. Quit medicines and support raise your chance of stopping. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks."
Problem: the answer to "willpower and misery" is given as medicines plus a 3 to 4 week symptom window. This confirms the fear. The belief-change answer is missing: willpower is only needed when you still want the thing.
Rewrite (both replies end the same way):
> You need willpower when you want something and hold yourself back. This week has a different aim. We check, one belief at a time, whether there is anything here to want. Less wanting means less willpower. Your body still has a few weeks of settling down. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. Quit medicines ease this part [Cochrane 2023]. After this, many people feel happier than before [Cochrane 2021].

**T9. Screen 7.3, scene 6**
Quote: "For most people, nothing big happens. A small buzz. A dry mouth. No problem solved. Whatever you felt, notice it."
Problem: the app answers the question before the user does. And after a 30-minute lesson without nicotine, many users will feel a clear lift. If the script says "nothing big happens" and something does, the ritual loses its credibility at its peak. Predict the lift honestly and explain it.
Rewrite of the voice-over:
> Now breathe out slowly. Watch it drift away. (pause 3s) Wait a moment. Notice what changes. (pause 5s) Did you feel a small lift? If so, look at it closely. It filled the dip the last one left. Nothing more. (pause 3s) Is your day better? Is one problem solved? (pause 3s) The promise was always bigger than the puff.

**T10. Screen 7.3, scene 9**
Quote: "Now put it out. Press the cigarette out until the smoke stops, or switch your vape off."
Problem: the app gives the order at the one moment which must be the user's own act. A chosen act builds commitment. A followed instruction does not.
Rewrite:
> Nobody is telling you to stop. This part is yours. (pause 3s) When you are ready, put it out. Press the cigarette out until the smoke stops, or switch your vape off. (pause 5s) You did this. This was your last puff. (pause 5s) Your body starts to heal from this minute.

**T11. Screen 7.4, promise text**
Quote: "I am a non-smoker from today. / I do not need nicotine to relax, to focus or to take a break. / I choose my health, my people and my future."
Problem: three gaps. No "not one puff" rule, which is the rule relapse data supports. No "I lose nothing" line. And "non-smoker" does not fit a user who only vapes.
Rewrite:
> I am a non-smoker from today.
> I do not need nicotine to relax, to focus or to take a break.
> I give up nothing. I get my breath, my money and my time back.
> Not one puff. If a craving says "one won't hurt", I name the lie.
> I choose my health, my people and my future.

Line 1 for users who ticked only vapes or heated tobacco on 0.1b:
> I don't vape. I am free of nicotine from today.

The same product swap is needed in 7.3 scene 12, 7.6 and Script 1A line 1 on screen (the recorded voice line "I don't smoke or vape" already covers both).

**T12. Slip flow, Slip 4**
Quote: "Big line 1: Days free: 0 / Big line 2: Total free days so far: [total free days]"
Problem: the first thing a user sees after admitting a slip is a large zero. This is the abstinence violation effect in one number: "I'm back to nothing, so why stop now." The body copy is good. The order works against it.
Rewrite:
> Title: Your progress still counts
>
> Big line 1: [total free days] free days so far
>
> Body: Those days happened. Your body healed during every one of them. Your health wins stay on your timeline. One slip does not make you a smoker again. What you do next decides it.
>
> Small line: Your new run starts now.

**T13. Slip flow, new screen between Slip 2 and Slip 3**
Quote: none. The question "What did the cigarette promise me? Did it deliver?" exists only inside Script 5, Version C, which plays one time in three and only if the user picks it.
Problem: a slip is the best behavioural experiment the user will ever run, and the flow does not record the result.
New screen:
> Title: Did it deliver?
>
> Question: Before you smoked or vaped, what did the craving promise?
>
> Chips: Calm / A lift / A break / To fit in / A reward / Nothing, it was habit
>
> Question 2: Did you get it?
>
> Options: Yes / For a few minutes / No
>
> Reply if "For a few minutes" or "No": "Thank you for being honest. This is your own proof. The promise was bigger than the puff. We keep this note for the next time a craving talks."
>
> Reply if "Yes": "Thank you for being honest. Notice how long it lasted, and how you feel now. We keep this note for you."

Save it and show it on the SOS screen above the player for 14 days:
> Last time, the craving promised [promise]. You said: [result].

**T14. Slip flow, Slip 5, add a first action and a recommit**
Quote: "What would help now? Play my slip script / Redo Day 6 and Day 7 / Ask about quit medicines / Message my coach / I'm OK, back to Home"
Problem: nothing asks the user to remove what is left, and nothing renews the commitment. Both are standard relapse prevention steps.
Add above the buttons:
> First, one thing. Are there cigarettes, a vape or pods near you now? Put them in the bin outside before you do anything else.
>
> Buttons: Done / I have none

Add one button and its screen:
> Sign my promise again

> Reply after signing: "Signed on [date] at [time]. You are a non-smoker who slipped once. Your new run starts now."

**T15. Screens 7.6 to 7.7, the emotional drop**
Quote (7.7 body, first lines): "Most people have cravings in the first days. Many also feel grumpy, restless, hungry or low. Some find it hard to sleep or focus."
Problem: the first required screen after the celebration is a symptom list. Keep every safety line. Change the lead so the user reads the signs as recovery.
Rewrite of the first two paragraphs:
> Your body is clearing out nicotine. In the first days, you might feel cravings. Some people also feel grumpy, restless, hungry or low, or find it hard to sleep or focus.
>
> These signs mean nicotine is leaving. They are not dangerous [NHS]. They are worst in the first week. On average, they last 3 to 4 weeks [NHS]. Each one passes without a puff.

**T16. Daily check-in, Question 4**
Quote: "Did you smoke or vape since your last check-in? Options: No / Yes"
Problem: asked every day with no end, it tells a non-smoker the app expects them to smoke. Keep the monitoring, change the default direction.
Rewrite:
> Question 4: Still free of smoke and vapes since your last check-in?
>
> Options: Yes, still free / No, I had some

From day 30, ask it once a week.

**T17. Screen 2.2a, lie 10 (weight)**
Quote: "Some people put on weight. Regular meals, water and walks help. The health gain from stopping is far bigger."
Problem: this is the weakest truth card. It half-confirms the fear and gives no reason the fear is smaller than it looks.
Rewrite:
> The craving says: "You'll put on weight."
>
> The truth: Some people gain a little in the first months, and some gain none. Food tastes better, and your hands want a job. Regular meals, water and a daily walk keep it small. A few kilos are easy to lose later. Lung damage is not. [NHS]

Advisor note: confirm "a little in the first months" against the NHS page or Aubin et al. 2012 BMJ.

**T18. Screen 2.2a, five missing lies**
Quote: none. The list has 10 lies. These common ones are absent.
New cards 11 to 15:

| Lie | The craving says | The truth | Source tag |
|:--|:--|:--|:--|
| 11 | "You enjoy it." | You enjoy the edgy feeling going away. Think of your last 10. How many did you notice at all? | [NIDA] |
| 12 | "Life will be dull without it." | The meal, the coffee, the friends and the break all stay. Only the nicotine goes. On average, people feel happier a few weeks after they stop. | [Cochrane 2021] |
| 13 | "This is who you are. You have always smoked." | You lived for years without nicotine before your first one. You were whole then. You are the same person now. | (no health claim) |
| 14 | "You have been so good. You have earned one." | A prize does not send you back to Day 1. Your prize is your free days. Pick a real treat. | [Kenford et al. 1994] |
| 15 | "You're too stressed to cope without it." | Before your first one, you got through hard days without nicotine. People who have never smoked do it every day. On average, stress goes down after stopping. | [Cochrane 2021] |

**T19. Screen 2.2a, closing card, and make the list personal**
Quote: "Next time a craving talks, name the lie. Then read the truth."
Problem: ten cards read in a row after a quiz and a video are forgotten by evening. A lie the user picks as their own is remembered.
Add before the closing card:
> Question: Which of these has your craving said to you this week? Tick up to 3.
>
> Reply after saving: "Saved. These are your craving's favourite lies. They show on your SOS screen, each with its truth."

SOS line (rotates through the ticked ones):
> Your craving's favourite lie: [lie]. The truth: [truth].

**T20. Screen 1.3, card 1**
Quote: "And the craving fades on its own, whether you smoke or not."
Problem: this is the second core reframe, stated as fact on Day 1 with no test. The 10-minute wait is the test, and it is only a line on a task card with no timer and no rating.
Rewrite of the last line, plus build the timer (see section 6):
> And the craving fades on its own, whether you smoke or not. Don't take our word for it. Today's task lets you watch one fade.

### Medium priority

**T21. Screen 0.2, reply for score 5 to 6**
Quote: "Your answers show a strong pull toward nicotine. This is not a judgement... For you, a quit medicine matters most."
Problem: the heaviest users leave the first quiz labelled as a hard case. Self-efficacy drops before Day 1.
Add as the last line:
> A strong pull does not mean a weaker chance. It means your body gets the most relief when the nicotine is gone. People with a pull like yours stop for good every day.

**T22. Screen 0.4c and 6.3b, medicines against the "no willpower" message**
Quote: "Willpower is not the only way to stop." and "You don't have to stop on willpower alone."
Problem: both lines keep willpower as the main route and medicine as the extra. And the app never explains how "you lose nothing" fits with "you might need medicine". Users notice the tension.
Rewrite of the first paragraph on both screens:
> Stopping has two parts. One part is in your head: the belief nicotine gives you something. The lessons deal with this part. The other part is in your body, which is used to nicotine. Quit medicines ease this part while it settles.

**T23. Screen 3.3, reply after saving**
Quote: "Here is the good news about this worry. Your body starts to fix it the day you stop."
Problem: the user typed free text. For some worries (stained teeth, scarred lungs, a cancer already there) this is not true. It is the one place the copy risks a false promise.
Rewrite:
> Thank you. Stopping is the best single step you take for this worry. For most risks, your body starts to recover the day you stop [NHS]. You are 4 days away.

**T24. Screen 3.4, Day 3 complete message**
Quote: "Day 3 done. You looked at the hard facts and the hopeful ones. Your body is ready to heal."
Problem: fear makes smokers want to smoke. If the user lights up after Day 3 and nobody names it, the day worked against the program. Naming it turns the urge into evidence for the trap.
Add after the second sentence:
> One more thing. Do you want a smoke or a vape right now? Many people do after today. Hard facts make you tense, and the trap offers to fix it. Notice this. It is the trap at work.

**T25. Screen 6.1, scene 9**
Quote: "The craving is loud, but your reasons are stronger."
Problem: a strength contest between craving and reasons is the willpower model, one scene after "Fighting doesn't work".
Rewrite:
> Fourth, remember what is true. The craving asks for something which gives you nothing back. And you have your reasons. Your health. Your family. Your breath.

**T26. Screen 6.3, card 1**
Quote: "The first nights after you stop are often hard. You might wake up a lot or have strange dreams."
Problem: "often hard" sets the expectation of a bad night for everyone, the night before the quit.
Rewrite:
> Some people sleep badly for the first nights after they stop. You might wake up more or have strange dreams. Others sleep as normal. If it happens, it is normal withdrawal [NHS].

**T27. Screen 6.5, Day 6 complete, and 7.1**
Quote: "Tomorrow is your last puff. Keep one cigarette, or your vape for one last session. Nothing more." and (7.1) "Today, you have one last cigarette or one last vape."
Problem: "one last cigarette" reads as a farewell treat. The ritual works when it is a test.
Rewrite of 6.5:
> Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you test nicotine one last time, with your full attention. Keep one cigarette, or your vape for one last session. Nothing more.

Rewrite of the 7.1 second paragraph:
> Today, you take one last slow look at nicotine. One cigarette or one short vape session, with your full attention. Then you throw away everything you use to smoke or vape.

**T28. Screen 7.1, no-smoke version**
Quote: "Today, you do this lesson without a cigarette or vape. It's a strong choice."
Problem: "strong" implies effort and loss.
Rewrite:
> Today, you do this lesson without a cigarette or vape. You already know what it gives you. You don't need one more to check.

**T29. Screen 7.3 no-smoke version, scene 3**
Quote: "Think of the smell. Stale and strong, or sweet and fake."
Problem: the app supplies the disgust words. This is close to a disgust cue, which the brief rules out, and users who like the smell will push back.
Rewrite:
> Think of the smell. (pause 2s) Take away the coffee, the friends and the break. What is left? Only a smell.

**T30. Script 1, Version A, if-then line**
Quote: "If the craving stays strong, then I drink cold water, walk for 5 minutes and breathe 4-7-8."
Problem: an if-then plan works because one cue fires one action. Three actions in one "then" is a to-do list.
Rewrite:
> If the craving stays strong, then I drink a glass of cold water first. If it is still here after this, then I breathe 4-7-8.

**T31. Scripts 1B, 1C, 3A, 3B, 3C, 5, said to users who only vape**
Quote (1C): "The craving says I need a cigarette." (1B): "A cigarette would not fix my day." (3C): "A cigarette is not a reward."
Problem: the recorded lines are the same for everyone, so a vape-only user hears a word which is not theirs. It breaks the first-person effect.
Rewrite pattern (same words for every user):
> The craving says I need a puff.
> One puff would not fix my day.
> A puff is not a reward.

**T32. Screen 5.2, card 2, and card 1 for vapers**
Quote: "I've stopped, and I feel great."
Problem: on Day 8 the user might feel rough. A line they don't believe will not be said. And "No thanks, I don't smoke" is odd when a friend offers a vape.
Rewrite of card 2:
> "No thanks, I've stopped. Best thing I did."

Card 1 for users who ticked only vapes or heated tobacco:
> "No thanks, I don't vape."

**T33. Screen 5.1, card 1**
Quote: "When you say no, some people start to think about their own smoking. It makes them uneasy. So they push you to join them. It's about them, not you."
Problem: it explains pushers but never answers the belief "I'll be left out". Add the loss check.
Add as a last paragraph:
> And look at what stays. The friends stay. The chat stays. The tea and the table stay. You lose the smoke. Nothing more.

### Lower priority

**T34. Screen 1.2, reply after saving.** Quote: "Seeing a trigger is the first step to beating it." Problem: "beating" is a fight frame. Rewrite:
> Thank you. These are your triggers. Seeing a trigger takes half its power away. From Day 8, we send help before your hardest time of day.

**T35. Push, before trigger time, line 2.** Quote: "The old habit wakes up soon. You know how to ride the wave." Problem: a push which announces a craving an hour ahead plants one. Rewrite:
> Your plan for the next hour is ready. Water, a walk, your script.

**T36. First use of "withdrawal" (0.2 replies, 0.4a).** Problem: a 10-year-old does not know the word, and it carries the whole model. Add once, on 0.4a:
> Withdrawal is how your body feels while it gets used to no nicotine.

**T37. Screen 4.3, save the moment.** Quote (scene 8): "Before you go, think of one moment you want back. Hold it in your mind." Problem: the most emotional three seconds in the program are never captured. New screen after the video:
> Title: My moment
>
> Question: Which moment do you want back? Write a few words.
>
> Placeholder: Staying at the table until the end...
>
> Reply after saving: "Saved. You see it again on Day 7."

Show it on 7.2 after the reasons, and on the SOS screen.

**T38. Screen 0.5, helper under the boxes.** Problem: all example reasons are things to escape. Add one line so users also write what they move toward:
> Add one thing you want more of, like "running with my son" or "waking up clear".

---

## 4. Video findings (12)

Based on the scene tables, 23 sampled frames and `docs/VIDEOS.md`. I did not listen to the audio.

**V1. Every video: the picture uses one third of the frame and does not move much.**
Sampled frames show a title, one flat picture in a box in the upper middle, one caption bar, and the lower 40% of the 720 x 1280 frame empty. Scenes last 10 to 30 seconds on one picture. Figures are small with no faces to read. Attention and identification both suffer.
Fix: fill the frame (picture to 60% of height, caption in the lower third). Change the picture at least every 6 to 8 seconds inside a scene (zoom, a second pose, an element entering). Draw the main character larger, with a readable face, the same in every video.

**V2. Every video: no shared visual for the core reframe.**
The see-saw in a brain (Day 1 scene 5) is abstract and appears once. The idea "a puff only brings you back to normal" needs one picture the user sees on four days.
Fix: a "dip chart". A flat line marked "Normal". A second line sags below it between puffs. Each puff lifts it back to the flat line, never above. Use it in Day 1 scene 6, Day 2 scene 3, Day 6 scene 4 and Day 7 scene 6. Voice line for Day 1 scene 6:
> Look at the lines. The flat line is how a person feels with no nicotine in their life. Your line drops below it as each one wears off. A puff lifts you back to the flat line. Never above it. This is the trap.

Advisor note: confirm against Parrott 1999.

**V3. Day 1, scene 3: the first-use story is wrong for vapers and misses the strongest argument.**
Line: "Most people coughed. It tasted bad." A first vape tastes of mango. Vape-only users drop out of the story here.
Fix (true for both, and it plants "nothing lost"):
> Think back to before your first cigarette or your first vape. Did you need one to enjoy a meal? To calm down? To take a break? No. You were fine. Then nicotine came, wrapped in good moments. Friends. Feeling grown up.

Visual: the same teenager at a table, laughing, nothing in their hand. Then the first puff.

**V4. Day 1: nothing asks the viewer to answer.**
Three minutes of narration with no pause for the user's own case.
Fix: add one pause after scene 6:
> Think of your last one. (pause 3s) Did it make you feel good? Or did it make you feel normal again? (pause 3s)

**V5. Day 2, scenes 2 to 4 and 10: the feathers stay on the scale.**
The video ends with "Three feathers on one side", so three gains stand. Two of the three were already shown not to be nicotine's.
Fix: in scene 3, the "calm" feather lifts off the pan as the line "The calm only fills the gap the last one made" is spoken. In scene 4, the "pause" feather drifts to the people holding tea. Scene 10 voice-over:
> Now look at the scale. One small feather on one side. A short lift, gone in minutes. The calm was never nicotine's. It was a gap being filled. The pause was never nicotine's. It was yours. A pile of heavy things on the other side. Nicotine is not a friend. It's a bad deal.

Visual: two feathers gone, one left, the scale on the floor.

**V6. Day 2: five of eleven scenes are costs.**
Money, breath, health, time and family return on Days 3 and 4. Costs are reasons, and reasons do not remove the wish. Day 2 is the belief day.
Fix: cut scenes 6 and 7 to one 10-second scene ("Your breath and your health. Tomorrow we look closely."). Use the 22 seconds saved for the "I enjoy it" beat:
> And taste? Think of your last 10. How many did you taste? Most go by without notice. Your next one is the test.

Also scene 9: "Children smell it on your clothes" is not true for most vapes and leans on guilt. Replace with:
> Some evenings, you step outside and the people you love stay in.

**V7. Day 3: too long, fear first, and one scene to cut.**
5 min 23 s is the longest video and the lowest in belief change. Scene 12 (7 million deaths) is a distant statistic. It adds fear with no personal meaning and no added efficacy.
Fix: cut scene 12. Shorten scene 7 to "Smoking causes cancer in many parts of the body, from the mouth to the bladder [CDC]." Open with healing: move a 10-second version of scene 14 to scene 2, so the first picture is the body warming up. Target 3 min 45 s. Add to scene 13 (the breathing pause):
> Do you want a smoke or a vape right now? Many people do. Hard facts make you tense, and the trap offers to fix it. Notice the pull. Then let it pass.

**V8. Day 4: the picture contradicts the words, and the best moment is lost.**
A sampled frame for scene 3 shows the parent standing beside the child at the goal, while the voice says the parent is round the corner. The story is "you were not there".
Fix: child alone at the goal, looking toward an empty spot. Parent seen small through the foggy window, back turned. Then scene 7 mirrors it with the parent in the spot. Save the user's "one moment" after the video (T37).

**V9. Day 6, scene 11: emergency signs inside the craving video.**
29 seconds on chest pain, stroke and fits, inside a video whose message is "a craving is safe". It pairs cravings with heart attack pictures and breaks the calm arc one scene before the end.
Fix: keep every word, move it out of the video to its own read card straight after 6.1, with the same red-cross design. The video then ends on the flat sea (scene 10) and scene 12. The facts stay in 7.7, the Emergency screen and the new card, so no safety content is lost. Medical advisor to approve the move.

**V10. Day 7, the last puff: fixed pauses are too short for real actions.**
3 seconds to light a cigarette. 3 seconds to fill a bag, tie it and walk to the bin outside, then "Come back and sit down". The user will either rush or fall behind the voice. A ritual which outruns the person stops being theirs.
Fix: split 7.3 into five user-paced parts, each ending on a large button. Look and smell (scenes 1 to 4): "I'm ready to light it". The puff (5 to 7): "I have my answer". Reasons and putting it out (8 to 9): "It's out". The bag (10): "It's in the bin". Breath and declaration (11 to 12): "Done". Keep one continuous file as a fallback.

**V11. Day 7, the last puff: the screen competes with the cigarette.**
The frames show a cartoon person smoking on a balcony. The user is meant to look at their own hand, not at the phone.
Fix: make 7.3 audio-first. One word on a calm background per step ("Look", "Smell", "One slow puff"), no character. In the frame I sampled for scene 7, the picture is three boxes with question marks. Show the three questions as words, one at a time, large. Put the user's own data on screen where it exists: the D.4 stress numbers and, once built, the puff test result.

**V12. Voice, and the arc across videos.**
`docs/VIDEOS.md` says the voice is an offline text-to-speech model. For Days 1 to 4 this is acceptable for a pilot. For Day 7 and the Final Script, warmth and timing carry the ritual, and a synthetic voice counting "Hold, 2, 3, 4" will flatten it. Record a human voice for 7.3, 7.5 and Script 1 first.
Across the week the "person from Day 1" recurs but does not change. Give them one visible arc: grey-blue and slumped at the desk on Day 1, absent from the table on Day 4, upright and in warm colour from Day 7 scene 12. Start each video with a 5-second recap of yesterday's truth and end with today's (the E1 lines), spoken and on screen.

---

## 5. New or strengthened elements

Ranked by impact on belief, then effort. Full copy for the top 5.

| Rank | Element | Impact | Effort | What it fixes |
|:--|:--|:--|:--|:--|
| E1 | Today's truth: one reframe line at the start and end of each day | High | Low (copy plus two slots) | No spaced repetition. "Nothing is given up" is never said |
| E2 | Evidence log: "What did it give you?" in the diary, shown back on Day 7 | High | Medium (one chip row, one summary screen) | Argument asserted, not experienced |
| E3 | Proof of passing: urge rating before and after SOS, with a running count | High | Medium | "Craving passes" has no personal record. Self-efficacy |
| E4 | "What do you fear losing?" check on Day 6 | High | Low to medium (one chip screen, fixed replies) | "I'll be miserable", "nothing lost", Day 6 threat load |
| E5 | Identity line each day, and product-true identity words | Medium to high | Low | Identity built only on Day 7. Vapers mislabelled |
| E6 | Break without nicotine: Day 4 real-life experiment | Medium to high | Low | "It's my only break" is only asserted |
| E7 | User-paced Day 7 ritual (V10, V11) | Medium to high | Medium | Ritual outruns the user |
| E8 | Slip flow: "Did it deliver?", remove what is left, sign again (T12 to T14) | Medium to high | Low to medium | Abstinence violation effect |
| E9 | Tell one person your promise (public commitment) on 7.4 | Medium | Low | Commitment is private only |
| E10 | "What is better today?" once a week in the check-in | Medium | Low | Benefits go unnoticed, so they do not reinforce |
| E11 | Personal lies on SOS (T19) | Medium | Low | Generic truths are forgotten |
| E12 | Belief ratings on Day 0, Day 7 and day 30 (0 to 10 for each of 5 beliefs) | Medium | Medium | No measure of whether belief changed. Also gives the team an outcome metric |

### E1. Today's truth (full copy)

One line. Shown as the first card of the day ("Yesterday's truth" then "Today's truth"), on the day-complete screen under the badge, and spoken as the last line of each day's video. After Day 7, the seven lines rotate on the Home header, one a day.

| Day | Today's truth |
|:--|:--|
| 1 | A puff only fixes the edgy feeling the last puff left. |
| 2 | Nicotine does not give calm. It eases a tension it made. |
| 3 | A craving fades on its own, whether you smoke or not. |
| 4 | The break, the coffee and the friends were always the good part. |
| 5 | You give up nothing. You get your breath, your money and your time back. |
| 6 | A craving is a wave. It rises, it peaks, it falls. |
| 7 | You are free. There is nothing to miss. |

Card copy:
> Label: Yesterday's truth
>
> [yesterday's line]
>
> Question: Did you see it in your own day?
>
> Options: Yes / A little / Not yet
>
> Reply if "Yes" or "A little": "Good. You saw it with your own eyes. Keep watching."
>
> Reply if "Not yet": "No problem. Keep watching today. Your own day is the test."

> Label: Today's truth
>
> [today's line]

Day 3 and Day 4 lines are chosen to carry the core reframes through the two days which now have none.

### E2. Evidence log (full copy)

Add one chip row to diary screen D.4, Days 1 to 6. It is the "it gave me" row from the unbuilt rating screen, moved to where users already log.

> Chips label: Think about your last one. What did it give you? Tick any which fit.
>
> Chips: A few minutes of calm / A lift / A break / Something to do / Relief from the craving / Nothing much

New Day 7 screen 7.2c, after the reasons and before the video:
> Title: Your own evidence
>
> Line above: This week, you watched your own smoking. Here is what you wrote.
>
> Line 1: You logged [logs] times.
>
> Line 2: Your stress before: [avg before] out of 10. Twenty minutes after: [avg after] out of 10.
>
> Line 3: Most often, it gave you: [top chip].
>
> Line 4: "Nothing much": [nothing count] times.
>
> Closing line when [avg after] is lower than [avg before] by 2 or more: Your stress fell for a while. Look at where it started. Needing the next one put it there [Parrott 1999].
>
> Closing line in every other case: By your own numbers, it changed little. You wrote this, not us.
>
> Button: Start the video

Hide lines with no data. Hide the screen with fewer than 2 logs.

Reuse: show Line 3 and Line 4 in the slip flow before "Did it deliver?", and on the SOS screen when no truer thought exists:
> Your own evidence: most often, it gave you [top chip].

Honesty rule for the team: show the real numbers whatever they say. Never hide a result which favours smoking. The closing lines above cover both cases.

### E3. Proof of passing (full copy)

Before the SOS script plays, one tap:
> Question: How strong is the craving now?
>
> Slider ends: 0 = none / 10 = the strongest

Auto-skip after 5 seconds so nobody is blocked in a hard moment. After the script, replace "How do you feel now?" with:
> Question: And now?
>
> Slider ends: 0 = none / 10 = the strongest
>
> Reply when lower: "It went from [before] to [after]. You did not smoke, and it fell. This is craving [count] you have ridden."
>
> Reply when the same or higher: "Some waves take longer. Let's breathe together."

New card on the Progress tab and on the SOS screen:
> Title: Cravings ridden
>
> Big number: [count]
>
> Line: [fell count] out of [count] fell without a puff. Average drop: [avg drop] points.

Add to the daily check-in reply when Question 3 is "A few" or "Strong":
> You have ridden [count] cravings so far. Every one of them passed.

### E4. "What do you fear losing?" (full copy)

New screen at the start of Day 6, before the video. It names the fear of loss the day before the stop and answers each fear with something the user already saw.

> Title: What do you fear losing?
>
> Body: Tomorrow you stop. Be honest. What are you afraid to lose? Tick all which fit.
>
> Chips: My way to calm down / My break / My focus / Something I enjoy / My time with friends who smoke / My reward at the end of the day / Something to do with my hands / Nothing, I'm ready
>
> Button: Show me

Reply cards, one per ticked chip:

> My way to calm down: Nicotine eased a tension it made. [diary line: "In your diary, your stress went from [avg before] to [avg after]."] On average, people feel less stressed a few weeks after they stop [Cochrane 2021]. You lose the tension. You keep the calm.

> My break: The break is yours. Stepping away, the air, the chat. None of it needs nicotine. You keep every break.

> My focus: Your focus dropped because the last one wore off [NHS]. A few weeks after you stop, it settles on its own [NHS]. You lose the dips.

> Something I enjoy: Think of your last 10. How many did you notice? You keep the coffee, the meal and the quiet minute. They were the good part.

> My time with friends who smoke: Your friends want you, not your smoke. You have your line: [my no line]. You keep the friends.

> My reward at the end of the day: A reward leaves you better off. Pick a real one for tomorrow night. A good meal. A film. An early night.

> Something to do with my hands: This one is real, and it is small. Gum, a pen or a cold drink does the job. It fades in a few weeks.

> Nothing, I'm ready: Good. You see it clearly.

Closing card:
> Look at the list. Each thing you feared to lose stays with you, or was never nicotine's to give. Tomorrow, you give up nothing.

### E5. Identity line each day (full copy)

Identity change works best in small true steps, each one earned by something the user did. Add one line to each day-complete screen, under the badge, under the label "Who you are today". Each is true on the day it shows.

| Day | Line |
|:--|:--|
| 1 | Today, I am a person who sees the trap. |
| 2 | Today, I am a person who checks what a craving says. |
| 3 | Today, I am a person who looks after my body. |
| 4 | Today, I am a person who wants my time back. |
| 5 | Today, I am a person who says no with a smile. |
| 6 | Today, I am a person who rides a craving. |
| 7 | Today, I am a non-smoker. I don't smoke or vape. |

Day 7 line for users who ticked only vapes or heated tobacco:
> Today, I am free of nicotine. I don't vape.

On Day 7, screen 7.4, show the six earlier lines above the promise:
> This week, you became a person who sees the trap, checks a craving, looks after your body, wants your time back, says no with a smile and rides a craving. One step is left.

After Day 7, change the Home header after the day count on days 7, 30 and 90:
> Day [day X]. This is who you are now.

---

## 6. Unbuilt exercises: which to build first

Ranked by effect on belief change, not by general clinical value.

| Rank | Exercise | Why it matters for belief | Effort | Note |
|:--|:--|:--|:--|:--|
| 1 | Day 2 puff test: 2.2b belief pick, 2.2c prediction, the "Notice each puff" rating screen, the 30-minute push, the Day 3 results card, and the 7.3 on-screen line "Your test" | The only true behavioural experiment in the program: predict, act, measure, compare. It turns Days 1 and 2 from lecture into proof, and feeds Day 7 | Medium | Build this before anything else. 2.2b already offers "I enjoy the taste", so it also covers the missing enjoyment belief |
| 2 | Day 1 10-minute wait: timer screen with urge rating before and after, and its line in the Day 6 video | Makes "the craving passes" a personal number on Day 1. Low effort, one timer and two sliders | Low | Today it is a line on a task card |
| 3 | O1 already built. Next: O3 Thought check | The post-quit home of "one won't hurt". Without it, permission thoughts have no tool after Day 7 | Medium | The truer thought on SOS is already specified |
| 4 | 5.3b if-then plans (needs 1.3b to 1.3e trigger map, at least a short form) | The Day 5 task "Plan first" does not work without a plan. If-then plans are the best-supported bridge from intention to action | Medium to high | A short form is enough: top trigger from 1.2, one "then" chip |
| 5 | 3.3c to 3.3e Support circle and 7.7b 24-hour plan | Public commitment and a named person. The Day 3, 6 and 7 tasks depend on `[support name]` | Medium | Fixes the literal placeholder risk in the task cards |
| 6 | O6 Decision chain and the slip additions (T12 to T14) | Abstinence violation effect | Medium | Slip additions first, they are cheaper |
| 7 | 0.5b to 0.5e readiness rulers and 7.2b | "Why not lower?" draws out change talk in the user's own words, shown back on Day 7 | Low | Cheap, good value |
| 8 | 2.2d gains and 2.2e worries, 5.3c worry plans | Weight and "no break" worries get a plan | Medium | E4 covers part of this at lower cost |
| 9 | O8 Look back (needs 3.3b body check) | Proof at weeks 4, 8, 12 of feeling better. Answers "I'll be miserable" with the user's own numbers | Medium | Needs the Day 3 baseline, so build 3.3b early even if O8 waits |
| 10 | 4.3b to 4.3d smoke-free home, 6.4b to 6.4d day plan, O2, O4, O5, O7 | Good relapse prevention, little belief change | Medium to high | After launch |

Until items 4 and 5 are built, change the Day 3, 4 and 5 task cards to versions which need no saved data, or hide the bracket text. Suggested stand-ins:

> Day 3 task text: Tell one person you trust you're stopping on Day 7. Tell them one way they are able to help.

> Day 4 task text: Today, take one of your normal breaks without nicotine. Step outside, breathe, drink some water. After 5 minutes, ask yourself: was it still a break? Then smoke or vape as normal if you want to.

> Day 5 task text: Today, when your top trigger comes, drink a glass of cold water first. After it, smoke or vape as you normally would, if you still want to.

The Day 4 stand-in is also element E6. I would keep it after the smoke-free home exercise is built, and move "Clear one place" to Day 6.

---

## 7. Top 5 changes

1. **Build the puff test and the 10-minute timer, and show the user's own numbers on Day 7** (section 6, ranks 1 and 2, plus E2). This is the difference between being told and finding out.
2. **Stop conceding the benefit.** Fix Script 1A (T3, T4), the Day 2 feathers (V5), "nothing to give up yet" (T1) and the willpower lines (T8, T22). Say "you give up nothing" in the promise (T11) and through Today's truth (E1).
3. **Add the three missing beliefs:** "I enjoy it" (T5, T18), "it's who I am" (E5, T18 lie 13) and weight (T17). Add E4 on Day 6 so the fear of loss is named and answered the day before the stop.
4. **Make the Day 7 ritual the user's own:** user-paced steps (V10), audio-first (V11), an honest prediction of the lift (T9), the user chooses the moment to put it out (T10), and a human voice (V12).
5. **Repair the after-care loop:** urge ratings and "cravings ridden" on SOS (E3), the slip flow without the big zero and with "Did it deliver?" (T12 to T14), and a kinder daily question (T16).

Two things to keep exactly as they are: the no-blame tone of Day 1 scene 8 ("Getting caught says nothing bad about you. It says the trap works."), and the Day 4 line "Those minutes were not your fault. They were the trap's." They are the best persuasion in the app, because they remove shame and move the user to the same side as the program.
