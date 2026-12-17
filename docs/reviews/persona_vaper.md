# LastPuff review: the vape-only user

Reviewer persona: 26 years old. Vapes disposables and pods all day. Never counts puffs. Vapes indoors, at the desk, in bed. First puff within 5 minutes of waking. Either switched from cigarettes 3 years ago, or never smoked. Believes "vaping is harmless, it's not smoking".

Read for this review: `content/full_scripts.md` (all of it), `content/exercises.md` (all product wording), `docs/SCOPE.md`, `scripts/video/scenes.py`, `scripts/video/motifs.py`, 28 frames from the 8 videos in `assets/videos/`, and the emulator screenshots in `/tmp/smoke3/screens/`.

Sources checked on 17 Dec 2026:

- [NHS] Vaping myths and the facts: https://www.nhs.uk/better-health/quit-smoking/ready-to-quit-smoking/vaping-to-quit-smoking/vaping-myths-and-the-facts/
- [NHS] How to quit vaping: https://www.nhs.uk/better-health/quit-smoking/ready-to-quit-smoking/vaping-to-quit-smoking/how-to-quit-vaping
- [CDC] Health effects of vaping: https://cdc.gov/tobacco/e-cigarettes/health-effects.html
- [WHO] Tobacco: e-cigarettes (Q and A): https://www.who.int/news-room/questions-and-answers/item/tobacco-e-cigarettes
- [Cochrane 2025] Interventions for quitting vaping (CD016058, evidence to 1 July 2025): https://www.cochrane.org/CD016058/CENTRALED_interventions-quitting-vaping

Not checked live, so the medical advisor must confirm: [NASEM 2018] (heart rate rises after nicotine from a vape), [Benowitz 2009] (nicotine half-life of about 2 hours), [Foulds 2015] (Penn State vape dependence index), [NICE NG209] or [SPS] (the medicine and caffeine effect comes from tobacco smoke, not nicotine), the WHO heated tobacco fact sheet (the page failed to load), the NHS pregnancy and vaping page, and [WHO 2025] (more than 100 million people vape).

How to read the proposed copy: every proposed line is in a quote block. Proposed lines follow the writing rules. "Vape only" means the user ticked "Vapes or e-cigarettes" and nothing which burns.

---

## 1. Overall reaction

**As the vaper, I finish Day 7 thinking: "This was a good app for smokers. I was right. Vaping is the safe one."**

The app is honest about vaping. I found no place where it overstates vaping harm. Myth 4, lie 8 and Day 3 scene 10 match the NHS position word for word. This is the strong base.

The failure is the other way round. The app spends about 30 minutes on smoke harm and about 60 seconds on vaping. Then it hands me cigarette facts as if they were mine. Three things follow.

1. **The app proves my belief for me.** Day 3 is 5 min 23 s. Scene 10 is the only vape scene: 24 seconds. Its first line is "far fewer harmful chemicals than smoke". The frame shows a clean vape on a shelf with a soft mist, right after grey lungs and "CO" tags. I walk away with "smoke is the killer, and I don't smoke".
2. **It tells me things which are false for me.** The timeline says my carbon monoxide halves at 8 hours. Vape mist has no carbon monoxide [NHS]. I know this. It is the first thing every vaper learns. One false card and I stop trusting the other eleven. Same for "half a smoker's heart risk", "taste and smell come back", "the same coffee feels stronger" and "your medicine levels change". These are smoke facts.
3. **It gives me an identity I already have.** "From this moment, you are a non-smoker." I never smoked. Or I stopped smoking 3 years ago, and I'm proud of it. The biggest line of the program lands as nothing, or as an insult.

The cost story misses too. Day 4 counts "minutes per use" and shows a man leaving dinner for the balcony. I never leave the table. I vape under it. Vaping does not take my minutes. It takes my control: I never go 30 minutes without it, I pat my pocket before I leave home, and I reach for it before I open my eyes. Nobody in the app says this to me.

What works for me already: the trap and the see-saw (Day 1 scene 5), the feathers on the scale, "the craving is a liar", the wave, 4-7-8, the if-then plans, the diary line "Lost count of your vape? Give your best guess", and the Day 7 line "a few slow puffs, not a whole pod". These are about nicotine, and nicotine is my whole problem.

**The honest case for a vape-only user is short and strong.** The app has every piece of it, but never puts the pieces together:

| True reason to stop | Source |
|---|---|
| Nicotine is highly addictive, and a vape delivers it within seconds. | [NHS] [NIDA] |
| Nicotine addiction is a source of stress. Withdrawal makes you tense, and the next puff only eases it. | [CDC] |
| A first puff within 5 minutes of waking is the top score on the dependence scale. | [Heatherton 1989] |
| Vape mist carries nicotine, tiny particles which reach deep into the lungs, and metals like nickel, tin and lead. | [CDC] |
| Nobody knows the long-term effects yet. | [NHS] [WHO] |
| The NHS says people who don't smoke should never vape. | [NHS] |
| Money: every pod and every disposable, for life. | The user's own number |
| Control: no end, no off switch, always in the hand. | The user's own diary |
| Children copy adults who vape. Some people with asthma react to the mist. | [NHS] |
| For ex-smokers: the vape did its job. The last step is no nicotine. | [NHS] |

**Three honesty limits the app must keep for vapers:**

- Never say or hint at cancer, COPD, heart disease or stroke from vaping. The NHS says nicotine does not cause them [NHS].
- Never use "popcorn lung". The NHS calls it a myth for UK vapes [NHS].
- Always say "far less harmful than smoking" first. A vaper who hears the fair part first listens to the rest.

**One safety limit:** the NHS says to stop vaping only when you are sure you won't go back to cigarettes, and "going back to vaping is much better than restarting smoking" [NHS]. The app never says this. An ex-smoker who quits the vape on Day 7 and then buys a pack on Day 9 is worse off than before LastPuff. The app needs a "never swap back" rule in 7.7, the slip flow and the lies list.

---

## 2. Text findings

Priority: **P0** = false or unsafe for a vape-only user. **P1** = the persuasion fails. **P2** = wording which loses me.

A build note first. The app has one switch, "Line for vapers", and it fires for vape, heated tobacco and dual users alike. This review needs three audience states. Compute them from `products`:

- `smoke`: anything which burns is ticked (cigarettes, shisha, midwakh, rolling tobacco, cigars) and no vape.
- `dual`: anything which burns, plus a vape or heated tobacco.
- `vapeOnly`: only "Vapes or e-cigarettes" is ticked.
- Heated tobacco alone: treat as `smoke` for health facts (it is tobacco [WHO]) and as a device user for the Day 7 ritual.

### P0: false or unsafe for a vape-only user

**T1. Body healing timeline, 8-hour and 48-hour cards (After Day 7)**
Current: "The carbon monoxide in your blood has dropped by half. Your oxygen level is going back up." and "Your carbon monoxide level is now like a non-smoker's."
Problem: vape mist has no carbon monoxide and no tar [NHS]. For me, both cards are false. See section 3 for the full vape timeline.
Line for vapers (replaces the 8-hour card):

> **8 hours:** Most of your last dose of nicotine has left your blood. The edgy feeling you have now is your body asking for more. It passes. [Benowitz 2009]

**T2. Screen 7.6 Celebration**
Current: "You are a non-smoker. Your body starts to heal within 20 minutes of your last puff."
Problem: wrong identity, and "heal" has a smoker source.
Line for vapers:

> **Message:** You are free of nicotine. Your last dose is already leaving your body.

