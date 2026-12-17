# LastPuff: daily exercises (word for word)

This file adds one "Daily exercise" to each day from Day 0 to Day 7, a daily smoking diary for Days 1 to 7, a "today in real life" task for each day, and 8 ongoing exercises for weeks 2 to 12. It builds on the approved copy in "LastPuff: full scripts". It does not repeat anything already there.

## Notes for the team

- **Same rules as the main file.** Text in square brackets with a source name, like [Gollwitzer 1999], is for the medical advisor and is never read aloud. Text in square brackets without a source name is personal data the app fills in. It shows on screen only.
- **No spoken placeholders.** Every voice line in this file is the same for every user. Personal data appears in on-screen text only.
- **New placeholders** are listed in "exercises_integration.md". Empty-state rules are there too.
- **Time.** Each exercise takes 10 minutes or less. The time budget for each whole day is in the table below. No day goes over 35 minutes.
- **Keep using as normal before Day 7.** On Days 0 to 6, the user keeps smoking or vaping as they do now. No screen in this file asks for a cut-down before Day 7. Nicotine withdrawal is not dangerous [NHS], so the reason is focus, not safety: the program does the work, and Day 7 is the stop.
- **Pregnancy flag.** One flag, `pregnant`, from safety Question 1 on screen 0.3. Every line telling the user to keep smoking or vaping as normal has a replacement, marked "Line for users with the pregnancy flag". The replacement is always: "You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS]." Day 7 always uses the no-smoke version for her. "Do it with a last puff" never shows.
- **Stop-now flag.** One flag, `stop_now`, from safety Question 2. These users get every task text, reply and Day 7 rule written for the pregnancy flag. Where the pregnancy line shows, they see this line instead: "You told us about your heart or a stroke. So please don't smoke or vape. If you find it hard, tell your doctor or pharmacist this week. Nicotine replacement carries far less risk than smoking [NICE NG209]." A user with both flags sees the pregnancy lines.
- **Users sent to screen 0.4b** (talk to a doctor first) get extra lines in some exercises. They are marked "Extra line for users sent to 0.4b". These lines are about quit medicines and a check-up. Day 7 is never locked for them.
- **Product lines.** Lines marked "Line for vapers", "Line for shisha" or "Line for midwakh" show only when the user ticked the matching product on screen 0.1b (`products`).
- **Sources.** Every health fact needs a source: WHO, NHS, NICE, NIH (including NIDA and NCI), CDC, the US Surgeon General, a Cochrane review, a national clinical guideline (AASM, BNF), or a peer-reviewed study.
- **Ratings.** Every slider runs from 0 to 10, with labels at both ends. The number shows above the thumb as the user moves it.
- **Skips.** Every text field is optional unless marked "required". The user is always free to tap "Skip" on an exercise. A skipped exercise shows on the lesson list as "Skipped. Do it later." and stays open until Day 7 ends.
- **Medical advisor.** Every exercise in this file carries the note "Medical advisor to review before launch." Nothing here ships before the review.

**Time budget per day (minutes, rounded up)**

| Day | Lesson screens already in the app | Smoking diary and yesterday's task | New exercise | Doctor card | Total |
|:--|:--|:--|:--|:--|:--|
| 0 | 15 | 0 | 2 | 0 | 17 |
| 1 | 8 | 2 | 8 | 0 | 18 |
| 2 | 9 | 2 | 7 | 0 | 18 |
| 3 | 11 | 2 | 8 | 0 | 21 |
| 4 | 9 | 2 | 6 | 0 | 17 |
| 5 | 9 | 2 | 8 | 0 | 19 |
| 6 | 15 | 2 | 8 | 0 | 25 |
| 7 | 20 | 2 | 7 | 1 | 30 |

# Daily exercises

## The daily smoking diary (Days 1 to 7)

**Name:** Since last time

**Clinical basis:** Writing down each cigarette or vape session, with the time, place and mood, is a core method in support to stop smoking. It shows people their own pattern [Michie et al. 2011]. Rating stress before and after tests the belief "smoking calms me" against real life [Parrott 1999] [Beck et al. 1993].

**Goal:** a short, honest record of smoking and vaping from Day 0 to Day 7. It shows the user their own pattern, and it lets the app spot a health or mood problem early.

**Time:** about 1 minute.

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** the first screens of Days 1 to 6, and of Day 7 before screen 7.0. Also on Home, Days 0 to 7, as a card: "Log since last time. 1 minute." with the button "Log now". On Day 1, the two "Before we start Day 1" screens (0.5d and 0.5e) come first. Not shown on a redo of Day 6 or Day 7 after a slip. The daily check-in covers smoking on those days. From Day 4, D.3 shows only the time picker. The "where" and "who" rows are prefilled from the most common answers so far and stay editable.

### D.1 Did you smoke or vape?

Screen type: Quiz (one question)

**Title:** Since last time

**Body:** A quick, honest log. Only you see it.

**Question:** Did you smoke or vape since your last lesson?

**Options:** Yes / No

**Reply if "No":** "Thanks for logging. You went without. Your body got through it. Want to stay stopped from now? Go ahead. Staying stopped is fine, and sooner is always fine. Nicotine withdrawal is not dangerous. [NHS] If you smoke or vape again this week, log it here. No blame."

**Reply if "No", extra line for users sent to 0.4b:** "Staying stopped? Tell your doctor or pharmacist this week. Some medicine doses need a check after you stop smoking. [NICE NG209]"

**Reply if "No", for users with the pregnancy flag:** "Thanks for logging. A day without smoking or vaping is the best step right now. Keep it going. Your midwife or doctor helps, and nicotine replacement is an option with their advice. [NHS]"

**Button after "No":** Next

**Dev note:** "Next" after "No" goes to the "Yesterday's task" check-in.

### D.2 What did you use?

Screen type: Multi-select chips plus a number stepper

**Title:** What did you use?

**Chips (tick all you used):** Cigarettes / Vape / Heated tobacco / Shisha / Midwakh or dokha / Other

**Stepper label:** How many times in all?

**Helper text:** Count each cigarette as one. Tap the picture to check the rest.

**Picture text:** One time is one cigarette. Or one vape pick-up: each time you pick it up and take a few puffs. Or one heated tobacco stick. Or one shisha session. Or one midwakh pipe.

**Stepper range:** 1 to 60. A "More than 60" option sits under the stepper.

**Button:** Next

**Line for vapers, under the helper text:** A vape has no end, so count pick-ups. Each time you pick it up and puff is one. Lost count of your vape? Give your best guess. A guess is fine.

### D.3 When and where?

Screen type: Time picker plus two rows of chips

**Title:** When and where?

**Time picker label:** What time was your first one after you woke up?

**Chips, row 1 label:** Where were you most?

**Chips, row 1:** Home / Car / Work / Outside a café or restaurant / A friend's home / Other

**Line for vapers, under the row 1 label:** A vape goes where a cigarette doesn't: your bed, your desk, the sofa, with your phone in your hand. Pick the place where you picked it up most.

**Chips, row 2 label:** Who were you with most?

**Chips, row 2:** On my own / Partner / Friends / Family / People from work / Other

**Button:** Next

### D.4 How did you feel?

Screen type: Three sliders plus chips

**Title:** How did you feel?

**Body:** Think about your last cigarette or vape.

**Body for vapers (replaces the body above):** Think about the last time you picked up your vape after a gap.

**Slider 1 label:** Your stress right before it

**Slider 1 ends:** 0 = calm / 10 = the most stressed

**Slider 2 label:** Your stress 20 minutes after it

**Slider 2 ends:** 0 = calm / 10 = the most stressed

**Slider 3 label:** Your mood today

**Slider 3 ends:** 0 = awful / 10 = great

**Chips label:** Anything else today? Tick any which fit.

**Chips:** Slept badly / Felt anxious / Felt low / Coughed a lot / Chest pain or trouble breathing / None of these

**Button:** Save

**Reply after saving (the first match wins):**

- "Chest pain or trouble breathing" is ticked: show screen D.5 (are you okay?).
- From Day 4, the times logged since Day 0 are more than one and a half times the user's normal amount from screen 0.6: show screen D.6 (using more before Day 7).
- Slider 3 is 2 or lower, or "Felt low" is ticked, on two logs in a row: show screen D.7 (how is your mood?).
- Slider 2 is lower than slider 1: "Saved. Your stress went from [slider 1] to [slider 2]. Here's the catch. The nicotine ended a dip the last one made. [Parrott 1999] Before the next one, the stress climbs back. On average, people who stop feel less stress after a few weeks. [Taylor et al. 2014 BMJ]"
- Slider 2 is the same as slider 1, or higher: "Saved. Your stress went from [slider 1] to [slider 2]. No calm from this one. Watch these two numbers each day. Your own log is the test."
- All other answers: "Saved. One more day in your log. A week of logs shows you your own pattern."

**Dev note:** never show a total, chart or comparison ranking the user against other people.

### D.5 Are you okay?

Screen type: Quiz (one question) with buttons

**Title:** Let's check you're okay

**Body:** You ticked chest pain or trouble breathing. Thank you for telling us.

**Question:** Is it happening right now?

**Options:** Yes, right now / No, it has passed

**Reply if "Yes, right now":** opens the Emergency screen.

**Reply if "No, it has passed", body:**

Chest pain or trouble breathing needs a check by a doctor, even when it passes. Please see a doctor today or tomorrow. Tell them you smoke or vape. [NHS]

If it comes back and doesn't go away, call [local emergency number] now. Call now too if it comes with sweating, feeling sick, or pain in your arm, neck, jaw or back. [NHS]

**Buttons:** Find a clinic near me / I have seen a doctor / Remind me tomorrow

**Body for users with the pregnancy flag (replaces the first paragraph above):** You told us you're pregnant, trying for a baby or breastfeeding. So please call your midwife or doctor today. Don't wait.

**Buttons for users with the pregnancy flag:** Find a clinic near me / I have seen a doctor / Remind me in 3 hours

**Reply after "Remind me tomorrow":** "Okay. We'll ask again tomorrow. Your lessons stay open."

**Reply after "Remind me in 3 hours":** "Okay. We'll ask again in 3 hours. Please don't wait for us."

**Dev note:** this screen shows each time the chip is ticked. It sets the doctor reminder push. It never locks a day. Nicotine withdrawal is not dangerous [NHS]. This screen is about heart and lung health, not withdrawal.

### D.6 Using more before Day 7

Screen type: Read card with buttons

**Title:** A quick word about this week

**Body:**

Your log shows more than your normal amount. Lots of people do this before a quit day. It feels like a last chance.

Day 7 doesn't need extra cigarettes before it. Each extra cigarette adds harm to your body. [US Surgeon General 2014]

Please don't add extra. Your normal amount, or less, is fine. Day 7 is your stop day.

**Buttons:** Find a clinic near me / Got it

**Line for vape-only users (replaces the second paragraph):** Day 7 doesn't need extra puffs before it. Your normal amount is enough.

**Line for users with the pregnancy flag (replaces the third paragraph):** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

### D.7 How is your mood?

Screen type: Quiz (one question) with buttons

**Title:** How is your mood?

**Body:** You've felt low on two logs in a row. We'd like to check in.

**Question:** In the last two weeks, have you had thoughts you'd be better off dead, or of hurting yourself?

**Options:** Yes / No / I'd rather not say

**Reply if "Yes":** opens the "You're not alone" crisis card (see "When to see a doctor").

