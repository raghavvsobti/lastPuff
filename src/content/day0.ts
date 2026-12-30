/**
 * Day 0 copy. Every string is copied word for word from
 * content/full_scripts.md, section "Day 0". Do not edit here without
 * editing the approved copy first (see docs/CONTENT.md).
 */

export const ageCheck = {
  title: 'How old are you?',
  field: 'Date of birth (day / month / year)',
  button: 'Next',
  underAgeReply:
    'Sorry, LastPuff is for adults 18 and over. Worried about smoking or vaping? You are not in trouble. Please talk to a doctor, a pharmacist, a school nurse or an adult you trust. They have help for people your age.',
  underAgeButton: 'Close',
} as const;

export const dataConsent = {
  title: 'Your data stays private',
  intro: "You'll tell us about your smoking, your vaping and your health. We treat this as health data.",
  bullets: [
    'We save it to your account, keep it safe and never sell it.',
    'Only you see your answers.',
    'Your coach sees your chats with them, and nothing else.',
    'Delete everything at any time, in Profile.',
  ],
  playLocalBullets: [
    'Your answers and progress are saved on this device, not synced to an account.',
    'You choose whether to open external links or share information through another app.',
    'Delete your local app data at any time, in Profile.',
  ],
  link: 'Read our privacy policy',
  tick: 'I agree to LastPuff using my answers to give me help.',
  button: 'I agree',
} as const;

/** 0.0c Save your progress (Google sign-in). */
export const signIn = {
  title: 'Save your progress',
  body: 'Sign in with Google. Your progress stays safe if you lose your phone or get a new one.',
  button: 'Continue with Google',
  busy: 'Signing you in…',
  error: "We couldn't sign you in. Check your internet and try again.",
  smallPrint: 'We use your Google account only to sign you in and save your data. We never post anything.',
} as const;

export const welcome = {
  title: 'Welcome to LastPuff',
  body: [
    'You want to stop smoking or vaping. You are in the right place.',
    'Here is how this works. You do one short lesson a day for 7 days. Each lesson takes 10 to 20 minutes.',
    'You do not have to stop today. Why wait until Day 7? You use 6 days to check the facts and set up your tools. Then you stop with a plan, not on a whim. Until then, smoke or vape as you do now. No need to smoke more, either.',
    'Want to stop sooner? Do it. Stop today and keep doing one lesson a day. The lessons help you stay stopped.',
    "Don't take our word for anything. Each day, we look at one thing people believe about nicotine. Then you check it against your own next cigarette or vape.",
    "On Day 7, you have one last cigarette or one last vape. From then on, you don't smoke or vape. And you give up nothing you need.",
    'Next, we ask about your health. Some people are safest stopping today, not on Day 7. This includes people who are pregnant, trying to get pregnant or breastfeeding, and people with a heart problem. We help you plan it.',
    'First, a few quick questions.',
  ],
  smallPrint: 'LastPuff does not replace a doctor.',
  button: "Let's start",
} as const;

/** 0.1b What do you use? Option order matches PRODUCTS in logic/smoking.ts. */
export const products = {
  title: 'What do you use?',
  question: 'Which of these do you use now? Tick all which fit.',
  options: [
    'Cigarettes',
    'Vapes or e-cigarettes',
    'Heated tobacco (like IQOS)',
    'Shisha',
    'Midwakh or dokha',
    'Rolling tobacco or cigars',
    'None of these',
  ],
  helper: 'Use more than one? Tick them all. On Day 7, you stop all of them.',
  button: 'Next',
  noneReply:
    "You don't smoke or vape right now. LastPuff is built for people who want to stop. Are you here for someone you care about? Send them LastPuff with the button below. Then be patient and kind. People stop when they feel ready, and a friend who does not nag makes it easier. Did you stop a short time ago? Go back and tick what you used. The lessons and the craving tools open for you.",
  noneButton: 'Share LastPuff',
} as const;

/** 0.1c Before you vaped (vape-only users). Option order: switched, never, both. */
export const beforeVaped = {
  title: 'Before you vaped',
  question: 'Did you smoke before you vaped?',
  options: ['Yes, I switched', 'No, I never smoked', 'I still smoke now and then'],
  replies: [
    "You already stopped smoking. A vape is far less harmful than a cigarette [NHS]. This week is the next step. The NHS says: only stop vaping when you feel sure you won't smoke [NHS]. One rule for the hard days: never go back to cigarettes to get off the vape. Going back to a vape is much better than starting to smoke again [NHS].",
    "Then this week is about one thing: the pull of nicotine. The NHS says people who don't smoke should never vape [NHS]. This week takes you back to where you started.",
    'Then you use both, and we tick Cigarettes for you. On Day 7, you stop both.',
  ],
  button: 'Next',
} as const;

