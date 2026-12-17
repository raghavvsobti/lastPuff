# LastPuff: full scripts

LastPuff is a 7-day quit-smoking and quit-vaping app. It is the sister app of LastSip. This is the word-for-word copy for the team to record and build from. It follows docs/SCOPE.md and keeps the structure of LastSip's approved copy, so the same parser reads it.

## Notes for the team

- **Source tags.** Text in square brackets with a source name, like [WHO 2023], is for the medical advisor. Do not read it aloud. On fact cards, turn it into the source link.
- **Placeholders.** Text in square brackets without a source name is personal data the app fills in. The full list is in the "Craving scripts" section.
- **No spoken placeholders.** Recorded voice lines never contain personal data. Personal data appears in on-screen text only.
- **Voice speed.** About 130 spoken words per minute. "(pause 2s)" means 2 seconds of silence. Pauses are counted in the scene time.
- **What counts as one use (all countries):** One cigarette is one use. For a vape or heated tobacco, one use is each time you pick it up for a few puffs. One shisha session is one use. One filled midwakh pipe is one use.
- **Products.** Screen 0.1b stores the products the user ticks as `products`. Lines labelled "Line for vapers", "Line for shisha" or "Line for midwakh" show only to users who ticked this product. Users who use more than one product, like cigarettes and a vape, stop all of them on Day 7.
- **Sharing.** Above every share button, show: "This card goes to whoever you share it with. Your name and smoking stay private." Share cards carry no app name by default. A tick box under the card reads: "Add the LastPuff name to this card." It is unticked every time.
- **Private notifications.** In Profile, "Private notifications" is On by default. When On, the lock screen shows only the private text of each push (see "Push notifications"). The full text shows only when the user opens the alert in LastPuff.
- **Sources.** Every health fact needs a source: WHO (including IARC), NHS, NICE, NIH (including NIDA and NCI), CDC, the US Surgeon General, a Cochrane review, a national clinical guideline, or a peer-reviewed study.
- **Vaping.** Vaping is far less harmful than smoking for adults who switch completely, but it is not harmless, and nicotine is addictive [NHS]. The goal of LastPuff is freedom from nicotine in every form. Quit medicines, including nicotine replacement, are a short-term help on the way there.
- **Withdrawal is not dangerous.** Nicotine withdrawal never needs detox. Copy never says or suggests stopping nicotine is risky.
- **Pregnancy flag.** Users who answer "Yes" to safety Question 1 have the pregnancy flag. See "Pregnancy flag" under screen 0.4b for every rule.
- **Medical sign-off.** Every line marked with a source tag needs the medical advisor's check before launch. A list of facts to check is at the end of this file.
- **Day opening rule.** The next day opens 12 hours after the last day is done.
- **Emergency number.** Where the app has no number for the user's country, [local emergency number] is 998.

# Day 0

Goal: welcome the user, learn about their smoking and vaping, and keep them safe.

## 0.0a Age check

Screen type: Form (first screen after install)

**Title:** How old are you?

**Field:** Date of birth (day / month / year)

**Button:** Next

**Reply if under 18:** "Sorry, LastPuff is for adults 18 and over. Worried about smoking or vaping? Please talk to a doctor, a school nurse or an adult you trust."

**Button:** Close

Dev note: store nothing for users under 18.

## 0.0b Your data

Screen type: Read card with tick box

**Title:** Your data stays private

**Body:**

You'll tell us about your smoking, your vaping and your health. We treat this as health data.

- We keep it safe and never sell it.
- Only you see your answers.
- Your coach sees your chats with them, and nothing else.
- Delete everything at any time, in Profile.

**Link:** Read our privacy policy

**Tick box:** I agree to LastPuff using my answers to give me help.

**Button:** I agree

## 0.1 Welcome

Screen type: Read card

**Title:** Welcome to LastPuff

**Body:**

You want to stop smoking or vaping. It takes courage.

Here is how this works. You do one short lesson a day for 7 days. Each lesson takes 20 to 30 minutes.

You do not have to stop today. You do not have to change how you smoke or vape before Day 7. No need to smoke more, either. Keep it as it is.

Each day, we look at one thing people believe about nicotine. Then we check if it is true.

On Day 7, you have one last cigarette or one last vape. After this, you are a non-smoker.

If you're pregnant, trying to get pregnant or breastfeeding, we'll ask about it in a moment. Then we help you plan the safest way to stop.

First, a few quick questions.

**Small print:** LastPuff does not replace a doctor.

**Button:** Let's start

## 0.1b What do you use?

Screen type: Write-in (tick boxes)

**Title:** What do you use?

**Question:** Which of these do you use now? Tick all which fit.

**Options:**

- Cigarettes
- Vapes or e-cigarettes
- Heated tobacco (like IQOS)
- Shisha
- Midwakh or dokha
- Rolling tobacco or cigars
- None of these

**Helper text:** Use more than one? Tick them all. On Day 7, you stop all of them.

**Button:** Next

**Reply if only "None of these":** "It looks like you don't smoke or vape right now. Great. LastPuff is for people who want to stop. Tap below if you want to help someone else."

**Button after "None of these":** Share LastPuff

Dev note: store the ticks as `products`. "None of these" clears the other ticks. Lines labelled "Line for vapers" show when "Vapes or e-cigarettes" or "Heated tobacco (like IQOS)" is ticked. Lines labelled "Line for shisha" show when "Shisha" is ticked. Lines labelled "Line for midwakh" show when "Midwakh or dokha" is ticked.

## 0.2 Your smoking

Screen type: Quiz (one question per screen)

**Intro text:** Three quick questions. Doctors use the first two to see how strong the pull of nicotine is [Heatherton 1989]. There are no wrong answers. Be honest. Only you see this.

**Question 1:** How soon after you wake up do you have your first cigarette, vape or other nicotine?

- After 60 minutes
- 31 to 60 minutes
- 6 to 30 minutes
- Within 5 minutes

**Question 2:** How many times a day do you smoke or vape?

Helper text: Count each cigarette as one. For a vape, count each time you pick it up for a few puffs. For shisha, count each session as one.

- 10 or fewer
- 11 to 20
- 21 to 30
- 31 or more

**Question 3:** How many times have you tried to stop before?

- Never
- Once
- 2 to 4 times
- 5 or more

**Reply after question 3:**

- Score 0 to 2: "Thank you. The pull of nicotine on your body is on the low side. Stopping now keeps it low. Let's go on."
- Score 3 to 4: "Thank you for being honest. Your body is used to nicotine. Cravings in the first weeks are normal for you, and they pass. A quit medicine helps a lot [Cochrane 2023]. We show you the options in a moment."
- Score 5 to 6: "Thank you for being honest. Your answers show a strong pull toward nicotine. This is not a judgement. It tells us your body is used to a lot of nicotine. For you, a quit medicine matters most. The best ones about double your chance of stopping for good [Cochrane 2023]. We show you the options in a moment."

**Extra line when Question 3 is "2 to 4 times" or "5 or more":** You have tried before. Every try teaches you something. Many people try a few times before they stop for good [CDC].

Score: Question 1 plus Question 2. Each answer scores 0, 1, 2 or 3 in the order shown. Bands 0 to 2, 3 to 4, 5 to 6. These two questions are the Heaviness of Smoking Index [Heatherton 1989]. Question 3 is not scored. The band changes the reply only. The score never blocks the app. Store the three answers as the 3-number answer tuple. Medical advisor signs off.

**Button:** Next

## 0.3 Safety check

Screen type: Quiz (yes or no, one question per screen)

**Intro text:** Now 6 yes or no questions. Stopping nicotine is safe for everyone. These questions tell us when a doctor or pharmacist should help you plan, and which quit medicines suit you. Please answer honestly.

**Question 1:** Are you pregnant, trying to get pregnant, or breastfeeding?

**Question 2:** Do you have heart disease? Or have you had a heart attack or a stroke in the last 3 months?

**Question 3:** Do you have a serious mental illness, like schizophrenia, bipolar disorder or severe depression?

**Question 4:** Have you ever had a fit (seizure), or do you have epilepsy?

**Question 5:** Do you take medicine every day for a long-term condition?

**Question 6:** Do you use any other drugs, like cannabis?

**Answer options (every question):** Yes / No

**Reply after "Yes":** "Thank you for telling us. This helps us give you the right advice."

**Reply after "No":** "Thanks. Next question."

**Button after question 6:** Next

## 0.3b Your mood

Screen type: Quiz (one question per screen)

**Intro text:** Two quick questions about your mood. Think about the last 2 weeks.

**Question 1:** In the last 2 weeks, how often have you had little interest or joy in doing things?

**Question 2:** In the last 2 weeks, how often have you felt down, sad or hopeless?

**Answer options (both questions):** Not at all / On some days / On more than half the days / Nearly every day

**Link under every question:** Thoughts of hurting yourself? Get support now

Dev note: the link opens the crisis card (see Emergency screen).

**Button after question 2:** See my result

Dev note: these are the two PHQ-2 questions [Kroenke 2003]. Score each answer 0, 1, 2 or 3 in the order shown. A total of 3 or more shows the mood card below. A lower total goes straight to 0.4a or 0.4b. The mood score does not change the 0.4a or 0.4b routing.

### Mood card (total of 3 or more)

Screen type: Read card

**Title:** Let's look after your mood too

**Body:**

Thank you for answering. Your answers show your mood has been low for a while.

Many people feel this way. It is not your fault, and it is not a weakness.

Please talk to a doctor about your mood. Low mood has good treatments [NHS]. You don't have to wait until you stop smoking to get help.

Here is some good news. Stopping smoking does not make mood worse over time. Many people feel less anxious and less low after they stop [Cochrane 2021].

Keep going with LastPuff as well. The two go well together.

**Red box at the bottom:** Thoughts of hurting yourself? Please talk to someone today.

**Button in the red box:** Get support now

Dev note: the red box button opens the crisis card.

**Buttons:** Find a clinic near me / Continue

## 0.4a Safe to continue

Shown when all 6 safety answers are "No".

Screen type: Read card

**Title:** Good news

**Body:**

Your answers show you are able to follow this program at home.

Stopping nicotine is safe. Withdrawal is not dangerous. In the first weeks, you might have cravings, feel grumpy, sleep badly or feel hungry. These are normal, and they pass [NHS].

Do one lesson a day. Next, and again on Day 6, we show you the medicines which make stopping easier.

If you ever feel unwell, tap the red SOS button on the Home screen. Then tap "I feel unwell".

**Button:** Continue

## 0.4b Talk to a doctor first

Shown when any safety answer is "Yes".

Screen type: Read card with 3 buttons

**Title:** Talk to a doctor or pharmacist first

**Top line for `pregnant`:** You're pregnant, trying to get pregnant or breastfeeding, so the safest choice is to stop smoking and vaping now. You don't need a last puff. Please tell your midwife or doctor this week. They help you stop. Nicotine replacement, like a patch or gum, is an option with their advice [NHS].

**Extra line at the top when Question 2 is "Yes":** Stopping smoking is one of the best things you do for your heart [NHS]. Ask your doctor which quit medicine is right for you.

**Extra line at the top when Question 3 is "Yes":** Stopping smoking is safe for you, and many people feel calmer after they stop [Cochrane 2021]. Please tell your doctor before you stop. Smoke changes how some mental health medicines work, so your dose might need a check [Kroon 2007].

**Extra line at the top when Question 4 is "Yes":** Some quit medicines are not right for people who have had a fit [NHS]. Ask your doctor or pharmacist which one is safe for you.

**Extra line at the top when Question 5 is "Yes":** Smoke changes how your body handles some medicines. When you stop, the level of some medicines in your blood goes up [Kroon 2007]. Ask your doctor or pharmacist to check yours.

**Extra line at the top when Question 6 is "Yes":** Tell your doctor about every drug you use, so they help you plan. If you mix tobacco with cannabis, stopping tobacco is a good moment to stop both.

**Body, for every route except `pregnant`:**

Your answers show a doctor or pharmacist should help you plan. This is not your fault.

Stopping nicotine is safe for you. Withdrawal is not dangerous [NHS]. A doctor or pharmacist helps you pick the right quit medicine and checks your other medicines.

**Body for `pregnant` (replaces the body above):**

Smoking while pregnant harms you and your baby. It raises the risk of miscarriage, early birth and a baby born too small [NHS].

Stopping at any point helps. The sooner you stop, the better [NHS].

**Then, for every route:**

Here is your plan:

1. Do Days 1 to 6 now. Keep smoking or vaping as you do now, if you want.
2. Talk to a doctor or pharmacist before Day 7. Tell them you plan to stop. Ask about quit medicines.
3. Follow their plan, not ours, if the two are different.

**Plan step 1 for `pregnant` (replaces step 1):** Stop smoking and vaping now. Keep doing one lesson a day. The lessons help you stay stopped.

**Line under the plan:** Day 7 opens for you as normal. Stopping is the safest step you take.

**Buttons:**

- Find a clinic near me
- I have talked to a doctor or pharmacist
- Remind me later

**After "Find a clinic near me":** Opens the clinic and helpline list for the user's country (see "Profile tab"). Top line: "Here are places near you which help people stop smoking. Many helplines are free to call."

**After "I have talked to a doctor or pharmacist":** "Great. Follow their plan. If they gave you a quit medicine, take it exactly as they told you."

**Button after "I have talked to a doctor or pharmacist":** Continue

**After "Remind me later":** "No problem. We'll remind you in 3 days. Every lesson stays open for you."

**After "Remind me later" for `pregnant`:** "No problem. We'll remind you tomorrow. Every lesson stays open for you."

Dev note: push text for the reminder is under "Doctor reminder" in Push notifications. 0.4b never locks any day.

### Pregnancy flag (safety Question 1 = "Yes")

One flag: `pregnant`. It covers pregnancy, trying to get pregnant and breastfeeding.

1. The 0.4b top line is the `pregnant` top line above, and the body and plan step 1 use the `pregnant` versions.
2. Every "keep smoking as normal", "keep smoking or vaping as you do now" and "no need to stop yet" line is replaced by the pregnancy line: "You're pregnant, so please don't smoke or vape. If you find it hard, tell your midwife or doctor. Nicotine replacement is an option with their advice [NHS]." This covers screen 1.1 scene 2, screen 1.3 card 2 and the exercise lines in exercises.md.
3. Screen 1.1 scene 2 plays the variant voice-over: "Welcome to Day 1. Today, your only job is to watch, and to be honest with yourself."
4. Day 7 always uses the no-smoke version of 7.1 and 7.3. "Do it with a last puff" never shows. 7.0 Questions 1 and 3 do not show.
5. Screen 0.4c and screen 6.3b show the pregnancy line about medicines.
6. The Day 6 task-card item about keeping one cigarette or vape for Day 7 is hidden, and the 6.5 message uses the no-smoke line.

## 0.4c Medicines double your chances

Shown to everyone, after 0.4a or 0.4b.

Screen type: Read card with 3 buttons

**Title:** Medicines double your chances

**Body:**

Willpower is not the only way to stop. Quit medicines ease cravings and help you stay stopped.

Here are the main ones:

- Nicotine replacement: a patch, gum, lozenge or mouth spray. It gives you a little nicotine without the smoke. You lower the dose over a few weeks, then stop [NHS].
- Varenicline: a tablet from a doctor. It eases cravings and makes smoking feel less rewarding [NHS].
- Cytisine: a tablet made from a plant. It works in a similar way to varenicline [Cochrane 2023]. It is not sold in every country.

The best ones about double your chance of stopping for good, compared with no medicine [Cochrane 2023]. A patch plus a fast one, like gum or spray, works better than one kind alone [Cochrane 2019].

With medicine and help from a stop smoking service, you are up to 3 times more likely to stop [NHS].

Ask a doctor or pharmacist which one suits you.

**Line for users with the pregnancy flag:** You told us you're pregnant, trying for a baby or breastfeeding. So varenicline and cytisine are not for you. Nicotine replacement is an option with your midwife's or doctor's advice [NHS].

**Line for users with a score of 5 to 6 on screen 0.2:** Your pull toward nicotine is strong. A quit medicine is the best help for you. Please ask about one this week.

**Small print:** Every medicine has side effects. Read the leaflet. LastPuff does not replace a doctor.

**Buttons:** I'll ask about it / I already use one / Not now

**Reply after "I'll ask about it":** "Good plan. Try to ask before Day 7. Some medicines start before your quit day."

**Reply after "I already use one":** "Great. Keep using it exactly as your doctor or pharmacist told you."

**Reply after "Not now":** "Okay. You find this again on Day 6, and in your Tools tab."

Dev note: store the answer as `medicines` (`will_ask`, `using`, `not_now`).

## 0.5 Your why

Screen type: Write-in

**Title:** Your why

**Question:** Why do you want to stop smoking or vaping? Write 1 to 3 reasons.

**Helper text:** Use your own words. Short is fine. Examples: my kids, my lungs, my money, my breath, my fitness.

**Text boxes:** Reason 1 / Reason 2 (optional) / Reason 3 (optional)

**Below the boxes:** We show you these reasons again on Day 7, and when cravings hit. Write them the way you would say them to a friend.

**Button:** Save my reasons

**Reply after saving:** "Saved. These are your reasons. Keep them close."

## 0.6 Your numbers

Screen type: Form

**Title:** Your numbers

**Intro text:** Five numbers help us count your money and send help at the right time. Your best guess is fine.

**Field 1 label:** How many times a day do you smoke or vape?

Helper: Count each cigarette as one. For a vape, count each time you pick it up for a few puffs. For shisha, count each session as one.

**Field 2 label:** How much do you spend on smoking or vaping in a normal week?