**Reply if "No":** "Thanks for telling us. Mood often gets better in the weeks after stopping smoking. [Taylor et al. 2021 Cochrane] Feeling low now is not a sign of failing. If low mood stays for more than 2 weeks, please talk to a doctor."

**Reply if "I'd rather not say":** "It's okay. If dark thoughts come, help is here any time."

**Button after "I'd rather not say":** See where to get help

**Dev note:** "See where to get help" opens the crisis card.

**Button:** Next

## Yesterday's task check-in (Days 1 to 7, and the first check-in on Day 8)

Screen type: Quiz (one question), after the smoking diary

**Title:** Yesterday's task

**Body:** [yesterday's task title]

**Question:** Did you do it?

**Options:** Yes / Partly / Not yet

**Button:** Next

Each day below gives the exact replies for "Yes", "Partly" and "Not yet". After "Not yet", every day shows the same two buttons: "Do it today" (adds the task to today's card on Home) and "Skip it". Neither one blocks the lesson.

## Day 0: How ready am I?

**Name:** How ready am I?

**Clinical basis:** The "importance" and "confidence" rulers from motivational interviewing help people hear their own reasons in their own words [Miller and Rollnick 2013] [NICE NG209].

**Goal:** the user rates how much stopping matters and how sure they feel, then says why in their own words. The app learns what would raise their confidence.

**Time:** 2 minutes (rulers 1 minute, smoking diary set-up 1 minute).

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** screens 0.5b and 0.5c come after screen 0.5 (Your why) and before 0.6 (Your numbers). The smoking diary set-up comes after 0.6b and before 0.7. Screens 0.5d and 0.5e (confidence) move to the start of Day 1, under "Before we start Day 1". The doctor card is not part of Day 0. It stays in Profile, on Day 7, and in the mood-card, safety and ongoing rules.

### 0.5b How much does this matter?

Screen type: Slider (0 to 10)

**Title:** How much does this matter to you?

**Body:** No right or wrong number. Move the slider to the spot where it feels true today.

**Slider label:** How important is it for you to stop smoking or vaping?

**Slider ends:** 0 = not important / 10 = the most important thing in my life

**Button:** Next

### 0.5c Why this number?

Screen type: Short text field

**Title:** You picked [importance]

**Question (importance 1 to 10):** Why [importance], and not a lower number?

**Question (importance 0):** What would have to change for it to be a 1?

**Helper text:** A few words is enough. This is your reason, in your voice.

**Placeholder:** Because...

**Buttons:** Next / Skip

### 0.6c Your smoking diary

Screen type: Read card with a switch

**Title:** Your smoking diary

**Body:**

From today until Day 7, keep a simple log. It takes 1 minute. You log at the start of each lesson, or from the card on Home.

You log what you used, how many times, when, where, and your stress before and after.

You don't need to change anything. Only notice. Lots of people learn something about themselves in the first 3 days.

**Line for users with the pregnancy flag (replaces the third paragraph):** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS]. Log anything you use. It helps you and them.

**Switch label:** Remind me to log each morning at [wake-up time]

**Switch default:** On

**Button:** Start my diary

**Reply after tap:** "Your diary is ready. Your first log is at your next lesson."

### Today in real life (shown on screen 0.7, above the message)

**Task title:** Count today

**Task text:** Today, count each cigarette or vape session as you have it. Notice the time of your first one after you wake up. Next time, you log it in 1 minute.

**Line for vapers:** For a vape, count pick-ups. A vape has no end, so each time you pick it up and puff is one. Notice where it happens: bed, desk, sofa, phone in hand.

**Line under the task text:** No need to cut down or change anything today. Counting is all we ask.

**Task text for users with the pregnancy flag (replaces the task text above):** Today, notice each time you want to smoke or vape. Next time, you log it in 1 minute.

**Line for users with the pregnancy flag (replaces the line under the task text):** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

**Extra line for users sent to 0.4b:** Book a time with your doctor or pharmacist before Day 7. Ask which quit medicine suits you.

### Check-in on Day 1 (after the smoking diary)

**Task shown:** Count today

- **Reply if "Yes":** "You counted. Now you have a real number, not a guess. Notice which ones came without thinking. Those are habit, not choice."
- **Reply if "Partly":** "Half a count still shows your pattern. Lots of people lose count. Try a mark on your phone or a note each time."
- **Reply if "Not yet":** "Try it today. Count each one as you have it. A mark on your phone each time works well."
- **Reply if "Not yet", for users with the pregnancy flag:** "Try it today. Notice each urge, and the time it comes."

**What the app saves:** importance (0 to 10), the importance reason (text), confidence (0 to 10), the "what would help" chips, the diary reminder switch.

**Where it comes back:**

- Day 7, screen 7.2b: "On Day 0, you said this matters to you because: [importance reason]."
- The confidence chips set which tip shows on each day-complete screen (see the integration file).
- Ongoing exercise 8 (Look back) asks both rulers again in weeks 4, 8 and 12 and shows the change.

## Day 1: My trigger map

**Name:** My trigger map

**Clinical basis:** Relapse prevention starts by finding a person's high-risk situations: the places, people, feelings and times linked to smoking [Marlatt and Gordon 1985]. Most first slips after a quit attempt happen in these moments, often with stress, alcohol or other smokers nearby [Shiffman et al. 1996].

**Goal:** turn the ticked triggers from screen 1.2 into a ranked map. Rate how strong each one is. Find the top 3.

**Time:** 8 minutes (Before we start Day 1, 2 minutes. Exercise 5 minutes. Task card 1 minute).

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** after screen 1.3 (read card), before 1.4 (Day 1 complete). The two "Before we start Day 1" screens come first on Day 1, before the smoking diary.

### Before we start Day 1

Screen type: two screens (slider, then chips). They come first on Day 1, before the smoking diary. They were part of Day 0. Field names stay the same.

**Top line on the first screen:** Before we start Day 1

#### 0.5d How sure do you feel?

Screen type: Slider (0 to 10)

**Title:** How sure do you feel?

**Slider label:** If you decide to stop, how sure are you of doing it?

**Slider ends:** 0 = not sure at all / 10 = completely sure

**Button:** Next

#### 0.5e What would help?

Screen type: Multi-select chips

**Title:** What would move it up by one point?

**Body:** Tick anything to help you feel more sure.

**Chips:**

- Knowing what to do when a craving hits
- A plan for my hardest time of day
- Someone on my side
- Better sleep
- Knowing how to say no
- Help from a doctor or pharmacist
- No smoking things at home
- Other (text box: "Write your own")

**Button:** Save

**Reply after saving:** "Thanks. Every item you ticked is part of this week. We'll point them out as we go."

**Reply after saving, when "Help from a doctor or pharmacist" is ticked:** "Thanks. Every item you ticked is part of this week. You ticked 'Help from a doctor or pharmacist'. Good instinct. The best quit medicines about double your chance of stopping. Tap 'Find a clinic near me' in Profile any time. [Lindson et al. 2023 Cochrane]"

**Safety note for the team:** never push a low importance score. A user who rates 0 to 2 still goes on. The app does not argue with them. The Day 7 screen 7.2b shows their own words, not the number alone.

### 1.3b How strong is each one?

Screen type: Slider list (one slider per trigger ticked on screen 1.2)

**Title:** How strong is each one?

**Body:** On screen 1.2, you ticked your triggers. For each one, how strong is the pull to smoke or vape?

**Row label:** [trigger]

**Slider ends:** 0 = no pull / 10 = the strongest pull

**Button:** Next

**Dev note:** if the user ticked no triggers on 1.2, show the 1.2 options here as chips first, with the line "Tick at least one. Your best guess is fine."

### 1.3c Put them in order

Screen type: Drag-to-rank

**Title:** Put them in order

**Body:** Drag the strongest to the top. We start with your sliders. Move them if the order feels wrong.

**Helper text:** Hold and drag.

**Button:** This is my order

### 1.3d The details

Screen type: Chips, one screen for each of the top 3 triggers

**Title:** [trigger]

**Chips, row 1 label:** When does it happen most?

**Chips, row 1:** First thing in the morning / Mid-morning / After lunch / Late afternoon / Evenings / Late at night / Other

**Chips, row 2 label:** What do you feel right before?

**Chips, row 2:** Tired / Stressed / Bored / Lonely / Happy / Angry / Restless / Other

**Chips, row 3 label:** What usually happens next?

**Chips, row 3:** I light up on my own / I step outside with others / I reach for my vape / Someone offers me one / I go to buy some / Other

**Button:** Next

### 1.3e Your trigger map

Screen type: Read card (summary)

**Title:** Your trigger map

**Body:**

Your top 3:

1. [trigger 1] · [strength 1]/10 · [when 1] · [feeling 1]
2. [trigger 2] · [strength 2]/10 · [when 2] · [feeling 2]
3. [trigger 3] · [strength 3]/10 · [when 3] · [feeling 3]

This is your map. On Day 5, you make a plan for each one. After Day 7, LastPuff uses it to send help at the right time.

**Button:** Save my map

**Reply after saving:** "Saved. You now know your three biggest triggers. On Day 5, you plan for each one."

### Today in real life (shown on screen 1.4, under the message)

**Task title:** The 10-minute wait

**Task text:** Today, the first time you want to smoke or vape, rate the urge from 0 to 10 in your head. Then wait 10 minutes. Drink a glass of water or step outside. Watch what the urge does on its own. Then rate it again. After the wait, smoke or vape if you want to.

**Line for vapers:** For a vape, put it in another room for the 10 minutes. Out of your hand, out of reach.

**Task text for users with the pregnancy flag (replaces the task text above):** Today, the first time you want to smoke or vape, rate the urge from 0 to 10 in your head. Then wait 10 minutes. Drink a glass of water or step outside. Watch what the urge does on its own. Then rate it again.

**Button on the task card:** Start a 10-minute timer

**Timer screen:** Screen type: Timer. Title: "The 10-minute wait". Slider before: "How strong is the urge now?" (0 = none / 10 = the strongest). Timer: 10:00 counting down. Line under the timer: "Notice it. Don't fight it. Watch what it does." At 0:00, slider after: "How strong is it now?" Reply: "The urge went from [before] to [after]. Whatever happened, you watched it. You use this skill on Day 6."

**Line under the task text:** This is a short wait, not a cut-down. After 10 minutes, the choice is yours.

**Line for users with the pregnancy flag (replaces the line under the task text):** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

**Safety note for the team:** the 10-minute wait is a delay only. It never asks the user to skip or cut down before Day 7. Waiting is safe. Nicotine withdrawal is not dangerous [NHS].

### Check-in on Day 2

**Task shown:** The 10-minute wait

- **Reply if "Yes":** "You watched an urge for 10 minutes. Did the number change? A craving usually lasts a few minutes. [NHS] It rises, it peaks, and it falls on its own. You don't have to smoke to end it. Day 6 builds on this."
- **Reply if "Partly":** "Even 3 minutes counts. You watched an urge, and you chose what came next. Try the full 10 minutes with the next one, and compare your two numbers."
- **Reply if "Not yet":** "Try it today. When the first urge comes, check the clock and wait 10 minutes. Rate the urge before and after."

**What the app saves:** strength for each trigger (0 to 10), the ranked order, the "when", "feeling" and "what next" chips for the top 3, and the 10-minute wait results (urge before, urge after, date).

**Where it comes back:**

- Day 5, screen 5.3b: one if-then plan for each top-3 trigger.
- Day 6, screen 6.4b: the first free day plan marks the time of trigger 1 with a wave.
- Day 6 video, scene 4, and ongoing exercise 1 (urge surfing): the app shows the user's own 10-minute wait result on screen: "Your urge went from [before] to [after] in 10 minutes."
- SOS screen: the top trigger shows as a small line above the player: "Your top trigger: [trigger 1]."
- Push "Before trigger time": the time of the top trigger, when set, replaces the hardest time of day from screen 0.6.
- Slip flow, screen 3: new triggers ticked there are added to the map.

## Day 2: Notice each puff

**Name:** Notice each puff

**Clinical basis:** A behavioural test checks a belief against what happens, not against what we expect [Beck et al. 1993]. Smoking with full attention, and noticing what each puff gives, weakens the pull of the habit [Brewer et al. 2011]. Looking at what the user gains by stopping builds their own case for change [Miller and Rollnick 2013].

**Goal:** the user picks the belief from Day 2 which feels most true to them, makes a prediction, then smokes or vapes one with full attention and rates the taste, the calm, and what it gave.

**Time:** 7 minutes (exercise 6 minutes, task card 1 minute).

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** after screen 2.2 (Video: What nicotine gives you), before 2.3 (Day 2 complete).

### 2.2b Which one still feels true?

Screen type: Single-select cards

**Title:** Which one still feels true?

**Body:** The facts are one thing. Your gut is another. Which of these still feels true for you, even a little?

**Options:**

- Nicotine calms me down.
- Nicotine helps me focus.
- Smoking or vaping is my only break.
- Smoking or vaping helps when I'm bored.
- I enjoy the taste.
- None of these

**Button:** Next

**Reply if "None of these":** "Then let's test the most common one: 'Nicotine calms me down.'"

**Dev note:** after "None of these", the app picks "Nicotine calms me down."

### 2.2c Your prediction

Screen type: Two sliders

**Title:** Make a prediction

**Body:** Let's test "[belief]" like a scientist. First, guess.

**Dev note for users with the pregnancy flag:** skip this screen and the puff test below. Show the "Notice each urge" task in its place (see "Today in real life").

**Slider 1 label:** While you smoke or vape your next one, how [belief word] will you feel?

**Slider 2 label:** How [belief word] will you feel 30 minutes later?

**Slider ends:** 0 = not at all / 10 = completely

**Dev note:** [belief word] is "calm" for calm, "focused" for focus, "refreshed" for break, "busy and interested" for bored, "pleased" for taste.

**Button:** Save my prediction

### 2.2d What stopping gives me

Screen type: Multi-select chips plus short text field

**Title:** What stopping gives you

**Body:** The video showed what nicotine takes. Now, what does stopping give you back? Tick all the ones you care about.

**Chips:**

- Easier breathing
- More money
- Food tastes better
- Clothes, hair and home smell fresh
- A healthier heart and lungs
- Feeling proud of myself
- More time
- A good example for my family
- A smoke-free home for the people I love
- Other (text box: "Write your own")

**Text field label:** Which one matters most, and why?

**Placeholder:** The one I care about most is...

**Button:** Save

**Reply after saving:** "Saved. These are your reasons. Stopping gives you every one of them. You give up nothing you need."

### 2.2e What worries you about stopping?

Screen type: Multi-select chips

**Title:** What worries you about stopping?

**Body:** It's normal to have worries. Naming them now means we plan for them later.

**Chips:**

- Cravings
- Feeling snappy or on edge
- Sleep
- Putting on weight
- Stress with no break
- Feeling left out when friends smoke
- What to do with my hands
- Feeling low or anxious
- None right now
- Other (text box: "Write your own")

**Button:** Save my worries

**Reply after saving:** "Thank you. Each worry has a tool. You get them on Days 5 and 6. Cravings, a short temper, poor sleep and hunger are normal when you stop. They aren't dangerous, and they pass. [NHS]"

**Safety note for the team:** if "Feeling low or anxious" is ticked, show the doctor card line "Low mood or worry lasting more than 2 weeks is worth talking to a doctor about" on screen 2.3, under the message.

### Today in real life (shown on screen 2.3, under the message)

**Task title:** Notice each puff

**Task text:** Today, smoke or vape one with your full attention. No phone. No talking. Go slowly. Notice each puff: the taste, the smell, the feel in your mouth, throat and chest. Then keep two counts for the rest of today. How many did you enjoy? How many did you hardly notice? Bring both numbers to tomorrow's lesson.

**Line for vapers:** For a vape, take your usual number of puffs, one at a time, and notice each one. Then put it down, out of your hand. For your two counts, count pick-ups.

**Line for shisha:** For shisha, notice the first 10 puffs, one at a time.

**Line under the task text:** No need to cut down today. This one is about noticing. Your own two numbers are the test.

**Button on the task card:** Rate it now

**Rating screen:** Screen type: Two sliders plus chips. Title: "Notice each puff". Slider 1: "How good was the taste?" (0 = awful / 10 = great). Slider 2: "How [belief word] did you feel while you smoked or vaped it?" (0 = not at all / 10 = completely). Chips label: "What did it give you? Tick any which fit." Chips: A few minutes of calm / A break / Relief from the craving / Something to do / Nothing much / Other. Button: Save. Reply: "Saved. We'll check in again in 30 minutes."

**Dev note:** 30 minutes after "Save", send a push. Full text: "30 minutes on. How [belief word] do you feel now, from 0 to 10?" Private text: "You have a new message." Tapping it opens a one-slider screen titled "30 minutes on" and saves the number.

**Task title for users with the pregnancy flag:** Notice each urge

**Task text for users with the pregnancy flag (replaces the task text and the line under it):** Today, each time you want to smoke or vape, stop for a moment. Ask yourself what you want from it: calm, a break, focus, or something else. Next time, you tick the top one in your diary.

**Line for users with the pregnancy flag:** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

**Dev note for users with the pregnancy flag:** no rating screen and no push. A one-question chips screen titled "What did you want from it?" shows at the top of the next diary, with the chips: Calm / A break / Focus / Something to do / Other. It saves to `beliefTest.urgeWant`.

### Check-in on Day 3

**Dev note for users with the pregnancy flag:** the task shown is "Notice each urge". Use the three replies below. Hide the results card.

- **Reply if "Yes", for users with the pregnancy flag:** "Each urge wants something: calm, a break, focus. Now you know which. Day 5 gives you other ways to get it."
- **Reply if "Partly", for users with the pregnancy flag:** "One urge noticed still tells you something. Notice the next one too, and what it wants."
- **Reply if "Not yet", for users with the pregnancy flag:** "Try it today. Stop for a moment before the next urge, and ask what it wants."

**Task shown:** Notice each puff

Screen type: Read card (results), shown after the yes, partly or not-yet question when data exists

**Dev note:** the plain reply for "Yes" below shows when no test numbers are saved (the rating screen is not built yet, or the user skipped it). When test numbers exist, use the two replies with a condition. Users with the pregnancy flag get the three pregnancy replies above, never the plain ones.

**Results body:**

Your prediction: [prediction during] while smoking, [prediction after] 30 minutes later.

What happened: [actual during] while smoking, [actual after] 30 minutes later. Taste: [actual taste].

It gave you: [it gave].

- **Reply if "Yes":** "You tested it. Now look at your two numbers. How many did you enjoy? How many did you hardly notice? Think about the ones you enjoyed. Did they come after a long gap, like the first of the day? A long gap means a deeper dip. A lot of the good feeling is the dip ending. [Parrott 1999] Keep both counts going this week."
- **Reply if "Yes", when [actual after] is lower than [actual during]:** "You tested it. Look at the second number. The good feeling faded fast. Then the next craving starts. This is the trap."
- **Reply if "Yes", in every other case:** "You tested it. Keep noticing. One cigarette or vape is one test, and the pattern shows over a week."
- **Reply if "Partly":** "One number is still useful. Count again today: the ones you enjoy, and the ones you hardly notice. Your own count shows your pattern."
- **Reply if "Not yet":** "Try it today. One cigarette or vape, with full attention. Then count how many you enjoy, and how many you hardly notice."

**What the app saves:** the chosen belief, the two predictions, the taste and [belief word] ratings, the "it gave me" chips, the 30-minute rating, the "stopping gives me" chips and the top one with its reason, the worry chips.

**Where it comes back:**

- Day 7, screen 7.3: the on-screen text for the slow last puff shows "Your test: [actual during] while smoking. [actual after] 30 minutes later."
- Day 5, screen 5.3c: each worry gets a suggested plan.
- Day 6, screen 6.4b: "Stress with no break" adds a tip to the first free day plan.
- Ongoing exercise 3 (Thought check): the chosen belief is the first thought it offers to check.
- Progress tab, under the goal bar: "What you're getting back: [top gain]."

## Day 3: My body check and my people

**Name:** My body check and my people

**Clinical basis:** Rating sleep, mood, energy and breathing at the start gives a baseline the user later compares against. Support from people around you is linked to quitting [Westmaas et al. 2010]. Mood, stress and anxiety improve after stopping smoking [Taylor et al. 2021 Cochrane].

**Goal:** take a 5-point health snapshot, then choose one trusted person to tell about Day 7 and plan what to say.

**Time:** 8 minutes (body check 2 minutes, support circle 5 minutes, task card 1 minute).

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** after screen 3.3 (Worry write-in), before 3.4 (Day 3 complete).

### 3.3b Your body today

Screen type: Five sliders on one screen

**Title:** Your body today

**Body:** A quick snapshot. In a few weeks, you do it again and see what changed.

| Slider label | 0 end | 10 end |
|:--|:--|:--|
| Sleep | Awful | Great |
| Energy | Empty | Full |
| Mood | Low | Bright |
| Worry | Calm | Constant worry |
| Breathing | Hard | Easy |

**Button:** Save my snapshot

**Reply after saving:** "Saved. We'll ask again in week 4. Then you see what changed."

### 3.3c Who's on your side?

Screen type: Multi-select chips

**Title:** Who's on your side?

**Body:** Support from people around you helps lots of people stop. Who in your life would want this for you? [Westmaas et al. 2010]

**Chips:** My partner / A parent / A brother or sister / A friend / My grown-up child / A colleague / My doctor / A faith leader / Someone else / Nobody comes to mind

**Button:** Next

**Reply if "Nobody comes to mind":** "Lots of people feel this way. Your LastPuff buddy and coach are on your side. Want to tell your coach instead?"

**Buttons after "Nobody comes to mind":** Message my coach / Next

### 3.3d Pick one person

Screen type: Short text field

**Title:** Pick one person

**Body:** From the people you ticked, choose one to tell before Day 7. Pick someone kind. Try not to pick someone you smoke with a lot.

**Field label:** Their first name (only you see this)

**Button:** Next

### 3.3e What to say

Screen type: Single-select cards plus an edit box

**Title:** What to say to [support name]

**Body:** Pick a message, or write your own. You choose what to share.

**Options:**

- "I'm stopping smoking on [Day 7 date]. I'd love your support."
- "I've decided to stop smoking from [Day 7 date]. Would you check in on me in my first week?"
- "I'm doing a program to stop smoking. My last puff is on [Day 7 date]. Please don't offer me one after it."
- Write my own

**Dev note:** when the user ticked only "Vapes or e-cigarettes" on screen 0.1b, the three messages say "vaping" in place of "smoking".

**Edit box label:** Change it so it sounds like you

**Field label:** What would help most from them? (pick one)

**Options:** Check in on me / Don't offer me one / Don't smoke near me / Be there if I call / Keep it private

**Button:** Save my message

**Reply after saving:** "Saved. Tell [support name] today, in person, by phone or by message. Copy the message below if it helps."

**Buttons:** Copy message / Done

**Dev note:** "Copy message" copies the text to the clipboard. The app never sends a message for the user and never asks for the person's phone number.

### Today in real life (shown on screen 3.4, under the message)

**Task title:** Tell one person

**Task text:** Tell one person you trust you're stopping on Day 7. Tell them one way they are able to help.

**Line for vapers:** Say it plainly: "I'm stopping vaping on Day 7." Ask them not to offer you a puff.

**Line under the task text:** Told people before, and it went badly? Keeping it quiet this time is fine. Tell one person after your first free week, if you want to.

**Safety note for the team:** a user in a home where telling someone feels unsafe (for example, a controlling or violent partner) should not be pushed. The task card has a small link: "Don't feel safe telling anyone at home?" It opens: "It's okay. Your safety comes first. Tell your coach instead, or a friend outside your home. If you are in danger, call [local emergency number]."

### Check-in on Day 4

**Task shown:** Tell one person

- **Reply if "Yes":** "Now one person knows your stop day. Support from people around you is linked to stopping. [Westmaas et al. 2010] Ask them to check in on you in your first week."
- **Reply if "Partly":** "Hinting at it still counts. Before Day 7, try saying it in full: 'I'm stopping on Day 7.'"
- **Reply if "Not yet":** "You have until Day 7. Not ready to tell anyone? Keeping it private for now is fine too. Tell one person when you have a free week behind you, if you want to."
- **Buttons after "Not yet":** Message my coach / Do it today / Skip it

**What the app saves:** the five snapshot numbers with the date, the support chips, the support person's first name, the chosen message, the kind of help wanted.

**Where it comes back:**

- Ongoing exercise 8 (Look back) in weeks 4, 8 and 12: the same five sliders, with "Day 3: [old] · Now: [new]" for each.
- Day 7, screen 7.7b (24-hour plan): [support name] is offered as a person to contact today.
- SOS screen, "Talk to someone now": a button "Message [support name]" opens the phone's own messages app with no text filled in. Shown only if the user ticks "Add to my SOS screen" on 7.7b.

## Day 4: My smoke-free home

**Name:** My smoke-free home

**Clinical basis:** Changing the space around you lowers cues and makes the first weeks easier. This is called "stimulus control" or "restructuring the environment" [Marlatt and Gordon 1985] [Michie et al. 2011]. A smoke-free home also protects the people you live with from second-hand smoke [WHO] [CDC].

**Goal:** map where smoking things are kept, at home and beyond: lighters, ashtrays, packs, vapes, pods, chargers, shisha and midwakh. Pick one place to clear today. Plan the rest for Day 7.

**Time:** 6 minutes (exercise 5 minutes, task card 1 minute).

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** after screen 4.3 (Video: The lost minutes), before 4.4 (Day 4 complete).

### 4.3b Where are your smoking things?

Screen type: Checklist

**Title:** Where are your smoking things?

**Body:** Tick every place where you keep cigarettes, lighters, ashtrays, a vape, pods, chargers, a shisha pipe or a midwakh. Add the shop where you buy them.

**Title for vape-only users:** Where are your vapes?

**Body for vape-only users:** Tick every place where you keep a vape, pods, liquid or a charger. Add the shop or the website where you buy them.

**Checklist for vape-only users:** Bedside table / Desk / Sofa / Car / Coat pockets / Bag / Bathroom / A spare in a drawer / The shop near me / A website or delivery app / Other (text box: "Write your own")

**Helper text for vape-only users, under "A website or delivery app":** Delete the saved basket and the app today. It takes one minute.

**Checklist:**

- My pockets or my bag
- Car
- Bedroom
- Kitchen or living room
- Balcony, garden or my smoking spot
- Work desk or locker
- A charger by my bed or desk
- A cupboard with my shisha or midwakh
- The shop on my way home
- Other (text box: "Write your own")

**Button:** Next

### 4.3c Pick one place for today

Screen type: Single-select from the ticked places

**Title:** Pick one place to clear today

**Body:** Start small. Pick the easiest place on your list.

**Helper text:** Move the smoking things from this place into one box, in one spot, away from where you relax. Throw away spare lighters and ashtrays.

**Button:** This one

**Reply if the user picks "The shop on my way home":** "Good pick. Plan a new way home for Day 7 and after, one without the shop. Write it down so you remember."

**Text field (shop only):** My new way home is...

### 4.3d What will go there instead?

Screen type: Multi-select chips

**Title:** What goes there instead?

**Body:** Put something in the empty spot. It helps your hands and mouth when a craving comes.

**Chips:** Sugar-free gum / Mints / A bottle of water / Crunchy snacks, like carrots or nuts / Something for my hands, like a stress ball / Toothpicks or cinnamon sticks / Nicotine replacement / Other

**Helper text, under "Nicotine replacement":** Ask a pharmacist which kind suits you, and when to start it.

**Button:** Add to my shopping list

**Reply after saving:** "Added. You'll find your list in the Tools tab under 'My shopping list'."

### Today in real life (shown on screen 4.4, under the message)

**Task title:** A break without nicotine

**Task text:** Today, take one of your normal breaks without nicotine. Step outside, breathe, drink some water. After 5 minutes, ask yourself: was it still a break? Then smoke or vape if you want to.

**Line for vapers:** For a vape, leave it at your desk or in another room for the 5 minutes. Notice what your hand reaches for.

**Line under the task text:** This is one short test, not a cut-down. The air, the pause and the quiet are yours. Today you check what the nicotine adds.

**Task text for users with the pregnancy flag (replaces the task text above):** Today, take one break the way you used to, with no nicotine. Step outside, breathe, drink some water. After 5 minutes, ask yourself: was it still a break?

**Dev note:** this task replaces "Clear one place" until screens 4.3b to 4.3d are built, because the old task text needed [place] from screen 4.3c. Clearing things away now sits in the Day 6 task. When 4.3b to 4.3d are built, the owner decides which task Day 4 shows.

**Line for users with the pregnancy flag (replaces the line under the task text):** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

**Safety note for the team:** the copy never asks the user to smoke less on Days 1 to 6, and never says "finish them" or "use them up". The 5-minute break is one short test, like the 10-minute wait. A user who wants to smoke or vape less, or to stop early, is never told to smoke more.

### Check-in on Day 5

**Task shown:** A break without nicotine

- **Reply if "Yes":** "You took a break with no nicotine. Was it still a break? The air, the pause and the quiet were all there. Those parts stay with you after Day 7. You give up nothing you need."
- **Reply if "Partly":** "A short try still tells you something. Next time, stay for the full 5 minutes. Watch what the break gives you on its own."
- **Reply if "Not yet":** "Try it today. Pick one normal break. Leave your cigarettes or your vape behind, and take 5 minutes with a glass of water."

**What the app saves:** the list of places (ticked items plus text), the place picked for today, the new route home (text), the shopping list chips, the done status.

**Where it comes back:**

- Day 4 calculator (screen 4.1): when there are 3 or more diary logs, show under Line 1: "Your diary this week: about [diary average] a day. Your guess on Day 0 was [uses per day]."
- Day 7, screen 7.7b: the list of places not yet cleared, as a checklist titled "Clear the rest".
- Tools tab: new row "My shopping list".
- Ongoing exercise 5 (Event planner): "What will I hold or chew?" is prefilled from this list.

## Day 5: My if-then plans

**Name:** My if-then plans

**Clinical basis:** Plans written as "If this happens, then I'll do this" help people act in the moment, when there's no time to think [Gollwitzer 1999] [Gollwitzer and Sheeran 2006]. Coping plans for high-risk moments are core to relapse prevention [Marlatt and Gordon 1985]. Most cravings pass within a few minutes, so delaying and keeping busy helps [NHS].

**Goal:** write one if-then plan for each top-3 trigger from Day 1, build one delay-and-distract plan for any craving, and add a plan for each worry from Day 2. Choose the plan for the first event on the calendar.

**Time:** 8 minutes (exercise 7 minutes, task card 1 minute).

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** after screen 5.3 (Quiz: three situations), before 5.4 (Day 5 complete).

### 5.3b If-then plans

Screen type: If-then builder, one screen for each top-3 trigger

**Title:** Plan for [trigger]

**Body:** On Day 1, this was one of your top 3. Let's build a plan for it.

**Line 1 (filled in, editable):** If [trigger] happens, [when chips], and I feel [feeling chips]...

**Line 2 label:** then I will...

**Option chips (tick one or two):**

- Breathe 4-7-8
- Drink a glass of cold water
- Chew gum or have a mint
- Step away for 5 minutes
- Eat a healthy snack
- Call or text someone
- Play my SOS script
- Go for a walk
- Keep my hands busy
- Say my line: [my no line]
- Other (text box: "Write your own")

**Button:** Save this plan

**Reply after the third plan:** "Three plans done. When a trigger hits, you already know your first step."

**Dev note:** suggested chips go first, based on the trigger. With coffee: "Drink a glass of cold water", "Chew gum or have a mint". After meals: "Go for a walk", "Chew gum or have a mint". Stress: "Breathe 4-7-8", "Call or text someone". Driving: "Chew gum or have a mint", "Play my SOS script". Drinking alcohol: "Say my line", "Step away for 5 minutes". Breaks with colleagues: "Go for a walk", "Say my line". Bored: "Keep my hands busy". "Breathe 4-7-8" opens screen 6.2, also before Day 6.

### 5.3c Delay, distract, and your worries

Screen type: One scrolling screen. Part 1 is a chip picker. Part 2 is an if-then builder, one compact row for each worry from Day 2 (up to 3).

**Title:** Your delay-and-distract plan

**Body:** A craving rises, peaks and fades. Most pass within a few minutes. This plan works for any craving, any time. [NHS]

**Plan line (fixed):** If a craving hits, then I wait 10 minutes. While I wait, I do one of these:

**Chips (pick up to 3):** Drink a glass of cold water / Chew gum or have a mint / Breathe 4-7-8 / Walk / Text someone / Play my SOS script / Do something with my hands / Brush my teeth

**Part 2 label:** Your worries, with a plan

**Part 2 body:** On Day 2, you named some worries. Here's a starting plan for each. Change any of them.

**Rows (filled in, editable):**

| Worry | Starting plan |
|:--|:--|
| Cravings | If a craving hits, then I follow my delay-and-distract plan. |
| Feeling snappy or on edge | If I feel snappy, then I tell the people near me it's withdrawal, and I take 5 minutes alone. |
| Sleep | If I'm awake for 20 minutes, then I get up and do something calm in low light. |
| Putting on weight | If I want to snack, then I pick fruit, carrots or sugar-free gum, and I go for a walk. |
| Stress with no break | If I need a break, then I step outside with a glass of water and breathe 4-7-8. |
| Feeling left out when friends smoke | If my friends go out to smoke, then I stay with the people inside, or take a short walk. |
| What to do with my hands | If my hands feel empty, then I hold a pen, a stress ball or a cold drink. |
| Feeling low or anxious | If I feel low for more than a few days, then I talk to my coach or a doctor. |
| Other | If [worry], then I... |

**Button:** Save

### 5.3d What's coming up?

Screen type: Multi-select chips plus a date picker

**Title:** What's coming up?

**Body:** Which of these are in the next 2 weeks?

**Chips:** A wedding / A majlis / A shisha night / Ramadan evenings / A party / A work event / A holiday or trip / A family visit / A hard date, like an anniversary / Nothing planned

**Date picker label (for each chip ticked):** When?

**Button:** Save

**Reply after saving:** "Saved. LastPuff reminds you the day before each one, with your plan ready."

### Today in real life (shown on screen 5.4, under the message)

**Task title:** Plan first

**Task text:** Today, when your top trigger comes, do one small thing first. Drink a glass of cold water, or take 3 slow breaths. Made an if-then plan? Use its "then" step. After it, smoke or vape if you still want to.

**Line for vapers:** For a vape, keep it out of your hand until your first step is done.

**Task text for users with the pregnancy flag (replaces the task text above):** Today, when your top trigger comes, do one small thing first. Drink a glass of cold water, or take 3 slow breaths. Made an if-then plan? Use its "then" step. Notice what happens to the urge.

**Line for users with the pregnancy flag (under the task text):** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

### Check-in on Day 6

**Task shown:** Plan first

- **Reply if "Yes":** "Your hands and your head learned a new first step. Did the urge change while you did it? You take the same step from Day 7."
- **Reply if "Partly":** "Half a step still counts as practice. Next time the trigger comes, finish your first step before anything else."
- **Reply if "Not yet":** "Try it today. Keep gum or water close for the moment your trigger comes."

**What the app saves:** up to 3 trigger plans (trigger, then-action chips, text), the delay-and-distract picks, up to 3 worry plans (text), upcoming events (type, date), the done status.

**Where it comes back:**

- Craving scripts: the screen line under "If the craving stays strong" shows the plan for the top trigger: "My plan: [trigger plan 1]".
- SOS screen, after "Still strong" the first time: before the breathing tool, show "Your plan for [trigger 1]: [trigger plan 1]." The second time, show "Wait 10 minutes. [distraction 1]."
- Push, the day before each event: full text "Tomorrow: [event]. Your plan is ready. Tap to look at it." Private text: "You have a reminder. Tap to see." It opens ongoing exercise 5 (Event planner), prefilled.
- Day 6, screen 6.4b: the trigger plans are added to the first free day plan at the trigger times.

## Day 6: My first free day

**Name:** My first free day

**Clinical basis:** Planning the hours of highest risk, step by step, is a core relapse prevention tool [Marlatt and Gordon 1985]. Sleep routines from CBT for insomnia help early sleep problems [Edinger et al. 2021 AASM]. Poor sleep is a normal, short-lived part of nicotine withdrawal [NHS].

**Goal:** plan the first smoke-free day (Day 8, or the rest of Day 7 if Day 7 is done in the morning) from waking up to bed, with the hardest moments marked. Then plan the wind-down with 4-7-8 breathing, and ride one practice wave.

**Time:** 8 minutes (exercise 7 minutes, task card 1 minute).

**Notes for the team:** Medical advisor to review before launch. Screens are numbered 6.4b, 6.4c and 6.4d because the main file uses 6.3b for its medicines card.

**Where it sits:** after screen 6.4 (Record your script), before 6.5 (Day 6 complete).

### 6.4b Your first free day

Screen type: Day planner (a list of time slots, one chip or text per slot)

**Title:** Your first free day

**Body:** The first day is the one most people worry about. Let's plan it now, while you feel calm. Fill in each slot.

**Slot times:** one slot at [wake-up time], then one slot every 2 hours until [bedtime]. Add a slot at [hardest time] and at the time of [trigger 1], if they are not there yet. A small wave icon marks the slots at [wake-up time], [hardest time] and the time of [trigger 1].

**Slot label:** [time]

**Chips in each slot:**

- Drink a glass of cold water
- Eat a proper meal
- Go for a walk
- Shower
- Chew gum or have a mint
- Call or see someone
- Keep my hands busy
- Breathe 4-7-8
- Play my SOS script
- Use my nicotine replacement or medicine
- Get ready for bed
- Other (text box: "Write your own")

**Line above the wave slots:** This is a tricky time. Fill it with something to keep your hands and mouth busy.

**Line above the first slot:** Your first one of the day used to come here. Plan something new for the first 10 minutes after you wake up.

**Button:** Next

**Dev note:** "Use my nicotine replacement or medicine" shows only when `medicines` is "I already use one" or "I'll ask about it", or when 7.0 Question 2 was "Yes". Prefill each wave slot at a trigger time with the Day 5 plan for the trigger, if there is one. Suggest "Drink a glass of cold water" in the first slot. Suggest "Get ready for bed" and "Breathe 4-7-8" in the last slot. If "Stress with no break" was ticked on 2.2e, add the tip "Plan two short breaks without a cigarette: a walk, water, fresh air."

### 6.4c Your wind-down

Screen type: Checklist

**Title:** Your wind-down

**Body:** Sleep is often patchy in the first weeks after stopping. It gets better. Pick the habits you'll use tomorrow night. [NHS]

**Checklist:**

- I get up at my usual time on Day 8, even after a bad night.
- Phone away 1 hour before bed.
- No coffee, tea or energy drinks after 2 pm.
- Half my usual coffee and tea in the first week.
- 4 rounds of 4-7-8 breathing in bed.
- If I'm awake for 20 minutes, I get up, sit somewhere dim, and come back when sleepy.

**Helper text, under "Half my usual coffee and tea":** After you stop smoking, your body clears caffeine more slowly. The same coffee feels stronger, and it keeps you awake. [Benowitz et al. 1989 BMJ] [Swanson et al. 1994]

**Dev note for vape-only users:** hide the item "Half my usual coffee and tea in the first week." and its helper text. The caffeine change comes from tobacco smoke, not from nicotine [Benowitz et al. 1989 BMJ]. It is not true for a user who only vapes.

**Buttons:** Try 4-7-8 now / Save my day

**Dev note:** "Try 4-7-8 now" opens screen 6.2 and comes back here.

**Reply after saving:** "Saved. Your plan is in the Tools tab, under 'My day plan'. On Day 7, it shows up on Home as your plan for today."

**Dev note:** the plan saved here replaces [my plan] in the Tools tab and in the craving scripts. [my plan] shows the slot at [hardest time].

### 6.4d A quick test run

Screen type: Timer, with a voice guide (urge surfing, short)

**Title:** A quick test run

**Body:** Close your eyes. Picture your hardest time of day. We'll ride one small wave together. 2 minutes.

**Button:** Start

**Voice-over (same for every user, about 2 minutes with pauses):**

Picture your hardest time of day. Where are you? (pause 3s)

Notice if there's a pull toward a cigarette or a vape. It's fine if there is. It's fine if there isn't. (pause 3s)

If there's a pull, find where it sits in your body. Your chest. Your mouth. Your hands. (pause 3s)

Breathe in slowly. (pause 2s) And out. (pause 2s)

Don't push the feeling away. Watch it, like a wave out at sea. (pause 5s)

Notice if it's rising, staying the same, or starting to fall. (pause 5s)

Now picture the slot in your plan for this time. You're doing it. Your hands are busy. (pause 5s)

Breathe in. (pause 2s) And out. (pause 2s)

Notice the pull now. (pause 3s)

Open your eyes when you're ready.

**On-screen line during the timer:** Watch it. Don't fight it.

**After the timer, slider:** How strong was the pull at its peak? (0 = none / 10 = the strongest)

**Second slider:** And now? (0 = none / 10 = the strongest)

**Reply:** "This is urge surfing. You rode it in your head. From Day 7, you ride it for real, with a plan."

### Today in real life (shown on screen 6.5, under the message)

**Task title:** Set up tomorrow

**Task text:** Get tomorrow ready. Buy gum, mints or a snack you like. Put a bottle of water where you smoke or vape most. Put your lighters, ashtrays and spares in one bag, ready to go tomorrow. Tell one person you trust the time of your hard hour, and ask them to message you then.

**Line for vapers:** For a vape, order nothing new. Delete the saved basket in the shop app today. It takes one minute.

**Line under the task text:** Don't buy a new pack, pod or disposable today. If you chose a last puff for Day 7, what you have is enough.

**Checklist on the task card:** Gum, mints or snacks / Water ready / Told one person my hard hour / My quit medicine is ready / Only one cigarette or one vape session kept for Day 7

**Dev note:** "My quit medicine is ready" shows only when `medicines` is "I already use one" or "I'll ask about it". "Only one cigarette or one vape session kept for Day 7" is hidden for users on the no-smoke version and for users with the pregnancy flag.

**Extra line for users sent to 0.4b:** Talked to your doctor or pharmacist? Follow their plan for Day 7, even if it's different from this one.

**Line for users with the pregnancy flag:** You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].

