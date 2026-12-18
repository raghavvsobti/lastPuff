/**
 * Tabs, SOS, Community, Profile and clinic list copy, word for word from
 * content/full_scripts.md, section "App tabs and SOS".
 */
import { section, table } from './source';

export const brandName = 'LastPuff';

export const tabs = {
  home: 'Home',
  progress: 'Progress',
  community: 'Community',
  tools: 'Tools',
  profile: 'Profile',
} as const;

export const homeProgram = {
  header: 'Day [current day] of 7',
  progress: '[days done]/7',
  todayMeta: '[steps] steps · about [minutes] min',
  start: 'Start Day [N]',
  keepGoing: 'Keep going',
  locked: 'Day [N] opens in [hours] h [minutes] min',
  reasonsTwo: 'You stop for [reason 1] and [reason 2].',
  reasonsOne: 'You stop for [reason 1].',
  sos: 'SOS',
} as const;

/** Day titles and lines for the Today card ("Home, Days 0 to 7" table). */
const homeSection = section('App tabs and SOS > Home tab > Home, Days 0 to 7');
const freshStart = homeSection.fields.find((f) => f.label === 'Day 7 day line on a redo after a slip, or with the pregnancy flag')?.value;

export const dayCards = table('App tabs and SOS > Home tab > Home, Days 0 to 7').map((r) => ({
  day: Number(r['Day']),
  title: r['Day title'],
  line: r['Day line'],
  /** Day 7 only: used on a redo after a slip or with the pregnancy flag. */
  freshStartLine: r['Day'] === '7' ? freshStart : undefined,
}));

/** Vape-only users (0.1b): a Day 1 title and a Day 3 line of their own. */
export const dayCardsVapeOnly = {
  title: { 1: 'Why do I vape?' } as Record<number, string>,
  line: { 3: 'See what vaping does inside you, and what is known so far.' } as Record<number, string>,
};

export const lessonList = {
  progress: '[done] of [total] done',
  types: {
    video: 'Video',
    read: 'Read card',
    quiz: 'Quiz',
    writeIn: 'Write-in',
    facts: 'Fact cards',
    complete: 'Day complete',
  },
  meta: '[type] · [minutes] min',
  states: { done: 'Done', next: 'Up next', locked: 'Locked' },
} as const;

export const homeAfter = {
  header: 'Day [day X] free',
  checkIn: 'Daily check-in. 30 seconds.',
  checkInButton: 'Start',
  checkInDone: 'Checked in today. See you tomorrow.',
  hardTime: 'Your hard time of day is close. Your plan: [my plan]. Your script is one tap away.',
  health: 'Next health win in [N] days.',
  healthButton: 'See all',
  sos: 'SOS',
} as const;

export const sos = {
  header: 'SOS',
  title: 'Your craving script',
  playerMine: 'Your voice · [time left]',
  playerApp: 'App voice · [time left]',
  pauseLabel: 'Pause script',
  unwell: 'I feel unwell',
  question: 'How do you feel now?',
  better: 'Better',
  stillStrong: 'Still strong',
  surfIt: 'Surf it',
  afterBetter: 'The wave is falling. You did not smoke or vape to end it.',
  close: 'Close',
  afterStrong: "Let's breathe together.",
  planLine: 'Your plan for [trigger 1]: [trigger plan 1]',
  topTrigger: 'Your top trigger: [trigger 1]',
  pickTrigger: 'Pick a trigger script',
  talk: {
    title: 'Talk to someone now',
    body: 'Say the craving out loud to someone. It often helps the craving pass.',
    buddy: 'Text my buddy',
    coach: 'Message my coach',
    contact: 'Call [contact name]',
    again: 'Play my script again',
    clinic: 'Find a clinic near me',
  },
} as const;

