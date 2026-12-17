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
    'Sorry, LastPuff is for adults 18 and over. Worried about smoking or vaping? Please talk to a doctor, a school nurse or an adult you trust.',
  underAgeButton: 'Close',
} as const;

export const dataConsent = {
  title: 'Your data stays private',
  intro: "You'll tell us about your smoking, your vaping and your health. We treat this as health data.",
  bullets: [
    'We keep it safe and never sell it.',
    'Only you see your answers.',
    'Your coach sees your chats with them, and nothing else.',
    'Delete everything at any time, in Profile.',
  ],
  link: 'Read our privacy policy',
  tick: 'I agree to LastPuff using my answers to give me help.',
  button: 'I agree',
} as const;

export const welcome = {
  title: 'Welcome to LastPuff',
  body: [
    'You want to stop smoking or vaping. It takes courage.',
    'Here is how this works. You do one short lesson a day for 7 days. Each lesson takes 20 to 30 minutes.',
    'You do not have to stop today. You do not have to change how you smoke or vape before Day 7. No need to smoke more, either. Keep it as it is.',
    'Each day, we look at one thing people believe about nicotine. Then we check if it is true.',
    'On Day 7, you have one last cigarette or one last vape. After this, you are a non-smoker.',
    "If you're pregnant, trying to get pregnant or breastfeeding, we'll ask about it in a moment. Then we help you plan the safest way to stop.",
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
    "It looks like you don't smoke or vape right now. Great. LastPuff is for people who want to stop. Tap below if you want to help someone else.",
  noneButton: 'Share LastPuff',
} as const;

/** 0.2 Your smoking. Options are in score order 0 to 3 (Heaviness of Smoking Index). */
export const smoking = {
  intro:
    'Three quick questions. Doctors use the first two to see how strong the pull of nicotine is [Heatherton 1989]. There are no wrong answers. Be honest. Only you see this.',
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
    low: "Thank you. The pull of nicotine on your body is on the low side. Stopping now keeps it low. Let's go on.",
    medium:
      'Thank you for being honest. Your body is used to nicotine. Cravings in the first weeks are normal for you, and they pass. A quit medicine helps a lot [Cochrane 2023]. We show you the options in a moment.',
    high: 'Thank you for being honest. Your answers show a strong pull toward nicotine. This is not a judgement. It tells us your body is used to a lot of nicotine. For you, a quit medicine matters most. The best ones about double your chance of stopping for good [Cochrane 2023]. We show you the options in a moment.',
  },
  triedBeforeLine:
    'You have tried before. Every try teaches you something. Many people try a few times before they stop for good [CDC].',
  button: 'Next',
} as const;

export const safetyCheck = {
  intro:
    'Now 6 yes or no questions. Stopping nicotine is safe for everyone. These questions tell us when a doctor or pharmacist should help you plan, and which quit medicines suit you. Please answer honestly.',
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
  replyYes: 'Thank you for telling us. This helps us give you the right advice.',
  replyNo: 'Thanks. Next question.',
  lastButton: 'Next',
} as const;