/** 0.2 Your smoking. Options are in score order 0 to 3 (Heaviness of Smoking Index). */
export const smoking = {
  intro:
    'Three quick questions. Doctors use the first two to see how strong the pull of nicotine is [Heatherton 1989]. There are no wrong answers. Only you see this.',
  questions: [
    {
      text: 'How soon after you wake up do you have your first cigarette, vape or other nicotine?',
      options: ['After 60 minutes', '31 to 60 minutes', '6 to 30 minutes', 'Within 5 minutes'],
    },
    {
      text: 'How many times a day do you smoke or vape?',
      helper:
        'Count each cigarette as one. For a vape, count each time you pick it up for a few puffs. For shisha, count each session as one.',
      options: ['10 or fewer', '11 to 20', '21 to 30', '31 or more'],
    },
    {
      text: 'How many times have you tried to stop before?',
      options: ['Never', 'Once', '2 to 4 times', '5 or more'],
    },
  ],
  bandReplies: {
    low: 'Your answers point to a lighter pull from nicotine. Stopping is still hard for many people with a light pull. A quit medicine helps you too [NICE NG209]. We show you the options in a moment.',
    medium:
      'Your body is used to nicotine. So expect cravings in the first weeks. They pass. A quit medicine makes them easier to handle [Cochrane 2023]. We show you the options in a moment.',
    high: 'Your answers show a strong pull toward nicotine. This is not a judgement. It tells us your body is used to a lot of nicotine. For you, a quit medicine matters most. The best ones about double your chance of stopping for good [Cochrane 2023]. A strong pull does not mean you fail. People with a pull like yours stop for good every day. We show you the options in a moment.',
  },
  triedBeforeLine:
    'You have tried before. So you know more than a first-timer. Here is a fact most people never hear. Of 100 people who stop with no help, only 3 to 5 are still stopped 6 to 12 months later [Hughes 2004]. A try with no help is the hard road. It says nothing bad about you. And here is the other half. In the US, nearly 2 in 3 adults who ever smoked have stopped [CDC]. This time you have a plan, tools and the choice of a quit medicine.',
  within5Line:
    'You reach for nicotine within 5 minutes of waking. Doctors read this one answer as a sign of a strong pull [Heatherton 1989]. It is not a judgement. The night is your longest gap without nicotine, so the pull is strongest when you wake. A quit medicine helps most with this. Please ask about one this week.',
  button: 'Next',
} as const;

export const safetyCheck = {
  intro:
    'Now 6 yes or no questions. Stopping is the best step for your health. A few people need a doctor or pharmacist to check a medicine or a plan first. These questions find them. Please answer honestly.',
  questions: [
    'Are you pregnant, trying to get pregnant, or breastfeeding?',
    'Do you have heart disease? Or have you had a heart attack or a stroke in the last 3 months?',
    'Do you have a serious mental illness, like schizophrenia, bipolar disorder or severe depression?',
    'Have you ever had a fit (seizure), or do you have epilepsy?',
    'Do you take medicine every day for a long-term condition?',
    'Do you use any other drugs, like cannabis?',
  ],
  yes: 'Yes',
  no: 'No',
  replyYes: 'Noted. This helps us give you the right advice.',
  replyNo: 'Next question.',
  lastButton: 'Next',
} as const;

