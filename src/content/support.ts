/**
 * Life coach, WhatsApp groups and Emergency copy, word for word from
 * content/full_scripts.md.
 */

export const coach = {
  card: {
    title: 'Your coach',
    nextCheckIn: 'Next check-in: [date]',
    button: 'Message your coach',
    smallPrint: 'Replies within 12 hours. In an emergency, call [local emergency number].',
  },
  chat: {
    header: '[coach name], your coach',
    placeholder: 'Type a message...',
    voiceNote: 'Hold to talk',
    replyTime: 'Usually replies within 12 hours',
    banner: 'Your coach is not a doctor. In an emergency, call [local emergency number].',
  },
  book: {
    /** Screen-reader label of the calendar button in the chat header (canvas: CoachChat). */
    entryLabel: 'Book a call',
    title: 'Book a call with [coach name]',
    line: 'Pick a time which suits you.',
    q1: 'How long?',
    durations: ['15 minutes', '30 minutes'],
    q2: 'Pick a day',
    q3: 'Pick a time',
    smallPrint: 'Times are in your time zone ([time zone]).',
    button: 'Book this time',
    reply: "Booked. We'll remind you 1 hour before.",
  },
  rate: {
    title: 'How was your chat?',
    placeholder: 'Anything we should do better?',
    button: 'Send',
    reply: 'Thanks. This helps us help you.',
  },
  outOfHours:
    '[coach name] is away right now and replies within 12 hours. Having a craving? Tap SOS for your script. Chest pain or trouble breathing? Call [local emergency number]. Thoughts of hurting yourself? Call [local crisis line].',
  messages: {
    welcome:
      "Hi [first name], I'm [coach name], your coach for the next few months. I help you plan for the hard moments. Do Day 1 when it opens. Already stopped? Stay stopped. What brings you here? Reply any time.",
    day3: "Hi [first name], you're halfway through the lessons. What has surprised you so far?",
    day6: 'Hi [first name], Day 7 is next. Have you asked a doctor or pharmacist about a quit medicine yet? Nicotine replacement eases cravings and withdrawal [NHS]. Want help finding a stop smoking service near you?',
    day7: '[first name], you stopped today. How are you tonight? Cravings are often strongest in the first days. Each one falls on its own. Your SOS script is ready. I reply within 12 hours.',
    day14:
      "Two weeks, [first name]. How have your hard times of day been? And how is your mood? Feeling low on most days? Tell me, and talk to a doctor. Let's make a plan for your toughest time. Want to book a short call?",
    day30:
      'One month free, [first name]. What has changed for you? Money, time, sleep, mood? Tell me one thing. One warning for this stage: the craving now says one is safe. It is the same craving. Not one puff.',
    day90:
      "Three months, [first name]. Let's plan for what's coming: holidays, weddings, stressful weeks. What's on your calendar which worries you?",
    slip: 'Hi [first name], I saw you logged a slip. One slip is not the end. It shows us where the trap still has a hook. Have you got rid of what was left? Want to talk through what happened? No judgement.',
  },
} as const;

/** Join request while no invite link is set. Saved on the phone only. */
export const whatsappRequest = {
  title: 'Ask to be added',
  body: 'Our WhatsApp groups open soon. Leave your number, and our team adds you to a group when they do.',
  nameLabel: 'Your first name',
  numberLabel: 'Your WhatsApp number',
  numberHelper: 'Start with + and your country code, for example +971 50 123 4567.',
  numberError: 'Please check the number. Start with + and your country code.',
  tick: 'I agree. LastPuff keeps my first name and WhatsApp number to add me to a group. Everyone in the group sees my number.',
  button: 'Ask to be added',
  savedTitle: 'Request saved',
  savedBody: 'Your name and number are saved on this phone. Nothing is sent yet. When our groups open, the app asks you once more, then sends them to our team.',
  savedLine: 'Requested on [date].',
  remove: 'Remove my request',
  removed: 'Removed. Your number is no longer saved.',
};

export const whatsapp = {
  title: 'Join a group',
  body: [
    'Talk with 20 to 30 people who started this week. Share wins. Ask for help on hard days.',
    'One of our trained team runs each group.',
  ],
  knowIntro: 'Before you join, please know:',
  know: [
    'Everyone in the group sees your phone number and your WhatsApp name.',
    'What you share is seen by everyone in the group.',
    'You are free to leave at any time.',
  ],
  private: 'Prefer to stay private? Use our in-app group chat. Nobody sees your number there.',
  choose: 'Choose a group:',
  language: 'Language',
  groupType: 'Group type',
  groupTypes: ['Everyone', 'Women only', 'Men only'],
  tick: 'I understand my phone number is visible, and I agree to the group rules.',
  buttons: { join: 'Join on WhatsApp', inApp: 'Use the in-app chat instead', notNow: 'Not now' },
  rules: {
    intro: 'Welcome to the group. A few rules keep this a safe place for everyone.',
    items: [
      'Be kind. No shaming, ever.',
      'No photos, videos or stories which make others want to smoke or vape.',
      'No selling or ads.',
      'No medical advice. Ask a doctor or pharmacist instead.',
      'What is shared here stays here. No screenshots.',
      "Feeling unwell, or in danger? Don't wait for a reply here. Tap SOS in LastPuff, or call your local emergency number.",
    ],
    moderator: 'Your moderator is [moderator name]. Message them with any problem.',
  },
} as const;

