/**
 * Days 1 to 7 copy, word for word from content/full_scripts.md.
 * Video scene tables come from the generated copy tree (see ./generated-modules.ts).
 */

export const PRIVACY_LINE = 'This card goes to whoever you share it with. Your name and smoking stay private.';
export const SHARE_BUTTON = 'Share my progress';
export const SHARE_NAME_TICK = 'Add the LastPuff name to this card.';
export const VIDEO_DONE = 'Done';

export const day1 = {
  triggers: {
    title: 'My triggers',
    question: 'When do you smoke or vape most? Tick all which fit.',
    options: [
      'With my morning coffee',
      'After meals',
      'When I feel stressed',
      'When I feel bored',
      'On breaks at work',
      'In the car',
      'With friends or at shisha',
      'When I drink alcohol',
    ],
    other: 'Other',
    otherPlaceholder: 'Write your own',
    button: 'Save',
    reply:
      'Thank you. These are your triggers. Seeing a trigger is the first step to beating it. From Day 8, we send help before your hardest time of day.',
  },
  liar: {
    cards: [
      {
        title: 'The craving is a liar',
        body: [
          'A craving says: "You need this."',
          'Here is the truth. A cigarette or a vape only fixes the edgy feeling the last one left behind.',
          'And the craving fades on its own, whether you smoke or not.',
        ],
      },
      {
        title: 'Your task for today',
        body: [
          'Keep smoking or vaping as normal today.',
          'But before each one, stop for a few seconds. Notice the craving. Ask yourself: "What is this feeling?"',
          'Is it stress? Boredom? Habit? A coffee in your hand?',
          'Give it a name. Then, as you smoke or vape, notice each puff. How does it taste? How does your chest feel? Does it give you what you hoped for?',
          'Nothing more for today.',
        ],
        bodyPregnant: [
          "You're pregnant, so please don't smoke or vape. If you find it hard, tell your midwife or doctor. Nicotine replacement is an option with their advice [NHS].",
          'When a craving comes, stop for a few seconds. Notice it. Ask yourself: "What is this feeling?"',
          'Is it stress? Boredom? Habit? A coffee in your hand?',
          'Give it a name. Nothing more for today.',
        ],
      },
    ],
    button: 'Got it',
  },
  complete: {
    badge: 'Day 1: I see the trap',
    message:
      'Day 1 done. You saw the trap for what it is. Every way out starts here. Day 2 opens in 12 hours. Tomorrow: five things people believe about nicotine. Are they true?',
    shareText: 'Day 1 of something good.',
  },
} as const;