Helper: Add up packs, pods, liquid, tobacco and shisha. Use your local money.

**Field 3 label:** What is the hardest time of day for you?

Helper: We send you a short message one hour before this time, from Day 8 onwards.

**Field 4 label:** What time do you usually wake up?

Helper: We send your morning script at this time, from Day 8.

**Field 5 label:** What time do you usually go to bed?

Helper: We send your night script 30 minutes before this time.

**Button:** Save

**Reply after saving:** "All set. One last step."

## 0.6b Add an emergency contact

Screen type: Form (also in Profile)

**Title:** Add an emergency contact

**Body:** Pick someone you trust. LastPuff calls them when you tap "Call my emergency contact". We never message them without you.

**Fields:** Name / Phone number

**Buttons:** Choose from my contacts / Save / Skip for now

**Reply after saving:** "Saved. [contact name] is your emergency contact."

**Reply after skip:** "No problem. Add one whenever you like, in Profile."

## 0.7 Day 0 complete

Screen type: Day complete

**Message:** Setup done. Day 1 opens in 12 hours. Until then, nothing changes. Go easy on yourself.

**Button:** Close

# Day 1

Goal: the user sees their own smoking or vaping pattern. No judging.

## 1.1 Video: The trap

Screen type: Video exercise

**Title:** The trap
**Time label:** 3 min
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A small cartoon mouse walks toward a piece of cheese. The cheese sits on a wooden trap, but the trap is drawn in soft colours so it looks friendly. | (none) | Nobody sets out to get hooked. Nobody wakes up and says, "Today I will start a habit which costs me my breath and my money." Traps don't work like this. A trap never looks like a trap. It looks like a treat. | 20 |
| 2 | Title card. Calm slate-blue background. | Day 1: The trap | Welcome to Day 1. Today, you keep smoking or vaping as normal. There is nothing to give up yet. Your only job is to watch, and to be honest with yourself. | 14 |
| 3 | Teenagers behind a school wall. One takes a first puff and coughs, then laughs with friends. | Where it starts | Think back to your first cigarette or your first vape. Most people coughed. It tasted bad. They tried it because friends did. Because it felt grown up. Because it looked cool. Nicotine came wrapped in good moments. | 19 |
| 4 | Same person, older. A cigarette with the morning coffee. A smoke break outside the office. A vape in the car. Months flip on a calendar. | A break = a puff | Then life got busier. A puff became part of every break. With coffee. After meals. In the car. Over months and years, your brain learned a rule. Tired, stressed or bored? Puff. | 18 |
| 5 | Simple drawing of a brain with a see-saw inside. A puff pushes one side up. The see-saw slowly tips back the other way. | Your brain fights back | Here is what goes on inside. Nicotine reaches your brain within seconds of a puff [NIDA]. It makes your brain release dopamine, a chemical which feels like a small reward [NIDA]. Your brain pushes back to stay balanced. So as the nicotine wears off, you feel a dip. Restless. Edgy. Not quite right. | 24 |
| 6 | The person sits at a desk, tapping their fingers, looking at the clock. A thought bubble shows a cigarette and a vape. | Smoking to feel normal | And what fixes the edgy feeling fastest? More nicotine. So the cigarette seems to help. But it only fixes the dip the last one made. This is the trap. Over time, you stop smoking to feel good. You smoke to feel normal. | 21 |
| 7 | The mouse sits beside the cheese. A speech bubble over the trap reads "You love this." The mouse looks unsure. | The trap tells a story | The trap also tells you a story. It says you smoke because you like it. Because you choose it. Because it calms you. You believe the story because the trap wrote it. Over the next 6 days, we check each part of the story, one at a time. | 24 |
| 8 | A crowd of different people: young, old, office workers, parents, a nurse, a builder, a driver. Calm colours. No one looks sad or bad. | You are not alone | None of this means you are weak. Nicotine is highly addictive [NIDA]. Millions of smart, strong people are caught in this same trap. Most adults who smoke want to stop [CDC]. Getting caught says nothing bad about you. It says the trap works. | 21 |
| 9 | A door in a dark wall opens. Light pours through. The person stands up and looks at it. | There is a way out | Here is the good news. Every trap has a way out. You don't need huge willpower to walk through a door. You need to see the door clearly, and you need the right tools. This week gives you both. Do one lesson a day. On Day 7, you walk out. | 24 |
| 10 | The door stays open. The words "Next: My triggers" fade in. | Next: My triggers | Next, let's look at when the trap catches you. Tap Done to keep going. | 7 |

Total: about 192 seconds (3 min 12 s).

Pregnancy flag: scene 2 uses the variant voice-over "Welcome to Day 1. Today, your only job is to watch, and to be honest with yourself." The on-screen text adds the pregnancy line (see "Pregnancy flag").

## 1.2 Write-in: My triggers

Screen type: Write-in (tick boxes plus text box)

**Title:** My triggers

**Question:** When do you smoke or vape most? Tick all which fit.

**Options:**

- With my morning coffee
- After meals
- When I feel stressed
- When I feel bored
- On breaks at work
- In the car
- With friends or at shisha
- When I drink alcohol
- Other (text box: "Write your own")

**Button:** Save

**Reply after saving:** "Thank you. These are your triggers. Seeing a trigger is the first step to beating it. From Day 8, we send help before your hardest time of day."

## 1.3 Read card: The craving is a liar

Screen type: Read card (2 cards, swipe)

**Card 1 title:** The craving is a liar

**Card 1 body:**

A craving says: "You need this."

Here is the truth. A cigarette or a vape only fixes the edgy feeling the last one left behind.

And the craving fades on its own, whether you smoke or not.

**Card 2 title:** Your task for today

**Card 2 body:**

Keep smoking or vaping as normal today.

But before each one, stop for a few seconds. Notice the craving. Ask yourself: "What is this feeling?"

Is it stress? Boredom? Habit? A coffee in your hand?

Give it a name. Then, as you smoke or vape, notice each puff. How does it taste? How does your chest feel? Does it give you what you hoped for?

Nothing more for today.

**Card 2 body for users with the pregnancy flag:**

First line: You're pregnant, so please don't smoke or vape. If you find it hard, tell your midwife or doctor. Nicotine replacement is an option with their advice [NHS].

When a craving comes, stop for a few seconds. Notice it. Ask yourself: "What is this feeling?"

Is it stress? Boredom? Habit? A coffee in your hand?

Give it a name. Nothing more for today.

**Button:** Got it

## 1.4 Day 1 complete

Screen type: Day complete

**Badge:** Day 1: I see the trap

**Message:** Day 1 done. You saw the trap for what it is. Every way out starts here. Day 2 opens in 12 hours. Tomorrow: five things people believe about nicotine. Are they true?

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Share button:** Share my progress

**Share card text:** Day 1 of something good.

# Day 2

Goal: break the beliefs which keep people smoking and vaping.

## 2.1 Quiz: True or false?

Screen type: Quiz (one myth per screen)

**Intro text:** Here are 5 things people often believe about nicotine. For each one, tap True or False. There is no score. This is about the facts, not about being right.

**Answer options (every question):** True / False

### Myth 1: "Smoking calms me."

**Answer:** False

**Reply if user taps False:** "Right. Between cigarettes, nicotine withdrawal makes you tense. The next one eases the tension, so it feels like calm. On average, people who stop feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021]."

**Reply if user taps True:** "Most people think so, and it does feel true in the moment. But much of the stress comes from withdrawal between cigarettes. The next one only eases it. On average, people who stop feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021]."

### Myth 2: "Nicotine helps me focus."

**Answer:** False

**Reply if user taps False:** "Right. When nicotine wears off, your focus drops. This is withdrawal [NHS]. The next puff brings you back to normal, so it feels like a boost. A few weeks after you stop, your focus settles without it [NHS]."

**Reply if user taps True:** "It feels this way, because the next puff brings your focus back. But your focus dropped because the last one wore off. This is withdrawal [NHS]. A few weeks after you stop, your focus settles without nicotine [NHS]."

### Myth 3: "Smoking is my only break."

**Answer:** False

**Reply if user taps False:** "Right. The break is the good part. The fresh air, the pause, the chat. You keep all of it. Only the nicotine goes."

**Reply if user taps True:** "Lots of people feel this way. But look at what you love about the break. Stepping away. A breath of air. A chat with a friend. None of it needs nicotine. You keep the break. Only the nicotine goes."

### Myth 4: "Vaping is harmless."

**Answer:** False

**Reply if user taps False:** "Right. Vaping is far less harmful than smoking for adults who switch completely [NHS]. But it is not harmless. Vapes still give you nicotine, which is addictive. And nobody knows the long-term effects yet [NHS]."

**Reply if user taps True:** "Many people think so. Vaping is far less harmful than smoking [NHS]. But less harmful is not the same as harmless. Vapes still give you nicotine, which keeps you hooked. And nobody knows the long-term effects yet [NHS]."

### Myth 5: "Quitting means willpower and misery."

**Answer:** False

**Reply if user taps False:** "Right. Willpower is not the only way. Quit medicines and support raise your chance of stopping [Cochrane 2023]. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. After this, many people feel happier than before [Cochrane 2021]."

**Reply if user taps True:** "Lots of people fear this. Here are the facts. Quit medicines and support raise your chance of stopping [Cochrane 2023]. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. After this, many people feel happier than before [Cochrane 2021]."

**Closing card after the quiz:** "Well done. Each of these beliefs kept the trap shut. Now you know the facts. Next, a short video."

**Button:** Watch the video

## 2.2 Video: What nicotine gives you

Screen type: Video exercise

**Title:** What nicotine gives you
**Time label:** 3 min
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | An old brass balance scale on a plain background. The left pan says "Gives". The right pan says "Takes". Both pans are empty and level. | Gives / Takes | Welcome to Day 2. Today, let's be fair to nicotine. We won't pretend it gives you nothing. We'll put everything on a scale. What it gives on one side. What it takes on the other. Then we look at which side is heavier. | 21 |
| 2 | A small white feather floats down onto the "Gives" pan. The label "A short lift" appears beside it. | A short lift | So, what does nicotine give you? First, a short lift. A small rush. It lasts a few minutes, and then it fades. | 11 |
| 3 | A second feather lands on "Gives". Label: "A few minutes of calm". A small storm cloud above a head goes grey, then comes back darker. | A few minutes of calm | Second, a few minutes of calm. But as you saw in the quiz, most of the stress came from the last cigarette wearing off. The calm only fills the gap the last one made. | 16 |
| 4 | A third feather lands on "Gives". Label: "A pause". Small pictures show a person stepping outside, then friends chatting. Then the cigarettes in their hands turn into cups of tea and bottles of water. Everyone still smiles. | A pause | Third, a pause. A step outside. A chat with a friend. These moments matter. But look closely. The pause, the fresh air, the friend. None of them need nicotine. A short walk, a glass of water or a cup of tea does the same job. | 23 |
| 5 | Coins and notes fall onto the "Takes" pan with a heavy clunk. The scale tips. | Your money | Now the other side. First, money. Pack by pack, pod by pod, it adds up to a lot. On Day 4, you'll see your own number. Most people are surprised. | 14 |
| 6 | A pair of lungs and a flight of stairs fall onto "Takes". The scale tips further. | Your breath | Next, your breath. Smoke damages your airways and your lungs [CDC]. The stairs feel steeper. The morning cough comes back every day. | 12 |
| 7 | A simple heart and a brain shape fall onto "Takes". | Your health | Then, your health. Smoking harms nearly every organ in your body [US Surgeon General 2014]. It makes heart disease and stroke two to four times more likely [CDC]. Tomorrow, we look at this more closely, along with the good news about healing. | 20 |
| 8 | A clock falls onto "Takes". Behind the scale, a window shows a person standing outside in the heat. | Your time | Then, your time. Five minutes here. Ten minutes there. Standing outside in the heat or the rain. On Day 4, we add it up. | 11 |
| 9 | A framed family photo is set gently onto "Takes". The scale is now almost on the floor. | The people you love | And last, the people you love. Smoke harms the people near you too. There is no safe level of second-hand smoke [US Surgeon General 2006]. Children smell it on your clothes. Some evenings, you step outside instead of staying with your family. | 21 |
| 10 | The scale crashes down on the "Takes" side. The three feathers float up into the air and drift away. | A bad deal | Now look at the scale. Three feathers on one side. A pile of heavy things on the other. Nicotine is not a friend. It's a bad deal. And you have been paying for it for a long time. | 18 |
| 11 | The person from Day 1 stands beside the scale, calm, looking at it. They nod and step back. | What am I getting? What am I paying? | You don't have to do anything with this yet. But next time you light up or pick up your vape, picture this scale. Ask yourself: what am I getting, and what am I paying? Tap Done when you are ready. | 18 |

Total: about 185 seconds (3 min 5 s).

## 2.2a Read card: The lies a craving tells

Screen type: Read card (one lie per card, swipe)

**Title:** The lies a craving tells

**Intro text:** A craving talks to you. It sounds friendly, and it sounds like your own voice. But it tells lies. Here are the most common ones, and the truth behind each.

| Lie | The craving says | The truth | Source tag |
|---|---|---|---|
| 1 | "Smoke this one and you'll feel better." | You'll feel less edgy for a few minutes. The edgy feeling came from the last one wearing off. Smoking only fixes what smoking caused. | [NIDA] |
| 2 | "One won't hurt." | One often leads to the next. In one study, most people who smoked in their second week of quitting were smoking again 6 months later. | [Kenford et al. 1994] |
| 3 | "You deserve it. It's been a hard day." | A reward leaves you better off. This one costs your money and your breath. Rest, food or a call to a friend is the real reward. | [CDC] |
| 4 | "You need it to calm down." | Much of the stress comes from withdrawal. On average, people who stop feel less anxious and less stressed a few weeks later. | [Cochrane 2021] |
| 5 | "You need it to focus." | When nicotine wears off, your focus drops. This is withdrawal. A few weeks after you stop, your focus settles. | [NHS] |
| 6 | "This feeling will never go away." | Cravings get weaker and come less often. On average, withdrawal lasts 3 to 4 weeks. | [NHS] |
| 7 | "You already slipped, so why stop now?" | One slip is not a failure. Many people slip before they stop for good. Start again now. | [CDC] |
| 8 | "Vaping doesn't count." | A vape still gives you nicotine, and nicotine keeps you hooked. Your goal is to be free of both. | [NHS] |
| 9 | "Now is a bad time to stop." | No time is perfect. Stopping helps your health at any age. | [CDC] |
| 10 | "You'll put on weight." | Some people put on weight. Regular meals, water and walks help. The health gain from stopping is far bigger. | [NHS] |

**Closing card:** Next time a craving talks, name the lie. Then read the truth. The craving passes whether you smoke or not.

**Button:** Got it

Dev note: also opens from the Tools tab row "Craving lies". Show each source tag as a source link under its card.

## 2.3 Day 2 complete

Screen type: Day complete

**Badge:** Day 2: I know the truth

**Message:** Day 2 done. Five beliefs checked. One bad deal seen clearly. You now know more about nicotine than most people. Day 3 opens in 12 hours. Tomorrow: what happens inside your body, and how it heals.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Share button:** Share my progress

**Share card text:** Day 2. Learning fast.

# Day 3

Goal: show the real damage, then show the body heals. Facts, not horror.

## 3.1 Video: Inside your body

Screen type: Video exercise (animated)

**Title:** Inside your body
**Time label:** 5 min
**Button:** Done