export const community = {
  title: 'Community',
  sections: { stories: 'Stories', buddy: 'My buddy', groups: 'Groups' },
  stories: {
    heading: 'Stories from people who stopped',
    line: 'Our team checks every story before it goes up.',
    meta: '[first name or initial] · [days] days free',
    helped: 'This helped me ([count])',
    report: 'Report this story',
    reportReply: 'Reported. Our team will look at it.',
    empty: 'No stories yet. Check back soon.',
  },
  buddy: {
    title: 'Find a buddy',
    body: 'A buddy is someone at the same stage as you. You chat in LastPuff. Nobody sees your phone number.',
    button: 'Find me a buddy',
    searching: "Looking for someone at your stage. We'll let you know.",
    matched: "Meet [buddy name]. They're on Day [buddy day]. Say hi.",
    placeholder: 'Type a message...',
    banner: 'Your buddy is not a doctor. In an emergency, call [local emergency number].',
    menu: { report: 'Report', leave: 'Leave buddy chat' },
    leaveConfirm: "Leave this buddy chat? We'll find you a new buddy if you want one.",
    leaveButtons: { leave: 'Leave', stay: 'Stay' },
  },
  groups: {
    join: 'Join a group',
    header: '[group name] · [member count] members',
    rules: 'Group rules',
    mentor: 'Mentor',
  },
} as const;

export const profile = {
  title: 'Profile',
  rows: {
    firstName: { label: 'Your first name', empty: 'Add your first name. Your coach uses it.', action: 'Edit' },
    reasons: { label: 'My reasons', action: 'Edit' },
    numbers: { label: 'My numbers', line: 'Uses, money and times from Day 0', action: 'Edit' },
    reminders: {
      label: 'Reminders',
      morning: 'Morning script [time]',
      trigger: 'Before your hard time [time]',
      night: 'Night script [time]',
      checkIn: 'Daily check-in',
      on: 'On',
      off: 'Off',
    },
    privateNotifications: {
      label: 'Private notifications',
      line: 'Your lock screen shows "You have a new message" only.',
      on: 'On',
      off: 'Off',
    },
    voice: {
      label: 'Voice',
      female: 'App voice (female)',
      male: 'App voice (male)',
      mine: 'My voice',
      action: 'Choose',
    },
    contact: { label: 'Emergency contact', empty: 'Add an emergency contact', action: 'Edit' },
    badges: { label: 'Badges', line: '[earned] of 13 earned', action: 'Open' },
    medicines: { label: 'Quit medicines', line: 'Patches, gum, sprays and tablets which help.', action: 'Open' },
    clinic: { label: 'Find a clinic near me', line: 'Help to stop smoking', action: 'Open' },
    unwell: { label: 'I feel unwell', line: 'Chest pain, trouble breathing, or thoughts of hurting yourself? Tap here.', action: 'Open' },
    sister: { label: 'Also quitting alcohol?', line: 'Try LastSip, our sister app.', action: 'Open' },
    privacy: { label: 'Privacy policy', line: 'Read how we keep your data safe.', action: 'Open' },
    account: { label: 'Account', action: 'Sign out' },
    delete: { label: 'Delete my data', line: 'Removes everything you told us.', action: 'Open' },
  },
  deleteConfirm: {
    title: 'Delete everything?',
    body: 'This removes your answers, reasons, recordings and progress. There is no way to undo this.',
    confirm: 'Delete everything',
    cancel: 'Keep my data',
    bodyAccount: 'This removes your answers, reasons, recordings, progress and your account. There is no way to undo this.',
    done: 'Done. Your data is deleted.',
    failed: "We couldn't delete your data. Check your internet and try again.",
  },
  signOutConfirm: {
    title: 'Sign out?',
    body: 'Your data stays saved in your account. Sign in again to get it back.',
    confirm: 'Sign out',
    cancel: 'Stay signed in',
  },
  footer: 'LastPuff does not replace a doctor.',
} as const;

export const clinicList = {
  title: 'Get help to stop smoking or vaping',
  top: 'Here are places near you which help people stop. Many helplines are free to call. You vape? Ask if they help with vaping when you call.',
  row: '[name] · [Clinic or Helpline] · [distance or "Phone"]',
  kinds: { clinic: 'Clinic', helpline: 'Helpline' },
  phone: 'Phone',
  buttons: { call: 'Call', directions: 'Directions' },
  empty: "We don't have a list for your area yet. Please ask your own doctor or pharmacist, or call [local emergency number] in an emergency.",
} as const;