### Check-in on Day 7 (after the smoking diary, before screen 7.0)

**Task shown:** Set up tomorrow

- **Reply if "Yes":** "Today is set up. Gum and water are in place, and one person knows your hard hour. When the hard hour comes, you already know your first step."
- **Reply if "Partly":** "Finish the rest before your hardest time of day. The gum or mints matter most. They give your mouth and hands a job."
- **Reply if "Not yet":** "You have time today. Before your hardest time of day, get gum or mints and a bottle of water."

**What the app saves:** the day plan (time slot to activity), the wind-down checklist, the test run peak and after numbers, the set-up checklist.

**Where it comes back:**

- Home, Day 7 after the lesson and Day 8: a card "Today's plan" with the next slot: "[time]: [activity]".
- Push at each wave slot on Day 7 and Day 8: full text "Your hard hour is here. Your plan: [activity]." Private text: "You have a new message."
- Tools tab, "My day plan": shows this plan. The user edits it there.
- Ongoing exercise 2 (Sleep reset): starts from the wind-down checklist.

## Day 7: My first 24 hours

**Name:** My first 24 hours

**Clinical basis:** A written plan for the first day, linked to set times and people, makes it easier to follow [Gollwitzer 1999]. Smoking even a little in the first two weeks after the quit day strongly predicts going back to smoking [Kenford et al. 1994]. Quit medicines and support together give the best chance of stopping [Lindson et al. 2023 Cochrane] [NICE NG209].

