# Persona review: the non-smoker

Reviewer stance: I have never smoked or vaped. I read LastPuff as the partner, parent or friend of a smoker, as a curious outsider, and as an app-store reviewer. I know nothing about cravings from the inside. So I test two things: does each lesson make sense to a neutral reader, and would I hand this app to the smoker I love.

What I read and looked at: `content/full_scripts.md` (all of it, including 2.2a), `content/exercises.md` (Day 2, Day 3 support screens, 7.7b), `docs/SCOPE.md`, `scripts/video/scenes.py` and `motifs.py`, 40 frames pulled from the 8 videos in `assets/videos/`, and 12 emulator screenshots from `/tmp/smoke3/screens/`.

Every line marked "Rewrite:" follows the writing rules (no banned words, no em dashes, no semicolons, short sentences, "you"). New facts carry a source tag and are flagged for the medical advisor.

---

## 1. Overall reaction

**Would I recommend it? Yes, with five fixes first.**

What works for an outsider:

- The tone toward smokers is respectful. "Getting caught says nothing bad about you. It says the trap works." A partner reads this and thinks: good, nobody is shaming him.
- Day 3 keeps its promise ("this is not a horror film"). Every harm is paired with a healing fact, and every fact has a source.
- The safety design is careful: pregnancy, medicines, mood, "outside and away from children" on Day 7.
- Day 2's opening line, "Today, let's be fair to nicotine", is the most trust-building sentence in the app.

What breaks trust for an outsider. These matter because a smoker who catches the app in one stretch stops believing the rest:

1. **The app overclaims in places where it has already told the truth elsewhere.** Day 1 says a cigarette "only" fixes the dip. Day 2 says it gives "a short lift". The quiz marks "Smoking calms me" as False, then admits "it does feel true in the moment". A lie card says "You'll put on weight" is a lie, then says "Some people put on weight". The honest version (half true, and here is the missing half) persuades better than the flat version.
2. **The Day 7 ritual predicts the wrong feeling.** The voice says "For most people, nothing big happens." But the app's own model says a puff after a gap brings relief. If the user feels relief, the script is wrong at the one moment it must be right.
3. **Nothing in the app is for me.** I tick "None of these" and get "Great" and a share button. The person most able to help a smoker stop gets a dead end.
4. **"Keep smoking as normal" is never explained.** To a parent or partner, an app telling him to keep smoking for 6 more days, right after the cancer facts, looks wrong. One sentence fixes it. A "stop sooner if you want" line is also missing.
5. **Some video frames make smoking look pleasant.** The Day 7 puff frame is a smiling person with closed eyes in golden sunrise light. The Day 1 school frame is three smiling friends. Both look like the adverts the app argues against.

Does it reach "I am a non-smoker and I lose nothing"? It reaches "smoking costs more than it gives". The words "I lose nothing" or "I give up nothing I need" appear nowhere. The belief is implied on Day 2 and never stated, signed or repeated. Finding T19 adds it to the promise.

---

## 2. Text findings (prioritized)

### P1: fix before anything else

**T1. Screen 0.1b, reply to "None of these"**
- Current: "It looks like you don't smoke or vape right now. Great. LastPuff is for people who want to stop. Tap below if you want to help someone else."
- Problem: a dead end for three kinds of people. The supporter gets only a share button. The person who stopped 5 days ago and wants the SOS tools is turned away ("right now" hints at them, then drops them). The curious visitor sees nothing. "Share LastPuff" as the only action reads as a marketing ask.
- Rewrite: "You don't smoke or vape. Good. LastPuff is built for people who want to stop. What brings you here?"
- Rewrite (buttons): "I want to help someone stop" / "I stopped a short time ago" / "Close"
- Rewrite (after "I want to help someone stop"): "Thank you for being here for them. Your support helps them stop. Send them LastPuff, then read 5 ways to help."
- Rewrite (after "I stopped a short time ago"): "Well done. Your tools are open: the SOS script, the breathing and the craving lies."
- Note: the supporter card is new scope (see section 5). The button wording above works today with only the share action behind it.

**T2. Screen 7.3, scene 6 voice-over ("What changed?")**
- Current: "For most people, nothing big happens. A small buzz. A dry mouth. No problem solved. Whatever you felt, notice it. The promise was always bigger than the puff."
- Problem: Day 1 scene 6 taught the user the next cigarette "fixes the edgy feeling". A user who waited for this lesson feels relief on the first puff. The voice then says "nothing big happens". To a neutral reader the two lessons contradict each other, and the user's own body sides against the script. Predict the relief and name it. Then the feeling proves the lesson.
- Rewrite: "Wait a moment. Notice what changes. (pause 5s) You might feel a small buzz. You might feel relief. Relief is the dip ending. This puff fixed what the last one caused. Nothing more. No problem in your life got solved. The promise was always bigger than the puff."