Art direction: clean, friendly, medical-style drawings. No blood, no gore, no shock images, no diseased-lung photos. Damaged organs are drawn as dull grey. Healing is shown as warm colour and soft glow returning.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A soft blue outline of a human body turns slowly. | Day 3: Inside your body | Welcome to Day 3. Today, we look inside your body. We'll be honest about what smoke does. But this is not a horror film. For every part of the body, we'll also show you what heals when you stop. All you do today is watch. | 22 |
| 2 | A puff of grey smoke goes into the lungs. Tiny dots pass from the lungs into the blood, then spread out to every organ like a map of rivers. | Smoke reaches every organ | When you smoke, the smoke goes deep into your lungs. From there, nicotine and other chemicals pass into your blood. Your blood carries them all over your body [CDC]. Cigarette smoke has more than 7,000 chemicals. Hundreds are toxic, and about 70 cause cancer [CDC]. | 23 |
| 3 | Close-up of the lungs. The tiny airways turn grey and narrow. Small air sacs lose their shape. | Your lungs | Let's start with your lungs. Smoke damages your airways and the tiny air sacs inside your lungs [CDC]. Over years, this leads to a lung disease called COPD, which makes it hard to breathe [NHS]. Smoking causes about 7 in 10 cases of lung cancer [NHS]. | 22 |
| 4 | The lungs glow warm. The airways open up again. A person climbs stairs without stopping. | Your lungs heal | Now the good part. Three days after you stop, breathing feels easier [NHS]. Over the next months, coughing and shortness of breath ease [US Surgeon General 1990]. Ten years after you stop, your risk of dying from lung cancer is about half a smoker's [NHS]. | 21 |
| 5 | A heart beating fast. Red blood cells carry small grey "CO" tags instead of bright oxygen bubbles. A blood vessel narrows. | Your heart and blood | Now, your heart. Smoke puts carbon monoxide into your blood. It takes the place of oxygen [NHS]. Nicotine makes your heart beat faster and raises your blood pressure [NIDA]. Smoke also damages your blood vessels [CDC]. All of this makes heart disease and stroke two to four times more likely [CDC]. | 25 |
| 6 | The grey tags drop off. Bright oxygen bubbles return. The heartbeat slows to a steady, even line. | Your heart heals | Your heart starts to recover fast. 20 minutes after your last cigarette, your heart rate starts to come back to normal [NHS]. After 8 hours, the carbon monoxide in your blood halves, and oxygen goes back up [NHS]. After 1 year, your risk of heart disease is about half a smoker's [US Surgeon General 1990]. | 26 |
| 7 | The body outline with small spots lighting up in amber: mouth, throat, voice box, food pipe, lungs, stomach, pancreas, kidney, bladder. A label "Known to cause cancer" appears next to a tobacco leaf. | Cancer | Here is a hard fact. Tobacco smoke causes cancer. Cancer experts at the World Health Organization put it in their highest risk group [IARC]. Smoking causes cancer in many parts of the body. These include the mouth, throat, voice box, food pipe, lungs, stomach, pancreas, kidney and bladder [CDC]. | 26 |
| 8 | A simple graph line rises with more cigarettes. Then the cigarettes disappear and the line slowly bends down over a calendar of years. | Stop, and the risk falls | The good news: when you stop, your cancer risk starts to fall. Within 5 to 10 years, your extra risk of mouth, throat and voice box cancer drops by half [CDC]. The longer you stay free, the lower it goes. | 19 |
| 9 | A tongue, a nose and a smile. The colours are dull. Then they brighten. | Taste, smell and smile | Smoke dulls your taste and smell [NHS]. It stains your teeth and harms your gums [CDC]. Two days after you stop, your taste and smell start to come back [NHS]. | 15 |
| 10 | A vape and a heated tobacco stick appear on a plain table. A thin mist rises from the vape. | What about vapes? | What about vapes and heated tobacco? Vapes don't burn tobacco, so they make far fewer harmful chemicals than smoke [NHS]. But the vapour still has some. And nicotine still speeds up your heart and keeps you hooked [NIDA]. Heated tobacco still gives off harmful chemicals too [WHO 2023]. | 24 |
| 11 | A shisha pipe and a small midwakh pipe on a low table. Smoke curls up from both. | Shisha and midwakh | Shisha and midwakh are tobacco too. The water in a shisha does not make the smoke safe [WHO 2005]. In one shisha session, you breathe in far more smoke than from one cigarette [WHO 2005]. Dokha in a midwakh is strong tobacco with a lot of nicotine [Vupputuri 2016]. | 22 |
| 12 | A globe turns. Small dots light up across every country. | 7 million deaths a year | Put it all together, and the numbers are big. Tobacco kills more than 7 million people every year. More than 1.6 million of them did not smoke. They breathed other people's smoke [WHO 2026]. | 17 |
| 13 | The globe fades. The person from Day 1 sits quietly, breathing slowly. A soft circle grows and shrinks. | Breathe | This is a lot to take in. Take a slow breath. (pause 3s) You are not here to feel scared. You are here to get the facts. And the facts have a second half. | 17 |
| 14 | The body outline fills with warm light, part by part: heart, blood, nose, lungs, legs. A timeline runs along the bottom: minutes, days, weeks, months, years. | Your body heals | When you stop, your body starts to heal. Within minutes, your heart rate settles. Within days, you taste more and breathe easier. Within weeks, blood flows better to your heart and muscles [NHS]. Within months, you cough less [US Surgeon General 1990]. Over years, your risk of heart disease, stroke and cancer keeps going down [CDC]. | 25 |
| 15 | The person stands up, tall and calm, glowing softly. | In 4 days, you give your body a break | Your body has been working hard for you this whole time. Cleaning up. Repairing. Waiting. In 4 days, you give it the break it needs. Next, you'll see what heals and when. Take a breath. Then tap Done. | 19 |

Total: about 323 seconds (5 min 23 s). No music tail needed.

## 3.2 Fact cards: Your body after the last puff

Screen type: Fact card (5 cards, swipe)

**Intro line (top of first card):** Here is what gets better after your last puff. Everyone heals at their own pace.

| Card | Big text | One line | Source tag |
|---|---|---|---|
| 1 | 20 minutes | Your heart rate starts to come back to normal. | [NHS] |
| 2 | 48 hours | Your taste and smell start to get better. | [NHS] |
| 3 | 2 to 12 weeks | Blood flows better to your heart and muscles. Walking gets easier. | [NHS] |
| 4 | 1 year | Your risk of heart disease is about half a smoker's. | [US Surgeon General 1990] |
| 5 | Even one a day | One cigarette a day still carries a big part of the heart risk of 20 a day. Cutting down is not enough. Stopping is what counts. | [Hackshaw 2018] |

**Button on last card:** Next

## 3.3 Write-in: What worries me most

Screen type: Write-in

**Title:** What worries me most

**Question:** Which health risk worries you the most? Why?

**Helper text:** There is no wrong answer. It might be your lungs, your heart, your teeth, your breath, or something else.

**Text box placeholder:** Write it here...

**Button:** Save

**Reply after saving:** "Thank you. Here is the good news about this worry. Your body starts to fix it the day you stop. You are 4 days away."

## 3.4 Day 3 complete

Screen type: Day complete

**Badge:** Day 3: I choose my body

**Message:** Day 3 done. You looked at the hard facts and the hopeful ones. Your body is ready to heal. Day 4 opens in 12 hours. Tomorrow: your own numbers. Most people are surprised.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Share button:** Share my progress

**Share card text:** Day 3. Choosing my health.

# Day 4

Goal: show the user what smoking and vaping cost them in real numbers.

## 4.1 Calculator: What smoking costs you

Screen type: Calculator (uses the numbers from Day 0, screen 0.6)

**Title:** What smoking costs you

**Intro text:** These numbers come from what you told us on Day 0. They are not here to make you feel bad. They show you what is about to come back to you.

**Line 1 (big number):** [money per year]
**Label:** spent on smoking and vaping each year

**Line 2 (big number):** [money in 10 years]
**Label:** spent on smoking and vaping in 10 years

**Small question under line 2:** How long does one cigarette, vape break or shisha session take you, from start to finish?
**Answer options:** About 5 minutes / About 10 minutes / About 15 minutes / More than 15 minutes

**Line 3 (big number):** [hours per year]
**Label:** hours a year spent smoking or vaping. About [days per year] full days.

**Example shown under the numbers (first-time help):** Example: half a pack a day at [example price] a pack adds up to [example total] a year.

**Reply under the numbers:** Take a moment with these numbers. From Day 7, this money stays in your pocket. LastPuff counts every bit you save.

**Button:** Next

Dev notes:

- Money per year = money per week × 52.14.
- Example price = the local price of one pack of 20 cigarettes in the user's country. Example total = example price ÷ 2 × 365.
- Money in 10 years = money per year × 10.
- Hours per year = uses per day × 365 × minutes per use ÷ 60. Minutes per use = 5, 10, 15 or 20 from the small question. These are team estimates, not medical facts. Show "about" before the number.
- Days per year = hours per year ÷ 24, rounded down.

## 4.2 Write-in: What I will do with this money

Screen type: Write-in

**Title:** What I will do with this money

**Question:** What will you do with the money you save? A trip, a gift for your family, savings, something you have wanted for years?

**Text box placeholder:** My goal is...

**Second field label:** How much does it cost? (optional)

**Button:** Save my goal

**Reply after saving:** "Great goal. You'll see it on your Progress tab, with a bar which fills up as you save. Every day free moves it forward."

## 4.3 Video: The lost minutes

Screen type: Video exercise

**Title:** The lost minutes
**Time label:** 2 min
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A family dinner. The person puts down their fork, stands up and walks out to the balcony with a cigarette. The chat at the table goes on without them. | (none) | Welcome to Day 4. Let's talk about minutes. (pause 1s) How many minutes has nicotine taken from you? Not the big, dramatic ones. The ordinary ones. The ones you spent somewhere else. | 15 |
| 2 | The person stands outside an office in the heat, then in the rain, looking at their phone, alone. | (none) | You know the feeling. Stepping out in the heat. Standing in the rain. Leaving a meeting early. Waking up and reaching for it before you say good morning. Many people call this normal. It isn't. It's what nicotine asks of you. | 19 |
| 3 | Three quick scenes, each seen through a foggy window: a child's football goal while the parent is round the corner smoking, a film paused for a smoke break, a friend telling a story to an empty chair. | Those minutes were the trap's | Think of what those minutes held. A goal you missed. A film you paused. A story you only heard half of. Those minutes were not your fault. They were the trap's. | 15 |
| 4 | Clock faces pile up into a tall stack. Some are grey. | (none) | Add them up over a year, and it's days. Over 10 years, it's weeks of your life spent outside, alone, feeding the trap. | 10 |
| 5 | The stack of grey clocks slowly turns to colour, one by one. | They're not gone | Here is the good news. Those minutes are not gone for good. They're waiting for you. | 8 |
| 6 | The same person stays at the dinner table, laughing, passing a dish. They don't check the time. | Soon, every minute is yours | Picture staying at the table. No checking where your lighter is. No counting the minutes until the next break. No smell on your hands when your child hugs you. | 15 |
| 7 | The person cheers at the child's game. Then plays with the kids at the park. Then breathes in fresh morning air on a walk. | (none) | Soon, every minute is yours again. The game. The park. The walk. And the people you love get all of you, not you minus the breaks. | 13 |
| 8 | The person looks out the window, calm. A soft circle pulses. | Think of one moment you want back | Before you go, think of one moment you want back. Hold it in your mind. (pause 3s) This moment is 3 days away. Hold on to it. Then tap Done. | 16 |

Total: about 111 seconds (1 min 51 s). Add a 9-second music tail to reach 2 minutes.

## 4.4 Day 4 complete

Screen type: Day complete

**Badge:** Day 4: My money, my time

**Message:** Day 4 done. You know what nicotine costs you, in money and in minutes. Soon, both come back to you. Day 5 opens in 12 hours. Tomorrow: what to say when someone offers you a smoke.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Share button:** Share my progress

**Share card text:** Day 4. Taking back my time.

# Day 5

Goal: get ready for smoke breaks, shisha nights and family events.

## 5.1 Read card: Why people push you to smoke

Screen type: Read card (2 cards, swipe)

**Card 1 title:** Why do people push?

**Card 1 body:**

Most people won't care if you don't smoke. Many won't even notice.

But now and then, someone pushes. "Come out for a smoke." "One shisha won't hurt."

Here is why. When you say no, some people start to think about their own smoking. It makes them uneasy. So they push you to join them.

It's about them, not you.

**Card 2 title:** You don't owe anyone a reason

**Card 2 body:**

You don't need to explain. You don't need to argue. You don't need to make anyone else stop.

A short, friendly no is enough. The calmer you are, the faster people move on.

**Button:** Show me how

## 5.2 Practice: Ways to say no

Screen type: Swipe cards

**Intro text:** Here are 4 easy ways to say no. Swipe through them. Pick your favourite. Then say it out loud 3 times. Saying it out loud makes it feel natural when the moment comes.

**Card 1:** "No thanks, I don't smoke."

**Card 2:** "I've stopped, and I feel great."

**Card 3:** "I'll come for the chat, not the smoke."

**Card 4:** "No thanks, I'll have a tea."

**Button on each card:** Make this my line

**After the user picks one:** "Great choice. Now say it out loud 3 times. Smile when you say it."

**Button:** I said it 3 times

**Reply after tap:** "Well done. It's saved to your Tools tab, so it's always there when you need it."

Dev note: the default line is "No thanks, I don't smoke."

## 5.3 Quiz: What would you do?

Screen type: Quiz (one situation per screen, 3 answer options)

**Intro text:** Three real-life moments. Pick what you would do. There is a best answer for each, but no wrong person.

### Situation 1: Your boss asks you to come out for a smoke break.

**Options:**

- A. Go out for the air if you want, say "No thanks, I've stopped", and keep the chat going. **(best answer)**
- B. Take one so it isn't awkward.
- C. Skip every break with your boss from now on.

**Reply if A:** "Good choice. You keep the chat and the fresh air. You skip the smoke. Most people won't think twice about it."

**Reply if B:** "Lots of people feel this pull. But a short, friendly no is far less awkward than you think. Try this: go out for the air, say 'No thanks, I've stopped', and keep talking."

**Reply if C:** "Breaks with your boss matter, and you don't have to give them up. Try this: go out for the air, say 'No thanks, I've stopped', and keep talking."

### Situation 2: Friends invite you to a shisha night.

**Options:**

- A. Go, order a fresh juice or a tea, and say "I don't smoke now." Leave early if you want to. **(best answer)**
- B. Share the shisha, only for tonight.
- C. Stop seeing these friends.

**Reply if A:** "Good choice. Your friends want you there, not your smoke. A drink in your hand stops most questions. And leaving early is always allowed."

**Reply if B:** "It's kind to want to fit in. But one shisha is how the trap opens again. Try this: go, order a fresh juice or a tea, and say 'I don't smoke now.'"

**Reply if C:** "Taking a break from shisha nights in the first weeks is fine. But you don't have to lose your friends. Try this: go, order a fresh juice or a tea, and say 'I don't smoke now.'"

### Situation 3: At a wedding or a majlis, someone hands you a midwakh or a cigarette.

**Options:**

- A. Smile, say "No thanks, I've stopped", and pass it on. **(best answer)**
- B. Take it, out of respect.
- C. Tell the whole room your full story about quitting.

**Reply if A:** "Good choice. A smile and a short no is polite and clear. Most people respect it straight away."

**Reply if B:** "Respect matters, and it's kind to think of your host. But saying no politely is respectful too. Try this: smile, say 'No thanks, I've stopped', and pass it on."

**Reply if C:** "You don't owe anyone your story. A short, friendly 'No thanks, I've stopped' is enough. You decide who hears more, and when."

**Closing card after the quiz:** "You're ready. You know what to say, and you know it's about them, not you."

**Button:** Finish Day 5

## 5.4 Day 5 complete

Screen type: Day complete

**Badge:** Day 5: I know how to say no

**Message:** Day 5 done. You have your line, and you've practised it. When someone offers you a smoke, you'll be ready. Day 6 opens in 12 hours. Tomorrow: your tools for cravings and sleep, and the medicines which help.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Share button:** Share my progress

**Share card text:** Day 5. Ready for anything.

# Day 6

Goal: give the user tools for the hard moments after Day 7, and show the medicines which help.

## 6.1 Video: Ride the wave

Screen type: Video exercise

**Title:** Ride the wave
**Time label:** 3 min
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A calm ocean at sunrise. Small waves. | Day 6: Ride the wave | Welcome to Day 6. Tomorrow is your last puff. Today, you get ready for what comes after. Let's talk about cravings, and how to handle them. | 13 |
| 2 | A wave starts to rise far out at sea. The person from earlier days watches from the beach. | Cravings are normal | After you stop, you'll feel cravings sometimes. It's normal. Everyone who stops smoking feels them, most of all in the first weeks. A craving is not a sign of something wrong. It's a sign of an old habit fading. | 19 |
| 3 | The wave rises, peaks, and falls. A simple curved line traces its shape across the screen. | Rise. Peak. Fall. | A craving is like a wave. It rises. It peaks. Then it falls. It always falls, even when it feels like it won't. | 12 |
| 4 | A kitchen timer ticks. As the hand moves, the wave shrinks. | It passes | Remember this. The craving passes whether you smoke or not. A cigarette ends this one craving. But it also teaches your brain to send the next one, and the next. | 15 |
| 5 | The person runs into the sea and pushes against a wave. It knocks them over. They stand up, wet and tired. | Fighting doesn't work | Most people try to fight a craving. They grit their teeth and tell themselves, "Don't think about a cigarette." But fighting a wave only knocks you over. | 13 |
| 6 | The person paddles out on a surfboard and rides the wave calmly to the shore. | Ride it | So you don't fight the wave. You ride it. Here's how. First, notice it. Say to yourself, "This is a craving. It's a wave. It will pass." | 13 |
| 7 | Close-up of the person, eyes closed. A soft circle grows as they breathe in, holds, and shrinks as they breathe out. A small counter shows the count. | Breathe in 4. Hold 7. Out 8. | Second, breathe slowly. In through your nose for 4. Hold for 7. Out through your mouth for 8. Let's do one now. Breathe in, 2, 3, 4. Hold, 2, 3, 4, 5, 6, 7. And out, 2, 3, 4, 5, 6, 7, 8. | 30 |
| 8 | Three quick shots: the person drinks a glass of cold water, walks around the block, texts a friend. Then they tap the SOS button on their phone. | Move | Third, move. Drink a glass of cold water. Go for a short walk. Call or text your buddy. Tap the SOS button in the app and listen to your script. Give your hands and your mind something else to do while the wave passes. | 19 |
| 9 | Three words float above the waves: "Health", "Family", "Breath". | Remember why | Fourth, remember why. Think of the reasons you wrote on Day 0. Your health. Your family. Your breath. The craving is loud, but your reasons are stronger. | 13 |
| 10 | A calendar runs along the bottom. Each week, the waves get smaller, until the sea is almost flat. | Each wave gets smaller | Here's what happens over time. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. Each wave you ride makes the next one smaller. And one day, you notice you haven't had one in a while. | 18 |
| 11 | The sea goes still. A plain card appears with a red cross icon and the word "Emergency". Calm, clear design, no alarm sounds. | Cravings are not dangerous. These signs are. | One more thing. A craving is a feeling. It is not dangerous. Nicotine withdrawal is not dangerous either [NHS]. But some signs always need help fast. Chest pain. Trouble breathing. Signs of a stroke, like a face drooping on one side or a weak arm. A fit. These are not cravings. Call emergency services straight away. Tap SOS, then "I feel unwell", to see how. | 29 |
| 12 | Back to the calm sea at sunrise. | Next: 4-7-8 breathing | Next, you'll practise the breathing, then get ready for sleep. Tap Done, and let's practise. | 8 |