**Goal:** a one-screen plan for the next 24 hours: who to contact, what to watch for, what smoking things are left, what to eat and drink, when to sleep, and what to do tomorrow morning in place of the first cigarette.

**Time:** 7 minutes (7.2b 1 minute, 24-hour plan 5 minutes, task card 1 minute). The doctor card adds 1 minute, counted in its own column of the time budget.

**Notes for the team:** Medical advisor to review before launch.

**Where it sits:** after screen 7.7 (Your first week), before 7.8 (Tonight). Screen 7.2b sits between 7.2 and 7.3.

### 7.2b Your words from Day 0

Screen type: Read card (one screen, large text)

**Body:**

On Day 0, you said stopping matters to you because:

"[importance reason]"

**Line under it, when "stopping gives me" has a top item:** And on Day 2, you said stopping gives you back: [top gain].

**Button:** Next

**Dev note:** hide this screen if both fields are empty.

### 7.7b Your next 24 hours

Screen type: Checklist and short fields on one scrolling screen

**Title:** Your next 24 hours

**Body:** Fill this in now. It takes 5 minutes. Then your first free day is planned.

**Section 1 label:** Who you'll contact today

**Field:** [support name] (filled in from Day 3, editable)

**Tick box:** Add [support name] to my SOS screen

**Field:** Emergency contact: [contact name] (if empty, button: Add an emergency contact)