> **Counter line:** Vape-free for [hours] hours

> **Second counter line, for users who switched from cigarettes:** Smoke-free since [last cigarette month and year]

**T3. Screen 6.3 card 2, habit 3, and exercises 6.4c helper and O2.1 checklist**
Current: "Once you stop smoking, the same coffee feels stronger, so think about having less." and "After you stop smoking, your body clears caffeine more slowly."
Problem: this effect comes from tobacco smoke, not nicotine [NICE NG209, advisor to confirm]. A vape-only user gets a false body fact.
Line for vapers:

> 3. No coffee, tea or energy drinks after 2 pm.

Hide "Less coffee than when I smoked" and "Half my usual coffee and tea" for `vapeOnly`.

**T4. Screen 0.4b Question 3 and 5 lines, screen 7.0 "Not yet, go on" reply, doctor card**
Current: "Smoke changes how your body handles some medicines. When you stop, the level of some medicines in your blood goes up [Kroon 2007]."
Problem: the same smoke effect. The app tells a vaper their medicine dose needs a check for a reason which does not apply.
Line for vape-only users (replaces the Question 5 line):

> You take medicine every day, so tell your doctor or pharmacist you plan to stop vaping. The warning about medicine levels is about tobacco smoke. Doctors do not expect a change when you stop a vape [NICE NG209]. Ask them to be sure.

**T5. Screen 7.7 and the slip flow: no "never swap back" rule**
Current: nothing. Slip 2 asks "How much did you smoke or vape?" and never asks what.
Problem: the NHS warns people to stop vaping only when they are sure they won't smoke [NHS]. This is the one real risk LastPuff creates for an ex-smoker.
Line for vape-only users who used to smoke, on screen 7.7:

> One rule for hard days: never swap back to cigarettes. Smoke is far more harmful than a vape [NHS]. Strong pull? Play your script, breathe 4-7-8 and use your quit medicine. Still stuck? Message your coach before you buy anything.

New question in the slip flow, after Slip 1:

> **Question:** What did you use?

> **Options:** A vape / A cigarette / Both

> **Reply if a vape-only user picks "A cigarette" or "Both":** "Thank you for telling us. This is the slip to stop fastest. Smoke is far more harmful than vape mist [NHS]. Throw the pack away now. Then tap 'Message my coach' or 'Ask about quit medicines'."

**T6. Screens 0.2, 0.4c and 6.3b: "double your chance" for vapers**
Current: "The best ones about double your chance of stopping for good [Cochrane 2023]." Title: "Medicines double your chances".
Problem: the Cochrane 2023 evidence is from people who smoke. For vaping, Cochrane found varenicline "may help", with low certainty, and found no clear answer for nicotine replacement [Cochrane 2025]. A vaper who looks this up finds the app overclaimed.
Lines for vape-only users:

> **Title:** Medicines help here too

> Willpower is not the only way to stop vaping. Quit medicines ease cravings.

> - Nicotine replacement: a patch, gum, lozenge or mouth spray. A patch gives you a small, steady dose. No device in your hand. No puff. You lower the dose over a few weeks, then stop [NHS].
> - Varenicline: a tablet from a doctor. In early studies, it helped more people stop vaping than a dummy tablet [Cochrane 2025].

> The research on stopping vaping is newer and smaller than the research on stopping smoking. Want to stop in one step? The NHS says to ask a pharmacist about nicotine replacement [NHS].

Remove "It gives you a little nicotine without the smoke" for `vapeOnly`. My vape already does this, so the line sells me nothing.

**T7. Script 1 Version A, Final Script and screen 7.5 scene 6 (the user records these words)**
Current: "My body is healing every day. My breathing is getting easier. My taste and smell are coming back."
Problem: I say this in my own voice, and no source backs it for a vape-only user. Also "It took my breath".
The Day 6 recording has no personal data, so two fixed versions are safe: Version A (smoke) and Version A (vape). Vape version:

> I am free now. I don't smoke or vape. (pause)

> This feeling is a craving. It comes from an old habit. It is not a need. It's a signal, and it's fading. (pause)

> I know how waves work. This one rises, it peaks, and it falls. It falls whether I puff or not. (pause)

> Nicotine never gave me much. A short lift. A few minutes of calm. And it took my money, my focus and my freedom. (pause)

> I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s)

> My body is learning to live without nicotine. My heart gets a rest. Each day, the pull gets weaker. (pause)

> If the craving stays strong, then I drink cold water, walk for 5 minutes and breathe 4-7-8. If someone holds out a vape or a cigarette, then I say my line. Short and calm. (pause)

> Every day free counts. I'm proud of each one. I am free.

Sources: nicotine speeds up the heart [NIDA], cravings fade over weeks [NHS].

**T8. Screen 7.1 "Line for vapers" and 7.3 scene 10: the device goes in the bin**
Current: "Tie the bag and put it in the bin outside."
Problem: a vape holds a lithium battery. Faulty vape batteries cause fires [CDC]. Many countries ban them from home bins. The app tells me to do something unsafe.
Line for vapers (replaces the current one on 7.1):

> Your last session is 3 slow puffs, not a whole pod. A vape has no end, so you give it one. After it, your device, pods, liquid and charger all go in the bag. Vapes have a battery, so the bag does not go in your home bin. Take it to a vape recycling point, or to a shop which takes them back. No time today? Give the bag to someone you trust until you do.

Owner to confirm the recycling rule for each launch country.

**T9. Pregnancy line for a pregnant user who vapes to stay off cigarettes**
Current: "You're pregnant, so please don't smoke or vape."
Problem: if she drops the vape and goes back to cigarettes, the app made things worse. Nicotine harms a growing baby [CDC], and smoke is far more harmful than a vape [NHS].
Extra line for the pregnancy flag when a vape is ticked (advisor to confirm against the NHS pregnancy page):

> Do you vape to stay off cigarettes? Then please don't go back to smoking. Tell your midwife this week. They help you move to a patch or gum [NHS].

**T10. Screen 0.3b mood card, Day 2 Myth 1, lie 4**
Current: "On average, people who stop feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021]."
Problem: true for smoking. The CDC says more research is needed for vaping [CDC]. Say so, and it becomes stronger, not weaker.
Line for vapers (Myth 1, reply if True):

> "Most people think so, and it does feel true in the moment. But between puffs, nicotine withdrawal makes you tense. The next puff only eases it. Nicotine addiction is a source of stress [CDC]. In studies of people who stopped smoking, stress and worry went down a few weeks later [Cochrane 2021]. Vaping has less research so far. The nicotine loop is the same."

**T11. Emergency screen small text and "What to tell them"**
Current: "But smoking raises the risk of heart attack and stroke for years [CDC]." and "I stopped smoking on [date of last puff]."
Line for vapers:

> Tell them: "I stopped vaping on [date of last puff]."

Hide the "smoking raises the risk" sentence for `vapeOnly` who never smoked.

### P1: the persuasion fails

**T12. Screen 0.1 Welcome, 7.3 scene 12, 7.4 promise, badges, pushes: "non-smoker"**
Current: "After this, you are a non-smoker." / "I am a non-smoker from today." / "Your first night as a non-smoker."
Problem: I am one already. The app's biggest moment gives me nothing new.
Rewrites for every user (they work for smokers too):

> **0.1:** On Day 7, you have one last cigarette or one last vape. After this, you are free of nicotine.

> **7.3 scene 12 on-screen text:** You are free