**T3. Screen 2.1, the quiz as a whole**
- Current: "Here are 5 things people often believe about nicotine. For each one, tap True or False." All five answers are False.
- Problem: by the third card a neutral reader sees the pattern and taps False without reading. It feels rigged. The Day 1 teaser asks "Are they true?" and the honest answer for three of them is "partly".
- Rewrite (intro): "Here are 6 things people often believe about nicotine. Some are false. Some are half true. One is true. Tap what you think. There is no score."
- Rewrite (new item 6, answer True): "Most people who smoke want to stop."
- Rewrite (reply to item 6): "True. Most adults who smoke say they want to stop [CDC]. You are in the majority."
- Rewrite (closing card): "Well done. Each false belief kept the trap shut. Now you know the facts. Next, a short video."

**T4. Screen 2.1, Myth 1 reply if False**
- Current: "Right. Between cigarettes, nicotine withdrawal makes you tense. The next one eases the tension, so it feels like calm."
- Problem: the statement "Smoking calms me" describes a feeling the user has every day. Marking it flatly False tells them their own senses are wrong. The True reply already concedes "it does feel true in the moment". Say "half true" in both replies.
- Rewrite: "Half true, and the missing half matters. A cigarette calms you for a few minutes. But the tension it calms comes from the last one wearing off. On average, people who stop feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021]."

**T5. Screen 2.1, Myth 3 and Myth 5 statements**
- Current: "Smoking is my only break." and "Quitting means willpower and misery."
- Problem: "Smoking is my only break" is a statement about the user's own day. The app has no way to know it is false. Myth 5 is marked False, and the reply then lists 3 to 4 weeks of withdrawal, which a reader hears as "so some misery is true". Reword both so False is plainly right.
- Rewrite (Myth 3): "If I stop smoking, I lose my break."
- Rewrite (Myth 5): "Quitting is all willpower and months of misery."

**T6. Screen 2.2a, Lie 10**
- Current: Lie: "You'll put on weight." Truth: "Some people put on weight. Regular meals, water and walks help. The health gain from stopping is far bigger."
- Problem: the card calls it a lie and the first sentence of the truth confirms it. This is the clearest spot where an outsider says "the app is bending things". The lie is the conclusion, not the fact.
- Rewrite (the craving says): "You'll put on weight, so keep smoking."
- Rewrite (the truth): "Half true. Some people gain a few kilos. Regular meals, water and walks help. The health gain from stopping is far bigger."

**T7. Screen 2.2a, intro text**
- Current: "A craving talks to you. It sounds friendly, and it sounds like your own voice. But it tells lies. Here are the most common ones, and the truth behind each."
- Problem: several cards are half-truths (1, 3, 4, 10). Say so up front. A half-truth named as a half-truth is more convincing than a half-truth called a lie.
- Rewrite: "A craving talks to you. It sounds friendly, and it sounds like your own voice. Some of what it says is false. Some is half true, and the half-true lines are the hardest to spot. Here are the most common ones, and the truth behind each."

**T8. Screen 2.2a, Lie 1**
- Current: Truth: "You'll feel less edgy for a few minutes. The edgy feeling came from the last one wearing off. Smoking only fixes what smoking caused."
- Problem: good logic, but the card stops before the cost. Add the next craving, which is the deception the owner asked for ("you will feel better" is true for minutes and false for the day).
- Rewrite: "Half true. You'll feel less edgy for a few minutes. But the edgy feeling came from the last one wearing off. Smoking only fixes what smoking caused. Then it sets up the next craving."

**T9. Screen 2.2a, Lie 9**
- Current: Lie: "Now is a bad time to stop." Truth: "No time is perfect. Stopping helps your health at any age."
- Problem: the truth does not answer the lie. "Any age" is about being old. The lie is about a stressful week.
- Rewrite: "There is always a reason to wait. A busy week. A party. A bad day. The craving picks a new one each time. Stopping helps your health at any age [CDC]. Sooner beats later."

**T10. Screen 2.2a, four missing lies**
- Problem: as the person who lives with a smoker, these are the lines I hear most. None is on the list.
- Rewrite (lie 11, the craving says): "You like it."
- Rewrite (lie 11, the truth): "Check what you like. The coffee? The pause? The chat? Those stay. Today you rate one puff on its own. Then you know."
- Rewrite (lie 12, the craving says): "The harm is done. It's too late for you."
- Rewrite (lie 12, the truth): "Your heart rate starts to settle 20 minutes after your last puff [NHS]. After 1 year, your risk of heart disease is about half a smoker's [US Surgeon General 1990]."
- Rewrite (lie 13, the craving says): "You only have a few a day. It's fine."
- Rewrite (lie 13, the truth): "One cigarette a day still carries a big part of the heart risk of 20 a day [Hackshaw 2018]."
- Rewrite (lie 14, the craving says): "Your uncle smoked all his life and lived to 90."
- Rewrite (lie 14, the truth): "Some people are lucky. Tobacco kills up to half of the people who keep using it [WHO]."
- Note: lie 14 needs the advisor to confirm the WHO wording. Lie 11 points at the Day 2 "Notice each puff" task.