/** 0.3b Your mood: the two PHQ-2 questions, then the mood card for a total of 3 or more. */
export const mood = {
  intro: 'Two quick questions about your mood. Think about the last 2 weeks.',
  questions: [
    'In the last 2 weeks, how often have you had little interest or joy in doing things?',
    'In the last 2 weeks, how often have you felt down, sad or hopeless?',
  ],
  options: ['Not at all', 'On some days', 'On more than half the days', 'Nearly every day'],
  crisisLink: 'Thoughts of hurting yourself? Get support now',
  lastButton: 'See my result',
  card: {
    title: "Let's look after your mood too",
    body: [
      'Thank you for answering. Your answers show your mood has been low for a while.',
      'Many people feel this way. It is not your fault, and it is not a weakness.',
      "Please talk to a doctor about your mood. Low mood has good treatments [NHS]. You don't have to wait until you stop smoking to get help.",
      'Here is some good news. Stopping smoking does not make mood worse over time. Many people feel less anxious and less low after they stop [Cochrane 2021].',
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
    'Stopping nicotine is safe. Withdrawal is not dangerous. In the first weeks, you might have cravings, feel grumpy, sleep badly or feel hungry. These are normal, and they pass [NHS].',
    'Do one lesson a day. Next, and again on Day 6, we show you the medicines which make stopping easier.',
    'If you ever feel unwell, tap the red SOS button on the Home screen. Then tap "I feel unwell".',
  ],
  button: 'Continue',
} as const;

export const seeDoctor = {
  title: 'Talk to a doctor or pharmacist first',
  topLinePregnant:
    "You're pregnant, trying to get pregnant or breastfeeding, so the safest choice is to stop smoking and vaping now. You don't need a last puff. Please tell your midwife or doctor this week. They help you stop. Nicotine replacement, like a patch or gum, is an option with their advice [NHS].",
  /** Extra lines at the top, by safety question number (2 to 6). */
  extraLines: {
    2: 'Stopping smoking is one of the best things you do for your heart [NHS]. Ask your doctor which quit medicine is right for you.',
    3: 'Stopping smoking is safe for you, and many people feel calmer after they stop [Cochrane 2021]. Please tell your doctor before you stop. Smoke changes how some mental health medicines work, so your dose might need a check [Kroon 2007].',
    4: 'Some quit medicines are not right for people who have had a fit [NHS]. Ask your doctor or pharmacist which one is safe for you.',
    5: 'Smoke changes how your body handles some medicines. When you stop, the level of some medicines in your blood goes up [Kroon 2007]. Ask your doctor or pharmacist to check yours.',
    6: 'Tell your doctor about every drug you use, so they help you plan. If you mix tobacco with cannabis, stopping tobacco is a good moment to stop both.',
  },
  body: [
    'Your answers show a doctor or pharmacist should help you plan. This is not your fault.',
    'Stopping nicotine is safe for you. Withdrawal is not dangerous [NHS]. A doctor or pharmacist helps you pick the right quit medicine and checks your other medicines.',
  ],
  bodyPregnant: [
    'Smoking while pregnant harms you and your baby. It raises the risk of miscarriage, early birth and a baby born too small [NHS].',
    'Stopping at any point helps. The sooner you stop, the better [NHS].',
  ],
  planIntro: 'Here is your plan:',
  plan: [
    'Do Days 1 to 6 now. Keep smoking or vaping as you do now, if you want.',
    'Talk to a doctor or pharmacist before Day 7. Tell them you plan to stop. Ask about quit medicines.',
    'Follow their plan, not ours, if the two are different.',
  ],
  planItem1Pregnant: 'Stop smoking and vaping now. Keep doing one lesson a day. The lessons help you stay stopped.',
  underPlan: 'Day 7 opens for you as normal. Stopping is the safest step you take.',
  buttons: {
    clinic: 'Find a clinic near me',
    seen: 'I have talked to a doctor or pharmacist',
    later: 'Remind me later',
  },
  afterSeen: 'Great. Follow their plan. If they gave you a quit medicine, take it exactly as they told you.',
  afterSeenButton: 'Continue',
  laterReply: "No problem. We'll remind you in 3 days. Every lesson stays open for you.",
  laterReplyPregnant: "No problem. We'll remind you tomorrow. Every lesson stays open for you.",
} as const;

/** The single pregnancy line that replaces every "keep smoking as normal" line. */
export const PREGNANCY_LINE =
  "You're pregnant, so please don't smoke or vape. If you find it hard, tell your midwife or doctor. Nicotine replacement is an option with their advice [NHS].";

/** 0.4c Medicines double your chances (everyone). */
export const medicines = {
  title: 'Medicines double your chances',
  body: [
    'Willpower is not the only way to stop. Quit medicines ease cravings and help you stay stopped.',
    'Here are the main ones:',
  ],
  bullets: [
    'Nicotine replacement: a patch, gum, lozenge or mouth spray. It gives you a little nicotine without the smoke. You lower the dose over a few weeks, then stop [NHS].',
    'Varenicline: a tablet from a doctor. It eases cravings and makes smoking feel less rewarding [NHS].',
    'Cytisine: a tablet made from a plant. It works in a similar way to varenicline [Cochrane 2023].',
  ],
  after: [
    'The best ones about double your chance of stopping for good, compared with no medicine [Cochrane 2023]. A patch plus a fast one, like gum or spray, works better than one kind alone [Cochrane 2019].',
    'With medicine and help from a stop smoking service, you are up to 3 times more likely to stop [NHS].',
    'Ask a doctor or pharmacist which one suits you.',
  ],
  linePregnant:
    "You told us you're pregnant, trying for a baby or breastfeeding. So varenicline and cytisine are not for you. Nicotine replacement is an option with your midwife's or doctor's advice [NHS].",
  lineHighScore: 'Your pull toward nicotine is strong. A quit medicine is the best help for you. Please ask about one this week.',
  smallPrint: 'Every medicine has side effects. Read the leaflet. LastPuff does not replace a doctor.',
  buttons: { ask: "I'll ask about it", using: 'I already use one', notNow: 'Not now' },
  replies: {
    ask: 'Good plan. Try to ask before Day 7. Some medicines start before your quit day.',
    using: 'Great. Keep using it exactly as your doctor or pharmacist told you.',
    notNow: 'Okay. You find this again on Day 6, and in your Tools tab.',
  },
} as const;

export const yourWhy = {
  title: 'Your why',
  question: 'Why do you want to stop smoking or vaping? Write 1 to 3 reasons.',
  helper: 'Use your own words. Short is fine. Examples: my kids, my lungs, my money, my breath, my fitness.',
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
  body: 'Pick someone you trust. LastPuff calls them when you tap "Call my emergency contact". We never message them without you.',
  fields: { name: 'Name', phone: 'Phone number' },
  buttons: { contacts: 'Choose from my contacts', save: 'Save', skip: 'Skip for now' },
  replySaved: 'Saved. [contact name] is your emergency contact.',
  replySkip: 'No problem. Add one whenever you like, in Profile.',
} as const;

export const day0Complete = {
  message: 'Setup done. Day 1 opens in 12 hours. Until then, nothing changes. Go easy on yourself.',
  button: 'Close',
} as const;