> **7.3 scene 12 voice-over:** This was your last puff. (pause 2s) From this moment, you are free of nicotine. Not someone trying to stop. A person who doesn't smoke or vape. You have walked out of the trap. (pause 2s) Next, you make your promise. Tap Done when you're ready.

> **7.4 promise, line 1:** I am free of nicotine from today. I don't smoke or vape.

> **Day 7 badge message:** You are free of nicotine.

> **Day 7 evening push:** Your first night free. Your sleep script is ready.

> **Day 1 milestone message:** One full day free of nicotine. The first day is a big one. Your night script is ready for tonight.

The full "non-smoker" list is long: 7.6, 7.8, the Day 1 milestone, every script ending "I am a non-smoker", and the trigger scripts. For `vapeOnly`, each "I am a non-smoker" becomes "I am free".

**T13. Screen 0.1b: nobody asks if I ever smoked**
Problem: the two vapers need opposite messages. The ex-smoker needs praise and a guard. The never-smoker needs "this is only about nicotine".
New question after 0.1b, for `vapeOnly`:

> **Question:** Did you smoke before you vaped?

> **Options:** Yes, I switched / No, I never smoked / I still smoke now and then

> **Reply if "Yes, I switched":** "You already did the hardest part. You stopped smoking. Vaping is far less harmful than smoking [NHS]. This week is the last step: no nicotine at all."

> **Field after "Yes, I switched":** When was your last cigarette? (Month and year. Your best guess is fine.)

> **Reply if "No, I never smoked":** "Thank you. Then this week is about one thing: nicotine. The NHS says people who don't smoke should never vape [NHS]. This week gets you back to where you started. Free."

> **Reply if "I still smoke now and then":** "Thank you for being honest. Then you use both, and we tick Cigarettes for you. On Day 7, you stop both."

Dev note: store `everSmoked` and `lastCigarette`. "I still smoke now and then" moves the user to `dual`.

**T14. Screen 0.2 Question 2: "How many times a day do you smoke or vape?"**
Current helper: "For a vape, count each time you pick it up for a few puffs." Options top out at "31 or more".
Problem: I never count. I pick it up 100 times, or I never put it down. My honest answer is "31 or more" with no thought, so the score tells the app nothing. The Heaviness of Smoking Index counts cigarettes [Heatherton 1989]. The file's own fact list (item 2) asks the advisor to confirm it for vapes.
Lines for vape-only users (bands for the advisor to set, see the Penn State index [Foulds 2015]):

> **Title:** Your nicotine

> **Question 2:** How long does one pod or one disposable vape last you?

> - More than a week
> - 4 to 7 days
> - 2 to 3 days
> - One day or less

> **Question 2b (not scored):** Do you vape in bed, or wake up at night to vape? Yes / No

> **Extra line when Question 1 is "Within 5 minutes":** You reach for your vape within 5 minutes of waking. Doctors read this as a strong pull toward nicotine [Heatherton 1989]. It is not a judgement. Your body runs low on nicotine overnight, and it asks for more the moment you wake.

This extra line is the single strongest fact the app holds about me. Today the app scores it and says nothing.

**T15. Day 3 as a whole: 5 minutes of smoke, 24 seconds of vape**
Current Home title: "What smoke does to your body". Scene 10: "Vapes don't burn tobacco, so they make far fewer harmful chemicals than smoke [NHS]. But the vapour still has some."
Problem: see section 1. "The vapour still has some" is the weakest true sentence available. The CDC names what "some" is.
Fix: a vape-only cut of video 3.1 (scene table in section 4, V4) and a vape-only fact card set (section 3). New Day 3 title and day line for `vapeOnly`:

> **Day title:** What nicotine does to your body

> **Day line:** See what a vape does inside you, and what is still unknown.

Scene 10 voice-over, stronger and still fair, for every user:

> What about vapes and heated tobacco? Vapes don't burn tobacco, so they make far fewer harmful chemicals than smoke [NHS]. But vape mist is not water. It carries nicotine, tiny particles which reach deep into your lungs, and metals like nickel, tin and lead [CDC]. Nicotine speeds up your heart and keeps you hooked [NIDA]. And nobody knows the long-term effects yet [NHS]. Heated tobacco is still tobacco, and it still gives off harmful chemicals [WHO 2023].

**T16. Day 2 quiz: the myths are a smoker's myths**
Current: Myth 3 "Smoking is my only break." Myth 4 "Vaping is harmless."
Problem: I don't take breaks. I vape at my desk. And Myth 4 is one card of five, when it is my whole belief system. My real beliefs are missing.
Myths for vape-only users (replace Myths 1 and 3 wording, keep Myth 4, add these):

> ### Myth: "It's only flavoured water vapour."

> **Reply if True:** "Many people think so. Vape mist is not water. It carries nicotine, tiny particles which reach deep into your lungs, and metals like nickel, tin and lead [CDC]. It has far fewer harmful chemicals than smoke [NHS]. Far fewer is not none."

> ### Myth: "I'm not hooked. I vape because I like it."

> **Reply if True:** "It feels like a choice. Here is a fair test. On Day 0, you told us how soon you vape after waking. Doctors use this one answer to measure the pull of nicotine [Heatherton 1989]. People who like something wait for a good moment. People who need it reach for it first."

> ### Myth (users who switched from cigarettes): "If I stop vaping, I'll smoke again."

> **Reply if True:** "Lots of people fear this. Vaping helped you leave cigarettes. It was a real win, and it stays yours. Now you have tools you did not have then: a plan, a script and quit medicines. One rule keeps you safe. Never swap back to cigarettes. A vape is far less harmful than a cigarette [NHS]. Your plan is neither."

Myth 4, reply if True, stronger and still fair:

> "Many people think so. Here is the fair picture. Vaping is far less harmful than smoking [NHS]. If you switched from cigarettes, you did your body a big favour. But less harmful is not the same as harmless. Vape mist carries nicotine, tiny particles and metals like nickel and lead [CDC]. And nobody knows the long-term effects yet [NHS]. Nobody has vaped for 30 years. The answers come later."

**T17. Screen 2.2 video scenes 5 to 9: the "Takes" pan holds smoker costs**
Current: "The stairs feel steeper. The morning cough comes back every day." / "Standing outside in the heat or the rain." / "Children smell it on your clothes."
Problem: none of these happen to me. My pan looks empty, so the feathers win.
Voice-over for the vape cut:

> **Scene 6, on-screen "Your control":** Next, your control. When did you last go a whole day without it? You check your pocket before you leave home. Your stomach drops when the battery dies. You reach for it before you say good morning. You did not choose any of this. Nicotine did.

> **Scene 7, on-screen "The unknown":** Then, the unknown. Vaping is far less harmful than smoking [NHS]. But the mist still carries nicotine, tiny particles and metals [CDC]. And nobody knows what 20 or 30 years of it does [NHS]. You are paying for a risk nobody is able to measure yet.

> **Scene 8, on-screen "Your attention":** Then, your attention. A vape needs no break. It takes a few seconds, again and again, all day. In the middle of work. In the middle of a film. In the middle of a talk with someone you love. Part of you is always with the vape.

> **Scene 9, on-screen "The people you love":** And last, the people you love. Children copy what adults do [NHS]. Some people with asthma react to vape mist [NHS]. And the people near you watch you reach for it all day.

**T18. Screen 4.1 Calculator: hours per year**
Current: "How long does one cigarette, vape break or shisha session take you?" then "[hours per year] hours a year spent smoking or vaping."
Problem: I don't take vape breaks. Uses per day times 5 minutes gives me a number I know is fake, because I was working the whole time.
Lines for vape-only users (hide the small question and Line 3):