export const day2 = {
  myths: {
    intro:
      'Here are 5 things people often believe about nicotine. For each one, tap True or False. There is no score. This is about the facts, not about being right.',
    options: { true: 'True', false: 'False' },
    items: [
      {
        myth: 'Smoking calms me.',
        answer: 'False',
        replyFalse:
          'Right. Between cigarettes, nicotine withdrawal makes you tense. The next one eases the tension, so it feels like calm. On average, people who stop feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021].',
        replyTrue:
          'Most people think so, and it does feel true in the moment. But much of the stress comes from withdrawal between cigarettes. The next one only eases it. On average, people who stop feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021].',
      },
      {
        myth: 'Nicotine helps me focus.',
        answer: 'False',
        replyFalse:
          'Right. When nicotine wears off, your focus drops. This is withdrawal [NHS]. The next puff brings you back to normal, so it feels like a boost. A few weeks after you stop, your focus settles without it [NHS].',
        replyTrue:
          'It feels this way, because the next puff brings your focus back. But your focus dropped because the last one wore off. This is withdrawal [NHS]. A few weeks after you stop, your focus settles without nicotine [NHS].',
      },
      {
        myth: 'Smoking is my only break.',
        answer: 'False',
        replyFalse: 'Right. The break is the good part. The fresh air, the pause, the chat. You keep all of it. Only the nicotine goes.',
        replyTrue:
          'Lots of people feel this way. But look at what you love about the break. Stepping away. A breath of air. A chat with a friend. None of it needs nicotine. You keep the break. Only the nicotine goes.',
      },
      {
        myth: 'Vaping is harmless.',
        answer: 'False',
        replyFalse:
          'Right. Vaping is far less harmful than smoking for adults who switch completely [NHS]. But it is not harmless. Vapes still give you nicotine, which is addictive. And nobody knows the long-term effects yet [NHS].',
        replyTrue:
          'Many people think so. Vaping is far less harmful than smoking [NHS]. But less harmful is not the same as harmless. Vapes still give you nicotine, which keeps you hooked. And nobody knows the long-term effects yet [NHS].',
      },
      {
        myth: 'Quitting means willpower and misery.',
        answer: 'False',
        replyFalse:
          'Right. Willpower is not the only way. Quit medicines and support raise your chance of stopping [Cochrane 2023]. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. After this, many people feel happier than before [Cochrane 2021].',
        replyTrue:
          'Lots of people fear this. Here are the facts. Quit medicines and support raise your chance of stopping [Cochrane 2023]. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. After this, many people feel happier than before [Cochrane 2021].',
      },
    ],
    closing: 'Well done. Each of these beliefs kept the trap shut. Now you know the facts. Next, a short video.',
    button: 'Watch the video',
  },
  complete: {
    badge: 'Day 2: I know the truth',
    message:
      'Day 2 done. Five beliefs checked. One bad deal seen clearly. You now know more about nicotine than most people. Day 3 opens in 12 hours. Tomorrow: what happens inside your body, and how it heals.',
    shareText: 'Day 2. Learning fast.',
  },
} as const;

export const day3 = {
  facts: {
    intro: 'Here is what gets better after your last puff. Everyone heals at their own pace.',
    cards: [
      { big: '20 minutes', line: 'Your heart rate starts to come back to normal.', tags: ['NHS'] },
      { big: '48 hours', line: 'Your taste and smell start to get better.', tags: ['NHS'] },
      { big: '2 to 12 weeks', line: 'Blood flows better to your heart and muscles. Walking gets easier.', tags: ['NHS'] },
      { big: '1 year', line: "Your risk of heart disease is about half a smoker's.", tags: ['US Surgeon General 1990'] },
      {
        big: 'Even one a day',
        line: 'One cigarette a day still carries a big part of the heart risk of 20 a day. Cutting down is not enough. Stopping is what counts.',
        tags: ['Hackshaw 2018'],
      },
    ],
    button: 'Next',
  },
  worry: {
    title: 'What worries me most',
    question: 'Which health risk worries you the most? Why?',
    helper: 'There is no wrong answer. It might be your lungs, your heart, your teeth, your breath, or something else.',
    placeholder: 'Write it here...',
    button: 'Save',
    reply: 'Thank you. Here is the good news about this worry. Your body starts to fix it the day you stop. You are 4 days away.',
  },
  complete: {
    badge: 'Day 3: I choose my body',
    message:
      'Day 3 done. You looked at the hard facts and the hopeful ones. Your body is ready to heal. Day 4 opens in 12 hours. Tomorrow: your own numbers. Most people are surprised.',
    shareText: 'Day 3. Choosing my health.',
  },
} as const;