**Section 2 label:** Clear the rest

**Checklist:** the places from Day 4 not yet cleared. Each has a tick box.

**Line under the checklist:** Throw away every lighter, ashtray and pack. Give away or throw out your shisha pipe and midwakh. Today.

**Line for vapers, under the checklist:** A vape has a battery, so it doesn't go in your home bin. Take your vape, pods and charger to a battery or e-waste bin, or to a shop which takes them back. Today.

**Section 3 label:** Look after your body

**Checklist:**

- Drink water through the day
- Gum, mints or snacks close by
- Eat proper meals today
- Less coffee and tea than usual
- Go to bed at my usual time

**Dev note for vape-only users:** hide "Less coffee and tea than usual". See the dev note on 6.4c.

**Section 4 label:** Your hard hour

**Line (filled in):** [hardest time]: [activity from the Day 6 plan]

**Section 5 label:** Tomorrow morning

**Field label:** One thing I'll do tomorrow morning in place of my first one

**Placeholder:** A glass of water, a shower, a walk, breakfast with my family...

**Section 6 label:** If I feel unwell

**Line (fixed):** Chest pain, trouble breathing or a fit: call [local emergency number] now. Thoughts of hurting yourself: tap SOS, then "I feel unwell". Cravings, a short temper, poor sleep, low mood, hunger and poor focus are normal. They aren't dangerous. They are strongest in the first week. For most people, they fade within a month. [NHS]