> **Title:** What vaping costs you

> **Line 3 (big number):** about [pick-ups per year]

> **Label:** times a year you reach for your vape

> **Under it:** Each one takes seconds. Together, they show who is in charge.

> **Example:** 3 disposables a week at [example vape price] each adds up to [example vape total] a year.

Dev formula: pick-ups per year = uses per day × 365. Example vape total = example vape price × 3 × 52.

**T19. Screen 1.3 card 2: "before each one, stop for a few seconds"**
Problem: there is no "each one". A vape has no start and no end. This task fails in the first hour.
Line for vapers (add under the task):

> A vape has no end, so make one. Take your usual puffs, then put it down, out of your hand. Each time you pick it up again, stop for a few seconds first. Notice the craving. Give it a name. Count the pick-ups if you are able. The number often surprises people.

This is not a cut-down. I vape the same amount. I only start to see it.

**T20. Screen 1.1 video scene 3 and scene 6 voice-over**
Current: "Most people coughed. It tasted bad." / "Smoking to feel normal" / "you stop smoking to feel good. You smoke to feel normal."
Problem: my first vape tasted like mango. No cough. This is why it caught me, and the app misses its best line.
Voice-over for the vape cut:

> **Scene 3:** Think back to your first vape. It tasted sweet. Mango. Mint. Blue ice. No cough. No bad smell. It did not feel like a risk. Nicotine came wrapped in a nice taste and good moments.

> **Scene 6, on-screen "Vaping to feel normal":** And what fixes the edgy feeling fastest? More nicotine. So the puff seems to help. But it only fixes the dip the last one made. A cigarette ends. A vape never does. It sits in your hand all day, so you top up before you feel the dip. This is the trap. Over time, you stop vaping to feel good. You vape to feel normal.

> **Scene 7:** The trap also tells you a story. It says you vape because you like the taste. Because you choose it. Because it's not smoking, so it doesn't count. You believe the story because the trap wrote it.

**T21. Screen 2.2a: the lies are a smoker's lies**
Current lie 1: "Smoke this one and you'll feel better." Lie 8: "Vaping doesn't count." Truth 3: "This one costs your money and your breath."
Problem: lie 8 speaks to a smoker who thinks of a vape. My lie runs the other way.
Lines for vape-only users:

| Lie | The craving says | The truth | Source tag |
|---|---|---|---|
| 1 | "One puff and you'll feel better." | You'll feel less edgy for a few minutes. The edgy feeling came from the last puff wearing off. Vaping only fixes what vaping caused. | [NIDA] |
| 2 | "One puff won't hurt." | A vape has no last puff. One turns into an evening. Nicotine reaches your brain within seconds and asks for more. | [NIDA] |
| 3 | "You deserve it. It's been a hard day." | A reward leaves you better off. This one costs your money and your freedom. Rest, food or a call to a friend is the real reward. | [CDC] |
| 8 | "At least it's not a cigarette." | True. And it is still nicotine. A vape is far less harmful than a cigarette. It still keeps you hooked, and nobody knows the long-term effects yet. | [NHS] |
| 11 (users who switched) | "One cigarette is better than going back to the vape." | It is the other way round. Smoke is far more harmful than vape mist. A cigarette is the worst swap there is. Ride the wave. | [NHS] |
| 12 | "Keep one vape, only for emergencies." | A craving is not an emergency. A vape in the drawer is a slip waiting for a bad day. Clear it out. | (no health claim) |

Closing card for vapers:

> Next time a craving talks, name the lie. Then read the truth. The craving passes whether you puff or not.

**T22. Day 5: every offer is "a smoke"**
Current default line: "No thanks, I don't smoke." Situations: a smoke break, a shisha night, a midwakh at a wedding.
Problem: I say "I don't smoke" today, with a vape in my hand. My real risks are a friend's new flavour, the shop till, and my own old vape in a coat pocket.
Lines for vape-only users:

> **Card 1:** "No thanks, I don't vape."

> **Card 3:** "I'll come for the chat, not the vape."

> **Card 4:** "No thanks, I'm off nicotine."

> ### Situation: A friend holds out their vape and says, "Try this flavour."

> - A. Smile, say "No thanks, I don't vape now", and ask about their week. **(best answer)**
> - B. Take one puff. It's only a taste.
> - C. Tell them vaping is bad for them.

> **Reply if B:** "One puff feels small. But it is nicotine, and it reaches your brain within seconds [NIDA]. This is how the trap opens again. Try this: smile, say 'No thanks, I don't vape now', and ask about their week."

> **Reply if C:** "You don't have to make anyone else stop. A short, friendly no is enough."

> ### Situation: You find your old vape in a coat pocket.

> - A. Don't test it. Put it straight in a bag for the recycling point, and text your buddy. **(best answer)**
> - B. Check if it still works.
> - C. Keep it in a drawer, in case.

> **Reply if B:** "Checking if it works is the craving talking. One test puff is a slip. Try this: put it straight in a bag for the recycling point, and text your buddy."

**T23. Day 4 video and exercise 4.3b: my vape places**
Current: "Where are your smoking things?" Options include "Balcony, garden or my smoking spot".
Lines for vape-only users:

> **Title:** Where are your vapes?

> **Body:** Tick every place where you keep a vape, pods, liquid or a charger. Add the shop or the website where you buy them.

> **Options:** Bedside table / Desk / Sofa / Car / Coat pockets / Bag / Bathroom / A spare in a drawer / The shop near me / A website or delivery app

> **Helper for "A website or delivery app":** Delete the saved basket and the app today. It takes one minute.

### P2: wording which loses me

**T24. Home day titles and pushes**
Current: "Why do I smoke?" / "What does smoking cost you each year?" / "Easy ways to say no to a smoke."
Lines for vape-only users:

> **Day 1 title:** Why do I vape?

> **Day 4 line:** What does vaping cost you each year?

> **Day 5 line:** Easy ways to say no to a puff.

**T25. Screen 1.2 trigger options**
Current: coffee, meals, stress, boredom, breaks at work, car, friends or shisha, alcohol.
Extra options for vapers:

> - As soon as I wake up
> - In bed
> - At my desk
> - With my phone in my hand
> - While I game or watch something
> - In the bathroom
> - Whenever it is in reach

**T26. Script 6 trigger scripts: none for desk or bed**
The Tools screenshot lists Coffee, After meals, Stress, Driving, Drinking alcohol, Breaks with colleagues. "This is when I used to light up" and "The car is clean now. It smells fresh" are smoker lines.
New scripts for vapers:

> ### At my desk

> I'm at my desk. My hand went to where my vape used to sit. (pause)

> My hand learned this move. It made it all day long. (pause)

> If the pull comes, then I pick up my water and take three slow sips. If it stays, then I stand up and walk for 2 minutes. (pause)

> The work is still here. The vape is gone. I am free.

> ### In bed

> I'm in bed. This is where I took my first puff of the day, and my last. (pause)

> My bed is for sleep now. (pause)

> If the pull comes, then I breathe 4-7-8, four times. If I wake up and reach for it, then I drink some water and lie back down. (pause)

> Nothing under my pillow. Nothing on the table. I am free.

**T27. Screen 6.1 video voice-over (works for every user, no second recording needed)**
Current: "Everyone who stops smoking feels them" / "A cigarette ends this one craving." / "Don't think about a cigarette."
Rewrites:

> **Scene 2:** After you stop, you'll feel cravings sometimes. It's normal. Everyone who stops nicotine feels them, most of all in the first weeks.

> **Scene 4:** Remember this. The craving passes whether you puff or not. A puff ends this one craving. But it also teaches your brain to send the next one, and the next.

> **Scene 5:** Most people try to fight a craving. They grit their teeth and tell themselves, "Don't think about it." But fighting a wave only knocks you over.

**T28. Screen 7.3 scene 9: "Put it out"**
Current: "Press the cigarette out until the smoke stops, or switch your vape off."
Problem: a disposable has no off switch. Nothing ends. The ritual needs an ending I am able to feel.
Line for vapers:

> **On-screen text:** Put it down

> **Voice-over:** Now put it down. Take it out of your hand and drop it in the bag. (pause 3s) This was your last puff. (pause 5s) From this minute, no more nicotine goes into your body.

**T29. Screen 7.0 Question 1 and 7.8 Tonight**
Current: "Are you somewhere you're allowed to smoke, outside and away from children?" / "keep away from the places where you used to smoke or vape."
Problem: I vaped in my bed and at my desk. Keeping away from them is not possible.
Lines for vapers:

> **7.0 Question 1:** Are you somewhere you're allowed to vape, away from children?

> **7.8:** You vaped at your desk, on the sofa and in bed. So change one small thing in each place tonight. Put a glass of water where your vape used to sit. Charge your phone away from your bed.

**T30. Screen 6.5 Day 6 complete**
Current: "Keep one cigarette, or your vape for one last session. Nothing more."
Line for vapers:

> Tomorrow is your last puff. Keep your vape for one last session. Don't buy a new pod or a new disposable for it. What is left is enough.

**T31. Progress tab Block 4**
Current (screenshot): "cigarettes and vapes not used. Based on the 15 a day you told us about on Day 0."
Problem: "15 vapes not used" reads as 15 devices.
Line for vapers:

> **Label:** times you did not reach for a vape

**T32. Screen 0.5 helper and 3.3 helper**
Current: "Examples: my kids, my lungs, my money, my breath, my fitness." / "It might be your lungs, your heart, your teeth, your breath."
Lines for vapers:

> **0.5:** Examples: my money, my freedom, my focus, my sleep, my kids, not needing it in my hand.

> **3.3:** There is no wrong answer. It might be your heart, your lungs, being hooked, or not knowing the long-term effects.

> **3.3 reply after saving:** "Thank you. Here is the good news about this worry. The day you stop, the nicotine stops. And the unknown risk stops growing. You are 4 days away."

**T33. Share privacy line, diary name, clinic list**
Current: "Your name and smoking stay private." / "Your smoking diary" / "Get help to stop smoking".
Rewrites for every user:

> Your name and what you use stay private.

> **Title:** Your diary

> **Clinic list title:** Get help to stop smoking or vaping

> **Clinic list top line:** Here are places near you which help people stop. Many also help with vaping. Ask when you call.

**T34. Morning and night pushes, milestones**
Current: "Your lungs had a night of clean air." / "No smoke tonight. Your lungs get to rest." / "365 days of clean air."
Lines for vapers:

> **Morning 1:** Good morning. Day [day X] free. You woke up and did not reach for it.

> **Night 2:** Time to wind down. No nicotine tonight. Your body gets real rest.

> **Day 365:** One year free. 365 days of your own choices. Tap to see your year.

**T35. Exercise D.6 "Using more before Day 7"**
Current: "Each extra cigarette adds harm to your body. [US Surgeon General 2014]"
Line for vapers (advisor to confirm):

> Day 7 doesn't need extra puffs before it. More nicotine now makes the first days harder.

**T36. Dual users: the app never tells them "both is not half"**
The CDC says using both is not an effective way to protect your health [CDC]. The WHO goes further [WHO]. Fact card 5 (Hackshaw) already carries the point for cigarettes.
Fact card for dual users (3.2, after card 5):

> **Big text:** Both is not half

> **One line:** Smoking a few and vaping the rest does not protect your health [CDC]. Even one cigarette a day keeps a big part of the heart risk [Hackshaw 2018]. On Day 7, both go.

Lie for dual users on 2.2a:

> **The craving says:** "Stop the cigarettes. Keep the vape for now."

> **The truth:** A vape is far less harmful than a cigarette [NHS]. But most people who keep one end up using both. Using both does not protect your health [CDC]. Your goal is to be free of both.

Advisor: the middle sentence needs a source or removal.

**T37. Heated tobacco is filed under "vapers"**
The dev note on 0.1b shows "Line for vapers" to heated tobacco users. For the ritual, this is right. For health facts, it is wrong: heated tobacco is tobacco [WHO 2023]. The notes also disagree on counting: the team note says "each time you pick it up", the diary says "one heated tobacco stick". Use the stick. Heated tobacco users stay on the `smoke` fact track, with this honest line on the timeline:

> These numbers come from studies of cigarettes. Heated tobacco is newer, so nobody has the same numbers for it yet [WHO 2023].

---

## 3. Health claims and timeline cards: true for a vape-only user?

"Vape-only" here means a person who does not smoke now. Verdicts: **Yes** (true for them), **No** (false or not about them), **Unknown** (no NHS, CDC or WHO support found for vape-only users).

A rule for the build: a vape-only user who switched from cigarettes keeps the smoker timeline too, but it runs from `lastCigarette`, under its own heading. Three years after their last cigarette, the 1-year heart card is already reached. This is true, it is a big win, and no other app gives it to them.

> **Heading for users who switched:** Your body since your last cigarette

> **Intro:** You stopped smoking in [last cigarette month and year]. These wins are yours already. Stopping the vape keeps them safe.

### 3a. Body healing timeline (12 cards)

| When | Current card | Vape-only? | Why, with source | What a vape-only user should see instead |
|---|---|---|---|---|
| 20 minutes | Your heart rate is coming back to normal. [NHS] | Unknown as a timed claim. The direction is true. | Nicotine speeds up the heart [NIDA]. The 20-minute figure is from cigarettes [NHS]. | "Nicotine speeds up your heart. From now, it gets a rest. [NIDA]" |
| 8 hours | Carbon monoxide has dropped by half. Oxygen is going back up. [NHS] | No | Vape mist has no carbon monoxide [NHS]. | "Most of your last dose of nicotine has left your blood. The edgy feeling is your body asking for more. It passes. [Benowitz 2009]" |
| 48 hours | Carbon monoxide like a non-smoker's. Taste and smell getting better. [NHS] | No (carbon monoxide). Unknown (taste and smell). | Same as above. No source for taste and smell in vapers. | "Two days free. Cravings are often strong now. Each one you ride is a win. [NHS]" |
| 72 hours | Breathing feels easier. Energy is going up. [NHS] | Unknown | The NHS figure is for smoke. | "Three days free. Withdrawal is often at its worst about now. From here, it eases. [NHS]" |
| 1 week | Withdrawal is often worst in the first week. On average, it lasts 3 to 4 weeks. [NHS] | Yes | Nicotine withdrawal is the same. The NHS lists the same signs for people who stop vaping [NHS]. | Keep the card. |
| 2 to 12 weeks | Blood flows better. Walking and running get easier. [NHS] | Unknown | A smoke figure. | "For most people, withdrawal is over. Focus and mood settle. [NHS] [CDC]" |
| 1 to 9 months | Coughing and shortness of breath ease. [US Surgeon General 1990] | Unknown | Vape mist carries tiny particles which reach deep into the lungs [CDC], but no source gives a recovery time. | "Months free. No vape mist in your lungs since Day 7. [money saved] saved." |
| 9 months | About 270 days free. [money saved] saved. | Yes | No health claim. | Keep the card. |
| 1 year | Heart disease risk about half a smoker's. [US Surgeon General 1990] | No | It compares with a smoker. The NHS says nicotine does not cause heart disease [NHS]. | "One year free of nicotine. [money saved] saved. [pick-ups] times you did not reach for it." |
| 5 years | Stroke risk keeps going down. Mouth, throat and voice box cancer risk halves. [CDC] | No | Smoke facts. | Hide. Show under "Your body since your last cigarette" for users who switched. |
| 10 years | Risk of dying from lung cancer about half a smoker's. [NHS] | No | Smoke fact. | Hide. Same as above. |
| 15 years | Heart disease risk close to a non-smoker's. [CDC] | No | Smoke fact. | Hide. Same as above. |

