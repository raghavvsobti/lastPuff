/**
 * Daily exercises from content/exercises.md, word for word.
 * The smoking diary (D.1 to D.7) and urge surfing (O1) are copied here; the daily
 * "Today in real life" tasks and their next-day check-ins are parsed from the
 * generated tree (src/content/generated/exercises.json), never retyped.
 * Placeholders such as [slider 1] are filled at render time by fill().
 */
import tree from './generated/exercises.json';

import type { Section } from './source';

const sections = (tree as unknown as { sections: Record<string, Section> }).sections;
function sectionOf(prefix: string): Section {
  const key = Object.keys(sections).find((k) => k.startsWith(prefix));
  if (!key) throw new Error(`Exercise section not found: "${prefix}"`);
  return sections[key];
}
const field = (s: Section, label: string): string | undefined => s.fields.find((f) => f.label === label)?.value;
const unquote = (v: string) => v.replace(/^"(.*)"$/, '$1');

export const diary = {
  d1: {
    title: 'Since last time',
    body: 'A quick, honest log. Only you see it.',
    question: 'Did you smoke or vape since your last lesson?',
    yes: 'Yes',
    no: 'No',
    replyNo: "Thanks for logging. A gap is fine. Keep things as they are this week. There's no need to cut down yet. Day 7 is your stop day.",
    replyNoPregnant:
      'Thanks for logging. A day without smoking is the best step for you and your baby. Keep it going. Your midwife or doctor helps, and nicotine replacement is an option with their advice. [NHS]',
    next: 'Next',
  },
  d2: {
    title: 'What did you use?',
    chips: ['Cigarettes', 'Vape', 'Heated tobacco', 'Shisha', 'Midwakh or dokha', 'Other'],
    stepperLabel: 'How many times in all?',
    helper: 'Count each cigarette as one. Tap the picture to check the rest.',
    picture: 'One time is one cigarette. Or one vape session, a few puffs in a row. Or one heated tobacco stick. Or one shisha session. Or one midwakh pipe.',
    more: 'More than 60',
    next: 'Next',
    lineVapers: 'Lost count of your vape? Give your best guess. A guess is fine.',
  },
  d3: {
    title: 'When and where?',
    timeLabel: 'What time was your first one after you woke up?',
    whereLabel: 'Where were you most?',
    where: ['Home', 'Car', 'Work', 'Outside a café or restaurant', "A friend's home", 'Other'],
    withLabel: 'Who were you with most?',
    with: ['On my own', 'Partner', 'Friends', 'Family', 'People from work', 'Other'],
    next: 'Next',
  },
  d4: {
    title: 'How did you feel?',
    body: 'Think about your last cigarette or vape.',
    slider1: 'Your stress right before it',
    slider2: 'Your stress 20 minutes after it',
    stressEnds: ['0 = calm', '10 = the most stressed'],
    slider3: 'Your mood today',
    moodEnds: ['0 = awful', '10 = great'],
    chipsLabel: 'Anything else today? Tick any which fit.',
    chips: ['Slept badly', 'Felt anxious', 'Felt low', 'Coughed a lot', 'Chest pain or trouble breathing', 'None of these'],
    save: 'Save',
    replyCalmer:
      "Saved. Your stress went from [slider 1] to [slider 2]. Here's the catch. Nicotine eases the stress of needing nicotine. Between cigarettes, the stress climbs back. People who stop often feel less stress after a few weeks. [Taylor et al. 2014 BMJ]",
    replyNotCalmer:
      "Saved. Your stress went from [slider 1] to [slider 2]. It didn't bring the calm you expected. Keep an eye on this. We come back to it.",
    replyDefault: "Saved. Thanks for being honest. It's the hardest part of any log.",
  },
  d5: {
    title: "Let's check you're okay",
    body: 'You ticked chest pain or trouble breathing. Thank you for telling us.',
    question: 'Is it happening right now?',
    options: { now: 'Yes, right now', passed: 'No, it has passed' },
    buttons: { clinic: 'Find a clinic near me', seen: 'I have seen a doctor', later: 'Remind me tomorrow', laterPregnant: 'Remind me in 3 hours' },
    replyLater: "Okay. We'll ask again tomorrow. Your lessons stay open.",
    replyLaterPregnant: "Okay. We'll ask again in 3 hours. Please don't wait for us.",
  },
  d6: {
    title: 'A quick word about this week',
    body: [
      'Your log shows more than your normal amount. Lots of people do this before a quit day. It feels like a last chance.',
      "Day 7 doesn't need extra cigarettes before it. Each extra cigarette adds harm to your body. [US Surgeon General 2014]",
      "Please go back to your normal amount. You don't need to cut down. Day 7 is your stop day.",
    ],
    buttons: { clinic: 'Find a clinic near me', gotIt: 'Got it' },
  },
  d7: {
    title: 'How is your mood?',
    body: "You've felt low on two logs in a row. Thank you for being honest about it. We'd like to check in.",
    question: "In the last two weeks, have you had thoughts you'd be better off dead, or of hurting yourself?",
    options: { yes: 'Yes', no: 'No', rather: "I'd rather not say" },
    replyNo:
      'Thanks for telling us. Mood often gets better in the weeks after stopping smoking. If low mood stays for more than 2 weeks, please talk to a doctor. [Taylor et al. 2021 Cochrane]',
    replyRather: "It's okay. If dark thoughts come, help is here any time.",
    buttonHelp: 'See where to get help',
    next: 'Next',
  },
} as const;