/** The crisis card ("You're not alone"). Opens from "I feel unwell", the mood card, the coach word list and the doctor card. */
export const crisis = {
  title: "You're not alone",
  body: [
    "Thank you for telling us. You matter, and you don't have to carry this on your own.",
    'Please talk to someone now. These people are trained to help, day or night. The call is private.',
  ],
  call: 'Call [local crisis line]',
  callContact: 'Call my emergency contact ([contact name])',
  callEmergency: 'Call [local emergency number] if you are in danger right now',
  waitTitle: 'While you wait:',
  wait: [
    'Stay with someone, or go where there are other people.',
    'Put anything you might use to hurt yourself out of reach.',
    'Try not to drink alcohol or use drugs right now. They make these thoughts stronger and make acting on them more likely.',
  ],
  footer: 'LastPuff does not replace a doctor.',
} as const;

export const emergency = {
  entry: {
    label: 'I feel unwell',
    question: 'Do you have any of these right now? Chest pain or tightness. Trouble breathing. A fit. Or a sign of a stroke: a drooping face, a weak arm or slurred speech [NHS].',
    yes: 'Yes',
    no: 'No, I have a craving',
    crisis: 'I have thoughts of hurting myself or ending my life',
    lineUnder: 'Thoughts of hurting yourself or ending your life? Tap the last button. It opens help straight away.',
    linkUnder: 'I feel unwell in another way',
  },
  title: 'Get help now',
  lead: 'If you have any of these signs, call [local emergency number] now.',
  signs: [
    'Chest pain or tightness. It might spread to your arm, neck, jaw or back.',
    'Trouble breathing, or breathing which gets worse fast.',
    'Signs of a stroke: one side of the face drooping, a weak arm, or slurred speech [NHS].',
    'A fit (seizure): shaking you have no control over, or passing out.',
  ],
  call: 'Call [local emergency number] now',
  callContact: 'Call my emergency contact ([contact name])',
  addContact: 'Add an emergency contact',
  tell: 'Tell them which signs above you have. Tell them: "I stopped smoking on [date of last puff]." Tell them about any quit medicine you take.',
  tellVapeOnly: 'Tell them which signs above you have. Tell them: "I stopped vaping on [date of last puff]." Tell them about any quit medicine you take.',
  whyVapeOnlyNeverSmoked: 'Stopping nicotine does not cause these signs. Withdrawal is not dangerous [NHS]. These signs need a doctor straight away. Getting help fast keeps you safe.',
  tellNoDate: 'Tell them which signs above you have. Tell them if you smoke or vape, and about any quit medicine you take.',
  waitTitle: 'While you wait:',
  wait: [
    'Do not stay alone. Ask someone to stay with you.',
    'Do not drive.',
    'Sit or lie down somewhere safe.',
    'Open the front door if you are able, or tell someone where you are.',
  ],
  fitTitle: 'If someone else is having a fit:',
  fit: [
    'Move hard or sharp things away from them. Put something soft under their head.',
    'Do not hold them down. Do not put anything in their mouth.',
    'When the shaking stops, gently roll them onto their side.',
    'Stay with them until help arrives. [NHS]',
  ],
  why: 'Stopping nicotine does not cause these signs. Withdrawal is not dangerous [NHS]. But smoking raises the risk of heart attack and stroke for years [CDC]. These signs need a doctor straight away. Getting help fast keeps you safe.',
  notEmergency: {
    heading: 'Feeling unwell, but none of the signs above?',
    text: 'Cravings, feeling grumpy or restless, poor sleep, low mood, hunger and poor focus are common after stopping. They are not dangerous, and they pass [NHS]. Some people cough more for a short time as the lungs clear [NHS]. Side effects from a quit medicine, like feeling sick or strange dreams? Call your pharmacist or doctor today [NHS]. On a quit tablet, and you start to feel low, angry or anxious? Call a doctor today [NHS]. Low mood on most days for more than 2 weeks? Talk to a doctor.',
    helpline: 'Call a helpline',
    doctor: 'Find a doctor',
  },
  footer: 'LastPuff does not replace a doctor.',
} as const;

/** Play release-only service availability, source copy above; no live coach backend. */
export const playCoach = {
  title: 'Coach support',
  notice: 'Live coach chat and call booking are not available in this version. No message is sent and no call is scheduled. If you need urgent help, contact local emergency services.',
  urgent: 'Urgent help',
} as const;

export const playLocalDeletion = {
  notice: "Deleting this device's app data does not delete a cloud account created in an earlier version. Use the former cloud-enabled app's account deletion option or contact support using the privacy policy.",
  done: 'Local data deleted. Any previous cloud account is unchanged.',
} as const;
