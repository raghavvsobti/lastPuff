/**
 * Days 1 to 7 copy, word for word from content/full_scripts.md.
 * Video scene tables come from the generated copy tree (see ./generated-modules.ts).
 */

export const PRIVACY_LINE = 'This card goes to whoever you share it with. Your name and smoking stay private.';
export const SHARE_BUTTON = 'Share my progress';
export const SHARE_NAME_TICK = 'Add the LastPuff name to this card.';
export const VIDEO_DONE = 'Done';

export const day1 = {
  truth: 'The edgy feeling comes from the last puff. The next puff only ends it.',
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
      'Saved. These are your triggers. Look at the list. Much of your smoking or vaping runs on a timetable, not on wanting one. From Day 8, we send help before your hardest time of day.',
  },
  liar: {
    cards: [
      {
        title: 'The craving is a liar',
        body: [
          'A craving says: "You need this."',
          'Here is the truth. A cigarette or a vape only ends the edgy feeling the last one left behind.',
          "Wait a few minutes, and the craving falls on its own. You don't have to smoke or vape to end it.",
          'Yes, it comes back. Over the weeks, it comes back weaker and less often [NHS].',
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
        /** Replaces the "But before each one" paragraph for vape-only users. */
        bodyVapeOnly: 'A vape has no end, so make one. Take your usual puffs, then put it down, out of your hand. Each time you pick it up again, stop for a few seconds first. Notice the craving. Ask yourself: "What is this feeling?"',
        bodyPregnant: [
          "You told us you're pregnant, trying for a baby or breastfeeding. So please don't smoke or vape. If you find it hard, tell your midwife or doctor this week. Nicotine replacement is an option with their advice [NHS].",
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
      'Day 1 done. You saw the trap for what it is. Every way out starts here. Day 2 opens in 12 hours. Tomorrow: six things people believe about nicotine. Which are false, and which are half true?',
    shareText: 'Day 1 of something good.',
  },
} as const;

export const day2 = {
  truth: 'Nicotine gives one thing. It ends the dip it made.',
  myths: {
    intro:
      'Here are 6 things people often believe about nicotine. Each one feels true. Some are false. Some are half true. For each one, tap True or False. There is no score. Then we look at what sits behind it.',
    options: { true: 'True', false: 'False' },
    items: [
      {
        myth: 'Smoking calms me.',
        answer: 'Half true',
        replyFalse:
          'Half true, and the missing half matters. A cigarette or a vape does calm you for a few minutes. But the tension it calms came from the last one wearing off. So it ends a stress it started. On average, people who stop smoking feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021].',
        replyTrue:
          'It does feel true, and it is half true. A cigarette or a vape calms you for a few minutes. Then the nicotine wears off, the tension climbs, and you need the next one. So it ends a stress the last one started. On average, people who stop smoking feel less anxious and less stressed a few weeks later than people who keep smoking [Cochrane 2021].',
        extraVapeOnly: 'This research is from people who stopped smoking. Vaping has less research so far [CDC]. The nicotine loop is the same.',
      },
      {
        myth: 'Nicotine helps me focus.',
        answer: 'Half true',
        replyFalse:
          'Half true. Nicotine does give a small, short lift in focus [Heishman 2010]. But most of what you feel is withdrawal ending. When nicotine wears off, your focus drops [NHS]. The next puff brings it back to normal, so it feels like a big boost. A few weeks after you stop, your focus settles without it [NHS].',
        replyTrue:
          'It feels this way, and it is half true. Nicotine gives a small, short lift in focus [Heishman 2010]. But your focus dropped in the first place because the last one wore off. This is withdrawal [NHS]. The next puff mostly brings you back to normal. A few weeks after you stop, your focus settles without nicotine [NHS].',
      },
      {
        myth: 'Smoking is my only break.',
        answer: 'False',
        replyFalse:
          'Right. The break is the good part. The fresh air, the pause, the chat. You keep all three. Here is the honest part. In the first weeks, a break with no cigarette or vape feels flat. It is the dip talking, not the break. On average, withdrawal lasts 3 to 4 weeks [NHS]. After this, a break feels like a break again.',
        replyTrue:
          'Lots of people feel this way. But look at what you love about the break. Stepping away. A breath of air. A chat with a friend. None of it needs nicotine. You keep the break. Here is the honest part. In the first weeks, a break with no cigarette or vape feels flat. It is the dip talking, not the break. On average, withdrawal lasts 3 to 4 weeks [NHS]. After this, a break feels like a break again.',
      },
      {
        myth: 'Vaping is harmless.',
        answer: 'False',
        replyFalse:
          'Right. Vaping is far less harmful than smoking for adults who switch completely [NHS]. But it is not harmless. Vape mist carries nicotine, tiny particles and metals like nickel, tin and lead [CDC]. Nicotine keeps you hooked. And nobody knows the long-term effects yet [NHS].',
        replyTrue:
          'Many people think so. Here is the fair picture. Vaping is far less harmful than smoking [NHS]. If you switched from cigarettes, you did your body a big favour. But less harmful is not the same as harmless. Vape mist carries nicotine, tiny particles and metals like nickel, tin and lead [CDC]. And nobody knows the long-term effects yet [NHS].',
      },
      {
        myth: 'Quitting means willpower and misery.',
        answer: 'Half true',
        replyFalse:
          'Half true. The first weeks do take some effort. But here is the part most people miss. You need willpower when you want something and hold yourself back. This week has a different aim. We check, one belief at a time, whether there is anything here to want. Less wanting means less willpower. Your body still needs time to settle. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. Quit medicines ease this part [Cochrane 2023]. After this, many people feel happier than before [Cochrane 2021].',
        replyTrue:
          'Lots of people fear this, and it is half true. The first weeks do take some effort. But here is the part most people miss. You need willpower when you want something and hold yourself back. This week has a different aim. We check, one belief at a time, whether there is anything here to want. Less wanting means less willpower. Your body still needs time to settle. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. Quit medicines ease this part [Cochrane 2023]. After this, many people feel happier than before [Cochrane 2021].',
      },
      {
        myth: 'I enjoy it.',
        answer: 'Half true',
        replyFalse:
          'Half true. Many people say they enjoy a few a day, often the first one or the one after a meal. Those come after the longest gaps, when the edgy feeling is strongest. So much of the good feeling is the edgy feeling going away [NIDA]. Here is a test. Today, count how many you enjoy, and how many you smoke or vape without noticing. Your own number is the answer.',
        replyTrue:
          'Fair. Some of them, you do enjoy. So test it. Think about your last 10. How many did you enjoy? And how many did you hardly notice? Many people say they enjoy a few a day, often the first one or the one after a meal. Those come after the longest gaps, when the edgy feeling is strongest. So much of the good feeling is the edgy feeling going away [NIDA]. Today, count how many you enjoy. Your own number is the answer.',
      },
    ],
    closing: "Six beliefs, six answers. Don't take our word for them. Your own next cigarette or vape is the test. Next, a short video.",
    button: 'Watch the video',
  },
  complete: {
    badge: 'Day 2: I know the truth',
    message:
      'Day 2 done. Six beliefs checked against the facts. One bad deal seen clearly. Tonight, check one belief against your own day. Day 3 opens in 12 hours. Tomorrow: how your body heals, and what smoke does inside it.',
    shareText: 'Day 2. Learning fast.',
  },
} as const;

export const day3 = {
  truth: "A craving falls on its own. You don't have to smoke or vape to end it.",
  facts: {
    intro: 'Here is what gets better after your last puff. Everyone heals at their own pace.',
    introVapeOnly: 'These cards come from studies of people who smoke. A vape has no smoke, so nobody has proved cards 1 to 5 for a vape. Here is what is known. One day after your last puff, the nicotine level in your blood drops to zero [CDC]. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS].',
    cards: [
      { big: '20 minutes', line: 'Your heart rate starts to come back to normal.', tags: ['NHS'] },
      { big: '48 hours', line: 'Your taste and smell start to get better.', tags: ['NHS'] },
      { big: '2 to 12 weeks', line: 'Blood flows better to your heart and muscles. Walking gets easier.', tags: ['NHS'] },
      { big: '1 year', line: "Your risk of a heart attack is about half a smoker's.", tags: ['NHS'] },
      { big: 'Why not cut down?', line: 'One cigarette a day still carries a big part of the heart risk of 20 a day. Stopping is what counts.', tags: ['Hackshaw 2018'] },
      { big: 'Both is not half', line: 'Smoking a few and vaping the rest does not protect your health. On Day 7, both go.', tags: ['CDC'], dualOnly: true },
    ] as { big: string; line: string; tags: string[]; dualOnly?: boolean }[],
    button: 'Next',
  },
  worry: {
    title: 'What worries me most',
    question: 'Which health risk worries you the most? Why?',
    helper: 'There is no wrong answer. It might be your lungs, your heart, your teeth, your breath, or something else.',
    placeholder: 'Write it here...',
    button: 'Save',
    helperVapeOnly: 'There is no wrong answer. It might be your heart, your lungs, being hooked, or not knowing the long-term effects.',
    reply: 'Saved. Stopping is the best single step you take for this worry. For most risks from smoking, your body starts to recover the day you stop [CDC]. Some harm heals fully, and some heals in part. A doctor tells you more about yours. Day 7 is close.',
    replyVapeOnly: 'Saved. Here is the good news about this worry. The day you stop, the nicotine stops. And the unknown risk stops growing. Day 7 is close.',
  },
  complete: {
    badge: 'Day 3: I choose my body',
    message:
      'Day 3 done. You looked at the hard facts and the hopeful ones. One more thing. Do you want a smoke or a vape right now? Many people do after today. Hard facts make you tense, and the trap offers to fix it. Notice the pull. It falls on its own. Day 4 opens in 12 hours. Tomorrow: your own numbers. Most people are surprised.',
    shareText: 'Day 3. Choosing my health.',
  },
} as const;

export const day4 = {
  truth: 'The break, the chat and the coffee were the good part. They stay. The cost goes.',
  calculator: {
    title: 'What smoking costs you',
    titleVapeOnly: 'What vaping costs you',
    pickUpsVapeOnly: 'about [pick-ups per year]',
    pickUpsLabelVapeOnly: 'times a year you reach for your vape. Each one takes seconds. Together, they show who is in charge.',
    intro:
      'These numbers come from what you told us on Day 0. They are not here to make you feel bad. The habit set the price, not you. They show you what is about to come back to you.',
    perYearLabel: 'spent on smoking and vaping each year',
    tenYearsLabel: 'the cost of your next 10 years of smoking and vaping, if nothing changes',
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
      "Saved. After Day 7, you'll see it on your Progress tab, with a bar which fills up as you save. Every day free moves it forward.",
  },
  complete: {
    badge: 'Day 4: My money, my time',
    message:
      'Day 4 done. You know what smoking and vaping cost you, in money and in minutes. Soon, both come back to you. And the good part of every break stays. Day 5 opens in 12 hours. Tomorrow: what to say when someone offers you a smoke or a vape.',
    shareText: 'Day 4. Taking back my time.',
  },
} as const;

export const day5 = {
  truth: 'You give up nothing you need. The friends, the chat and the tea all stay.',
  push: {
    cards: [
      {
        title: 'Why do people push?',
        body: [
          "Most people won't care if you don't smoke or vape. Many won't even notice.",
          'Most offers are habit or good manners. A short no ends them.',
          'Now and then, someone pushes. "Come out for a smoke." "One shisha won\'t hurt." "Try this flavour."',
          "Why? You don't need to know. Some people offer without thinking. Some want company. Some feel uneasy about their own smoking when you say no. None of it is about you.",
          'And look at what stays. The friends stay. The chat stays. The tea and the table stay. The smoke goes. Nothing more.',
        ],
      },
      {
        title: "You don't owe anyone a reason",
        body: [
          "You don't need to explain. You don't need to argue. You don't need to make anyone else stop.",
          'A short, friendly no is enough. The calmer you are, the faster people move on.',
          'Stopped before? A friend might laugh and say, "Again?" Let them. One short line ends it: "Yes, again. This time I have a plan."',
          'Not ready to tell anyone? Then don\'t. Order a drink, say "I\'m good, thanks", and keep it to yourself this month.',
        ],
      },
    ],
    button: 'Show me how',
  },
  sayNo: {
    intro:
      'Here are 4 short ways to say no. Swipe through them. Pick the one which sounds like you. Then say it out loud 3 times. A line you have said out loud comes out more easily when the moment arrives.',
    lines: ["No thanks, I don't smoke.", "I'm good, thanks.", "I'll come for the chat, not the smoke.", "No thanks, I'll have a tea."],
    linesVapeOnly: ["No thanks, I don't vape.", "I'm good, thanks.", "I'll come for the chat, not the vape.", "No thanks, I'll have a tea."],
    pick: 'Make this my line',
    afterPick: "Now say it out loud 3 times, the way you'd say it to a friend.",
    saidButton: 'I said it 3 times',
    reply: "Saved. It shows in your Day 7 script. After Day 7, it's in your Tools tab too.",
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
          "You keep the chat and the fresh air. You skip the smoke. Most people won't think twice about it. Standing in the smoke feels too hard this week? Then ask your boss for a coffee instead.",
          "Lots of people feel this pull. But a short, friendly no is far less awkward than it feels now. And one puff is how the trap opens again. Try this: go out for the air, say 'No thanks, I've stopped', and keep talking.",
          "Breaks with your boss matter, and you keep them. Only the smoke goes. Try this: go out for the air, say 'No thanks, I've stopped', and keep talking. Or ask your boss for a coffee instead.",
        ],
      },
      {
        situation: 'Friends invite you to a shisha night.',
        options: [
          'Skip the shisha café for the first 3 weeks. See the same friends somewhere else.',
          'Go, sit away from the pipe, order a juice or a tea, and leave after an hour.',
          'Share the shisha, only for tonight.',
        ],
        best: 0,
        replies: [
          'This is the safe choice for now. Withdrawal is worst in the first week. On average, it lasts 3 to 4 weeks [NHS]. The NHS says to stay away from your triggers most of all in the first 4 weeks [NHS]. Meet for food, a game or a drive. You keep the friends. After week 3, go back with your line ready.',
          'This works for many people after the first weeks. In week 1, a room full of smoke is a hard test. If you go, set a leaving time before you sit down. A drink in your hand stops most questions.',
          "It's kind to want to fit in. But one shisha is how the trap opens again. Your friends want you there, not your smoke. For the first 3 weeks, see them somewhere else.",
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
          'A smile and a short no is polite and clear. Most people respect it straight away.',
          "Respect matters, and it's kind to think of your host. But saying no politely is respectful too. Try this: smile, say 'No thanks, I've stopped', and pass it on.",
          "You don't owe anyone your story. A short, friendly 'No thanks, I've stopped' is enough. You decide who hears more, and when.",
        ],
      },
    ],
    closing: "You have your line. A short, friendly no is enough. One more line, for your own head. If a thought says 'one won't hurt', you answer: 'Not one puff.'",
    button: 'Finish Day 5',
  },
  complete: {
    badge: 'Day 5: I know how to say no',
    message:
      "Day 5 done. You have your line, and you've said it out loud. The friends, the chat and the tea all stay. Day 6 opens in 12 hours. Tomorrow: the medicines which help, and your tools for cravings and sleep.",
    shareText: 'Day 5. I have my line.',
  },
} as const;