Timeline intro for vape-only users:

> Here is what changes after your last puff. Vaping is newer than smoking, so there are fewer numbers. We only show you what is known.

This one sentence earns more trust from a vaper than any card.

### 3b. Fact cards 3.2 (5 cards)

| Card | Current | Vape-only? | Source | What a vape-only user should see instead |
|---|---|---|---|---|
| 1 | 20 minutes: heart rate starts to come back to normal. | Unknown as timed | [NIDA] [NHS] | "Seconds. Nicotine reaches your brain within seconds of a puff. This is why it hooks so fast. [NIDA]" |
| 2 | 48 hours: taste and smell get better. | Unknown | none found | "Not water. Vape mist carries nicotine, tiny particles and metals like nickel, tin and lead. [CDC]" |
| 3 | 2 to 12 weeks: blood flows better. | Unknown | none found | "3 to 4 weeks. On average, this is how long withdrawal lasts. Then the pull fades. [NHS]" |
| 4 | 1 year: heart risk about half a smoker's. | No | [NHS] | "Unknown. Nobody knows the long-term effects of vaping yet. Vapes are too new. [NHS]" |
| 5 | Even one a day (cigarettes). | No for vape-only. Yes for dual users. | [Hackshaw 2018] | "Never for non-smokers. The NHS says people who don't smoke should never vape. [NHS]" Users who switched see: "Far less harmful than smoking. You already made the big step. This is the last one. [NHS]" |

### 3c. Every other health claim in the copy

| Claim (where) | Vape-only? | Source and note | What a vape-only user should see instead |
|---|---|---|---|
| Nicotine reaches the brain in seconds and releases dopamine (1.1 scene 5) | Yes | [NIDA] | Keep. |
| Nicotine is highly addictive (1.1 scene 8) | Yes | [NHS] [WHO] [NIDA] | Keep. |
| Most adults who smoke want to stop (1.1 scene 8) | No | [CDC] counts smokers. | "More than 100 million people vape [WHO 2025]. Getting caught says nothing bad about you." Advisor to confirm the number. |
| Withdrawal makes you tense, and the next one eases it (Myth 1, lie 1, lie 4) | Yes | [CDC]: nicotine addiction is a source of stress, and withdrawal feeds a cycle. | Keep, with "puff" in place of "cigarette". |
| People who stop feel less anxious a few weeks later (Myth 1, mood card, lie 4) | Unknown | [Cochrane 2021] studied smokers. [CDC] says more research is needed for vaping. | See T10. |
| Withdrawal harms focus, and focus settles in weeks (Myth 2, lie 5) | Yes | [NHS] lists trouble concentrating for people who stop vaping. | Keep. |
| Vaping is far less harmful than smoking, not harmless, long-term effects unknown (Myth 4, lie 8, team note) | Yes | [NHS], close to word for word. | Keep. Add the CDC list (T16). |
| Quit medicines about double your chance (0.2, 0.4c, 6.3b, Myth 5) | Unknown | [Cochrane 2023] is smoking. [Cochrane 2025]: varenicline helps some, low certainty. Nicotine replacement: no clear answer. | See T6. |
| Up to 3 times more likely with a stop smoking service (0.4c, 6.3b) | Unknown | [NHS] figure is for smoking. | Hide for vape-only. |
| Withdrawal is worst in week 1 and lasts 3 to 4 weeks (Myth 5, 6.1, 7.7) | Yes | [NHS] | Keep. |
| Withdrawal is not dangerous (0.4a, 6.1, 7.7) | Yes | [NHS], and see fact list item 8. | Keep. |
| Most people who smoked in week 2 were smoking 6 months later (lie 2) | Unknown | [Kenford et al. 1994] studied smokers on patches. | See T21, lie 2. |
| Some people put on weight (lie 10) | Unknown | [NHS] page is about smoking. Hunger is a listed sign for vapers [NHS]. | "You might feel hungrier for a few weeks. Regular meals, water and walks help. [NHS]" |
| Smoke damages airways and lungs. Stairs feel steeper. Morning cough (2.2 scene 6) | No | [CDC] is about smoke. | See T17, "Your control". |
| Smoking harms nearly every organ. Heart disease and stroke 2 to 4 times more likely (2.2 scene 7, 3.1 scene 5) | No | [NHS]: nicotine does not cause heart disease or stroke. | See T17, "The unknown". |
| No safe level of second-hand smoke. Children smell it on your clothes (2.2 scene 9) | No | Smoke only. For mist, [NHS] says don't vape near babies and children, and some people with asthma are sensitive. [WHO] says mist raises indoor particles. | See T17, "The people you love". |
| More than 7,000 chemicals, about 70 cause cancer (3.1 scene 2) | No | [CDC] says vape mist has fewer chemicals than smoke, and is still not safe. | "Vape mist has far fewer chemicals than smoke [NHS]. It still carries nicotine, tiny particles and metals [CDC]." |
| COPD. 7 in 10 lung cancers (3.1 scene 3) | No | Smoke. | Hide in the vape cut. |
| Carbon monoxide takes the place of oxygen (3.1 scene 5) | No | [NHS]: no carbon monoxide in vape mist. | Hide in the vape cut. |
| Nicotine makes the heart beat faster and raises blood pressure (3.1 scenes 5 and 10) | Yes | [NIDA], and [NASEM 2018] for vapes. Do not link it to heart disease [NHS]. | Keep. |
| Tobacco smoke causes cancer in 9 body parts (3.1 scene 7) | No | [IARC] [CDC] are about tobacco smoke. | Hide in the vape cut. |
| Cancer risk falls after stopping (3.1 scene 8) | No | Smoke. | Hide in the vape cut. |
| Smoke dulls taste and smell, stains teeth, harms gums (3.1 scene 9) | No (stains). Unknown (the rest). | Smoke facts. | Hide in the vape cut. |
| Vapes make far fewer harmful chemicals. Nicotine keeps you hooked (3.1 scene 10) | Yes | [NHS] [NIDA] | Keep and extend (T15). |
| Heated tobacco still gives off harmful chemicals (3.1 scene 10) | Yes | [WHO 2023]. The page failed to load today. Advisor to confirm. | Keep. |
| Tobacco kills more than 7 million a year (3.1 scene 12) | No | [WHO] counts tobacco. No vaping death count belongs here. | Hide in the vape cut. |
| Breathing gets easier. Taste and smell come back (Scripts 1 to 4, 7.5 scene 6) | Unknown | No source for vapers. | See T7. |
| The same coffee feels stronger after stopping (6.3, exercises 6.4c) | No | A tobacco smoke effect [NICE NG209, advisor to confirm]. | See T3. |
| Medicine levels change when you stop (0.4b, 7.0, doctor card) | No | Same smoke effect. | See T4. |
| Nicotine kept my body tense and awake (Script 4 Version C) | Yes | Nicotine is a stimulant [NIDA]. Sleep trouble is a withdrawal sign [NHS]. | Keep. |
| Sleep problems after stopping pass within weeks (6.3) | Yes | [NHS] lists sleep trouble for people who stop vaping. | Keep. |
| Smoking in pregnancy raises the risk of miscarriage, early birth and low birth weight (0.4b) | No as written | [CDC]: nicotine harms a growing baby, and vaping in pregnancy is linked to low birth weight and early birth. | "Nicotine harms a growing baby's brain and lungs [CDC]. The safest choice is no nicotine. Your midwife helps you get there." And T9. |
| Smoking raises heart attack and stroke risk for years (Emergency screen) | No | Smoke. | Hide for vape-only users who never smoked. |
| Shisha and midwakh facts (3.1 scene 11) | Not about them | [WHO 2005] | Hide unless ticked. |