/** 0.3b Your mood: the two PHQ-2 questions, then the mood card for a total of 3 or more. */
export const mood = {
  intro: 'Two quick questions about your mood. We ask everyone. Mood and smoking are linked, and many people feel better some weeks after they stop smoking [Cochrane 2021]. Think about the last 2 weeks.',
  questions: [
    'In the last 2 weeks, how often have you had little interest or pleasure in doing things?',
    'In the last 2 weeks, how often have you felt down, depressed or hopeless?',
  ],
  options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  crisisLink: 'Thoughts of hurting yourself? Get support now',
  lastButton: 'Next',
  card: {
    title: "Let's look after your mood too",
    body: [
      'Your answers point to low mood in the last 2 weeks. This is a quick check, not a diagnosis.',
      'Many people feel this way. It is not your fault, and it is not a weakness.',
      "Please talk to a doctor about your mood. Low mood has good treatments [NHS]. You don't have to wait until you stop smoking to get help.",
      'Here is some good news. On average, mood gets better after people stop smoking, not worse [Cochrane 2021]. If yours gets worse after you stop, tell a doctor soon.',
      'Keep going with LastPuff as well. The two go well together.',
    ],
    redBox: 'Thoughts of hurting yourself? Please talk to someone today.',
    redButton: 'Get support now',
    buttons: { clinic: 'Find a clinic near me', next: 'Continue' },
  },
} as const;

export const safeToContinue = {
  title: 'Good news',
  body: [
    'Your answers show you are able to follow this program at home.',
    'Stopping is the best step for your health. Withdrawal is how your body feels while it gets used to no nicotine. It is not dangerous. In the first weeks, you might have cravings, feel grumpy, sleep badly or feel hungry. These are normal, and they pass [NHS].',
    'Do one lesson a day. Next, and again on Day 6, we show you the medicines which make stopping easier.',
    'If you ever feel unwell, open Profile. Then tap "I feel unwell".',
  ],
  button: 'Continue',
} as const;

export const seeDoctor = {
  title: 'Talk to a doctor or pharmacist first',
  topLinePregnant:
    "You're pregnant, trying to get pregnant or breastfeeding, so the safest choice is to stop smoking and vaping now. You don't need a last puff. Please tell your midwife or doctor this week. They help you stop. Nicotine replacement, like a patch or gum, is an option with their advice [NHS].",
  /** Extra lines at the top, by safety question number (2 to 6). */
  extraLines: {
    2: "You told us about your heart, or a recent heart attack or stroke. So the safest choice is to stop smoking and vaping now, not on Day 7. You don't need a last puff. For people with heart disease, stopping smoking cuts the risk of another heart attack or a stroke by about a third [Cochrane 2022]. Please tell your doctor or pharmacist this week. Nicotine replacement carries far less risk than smoking [NICE NG209]. Ask which quit medicine is right for you.",
    3: 'Stopping smoking is good for your mind as well as your body. On average, people feel less anxious and less low some weeks after they stop [Cochrane 2021]. Smoke changes how some mental health medicines work. Clozapine and olanzapine are two examples. When the smoke stops, the dose often needs to come down [MHRA 2009]. So tell your doctor or mental health team before Day 7, and again within a week of stopping. Do not change the dose on your own. Ask about quit medicines too.',
    4: 'Some quit medicines are not right for people who have had a fit [NHS]. Ask your doctor or pharmacist which one is safe for you.',
    5: 'Smoke makes your body clear some medicines faster. Clozapine, olanzapine, theophylline and warfarin are examples [MHRA 2009] [NICE NG209]. After you stop smoking, the level of these medicines in your blood rises over about a week [MHRA 2009]. So tell your doctor or pharmacist before Day 7, and again within a week of stopping. They check your dose. Do not change the dose on your own. This effect comes from tobacco smoke, not from nicotine. It is not expected with a patch, gum or a vape [UKMi 2020]. Much more sleepy or dizzy after you stop? Get medical help the same day.',
    6: 'Tell your doctor about every drug you use, so they help you plan. A joint with tobacco in it counts as smoking, so it stops on Day 7 too. If you mix tobacco with cannabis, stopping tobacco is a good moment to stop both.',
  },
  extraPregnantVape: "Do you vape to stay off cigarettes? Then please don't go back to smoking. A vape is much safer than smoking [NHS]. Tell your midwife or doctor this week. They help you move to a patch or gum.",
  extraStopNowVape: "Do you vape to stay off cigarettes? Then please don't go back to smoking. A vape is far less harmful than smoking [NHS]. Tell your doctor or pharmacist this week. They help you plan the next step.",
  line5VapeOnly: 'You take medicine every day, so tell your doctor or pharmacist you plan to stop vaping. The warning about medicine levels is about tobacco smoke. A vape is not expected to cause this effect [UKMi 2020]. Ask them to be sure.',
  body: [
    'Your answers show a doctor or pharmacist should help you plan. This is not your fault.',
    'Stopping is the best step for you. Withdrawal is not dangerous [NHS]. A doctor or pharmacist helps you pick the right quit medicine and checks your other medicines.',
  ],
  bodyPregnant: [
    'Smoke harms a baby before birth and after it. In pregnancy, smoking raises the risk of stillbirth, early birth, a baby born too small and cot death [NHS]. After the birth, smoke near a baby still harms the baby. There is no safe level of second-hand smoke [US Surgeon General 2006].',
    'Trying for a baby? Stop now, and your pregnancy starts with no smoke in it. Stopping at any point helps. The sooner you stop, the better [NHS].',
  ],
  planIntro: 'Here is your plan:',
  plan: [
    'Do Days 1 to 6 now. Keep smoking or vaping as you do now, if you want.',
    'Talk to a doctor or pharmacist before Day 7. Tell them your stop day. Ask about quit medicines.',
    'Follow their plan, not ours, if the two are different.',
  ],
  planItem1Pregnant: 'Stop smoking and vaping now. Keep doing one lesson a day. The lessons help you stay stopped.',
  planItem1StopNow: 'Stop smoking and vaping now. Keep doing one lesson a day. The lessons help you stay stopped.',
  planItem2StopNow: 'Talk to a doctor or pharmacist this week. Tell them you have stopped, or the day you plan to stop. Ask about quit medicines.',
  underPlan: 'Day 7 opens for you as normal. Stopping is the safest step you take.',
  buttons: {
    clinic: 'Find a clinic near me',
    seen: 'I have talked to a doctor or pharmacist',
    later: 'Remind me later',
  },
  afterSeen: 'Follow their plan. If they gave you a quit medicine, take it exactly as they told you, for the full course.',
  afterSeenButton: 'Continue',
  laterReply: "Okay. We'll remind you in 3 days. Every lesson stays open for you.",
  laterReplyPregnant: "Okay. We'll remind you tomorrow. Every lesson stays open for you.",
  laterReplyStopNow: "Okay. We'll remind you tomorrow. Every lesson stays open for you.",
} as const;