export const day6 = {
  truth: 'A craving is a wave. It rises, it peaks, and it falls on its own.',
  breathing: {
    title: '4-7-8 breathing',
    intro:
      'This is your calm-down tool. Use it any time a craving hits. It takes about 80 seconds. Sit or stand. Let your shoulders drop. Lung or heart problems, or pregnant? Skip the hold. Breathe in for 4 and out for 6. Feel dizzy? Stop and breathe normally.',
    start: 'Start',
    phases: { in: 'Breathe in', hold: 'Hold', out: 'Breathe out' },
    round: 'Round [1] of 4',
    voice: 'Breathe in through your nose. Hold it gently. Now let it out slowly through your mouth.',
    after:
      "Notice how you feel now, compared to a minute ago. After Day 7, this tool opens after every SOS script. It's in your Tools tab too.",
    again: 'Do it again',
    done: 'Done',
  },
  sleep: {
    cards: [
      {
        title: 'Sleep without nicotine',
        body: [
          'Some people sleep badly for the first nights after they stop. You might wake up more or have strange dreams. Others sleep as normal. If it happens to you, it is normal withdrawal [NHS].',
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
        /** Replaces habit 3 for vape-only users (the coffee effect comes from smoke). */
        habit3VapeOnly: 'No coffee, tea or energy drinks after 2 pm.',
        tags: ['NHS', 'Kroon 2007'],
      },
    ],
    button: 'Got it',
    badNights:
      "You've had 3 hard nights in a row. It's tough, and it's common after stopping. Sleep usually gets better within a few weeks [NHS]. Try the Sleep reset. It takes 5 minutes to set up.",
    badNightsButtons: { reset: 'Start sleep reset', notNow: 'Not now' },
    firstWeekLine: 'Bad sleep and thoughts of hurting yourself or ending your life? Get support now. Tap SOS, then "I feel unwell".',
    twoWeeks:
      'Your sleep has been hard for 2 weeks. Please talk to a doctor. Poor sleep has good treatments, and most don\'t need sleeping pills [AASM 2017].',
    twoWeeksButtons: { doctor: 'Find a doctor', notNow: 'Not now' },
  },
  medicines: {
    cards: [
      {
        title: 'Medicines which help',
        body: [
          'A quit medicine is strong help. With a stop smoking service, it is stronger still [NHS]. Using one is not cheating. It is treatment.',
          'Stopping has two parts. One part is in your head: the belief you need a cigarette or a vape. The lessons deal with this part. The other part is in your body, which is used to nicotine. A quit medicine eases this part while it settles.',
          'Nicotine keeps you hooked. The smoke does the damage. So nicotine from a patch or gum is far safer than a cigarette [NHS].',
          'Nicotine replacement: a patch, gum, lozenge or mouth spray. It gives you nicotine without the smoke [NHS].',
          'Varenicline: a tablet from a doctor. It eases cravings and makes smoking feel less rewarding [NHS].',
          'Cytisine: a tablet made from a plant. It works in a similar way to varenicline [Cochrane 2023]. It is not sold in every country. It is not offered to people under 18, or aged 66 and over [NICE NG209].',
          'Bupropion: a tablet from a doctor. It helps too, but less than varenicline [NICE NG209].',
          'The best ones about double your chance of stopping for good, compared with no medicine [Cochrane 2023]. A patch plus a fast one, like gum or spray, works better than one kind alone [Cochrane 2019].',
        ],
        bodyVapeOnlyExtra: 'The numbers on this card come from studies of people who smoke. The research on stopping vaping is newer. Want to stop vaping in one step? The NHS says to ask a pharmacist about nicotine replacement [NHS].',
      },
      {
        title: 'How to get them',
        body: [
          'Ask today. Talk to a doctor or pharmacist, and tell them your stop day.',
          'Tablets start before your stop day. Varenicline starts 1 to 2 weeks before it [NICE NG209]. So if your doctor gives you a tablet and a later stop day, their day comes first. Keep your lessons, and do Day 7 on their day.',
          'Nicotine replacement starts on your stop day, after your last puff. Ask a pharmacist for it today. Use enough to stop the cravings. Use it every day for at least 12 weeks [NHS]. Lower the dose near the end, as the leaflet says. Need it for longer? This is allowed [NICE NG209].',
          'A stop smoking service gives you medicine and support together. With both, you are up to 3 times more likely to stop [NHS].',
        ],
      },
    ],
    linePregnant:
      "You told us you're pregnant, trying for a baby or breastfeeding. So varenicline, bupropion and cytisine are not for you. Nicotine replacement is an option with your midwife's or doctor's advice [NHS].",
    smallPrint: 'Every medicine has side effects. Read the leaflet. LastPuff does not replace a doctor.',
    buttons: { clinic: 'Find a clinic near me', ok: 'Got it' },
  },
  record: {
    title: 'Record your script',
    intro:
      "Hearing your own voice helps you believe the words. You'll read your main craving script out loud. LastPuff saves it. After Day 7, it plays when you tap SOS.",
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
    replyAppVoice: 'Okay. The app voice plays your script. Record your own any time after Day 7, in the Tools tab.',
  },
  complete: {
    badge: 'Day 6: I am ready',
    message:
      "Day 6 done. You know how to ride a wave, calm your body and sleep better. A craving falls on its own. Tomorrow is your last puff. Bring one cigarette, or your vape, to tomorrow's lesson. Nothing more. Don't buy any. None left? Good. Do Day 7 without one. Spare packs, cartons or pods at home? Put them by the door tonight, ready for tomorrow's bag.",
    lineVapers: "Don't buy a new pod or a new disposable for tomorrow. What is left in your vape is enough.",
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
  truth: 'A puff ends the dip the last one made. Nothing more. You give up nothing you need.',
  beforeStart: {
    title: 'Before you start',
    intro: 'Today is Day 7. Three quick checks first.',
    doctorLine: 'Have you talked to a doctor or pharmacist about stopping? If they gave you a plan, their plan comes first today.',
    doctorChoice: { talked: 'I have talked to a doctor or pharmacist', notYet: 'Not yet, go on' },
    replyTalked: 'Good. Their plan comes first today.',
    replyNotYet: "Okay. Stopping today is still the right step for you. Call your doctor or pharmacist today or tomorrow. Say this: 'I stopped smoking today. Please check my medicines.' Smoke makes your body clear some medicines faster. After you stop, some doses need a check within a week [NHS SPS 2023] [NICE NG209]. Do not change a dose on your own.",
    yes: 'Yes',
    no: 'No',
    q1: {
      text: "Are you somewhere you're allowed to smoke or vape, outside and away from children?",
      replyYes: 'Good. Next question.',
      replyNo: 'Please go outside, away from children and other people, before you start. Or do this lesson later.',
      buttonsNo: { outside: "I'm outside now", later: "I'll do it later" },
    },
    q2: {
      text: 'Has a doctor or pharmacist given you a quit medicine?',
      replyYes:
        "Good. It's medicine, not a slip. Take it exactly as they told you, for the full course. Using nicotine replacement? Start it after your last puff today. Taking a tablet? Keep to the days your doctor gave you. Not sure when to start? Ask your pharmacist today.",
      replyNo: 'Okay. Want help with cravings? Ask a pharmacist about nicotine replacement today. One more question.',
    },
    q3: {
      text: 'Do you want to do Day 7 without a last puff?',
      replyYes: "You do today's lesson without a cigarette or vape. You already know what a puff gives you.",
      replyNo: 'All set.',
    },
    button: 'Next',
  },
  getReady: {
    title: 'Today is the day',
    body: [
      'You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.',
      'Today, you test one last cigarette or one last vape, with your full attention. Then you clear out everything you use to smoke or vape.',
      'Why one last puff? You check the promise one final time, with your eyes open. Want to skip it? Tap "I don\'t have one".',
    ],
    needIntro: 'Here is what you need:',
    need: [
      "One cigarette, or your vape for one last session. Nothing more. Don't buy any for this.",
      'A bag for everything you clear out: lighters, packs, pipes, tobacco.',
      'A second bag if you vape: for devices, pods, liquid, chargers and batteries.',
      'A quiet place outside, away from children.',
      '30 minutes.',
      'Your phone on silent, with other apps closed.',
    ],
    needVapeOnlyIndex: 2,
    afterNeed: 'The first bag goes in the bin outside. The second bag goes to a battery or e-waste bin, not your household bin. A vape has a battery, and in a household bin it is a fire risk [US EPA].',
    noneHint: 'No cigarette or vape with you? Tap "I don\'t have one".',
    lineVapers:
      'Your last session is 3 slow puffs, not a whole pod. A vape has no end, so you give it one. With heated tobacco, use one stick. After it, your device, pods, liquid and charger go in the second bag. Take this bag to a battery or e-waste bin, or to a shop which takes vapes back. No time today? Give the bag to someone you trust until you do.',
    lineShisha:
      'A full shisha session is too long for this lesson. Do Day 7 without a last puff. Tap "I don\'t have one". Then put your shisha pipe, hose, coals and tobacco in the bag.',
    lineMidwakh: 'Fill your midwakh once, with one small pinch of dokha. After it, the pipe and the rest of your dokha go in the bag.',
    buttons: { ready: "I'm ready", none: "I don't have one" },
    noSmokeBody: [
      'You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.',
      "Today, you do this lesson without a cigarette or vape. You already know what a puff gives you. You don't need one more to check.",
      'You need a quiet place, a bag for anything you still have, and 30 minutes. Put your phone on silent.',
      'Still have a vape, pods or batteries? They go in their own bag, to a battery or e-waste bin. Not your household bin [US EPA].',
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
      "I don't smoke or vape, from today.",
      'I give up nothing I need. I relax, I focus and I take my breaks without a puff.',
      'Not one puff. I choose my health, my people and my future.',
    ],
    ownLineLabel: 'Add your own line (optional)',
    ownLinePlaceholder: 'For example: "I choose clean air for my kids."',
    signLabel: 'Sign here',
    buttons: { clear: 'Clear', sign: 'Sign my promise' },
    reply: 'Signed on [date] at [time]. Your counter starts now.',
  },
  celebration: {
    badge: 'Free',
    title: "You don't smoke or vape",
    message: "You did Day 7. You don't smoke or vape. This is who you are now. Within 20 minutes of a last cigarette, the pulse starts to settle. Within 8 hours, the carbon monoxide in the blood falls by half [NHS].",
    messageVapeOnly: "You did Day 7. You don't vape. This is who you are now. From this minute, no more vapour goes into your body.",
    counter: 'Smoke-free and vape-free for [hours] hours',
    shareText: 'I reached a big goal today. Proud of myself.',
    button: 'Next',
  },
  staySafe: {
    title: 'Your first week: what to expect',
    body: [
      'You stopped. From here, your body gets used to life without smoke or vapour. This is recovery. Here is how it feels, so nothing surprises you.',
      'In the first days, you get cravings. Some people also feel grumpy, restless, hungry or low. Some find it hard to sleep or focus. Others feel fine.',
      'These signs mean nicotine is leaving your body. They are not dangerous [NHS]. They are worst in the first week. On average, they last 3 to 4 weeks [NHS]. Each one passes without a puff.',
      'Less common: more coughing for a while, feeling dizzy, mouth ulcers or constipation. They pass too [NHS]. Ask a pharmacist if one bothers you.',
    ],
    helpsIntro: 'What helps:',
    helps: [
      'Use your quit medicine every day, if you have one. Use the full course.',
      'Play your SOS script and do 4-7-8 breathing.',
      'Drink water and eat regular meals.',
      'Keep your hands and mouth busy.',
      'Have less coffee, tea and energy drinks this week. After you stop smoking, the same cup feels stronger [Kroon 2007].',
      'For the first 2 weeks, drink less alcohol, or none. After a drink, saying no is harder [NCI].',
    ],
    /** Index of the coffee line in `helps`, hidden for vape-only users (a tobacco smoke effect). */
    coffeeIndex: 4,
    /** Hidden for vape-only users (a tobacco smoke effect). */
    medicineCheck: 'Take a medicine every day for another illness? Tell your doctor or pharmacist this week: "I stopped smoking." Smoke makes your body clear some medicines faster. After you stop, some doses need a check within a week [NHS SPS 2023] [NICE NG209]. Do not change a dose on your own.',
    after: [
      'Low mood for more than 2 weeks? Talk to a doctor.',
    ],
    supportLine: 'Thoughts of hurting yourself or ending your life? Tap "Get support now". Or tap SOS, then "I feel unwell".',
    emergencyLine: 'Chest pain, trouble breathing, signs of a stroke or a fit are never withdrawal. Call [local emergency number] straight away.',
    lineVapeOnly: 'Did you vape to get off cigarettes? One rule for hard days: never swap back to cigarettes. Smoking is far more harmful than vaping [NHS]. Strong pull? Play your script, breathe 4-7-8 and use your quit medicine first.',
    nrtLine:
      "Keep using your patch, gum, lozenge or spray as planned. It's medicine, not a slip. Use enough to stop the cravings, every day, for at least 12 weeks [NHS]. Lower the dose near the end, as the leaflet says.",
    doctorLine: 'Keep following the plan from your doctor or pharmacist. Call them this week and say: "I stopped smoking. Please check my medicines." Some doses need a check within a week of stopping [NHS SPS 2023] [NICE NG209].',
    buttons: { contact: 'Add an emergency contact', support: 'Get support now', ok: 'Got it' },
  },
  tonight: {
    title: 'Tonight',
    body: [
      'Eat a proper meal. Drink plenty of water.',
      'Tonight, stay out of your old smoking or vaping spot. Sit somewhere new. Vaped all over your home? Change one small thing. Put a glass of water where your vape used to sit.',
      'Skip alcohol tonight. After a drink, saying no is harder [NCI].',
      'Go to bed at your usual time. Your night script plays 30 minutes before bed.',
      "Tomorrow morning, you wake up as a person who doesn't smoke or vape. Your morning script is ready for you.",
    ],
    button: 'Go to Home',
  },
} as const;