Dev note: on scene 4, when urge data exists, add this on-screen line: "Your urge went from [before] to [after] in 10 minutes."

**Scene 1 voice-over for users with the pregnancy flag:** Welcome to Day 6. Tomorrow is Day 7. Today, you get ready for what comes after. Let's talk about cravings, and how to handle them.

Dev note: record the pregnancy version of scene 1 as its own file. A redo after a slip uses its own line under the Slip rule.

Total: about 202 seconds (3 min 22 s).

## 6.2 Tool: 4-7-8 breathing

Screen type: Script player (breathing circle)

**Title:** 4-7-8 breathing

**Intro text:** This is your calm-down tool. Use it any time a craving hits. It takes about 80 seconds. Sit or stand. Let your shoulders drop.

**Button:** Start

**On-screen prompts (loop 4 times):**

- "Breathe in" (circle grows, counter 1 to 4)
- "Hold" (circle stays full, counter 1 to 7)
- "Breathe out" (circle shrinks, counter 1 to 8)

**Round counter:** Round [1] of 4

**Voice (optional, first round only):** "Breathe in through your nose. Hold it gently. Now let it out slowly through your mouth."

**After round 4:** "Well done. Notice how you feel now, compared to a minute ago. This tool is always in your Tools tab, and it opens after every SOS script."

**Buttons:** Do it again / Done

Dev note: one round is 19 seconds. 4 rounds is 76 seconds. If the user feels dizzy, the intro on the second use adds: "Feel dizzy? Breathe more gently, or stop and breathe normally."

## 6.3 Read card: Sleep without nicotine

Screen type: Read card (2 cards, swipe)

**Card 1 title:** Sleep without nicotine

**Card 1 body:**

The first nights after you stop are often hard. You might wake up a lot or have strange dreams. This is normal withdrawal [NHS].

It gets better. Sleep problems after stopping pass as your body settles, usually within a few weeks [NHS].

**Card 2 title:** 4 habits for better sleep

**Card 2 body:**

1. Wake up at the same time every day, even at weekends.
2. No screens for 1 hour before bed.
3. No coffee, tea or energy drinks after 2 pm. Once you stop smoking, the same coffee feels stronger, so think about having less.
4. Still awake after 20 minutes? Get up. Do something calm in low light. Go back to bed when you feel sleepy.

Source tag for card 2: [NHS] [Kroon 2007]

**Button:** Got it

**Message after 3 bad nights in a row** (sleep "Badly" in the daily check-in, or a rested score of 3 or lower in the sleep log):

"You've had 3 hard nights in a row. It's tough, and it's common after stopping. Sleep usually gets better within a few weeks [NHS]. Try the Sleep reset. It takes 5 minutes to set up."

**Buttons:** Start sleep reset / Not now

Dev note: "Start sleep reset" opens O2.1 directly.

**Extra line in the first 7 days after Day 7:** Bad sleep and thoughts of hurting yourself? Tap SOS, then "I feel unwell".

**Message after 2 weeks of poor sleep** (sleep "Badly", or a rested score of 3 or lower, on 10 of the last 14 nights):

"Your sleep has been hard for 2 weeks. Please talk to a doctor. Poor sleep has good treatments, and most don't need sleeping pills [AASM 2017]."

**Buttons:** Find a doctor / Not now

## 6.3b Read card: Medicines which help

Screen type: Read card (2 cards, swipe)

**Card 1 title:** Medicines which help

**Card 1 body:**

You don't have to stop on willpower alone. Quit medicines ease cravings and help you stay stopped.

- Nicotine replacement: a patch, gum, lozenge or mouth spray. It gives you a little nicotine without the smoke. You lower the dose over a few weeks, then stop [NHS].
- Varenicline: a tablet from a doctor. It eases cravings and makes smoking feel less rewarding [NHS].
- Cytisine: a tablet made from a plant. It works in a similar way to varenicline [Cochrane 2023]. It is not sold in every country.

The best ones about double your chance of stopping for good, compared with no medicine [Cochrane 2023]. A patch plus a fast one, like gum or spray, works better than one kind alone [Cochrane 2019].

**Card 2 title:** How to get them

**Card 2 body:**

Talk to a doctor or pharmacist. Tell them your quit day is tomorrow.

Some tablets start before your quit day. Your doctor tells you when [NHS].

Nicotine replacement starts on your quit day, after your last puff. Use it every day, as the leaflet says, for the whole course [NHS].

A stop smoking service gives you medicine and support together. With both, you are up to 3 times more likely to stop [NHS].

**Line for users with the pregnancy flag:** You told us you're pregnant, trying for a baby or breastfeeding. So varenicline and cytisine are not for you. Nicotine replacement is an option with your midwife's or doctor's advice [NHS].

**Small print:** Every medicine has side effects. Read the leaflet. LastPuff does not replace a doctor.

**Buttons:** Find a clinic near me / Got it

## 6.4 Record your script

Screen type: Voice recorder

**Title:** Record your script

**Intro text:** Hearing your own voice helps you believe the words. You'll read your main craving script out loud. LastPuff saves it, and plays it when you tap SOS.

**Tips (small text):**

- Find a quiet spot.
- Hold the phone about a hand's width from your mouth.
- Read slowly and calmly, as if you're talking to a friend.
- It's fine to stumble. Keep going.

**Script on screen:** Script 1, Version A, voice lines only. See "Craving scripts" below. The "Screen:" lines are not read out.

**Buttons:**

- Record
- Stop
- Play back
- Record again
- Save
- Use the app voice instead

**Reply after saving:** "Saved. Your voice is now your SOS script. You're ready for tomorrow."

**Reply after "Use the app voice instead":** "No problem. The app voice plays your script. Record your own any time in the Tools tab."

## 6.5 Day 6 complete

Screen type: Day complete

**Badge:** Day 6: I am ready

**Message:** Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow is your last puff. Keep one cigarette, or your vape for one last session. Nothing more.

**Message for users with the pregnancy flag:** Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 with your reasons, not a cigarette. Don't buy any.

**Extra line for users sent to screen 0.4b:** Before tomorrow, check the plan from your doctor or pharmacist. Follow it, even if it's different from what LastPuff says.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Share button:** Share my progress

**Share card text:** Day 6. Tomorrow is the big day.

# Day 7

Goal: the user has one last puff (or none), throws away everything they use to smoke or vape, and becomes a non-smoker.

Lock rule: Day 7 is never locked. Stopping smoking is the safest step for every user, including users sent to screen 0.4b. Users sent to 0.4b see a reminder on screen 7.0.

Slip rule: when a user redoes Day 7 after a slip, Day 7 always uses the no-smoke version of 7.1 and 7.3. There is no planned last puff after a slip. The "Do it with a last puff" choice and 7.0 Questions 1 and 3 do not show.

On a redo after a slip, use these lines instead:

- **6.1 scene 1 voice-over:** "Welcome back to Day 6. Tomorrow, you do Day 7 again, without a last puff. Today, you get ready for what comes after. Let's talk about cravings, and how to handle them."
- **6.5 message:** "Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 again, with your reasons, not a cigarette. Don't buy any."
- **Home Day 7 day line:** "Your fresh start."
- **Day 7 push (full):** "Today is Day 7 again. Your fresh start. Find 30 quiet minutes and open LastPuff."
- **Day 7 push (private):** "You have a new message."

## 7.0 Before you start

Screen type: Quiz (yes or no, one question per screen)

**Title:** Before you start

**Intro text:** Today is Day 7. Three quick checks first.

**Extra line at the top for users sent to 0.4b:** Have you talked to a doctor or pharmacist about stopping? If they gave you a plan, their plan comes first today.

**Buttons for users sent to 0.4b (before the questions):** I have talked to a doctor or pharmacist / Not yet, go on

**Reply after "I have talked to a doctor or pharmacist":** "Great. Follow their plan today."

**Reply after "Not yet, go on":** "Okay. Stopping today is the safest step for you. Please talk to a doctor or pharmacist in the next 2 days. Some medicines build up in your blood after you stop smoking [Kroon 2007]. Ask them to check yours."

**Users with the pregnancy flag** do not see Questions 1 and 3. Day 7 always uses the no-smoke version for them.

**Question 1:** Are you somewhere you're allowed to smoke, outside and away from children?

- Reply if Yes: "Good. Next question."
- Reply if No: "Please go outside, away from children and other people, before you start. Or do this lesson later."
- Buttons after No: I'm outside now / I'll do it later

**Question 2:** Has a doctor or pharmacist given you a quit medicine?

- Reply if Yes: "Good. Take it exactly as they told you. Using nicotine replacement? Start it after your last puff today. Taking a tablet? Keep to the days your doctor gave you. Not sure when to start? Ask your pharmacist today."
- Effect: none. The user still does the version they choose.
- Reply if No: "Thanks. One more."

**Question 3:** Do you want to do Day 7 without a last puff?

- Reply if Yes: "Good choice. You do today's lesson without a cigarette or vape."
- Effect: the app plays the no-smoke version of 7.1 and 7.3.
- Reply if No: "All set."

**Button:** Next

## 7.1 Get ready

Screen type: Read card

**Title:** Today is the day

**Body:**

You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.

Today, you have one last cigarette or one last vape. Then you throw away everything you use to smoke or vape.

Here is what you need:

- One cigarette, or your vape for one last session. Nothing more.
- A bag for everything you throw away: lighters, packs, pods, chargers, devices, pipes.
- A quiet place outside, away from children.
- 30 minutes.
- Your phone on silent, with other apps closed.

No cigarette or vape with you? Tap "I don't have one".

**Line for vapers:** Your last session is a few slow puffs, not a whole pod. With heated tobacco, use one stick. After it, your device, pods, liquid, sticks and charger all go in the bag.

**Line for shisha:** A full shisha session is too long for this lesson. Do Day 7 without a last puff. Tap "I don't have one". Then put your shisha pipe, hose, coals and tobacco in the bag.

**Line for midwakh:** Fill your midwakh once, with one small pinch of dokha. After it, the pipe and the rest of your dokha go in the bag.

**Buttons:** I'm ready / I don't have one

Dev note: "I don't have one" plays the no-smoke version.

**No-smoke version body:**

You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.

Today, you do this lesson without a cigarette or vape. It's a strong choice.

You need a quiet place, a bag for anything you still have, and 30 minutes. Put your phone on silent.

Dev note: the no-smoke version shows when 7.0 Question 3 was Yes, the user tapped "I don't have one", the user is redoing Day 7 after a slip, or the user has the pregnancy flag.

**Button:** I'm ready

## 7.2 Your reasons

Screen type: Read card (one reason per screen, large text, tap to go on)

**Title:** Why you are doing this

**Line above the first reason:** On Day 0, you told us why you want to stop.

**Then, one per screen:** [reason 1] / [reason 2] / [reason 3]

Dev note: skip empty reasons.

**Last screen:** These are your reasons. Keep them in mind for the next few minutes.

**Button:** Start the video

## 7.3 Video: The last puff

Screen type: Video exercise (guided)

**Title:** The last puff
**Time label:** 4 min
**Button:** Done

Note: the user follows along outside with their real cigarette or vape. Leave the pauses in. Use only a soft background tone under the pauses. The visuals show one person with a cigarette. Vape users see the same scenes with a vape.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Soft morning light. A quiet balcony. The person from earlier days sits down on a chair. | Day 7: The last puff | Welcome to Day 7. This is the day you have been getting ready for. For the next few minutes, follow my voice. Do each step with your real cigarette or vape. Take your time. There's no rush. | 17 |
| 2 | Close-up of one cigarette, or one vape, held in an open hand. Nothing else in the frame. | Look | Hold your cigarette or your vape in your hand. Look at it. (pause 2s) The shape. The colour. The brand. (pause 2s) This small thing has taken a big place in your life. Today, you see it as it is. | 22 |
| 3 | The hand brings it close to the face. | Smell | Now bring it close and smell it. (pause 2s) Notice the smell on its own. Not the memories. Not the coffee, or the break with friends. Only the smell. (pause 2s) | 17 |
| 4 | Small pictures from Day 2 float past: a feather, a scale, a clock. | The old story | For years, your brain told you this meant calm. Focus. A break. On Day 2, you checked those stories one by one. Now, let's check the thing itself. | 14 |
| 5 | The person lights the cigarette, or switches on the vape, and takes one slow puff, eyes closed. Their face is calm and curious. | One slow puff | Light it, or switch it on. Take one slow puff. (pause 3s) Notice the taste. Is it harsh? Hot? Bitter? Sweet? (pause 3s) Notice your throat and your chest. There's no right answer. Only what you notice. | 23 |
| 6 | The person breathes out. Smoke or vapour drifts away. The camera stays on their face. Nothing changes around them. | What changed? | Now breathe out slowly. Watch it drift away. (pause 3s) Wait a moment. Notice what changes. (pause 5s) For most people, nothing big happens. A small buzz. A dry mouth. No problem solved. Whatever you felt, notice it. The promise was always bigger than the puff. | 28 |
| 7 | The cigarette or vape rests in the person's hand. Three questions appear one by one. | What has it given me? / What has it taken? / Is it worth it? | If you want, take one more slow puff. Or don't. It's your choice. (pause 3s) Now ask yourself three questions. What has this given me? (pause 3s) What has this taken from me? (pause 3s) Is it worth it? (pause 3s) | 28 |
| 8 | The user's reasons appear on screen, one after another, in large text. | [reason 1] / [reason 2] / [reason 3] | Read your reasons on the screen. (pause 5s) These are what you choose today. | 12 |
| 9 | The person presses the cigarette out in an ashtray until the smoke stops, or switches the vape off. Slow motion. | Put it out | Now put it out. Press the cigarette out until the smoke stops, or switch your vape off. (pause 3s) This was your last puff. (pause 5s) Your body starts to heal from this minute. | 21 |
| 10 | The person drops a lighter, a pack, pods, a charger and a vape into a bag. They tie it and carry it to the bin outside. The lid closes. | Throw it all away | Take your bag. Put in every lighter, pack, pod, charger, device, pipe and pinch of tobacco you have. (pause 3s) Tie the bag and put it in the bin outside. More at home, in the car or at work? Throw it away today. A clear home makes the next weeks easier. | 25 |
| 11 | The person sits back down. A soft circle grows and shrinks with a counter. | Breathe in 4. Hold 7. Out 8. | Come back and sit down. Let's breathe together. Breathe in, 2, 3, 4. Hold, 2, 3, 4, 5, 6, 7. Out, 2, 3, 4, 5, 6, 7, 8. (pause 2s) | 25 |
| 12 | Light fills the balcony. The person stands and takes a deep breath of fresh air. | You are a non-smoker | This was your last puff. (pause 2s) From this moment, you are a non-smoker. Not someone trying to stop. A person who doesn't smoke or vape. You have walked out of the trap. (pause 2s) Next, you make your promise. Tap Done when you're ready. | 25 |

Total: about 257 seconds (4 min 17 s).

**Line for midwakh:** Tap the pipe out.

Dev note: for midwakh users, the line above replaces the scene 9 on-screen text, and the scene 9 visual shows the person tapping out a midwakh pipe.

### 7.3 No-smoke version

Shown when 7.0 Question 3 was Yes, the user tapped "I don't have one", the user is redoing Day 7 after a slip, or the user has the pregnancy flag. It replaces scenes 1, 2, 3, 5, 6, 7, 9, 10 and 12. Scenes 4, 8 and 11 stay the same. Time label: 3 min.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Same as above. | Day 7: The last puff | Welcome to Day 7. Today, you do this without a cigarette or vape. It's the right choice for you. Follow my voice. Take your time. | 12 |
| 2 | An outline of a cigarette and a vape, drawn in soft grey, appears on an empty table. | Picture it | Close your eyes for a moment. Picture your cigarette or your vape in your hand. The shape. The colour. The brand. (pause 3s) | 14 |
| 3 | The outline fades a little. | The smell | Think of the smell. Stale and strong, or sweet and fake. (pause 2s) Notice it's only a smell, without the memories wrapped around it. | 12 |
| 4 | Small pictures from Day 2 float past: a feather, a scale, a clock. | The old story | For years, your brain told you this meant calm. Focus. A break. On Day 2, you checked those stories one by one. Now, let's check the thing itself. | 14 |
| 5 | The outline stays still. | The taste | Now think of the first puff. The taste. The hit in your throat. (pause 3s) Was it ever the taste you wanted? Or the feeling you hoped would come after? | 16 |
| 6 | A wave rises and falls beside the outline. | What came after | And what came after? A short lift. Then the dip. Then the pull toward the next one. The promise was always bigger than the puff. | 13 |
| 7 | Three questions appear one by one. | What has it given me? / What has it taken? / Is it worth it? | Open your eyes. Ask yourself three questions. What has nicotine given me? (pause 3s) What has it taken from me? (pause 3s) Is it worth it? (pause 3s) | 19 |
| 8 | The user's reasons appear on screen, one after another, in large text. | [reason 1] / [reason 2] / [reason 3] | Read your reasons on the screen. (pause 5s) These are what you choose today. | 12 |
| 9 | The grey outline fades away to nothing. | Let it go | Picture the cigarette or vape fading away. (pause 3s) It has no place in your life from today. | 12 |
| 10 | A bag is tied and dropped in a bin. | Throw it all away | If there are cigarettes, vapes, pods, lighters or pipes at home, throw them away today. Or ask someone you trust to take them. A clear home makes the next weeks easier. | 14 |
| 11 | The person sits back down. A soft circle grows and shrinks with a counter. | Breathe in 4. Hold 7. Out 8. | Come back and sit down. Let's breathe together. Breathe in, 2, 3, 4. Hold, 2, 3, 4, 5, 6, 7. Out, 2, 3, 4, 5, 6, 7, 8. (pause 2s) | 25 |
| 12 | Light fills the room. The person stands at the open window. | You are a non-smoker | From this moment, you're a non-smoker. If you have a plan from your doctor or midwife, follow it every day. (pause 2s) Next, you make your promise. Tap Done when you're ready. | 17 |