**Tick box:** I know where the "I feel unwell" button is (SOS, then "I feel unwell")

**Button:** Save my plan

**Reply after saving:** "Saved. Your 24-hour plan is on Home until tomorrow night. Your first free day is planned."

**Line for users who use a quit medicine:** Take your medicine exactly as your doctor or pharmacist said. Nicotine replacement works best at the full dose, every day. [NHS]

**Extra line for users sent to 0.4b:** Your doctor's advice comes first. Go to every check-up.

**Safety note for the team:** the "If I feel unwell" section is fixed text and is never hidden or shortened. The "I know where the button is" tick box is not required to save. "Line for users who use a quit medicine" shows when `medicines` is "I already use one" or 7.0 Question 2 was "Yes".

### Doctor card (shown after 7.7b)

The "When to see a doctor" card from the last section of this file shows here, with the Day 7 top line.

### Today in real life (shown on screen 7.8, under the body)

**Task title:** Live your first 24 hours

**Task text:** Today, clear out what is left. Packs, lighters and ashtrays go in the bin. Send one person you trust a quick message before your hard hour. If someone offers you one, say: "I don't smoke or vape." Tomorrow morning, do one new thing in place of your first one: a glass of water, a shower or a walk.

**Line for vapers:** A vape has a battery, so it doesn't go in your home bin. Take your vape, pods and charger to a battery or e-waste bin, or to a shop which takes them back. No time today? Give the bag to someone you trust until you do.

**Line under the task text:** A craving today is normal. It falls on its own. You don't have to smoke to end it.

### Check-in on Day 8 (first daily check-in, before Question 1)

**Task shown:** Your first 24 hours

- **Reply if "Yes":** "Your first 24 hours are behind you. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks. [NHS] The same steps work again today."
- **Reply if "Partly":** "You got through the day, and it counts. Which part was hardest? Plan one thing for it today."
- **Reply if "Not yet":** "Today is a new 24 hours. Pick one thing from the task and do it before lunch."

**Extra reply, if "Clear the rest" still has places not ticked:** "There are still smoking things in [place]. Throw them away today, or ask someone to take them."

**What the app saves:** the 24-hour plan (support name, SOS add tick, places cleared, body checklist, morning thing, unwell-button tick), the time saved.

**Where it comes back:**

- Home, Day 7 to Day 8 night: a "Your 24-hour plan" card with the next unticked item.
- SOS screen, "Talk to someone now": "Message [support name]", if the tick box was ticked.
- Day 8 morning script: the screen line under "What do I want from today?" shows "[morning thing]".
- Coach message, Day 7 evening: the coach sees a plan exists (not its contents) and adds: "I see you made a 24-hour plan. Nice work."

# Ongoing exercises

One exercise a week, weeks 2 to 12. Each shows as a card on Home: "This week: [exercise name] · [minutes] min". All 8 stay open in the Tools tab under "Exercises" once they've been shown. A user who has slipped in the last 7 days gets exercise 6 (Decision chain) first. Sleep reset also opens from the 3-bad-nights message, and stays in Tools from then on.

**Notes for the team:** Medical advisor to review before launch. This applies to all 8 ongoing exercises.

| Exercise | First shown | Repeats |
|:--|:--|:--|
| 1. Urge surfing | Week 2 (Day 8) | Any time, from Tools and SOS |
| 2. Sleep reset | Week 2 (Day 11) | Daily for 2 weeks, if switched on |
| 3. Thought check | Week 3 | Any time |
| 4. Good things plan | Week 4 | Every Sunday, if switched on |
| 5. Event planner | Week 5 | Day before each event |
| 6. Decision chain | Week 6, or after a slip | After every slip |
| 7. Problem solver | Week 8 | Any time |
| 8. Look back | Weeks 4, 8 and 12 | Weeks 4, 8 and 12 |

## Ongoing 1: Urge surfing

**Clinical basis:** Urge surfing teaches people to watch a craving rise and fall without acting on it. In smokers, it cut the number of cigarettes smoked [Bowen and Marlatt 2009]. It is a core skill of mindfulness-based relapse prevention [Bowen et al. 2014 MBRP].

**Goal:** a full guided practice with a real urge, or a remembered one.

**Time:** 6 minutes.

**Notes for the team:** Medical advisor to review before launch.

### O1.1 Start

Screen type: Read card

**Title:** Urge surfing

**Body:** Use this when you feel a craving now, or to practise with one you remember. You'll watch the urge like a wave. You won't fight it, and you won't give in to it.

**Buttons:** I have a craving now / Practise with a memory

### O1.2 Rate it

Screen type: Slider

**Title:** How strong is it?

**Slider ends:** 0 = none / 10 = the strongest

**Button:** Start the guide

### O1.3 The guide

Screen type: Timed voice guide (about 5 minutes). A soft wave line moves across the screen.

**On-screen line:** Watch it. Don't fight it.

**Voice-over (same for every user):**

Sit somewhere comfortable. Let your feet rest on the floor. (pause 3s)

If you're practising with a memory, bring back a time you wanted to smoke or vape. Where were you? Who was there? (pause 5s)

Now notice the urge. Where do you feel it in your body? Your mouth. Your throat. Your chest. Your stomach. Your hands. (pause 5s)

Pick the spot where it's strongest. Rest your attention there. (pause 5s)

Notice what it feels like. Is it warm or cool? Tight or loose? Still, or moving? (pause 5s)

You don't have to change it. Only watch it. (pause 5s)

Breathe in slowly. (pause 3s) And out. (pause 3s)

Picture the urge as a wave. Notice if it's rising. (pause 5s)

If it gets stronger, it's okay. Waves rise before they fall. Keep breathing. Stay on top of it. (pause 8s)

Breathe in. (pause 3s) And out. (pause 3s)

Notice the edges of the feeling. Has it changed shape? Has it moved? (pause 8s)

Thoughts will come. "I need one." "This won't stop." Notice them as thoughts. Let them go. (pause 8s)

Breathe in. (pause 3s) And out. (pause 3s)

Check the wave again. Is it at the top, or starting to fall? (pause 8s)

Stay with it a little longer. (pause 10s)

Every urge falls on its own in the end. You don't have to smoke to end it. (pause 3s)

When you're ready, open your eyes.

### O1.4 Rate it again

Screen type: Slider

**Title:** How strong is it now?

**Slider ends:** 0 = none / 10 = the strongest

**Reply (the first match wins):**

- After is 8 or more on the second try: opens "Talk to someone now" from the SOS screen.
- After is lower than before: "It went from [before] to [after]. You rode it. The urge fell on its own. You didn't have to smoke to end it."
- After is the same or higher: "Some waves take longer. A strong one doesn't mean you're failing. Let's do 4-7-8 breathing, then check again."

**Dev note:** the "same or higher" reply opens screen 6.2.

**Saves:** urge before, urge after, real or memory, date and time.

**Reappears:** SOS screen, as a third option after the script: "Surf it" (opens this guide). Ongoing exercise 8 shows "Waves ridden: [count]" and the average drop.

## Ongoing 2: Sleep reset

**Clinical basis:** CBT for insomnia uses a fixed wake time, getting out of bed when awake, and a sleep diary [Edinger et al. 2021 AASM]. Poor sleep is a normal part of nicotine withdrawal and improves in the weeks after stopping [NHS].

**Goal:** a two-week sleep diary and one fixed wake time.

**Time:** 5 minutes to set up, then 30 seconds a morning.

**Notes for the team:** Medical advisor to review before launch.

### O2.1 Set up

Screen type: Time picker plus checklist

**Title:** Sleep reset

**Body:** Sleep after stopping smoking is often patchy at first. It gets better. Two simple rules help most.

**Rule 1:** Get up at the same time every day, even after a bad night.

**Time picker label:** My wake-up time for the next 2 weeks

**Rule 2:** Bed is for sleep. If you're awake for about 20 minutes, get up. Sit somewhere dim. Go back when you feel sleepy.

**Checklist label:** Pick two more for your wind-down

**Checklist:** Phone away 1 hour before bed / No caffeine after 2 pm / Less coffee than when I smoked / 4 rounds of 4-7-8 breathing in bed / Dim lights after 9 pm / No naps longer than 20 minutes

**Dev note for vape-only users:** hide "Less coffee than when I smoked". See the dev note on 6.4c.

**Line for users who use a quit medicine:** Using a 24-hour nicotine patch and having strange dreams? Ask your pharmacist about taking it off at bedtime. On varenicline and sleeping badly? Tell your doctor or pharmacist. [NHS]

**Switch:** Ask me about my sleep each morning (On)

**Button:** Start my sleep reset

### O2.2 Morning sleep log

Screen type: Three quick fields (shown at the wake-up time, with the daily check-in)

**Title:** Last night

**Field 1 label:** About what time did you fall asleep?

**Field 2 label:** How many times did you wake up?

**Options:** 0 / 1 / 2 / 3 / 4 or more

**Slider label:** How rested do you feel?

**Slider ends:** 0 = exhausted / 10 = fully rested

**Button:** Save

**Reply:** "Saved. Night [night number] of 14."

### O2.3 Two-week result

Screen type: Read card with a simple bar chart (one bar per night, rested score)

**Title:** Your two weeks of sleep

**Body:** Your rested score went from [first 3 nights average] to [last 3 nights average].

**Reply if it went up:** "Your sleep is coming back. Keep the same wake time. It's doing the work."

**Reply if it did not go up:** "Sleep is still hard for you. Talk to a doctor about it. Poor sleep for more than 2 weeks has good treatments, and most don't need sleeping pills."

**Buttons:** Find a doctor / Keep going

**Safety note for the team:** never suggest sleeping pills or over-the-counter sleep aids. A doctor makes any medicine choice. "Line for users who use a quit medicine" shows when `medicines` is "I already use one".

**Saves:** wake time, wind-down picks, nightly sleep onset, wake-ups, rested score.

**Reappears:** daily check-in Question 2 is skipped on days the sleep log is filled in. A rested score of 3 or lower counts as a bad night for both sleep rules: the "3 bad nights in a row" message (sleep tips and this Sleep reset) and the "2 weeks of poor sleep" message (10 bad nights out of the last 14, sends the user to a doctor). Ongoing exercise 8 shows the sleep trend.

## Ongoing 3: Thought check

**Clinical basis:** Cognitive therapy for substance use finds "permission-giving thoughts" and checks them against facts [Beck et al. 1993].

**Goal:** catch one thought pushing toward a cigarette or a vape, check it, and write a truer one.

