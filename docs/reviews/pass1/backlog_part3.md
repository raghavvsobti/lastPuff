# Pass 1 backlog: part 3

Copy for features the app does not have yet. Nothing here is wired. Each block says what it needs.

## 1. Two trigger scripts for people who vape

Needs: the Script 6 list in code is fixed at six. Add these as items 7 and 8, shown first for users who ticked vapes on 0.1b. Same rules as the other trigger scripts: 30 to 45 seconds, same words for every user.

### At my desk

I'm at my desk. My hand went to where my vape used to sit. (pause)

My hand learned this move. It made it all day long. (pause)

If the pull comes, then I pick up my water and take three slow sips. If it stays, then I stand up and walk for 2 minutes. (pause)

The craving rises. It peaks. It falls on its own. (pause)

The work is still here. I don't smoke or vape.

### In bed

I'm in bed. This is where I took my first puff of the day, and my last. (pause)

My bed is for sleep now. My hands are empty, and this is fine. (pause)

If the pull comes, then I breathe 4-7-8, four times. If I'm still awake in 20 minutes, then I get up and sit somewhere dim until I feel sleepy. (pause)

I went whole nights without a puff, long before I stopped. Nights were never the problem. (pause)

Good night. I don't smoke or vape.

## 2. Slip flow additions

Needs: one new screen, one new question, one new button, one new placeholder.

**New question after Slip 1 (vaper T5):**

- **Question:** What did you use?
- **Options:** A vape / A cigarette / Both
- **Reply if a vape-only user picks "A cigarette" or "Both":** "This is the slip to stop fastest. Smoke is far more harmful than a vape [NHS]. Get the pack out of your home now. Then tap 'Message my coach' or 'Ask about quit medicines'."

**New screen between Slip 2 and Slip 3 (psychologist T13):**

- **Title:** Did it deliver?
- **Question:** Before you smoked or vaped, what did the craving promise?
- **Chips:** Calm / A lift / A break / To fit in / A reward / Nothing, it was habit
- **Question 2:** Did you get it?
- **Options:** Yes / For a few minutes / No
- **Reply if "For a few minutes" or "No":** "This is your own proof. The promise was bigger than the puff. We keep this note for the next time a craving talks."
- **Reply if "Yes":** "Notice how long it lasted, and how you feel now. We keep this note for you."
- **SOS line for 14 days:** Last time, the craving promised [promise]. You said: [result].

**Slip 4, extra line (smoker T9), needs `[slip count]`:** [slip count] slip. Your new run starts now.

**Slip 5, new first buttons (smoker T10, psychologist T14):**

- **Buttons under "Line above the buttons":** I got rid of it / I have none
- **Reply:** "This is the step which matters most today."
- **New button:** Sign my promise again
- **Reply after signing:** "Signed on [date] at [time]. You slipped once, and you started again. Your new run starts now."

**Rule (psychiatrist A16):** hide lie 2 (the Kenford figure) from the Tools deck for 7 days after a logged slip.

## 3. SOS screen

**Second fixed button under "I feel unwell" (psychiatrist S12):** I need to talk to someone now. Opens the crisis card.

**Urge rating before and after (psychologist E3):**

- **Question before the script:** How strong is the craving now?
- **Slider ends:** 0 = none / 10 = the strongest
- **Question after the script:** And now?
- **Reply when lower:** "It went from [before] to [after]. You did not smoke or vape, and it fell. This is craving [count] you have ridden."
- **Reply when the same or higher:** "Some waves take longer. Let's breathe together."
- **Progress card title:** Cravings ridden
- **Progress card line:** [fell count] out of [count] fell without a puff.
- **Push, before trigger time, once the data exists (smoker T33):** Your hard time is close. Last time, your urge fell from [before] to [after].

**Personal lie line (psychologist T19):** Your craving's favourite lie: [lie]. The truth: [truth].

**Before Day 7 (non-smoker gap 6):** SOS opens "I feel unwell" and the breathing tool only. Script 1 says "I don't smoke or vape", which is not true before Day 7.

## 4. Mood check after the stop (psychiatrist S10)

Needs: repeat of the two mood questions on Day 14 and Day 28, and a rule on the daily check-in.

- **Intro:** Two quick mood questions. You answered them on Day 0. Let's see how you are now.
- **Mood card top lines after the stop:** Low mood in the first weeks is often withdrawal. For most people, it lifts [NHS]. Low mood on most days for 2 weeks needs a doctor. Had depression before? See your doctor this week. Don't wait.
- **Rule:** "Hard" on 5 of the last 7 check-ins opens the mood questions.
- **Check-in from day 30 (psychologist T16):** ask Question 4 once a week.
- **Weekly check-in extra (psychologist E10):** What is better today? One word is fine.

## 5. Timeline for vape-only users

Needs: a second card set, an "ever smoked" flag and a last-cigarette date. The 12 rows in the copy are fixed, so these cards wait. Only cards with a checked source are listed. The vaper review proposed more cards with [Benowitz 2009] or no source: those need the advisor first.

| When | Text on the card | Source |
|---|---|---|
| 1 week | Withdrawal signs are the same for vaping: cravings, a short temper, low mood, poor focus, hunger and poor sleep. They pass. | [NHS] |
| 9 months | About 270 days free. [money saved] saved. | (no health claim) |
| 1 year | One year free. [money saved] saved. | (no health claim) |

- **Heading for users who switched from cigarettes:** Your body since your last cigarette
- **Intro for them:** You stopped smoking in [last cigarette month and year]. These wins are yours already. Stopping the vape keeps them safe.
- **Line for heated tobacco users:** These numbers come from studies of cigarettes. Heated tobacco is newer, so nobody has the same numbers for it yet [WHO 2023]. Advisor to confirm.
- **Timeline label before Day 7 (smoker T37):** 20 minutes after your last puff
- **Timeline label on Day 7, first hour:** In [minutes] minutes

## 6. Emergency and crisis

- **Entry screen, extra sign (psychiatrist S13):** Swelling of your lips, tongue or throat. Source [BNF] is not checked. Advisor first.
- **Crisis card (psychiatrist S12), owned by exercises.md, must change in both files together:** hide "Call my emergency contact" when no contact is saved. Add "Text or chat instead" where the country has such a service. Add "Opening this page tells nobody. You choose who to call." when no alert is sent.
- **Emergency number outside launch countries (psychiatrist S14):** the owner chose 998 as the default. The psychiatrist asks to reopen this: "Call your local emergency number now", with the phone's own emergency dialler. For the advisor and the owner.

## 7. Supporter and sharing

- **Milestone sharing by choice (non-smoker S4):** Tell [support name] when I reach Day 1, Day 7 and Day 30. Off by default.

## 8. For the owner, not copy

- Coach, stories, groups and the lead counsellor need real people at launch, or the rows stay hidden (facts item 83).
- The Final Script last line "Today I threw it all away" does not fit a vape taken to an e-waste point. Change it with the 7.5 video in one go.
- The Day 3 badge name "I choose my body" reads oddly to an outsider. "I choose my health" is the proposed name. It appears on Day 3 screens too.