Total: about 180 seconds (3 min).

## 7.4 My promise

Screen type: Write-in and sign

**Title:** My promise

**Intro text:** Read your promise out loud. Then sign it with your finger.

**Promise text (large):**

I am a non-smoker from today.
I do not need nicotine to relax, to focus or to take a break.
I choose my health, my people and my future.

**Optional text box label:** Add your own line (optional)

**Placeholder:** For example: "I choose clean air for my kids."

**Signature box label:** Sign here

**Buttons:** Clear / Sign my promise

**Reply after signing:** "Signed on [date] at [time]. Your counter starts now."

## 7.5 Video: Your script

Screen type: Video exercise (script player). Calm sea at sunrise. Each line appears on screen as it is spoken.

**Title:** Your script
**Time label:** 2 min
**Button:** Done

Dev note: scenes 2 to 9 are the Final Script (see "Craving scripts"). Scenes 2 to 8 use the same words as Script 1, Version A. If the user recorded their own script on Day 6, play their recording over scenes 2 to 8 instead of the app voice. Scenes 1, 9 and 10 always use the app voice. No personal data is spoken. Personal data appears in the on-screen text only.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A calm sea at sunrise, from Day 6. | Your script | This is your main craving script. From today, it plays when you tap SOS. Listen now, while you feel calm. Then it's ready when you need it. (pause 2s) | 15 |
| 2 | The person from earlier days, standing on the beach, looking at the sea. | I am a non-smoker now. I don't smoke or vape. | I am a non-smoker now. I don't smoke or vape. (pause 2s) This feeling is a craving. It comes from an old habit. It is not a need. It's a signal, and it's fading. | 18 |
| 3 | A single wave rises, peaks, and falls on the shore. | It rises. It peaks. It falls. | I know how waves work. This one rises, it peaks, and it falls. It falls whether I smoke or not. | 10 |
| 4 | The balance scale from Day 2, tipped heavily on "Takes". | A bad deal | Nicotine never gave me much. A short lift. A few minutes of calm. And it took my breath, my money and my time. | 12 |
| 5 | The user's reasons appear in large text, one by one. | [reason 1] / [reason 2] / [reason 3] | I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s) | 12 |
| 6 | The body outline from Day 3, glowing warmer. | My body is healing | My body is healing every day. My breathing is getting easier. My taste and smell are coming back. | 9 |
| 7 | Three quick shots: a glass of cold water, a person walking, the breathing circle. Then a person smiling and shaking their head at an offered cigarette. | My line: [my no line] | If the craving stays strong, then I drink cold water, walk for 5 minutes and breathe 4-7-8. If someone offers me a cigarette or a vape, then I say my line. Short and calm. | 15 |
| 8 | The person on the beach, calm, the sea now flat. | Free since today | Every day free counts. I'm proud of each one. I am free. | 7 |
| 9 | A tied bag drops into a bin. The lid closes. | Today I threw it all away | Today I threw it all away. I don't need it back. (pause 2s) | 7 |
| 10 | The SOS button on the Home screen, glowing gently. | Tap SOS any time | From now on, each time you hear this, remember today. The day you had your last puff. (pause 2s) Tap Done. | 11 |

Total: about 116 seconds (1 min 56 s). Add a 4-second music outro to reach 2 minutes.

**Scene 10 voice-over for the no-smoke version:** From now on, each time you hear this, remember today. The day you chose to be free. (pause 2s) Tap Done.

## 7.6 Celebration

Screen type: Day complete

**Badge:** Free

**Title:** You did it

**Message:** You are a non-smoker. Your body starts to heal within 20 minutes of your last puff.

**Counter line:** Smoke-free and vape-free for [hours] hours

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Share button:** Share my progress

**Share card text:** I reached a big goal today. Proud of myself.

**Button:** Next

## 7.7 Your first week: stay safe

Screen type: Read card (must be read before the Home screen opens)

**Title:** Your first week: what to expect

**Body:**

Most people have cravings in the first days. Many also feel grumpy, restless, hungry or low. Some find it hard to sleep or focus.

These are normal withdrawal signs. They are not dangerous [NHS]. They are worst in the first week. On average, they last 3 to 4 weeks [NHS].

What helps:

- Play your SOS script and do 4-7-8 breathing.
- Drink water and eat regular meals.
- Keep your hands and mouth busy.
- Use your quit medicine every day, if you have one.

Low mood for more than 2 weeks? Talk to a doctor. Thoughts of hurting yourself? Tap SOS, then "I feel unwell".

Chest pain, trouble breathing, signs of a stroke or a fit are never withdrawal. Call [local emergency number] straight away.

**Line for users who use nicotine replacement:** Keep using your patch, gum, lozenge or spray as planned. It's a short-term medicine, not a slip. You lower the dose over a few weeks, then stop [NHS].

**Extra line for users sent to 0.4b:** Keep following the plan from your doctor or pharmacist. Ask them to check your other medicines this week.

**Buttons:** Add an emergency contact / Got it

## 7.8 Tonight

Screen type: Read card

**Title:** Tonight

**Body:**

Eat a proper meal. Drink plenty of water.

Tonight, keep away from the places where you used to smoke or vape.

Go to bed at your usual time. Your night script plays 30 minutes before bed.

Tomorrow morning, you wake up as a non-smoker. Your morning script is ready for you.

**Button:** Go to Home

# App tabs and SOS

The tab bar shows on every main screen: Home / Progress / Community / Tools / Profile. The Progress and Tools tabs are in "After Day 7".

## Home tab

### Home, Days 0 to 7

- **Header:** Day [current day] of 7
- **Date line:** [weekday], [date]
- **Progress strip label:** [days done]/7
- **Today card:** [day title] / [day line] / "[steps] steps · about [minutes] min"
- **Button:** Start Day [N]
- **Button if the day is started:** Keep going
- **Button if the day is locked:** Day [N] opens in [hours] h [minutes] min
- **Reasons strip:** You stop for [reason 1] and [reason 2]. With one reason: You stop for [reason 1]. With none: hide the strip.
- **SOS button:** SOS
- **Tab bar:** Home / Progress / Community / Tools / Profile

| Day | Day title | Day line |
|---|---|---|
| 0 | Getting started | A few questions to keep you safe. |
| 1 | Why do I smoke? | See how the trap works. |
| 2 | Myths about nicotine | Five beliefs. Which ones are true? |
| 3 | What smoke does to your body | See what smoke does inside you, and what heals. |
| 4 | Money and time | What does smoking cost you each year? |
| 5 | Saying no | Easy ways to say no to a smoke. |
| 6 | Cravings, sleep and medicines | Set up your tools for after Day 7. |
| 7 | The last puff | Your last puff, and your first day free. |

**Day 7 day line on a redo after a slip, or with the pregnancy flag:** Your fresh start.

### Lesson list

- **Progress line:** [done] of [total] done
- **Step type labels:** Video / Read card / Quiz / Write-in / Fact cards / Day complete
- **Step meta:** [type] · [minutes] min
- **State labels:** Done / Up next / Locked

### Home, after Day 7

- **Header:** Day [day X] free
- **Check-in card:** Daily check-in. 30 seconds.
- **Check-in button:** Start
- **Check-in card after it is done:** Checked in today. See you tomorrow.
- **Coach card:** as in "Coach card on Home" (Life coach)
- **Hard time card (shown 2 hours before [hardest time]):** Your hard time of day is coming. Got cold water and gum ready? Your script is one tap away.
- **Health card:** Next health win in [N] days.
- **Health card button:** See all
- **SOS button:** SOS

## SOS screen

Screen type: Script player (opens from the red SOS button on Home)

**Header label:** SOS

**Title:** Your craving script

**Player line:** Your voice · [time left]

**Player line with the app voice:** App voice · [time left]

**Pause button label (for screen readers):** Pause script

**Button, always at the bottom:** I feel unwell

Dev note: "I feel unwell" opens the "I feel unwell" question screen (see Emergency screen).

**Line above the player (one only, first match):** Your truer thought: [truer thought]

**Line above the player when there is no truer thought:** Your top trigger: [trigger 1]

Dev note: the truer thought shows for 7 days after ongoing exercise 3.

**Link under the player:** Pick a trigger script

Dev note: "Pick a trigger script" lists the Script 6 trigger scripts, with the user's ticked triggers from screen 1.2 first.

**Order:** the main craving script plays first. The 4-7-8 breathing comes after it, never at the same time.

**When the script ends:**

**Question:** How do you feel now?

**Buttons:** Better / Still strong / Surf it

- After "Better": "Well done. You rode the wave." Button: Close
- After "Still strong": first, when a plan exists, the line "Your plan for [trigger 1]: [trigger plan 1]". Then "Let's breathe together." Then the 4-7-8 breathing tool (screen 6.2) plays.
- After "Surf it": opens the urge-surfing guide (ongoing exercise 1 in exercises.md).

**After the breathing, the same question shows again.** If the user taps "Still strong" again:

**Title:** Talk to someone now

**Body:** Saying a craving out loud to someone often helps it pass.

**Buttons:** Message [support name] / Text my buddy / Message my coach / Call [contact name]

Dev note: "Message [support name]" shows only if ticked on 7.7b. Hide any button whose person is not set. If none is set, show "Play my script again" and "Find a clinic near me".

## Community tab

**Title:** Community

**Section tabs:** Stories / My buddy / Groups

### Stories

- **Heading:** Stories from people who stopped
- **Line:** Our team checks every story before it goes up.
- **Story card meta:** [first name or initial] · [days] days free
- **Button on a story:** This helped me ([count])
- **Link:** Report this story
- **Report reply:** "Thanks. Our team will look at it today."
- **Empty state:** "No stories yet. Check back soon."

### My buddy

- **No buddy, title:** Find a buddy
- **Body:** A buddy is someone at the same stage as you. You chat in LastPuff. Nobody sees your phone number.
- **Button:** Find me a buddy
- **While searching:** "Looking for someone at your stage. We'll let you know."
- **Matched:** "Meet [buddy name]. They're on Day [buddy day]. Say hi."
- **Chat input placeholder:** Type a message...
- **Chat banner:** Your buddy is not a doctor. In an emergency, call [local emergency number].
- **Menu items:** Report / Leave buddy chat
- **Leave confirm:** "Leave this buddy chat? We'll find you a new buddy if you want one."
- **Leave confirm buttons:** Leave / Stay

### Groups

- **Row:** Join a group (opens the "Join a group" screen in "WhatsApp groups")
- **In-app group header:** [group name] · [member count] members
- **Link at the top:** Group rules (opens the pinned rules)
- **Mentor tag on messages:** Mentor

## Profile tab

**Title:** Profile

| Row | Line or value | Action |
|---|---|---|
| Your first name | [first name], or "Add your first name. Your coach uses it." | Edit |
| My reasons | [reason 1] | Edit |
| My numbers | Uses, money and times from Day 0 | Edit |
| Reminders | Morning script [time] / Before your hard time [time] / Night script [time] / Daily check-in | On / Off for each |
| Private notifications | Your lock screen shows "You have a new message" only. | On (default) / Off |
| Voice | App voice (female) / App voice (male) / My voice | Choose |
| Emergency contact | [contact name], or "Add an emergency contact" | Edit |
| Badges | [earned] of 13 earned | Open |
| Quit medicines | Patches, gum, sprays and tablets which help. | Open |
| Find a clinic near me | Help to stop smoking | Open |
| I feel unwell | Chest pain, trouble breathing or a fit? Tap here. | Open |
| Also quitting alcohol? | Try LastSip, our sister app. | Open |
| Privacy policy | Read how we keep your data safe. | Open |
| Delete my data | Removes everything you told us. | Open |

Dev note: "Quit medicines" opens screen 6.3b. "Also quitting alcohol?" opens LastSip if installed, else its store page.

**Delete confirm:**

- **Title:** Delete everything?
- **Body:** This removes your answers, reasons, recordings and progress. There is no way to undo this.
- **Buttons:** Delete everything / Keep my data
- **After deleting:** "Done. Your data is deleted."

**Footer:** LastPuff does not replace a doctor.

### Clinic and helpline list

Opens from "Find a clinic near me" (screen 0.4b, mood card, screen 6.3b, Profile, coach replies).

- **Title:** Get help to stop smoking
- **Top line:** Here are places near you which help people stop smoking. Many helplines are free to call.
- **Row:** [name] · [Clinic or Helpline] · [distance or "Phone"]
- **Row buttons:** Call / Directions
- **Empty state:** "We don't have a list for your area yet. Please ask your own doctor or pharmacist, or call [local emergency number] in an emergency."

# After Day 7

Screens and messages which support the user every day after the program.

## Daily check-in

Screen type: Quiz (one question per screen, shown once a day from Day 8)

**Title:** Daily check-in

**Intro text:** 30 seconds. Four quick taps.

**Question 1:** How are you today?
**Options:** Great / OK / Hard

**Question 2:** How did you sleep last night?
**Options:** Well / OK / Badly

**Question 3:** Any cravings since yesterday?
**Options:** None / A few / Strong

**Question 4:** Did you smoke or vape since your last check-in?
**Options:** No / Yes

**Link on every check-in screen (Days 8 to 14):** Chest pain, trouble breathing or a fit? Tap here.

Dev note: the link opens the "I feel unwell" screen.

**Replies (the first match wins):**

- Question 4 = Yes: opens the Slip flow.
- Question 1 = Hard, or Question 3 = Strong: "Thanks for telling us. Let's ride this one together." Then the main craving script plays.
- Question 2 = Badly on 10 of the last 14 nights: the screen 6.3 "2 weeks of poor sleep" message.
- Question 2 = Badly for 3 days in a row: the screen 6.3 "3 bad nights in a row" message, with its first-week extra line.
- Question 3 = A few: "A few cravings are normal. Each one you ride makes the next one smaller. Nice work."
- All other answers: "Day [day X] free. Nice work. See you tomorrow."

**Button:** Done

## Progress tab

**Title:** Your progress

**Block 1 (big number):** [day X]
**Label:** days free of smoking and vaping
**When 0:** Your first day starts now.
**Under it, shown only after a slip:** Total free days: [total free days]

**Block 2 (big number):** about [money saved]
**Label:** saved so far

**Block 3: goal bar**

- With a goal and a price: "[goal]: [percent]% there"
- With a goal and no price: "[goal]. Add a price to see the bar fill." Button: Add a price
- No goal: "Add a goal to see your savings grow toward it." Button: Add a goal
- Goal reached: "You've saved enough for [goal]. Go and enjoy it." Button: Set a new goal

**Block 4 (big number):** about [cigarettes not smoked]
**Label:** cigarettes and vapes not used
**Helper:** Based on the [uses per day] a day you told us about on Day 0.

**Block 5: Body healing card**
**Title:** Your body is healing
**Line:** Next win in [N] days: [next win title]
**Button:** See all

Dev formulas: cigarettes not smoked = uses per day × days free. Money saved = money per week ÷ 7 × days free. Before 1 full day, the healing card counts in hours.

## Milestone screens

Screen type: Day complete (milestone). Each opens the first time the app is opened after the milestone.

| Day | Badge | Title | Message | Button |
|---|---|---|---|---|
| 1 | First day free | One full day | One full day as a non-smoker. The first day is a big one. Your night script is ready for tonight. | Thanks |
| 3 | Three days strong | Three days strong | Three days free. Your body is working hard, and cravings are often strong around now. You're riding them. Your first health wins are on the timeline. | See my body healing |
| 7 | One week | One week free | A whole week. The first week is often the hardest, and you did it. Want to share it? | Share my week |
| 30 | One month | One month free | 30 days. Your body has been healing every one of them. You have a new script, made for this stage. | Hear my new script |
| 90 | Three months | Three months free | 90 days. This is who you are now. Your story helps people who are on Day 1. | Share my story |
| 365 | One year | One year free | A full year. 365 days of clean air. You know the way out. Want to show others? | Become a mentor |

**Privacy line above every share button:** This card goes to whoever you share it with. Your name and smoking stay private.

**Day 7 share card text:** One week. Feeling good.

**Day 30 card:**

- Title: 30 days. A new start.
- Line: One month free. Proud of myself.
- Button: Share

**Story invite (Day 90):**

- Title: Share your story
- Body: Your story helps people who are where you were. Write a few lines about how you stopped. What helped? What was hard? Our team reads every story before it goes up. We never show your full name.
- Text box placeholder: My story...
- Buttons: Send my story / Not now
- Reply after sending: "Thank you. We'll let you know when it's live."

**Mentor invite (Day 365):**

- Title: Become a mentor
- Body: Mentors share what worked for them in the Community tab. You don't give medical advice. You listen, and you share your own story. We give you a short training first.
- Buttons: Yes, tell me more / Not now
- Reply after "Yes, tell me more": "Great. Your coach will message you this week with the next steps."

## Body healing timeline

Screen type: Timeline (Progress tab, "See all")

**Title:** Your body is healing

**Intro:** Here are the health wins you have reached since your last puff.

**Small print under the intro:** For most people. Every body heals at its own pace.

**Reached card label:** Reached

**Coming card label:** In [N] days

**Coming card label for the first day:** In [hours] hours

**Link under each card:** Source

**After a slip:** wins already reached stay reached. The countdown to the next one starts again.