**T11. Screen 1.3 card 1, and 6 more places ("whether you smoke or not")**
- Current: "A cigarette or a vape only fixes the edgy feeling the last one left behind. And the craving fades on its own, whether you smoke or not."
- Problem 1: "only" contradicts Day 2 scene 2 ("First, a short lift"). Problem 2: "fades on its own, whether you smoke or not" confuses a neutral reader. If you smoke, the craving ends because you smoked. The line appears 7 times (1.3, 2.2a closing card, 6.1 scene 4, Script 1A, Final Script, 7.5 scene 3, hard-time post 7). Day 6 scene 4 has the clear version. Use its logic everywhere.
- Rewrite (1.3 card 1): "A craving says: 'You need this.' Here is the truth. A cigarette or a vape mostly fixes the edgy feeling the last one left behind. Wait a few minutes, and the craving fades on its own. You don't have to smoke to end it."
- Rewrite (scripts): "This one rises, it peaks, and it falls. It falls on its own. I don't have to smoke to end it."
- Rewrite (2.2a closing card): "Next time a craving talks, name the lie. Then read the truth. Wait, and the craving passes on its own."

**T12. Screen 0.1 Welcome**
- Current: "You do not have to stop today. You do not have to change how you smoke or vape before Day 7. No need to smoke more, either. Keep it as it is." and "On Day 7, you have one last cigarette or one last vape. After this, you are a non-smoker." and "Each lesson takes 20 to 30 minutes."
- Problem: three things. (a) No reason is given for waiting. A partner reads "keep smoking" and loses trust in the app. (b) No path for the user who wants to stop now. Only pregnant users are told to stop at once. (c) The Home card for Day 1 says "5 steps · about 10 min" (screenshot `_.png`) and the Day 1 push says "20 minutes". Three numbers for one lesson.
- Rewrite: "You do not have to stop today. Why wait until Day 7? You use 6 days to check the facts and set up your tools. Then you stop with a plan. Want to stop sooner? Good. Stop today and keep doing one lesson a day."
- Rewrite: "On Day 7, you have one last cigarette or one last vape. From then on, you don't smoke or vape."
- Rewrite: "Each lesson takes 10 to 30 minutes."
- Note: a "stop sooner" user needs the no-smoke Day 7. The rule exists already (7.0 Question 3).

**T13. Screen 4.3, scenes 5 and 8**
- Current: "Those minutes are not gone for good. They're waiting for you." and "Before you go, think of one moment you want back. ... This moment is 3 days away."
- Problem: past minutes are gone. A missed goal is missed. A neutral reader hears a comforting line which is not true. Scene 8 then asks for a moment "you want back" and says it is "3 days away", which mixes past and future. Also "3 days away" (and "4 days" on Day 3) is wrong for anyone who moves at the 12-hour pace or takes a day off.
- Rewrite (scene 5 voice): "Here is the good news. The past minutes are gone. The next ones are yours."
- Rewrite (scene 5 on-screen text): "The next ones are yours"
- Rewrite (scene 8 voice): "Before you go, think of one moment you want to be there for. Hold it in your mind. (pause 3s) From Day 7, you are there for it. Then tap Done."
- Rewrite (scene 8 on-screen text): "Think of one moment you want to be there for"

**T14. Screen 7.4, the promise**
- Current: "I am a non-smoker from today. I do not need nicotine to relax, to focus or to take a break. I choose my health, my people and my future."
- Problem: the owner's end belief, "I lose nothing", is never said. Also, a vape-only user who never smoked signs "I am a non-smoker", which was already true yesterday. It gives them nothing to hold.
- Rewrite (add as line 3): "I give up nothing I need. I get back my breath, my money and my time."
- Rewrite (line 1 for users who ticked only vapes or heated tobacco): "I am free of nicotine from today. I don't vape."
- Note: the same vape-only swap applies to 7.3 scene 12, 7.6 and the Day 7 badge line.

### P2: important

**T15. Screen 2.2, scene 4 voice-over**
- Current: "A short walk, a glass of water or a cup of tea does the same job."
- Problem: no smoker believes a glass of water does the same job in week 1. An outsider doubts it too. The honest claim is about the pause.
- Rewrite: "None of them need nicotine. A short walk or a cup of tea gives you the same pause. In the first weeks, it feels like less. Stay with it. The pause is still yours."