### 3d. True facts the app does not use yet

| Fact | Source | Where to use it |
|---|---|---|
| Vape mist carries metals (nickel, tin, lead), tiny particles which reach deep into the lungs, and chemicals which cause cancer. | [CDC] | Day 2 myth, Day 3 scene 10, fact card 2 |
| People who don't smoke should never vape. | [NHS] | 0.1b reply, fact card 5 |
| Nicotine addiction is a source of stress. | [CDC] | Myth 1, lie 4, Stress script |
| The NHS lists three reasons people stop vaping: to break free of nicotine, worry about long-term health, and money. | [NHS] | 0.5 helper, Day 2 closing card |
| Going back to a vape is much better than going back to smoking. | [NHS] | 7.7, slip flow, lie 11 |
| Faulty vape batteries cause fires, most often while charging. | [CDC] | 7.1 disposal line |
| Vape liquid is a poison risk for small children. | [CDC] | 4.3b "Where are your vapes?" for users who wrote "my kids" |
| Children copy adults who vape. | [NHS] | 2.2 scene 9 vape cut |

---

## 4. Video findings

Frames checked: `/tmp/vframes/sheet_*.png` (28 frames, 300 px wide). One fact from the code first: `motifs.person()` accepts `hold='vape'`, but no scene in `scenes.py` uses it. Every person who holds something holds a cigarette, a cup or a phone. And `assets/videos/` has one `Day7_The_last_puff.mp4`, though the script note says "Vape users see the same scenes with a vape". The vape render does not exist.

**V1. Day 7 "The last puff": no vape render (highest priority)**
Frames: scene 2 shows a cigarette and a vape in one palm, with the cigarette 3 times larger. Scene 5 shows the person with a lit cigarette and grey smoke, caption "Sweet?". Scene 6 shows a grey smoke plume. Scene 9 shows a cigarette pressed into an ashtray under "Put it out".
Problem: this is my ritual, and I watch a man smoke. "Sweet?" under a cigarette is odd for everyone.
Fix: add `LAST_PUFF_VAPE` in `scenes.py` and render `Day7_The_last_puff_vape.mp4`.

- Scene 2: `hand_object` draws only the vape, centred, at scale 1.6.
- Scenes 3 and 5: `M.person(..., hold='vape')`.
- Scene 6: `M.smoke(..., colour='#C5CFDB', a=0.3)`, wider and shorter than smoke.
- Scene 9: no ashtray. A hand lowers the vape into an open bag. On-screen "Put it down" (T28).
- Scene 12 on-screen: "You are free" (T12).

**V2. Day 7 scene 10 and Final Script scene 9: device dropped in a bin**
Frame: a bin with a red pack, a dark vape and a yellow lighter above it. Caption "Tie the bag and put it in the bin outside."
Problem: battery fire risk (T8).
Fix for the vape cut: draw a bag handed to a second person, or a collection box with a battery mark. Caption: "Take the bag to a vape recycling point."

**V3. Day 7 no-smoke version, scenes 2 and 3: two dashed outlines**
Frame: a dashed cigarette outline and a dashed vape outline. Voice-over: "Stale and strong, or sweet and fake."
Fix: draw only the user's product. For the vape cut, voice-over:

> Think of the smell. Sweet and fake. Mango, mint or ice. (pause 2s) Notice it's only a smell, without the memories wrapped around it.

**V4. Day 3 "Inside your body": needs a vape cut**
Frames: scene 2 caption "Cigarette smoke has more than 7,000 chemicals". Scene 3 grey lungs, "COPD". Scene 5 heart with "CO" tags. Scene 10 a clean vape and a heated tobacco stick on a shelf, caption "And nicotine still speeds up your heart and keeps you hooked."
Problem: scene 10 looks like the safe exhibit in a museum of harm. Visually, the vape wins.
Fix: render `Day3_Inside_your_body_vape.mp4`, about 3 minutes, from this table. Smoke scenes go. For users who switched, one scene of praise stays.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | The soft blue body outline turns slowly. | Day 3: Inside your body | Welcome to Day 3. Today, we look inside your body. We'll be fair. Vaping is not smoking, and we won't pretend it is. We show you what is known, and what nobody knows yet. | 16 |
| 2 | A vape and a cigarette side by side. A tall grey bar behind the cigarette. A short bar behind the vape. | Far less harmful than smoking | First, the fair part. Vapes don't burn tobacco. No tar. No carbon monoxide. Far fewer harmful chemicals than smoke [NHS]. If you switched from cigarettes, you did your body a big favour. | 16 |
| 3 | The short bar stays on screen. It grows three small labels: "Nicotine", "Tiny particles", "Metals". | Less is not none | But look at the short bar. It is not empty. Vape mist is not water. It carries nicotine, tiny particles which reach deep into your lungs, and metals like nickel, tin and lead [CDC]. | 16 |
| 4 | The brain with the see-saw from Day 1. A puff pushes one side up. It tips back. Then again, faster. | Seconds | Now, nicotine. It reaches your brain within seconds of a puff [NIDA]. Your brain pushes back. The dip comes. You puff again. With a vape in your hand all day, this loop runs from the minute you wake to the minute you sleep. | 20 |
| 5 | A heart, beating fast. A small vape icon beside it. | Your heart | Nicotine makes your heart beat faster and raises your blood pressure [NIDA]. Every puff. All day. | 9 |
| 6 | A calendar runs forward: 5 years, 10, 20, 30. The far end fades into a blank grey space with a question mark. | Nobody knows yet | Here is the part nobody likes. Nobody knows what 20 or 30 years of vaping does [NHS]. Vapes are too new. The studies are still running. Every person who vapes today is waiting for the answer. | 18 |
| 7 | The person from Day 1 at a desk. Their hand moves to the vape, again and again, as a clock spins. | Who is in charge? | So here is what is known for sure. Nicotine has you hooked. It decides when you reach. It was there before you got out of bed this morning. You don't need a lung picture to know this. You live it. | 17 |
| 8 | Soft breathing circle. | Breathe | Take a slow breath. (pause 3s) You are not here to feel scared. You are here to get the facts. And the facts have a second half. | 12 |
| 9 | The body outline fills with warm light. A timeline along the bottom: hours, days, weeks. | What changes when you stop | When you stop, the nicotine leaves your body within days [Benowitz 2009]. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. Then the loop goes quiet. Your heart gets a rest. And the unknown risk stops growing. | 20 |
| 10 | The person stands, calm. The vape sits on the table behind them. | In 4 days, you are free | In 4 days, you put it down for good. Next, you'll see what changes and when. Take a breath. Then tap Done. | 10 |