**Time:** 6 minutes.

**Notes for the team:** Medical advisor to review before launch.

### O3.1 Catch the thought

Screen type: Single-select chips plus text field

**Title:** Catch the thought

**Body:** Some thoughts give us permission to smoke. Which one has shown up lately?

**Chips:**

- "One won't hurt."
- "I deserve one after today."
- "I've done so well, I've earned one."
- "Nobody will know."
- "It's a wedding. Everyone smokes at weddings."
- "I'll stop again tomorrow."
- "One puff isn't smoking."
- [belief]
- Other (text box: "Write your own")

**Slider label:** How much do you believe it right now?

**Slider ends:** 0 = not at all / 10 = completely

**Button:** Next

### O3.2 Check it

Screen type: Three short text fields

**Title:** Check it

**Field 1 label:** What happened the last time I believed this?

**Field 2 label:** What would I tell a friend who said this?

**Field 3 label:** What does my diary or my day count say?

**Helper under field 3:** [day X] days free. [money saved] saved.

**Button:** Next

### O3.3 A truer thought

Screen type: Short text field plus slider

**Title:** A truer thought

**Body:** Write a thought which is fair and true. It doesn't have to be cheerful.

**Examples (tap to use):**

- "For me, one puff leads to the next pack."
- "I do deserve something. A good meal and rest."
- "My free days are worth more than one cigarette."
- "A wedding is better with fresh breath and a clear head."

**Field label:** My truer thought

**Slider label:** Now, how much do you believe the first thought?

**Button:** Save

**Reply:** "Saved. You went from [before] to [after]. A thought is only a thought. You checked this one, and you chose your answer."

**Saves:** thought, belief before, three answers, truer thought, belief after.

**Reappears:** the truer thought shows on the SOS screen under the player for 7 days: "Your truer thought: [truer thought]." Slip flow, screen 3: "Did one of these thoughts show up?" with the user's saved thoughts as chips.

## Ongoing 4: Good things plan

**Clinical basis:** Planning enjoyable and meaningful activities lifts mood and fills the time smoking used to take. This is called behavioural activation [Lejuez et al. 2011 BATD-R].

**Goal:** plan 3 good things for the coming week: one fun, one meaningful, one with people.

**Time:** 7 minutes.

**Notes for the team:** Medical advisor to review before launch.

### O4.1 What used to matter

Screen type: Multi-select chips

**Title:** What do you enjoy?

**Body:** Smoking breaks filled parts of your day. What do you enjoy, or used to, or want to try?

**Chips:** Walking / Running / Gym / Swimming / Cooking / Music / Reading / Films / Gaming / Gardening / Art or making things / Fixing things / Time with kids / Seeing friends / Faith or prayer / Volunteering / Learning something new / Sport / Being in nature / Other

**Button:** Next

### O4.2 Pick three

Screen type: Three slots, each with a day and time picker

**Title:** Three good things this week

**Slot 1 label:** Something fun

**Slot 2 label:** Something meaningful to me

**Slot 3 label:** Something with other people

**Helper text:** Keep them small. A 20-minute walk counts. Put at least one in your hardest time of day.

**Button:** Add to my week

**Reply:** "Added. We'll remind you an hour before each one."

### O4.3 After each one (shown the next morning)

Screen type: Two sliders

**Title:** [good thing]

**Slider 1 label:** How much did you enjoy it?

**Slider 2 label:** How much did it matter to you?

**Slider ends:** 0 = not at all / 10 = a lot

**Option:** I didn't do it

**Reply:** "Saved. Your best ones so far: [top 3 by score]."

**Reply after "I didn't do it":** "It's fine. Was it too big? Try a smaller version this week."

**Safety note for the team:** if the enjoyment scores stay at 2 or lower for 2 weeks in a row, show the doctor card with the line "Low mood lasting this long is worth talking to a doctor about."

**Saves:** interests, planned activities (title, type, day, time), enjoyment and meaning scores.

**Reappears:** chips "Start something from my good things list" in Day 5 worry plans and the day plan. Script 3 screen line "My plan" falls back to the top-scored good thing if no day plan is set.

## Ongoing 5: Event planner

**Clinical basis:** Rehearsing a coming high-risk event, with a plan for arriving, keeping your hands and mouth busy, saying no and leaving, lowers the risk of a slip [Marlatt and Gordon 1985]. First slips often happen around alcohol and other smokers [Shiffman et al. 1996].

**Goal:** a short plan for one coming event.

**Time:** 6 minutes.

**Notes for the team:** Medical advisor to review before launch.

### O5.1 The event

Screen type: Chips plus date picker

**Title:** Plan an event

**Chips:** Wedding / Majlis / Shisha night / Ramadan evening / Party / Work event / Holiday / Other

**Date picker label:** When?

**Slider label:** How risky does it feel?

**Slider ends:** 0 = easy / 10 = the hardest

**Button:** Next

**Line for "Ramadan evening":** If you fast, you already go all day without smoking in Ramadan. The hard moment is often right after Iftar. Plan the first 30 minutes after Iftar.

**Line for "Shisha night":** Shisha smoke carries nicotine and harmful chemicals, like cigarette smoke. A shared pipe counts as smoking. [WHO]

### O5.2 The plan

Screen type: Five short fields, each with suggestion chips

**Title:** Your plan for [event]

**Field 1 label:** What will I hold or chew? (chips from my shopping list)

**Field 2 label:** My line if someone offers: (filled in with [my no line], editable)

**Field 3 label:** Who there knows I don't smoke, or will I tell?

**Field 4 label:** Where will I sit or stand? (chips: Away from the smokers / Near the door / With a friend who doesn't smoke / Inside, away from the shisha / Other)

**Field 5 label:** When will I leave?

**Helper under field 1, for drinking alcohol at the event:** Drinking alcohol makes a slip more likely. Think about having less, or none, at this event. [Shiffman et al. 1996]

**Button:** Save my plan

**Reply:** "Saved. We'll show it the morning of [event]."

### O5.3 After the event (next morning)

Screen type: Quiz

**Question:** How did [event] go?

**Options:** Went to plan / Hard, but I didn't smoke / I smoked or vaped

**Reply if "Went to plan":** "You planned it and you did it. The same plan works for the next event."

**Buttons after "Went to plan":** Save this plan for next time / Done

**Reply if "Hard, but I didn't smoke":** "A real win. The hard ones teach you most. What helped?"

**Text field after "Hard, but I didn't smoke":** What helped? (button: Done)

**Reply if "I smoked or vaped":** opens the Slip flow.

**Saves:** event type, date, risk rating, the five plan fields, outcome, what helped.

**Reappears:** event reminder pushes. Saved plans in Tools. "What helped" answers appear as chips in future event plans.

## Ongoing 6: Decision chain

**Clinical basis:** A slip usually comes at the end of a chain of small choices which seemed harmless at the time. Spotting the chain shows where to step off next time. Treating a slip as a lesson, not a failure, lowers the chance of a full relapse [Marlatt and Gordon 1985].

**Goal:** trace the steps before a slip or a close call, and pick the earliest step to change.

**Time:** 7 minutes.

**Notes for the team:** Medical advisor to review before launch.

### O6.1 Start

Screen type: Read card with buttons

**Title:** Decision chain

**Body:** A cigarette rarely starts with the cigarette. It starts with small choices earlier in the day. Let's trace one.

**Buttons:** A slip / A close call

### O6.2 Build the chain

Screen type: Step builder (add up to 6 steps, newest at the bottom)

**Title:** What happened, step by step?

**Body:** Start with the puff, or the moment you nearly had one. Then go back one step at a time.

**Step label:** Before it...

**Placeholder examples:** I skipped lunch. / I went on the coffee break with the smokers. / I kept one lighter in the car. / I didn't reply to my buddy.

**Buttons:** Add a step / This is the start

### O6.3 Find the exit

Screen type: Tap to choose a step

**Title:** Where's the earliest change?

**Body:** Tap the earliest step where a different choice would have changed the end.

**Field label:** Next time, at this step, I will...

**Button:** Save

**Reply:** "Saved. Now you know where it starts. Next time, you choose differently, earlier, when it's easier."

**Dev note:** the saved line becomes a new if-then plan ("If [step], then [new choice]") and is added to the Day 5 plans list.

**Safety note for the team:** this exercise never shows in place of the Slip flow screens. It comes after them.

**Saves:** type (slip or close call), steps (ordered text), the chosen exit step, the new choice.

**Reappears:** Day 5 plans list, Tools tab, and the coach's view (with the user's OK).

## Ongoing 7: Problem solver