**T16. Screen 2.2, scene 9 voice-over**
- Current: "Children smell it on your clothes. Some evenings, you step outside instead of staying with your family."
- Problem: assumes children and a family. For a single 24-year-old vaper it is noise. For a parent it reads as a guilt jab, the only one in a video which is otherwise fair. The on-screen title "The people you love" has the same issue.
- Rewrite: "And last, the people near you. Smoke harms them too. There is no safe level of second-hand smoke [US Surgeon General 2006]. The smell stays on your clothes and your hands. And each smoke break is time away from someone."

**T17. Screen 5.1, card 1**
- Current: "Here is why. When you say no, some people start to think about their own smoking. It makes them uneasy. So they push you to join them. It's about them, not you."
- Problem: this is mind-reading with no source, and it is unkind to the user's friends. Most offers are habit or manners, most of all at a majlis. A smoker who likes their friends will push back on this card. Keep the insight, add the kinder frame.
- Rewrite: "Most offers are habit or good manners. A short no ends them. Now and then, someone pushes. Often your no makes them think about their own smoking, and it makes them uneasy. It's about them, not you. They are not bad people. They are still in the trap."

**T18. Screen 5.2, card 2**
- Current: "I've stopped, and I feel great."
- Problem: on day 3 of withdrawal this is false, and the user knows it. An app built on "the craving is a liar" should not hand the user a line they don't believe.
- Rewrite: "I've stopped, and I'm glad."

**T19. Screen 3.3, reply after saving**
- Current: "Thank you. Here is the good news about this worry. Your body starts to fix it the day you stop. You are 4 days away."
- Problem: one fixed reply to free text. If the user wrote "the COPD I already have" or "cancer, like my father", "your body starts to fix it" is a promise the app has no right to make. "4 days away" also restarts the "why wait?" question right after the cancer scene.
- Rewrite: "Thank you. Stopping is the best thing you do for this worry. Your body starts to heal the day you stop. Some harm heals fully. Some heals in part. A doctor tells you more about yours."

**T20. Screen 1.1, scenes 7 and 9 voice-over**
- Current (7): "You believe the story because the trap wrote it." Current (9): "You don't need huge willpower to walk through a door."
- Problem (7): an argument with no way to be wrong ("you believe it because you're trapped"). To an outsider it sounds like the pitch of a cult. Problem (9): three screens later the app says medicines "matter most", and the slip flow says many people slip. The "no willpower" promise sets up a feeling of failure.
- Rewrite (scene 7): "The trap also tells you a story. It says you smoke because you like it. Because you choose it. Because it calms you. Parts of the story feel true. Over the next 6 days, we check each part against the facts, one at a time. You decide what holds up."
- Rewrite (scene 9): "Here is the good news. Every trap has a way out. Willpower alone is the hard way. You need to see the door clearly, and you need the right tools. This week gives you both. Do one lesson a day. On Day 7, you walk out."

**T21. Screen 0.4c (and 6.3b card 1)**
- Current: "Willpower is not the only way to stop. Quit medicines ease cravings and help you stay stopped."
- Problem: a logic gap for the neutral reader. Days 1 to 2 say the craving is a liar and an old habit. Days 0 and 6 say medicine matters most. Which is it, a story in my head or a need in my body? One sentence joins them.
- Rewrite (add after the first paragraph): "The lessons change how you think about nicotine. A quit medicine eases how your body feels. The two together work best [NHS]."

**T22. Screen 7.3 scene 10, and 7.1 "A bag for everything you throw away"**
- Current: "Take your bag. Put in every lighter, pack, pod, charger, device, pipe and pinch of tobacco you have. (pause 3s) Tie the bag and put it in the bin outside."
- Problem: a vape holds a lithium battery, and a lighter holds gas. Telling users to bin them is a fire risk and an e-waste issue. An app-store or press reviewer will pick this up fast.
- Rewrite: "Tie the bag and put it in the bin outside. Got a vape? It has a battery, so keep it out of the bin. Hand the device to someone you trust today. Ask them to take it to a recycling point."

**T23. Screen 6.5, message**
- Current: "Tomorrow is your last puff. Keep one cigarette, or your vape for one last session. Nothing more."
- Problem: unclear. Does the user throw the rest away tonight? Do they smoke on the morning of Day 7 before the lesson? A person who smokes within 5 minutes of waking needs to know.
- Rewrite: "Tomorrow is your last puff. Smoke or vape as normal until the lesson. Bring one cigarette, or your vape, to the lesson. Don't buy more."

**T24. Screen 2.3, Day 2 complete message**
- Current: "You now know more about nicotine than most people."
- Problem: flattery the app has no way to back up. It is the one line in the day-complete screens an outsider reads as a sales trick.
- Rewrite: "Day 2 done. Five beliefs checked against the facts. One bad deal seen clearly. Day 3 opens in 12 hours. Tomorrow: what happens inside your body, and how it heals."