export const day4 = {
  calculator: {
    title: 'What smoking costs you',
    intro:
      'These numbers come from what you told us on Day 0. They are not here to make you feel bad. They show you what is about to come back to you.',
    perYearLabel: 'spent on smoking and vaping each year',
    tenYearsLabel: 'spent on smoking and vaping in 10 years',
    minutesQuestion: 'How long does one cigarette, vape break or shisha session take you, from start to finish?',
    minutesOptions: ['About 5 minutes', 'About 10 minutes', 'About 15 minutes', 'More than 15 minutes'],
    hoursLabel: 'hours a year spent smoking or vaping. About [days per year] full days.',
    example: 'Example: half a pack a day at [example price] a pack adds up to [example total] a year.',
    reply:
      'Take a moment with these numbers. From Day 7, this money stays in your pocket. LastPuff counts every bit you save.',
    button: 'Next',
  },
  goal: {
    title: 'What I will do with this money',
    question:
      'What will you do with the money you save? A trip, a gift for your family, savings, something you have wanted for years?',
    placeholder: 'My goal is...',
    priceLabel: 'How much does it cost? (optional)',
    button: 'Save my goal',
    reply:
      "Great goal. You'll see it on your Progress tab, with a bar which fills up as you save. Every day free moves it forward.",
  },
  complete: {
    badge: 'Day 4: My money, my time',
    message:
      'Day 4 done. You know what nicotine costs you, in money and in minutes. Soon, both come back to you. Day 5 opens in 12 hours. Tomorrow: what to say when someone offers you a smoke.',
    shareText: 'Day 4. Taking back my time.',
  },
} as const;

export const day5 = {
  push: {
    cards: [
      {
        title: 'Why do people push?',
        body: [
          "Most people won't care if you don't smoke. Many won't even notice.",
          'But now and then, someone pushes. "Come out for a smoke." "One shisha won\'t hurt."',
          "Here is why. When you say no, some people start to think about their own smoking. It makes them uneasy. So they push you to join them.",
          "It's about them, not you.",
        ],
      },
      {
        title: "You don't owe anyone a reason",
        body: [
          "You don't need to explain. You don't need to argue. You don't need to make anyone else stop.",
          'A short, friendly no is enough. The calmer you are, the faster people move on.',
        ],
      },
    ],
    button: 'Show me how',
  },
  sayNo: {
    intro:
      'Here are 4 easy ways to say no. Swipe through them. Pick your favourite. Then say it out loud 3 times. Saying it out loud makes it feel natural when the moment comes.',
    lines: ["No thanks, I don't smoke.", "I've stopped, and I feel great.", "I'll come for the chat, not the smoke.", "No thanks, I'll have a tea."],
    pick: 'Make this my line',
    afterPick: 'Great choice. Now say it out loud 3 times. Smile when you say it.',
    saidButton: 'I said it 3 times',
    reply: "Well done. It's saved to your Tools tab, so it's always there when you need it.",
  },
  situations: {
    intro: 'Three real-life moments. Pick what you would do. There is a best answer for each, but no wrong person.',
    items: [
      {
        situation: 'Your boss asks you to come out for a smoke break.',
        options: [
          'Go out for the air if you want, say "No thanks, I\'ve stopped", and keep the chat going.',
          "Take one so it isn't awkward.",
          'Skip every break with your boss from now on.',
        ],
        best: 0,
        replies: [
          "Good choice. You keep the chat and the fresh air. You skip the smoke. Most people won't think twice about it.",
          "Lots of people feel this pull. But a short, friendly no is far less awkward than you think. Try this: go out for the air, say 'No thanks, I've stopped', and keep talking.",
          "Breaks with your boss matter, and you don't have to give them up. Try this: go out for the air, say 'No thanks, I've stopped', and keep talking.",
        ],
      },
      {
        situation: 'Friends invite you to a shisha night.',
        options: [
          'Go, order a fresh juice or a tea, and say "I don\'t smoke now." Leave early if you want to.',
          'Share the shisha, only for tonight.',
          'Stop seeing these friends.',
        ],
        best: 0,
        replies: [
          'Good choice. Your friends want you there, not your smoke. A drink in your hand stops most questions. And leaving early is always allowed.',
          "It's kind to want to fit in. But one shisha is how the trap opens again. Try this: go, order a fresh juice or a tea, and say 'I don't smoke now.'",
          "Taking a break from shisha nights in the first weeks is fine. But you don't have to lose your friends. Try this: go, order a fresh juice or a tea, and say 'I don't smoke now.'",
        ],
      },
      {
        situation: 'At a wedding or a majlis, someone hands you a midwakh or a cigarette.',
        options: [
          'Smile, say "No thanks, I\'ve stopped", and pass it on.',
          'Take it, out of respect.',
          'Tell the whole room your full story about quitting.',
        ],
        best: 0,
        replies: [
          'Good choice. A smile and a short no is polite and clear. Most people respect it straight away.',
          "Respect matters, and it's kind to think of your host. But saying no politely is respectful too. Try this: smile, say 'No thanks, I've stopped', and pass it on.",
          "You don't owe anyone your story. A short, friendly 'No thanks, I've stopped' is enough. You decide who hears more, and when.",
        ],
      },
    ],
    closing: "You're ready. You know what to say, and you know it's about them, not you.",
    button: 'Finish Day 5',
  },
  complete: {
    badge: 'Day 5: I know how to say no',
    message:
      "Day 5 done. You have your line, and you've practised it. When someone offers you a smoke, you'll be ready. Day 6 opens in 12 hours. Tomorrow: your tools for cravings and sleep, and the medicines which help.",
    shareText: 'Day 5. Ready for anything.',
  },
} as const;