**Clinical basis:** Structured problem solving (name it, list options, choose, try, review) helps with the stress which often sits behind smoking [D'Zurilla and Goldfried 1971].

**Goal:** take one problem pushing the user toward a cigarette and make a small plan for it.

**Time:** 8 minutes.

**Notes for the team:** Medical advisor to review before launch.

### O7.1 Name it

Screen type: Chips plus text field

**Title:** What's bothering you?

**Chips:** Work / Money / A relationship / Family / Health / Loneliness / Boredom / Housing / Other

**Field label:** Say it in one sentence

**Placeholder:** The problem is...

**Button:** Next

### O7.2 List options

Screen type: List builder (up to 5)

**Title:** Every option, even silly ones

**Body:** Write anything which comes to mind. Don't judge them yet.

**Field label:** Option [n]

**Button:** Next

### O7.3 Score them

Screen type: One slider per option

**Title:** Which is most doable?

**Slider ends:** 0 = not doable / 10 = easy to do this week

**Button:** Next

### O7.4 First step

Screen type: Short text field plus date picker

**Title:** Your first step

**Body:** Your top option is "[top option]". What's the first small step?

**Field label:** My first step is...

**Date picker label:** When?

**Button:** Save

**Reply:** "Saved. We'll check in on [date]. Problems don't need solving in one go."

### O7.5 Review (on the chosen date)

Screen type: Quiz

**Question:** How did "[first step]" go?

**Options:** Done / Partly / Not yet

**Reply if "Done":** "Done. What's the next step?"

**Reply if "Partly":** "Good. What got in the way?"

**Text field after "Partly":** What got in the way?

**Reply if "Not yet":** "It's okay. Was the step too big? Make it smaller."

**Dev note:** each reply goes back to O7.4. "Partly" shows the text field first.

**Safety note for the team:** if the chip is "Money" or "Housing" and the text suggests a crisis (eviction, debt collectors), show a line with local help numbers. If the text mentions self-harm words, show the crisis card. This uses the same word list as the coach chat.

**Saves:** problem area, problem text, options with scores, first step, date, review result.

**Reappears:** coach view (with the user's OK). Slip flow, screen 3 adds "Something I'm stuck on: [problem]" as a chip.

## Ongoing 8: Look back

**Clinical basis:** Seeing your own progress in numbers keeps change going [Miller and Rollnick 2013]. Mood, anxiety and stress usually improve after stopping smoking [Taylor et al. 2021 Cochrane]. Low mood or worry lasting 2 weeks or more needs its own check by a doctor [NICE NG222].

**Goal:** repeat the Day 0 rulers and the Day 3 body check, then see the change.

**Time:** 5 minutes.

**Notes for the team:** Medical advisor to review before launch.

### O8.1 Rate again

Screen type: Sliders (the two rulers from Day 0, then the five from Day 3)

**Title:** Week [week number] look back

**Body:** Same questions as before. Answer for today.

**Button:** See my change

### O8.2 Your change

Screen type: Read card with a before-and-after table

**Title:** What's changed

| Line | Before | Now |
|:--|:--|:--|
| How much stopping matters | [Day 0 importance] | [now] |
| How sure I feel | [Day 0 confidence] | [now] |
| Sleep | [Day 3 sleep] | [now] |
| Energy | [Day 3 energy] | [now] |
| Mood | [Day 3 mood] | [now] |
| Worry | [Day 3 worry] | [now] |
| Breathing | [Day 3 breathing] | [now] |

**Line under the table:** [day X] days free · [money saved] saved · [waves ridden] waves ridden

**Field label:** What's the one change you're proudest of?

**Button:** Save

**Reply (most lines better):** "Look at this. This is what [day X] days did. Keep going."

**Reply (most lines the same or worse):** "Some changes take longer. Let's talk to someone about it."

**Buttons after this reply:** Message my coach / Find a doctor

**Safety rule (shown in week 4, 8 or 12 when Mood is 3 or lower, or Worry is 7 or higher):** show the doctor card with the top line "Low mood or worry weeks after stopping is worth checking with a doctor. It's common, and it's treatable."

**Saves:** both rulers and all five body scores with the date, the proudest change.

**Reappears:** the proudest change shows on the Progress tab: "Proudest change: [proudest change]". Week 12 shows all three look backs side by side.

# When to see a doctor

## The doctor card

Screen type: Read card (2 cards, swipe). Shown on Day 7 (after 7.7b), from the mood card, from screen 0.4b, and from the safety and ongoing rules. Always in Profile under "When to see a doctor".

**Notes for the team:** Medical advisor to review before launch.

**Top line in Profile:** Here's when to get extra help. It's good to know.

**Top line on Day 7:** You've stopped. Here's when to get extra help in the weeks ahead.

**Top line from screen 0.4b:** You told us something on the safety check. A doctor or pharmacist helps you pick the right quit medicine.

**Card 1 title:** When to see a doctor

**Card 1 body:**

Please book a doctor or pharmacist if any of these are true for you:

- You're pregnant, trying to get pregnant, or breastfeeding.
- You have heart disease, or had a heart attack or stroke in the last 3 months.
- You have a serious mental illness, like schizophrenia, bipolar disorder or severe depression. Stopping smoking changes how some medicines for these work.
- You've ever had a fit (seizure), or you have epilepsy. Tell your doctor before you start a quit medicine.
- You take medicine every day for a long-term condition. Your doctor checks the dose after you stop.
- You use other drugs, like cannabis. Tell your doctor about each one.
- You feel low, flat or hopeless most days, for 2 weeks or more.
- You feel worried, tense or on edge most days, for 2 weeks or more.
- You keep slipping, even with a plan.

**Line above the red box:** Chest pain or trouble breathing right now? Call [local emergency number].

**Red box at the bottom of card 1:** Thoughts of hurting yourself, or of being better off dead? Please talk to someone today.

**Button in the red box:** Get support now

**Dev note:** "Get support now" opens the crisis card.

**Card 2 title:** What to ask your doctor or pharmacist

**Card 2 body:**

You don't have to know the answers. Take this list with you.

- "Which quit medicine suits me?" Nicotine replacement (patch, gum, lozenge, spray), varenicline and cytisine all help. The best ones about double your chance of stopping. Your doctor or pharmacist decides which one is right for you.
- "Should I use a patch and a fast kind, like gum or spray, together?"
- "Is there a stop smoking service near me?"
- "Do any of my medicines need a new dose after I stop?"
- "My mood, worry or sleep isn't getting better. What helps?"

**Source tags for card 2:** [Lindson et al. 2023 Cochrane] [Lindson et al. 2019 Cochrane] [NICE NG209]

**Buttons:** Find a clinic near me / Save this list / Got it

**Reply after "Save this list":** "Saved to your Profile, under 'When to see a doctor'."

**Safety note for the team:** the card never tells a user to take a medicine. It names the medicines as questions to ask. Willpower alone is never shown as the only route. Varenicline needs care in people with a history of fits. Stopping smoking raises the blood level of some medicines, such as clozapine and olanzapine, so the doctor checks the dose. After a recent heart attack or stroke, a doctor picks the medicine. Nicotine replacement in pregnancy is used with a midwife's or doctor's advice. Varenicline and cytisine are not for use in pregnancy or breastfeeding. Cytisine is not licensed in every country. The doctor makes each call [NICE NG209] [BNF].

## The crisis card

Screen type: Emergency (calm colours, large text). Opens from the doctor card, from screen D.7, from the mood card, from the coach chat word list, from ongoing exercise 7 free text with the same word list, and from a row in the "I feel unwell" screen.

**Notes for the team:** Medical advisor to review before launch.

**Option on the "I feel unwell" screen:** I have thoughts of hurting myself or ending my life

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

**Dev note:** opening this card alerts the lead counsellor only if the user has agreed to coach support in Profile. The card itself never sends a message without the user tapping a button.

# Facts to check

For the medical advisor. Each claim below appears in this file with a source tag.

1. Logging each cigarette or vape session (self-monitoring) is a core method in support to stop smoking (smoking diary) [Michie et al. 2011].
2. Smoking does not lower stress overall. Nicotine eases the stress of withdrawal, and stress climbs back between cigarettes (smoking diary D.4, Day 3 check-in) [Parrott 1999].
3. People who stop smoking have less stress, anxiety and depression and better mood after a few weeks, compared with people who keep smoking (D.4, D.7, Day 3, ongoing 8) [Taylor et al. 2014 BMJ] [Taylor et al. 2021 Cochrane].
4. Testing a belief against real outcomes, and finding "permission-giving thoughts", are core methods in cognitive therapy for substance use (smoking diary, Day 2, ongoing 3) [Beck et al. 1993] [advisor to add a peer-reviewed source, Beck et al. 1993 is a textbook].
5. Importance and confidence rulers, "why not a lower number" and looking at the gains of change are motivational interviewing methods (Day 0, Day 2, ongoing 8) [Miller and Rollnick 2013] [Lindson et al. 2019 Cochrane MI] [NICE NG209].
6. Nicotine withdrawal is not dangerous. Cravings, irritability, poor sleep, low mood, hunger and poor focus are normal, peak in the first week (most in the first 3 days), and last about 3 to 4 weeks on average (notes, D.1, D.5, 2.2e, Day 1 task, 6.4c, 7.7b, Day 8 check-in, ongoing 2) [NHS].
7. Chest pain or trouble breathing needs a medical check soon, even when it passes. Pain which does not go away, or comes with sweating, sickness or pain spreading to the arm, neck, jaw or back, needs emergency help (D.5, 7.7b, doctor card) [NHS].
8. Each extra cigarette adds harm, and there is no safe level of smoking (D.6) [US Surgeon General 2014].
9. Mood often improves in the weeks after stopping, and low mood lasting more than 2 weeks should be checked (D.7, doctor card) [Taylor et al. 2021 Cochrane] [NICE NG222].
10. The best quit medicines (varenicline OR 2.33, cytisine OR 2.21, combination nicotine replacement OR 1.93) about double the chance of stopping. A single form of nicotine replacement or bupropion gives a smaller gain (OR about 1.4) (0.5e reply, doctor card) [Lindson et al. 2023 Cochrane].
11. Using a patch with a fast-acting nicotine replacement works better than one kind alone (doctor card) [Lindson et al. 2019 Cochrane].
12. High-risk situations (places, people, feelings, times) are the starting point of relapse prevention, and first slips often happen with stress, alcohol or other smokers nearby (Day 1, ongoing 5) [Marlatt and Gordon 1985] [Hendershot et al. 2011] [Shiffman et al. 1996].
13. Smoking with full attention, noticing each puff, weakens the pull of the habit (Day 2) [Brewer et al. 2011] [advisor to confirm the best source].
14. Support from people around you is linked to quitting (Day 3, Day 4 check-in) [Westmaas et al. 2010].
15. Changing the home to remove cues helps in early abstinence (Day 4) [Marlatt and Gordon 1985] [Michie et al. 2011].
16. Second-hand smoke harms the people you live with (Day 4) [WHO] [CDC].
17. If-then plans help people act on their goals in the moment (Day 5, Day 7) [Gollwitzer 1999] [Gollwitzer and Sheeran 2006].
18. Most cravings pass within a few minutes, so delaying and keeping busy helps (Day 5, Day 2 check-in) [NHS, "Understand your smoking triggers and cravings": "Cravings usually only last a few minutes"].
19. Coping plans for high-risk moments are core to relapse prevention (Day 5, Day 6, ongoing 5) [Marlatt and Gordon 1985] [Hendershot et al. 2011].
20. Fixed wake time, getting out of bed after about 20 minutes awake, and a sleep diary are parts of CBT for insomnia (Day 6, ongoing 2) [Edinger et al. 2021 AASM].
21. After stopping smoking, the body clears caffeine more slowly, so the same amount of coffee gives higher caffeine levels and a stronger effect. This is an effect of tobacco smoke, not nicotine, so it is hidden for vape-only users (6.4c, 7.7b, O2.1) [Benowitz et al. 1989 BMJ] [Swanson et al. 1994] [advisor to confirm for vape-only users].
22. Smoking even a little in the first two weeks after the quit day strongly predicts going back to smoking (Day 7) [Kenford et al. 1994].
23. Nicotine replacement works best at the full dose, used every day (7.7b) [NHS].
24. A 24-hour nicotine patch causes strange dreams in some people, and taking it off at bedtime helps. Varenicline causes sleep problems and abnormal dreams in some people (ongoing 2) [NHS].
25. Watching an urge rise and fall without acting on it (urge surfing) helps smokers, and is a core skill of mindfulness-based relapse prevention (Day 6 test run, ongoing 1) [Bowen and Marlatt 2009] [Bowen et al. 2014 MBRP].
26. Planning enjoyable and meaningful activities lifts mood (ongoing 4) [Lejuez et al. 2011 BATD-R].
27. Shisha smoke carries nicotine and harmful chemicals like cigarette smoke (ongoing 5) [WHO].
28. A slip often follows a chain of small choices which seemed harmless, and seeing a slip as a lesson lowers the chance of full relapse (ongoing 6) [Marlatt and Gordon 1985] [Hendershot et al. 2011].
29. Structured problem solving helps with stress (ongoing 7) [D'Zurilla and Goldfried 1971].
30. Stopping smoking changes how some medicines work, such as clozapine and olanzapine, so doses need a check (D.1 extra line for 0.4b users, doctor card) [NICE NG209] [BNF].
31. Varenicline needs care in people with a history of fits (doctor card) [BNF].
32. After a recent heart attack or stroke, a doctor picks the quit medicine (doctor card) [NICE NG209] [BNF].
33. Nicotine replacement in pregnancy is an option with a midwife's or doctor's advice, stopping smoking is the best step in pregnancy, and varenicline and cytisine are not used in pregnancy or breastfeeding (pregnancy lines, doctor card team note) [NHS] [NICE NG209] [BNF].
34. Doctor card criteria: pregnancy or breastfeeding, heart disease or a recent heart attack or stroke, serious mental illness, fits or epilepsy, daily medicines, other drug use, low mood or worry for 2 weeks or more, repeated slips (doctor card) [NICE NG209] [NICE NG222] [advisor to confirm the 2-week cut-offs].
35. Cytisine is not licensed in every country (doctor card team note) [advisor to confirm for each launch country].
36. A vape has a battery and does not go in a home bin. It goes to a battery or e-waste bin, or back to a shop (Day 7 task, 7.7b) [advisor and owner to confirm the rule for each launch country].