**T25. Screen 3.2, card 5 ("Even one a day")**
- Current intro: "Here is what gets better after your last puff." Card 5: "One cigarette a day still carries a big part of the heart risk of 20 a day. Cutting down is not enough. Stopping is what counts."
- Problem: four healing cards, then a warning under a "what gets better" heading. The fact is strong and it sits in the wrong set.
- Rewrite (card 5 big text): "Why not cut down?"
- Rewrite (card 5 one line): "One cigarette a day still carries a big part of the heart risk of 20 a day. Stopping is what counts."

**T26. Screen 6.1, scene 11 (and 13 other mentions of "a fit")**
- Current: "But some signs always need help fast. Chest pain. Trouble breathing. Signs of a stroke, like a face drooping on one side or a weak arm. A fit. These are not cravings. Call emergency services straight away."
- Problem: 29 seconds of stroke and seizure signs inside a calm lesson about waves, straight after "withdrawal is not dangerous". To an outsider it says the opposite: stopping must be risky if the app warns about fits. "A fit" appears 14 times in the copy (Tools, Profile, check-in link, coach auto reply). It reads like a carry-over from the alcohol app, where seizures are a withdrawal risk.
- Rewrite (scene 11 voice): "One more thing. A craving is a feeling. It is not dangerous. Nicotine withdrawal is not dangerous either [NHS]. Chest pain or trouble breathing is never a craving. Call emergency services straight away. Tap SOS, then 'I feel unwell', to see how."
- Rewrite (Tools, Profile and check-in row): "Chest pain or trouble breathing? Tap here."
- Note: the medical advisor decides. The full four-sign list stays on the Emergency screen and screen 7.7.

**T27. Privacy line above every share button**
- Current: "This card goes to whoever you share it with. Your name and smoking stay private."
- Problem: the user sends it from their own account, so the receiver knows who sent it. "Your name stays private" is not quite true.
- Rewrite: "This card shows no name and no word about smoking. The person you send it to sees it came from you."

### P3: polish

**T28. Screen 0.2, reply for score 0 to 2**
- Current: "The pull of nicotine on your body is on the low side. Stopping now keeps it low."
- Problem: a light smoker reads "low side" as "I'm fine". Point it at action.
- Rewrite: "Thank you. The pull of nicotine on your body is on the low side. This makes now a good time to stop. Let's go on."

**T29. Screen 2.2, scene 2 voice-over**
- Current: "First, a short lift. A small rush. It lasts a few minutes, and then it fades."
- Problem: "rush" is an appealing word. To a never-smoker it makes the product sound fun.
- Rewrite: "So, what does nicotine give you? First, a short lift. You feel a little sharper. It lasts a few minutes, and then it fades."

**T30. Screen 2.2, scene 6 voice-over**
- Current: "The stairs feel steeper. The morning cough comes back every day."
- Problem: a vaper or a 5-a-day smoker with no cough thinks "not me" and discounts the whole scale.
- Rewrite: "Next, your breath. Smoke damages your airways and your lungs [CDC]. For many people, the stairs feel steeper and a morning cough sets in."

**T31. Screen 2.2a, Lie 8**
- Current: "A vape still gives you nicotine, and nicotine keeps you hooked. Your goal is to be free of both."
- Problem: "both" has no clear pair. And a reader who knows the NHS advice sees the app skip the fact stated in its own notes (vaping is far less harmful than smoking).
- Rewrite: "A vape is less harmful than a cigarette [NHS]. But it still gives you nicotine, and nicotine keeps you hooked. Your goal is to be free of nicotine."

**T32. Screen 2.2a, Lie 2**
- Current: "One often leads to the next. In one study, most people who smoked in their second week of quitting were smoking again 6 months later."
- Problem: hard to parse on first read.
- Rewrite: "One often leads to the next. In one study, most people who had even one cigarette in week 2 were smoking again 6 months later."

**T33. Screen 4.1, label under line 2**
- Current: "spent on smoking and vaping in 10 years"
- Problem: past or future? Unclear.
- Rewrite: "the cost of your next 10 years, if nothing changes"

**T34. Screen 7.8**
- Current: "Tonight, keep away from the places where you used to smoke or vape."
- Problem: for most people those places are their own balcony, car and sofa. Day 5 also tells them to go to shisha night and to stand with smoking colleagues.
- Rewrite: "Tonight, stay out of your old smoking spot. Sit somewhere new."

**T35. Screen 0.0a, reply if under 18**
- Current: "Sorry, LastPuff is for adults 18 and over. Worried about smoking or vaping? Please talk to a doctor, a school nurse or an adult you trust."
- Problem: as a parent, this is the screen my 16-year-old vaper sees. It is kind, but a teen fears punishment. One sentence helps.
- Rewrite: "Sorry, LastPuff is for adults 18 and over. Worried about smoking or vaping? You are not in trouble. Please talk to a doctor, a school nurse or an adult you trust."

**T36. Script 2, Version A**
- Current: "Today is another day of my new life." and "A gift nicotine never gave me."
- Problem: two stock phrases, and "gift" is a metaphor outside the allowed three.
- Rewrite: "Good morning. Another day free."
- Rewrite: "My body had a whole night of clean air. Nicotine never gave me this."

