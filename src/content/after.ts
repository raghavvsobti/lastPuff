/**
 * "After Day 7" copy: check-in, Progress, milestones, healing timeline, Tools,
 * hard-time plan and slip flow. Word for word from content/full_scripts.md.
 */
import { table } from './source';

export const checkIn = {
  title: 'Daily check-in',
  intro: '30 seconds. Four quick taps.',
  questions: [
    { text: 'How are you today?', options: ['Great', 'OK', 'Hard'] },
    { text: 'How did you sleep last night?', options: ['Well', 'OK', 'Badly'] },
    { text: 'Any cravings since yesterday?', options: ['None', 'A few', 'Strong'] },
    { text: 'Still free of smoking and vaping since your last check-in?', options: ['Yes, still free', 'No, I had some'] },
  ],
  unwellLink: 'Chest pain, trouble breathing, or thoughts of hurting yourself? Tap here.',
  replies: {
    hard: 'Hard days are common in the first weeks. They pass. Your script is next.',
    aFew: 'A few cravings are normal. You rode them. Each one fell on its own.',
    default: 'Day [day X] free. See you tomorrow.',
  },
  button: 'Done',
} as const;

export const progress = {
  title: 'Your progress',
  days: { label: 'days free of smoking and vaping', zero: 'Your first day starts now.', total: 'Total free days: [total free days]' },
  money: { value: 'about [money saved]', label: 'saved so far' },
  goal: {
    withPrice: '[goal]: [percent]% there',
    noPrice: '[goal]. Add a price to see the bar fill.',
    noPriceButton: 'Add a price',
    none: 'Add a goal to see your savings grow toward it.',
    noneButton: 'Add a goal',
    reached: "You've saved enough for [goal]. It is yours.",
    reachedButton: 'Set a new goal',
  },
  uses: {
    value: 'about [cigarettes not smoked]',
    label: 'cigarettes and vapes not used',
    labelVapeOnly: 'times you did not reach for a vape',
    helper: 'Based on the [uses per day] a day you told us about on Day 0.',
  },
  healing: { title: 'Your body is healing', line: 'Next win in [N] days: [next win title]', button: 'See all' },
} as const;

export interface MilestoneScreen {
  day: number;
  badge: string;
  title: string;
  message: string;
  button: string;
}

export const milestones: MilestoneScreen[] = table('After Day 7 > Milestone screens').map((r) => ({
  day: Number(r['Day']),
  badge: r['Badge'],
  title: r['Title'],
  message: r['Message'],
  button: r['Button'],
}));

export const milestoneExtras = {
  day7ShareText: 'One week. Still going.',
  day30Card: { title: '30 days. A new start.', line: 'One month free. Proud of myself.', button: 'Share' },
  story: {
    title: 'Share your story',
    body: 'Your story helps people who are where you were. Write a few lines about how you stopped. What helped? What was hard? Our team reads every story before it goes up. We never show your full name.',
    placeholder: 'My story...',
    send: 'Send my story',
    notNow: 'Not now',
    reply: "Sent. We'll let you know when it's live.",
  },
  mentor: {
    title: 'Become a mentor',
    body: "Mentors share what worked for them in the Community tab. You don't give medical advice. You listen, and you share your own story. We give you a short training first.",
    yes: 'Yes, tell me more',
    notNow: 'Not now',
    reply: "Noted. We'll message you with the next steps.",
  },
} as const;

export const timeline = {
  title: 'Your body is healing',
  intro: 'Here are the health wins you have reached since your last puff.',
  smallPrint: 'For most people. Every body heals at its own pace.',
  lineVapeOnly: 'These wins come from studies of people who stopped smoking. Vaping is far less harmful than smoking, and it is newer, so there are fewer numbers for it [NHS]. Vapour has no carbon monoxide [NHS]. So the carbon monoxide, heart and cancer cards are about smoke. They are not about you. What is true for you: stopping a vape brings the same withdrawal signs as stopping smoking, and they pass [NHS]. Your free days and your money count from day one. Did you smoke before you vaped? Those wins began the day you stopped smoking.',
  reached: 'Reached',
  coming: 'In [N] days',
  comingHours: 'In [hours] hours',
  source: 'Source',
} as const;

const HOUR_IN_DAYS = 1 / 24;
/** Each "When" label in days. Steps under a day use fractions, so wins count in hours on the first day. */
const WHEN_TO_DAYS: Record<string, number> = {
  '20 minutes': HOUR_IN_DAYS / 3,
  '8 hours': 8 * HOUR_IN_DAYS,
  '48 hours': 2,
  '72 hours': 3,
  '1 week': 7,
  '2 to 12 weeks': 14,
  '1 to 9 months': 30,
  '9 months': 270,
  '1 year': 365,
  '5 years': 1825,
  '10 years': 3650,
  '15 years': 5475,
};

export interface HealthWin {
  id: string;
  when: string;
  days: number;
  icon: string;
  text: string;
  tags: string[];
}