export const day6 = {
  breathing: {
    title: '4-7-8 breathing',
    intro:
      'This is your calm-down tool. Use it any time a craving hits. It takes about 80 seconds. Sit or stand. Let your shoulders drop.',
    start: 'Start',
    phases: { in: 'Breathe in', hold: 'Hold', out: 'Breathe out' },
    round: 'Round [1] of 4',
    voice: 'Breathe in through your nose. Hold it gently. Now let it out slowly through your mouth.',
    after:
      'Well done. Notice how you feel now, compared to a minute ago. This tool is always in your Tools tab, and it opens after every SOS script.',
    again: 'Do it again',
    done: 'Done',
  },
  sleep: {
    cards: [
      {
        title: 'Sleep without nicotine',
        body: [
          'The first nights after you stop are often hard. You might wake up a lot or have strange dreams. This is normal withdrawal [NHS].',
          'It gets better. Sleep problems after stopping pass as your body settles, usually within a few weeks [NHS].',
        ],
      },
      {
        title: '4 habits for better sleep',
        body: [
          'Wake up at the same time every day, even at weekends.',
          'No screens for 1 hour before bed.',
          'No coffee, tea or energy drinks after 2 pm. Once you stop smoking, the same coffee feels stronger, so think about having less.',
          'Still awake after 20 minutes? Get up. Do something calm in low light. Go back to bed when you feel sleepy.',
        ],
        numbered: true,
        tags: ['NHS', 'Kroon 2007'],
      },
    ],
    button: 'Got it',
    badNights:
      "You've had 3 hard nights in a row. It's tough, and it's common after stopping. Sleep usually gets better within a few weeks [NHS]. Try the Sleep reset. It takes 5 minutes to set up.",
    badNightsButtons: { reset: 'Start sleep reset', notNow: 'Not now' },
    firstWeekLine: 'Bad sleep and thoughts of hurting yourself? Tap SOS, then "I feel unwell".',
    twoWeeks:
      'Your sleep has been hard for 2 weeks. Please talk to a doctor. Poor sleep has good treatments, and most don\'t need sleeping pills [AASM 2017].',
    twoWeeksButtons: { doctor: 'Find a doctor', notNow: 'Not now' },
  },
  medicines: {
    cards: [
      {
        title: 'Medicines which help',
        body: [
          "You don't have to stop on willpower alone. Quit medicines ease cravings and help you stay stopped.",
          'Nicotine replacement: a patch, gum, lozenge or mouth spray. It gives you a little nicotine without the smoke. You lower the dose over a few weeks, then stop [NHS].',
          'Varenicline: a tablet from a doctor. It eases cravings and makes smoking feel less rewarding [NHS].',
          'Cytisine: a tablet made from a plant. It works in a similar way to varenicline [Cochrane 2023].',
          'The best ones about double your chance of stopping for good, compared with no medicine [Cochrane 2023]. A patch plus a fast one, like gum or spray, works better than one kind alone [Cochrane 2019].',
        ],
      },
      {
        title: 'How to get them',
        body: [
          'Talk to a doctor or pharmacist. Tell them your quit day is tomorrow.',
          'Some tablets start before your quit day. Your doctor tells you when [NHS].',
          'Nicotine replacement starts on your quit day, after your last puff. Use it every day, as the leaflet says, for the whole course [NHS].',
          'A stop smoking service gives you medicine and support together. With both, you are up to 3 times more likely to stop [NHS].',
        ],
      },
    ],
    linePregnant:
      "You told us you're pregnant, trying for a baby or breastfeeding. So varenicline and cytisine are not for you. Nicotine replacement is an option with your midwife's or doctor's advice [NHS].",
    smallPrint: 'Every medicine has side effects. Read the leaflet. LastPuff does not replace a doctor.',
    buttons: { clinic: 'Find a clinic near me', ok: 'Got it' },
  },
  record: {
    title: 'Record your script',
    intro:
      "Hearing your own voice helps you believe the words. You'll read your main craving script out loud. LastPuff saves it, and plays it when you tap SOS.",
    tips: [
      'Find a quiet spot.',
      "Hold the phone about a hand's width from your mouth.",
      "Read slowly and calmly, as if you're talking to a friend.",
      "It's fine to stumble. Keep going.",
    ],
    buttons: {
      record: 'Record',
      stop: 'Stop',
      play: 'Play back',
      again: 'Record again',
      save: 'Save',
      appVoice: 'Use the app voice instead',
    },
    replySaved: "Saved. Your voice is now your SOS script. You're ready for tomorrow.",
    replyAppVoice: 'No problem. The app voice plays your script. Record your own any time in the Tools tab.',
  },
  complete: {
    badge: 'Day 6: I am ready',
    message:
      'Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow is your last puff. Keep one cigarette, or your vape for one last session. Nothing more.',
    messagePregnant:
      "Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 with your reasons, not a cigarette. Don't buy any.",
    messageRedo:
      "Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 again, with your reasons, not a cigarette. Don't buy any.",
    doctorLine:
      "Before tomorrow, check the plan from your doctor or pharmacist. Follow it, even if it's different from what LastPuff says.",
    shareText: 'Day 6. Tomorrow is the big day.',
  },
} as const;