**T37. Repeated stock replies**
- Current: "Thank you" (13 times), "Great" (8), "Well done" (8), "good news" (6), "Thank you for being honest" (4).
- Problem: by Day 3 the praise sounds automatic. "Thank you for being honest" after a routine answer implies the app expected a lie.
- Rewrite (0.2 score 3 to 4 opening): "Your body is used to nicotine."
- Rewrite (0.3 reply after "Yes"): "Noted. This helps us give you the right advice."

**T38. Day 3 badge**
- Current: "Day 3: I choose my body"
- Problem: odd phrase to an outside ear.
- Rewrite: "Day 3: I choose my health"

**T39. Claims about people behind the app**
- Current: "Replies within 12 hours." / "Our team checks every story before it goes up." / "One of our trained team runs each group." / "I'm letting our lead counsellor know".
- Problem: SCOPE.md calls the coach a stub. If no human is there at launch, these four lines are the only untrue statements in the app, and they sit on the safety path. No rewrite. Hide the coach, stories and groups rows until the people exist.

---

## 3. Video findings

Frames reviewed: 40 stills across all 8 files. The drawing style is clean and calm, and captions are easy to read. The issues are about what the pictures say when the sound is off.

**V1. Day 7, scene 5 ("One slow puff") makes smoking look lovely.**
The person sits in warm sunrise light, eyes closed, smiling, cigarette lit with a soft wisp. It is the most attractive frame in the app. The script asks for "calm and curious".
Fix: in `balcony()` for scenes 2 to 9 use a cool grey-blue sky with no sun. Call `person(..., smile=False, eyes_closed=False)`. Bring the sun and the apricot colour in only at scene 12.

**V2. Day 7, scene 12 ("You are a non-smoker") looks the same as scene 5.**
Same balcony, same sun, same pose with an arm slightly out. The climax of the whole program has no visual change.
Fix: first frame with full warm light, cigarette and ashtray gone, tied bag by the door, person standing with both arms open, apricot (the wins colour) on the title.

**V3. Day 1, scene 3 ("Where it starts") is three smiling friends and a cigarette.**
Nobody coughs. Everyone smiles. Muted, it reads as "smoking with friends is fun".
Fix: smoker with `smile=False`, a cough puff and a bent pose for the first 4 seconds, then the friends laugh. Add a small "cough" mark. Keep the cigarette small.

**V4. Day 1, scene 1: the bait is a lit cigarette, and the script says cheese.**
`trap(..., bait='cig')` draws a cigarette with an elegant smoke curl on the trap. The script's point is "a trap looks like a treat". A cigarette on a mousetrap gives the idea away and puts a lit cigarette in the hero spot of the first frame a user ever sees.
Fix: `bait='cheese'` in scene 1. In scene 7, fade the cheese into the cigarette as the speech bubble "You love this." appears.

**V5. Day 6: the wave is never shown as one wave, and the person stands in the sea in every scene.**
Scenes 2, 3 and 5 all show the same figure waist-deep among even squiggle lines. "Fighting doesn't work" and "Cravings are normal" are near-identical frames. Scene 4 ("It passes") is a clock under the same sea. The core picture of the app, rise, peak, fall, is missing.
Fix: scene 3 draws one large `wave_curve` across the frame with a dot travelling along it and the labels "Rise", "Peak", "Fall". Scene 4 reuses the curve with a 10-minute timer and the curve flattening. Scene 2 puts the person on sand. Scene 5 shows the figure tipped over (`surfer(upright=False)`), scene 6 upright on the board.

**V6. Day 6, scene 11: a red-cross card with the one-word caption "A fit."**
At 180 seconds the screen is a red medical card and the caption bar reads only "A fit." With the sound off it is alarming and has no meaning.
Fix: draw the signs as text on the card ("Chest pain", "Trouble breathing") and caption the full sentence. Better, shorten the scene per T26.

**V7. Day 4, scene 1: the table floats above the family's heads, and the smoker stands beside it.**
The table plank is drawn at head height, so the seated people look like they hang under a shelf. The person with the cigarette stands right at the table end. The script says they walk out to the balcony while the chat goes on.
Fix: table at waist height in `table_scene`. Put the smoker behind a glass door on the right, back to the table, drawn at 80% size and 60% opacity. Leave an empty chair.

**V8. Day 4, scene 3: the parent smokes on the pitch, in full view, smiling at the child.**
The script says the parent is round the corner and misses the goal, seen through a foggy window. The frame shows a happy parent holding a cigarette two steps from a child. It shows the opposite of loss, and it shows smoking next to a child.
Fix: child alone with arms up at the goal, looking toward an empty touchline. Parent behind a wall edge with only a smoke wisp visible. Add the foggy-window overlay the script asks for.