/** The timeline cards in time order, parsed from the "Body healing timeline" table. */
export const healthWins: HealthWin[] = table('After Day 7 > Body healing timeline').map((r, i) => {
  const days = WHEN_TO_DAYS[r['When']];
  if (!days) throw new Error(`Unknown timeline step "${r['When']}"`);
  return {
    id: `win-${i + 1}`,
    when: r['When'],
    days,
    icon: r['Icon'],
    text: r['Text on the card'],
    tags: Array.from(r['Source'].matchAll(/\[([^\]]+)\]/g), (m) => m[1]),
  };
});

export const tools = {
  title: 'Your tools',
  rows: {
    sos: { label: 'SOS script', line: 'Your main craving script. Tap when a craving hits.', action: 'Play' },
    triggerScripts: { label: 'Trigger scripts', line: 'Short scripts for coffee, meals, stress, driving and more.', action: 'Open' },
    lies: { label: 'Craving lies', line: 'What a craving says, and the truth.', action: 'Open' },
    breathing: { label: '4-7-8 breathing', line: 'About 80 seconds to calm your body.', action: 'Start' },
    noLine: { label: 'My no line', action: 'Change' },
    plan: { label: 'My hard-time plan', action: 'Set my plan' },
    record: { label: 'Record my script', line: 'Hear your own voice when you need it.', action: 'Record' },
    sleep: { label: 'Sleep help', line: '4 habits for better sleep.', action: 'Open' },
    medicines: { label: 'Quit medicines', line: 'Patches, gum, sprays and tablets which help.', action: 'Open' },
    slip: { label: 'I smoked or vaped', line: "Tell us. We'll help you start again.", action: 'Open' },
    unwell: { label: 'I feel unwell', line: 'Chest pain, trouble breathing, or thoughts of hurting yourself? Tap here.', action: 'Open' },
  },
} as const;

export const hardTimePlan = {
  title: 'My hard-time plan',
  question: 'What will you do at [hardest time] instead of smoking or vaping?',
  helper: 'Pick one or write your own.',
  options: ['Drink a glass of cold water', 'Go for a short walk', 'Chew gum or eat a crunchy snack', 'Call or text someone', 'Do 4-7-8 breathing'],
  other: 'Other',
  otherPlaceholder: 'Write your own',
  button: 'Save my plan',
  reply: 'Saved. Your scripts remind you of this plan.',
} as const;

export const slip = {
  thanks: {
    title: 'Thanks for telling us',
    body: "One slip is not the end. What you do in the next hour matters most. Let's take this one step at a time.",
    lineMedicine: 'Using a patch, gum or a tablet? Keep using it. It is safe to stay on nicotine replacement after a slip, and it helps you get back on track [NCI].',
    lineVape: 'One rule for hard days: never swap back to cigarettes. Smoke is far more harmful than a vape [NHS]. Did you stop smoking with a vape? Going back to the vape for a while is much better than going back to smoking [NHS].',
    button: 'Next',
  },
  howMuch: {
    question: 'How much did you smoke or vape?',
    options: ['A puff or two', 'One cigarette or one vape session', 'More than one, or on more than one day'],
    replyLight: "Noted. Let's look at what happened.",
    replyHeavy:
      "Many people slip on the way to stopping for good [CDC]. Let's look at what happened, then start again now.",
    button: 'Next',
  },
  what: {
    question: 'What happened right before you smoked or vaped? Tick all which fit.',
    options: [
      'I felt stressed',
      'I had a coffee',
      'I had finished a meal',
      'I was drinking alcohol',
      'I was with people who smoked or vaped',
      'Someone offered me one',
      'It was my hard time of day',
    ],
    other: 'Other',
    otherPlaceholder: 'Write your own',
    button: 'Save',
    reply: "Saved. We've added this to your triggers. Now we know where the trap still has a hook.",
  },
  counts: {
    title: 'Your progress still counts',
    big1: 'Free days so far: [total free days]',
    big2: 'Your new run starts now.',
    body: 'Those days happened. Nothing takes them back. Your health wins stay on your timeline. One slip does not undo them. What you do next decides the rest.',
    button: 'Next',
  },
  help: {
    title: 'What would help now?',
    lineAbove: 'First, what is left. Cigarettes, tobacco, pods or a vape near you? Get them out of your home now, before anything else. Cigarettes and tobacco go in the outside bin. A vape goes to a battery or e-waste bin.',
    buttons: {
      script: 'Play my slip script',
      redo: 'Redo Day 6 and Day 7',
      medicines: 'Ask about quit medicines',
      coach: 'Message my coach',
      ok: "I'm OK, back to Home",
    },
    replyRedo: 'Day 6 is open now. You stay stopped while you redo them. No cigarette and no vape between now and Day 7. This time, Day 7 has no last puff. You do it with your reasons.',
    replyOk: 'Your new run starts now. You know how to do this.',
  },
} as const;