| When | Icon | Text on the card | Source |
|---|---|---|---|
| 20 minutes | Heart | Your heart rate is coming back to normal. | [NHS] |
| 8 hours | Drop | The carbon monoxide in your blood has dropped by half. Your oxygen level is going back up. | [NHS] |
| 48 hours | Nose | Your carbon monoxide level is now like a non-smoker's. Your taste and smell are getting better. | [NHS] |
| 72 hours | Lungs | Breathing feels easier. Your energy is going up. | [NHS] |
| 1 week | Shield | Withdrawal is often worst in the first week. On average, it lasts 3 to 4 weeks. Feeling low for 2 weeks or more? Talk to a doctor. | [NHS] |
| 2 to 12 weeks | Walking | Blood flows better to your heart and muscles. Walking and running get easier. | [NHS] |
| 1 to 9 months | Wind | Coughing and shortness of breath ease. | [US Surgeon General 1990] |
| 9 months | Calendar | About 270 days free. [money saved] saved. | (no health claim) |
| 1 year | Heart | Your risk of heart disease is about half a smoker's. | [US Surgeon General 1990] |
| 5 years | Brain | Your risk of a stroke keeps going down. Within 5 to 10 years, your extra risk of mouth, throat and voice box cancer drops by half. | [CDC] |
| 10 years | Ribbon | Your risk of dying from lung cancer is about half a smoker's. | [NHS] |
| 15 years | Heart | Your risk of heart disease is close to a non-smoker's. | [CDC] |

## Tools tab

**Title:** Your tools

| Row | One line | Button |
|---|---|---|
| SOS script | Your main craving script. Tap when a craving hits. | Play |
| Trigger scripts | Short scripts for coffee, meals, stress, driving and more. | Open |
| Craving lies | What a craving says, and the truth. | Open |
| 4-7-8 breathing | About 80 seconds to calm your body. | Start |
| My no line | [my no line] | Change |
| My hard-time plan | [my plan] | Set my plan |
| Record my script | Hear your own voice when you need it. | Record |
| Sleep help | 4 habits for better sleep. | Open |
| Quit medicines | Patches, gum, sprays and tablets which help. | Open |
| I smoked or vaped | Tell us. We'll help you start again. | Open |
| I feel unwell | Chest pain, trouble breathing or a fit? Tap here. | Open |

### My hard-time plan

**Title:** My hard-time plan

**Question:** What will you do at [hardest time] instead of smoking or vaping?

**Helper:** Pick one or write your own.

**Options:**

- Drink a glass of cold water
- Go for a short walk
- Chew gum or eat a crunchy snack
- Call or text someone
- Do 4-7-8 breathing
- Other (text box: "Write your own")

**Button:** Save my plan

**Reply:** "Saved. Your scripts remind you of this plan."

## Slip flow

Entry points: the daily check-in ("Did you smoke or vape? Yes") and the "I smoked or vaped" row in the Tools tab.

### Slip 1: Thanks for telling us

Screen type: Read card

**Title:** Thanks for telling us

**Body:** A slip is not a failure. Telling us is the first step back. Let's take this one step at a time.

**Button:** Next

### Slip 2: How much?

Screen type: Quiz

**Question:** How much did you smoke or vape?

**Options:** A puff or two / One cigarette or one vape session / More than one, or on more than one day

- Reply if "A puff or two" or "One cigarette or one vape session": "Thanks. Let's look at what happened."
- Reply if "More than one, or on more than one day": "Thank you for being honest. Many people slip on the way to stopping for good [CDC]. Let's look at what happened, then start again now."
- Button: Next

### Slip 3: What happened?

Screen type: Write-in (tick boxes plus text box)

**Question:** What happened right before you smoked or vaped? Tick all which fit.

**Options:**

- I felt stressed
- I had a coffee
- I had finished a meal
- I was drinking alcohol
- I was with people who smoked or vaped
- Someone offered me one
- It was my hard time of day
- Other (text box: "Write your own")

**Button:** Save

**Reply:** "Saved. We've added this to your triggers. Now we know where the trap still has a hook."

### Slip 4: Your progress still counts

Screen type: Read card

**Title:** Your progress still counts

**Big line 1:** Days free: 0

**Big line 2:** Total free days so far: [total free days]

**Body:** Those days happened. Your body healed during every one of them. Your health wins stay on your timeline.

**Button:** Next

### Slip 5: What would help now?

Screen type: Read card with buttons

**Title:** What would help now?

**Buttons:**

- Play my slip script
- Redo Day 6 and Day 7
- Ask about quit medicines
- Message my coach
- I'm OK, back to Home

Dev note: "Play my slip script" plays Script 5. "Redo Day 6 and Day 7" opens Day 6 now. Day 7 opens 12 hours after the user finishes it, always in the no-smoke version. "Ask about quit medicines" opens screen 6.3b.

**Reply after "Redo Day 6 and Day 7":** "Good plan. Day 6 is open now. Take it at your own pace. This time, Day 7 has no last puff. You do it with your reasons."

**Reply after "I'm OK, back to Home":** "Good. Your new counter starts now. You know how to do this."

## Life coach

### Coach card on Home

- Title: Your coach
- Line 1: [coach name]
- Line 2: Next check-in: [date]
- Button: Message your coach
- Small print: Replies within 12 hours. In an emergency, tap SOS.

### Chat screen

- Header: [coach name], your coach
- Input placeholder: Type a message...
- Voice note button label: Hold to talk
- Reply time line: Usually replies within 12 hours
- Banner (always visible): Your coach is not a doctor. In an emergency, call [local emergency number].

### Book a call

- Title: Book a call with [coach name]
- Line: Pick a time which suits you.
- Question 1: How long?
- Options: 15 minutes / 30 minutes
- Question 2: Pick a day
- Question 3: Pick a time
- Small print: Times are in your time zone ([time zone]).
- Button: Book this time
- Reply after booking: "Booked. We'll remind you 1 hour before."

### After a chat or call

- Title: How was your chat?
- Stars: 1 to 5
- Optional box placeholder: Anything we should do better?
- Button: Send
- Reply: "Thanks. This helps us help you."

### Out-of-hours auto reply

"Thanks for your message. [coach name] is away right now and replies within 12 hours. Having a craving? Tap SOS for your script. Chest pain, trouble breathing or a fit? Call [local emergency number]."

### Coach messages (sent by the coach, word for word)

**Welcome (after Day 0):** "Hi [first name], I'm [coach name], your coach for the next few months. I'm here to help you plan for the hard moments, and to cheer you on. You don't have to change anything yet. Do Day 1 when it opens. Want to tell me a bit about why you're here? Reply any time."

**Day 3:** "Hi [first name], you're halfway through the lessons. How is it going? Has anything surprised you so far? I'd love to hear."

**Day 6:** "Hi [first name], tomorrow is the big day. Have you asked a doctor or pharmacist about a quit medicine yet? It makes the first weeks easier. Want help finding a stop smoking service near you?"

**Day 7 (evening):** "[first name], today was a big day. Well done. How are you feeling tonight? The first days after stopping are often when cravings are strongest. Your SOS script is ready. And I'm here."

**Day 14:** "Two weeks, [first name]. How have your hard times of day been? Let's look at your toughest one and make a plan for it. Want to book a short call?"

**Day 30:** "One month free, [first name]. A real achievement. What has changed for you? Breath, money, taste, mood? Tell me one thing you've noticed."

**Day 90:** "Three months, [first name]. Let's plan for what's coming: holidays, weddings, stressful weeks. What's on your calendar which worries you?"

**After a slip:** "Hi [first name], I saw you logged a slip. Thank you for being honest. A slip is not a failure. It shows us where the trap still has a hook. Want to talk through what happened? No judgement. I'm here."

### Coach replies for set situations

**Medical question:** "Good question for a doctor or pharmacist, and I'm not one. Please ask them. If you feel unwell right now, call [local emergency number]."

**Danger signs (chest pain, trouble breathing, signs of a stroke, a fit):** "Please call [local emergency number] now. These signs need a doctor straight away. Don't stay alone. Message me once you're safe."

**Talk of self-harm:** "Thank you for telling me. You matter. Please call [local crisis line] now. They're there for you any time, day or night. If you are in danger right now, call [local emergency number]. I'm letting our lead counsellor know, so you get more support."

**Many attempts to stop:** "It sounds like stopping on your own has been hard. It's not your fault. Quit medicines and a stop smoking service raise your chances a lot. Tap 'Find a clinic near me' in your Profile. Want me to stay in touch while you do this?"

## WhatsApp groups

### Join screen (in app)

**Title:** Join a group

**Body:**

Talk with 20 to 30 people who started this week. Share wins. Ask for help on hard days.

One of our trained team runs each group.

Before you join, please know:

- Everyone in the group sees your phone number and your WhatsApp name.
- What you share is seen by everyone in the group.
- You are free to leave at any time.

Prefer to stay private? Use our in-app group chat. Nobody sees your number there.

**Choose a group:**