/** The stop-now line (heart disease, recent heart attack or stroke): replaces every "keep smoking" line. */
export const STOP_NOW_LINE =
  "You told us about your heart or a stroke. So please don't smoke or vape. If you find it hard, tell your doctor or pharmacist this week. Nicotine replacement carries far less risk than smoking [NICE NG209].";

/** The single pregnancy line that replaces every "keep smoking as normal" line. */
export const PREGNANCY_LINE =
  "You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].";

/** The line for this user's flag, and the same swap inside any pregnancy-variant text. */
export const flagLine = (flag: 'none' | 'pregnant' | 'stop_now') => (flag === 'stop_now' ? STOP_NOW_LINE : PREGNANCY_LINE);
export const forFlag = (text: string, flag: 'none' | 'pregnant' | 'stop_now') =>
  flag === 'stop_now' ? text.replace(PREGNANCY_LINE, STOP_NOW_LINE) : text;

/** 0.4c Medicines double your chances (everyone). */
export const medicines = {
  title: 'Medicines double your chances',
  titleVapeOnly: 'Medicines help here too',
  body: [
    'Stopping has two parts. One part is in your head: the belief nicotine gives you something. The lessons deal with this part. The other part is in your body, which is used to nicotine. Quit medicines ease this part while it settles.',
    'Here are the main ones:',
  ],
  bullets: [
    'Nicotine replacement: a patch, gum, lozenge or mouth spray. It gives you nicotine without the smoke. Use enough to stop the cravings, and use it for at least 12 weeks [NHS]. Lower the dose near the end, as the leaflet says.',
    'Varenicline: a tablet from a doctor. It eases cravings and makes smoking feel less rewarding [NHS]. You start it 1 to 2 weeks before your stop day [NICE NG209].',
    'Cytisine: a tablet made from a plant. It works in a similar way to varenicline [Cochrane 2023]. It is not sold in every country.',
  ],
  after: [
    'Some doctors also offer bupropion, a tablet. It helps fewer people than varenicline or cytisine [NICE NG209].',
    'The best ones about double your chance of stopping for good, compared with no medicine [Cochrane 2023]. A patch plus a fast one, like gum or spray, works better than one kind alone [Cochrane 2019].',
    'Tried a patch before and went back to smoking? A patch alone is slow. Add a fast one, like gum or spray, for the sudden cravings [Cochrane 2019]. And take the full course, even when you feel fine [NHS].',
    'With medicine and help from a stop smoking service, you are up to 3 times more likely to stop [NHS].',
    'Ask a doctor or pharmacist this week which one suits you. Some tablets need to start before your stop day.',
  ],
  extraVapeOnly: 'Most of this research is from people who smoke. The research on stopping vaping is newer and smaller. Want to stop vaping in one step? The NHS says to ask a pharmacist about nicotine replacement [NHS].',
  linePregnant:
    "You told us you're pregnant, trying for a baby or breastfeeding. So varenicline, bupropion and cytisine are not for you. Nicotine replacement is an option with your midwife's or doctor's advice [NHS]. Using a patch while pregnant? Wear it for no more than 16 hours in a day, and skip liquorice flavours [NHS].",
  lineHighScore: 'Your pull toward nicotine is strong. A quit medicine is the best help for you. Please ask about one this week.',
  smallPrint: 'Every medicine has side effects. Read the leaflet. LastPuff does not replace a doctor.',
  buttons: { ask: "I'll ask about it", using: 'I already use one', notNow: "I'll try without for now" },
  replies: {
    ask: 'Good plan. Ask in the next 2 days. Some tablets start 1 to 2 weeks before your stop day [NICE NG209]. If your doctor picks a later stop day, their day comes first. Keep doing the lessons, and do Day 7 on their day.',
    using: 'Keep using it exactly as your doctor or pharmacist told you, for the full course.',
    notNow: "It's your choice. If the first week is hard, a quit medicine is one tap away. You find this again on Day 6, and in Profile.",
  },
} as const;