**V9. Day 3: the body is a pawn shape, and the healing payoff is the same pawn with a glow.**
`body_outline` has no arms, legs or face. Damage scenes and healing scenes look alike. In scene 14 the timeline is a plain orange bar with no labels.
Fix: label the timeline with five ticks ("Minutes", "Days", "Weeks", "Months", "Years") and light each as the voice reaches it. In scenes 4 and 6 show a split frame: grey organ on the left, warm organ on the right, so healing is a visible change.

**V10. Day 3, scene 5: two floating "CO" labels beside a heart.**
A 10-year-old does not know "CO". The script asks for red blood cells carrying grey tags.
Fix: draw 5 red discs moving past the heart, 3 with a grey "CO" tag and 2 with a bright "O2" bubble. In scene 6 the tags drop off. Put "carbon monoxide" in the caption.

**V11. Day 3, scene 12: 7 million deaths shown as cheerful orange dots on a cartoon globe.**
The tone of the picture does not match the fact. As the non-smoker, the 1.6 million is the number about me, and the picture does not mark it.
Fix: grey dots on a muted globe. Then a second colour lights about 1 dot in 4 with the on-screen text "1.6 million did not smoke".

**V12. Day 2: the scale tips once and the items are too small to read.**
By 100 seconds the scale is fully down, and it looks the same at 150 seconds. The feathers are white on pale blue. The items on "Takes" are 20-pixel icons with no labels.
Fix: tilt in five steps, one per item (scenes 5 to 9). Draw each new item large at centre for 2 seconds with its label ("Your money", "Your breath"), then drop it onto the pan. Give the feathers a grey outline.

**V13. The reasons scenes show three blank white bars (Day 7 scene 8, Final Script scene 5).**
`reasons_placeholder` bakes three empty bars into the video for 12 seconds. A user with one reason sees two empty boxes. If the app overlay is late, the user sees a blank form at the emotional peak.
Fix: bake only the soft background. Let the app draw exactly as many reason cards as the user wrote.

**V14. One hero, always alone.**
Every scene uses the same blue-shirt figure. No second recurring person exists. The partner, child or friend who waits at the table is never a character, so "the people you love" has no face. Women users also never see themselves as the hero.
Fix: add one recurring second figure (different shirt and hair) who sits at the table in Day 4 scene 1, appears beside the scale in Day 2 scene 9, and stands at the balcony door in Day 7 scene 12. Offer a second hero variant through `person(skin=, shirt=)` and a hair option.

**V15. Day 7, scene 2 ("Look") shows a cigarette and a vape together over a disc.**
The hand is a plain circle, and both products float over it. A cigarette smoker sees a vape they never used.
Fix: render two files (cigarette, vape) and pick by `products`, as the script note already says. Draw a simple open palm.

**V16. Fragment captions.**
Captions such as "The brand.", "It isn't.", "A step outside." and "A fit." stand alone on screen for seconds. On mute they mean nothing.
Fix: split captions on full thoughts of 6 to 14 words. Join short fragments to the sentence before them.

---

## 4. Clarity and logic gaps

1. **Is a craving chemistry or habit?** Day 1 says the brain "pushes back" and you feel a dip (chemistry). Day 6 and every script say "It comes from an old habit. It is not a need." A neutral reader asks which. One line in 6.1 scene 2 joins them. Rewrite: "In the first weeks, your body asks for nicotine. After this, it is an old habit asking. Both pass."
2. **Why a last puff at all?** Pregnant users, shisha users and users after a slip are all told they don't need one. So why is it the default? Screen 7.1 never says. Rewrite (add to 7.1): "Why one last puff? You test the promise one final time, with your full attention. Want to skip it? Tap 'I don't have one'."
3. **The medicine timeline does not fit the 7 days.** 0.4c says "Some medicines start before your quit day". 6.3b says "Tell them your quit day is tomorrow". With the 12-hour rule a user reaches Day 7 in under 4 days. A tablet which starts 1 to 2 weeks before the quit day has no room. Rewrite (add to 0.4c and 6.3b): "Got a tablet which starts before your quit day? Follow your doctor's dates. Day 7 waits for you."
4. **"In 4 days" and "3 days away" are often false.** Day 3 and Day 4 videos count days to Day 7. A user moving every 12 hours, or pausing for a weekend, hears a wrong number. Use "On Day 7".
5. **Shisha night, colleagues, and "keep away".** 5.3 says go to shisha night. The colleagues script says stand upwind with the smokers. 7.8 says keep away from places where you smoked. Pick one rule for the first 2 weeks and say it in 5.3. Rewrite (add to Situation 2, reply A): "In your first 2 weeks, it is fine to meet these friends somewhere else."
6. **The SOS button is live before Day 7.** The Home screenshot shows SOS on Day 1. The SOS screenshot shows the craving script playing ("Right now, my old habit is calling. I hear it. I don't have to answer it."). Version A opens with "I am a non-smoker now." Before Day 7 the user is told to keep smoking, so this script contradicts the lesson. Before Day 7, SOS should open "I feel unwell" and the breathing tool only.
7. **Lesson list shows internal screen numbers.** Screenshots show "2.0 · Up next", "2.1 · Locked", and on Day 7 two rows both numbered "7.0" (Diary and Quiz). The numbers mean nothing to a user. Show "Step 1 of 5".
8. **"Diary" is the first step of every day and is never introduced in the Welcome.** The user is promised "one short lesson" and meets a log of yesterday's smoking first. Add one line to 0.1. Rewrite: "Each day starts with a 2-minute log of what you smoked or vaped."
9. **"Community" is cut to "Commun..." in the tab bar** on every screenshot. Rename the tab "People" or shrink the label.
10. **The notification prompt appears on first Home view with no reason given** (`launch.png`). Ask after Day 0 with one line of why. Rewrite: "LastPuff sends you lesson reminders. Your lock screen shows no word about smoking."
11. **Vape-only users sit through a smoke lesson.** Day 3 is 13 scenes about smoke and 1 about vapes. To an outsider, a vaper told "7,000 chemicals" learns facts about a product they don't use. The vape persona review should own the fix. I flag it because the mismatch is plain even to a non-user.
12. **"You are a non-smoker" and nicotine replacement.** The promise says "I do not need nicotine". The same user is told to start a patch after the last puff. Screen 7.7 explains it only for flagged users. Move the line "It's a short-term medicine, not a slip" into 7.0 Question 2.

