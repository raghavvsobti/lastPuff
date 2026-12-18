import type { CommunityRequest } from '@/logic/community';
/**
 * The whole app state. Stored locally only (expo-sqlite key-value store).
 * Nothing here ever leaves the device.
 */
import type { EverSmoked, SafetyRoute, SmokingAnswers } from '@/logic/smoking';
import type { CheckInRecord } from '@/logic/checkin';
import type { ProgramDay } from '@/logic/program';

export type Voice = 'female' | 'male' | 'mine';

export interface ChatMessage {
  id: string;
  from: 'me' | 'coach' | 'system';
  text: string;
  at: number;
}

export interface Numbers {
  /** Cigarettes, vape sessions or shisha sessions in a normal day (screen 0.6). */
  usesPerDay: number;
  /** Money spent on smoking and vaping in a normal week. */
  costPerWeek: number;
  /** The hardest time of day, "HH:MM" 24 h. */
  hardTime: string;
  wakeTime: string;
  bedTime: string;
}

/** One smoking-diary entry (D.1 to D.4, exercises_integration.md). */
export interface DiaryRecord {
  id: string;
  loggedAt: number;
  used: boolean;
  products?: string[];
  /** 1 to 61 (61 = "More than 60"). */
  count?: number;
  firstUseAt?: string;
  where?: string;
  withWhom?: string[];
  stressBefore?: number;
  stressAfter?: number;
  mood?: number;
  flags?: string[];
}

export type MedicinesAnswer = 'will_ask' | 'using' | 'not_now';
export type TaskStatus = 'yes' | 'partly' | 'not_yet' | 'skipped';

export interface AppState {
  themeId?: import('@/theme/colors').ThemeId;
  version: 1;
  /** Age check passed and data consent given (0.0a, 0.0b). DOB itself is never stored. */
  consentAt?: number;
  /** When the user last changed anything (ms). Used to pick the newer copy when syncing. */
  changedAt?: number;
  /** 0.1b What do you use? Product ids from logic/smoking.ts. */
  products?: string[];
  /** 0.1c Before you vaped (vape-only users). */
  everSmoked?: EverSmoked;
  /** 0.2 Your smoking: the three answers and the score (questions 1 + 2). */
  smoking?: { answers: SmokingAnswers; score: number };
  /** 0.3 safety answers (6). */
  safety?: boolean[];
  /** 0.4c Medicines double your chances. */
  medicines?: MedicinesAnswer;
  /** PHQ-2 answers (option index 0 to 3) and total, screen 0.3b. The mood score never changes the route. */
  mood?: { answers: [number, number]; score: number; at: number };
  /** The smoking diary, one entry per D.1 to D.4 run. Stored on the device only. */
  diary: DiaryRecord[];
  /** D.5 has shown (chest pain or trouble breathing). Turns on the doctor reminder. Never locks a day. */
  unwellFlagged?: boolean;
  diaryFlags?: { d6Shown?: boolean; d7LastShownAt?: number };
  /** Urge surfing (O1) and the 10-minute wait: urge before and after, 0 to 10. */
  urgeWaits?: { before: number; after: number; memory: boolean; at: number }[];
  /**
   * Cravings ridden out: an SOS script that ended with "Better", or an urge surf that
   * ended lower than it started. Counted only; not shown anywhere yet.
   */
  cravingsRidden?: number;
  /** "Today in real life" task check-ins, by program day. */
  tasks: Partial<Record<number, { status: TaskStatus; at: number }>>;
  /** True during a redo of Day 6 and Day 7 after a slip. */
  slipRedo?: boolean;
  crisisOpenedAt?: number[];
  route?: SafetyRoute;
  doctor: { seenAt?: number; planConfirmedAt?: number; remindLaterAt?: number };
  reasons: string[];
  numbers?: Numbers;
  contact?: { name: string; phone: string };
  program: {
    completedAt: Partial<Record<ProgramDay, number>>;
    /** Step index reached inside an unfinished day ("Keep going"). */
    stepReached: Partial<Record<ProgramDay, number>>;
    day6ReopenedAt?: number;
    /** Developer shortcut only (EXPO_PUBLIC_DEV_TOOLS). */
    devOpened?: ProgramDay[];
  };
  triggers: string[];
  worry?: string;
  /** 4.1 minutes per use answer (0 to 3). */
  minutesAnswer?: number;
  goal?: { text: string; price?: number };
  noLine?: string;
  eveningPlan?: string;
  recordingUri?: string;
  voice: Voice;
  day7?: { noSmoke: boolean };
  promise?: { signedAt: number; ownLine?: string; signature?: string };
  freeSince?: number;
  bankedFreeDays: number;
  bestStreakDays: number;
  slips: { at: number; amount: number; causes: string[]; other?: string }[];
  checkIns: CheckInRecord[];
  milestonesSeen: number[];
  firstName?: string;
  settings: {
    privateNotifications: boolean;
    reminders: { morning: boolean; trigger: boolean; night: boolean; checkIn: boolean };
  };
  coach: { messages: ChatMessage[]; ratings: number[]; booking?: { at: number; minutes: number } };
  buddy: { status: 'none' | 'searching' };
  /** WhatsApp group join request, saved on the phone only for the CRM later. Cleared by "Delete all data". */
  communityRequest?: CommunityRequest;
  story?: { text: string; sentAt: number };
  mentorInterestAt?: number;
  /** Rotation counter for craving scripts. */
  scriptPlays: number;
}

export const initialState = (): AppState => ({
  version: 1,
  doctor: {},
  reasons: [],
  diary: [],
  tasks: {},
  program: { completedAt: {}, stepReached: {} },
  triggers: [],
  voice: 'female',
  bankedFreeDays: 0,
  bestStreakDays: 0,
  slips: [],
  checkIns: [],
  milestonesSeen: [],
  // Private notifications are On by default (approved copy, "Notes for the team").
  settings: {
    privateNotifications: true,
    reminders: { morning: true, trigger: true, night: true, checkIn: true },
  },
  coach: { messages: [], ratings: [] },
  buddy: { status: 'none' },
  scriptPlays: 0,
});