- Language: (list of the app's launch languages)
- Group type: Everyone / Women only / Men only

**Tick box:** I understand my phone number is visible, and I agree to the group rules.

**Buttons:** Join on WhatsApp / Use the in-app chat instead / Not now

### Pinned group rules (word for word)

Welcome to the group. A few rules keep this a safe place for everyone.

1. Be kind. No shaming, ever.
2. No photos, videos or stories which make others want to smoke or vape.
3. No selling or ads.
4. No medical advice. Ask a doctor or pharmacist instead.
5. What is shared here stays here. No screenshots.
6. Feeling unwell, or in danger? Don't wait for a reply here. Tap SOS in LastPuff, or call your local emergency number.

Your moderator is [moderator name]. Message them with any problem.

### Welcome post (moderator, first day of the group)

"Hi everyone, I'm [moderator name], and I'll be with you for the next few months. You all started this week, so you're on the same day. Say hi and tell us one reason you're here. Short is fine."

### Morning posts (rotate, one a day, 8 am local time)

1. "Good morning. Day [group day]. How did you sleep last night?"
2. "Morning, all. Day [group day]. One word for how you feel today?"
3. "Day [group day]. What's one thing you want to do today with clear lungs?"
4. "Good morning. Who had their morning coffee without a cigarette today? Worth a cheer."
5. "Day [group day]. When is your hard time today? What's your plan?"
6. "Morning. Quick check: has anyone noticed a change in taste, smell or breathing yet?"
7. "Day [group day]. What helped you most yesterday? Share it. It might help someone else."

### Hard-time posts (rotate, one a day, 1 hour before the most common hard time in the group)

1. "The hard time of day is coming for many of us. Got cold water and gum ready?"
2. "Craving now? Name it. Breathe 4-7-8. It rises, it peaks, it falls."
3. "Today's line, if someone offers you a smoke: 'No thanks, I don't smoke.' Short and calm."
4. "Tip: after a meal, get up from the table straight away. Wash up or go for a walk. It breaks the after-meal habit."
5. "Feeling the pull? Tap SOS in LastPuff and play your script. About 90 seconds."
6. "A cigarette is not a break. Rest is. What's your real break today?"
7. "Remember: a craving passes whether you smoke or not. Ride it out."

### Weekly wins post (Sunday)

"Wins round. Share one good thing from this week. Big or small. Breathing easier? Saved money? Said no on a smoke break? Let's hear it."

### Milestone shout-outs

- Day 7 (whole group): "Today the whole group hits one week free. Look at you all. Well done."
- Day 30 (each member, when they tell the group): "30 days for [member name]. A whole month. Huge."
- Day 90 (each member): "90 days for [member name]. Three months of clean air. Proud of you."

### Moderator replies for set situations

**Someone shares a smoking photo or a craving trigger:** "Hi [member name], I've removed the post. Photos of cigarettes and vapes set off cravings for others. Thanks for understanding."

**Someone gives medical advice:** "Thanks for wanting to help, [member name]. We keep medical advice to doctors and pharmacists, because every body is different. The checked health facts are in LastPuff, in Day 3."

**Someone mentions danger signs:** "[member name], please call [local emergency number] now. Chest pain, trouble breathing, signs of a stroke or a fit need a doctor straight away. I'm messaging you directly too."

**Someone mentions self-harm:** "[member name], thank you for telling us. Please call [local crisis line] now. I'm messaging you directly." (The moderator then follows the escalation plan and alerts the lead counsellor.)

**Someone slips:** "Thanks for being honest, [member name]. A slip is not a failure. Most of us have been there. What helped others here after a slip?"

**Removing a member:** "[member name] has been removed for breaking the group rules. If you have any worries, message me."

**Group goes quiet (no posts for 2 days):** "It's quiet in here. Often a good sign. Quick round: how many days free is everyone? Reply with your number."

# Craving scripts

Short scripts the user hears or reads when a craving hits. Scripts 1 to 5 are 60 to 90 seconds each when read aloud at a calm pace, with the pauses. Script 6 trigger scripts are 30 to 45 seconds each.

**How to use these scripts**

- Written in the first person ("I"), so the user hears it as their own voice.
- Each script has one or more if-then plans.
- The app rotates Versions A, B and C so the scripts stay fresh. Script 1 gets Version D at day 30 and Version E at day 90.
- Script 6 has one short script per trigger. The Final Script plays once, at screen 7.5.
- "(pause)" means 2 seconds of silence.
- **Recorded lines never contain personal data.** The app voice and the user's own recording say the same words for everyone. Personal data (reasons, day count, money, lines, plans) appears on screen only, in the "Screen:" lines under the voice line they go with. The screen line shows while the voice line plays.
- **User recordings:** on Day 6, the user reads Script 1, Version A. The words are the same for every user, so the recording never goes out of date.

**Placeholders used across this file (screen text only, never spoken)**

| Placeholder | What the app fills in | If empty |
|---|---|---|
| [reason 1], [reason 2], [reason 3] | Reasons from screen 0.5 | Hide the reason |
| [day X] | Days free of smoking and vaping | When 0, show "Free since today" |
| [total free days] | All free days so far, including before a slip | Always filled |
| [next lesson day] | The next program day the user has not done | Always filled |
| [hardest time] | Hardest time of day from screen 0.6 | Show "your hard time" |
| [my no line] | Line picked on screen 5.2 | "No thanks, I don't smoke." |
| [my plan] | The Day 6 plan slot at [hardest time]. Else the Tools "My hard-time plan" choice. | "Drink a glass of cold water" |
| [money saved] | From the money counter | Hide the line |
| [goal] | Goal from screen 4.2 | Hide the line |
| [buddy name] | Buddy from Community | Show "my buddy" |
| [first name] | First name from the Profile tab ("Your first name") | "there" |
| [coach name] | The user's coach | Always filled |
| [moderator name], [member name], [group day] | WhatsApp group details. [group day] = days since the group's Day 7 | Always filled |
| [contact name] | Emergency contact from screen 0.6b | Hide the line |
| [local emergency number] | Emergency number for the user's country | 998 |
| [local crisis line] | Crisis line for the user's country | Always filled per launch country |
| [example price], [example total] | Screen 4.1 example | Always filled per launch country |
| [money per year], [money in 10 years], [hours per year], [days per year] | Screen 4.1 numbers | Always filled |
| [date], [time], [hours], [date of last puff] | From the Day 7 promise | Always filled after Day 7 |
| [N], [next win title], [percent], [cigarettes not smoked], [uses per day] | Progress tab numbers | Always filled |
| [current day], [days done], [day title], [day line], [steps], [minutes], [hours], [done], [total], [type], [weekday] | Home tab and lesson list | Always filled |
| [time left] | Time left in the SOS script | Always filled |
| [trigger 1], [trigger plan 1], [truer thought], [support name] | From screen 1.2 and exercises.md | Hide the line |
| [buddy day] | The buddy's program day | Always filled |
| [group name], [member count] | In-app group details | Always filled |
| [count] | "This helped me" count on a story | Show 0 |
| [first name or initial], [days] | Story card details | Show "A member" |
| [time zone] | The phone's time zone | Always filled |
| [earned] | Badges earned so far | Show 0 |
| [name], [distance] | Clinic and helpline list | Show "Phone" for distance |

**Safety rule:** if the user taps "I feel unwell", show the "I feel unwell" question screen, not a script.

## Script 1: Main (SOS button)

### Version A

I am a non-smoker now. I don't smoke or vape. (pause)

This feeling is a craving. It comes from an old habit. It is not a need. It's a signal, and it's fading. (pause)

I know how waves work. This one rises, it peaks, and it falls. It falls whether I smoke or not. (pause)

Nicotine never gave me much. A short lift. A few minutes of calm. And it took my breath, my money and my time. (pause)

I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

My body is healing every day. My breathing is getting easier. My taste and smell are coming back. (pause)

If the craving stays strong, then I drink cold water, walk for 5 minutes and breathe 4-7-8. If someone offers me a cigarette or a vape, then I say my line. Short and calm. (pause)

> Screen: My line: [my no line]

Every day free counts. I'm proud of each one. I am free.

> Screen: [day X] days free

### Version B

Right now, my old habit is calling. I hear it. I don't have to answer it. (pause)

Let me notice where I feel it. In my chest? My throat? My hands? (pause)

It's only a feeling in my body. Feelings come and go. This one will go too. (pause)

Here's the truth. A cigarette would not fix my day. It would quiet this craving for a while, and bring the next one sooner. (pause)

I remember why I stopped. I read my reasons now. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I remember how it feels to climb the stairs without a cough. To taste my food. To smell fresh air. All of it is worth more than any puff. (pause)

If this craving is still here in 5 minutes, then I open the breathing tool and do 4 rounds. If I still feel stuck after this, then I text my buddy, or someone I trust. (pause)

> Screen: [buddy name]

I am a non-smoker. The wave is already getting smaller.

> Screen: [day X] days free

### Version C

Stop. Breathe. (pause)

This is a craving. It is not an emergency. (pause)

Breathe in, 2, 3, 4. Hold, 2, 3, 4, 5, 6, 7. Out, 2, 3, 4, 5, 6, 7, 8. (pause)

The craving says I need a cigarette. It's an old message from an old habit. I don't believe it anymore. (pause)

Nicotine didn't calm me. It made me tense between cigarettes. Nicotine didn't help me focus. It only fixed the dip it made. (pause)

Today I chose my reasons. I'm still choosing them. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If I'm at home, then I drink a glass of cold water and move to a different room. If I'm out, then I get a drink, keep my hands busy and stay with the group. (pause)

My body is healing. Every hour counts. I am a non-smoker, and this wave is passing.

> Screen: [day X] days free

### Version D (opens at day 30)

I am a non-smoker. I've been one for over a month. (pause)

This craving is real, but it's smaller than the ones in my first week. I've ridden bigger waves than this. (pause)

I know what's happening. My brain is still clearing out an old pattern. Every time I don't answer, the pattern gets weaker. (pause)

A month ago, I didn't know if I'd make it this far. Now I know I'm able to. (pause)

I remember why I stopped. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

My money stays mine now. My breath is easier. My clothes and my hands smell clean. (pause)

> Screen: [money saved] saved

If this craving stays strong, then I breathe 4-7-8 and text my buddy. If I'm out, then I get a drink, keep my hands busy and stay with the group. (pause)

More than a month free. I'm not going back.

> Screen: [day X] days free

### Version E (opens at day 90)

Three months. I am a non-smoker, and this is who I am now. (pause)

Cravings are rare these days. So when one comes, it feels like a surprise. (pause)

This is all it is. A surprise. An old habit. Not a need. (pause)

I remember what my days used to be like. Always counting the minutes to the next one. And I know what they're like now. Calm. Clear. Mine. (pause)

I stopped for my reasons. They are stronger now than they were on Day 7. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If someone offers me a cigarette or a vape, then I say my line. If I feel low, then I talk to someone I trust. (pause)

> Screen: My line: [my no line]

Three months of clean air. I'm proud of it. I am free.

> Screen: [day X] days free

## Script 2: Morning

### Version A

Good morning. Today is another day of my new life. (pause)

> Screen: Day [day X]

I woke up and I didn't reach for a cigarette or a vape. My body had a whole night of clean air. A gift nicotine never gave me. (pause)

Let me take one slow breath and notice how I feel. (pause)

My body is still healing. Some mornings feel great. Some feel ordinary. Both are fine. An ordinary morning without smoke is a good morning. (pause)

Today, I remember why I'm free. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If a craving comes today, then I name it, I breathe, and I ride the wave. If I feel low, then I open LastPuff and message my buddy. (pause)

My money stays in my pocket now. My goal is getting closer. (pause)

> Screen: [money saved] saved. Goal: [goal]

Today I choose to stay free. I'm ready for this day.

### Version B

Morning. Another day free. (pause)

> Screen: Day [day X]

Before I start my day, I take a moment for me. Feet on the floor. One slow breath in. (pause) And out. (pause)

My first coffee used to come with a cigarette. Today, it comes with a glass of water and a few slow breaths. (pause)

What do I want from today? A walk. Time with someone I love. Good work. A calm evening. (pause)

None of these need nicotine. All of them are better without it. (pause)

Today has a tricky time: my old hard time. I know it's coming. So I make my plan now. If I feel the pull then, I follow my plan. (pause)

> Screen: [hardest time]. My plan: [my plan]

My reasons are still here. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I am a non-smoker. I'm going to have a good day.

### Version C

Good morning. Another day free. (pause)

> Screen: Day [day X]

Three things are true this morning. (pause)

One. I didn't smoke or vape yesterday. My body had a whole day and night to rest and repair. (pause)

Two. My breathing is getting easier. My taste and smell are coming back. (pause)

Three. I chose this. Nobody forced me. I stopped for my reasons, and they are still worth it. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Some days, the old habit is quiet. Some days, it's loud. Either way, it's a habit fading out. (pause)

If I wake up with a craving, then I drink a big glass of water, eat breakfast, and get moving. I look after my body first. (pause)

Today, I choose to stay free. One more good day.

## Script 3: Before trigger time

### Version A

It's nearly my old hard time. This is when my old habit used to wake up. (pause)

> Screen: [hardest time]

I know this feeling. My body learned a pattern. Same time, same place, same cigarette. The pattern is still running, even though I've stopped. (pause)

This is all it is. An old pattern. I don't have to follow it. (pause)

Today, I have a plan. If I feel the pull, then I drink cold water, chew gum, or call my buddy. (pause)

Every time I get through this hour without a cigarette or vape, the pattern gets weaker. My brain is learning a new rule. Breaks are for rest, not for smoking. (pause)

I remember why. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Today adds one more free day. I ride this wave.

> Screen: [day X] days free

### Version B

In one hour, it's my old hard time. Let me get ready now, while I feel calm. (pause)

> Screen: [hardest time]

Where will I be? Who will I be with? What will I do with my hands? (pause)

I'll have cold water ready, and something to chew. And I'll eat a proper meal, so I'm not hungry. (pause)

If someone offers me a cigarette, then I say my line. If I'm alone and the craving hits, then I tap SOS and play my script. (pause)

> Screen: My line: [my no line]

The craving will come. It will rise. It will fall. I don't need to fear it. (pause)

Nicotine used to be my way through this hour. Now I get through it another way. I follow my plan. (pause)

> Screen: My plan: [my plan]

I'm a non-smoker. Today is no different.

### Version C

My hard time is here. This is when the old habit says, "You've earned a smoke." (pause)

Let me be honest about it. I have earned something. Rest. Food. Fresh air. Time with people I love. (pause)

A cigarette is not a reward. It costs me. I pay with my breath, my money and my time. (pause)

So today, I give myself a real reward. I follow my plan. (pause)

> Screen: My plan: [my plan]

If the craving gets strong, then I breathe 4-7-8, four times. If it's still strong after this, then I text my buddy. (pause)

I stopped for my reasons. They haven't changed since this morning. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Each time like this one makes the next one easier. I am free, and today I stay free.

## Script 4: Night (sleep)

### Version A

I did it again today. One more day free. (pause)

> Screen: Day [day X] done

Let me lie back and let my body get heavy. (pause)

Breathe in slowly. (pause) And out. (pause)

My lungs are resting now. No smoke tonight. My body gets a whole night to clean and repair. (pause)

Some nights, sleep comes slowly. It's normal in the first weeks, and it gets better. If I'm still awake in 20 minutes, then I get up. I sit somewhere dim and calm. I come back when I feel sleepy. (pause)

Tomorrow, I'll wake up and breathe a little easier. (pause)

I'm proud of today. Not because it was perfect. Because I stayed free. (pause)

Good night. I am a non-smoker.

### Version B

Another day is almost over. I'll put my phone down after this. (pause)

> Screen: Day [day X] done

Let me relax my body, one part at a time. My forehead. (pause) My jaw. (pause) My shoulders. (pause) My hands. (pause) My stomach. (pause) My legs. (pause) My feet. (pause)

Today, I didn't smoke or vape. My lungs had a day off from smoke. My breathing is easier than it was a week ago. (pause)

If thoughts about smoking come up tonight, then I notice them and let them go. I don't have to follow them. (pause)

My reasons are why I'm here. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Sleep is coming. Each night, it comes a little easier. Good night.

### Version C

Before I sleep, three quick questions. (pause)

What went well today? (pause)

What was hard? (pause)

What helped me get through it? (pause)

Whatever the answers, I got through the day without smoking or vaping. One more day on my count. (pause)

> Screen: Day [day X] done

I used to think I needed one last cigarette before bed. Now I know nicotine kept my body tense and awake. It was never a way to wind down. (pause)

Tonight, my body gets real rest. (pause)

If I wake up restless in the night, then I breathe 4-7-8. I remind myself this is my body healing. It passes. (pause)

My savings grew again today. My goal is closer. (pause)

> Screen: [money saved] saved. Goal: [goal]

Good night. I am free.

## Script 5: After a slip

**Note shown above every version (on screen, not read aloud):** A slip is common. Quit medicines make the next try easier. Ask a doctor or pharmacist.

### Version A

I smoked. (pause)

I'm not going to pretend I didn't. And I'm not going to be hard on myself either. (pause)

One slip does not undo my progress. All my free days still happened. My body still healed in all of them. (pause)

> Screen: Total free days: [total free days]

A slip is information. It shows me where the trap still has a hook. (pause)

So let me look. What happened right before? Where was I? Who was I with? How did I feel? (pause)

I'll write it down in LastPuff. Then I'll make a plan for next time. If this moment comes again, I'll know what to do. (pause)

I'm not starting from zero. I'm starting from experience. (pause)

I stopped for my reasons. They are still true. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I am a non-smoker. I start again now.

### Version B

Okay. It happened. I smoked or vaped. (pause)

Let me take a breath before I do anything else. Breathe in. (pause) And out. (pause)

The old habit is clever. It waited for a weak moment, and it found one. This doesn't make me weak. It makes me human. (pause)

Here's what I know. Nicotine didn't give me what it promised. Not today. Not ever. (pause)

I won't use this slip as an excuse to keep going. "I've already blown it" is the trap talking. (pause)

If there are still cigarettes, a vape or pods near me, then I throw them away now. If I feel like smoking more, then I tap SOS and play my main script. (pause)

Tomorrow, I redo Day 6 and Day 7 if I want a fresh start. (pause)

Every one of my free days still counts. I know how to do this. I start again now.

> Screen: Total free days: [total free days]

### Version C

I slipped. (pause)

It's hard to admit. Thank you, me, for being honest. (pause)

Lots of people slip on the way to stopping for good [CDC]. A slip is part of learning. It's not proof I failed. (pause)

Let me be curious, not cruel. What did the cigarette promise me? Did it deliver? How do I feel now? (pause)

This feeling, right now, is what I'm moving away from. (pause)

My reasons haven't changed. They're still worth it. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If I feel ashamed, then I talk to my buddy, or someone I trust. Saying it out loud makes it smaller. (pause)

If cravings keep pulling me back, then I ask a doctor or pharmacist about a quit medicine. (pause)

I'm still a non-smoker. One slip doesn't change who I've chosen to be. I start again now.

## Script 6: Trigger scripts

Short scripts for the moments which set off cravings most. The user picks one from the SOS screen or the Tools tab. Each is 30 to 45 seconds.

### Coffee

Coffee time. My old habit says coffee and a cigarette go together. (pause)

They don't. The coffee was always the good part. (pause)

Let me hold the cup with both hands. Smell it. Take a slow sip. (pause)

If the pull comes, then I drink a glass of water first, and I sit somewhere new. (pause)

My coffee, my morning, no smoke. I am a non-smoker.

### After meals

The meal is done. This is when I used to light up. (pause)

My body learned this pattern. I'm teaching it a new one. (pause)

If the pull comes, then I get up from the table straight away. I wash up, brush my teeth, or go for a short walk. (pause)

The craving rises. It peaks. It falls. (pause)

A full plate. A clean breath. I am a non-smoker.

### Stress

I feel stressed. My old habit says a cigarette will calm me. (pause)

But I know the truth. Nicotine only calmed the tension it made. (pause)

Breathe in, 2, 3, 4. Hold, 2, 3, 4, 5, 6, 7. Out, 2, 3, 4, 5, 6, 7, 8. (pause)

If the stress is still here, then I step away for 5 minutes and drink water. Then I deal with one small thing at a time. (pause)

The stress is real. The cigarette was never the answer. I am a non-smoker.

### Driving

I'm in the car. This used to be my smoking place. (pause)

I keep my eyes on the road and my hands on the wheel. (pause)

If the pull comes, then I breathe slowly, put on music I like, and chew gum. (pause)

The car is clean now. It smells fresh. (pause)

I drive free. I am a non-smoker.

### Drinking alcohol

I'm having a drink, and the old pull is louder. (pause)

Alcohol makes it harder to say no. I know this, so I stay ready. (pause)

If someone offers me a cigarette or a shisha, then I say my line. If the pull gets strong, then I switch to water for a while, or I go home early. (pause)

> Screen: My line: [my no line]

One drink doesn't need one smoke. I am a non-smoker.

### Breaks with colleagues

Break time. My colleagues are heading out to smoke. (pause)

I like these people. I like the chat. I don't need the smoke. (pause)

If I go out with them, then I stand upwind, hold a drink, and say my line if someone offers. If the pull is too strong today, then I take my break somewhere else. (pause)

> Screen: My line: [my no line]

I keep the break. I keep the chat. I am a non-smoker.

## Final Script

Played once, at screen 7.5, the end of Day 7. The first part uses the same words as Script 1, Version A, so a Day 6 recording plays here too. The last line is for today only.

I am a non-smoker now. I don't smoke or vape. (pause)

This feeling is a craving. It comes from an old habit. It is not a need. It's a signal, and it's fading. (pause)

I know how waves work. This one rises, it peaks, and it falls. It falls whether I smoke or not. (pause)

Nicotine never gave me much. A short lift. A few minutes of calm. And it took my breath, my money and my time. (pause)

I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

My body is healing every day. My breathing is getting easier. My taste and smell are coming back. (pause)

If the craving stays strong, then I drink cold water, walk for 5 minutes and breathe 4-7-8. If someone offers me a cigarette or a vape, then I say my line. Short and calm. (pause)

> Screen: My line: [my no line]

Every day free counts. I'm proud of each one. I am free. (pause)

Today I threw it all away. I don't need it back.

> Screen: Free since today

## When the app shows each script

| Script | When |
|---|---|
| Main (SOS) | SOS button, any time. Also after a "Hard" or "Strong" daily check-in |
| Morning | Push alert at the wake-up time from screen 0.6 |
| Before trigger | 1 hour before the hardest time of day from screen 0.6 |
| Night | 30 minutes before the bedtime from screen 0.6 |
| After a slip | Slip flow, screen "What would help now?" |
| Trigger scripts | SOS screen, "Pick a trigger script", and the Tools tab |
| Final Script | Once, at screen 7.5 |

# Push notifications

All under 90 characters. The app rotates the lines within each group.

**Private notifications.** In Profile, "Private notifications" is On by default. When it is On, the lock screen shows only the private text in each table below. The full text shows only when the user opens the alert in LastPuff. Private texts never mention smoking, vaping, nicotine, days free, money or health.

## Daily lesson reminders

| Day | Full text | Private text |
|---|---|---|
| 1 | Day 1 is ready. 20 minutes to see how the trap works. | You have a new message. |
| 2 | Day 2 is ready. 5 beliefs about nicotine. Which ones are true? | You have a new message. |
| 3 | Day 3 is ready. See what smoke does inside you, and what heals. | You have a new message. |
| 4 | Day 4 is ready. What does smoking cost you each year? Let's count. | You have a new message. |
| 5 | Day 5 is ready. Learn easy ways to say no to a smoke. | You have a new message. |
| 6 | Day 6 is ready. Set up your craving tools for tomorrow. | You have a new message. |
| 7 | Today is Day 7. Your last puff. Find 30 quiet minutes and open LastPuff. | You have a new message. |
| 7 (users sent to 0.4b) | Today is Day 7. Check your doctor's plan, then open today's lesson. | You have a new message. |
| 7 (redo after a slip) | Today is Day 7 again. Your fresh start. Find 30 quiet minutes and open LastPuff. | You have a new message. |
| 7 (evening) | Your first night as a non-smoker. Your sleep script is ready. | You have a new message. |

## Morning

| # | Full text | Private text |
|---|---|---|
| 1 | Good morning. Day [day X] free. Your lungs had a night of clean air. | Good morning. You have a new message. |
| 2 | Morning. Your body healed a little more last night. Day [day X]. | Good morning. You have a new message. |
| 3 | Day [day X]. Take one slow breath before your day starts. | Good morning. You have a new message. |
| 4 | You've saved [money saved] so far. Have a good morning. | Good morning. You have a new message. |
| 5 | Good morning. Your morning script is ready when you are. | Good morning. You have a new message. |

## Before trigger time

| # | Full text | Private text |
|---|---|---|
| 1 | [hardest time] is close. Your plan is ready. Tap for your script. | You have a new message. |
| 2 | The old habit wakes up soon. You know how to ride the wave. | You have a new message. |
| 3 | Your hard time is coming. Got cold water and gum ready? | You have a new message. |
| 4 | A craving later? It will pass. Your script is one tap away. | You have a new message. |

## Night

| # | Full text | Private text |
|---|---|---|
| 1 | Day [day X] done. One more day free. Tap for your sleep script. | Time to wind down. You have a new message. |
| 2 | Time to wind down. No smoke tonight. Your lungs get to rest. | Time to wind down. You have a new message. |
| 3 | Phone down soon. Here's a calm script to help you sleep. | Time to wind down. You have a new message. |

## Daily check-in

| # | Full text | Private text |
|---|---|---|
| 1 | How was today? Your 30-second check-in is ready. | How was today? You have a new message. |

Sent 2 hours before the bedtime from screen 0.6.

## Milestone alerts

| Milestone | Full text | Private text |
|---|---|---|
| Day 1 | 24 hours free. Your first full day as a non-smoker is done. | You reached a new goal. Tap to see. |
| Day 3 | 3 days free. Well done. Tap to see what has healed so far. | You reached a new goal. Tap to see. |
| Day 7 | One week free. The first week is often the hardest. Well done. | You reached a new goal. Tap to see. |
| Day 30 | 30 days free. A whole month. Tap to see what has healed so far. | You reached a new goal. Tap to see. |
| Day 90 | 90 days free. Three months of clean air. Huge. | You reached a new goal. Tap to see. |
| Day 365 | One year free. 365 days of clean air. Tap to see your year. | You reached a new goal. Tap to see. |

## Health wins

| # | Full text | Private text |
|---|---|---|
| 1 | New health win on Day [day X]. Tap to see what your body did. | You reached a new goal. Tap to see. |

## Doctor reminder

| # | Full text | Private text |
|---|---|---|
| 1 | Have you talked to a doctor or pharmacist yet? Tap to update. | You have a reminder. Tap to see. |

Sent 3 days after the user taps "Remind me later" on screen 0.4b, then every 3 days until they update. For `pregnant`, it is sent after 1 day, then daily.

## Coach call reminder

| # | Full text | Private text |
|---|---|---|
| 1 | Your call with [coach name] starts in 1 hour. | Your call starts in 1 hour. |

## Buddy

| # | Full text | Private text |
|---|---|---|
| 1 | You have a new buddy. Say hi. | You have a new message. |
| 2 | New message from [buddy name]. | You have a new message. |

## Missed lesson nudge

| # | Full text | Private text |
|---|---|---|
| 1 | Your next lesson is waiting. No rush. Open it when you have 20 minutes. | You have a new message. |
| 2 | It's been a few days. Day [next lesson day] is still here for you, whenever you're ready. | You have a new message. |

Sent no more than once every 3 days.

# Badges

13 badges: 7 program badges and 6 milestone badges.

**Badges screen (opens from Profile):** Title: Badges. Section headings: Program badges / Milestone badges. Locked badge label: In [N] days.

## Program badges

| Badge | Name | One-line message |
|---|---|---|
| Day 1 | I see the trap | You saw the trap for what it is. |
| Day 2 | I know the truth | Five beliefs checked. The facts are on your side. |
| Day 3 | I choose my body | You looked inside, and you chose to heal. |
| Day 4 | My money, my time | Your money and your minutes are coming back. |
| Day 5 | I know how to say no | You have your line, and you're ready to use it. |
| Day 6 | I am ready | You have the tools for every wave. |
| Day 7 | Free | You are a non-smoker. |

## Milestone badges

| Milestone | Name | One-line message | Opens |
|---|---|---|---|
| Day 1 | First day free | One full day as a non-smoker. | Night script |
| Day 3 | Three days strong | Three days free. Your body is working hard. | Your body is healing timeline |
| Day 7 | One week | A whole week free. The first week is done. | Share card |
| Day 30 | One month | 30 days free. Your body has been healing every one of them. | Script 1, Version D, and the "30 days. A new start." card |
| Day 90 | Three months | 90 days free. This is who you are now. | Script 1, Version E, and the story invite |
| Day 365 | One year | A full year free. Now you show others the way out. | Mentor badge in Community |

# Emergency screen

Screen type: Emergency (red header, white background, large text)

## Entry point: "I feel unwell"

**Where it is:** a button in the SOS screen, the Tools tab and Profile.

**Button label:** I feel unwell

**Screen text:** Do you have chest pain, trouble breathing, signs of a stroke, or a fit?

**Buttons:**

- Yes: opens the Emergency screen
- No, I have a craving: opens the main craving script
- I'm having thoughts of hurting myself: opens the crisis card

## Crisis card

Screen type: Emergency (calm colours, large text). Opens from the "I feel unwell" screen, the mood card (screen 0.3b), the coach chat word list and the "When to see a doctor" card.

**Title:** You're not alone

**Body:**

Thank you for telling us. You matter, and you don't have to carry this on your own.

Please talk to someone now. These people are trained to help, day or night. The call is private.

**Big button:** Call [local crisis line]

**Second button:** Call my emergency contact ([contact name])

**Third button:** Call [local emergency number] if you are in danger right now

**While you wait:**

- Stay with someone, or go where there are other people.
- Put anything you might use to hurt yourself out of reach.
- Try not to drink alcohol or use drugs right now. They make these thoughts stronger and make acting on them more likely.

**Footer:** LastPuff does not replace a doctor.

**Dev note:** opening this card alerts the lead counsellor only if the user has agreed to coach support in Profile. The card itself never sends a message without the user tapping a button. This copy matches the crisis card in exercises.md word for word.

## Emergency screen copy

**Title:** Get help now

**Lead line:** If you have any of these signs, call [local emergency number] now.

**Danger signs:**

- Chest pain or tightness. It might spread to your arm, neck, jaw or back.
- Trouble breathing, or breathing which gets worse fast.
- Signs of a stroke: one side of the face drooping, a weak arm, or slurred speech [NHS].
- A fit (seizure): shaking you have no control over, or passing out.

**Big button:** Call [local emergency number] now

**Second button:** Call my emergency contact ([contact name])

**If no contact is saved, the second button reads:** Add an emergency contact

**What to tell them (shown under the buttons):** Tell them which signs above you have. Tell them: "I stopped smoking on [date of last puff]." Tell them about any quit medicine you take.

**If there is no last-puff date:** Tell them which signs above you have. Tell them if you smoke or vape, and about any quit medicine you take.

**While you wait:**

- Do not stay alone. Ask someone to stay with you.
- Do not drive.
- Sit or lie down somewhere safe.
- Open the front door if you are able, or tell someone where you are.

**If someone else is having a fit:**

- Move hard or sharp things away from them. Put something soft under their head.
- Do not hold them down. Do not put anything in their mouth.
- When the shaking stops, gently roll them onto their side.
- Stay with them until help arrives. [NHS]

**Why this matters (small text at the bottom):** Stopping nicotine does not cause these signs. Withdrawal is not dangerous [NHS]. But smoking raises the risk of heart attack and stroke for years [CDC]. These signs need a doctor straight away. Getting help fast keeps you safe.

## Not an emergency, but unwell

**Heading:** Feeling unwell, but none of the signs above?

**Text:** Cravings, feeling grumpy or restless, poor sleep, low mood, hunger and poor focus are common after stopping. They are not dangerous, and they pass [NHS]. Side effects from a quit medicine, like feeling sick or strange dreams? Call your pharmacist or doctor today [NHS]. Low mood for more than 2 weeks? Talk to a doctor.

**Buttons:** Call a helpline / Find a doctor

**Footer (every emergency screen):** LastPuff does not replace a doctor.

# Facts to check before launch

For the medical advisor. Every line below appears with a source tag. Each needs a link to the exact page before launch. Items marked "confirm" need the advisor to check the exact wording or source.

1. Vaping is far less harmful than smoking for adults who switch completely, but not harmless, and nicotine is addictive (Notes for the team, Day 2 quiz Myth 4) [NHS].
2. Time to first use and uses per day make up the Heaviness of Smoking Index. Score bands 0 to 2, 3 to 4, 5 to 6 (screen 0.2) [Heatherton 1989]. Confirm the bands and the use of the index for vapes and shisha.
3. A quit medicine helps a lot when the body is used to nicotine. The best ones about double the chance of stopping for good, compared with no medicine (screen 0.2 replies, screen 0.4c, screen 6.3b, Day 2 Myth 5) [Cochrane 2023]. Confirm for varenicline and cytisine versus placebo, and for combination nicotine replacement.
4. Many people try a few times before they stop for good. Many people slip on the way (screen 0.2 extra line, Slip flow screen 2, Script 5 Version C) [CDC].
5. PHQ-2 questions, scoring and the cut-off of 3 (screen 0.3b) [Kroenke 2003].
6. Low mood has good treatments (screen 0.3b mood card) [NHS].
7. Stopping smoking does not make mood worse over time. On average, people who stop feel less anxious, less low and less stressed a few weeks later than people who keep smoking (screen 0.3b mood card, screen 0.4b Question 3 line, Day 2 Myths 1 and 5) [Cochrane 2021].
8. Nicotine withdrawal is not dangerous. Cravings, irritability, poor sleep, low mood, hunger and poor focus are normal and pass (screen 0.4a, 0.4b, Day 6 video scene 11, screen 7.7, Emergency screen) [NHS]. Confirm the source for "not dangerous": the NHS and NCI pages call the symptoms temporary but do not use the word "dangerous". Add a source which does, or the advisor signs off the line as clinical fact.
9. Withdrawal is worst in the first week (most of all the first 3 days) and lasts 3 to 4 weeks on average (Day 2 Myth 5, Day 6 video scene 10, screen 7.7, timeline 1-week card) [NHS].
10. Nicotine replacement is an option in pregnancy and breastfeeding with the advice of a midwife or doctor (screen 0.4b, Pregnancy flag, screen 1.3, screen 0.4c, screen 6.3b) [NHS].
11. Stopping smoking is one of the best things you do for your heart (screen 0.4b, Question 2 line) [NHS].
12. Smoke changes how some medicines work, including some mental health medicines. When you stop, blood levels of some medicines go up. Caffeine is cleared more slowly after stopping (screen 0.4b Question 3 and 5 lines, screen 7.0 "Not yet, go on" reply, screen 6.3 card 2) [Kroon 2007]. Confirm the source, or replace with a national guideline.
13. Some quit medicines are not right for people who have had a fit (screen 0.4b, Question 4 line) [NHS]. Confirm which medicines the advisor wants named.
14. Smoking while pregnant raises the risk of miscarriage, early birth and a baby born too small. Stopping at any point helps, the sooner the better (screen 0.4b, `pregnant` body) [NHS].
15. Nicotine replacement: patch, gum, lozenge, mouth spray. Gives nicotine without smoke. The dose goes down over a few weeks, then stops (screen 0.4c, screen 6.3b, screen 7.7) [NHS].
16. Varenicline eases cravings and makes smoking feel less rewarding (screen 0.4c, screen 6.3b) [NHS].
17. Cytisine is made from a plant and works in a similar way to varenicline. It is not sold in every country (screen 0.4c, screen 6.3b) [Cochrane 2023]. Confirm for each launch country.
18. A patch plus a fast form, like gum or spray, works better than one kind alone (screen 0.4c, screen 6.3b) [Cochrane 2019].
19. With medicine and help from a stop smoking service, people are up to 3 times more likely to stop (screen 0.4c, screen 6.3b) [NHS].
20. Varenicline and cytisine are not for pregnant or breastfeeding women (screen 0.4c, screen 6.3b, pregnancy lines) [NHS]. Confirm cytisine wording.
21. Some tablets start before the quit day. Nicotine replacement starts on the quit day and is used every day for the whole course (screen 6.3b, screen 7.0 Question 2) [NHS].
22. Nicotine reaches the brain within seconds of a puff and makes the brain release dopamine (Day 1 video, scene 5) [NIDA].
23. Nicotine is highly addictive (Day 1 video, scene 8) [NIDA].
24. Most adults who smoke want to stop (Day 1 video, scene 8) [CDC].
25. Nicotine withdrawal causes poor focus, and focus settles a few weeks after stopping (Day 2 Myth 2) [NHS].
26. Nobody knows the long-term effects of vaping yet (Day 2 Myth 4) [NHS].
27. Smoke damages the airways and the lungs (Day 2 video scene 6, Day 3 video scene 3) [CDC].
28. Smoking harms nearly every organ in the body (Day 2 video, scene 7) [US Surgeon General 2014].
29. Smoking makes heart disease and stroke two to four times more likely (Day 2 video scene 7, Day 3 video scene 5) [CDC].
30. There is no safe level of second-hand smoke (Day 2 video, scene 9) [US Surgeon General 2006].
31. Smoke goes from the lungs into the blood and around the body. Cigarette smoke has more than 7,000 chemicals, hundreds are toxic, and about 70 cause cancer (Day 3 video, scene 2) [CDC].
32. Smoking leads to COPD, and causes about 7 in 10 cases of lung cancer (Day 3 video, scene 3) [NHS].
33. Breathing feels easier 72 hours after stopping (Day 3 video scene 4, timeline 72-hour card) [NHS].
34. Coughing and shortness of breath ease from 1 to 9 months after stopping (Day 3 video scenes 4 and 14, timeline card) [US Surgeon General 1990].
35. Ten years after stopping, the risk of dying from lung cancer is about half a smoker's (Day 3 video scene 4, timeline 10-year card) [NHS].
36. Smoke puts carbon monoxide in the blood, which takes the place of oxygen (Day 3 video, scene 5) [NHS].
37. Nicotine makes the heart beat faster and raises blood pressure (Day 3 video scenes 5 and 10) [NIDA].
38. Smoke damages blood vessels (Day 3 video, scene 5) [CDC].
39. 20 minutes after the last cigarette, heart rate starts to come back to normal (Day 3 video scene 6, fact card 1, timeline, screen 7.6) [NHS].
40. After 8 hours, carbon monoxide in the blood halves and oxygen goes back up (Day 3 video scene 6, timeline) [NHS].
41. After 1 year, the risk of heart disease is about half a smoker's (Day 3 video scene 6, fact card 4, timeline) [US Surgeon General 1990].
42. Tobacco smoke is in the IARC Group 1, known to cause cancer (Day 3 video, scene 7) [IARC].
43. Smoking causes cancer of the mouth, throat, voice box, food pipe, lungs, stomach, pancreas, kidney and bladder (Day 3 video, scene 7) [CDC].
44. Within 5 to 10 years of stopping, the extra risk of mouth, throat and voice box cancer drops by half, and the risk of stroke keeps going down (Day 3 video scene 8, timeline 5-year card) [CDC].
45. Smoke dulls taste and smell. Taste and smell start to improve 48 hours after stopping, and the carbon monoxide level is like a non-smoker's (Day 3 video scene 9, fact card 2, timeline 48-hour card) [NHS].
46. Smoking stains teeth and harms the gums (Day 3 video, scene 9) [CDC].
47. Vapes don't burn tobacco and make far fewer harmful chemicals than smoke, but the vapour still has some (Day 3 video, scene 10) [NHS].
48. Heated tobacco still gives off harmful chemicals (Day 3 video, scene 10) [WHO 2023].
49. Shisha water does not make the smoke safe. One shisha session means far more smoke than one cigarette (Day 3 video, scene 11) [WHO 2005].
50. Dokha in a midwakh is strong tobacco with a lot of nicotine (Day 3 video, scene 11) [Vupputuri 2016]. Confirm the source, or replace with a UAE study or guideline.
51. Tobacco kills more than 7 million people a year, more than 1.6 million of them non-smokers who breathed other people's smoke (Day 3 video, scene 12) [WHO 2026, tobacco fact sheet, 26 June 2026].
52. Within weeks of stopping, blood flows better to the heart and muscles. Over years, the risk of heart disease, stroke and cancer keeps going down (Day 3 video scene 14, fact card 3, timeline 2-to-12-week card) [NHS] [CDC].
53. One cigarette a day still carries a big part of the heart risk of 20 a day (Day 3, fact card 5) [Hackshaw 2018].
54. Sleep problems after stopping are normal withdrawal and pass, usually within a few weeks (screen 6.3, 3-night message) [NHS].
55. Sleep habits: same wake time, no screens 1 hour before bed, no caffeine after 2 pm, get up after 20 minutes awake (screen 6.3) [NHS].
56. Poor sleep has good treatments, and most don't need sleeping pills (screen 6.3, 2-week message) [AASM 2017].
57. Your body starts to heal within 20 minutes of the last puff (screen 7.6). Covered by item 39.
58. Body healing timeline: all 12 cards, in time order from 20 minutes to 15 years (After Day 7, Body healing timeline) [NHS] [US Surgeon General 1990] [CDC].
59. Fifteen years after stopping, the risk of heart disease is close to a non-smoker's (timeline 15-year card) [CDC].
60. Signs of a stroke: face drooping, weak arm, slurred speech (Emergency screen, Day 6 video scene 11) [NHS].
61. Fit first aid steps (Emergency screen) [NHS].
62. Smoking raises the risk of heart attack and stroke for years (Emergency screen, small text) [CDC].
63. Quit medicines have side effects, like feeling sick or strange dreams (Emergency screen, not an emergency) [NHS].
64. Alcohol and drugs make thoughts of self-harm stronger and acting on them more likely (crisis card) [NICE NG225] [WHO 2014].
65. Smoking only eases the edgy feeling the last one left behind. Withdrawal drives the next use (screen 2.2a, lie 1) [NIDA].
66. In one study, most people who smoked at all in week 2 of a quit attempt were smoking 6 months later (83% and 97% in two patch studies) (screen 2.2a, lie 2) [Kenford et al. 1994]. Confirm the wording "most people".
67. Smoking costs your breath: smoke damages the airways and lungs (screen 2.2a, lie 3). Covered by item 27 [CDC].
68. Much of the stress comes from withdrawal. On average, people who stop feel less anxious and less stressed a few weeks later (screen 2.2a, lie 4). Covered by item 7 [Cochrane 2021].
69. Withdrawal causes poor focus, and focus settles a few weeks after stopping (screen 2.2a, lie 5). Covered by item 25 [NHS].
70. Cravings get weaker and come less often. On average, withdrawal lasts 3 to 4 weeks (screen 2.2a, lie 6). Covered by item 9 [NHS].
71. Many people slip before they stop for good (screen 2.2a, lie 7). Covered by item 4 [CDC].
72. Vapes give nicotine, and nicotine is addictive (screen 2.2a, lie 8). Covered by item 1 [NHS].
73. Stopping smoking helps your health at any age (screen 2.2a, lie 9) [CDC].
74. Some people put on weight after stopping. Regular meals, water and activity help. The health gain from stopping is far bigger than the risk of the weight gain (screen 2.2a, lie 10) [NHS]. Confirm the NHS page; NIH News in Health (Framingham data, about 5 to 10 lb) supports the same point.