---

## 5. What a supporter would want (NEW SCOPE, not in the current build)

Everything in this section is new. None of it exists in SCOPE.md.

**S1. A supporter card behind "I want to help someone stop" (NEW SCOPE).** Five swipe cards. Draft copy:
- Rewrite: "1. Ask, don't nag. Say: 'How do I help?' Then do what they ask."
- Rewrite: "2. Don't count their cigarettes. This week they learn. On Day 7 they stop."
- Rewrite: "3. Expect a short temper for 3 to 4 weeks. It is withdrawal [NHS]. It is not about you."
- Rewrite: "4. Make it easy. Don't smoke near them. Clear the ashtrays. Keep water and gum in the house."
- Rewrite: "5. A slip is not a failure. Say: 'Okay. Start again now.' Many people slip before they stop for good [CDC]."

**S2. A "How to help me" link inside the Day 3 message (NEW SCOPE).** Screen 3.3e lets the user copy a message to their support person. Add a web link to the five cards above, so the person who receives "I'd love your support" knows what to do next.

**S3. A witness on Day 7 (NEW SCOPE).** After 7.4, offer: "Send my promise to [support name]". The card shows the promise text and the date, no app name by default. A promise made to a person holds better than a promise made to a phone.

**S4. Milestone sharing by choice (NEW SCOPE).** A switch in Profile: "Tell [support name] when I reach Day 1, Day 7 and Day 30". Off by default. The supporter gets a plain message they are able to answer.

**S5. A second-hand smoke card for the household (NEW SCOPE).** One card with the sourced facts already in the app (no safe level [US Surgeon General 2006], 1.6 million deaths [WHO 2026]) and one ask: a smoke-free home and car from today, even before Day 7. This is the one change which protects me, the non-smoker, during the 6 days of "keep smoking as normal".

**S6. A path for parents of teens (NEW SCOPE).** The under-18 block is right. A parent who installs the app to help a 16-year-old vaper needs one screen: how to talk about it without a fight, and where the nearest youth stop-smoking service is.

**S7. Partner who also smokes (NEW SCOPE).** Screen 3.3d says "Try not to pick someone you smoke with a lot." For many users the partner is the main smoker in their life. Offer "Stop together": both install, both see each other's day number.

---

## 6. Top 5 changes

1. **Tell the half-truths as half-truths (T3 to T8, T11).** Add one True item to the quiz, say "half true" for calm, weight and "you'll feel better", and replace "whether you smoke or not" with the clear version. Honest concessions are what make the rest believable.
2. **Fix the Day 7 moment (T2, T14, V1, V2).** Predict relief and explain it. Add "I give up nothing I need" to the promise. Take the golden glow off the puff and put it on the first smoke-free frame.
3. **Open a door for the non-smoker (T1, S1).** Replace the dead end on 0.1b with three choices, and add the five supporter cards.
4. **Explain "keep smoking" and allow "stop sooner" (T12, T19, gap 3, gap 4).** One sentence of why, one sentence of permission, and no day counts which go wrong at the 12-hour pace.
5. **Stop the pictures selling the product (V3, V4, V5, V7, V8).** Cough in the school scene, cheese on the trap, one real wave on Day 6, and the Day 4 scenes drawn as loss, as the script already asks.
