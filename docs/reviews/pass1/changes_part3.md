# Pass 1 changes: part 3 (App tabs and SOS, After Day 7, scripts, pushes, badges, emergency, facts)

File edited: `content/_parts/part3_after.md`. No heading, screen ID, table column, row, placeholder name, "(pause)" marker or "> Screen:" line was removed or renamed. Counts checked against `content/full_scripts.md`: 95 old headings all present, 177 table rows, 44 Screen lines, 143 "(pause)" and 14 "(pause 3s)", all unchanged.

## (a) Structural changes to wire

New fields (11). Each is a new `**Label:**` line.

| # | Where | Exact label | Notes for the engineer |
|---|---|---|---|
| 1 | Home, Days 0 to 7, under the day table | `**Day title for vape-only users (Day 1):**` | "Why do I vape?" Must match part 1 if part 1 adds its own vape title. Drop if not wired. |
| 2 | Same place | `**Day line for vape-only users (Day 3):**` | Only use if Day 3 has a vape cut. |
| 3 | Progress tab, Block 4 | `**Label for vape-only users:**` | Replaces "cigarettes and vapes not used". |
| 4 | Body healing timeline, under the table | `**Line for vape-only users (shown above the list):**` | Shown above the cards. Recommended with it: hide the 8 hours, 48 hours, 1 year, 5 years, 10 years and 15 years cards for vape-only users who never smoked. The line is honest on its own if the cards stay. |
| 5 | Slip 1, under Body | `**Line for users with a quit medicine:**` | Show when the user has a quit medicine set, or always if not tracked. |
| 6 | Slip 1, under Body | `**Line for users who vape:**` | Show when vapes are ticked on 0.1b. |
| 7 | Slip 5, above Buttons | `**Line above the buttons:**` | "Get rid of what is left." Button count stays 5. |
| 8 | Emergency entry, under Buttons | `**Line under the buttons:**` | Points at the crisis button. |
| 9 | Emergency entry, under Buttons | `**Link under the buttons:**` | "I feel unwell in another way". Opens "Not an emergency, but unwell". The three buttons stay. |
| 10 | Emergency screen copy | `**What to tell them, for vape-only users:**` | Says "I stopped vaping on". |
| 11 | Emergency screen copy | `**Why this matters, for vape-only users who never smoked:**` | Drops the smoking heart and stroke sentence. |

Logic and wording changes which touch code:

1. **Daily check-in, Question 4 is flipped.** New text: "Still free of smoking and vaping since your last check-in?" Options: "Yes, still free / No, I had some". The slip flow now opens on the SECOND option. The reply rule line reads "Question 4 = No, I had some". `src/content/after.ts` `checkIn.questions[3]` and the check-in logic need the flip.
2. **Slip 4 Big lines swapped in emphasis.** Big line 1 is now "Free days so far: [total free days]". Big line 2 is now "Your new run starts now." "Days free: 0" is gone from the screen. Both fields remain. `slip.counts.big1` and `big2`.
3. **Emergency entry, third button label** is now "I have thoughts of hurting myself or ending my life". Screen text now lists the stroke signs.
4. **"I feel unwell" row line** (Tools and Profile) and the **check-in link** now read "Chest pain, trouble breathing, or thoughts of hurting yourself? Tap here." This makes the crisis route visible from three places.
5. **Timeline "In [hours] hours"**: copy unchanged. A dev note says the code prints "In 1 hour" for the singular.
6. **Timeline 1-year card source** changed from [US Surgeon General 1990] to [NHS]. The 72-hour card is longer (4 sentences). Check the card height.
7. **New placeholder use, no new placeholder names:** `[my plan]` now appears in the Home hard-time card and in "Before trigger time" pushes 2 and 3. Cap the plan text at 40 characters in pushes so the push stays under 90. `[local crisis line]` now appears in the coach out-of-hours auto reply. `[local emergency number]` now appears in the coach card small print (was "tap SOS").
8. **Scripts re-recorded.** Script 1 Version A and the first part of the Final Script changed (lines 1 to 4 and line 6). Any Day 6 user recording made with the old words is out of date. All other versions changed too: the app voice audio for Scripts 1 to 6 and the Final Script needs a new render. Script 1 Version D: the "A month ago" line is replaced by the "one is safe now" line, so the pause count is the same. Version E has a third if-then. Check the length of D and E after render.
9. **Home day lines, pushes and the Day 2 badge no longer say "five" or "5 beliefs"**, so they stay true if part 1 adds a sixth myth.
10. **Script 5 on-screen note** has one more sentence ("Using a patch, gum or a tablet? Keep using it.").
11. **Facts list:** items 4, 9, 19, 33, 41, 58, 60 and 63 have a "Pass 1:" note. New items 75 to 83 are appended. A new section "## New facts from pass 1 (to merge)" is at the very end for the other parts.

## (b) New or changed health facts