/* ---------- D.5 "No, it has passed" body, parsed (it carries the reviewer's exact wording) ---------- */

const d5Section = sectionOf('Daily exercises > The daily smoking diary (Days 1 to 7) > D.5');
const d5Index = d5Section.fields.findIndex((f) => f.label.startsWith('Reply if "No, it has passed"'));
export const d5Passed = {
  /** The paragraphs under 'Reply if "No, it has passed", body:', up to the buttons. */
  body: d5Index < 0 ? [] : d5Section.paragraphs.filter((p) => !p.startsWith('Screen type')),
  bodyPregnant: field(d5Section, 'Body for users with the pregnancy flag (replaces the first paragraph above)') ?? '',
};

/* ---------- "Today in real life" tasks and next-day check-ins ---------- */

export interface DayTask {
  day: number;
  title: string;
  text: string;
  lineUnder?: string;
  lineVapers?: string;
  lineShisha?: string;
  titlePregnant?: string;
  textPregnant?: string;
  linePregnant?: string;
  line04b?: string;
}

export interface TaskCheckIn {
  /** The program day the check-in shows on (the day after the task). */
  day: number;
  taskTitle: string;
  replies: { yes: string; partly: string; notYet: string; notYetPregnant?: string };
}

const DAY_SECTIONS: Record<number, string> = {
  0: 'Daily exercises > Day 0:',
  1: 'Daily exercises > Day 1:',
  2: 'Daily exercises > Day 2:',
  3: 'Daily exercises > Day 3:',
  4: 'Daily exercises > Day 4:',
  5: 'Daily exercises > Day 5:',
  6: 'Daily exercises > Day 6:',
  7: 'Daily exercises > Day 7:',
};

function taskOf(day: number): DayTask {
  const s = sectionOf(`${DAY_SECTIONS[day]}`);
  const t = sectionOf(`${s.key} > Today in real life`);
  const f = (label: string) => field(t, label);
  return {
    day,
    title: f('Task title') ?? '',
    text: f('Task text') ?? '',
    lineUnder: f('Line under the task text'),
    lineVapers: f('Line for vapers'),
    lineShisha: f('Line for shisha'),
    titlePregnant: f('Task title for users with the pregnancy flag'),
    textPregnant: t.fields.find((x) => x.label.startsWith('Task text for users with the pregnancy flag'))?.value,
    linePregnant: t.fields.find((x) => x.label.startsWith('Line for users with the pregnancy flag'))?.value,
    line04b: f('Extra line for users sent to 0.4b'),
  };
}

function replyOf(bullets: Section['bullets'], label: string): string | undefined {
  const b = bullets.find((x) => x.text.startsWith(`**${label}:**`));
  return b ? unquote(b.text.slice(`**${label}:**`.length).trim()) : undefined;
}

function checkInOf(day: number): TaskCheckIn {
  const s = sectionOf(`${DAY_SECTIONS[day - 1]}`);
  const c = sectionOf(`${s.key} > Check-in on Day ${day}`);
  return {
    day,
    taskTitle: field(c, 'Task shown') ?? '',
    replies: {
      yes: replyOf(c.bullets, 'Reply if "Yes"') ?? '',
      partly: replyOf(c.bullets, 'Reply if "Partly"') ?? '',
      notYet: replyOf(c.bullets, 'Reply if "Not yet"') ?? '',
      notYetPregnant: replyOf(c.bullets, 'Reply if "Not yet", for users with the pregnancy flag'),
    },
  };
}

export const tasks: Record<number, DayTask> = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, taskOf(d)]));
export const taskCheckIns: Record<number, TaskCheckIn> = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((d) => [d, checkInOf(d)]));

export const taskCheckIn = {
  title: "Yesterday's task",
  question: 'Did you do it?',
  options: { yes: 'Yes', partly: 'Partly', notYet: 'Not yet' },
  button: 'Next',
  notYetButtons: { today: 'Do it today', skip: 'Skip it' },
} as const;

/* ---------- Ongoing 1: Urge surfing ---------- */

const guide = sectionOf('Ongoing exercises > Ongoing 1: Urge surfing > O1.3 The guide');

export const urgeSurfing = {
  start: {
    title: 'Urge surfing',
    body: "Use this when you feel a craving now, or to practise with one you remember. You'll watch the urge like a wave. You won't fight it, and you won't give in to it.",
    buttons: { now: 'I have a craving now', memory: 'Practise with a memory' },
  },
  rate: { title: 'How strong is it?', ends: ['0 = none', '10 = the strongest'], button: 'Start the guide' },
  guide: {
    line: 'Watch it. Don\'t fight it.',
    /** Voice lines with their pause markers, same for every user. */
    voice: guide.paragraphs.filter((p) => !p.startsWith('Screen type')),
  },
  rateAgain: {
    title: 'How strong is it now?',
    replyLower: 'It went from [before] to [after]. You rode it. Each wave you ride teaches your brain the urge passes.',
    replySame: "Some waves take longer. It's okay. Let's do 4-7-8 breathing, then check again.",
  },
} as const;