export const day7 = {
  beforeStart: {
    title: 'Before you start',
    intro: 'Today is Day 7. Three quick checks first.',
    doctorLine: 'Have you talked to a doctor or pharmacist about stopping? If they gave you a plan, their plan comes first today.',
    doctorChoice: { talked: 'I have talked to a doctor or pharmacist', notYet: 'Not yet, go on' },
    replyTalked: 'Great. Follow their plan today.',
    replyNotYet: 'Okay. Stopping today is the safest step for you. Please talk to a doctor or pharmacist in the next 2 days. Some medicines build up in your blood after you stop smoking [Kroon 2007]. Ask them to check yours.',
    yes: 'Yes',
    no: 'No',
    q1: {
      text: "Are you somewhere you're allowed to smoke, outside and away from children?",
      replyYes: 'Good. Next question.',
      replyNo: 'Please go outside, away from children and other people, before you start. Or do this lesson later.',
      buttonsNo: { outside: "I'm outside now", later: "I'll do it later" },
    },
    q2: {
      text: 'Has a doctor or pharmacist given you a quit medicine?',
      replyYes:
        'Good. Take it exactly as they told you. Using nicotine replacement? Start it after your last puff today. Taking a tablet? Keep to the days your doctor gave you. Not sure when to start? Ask your pharmacist today.',
      replyNo: 'Thanks. One more.',
    },
    q3: {
      text: 'Do you want to do Day 7 without a last puff?',
      replyYes: 'Good choice. You do today\'s lesson without a cigarette or vape.',
      replyNo: 'All set.',
    },
    button: 'Next',
  },
  getReady: {
    title: 'Today is the day',
    body: [
      'You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.',
      'Today, you have one last cigarette or one last vape. Then you throw away everything you use to smoke or vape.',
    ],
    needIntro: 'Here is what you need:',
    need: [
      'One cigarette, or your vape for one last session. Nothing more.',
      'A bag for everything you throw away: lighters, packs, pods, chargers, devices, pipes.',
      'A quiet place outside, away from children.',
      '30 minutes.',
      'Your phone on silent, with other apps closed.',
    ],
    noneHint: 'No cigarette or vape with you? Tap "I don\'t have one".',
    lineVapers:
      'Your last session is a few slow puffs, not a whole pod. With heated tobacco, use one stick. After it, your device, pods, liquid, sticks and charger all go in the bag.',
    lineShisha:
      'A full shisha session is too long for this lesson. Do Day 7 without a last puff. Tap "I don\'t have one". Then put your shisha pipe, hose, coals and tobacco in the bag.',
    lineMidwakh: 'Fill your midwakh once, with one small pinch of dokha. After it, the pipe and the rest of your dokha go in the bag.',
    buttons: { ready: "I'm ready", none: "I don't have one" },
    noSmokeBody: [
      'You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.',
      "Today, you do this lesson without a cigarette or vape. It's a strong choice.",
      'You need a quiet place, a bag for anything you still have, and 30 minutes. Put your phone on silent.',
    ],
  },
  reasons: {
    title: 'Why you are doing this',
    lead: 'On Day 0, you told us why you want to stop.',
    last: 'These are your reasons. Keep them in mind for the next few minutes.',
    button: 'Start the video',
  },
  promise: {
    title: 'My promise',
    intro: 'Read your promise out loud. Then sign it with your finger.',
    text: [
      'I am a non-smoker from today.',
      'I do not need nicotine to relax, to focus or to take a break.',
      'I choose my health, my people and my future.',
    ],
    ownLineLabel: 'Add your own line (optional)',
    ownLinePlaceholder: 'For example: "I choose clean air for my kids."',
    signLabel: 'Sign here',
    buttons: { clear: 'Clear', sign: 'Sign my promise' },
    reply: 'Signed on [date] at [time]. Your counter starts now.',
  },
  celebration: {
    badge: 'Free',
    title: 'You did it',
    message: 'You are a non-smoker. Your body starts to heal within 20 minutes of your last puff.',
    counter: 'Smoke-free and vape-free for [hours] hours',
    shareText: 'I reached a big goal today. Proud of myself.',
    button: 'Next',
  },
  staySafe: {
    title: 'Your first week: what to expect',
    body: [
      'Most people have cravings in the first days. Many also feel grumpy, restless, hungry or low. Some find it hard to sleep or focus.',
      'These are normal withdrawal signs. They are not dangerous [NHS]. They are worst in the first week. On average, they last 3 to 4 weeks [NHS].',
    ],
    helpsIntro: 'What helps:',
    helps: [
      'Play your SOS script and do 4-7-8 breathing.',
      'Drink water and eat regular meals.',
      'Keep your hands and mouth busy.',
      'Use your quit medicine every day, if you have one.',
    ],
    after: [
      'Low mood for more than 2 weeks? Talk to a doctor. Thoughts of hurting yourself? Tap SOS, then "I feel unwell".',
      'Chest pain, trouble breathing, signs of a stroke or a fit are never withdrawal. Call [local emergency number] straight away.',
    ],
    nrtLine:
      "Keep using your patch, gum, lozenge or spray as planned. It's a short-term medicine, not a slip. You lower the dose over a few weeks, then stop [NHS].",
    doctorLine: 'Keep following the plan from your doctor or pharmacist. Ask them to check your other medicines this week.',
    buttons: { contact: 'Add an emergency contact', ok: 'Got it' },
  },
  tonight: {
    title: 'Tonight',
    body: [
      'Eat a proper meal. Drink plenty of water.',
      'Tonight, keep away from the places where you used to smoke or vape.',
      'Go to bed at your usual time. Your night script plays 30 minutes before bed.',
      'Tomorrow morning, you wake up as a non-smoker. Your morning script is ready for you.',
    ],
    button: 'Go to Home',
  },
} as const;