Total: about 154 seconds. Scene 2 for users who never smoked drops the last sentence.

**V5. Day 4 "The lost minutes": every scene is a smoker stepping away**
Frames: scene 1 a man stands apart from the dinner table with a lit cigarette. Scene 3 a parent with a cigarette by the football goal. Scene 6 caption "No smell on your hands when your child hugs you."
Problem: I never leave the table. The video describes a life I don't have, so I feel smug.
Fix: render a vape cut with the same clocks and a new first half. Replace `hold='cig'` with `hold='vape'`, and keep the person at the table.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | The family dinner. The person stays at the table, but looks down. One hand is under the table with a vape. The chat goes on around them. | (none) | Welcome to Day 4. Let's talk about attention. (pause 1s) You never leave the room to vape. So it feels like vaping costs you no time. Look closer. | 13 |
| 2 | Four quick shots: a hand pats a pocket at the front door. A hand reaches to a bedside table in the dark. A dead vape on a charger, the person waiting. A vape on a desk beside a keyboard. | (none) | You pat your pocket before you leave home. You reach for it before you open your eyes. You feel uneasy when the battery dies. You stop mid-sentence for a puff. Many people call this normal. It isn't. It's what nicotine asks of you. | 20 |
| 3 | A film plays. The person's eyes are on the vape, not the screen. A friend tells a story. The person nods and puffs. | Part of you was with the vape | Think of what those moments held. A film you half watched. A story you half heard. You were in the room. Part of you was with the vape. It was not your fault. It was the trap. | 16 |
| 6 | The same dinner. Both hands on the table. The person laughs and passes a dish. | Soon, all of you is here | Picture a whole evening with nothing in your hand. No checking your pocket. No looking for a charger. No stepping out of the moment every few minutes. | 13 |

Scenes 4, 5, 7 and 8 stay as they are. Scene 8 is 3 days away, as now.

**V6. Day 1 "The trap", scene 3: the first puff is a cigarette**
Frame: three teenagers at a wall. The middle one holds a lit cigarette. Captions follow the voice-over "Most people coughed. It tasted bad."
Fix for the vape cut: `M.person(..., hold='vape')`, a pale mist, and the voice-over from T20. Add three small coloured dots above the vape for flavours.

**V7. Day 1 scenes 4 and 6: the vape is a footnote, and the heading says "Smoking"**
Frames: scene 4 shows a coffee, a large lit cigarette, a calendar, a car and a small vape low on the right. Scene 6 heading "Smoking to feel normal", with a thought bubble holding a cigarette and a tiny vape (scale 0.35).
Fix for the vape cut: scene 4 shows a vape beside a pillow, a vape beside a keyboard, a vape in the car and the calendar. Scene 6 heading "Vaping to feel normal", and the bubble holds only the vape at scale 0.8. For the shared cut, change the heading to "Puffing to feel normal" and draw both objects the same size.

**V8. Day 2 "What nicotine gives you", scenes 6 and 9: the wrong weights**
Frames: scene 6 "Your breath", caption "The stairs feel steeper." Scene 9 caption "Children smell it on your clothes." The "Takes" pan holds a coin, lungs, a heart and a photo.
Fix for the vape cut: the pan holds a coin, a battery (control), a question mark (the unknown), an eye (attention) and the photo. Add `'battery'`, `'question'` and `'eye'` to `M.draw_small`. Voice-over from T17. Scene 4 already works for me: two people with cups, "None of them need nicotine."

**V9. Day 6 "Ride the wave": the pictures are right, two captions are not**
Frames: scene 4 caption "But it also teaches your brain to send the next one", fine. Scene 5 caption: "They grit their teeth and tell themselves, 'Don't think about a cigarette.'"
Fix: no new art. Re-record scenes 2, 4 and 5 with the lines in T27. They work for every user, so one file serves all.

**V10. Day 7 "Your script", scenes 4 and 6**
Frames: scene 7 caption "If someone offers me a cigarette or a vape, then I say my line", fine. Scene 4 in the code draws the scale with a coin, lungs and a heart. Scene 6 draws the glowing body for "My breathing is getting easier."
Fix for the vape cut: scene 4 uses the vape pan from V8. Scene 6 on-screen text "My body is learning to live without nicotine", with a calm heartbeat line in place of the lungs glow.

**V11. Still images in the app**
Screenshot `craving-lies.png`: the header art above "The lies a craving tells" is a white cigarette shape under a moon. For `vapeOnly`, draw the vape. Screenshot `_tools.png`: the "I smoked or vaped" row uses a cigarette icon. For `vapeOnly`, the row reads:

> **Row:** I vaped

> **One line:** Tell us. We'll help you start again.

**V12. Build plan for the renders**
Five new files, all from existing motifs plus three small icons: `Day1_The_trap_vape.mp4`, `Day2_What_nicotine_gives_you_vape.mp4`, `Day3_Inside_your_body_vape.mp4`, `Day4_The_lost_minutes_vape.mp4`, and `Day7_The_last_puff_vape.mp4`. Day 6 and the no-smoke Day 7 need a re-record only. The lesson player picks the `_vape` file when the user is `vapeOnly`. Dual users keep the main files.

---

## 5. Top 5 changes

1. **Sort every health fact by audience, and delete the false ones for vapers.** Add `vapeOnly`, `dual`, `everSmoked` and `lastCigarette` (T13). A vape-only user never sees carbon monoxide, cancer, COPD, "half a smoker's", the caffeine line or the medicine-level line as a fact about them (T1 to T4, section 3). Users who switched get the smoker timeline from the date of their last cigarette. This fixes the "fake fact" risk, and it adds the strongest praise in the app.

2. **Give vapers their own Day 3 and their own "Takes" pan.** Fair part first, then the CDC list, then "nobody knows yet", then control (V4, V8, T15 to T17). Today, Day 3 teaches a vaper they made the safe choice. The vape cut teaches them: far less harmful, not harmless, hooked, and waiting for an answer nobody has.

3. **Replace "non-smoker" with "free of nicotine" across the app.** Welcome, 7.3, the promise, the SOS script, badges, pushes and milestones (T7, T12). The end state the owner wants is "I don't smoke or vape, and I lose nothing". A vaper is already a non-smoker, so the word gives them nothing to become.

4. **Make control the cost, not minutes.** Vape-only users lose the hours calculator and "The lost minutes" as written, and gain pick-ups per year, the 5-minute-wake line, the "a vape has no end" idea, vaper triggers and vaper scripts (T14, T18 to T20, T25, T26, V5). This is the argument a vaper feels in their own day, and it needs no health claim at all.

5. **Fix the Day 7 ritual and add the safety guard.** Three counted puffs, "Put it down" in place of "Put it out", a vape render of the video, battery-safe disposal, and the "never swap back to cigarettes" rule in 7.7, the slip flow and the lies list (T5, T8, T28, V1, V2). Add honest medicine copy for vapers (T6). Without the guard, the app's one real way to harm an ex-smoker stays open.

**For the medical advisor:** T3 and T4 (smoke, not nicotine, drives the caffeine and medicine effects), T6 (Cochrane 2025 wording), T9 (pregnancy and vaping), T14 (dependence bands for vapers), the two [Benowitz 2009] lines, and every "Unknown" row in section 3.