| Fact | Tag | Where | Status |
|---|---|---|---|
| After 1 year, heart attack risk is about half a smoker's (was "heart disease", 1990 source) | [NHS] | Timeline 1-year card | Checked on the NHS Better Health benefits page, 17 Dec 2026 |
| Breathing often feels easier and energy often goes up at 72 hours (hedged) | [NHS] | Timeline 72-hour card | Current NHS page says "within days or weeks". Timed step needs the exact page. Facts item 33 |
| Day 3 is often the hardest, withdrawal often at its worst around day 3 | [NHS] | 72-hour card, Day 3 milestone, Day 3 push, Day 3 milestone badge | Hedged with "often". No peak day on the NHS page read. Advisor to confirm. Facts item 9 |
| Some people cough more for a short time as the lungs clear | [NHS] | 72-hour card, "Not an emergency" | Checked on NHS "What to expect when you quit smoking" |
| Vapour has no carbon monoxide. Vaping is far less harmful than smoking, and newer | [NHS] | Timeline line for vape-only users | Checked on NHS "Vaping to quit smoking" |
| Stopping a vape brings the same withdrawal signs | [NHS] | Timeline line for vape-only users | Checked on NHS "How to quit vaping". No length given, so none claimed |
| Never swap back to cigarettes. Going back to a vape is much better than going back to smoking | [NHS] | Slip 1 line for users who vape | Checked on NHS "How to quit vaping" |
| Safe to stay on nicotine replacement after a slip. It helps you get back on track | [NCI] | Slip 1 line, Script 5 note | Checked on smokefree.gov. Tablets not covered by the source |
| On a quit tablet and feeling low, angry or anxious: call a doctor today | [NHS] | "Not an emergency" | Checked on the NHS varenicline side effects page |
| Stroke signs: drooping face, weak arm, slurred speech | [NHS] | "I feel unwell" entry screen (new place) | Checked on the NHS stroke symptoms page |
| Withdrawal is worst in the first week (shared wording) | [NHS] | 1-week card, Day 7 milestone, WhatsApp Day 7 shout-out | Existing fact 9 |
| Nicotine replacement eases cravings and withdrawal | [NHS] | Coach Day 6 message | Existing fact 15 |
| Up to 3 times more likely to stop with medicine and a service, now worded "people who smoke" | [NHS] | Coach reply "Many attempts to stop" | Existing fact 19 |

Removed claims: "Each one you ride makes the next one smaller", "Cravings are rare these days", "My breathing is getting easier. My taste and smell are coming back" (all scripts), "My body healed" for every free day (slip), "Your body healed a little more last night" (push), "clean air" and "clear lungs" lines, "The car smells fresh", "A few minutes of calm", "It will quiet this craving for a while", "Nicotine used to be my way through this hour".

## (c) Findings not applied, one line each

- Vaper T7 and T12, "free of nicotine" identity: decision table says "I don't smoke or vape".
- Psychologist T4, "My body started to heal 20 minutes after my last puff": the coordinator fixed the Script 1A line as "My body gets better every day. I give up nothing I need."
- Psychologist T30, split the three-action if-then in Script 1A: the if-then line is fixed as unchanged.
- Final Script last line "Today I threw it all away": left as is, since the 7.5 video uses the same words. A vape goes to an e-waste point, so part 2 or the video owner should check this line.
- Smoker T9 "[slip count] slip" line: needs a new placeholder. Backlog.
- Smoker T10 and psychologist T14, a new "I threw the rest away" button and "Sign my promise again": option count is fixed. The instruction is in as a line. Buttons in backlog.
- Vaper T5 "What did you use?" question, psychologist T13 "Did it deliver?" screen, E3 urge slider, T19 personal lies on SOS: new screens and data. Backlog.
- Psychiatrist S10, repeat mood questions on Day 14 and Day 28: unbuilt feature. Backlog. The coach Day 14 message now asks about mood.
- Psychiatrist S12, second SOS button "I need to talk to someone now": new fixed button. Backlog. Crisis route made visible through the row line, the check-in link and the entry screen.
- Psychiatrist S12 crisis card fixes: the card must match exercises.md word for word, and I do not own that file. Backlog.
- Psychiatrist S13, swelling of lips, tongue or throat: source marked unverified. Left out. Fourth button not added (three buttons fixed). A link covers "unwell in another way".
- Psychiatrist S14, no 998 outside the UAE: owner decision already made (998 default). Logged in backlog for the advisor.
- Psychiatrist A16, hide lie 2 after a slip: code rule on a part 1 screen. Backlog.
- Smoker T33 "Last time, your urge fell from [before] to [after]": needs data not collected. Used [my plan] in its place.
- Smoker T37, timeline label before Day 7: needs new labels and logic. Backlog.
- Non-smoker T38, rename the Day 3 badge "I choose my health": the badge name appears on part 1 screens. Not changed here.
- Non-smoker T39, hide coach, stories and groups until staff exist: an owner and engineering call. No new promise added. Three promises made smaller (report reply, mentor reply, coach Day 7). Listed as facts item 83.
- Non-smoker T26, drop "a fit" everywhere: dropped from the row line, check-in link and coach auto reply. Kept on the entry screen and Emergency screen per the decision table.
- Vaper section 3a, a full vape card set for the timeline: the 12 rows are fixed. Card texts in backlog. Several proposed cards cite [Benowitz 2009] or have no source.
- Vaper T24, vape titles for Days 4 and 5: made the lines true for everyone in place of a variant.
- Psychologist T16, ask Question 4 weekly from day 30: logic change. Backlog.
- Smoker T29 "[years] years of nights": new placeholder. Used "long before I stopped" in place of it.
- Psychiatrist P3 identity write-in, P5 own-data card: new screens in other parts.

## Praise trimmed in this part

"Well done" 5 to 0. "Nice work" 2 to 0. "Thank you for being honest" and "Thanks for being honest" 4 to 0. "Great." (mentor reply) 1 to 0. "Huge" 2 to 0. "Proud of you" 1 to 0. "Good plan" and "Good." in slip replies removed.