export const yourWhy = {
  title: 'Your why',
  question: 'Why do you want to stop smoking or vaping? Write 1 to 3 reasons.',
  helper: 'Use your own words. Short is fine. Examples: my kids, my lungs, my money, my breath, my fitness. Add one thing you want more of, like "running with my son" or "waking up clear".',
  helperVapeOnly: 'Use your own words. Short is fine. Examples: my money, my freedom, my focus, my sleep, my kids, not needing it in my hand. Add one thing you want more of, like "a whole film with nothing in my hand".',
  helperTriedBefore: "Tried before? If last time's reasons did not hold, write the one you have not said out loud.",
  boxes: ['Reason 1', 'Reason 2 (optional)', 'Reason 3 (optional)'],
  below:
    'We show you these reasons again on Day 7, and when cravings hit. Write them the way you would say them to a friend.',
  button: 'Save my reasons',
  reply: 'Saved. These are your reasons. Keep them close.',
} as const;

export const yourNumbers = {
  title: 'Your numbers',
  intro: 'Five numbers help us count your money and send help at the right time. Your best guess is fine.',
  fields: {
    usesPerDay: {
      label: 'How many times a day do you smoke or vape?',
      helper:
        'Count each cigarette as one. For a vape, count each time you pick it up for a few puffs. For shisha, count each session as one.',
    },
    costPerWeek: {
      label: 'How much do you spend on smoking or vaping in a normal week?',
      helper: 'Add up packs, pods, liquid, tobacco and shisha. Use your local money.',
    },
    hardTime: {
      label: 'What is the hardest time of day for you?',
      helper: 'We send you a short message one hour before this time, from Day 8 onwards.',
    },
    wakeTime: {
      label: 'What time do you usually wake up?',
      helper: 'We send your morning script at this time, from Day 8.',
    },
    bedTime: {
      label: 'What time do you usually go to bed?',
      helper: 'We send your night script 30 minutes before this time.',
    },
  },
  button: 'Save',
  reply: 'All set. One last step.',
} as const;

export const emergencyContact = {
  title: 'Add an emergency contact',
  body: 'Pick someone you trust. This is for any day you feel unwell or low, and want a person, not an app. LastPuff calls them only when you tap "Call my emergency contact". We never contact them without you.',
  fields: { name: 'Name', phone: 'Phone number' },
  buttons: { contacts: 'Choose from my contacts', save: 'Save', skip: 'Skip for now' },
  replySaved: 'Saved. [contact name] is your emergency contact.',
  replySkip: 'Okay. Add one whenever you like, in Profile.',
} as const;

export const day0Complete = {
  message: 'Setup done. Day 1 opens in 12 hours. Go easy on yourself.',
  button: 'Close',
} as const;
