import { makeRequest, type GroupType } from '@/logic/community';
/** State changes used by screens. Each one is a small, named update. */
import { safetyRoute, smokingScore, type EverSmoked, type SmokingAnswers } from '@/logic/smoking';
import { phq2Score } from '@/logic/safety';
import type { CheckInAnswers } from '@/logic/checkin';
import { redoDays6And7, type ProgramDay } from '@/logic/program';
import { applySlip } from '@/logic/streak';
import { localDateKey } from '@/logic/time';

import { getState, setState } from './index';
import { programState } from './derived';
import type { DiaryRecord, MedicinesAnswer, Numbers, TaskStatus } from './state';

export const actions = {
  consent() {
    setState({ consentAt: Date.now() });
  },
  setProducts(products: string[]) {
    setState({ products });
  },
  /** 0.1c: "I still smoke now and then" also ticks Cigarettes, so the vape-only lines stop showing. */
  setEverSmoked(everSmoked: EverSmoked) {
    const products = getState().products ?? [];
    setState({ everSmoked, products: everSmoked === 'both' && !products.includes('cigarettes') ? ['cigarettes', ...products] : products });
  },
  /** Saves a WhatsApp join request on the phone. Returns false when the name or number is not valid. */
  requestCommunity(input: { name: string; phone: string; groupType: GroupType }): boolean {
    const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    const request = makeRequest(input, Date.now(), id);
    if (!request) return false;
    setState({ communityRequest: request });
    return true;
  },
  removeCommunityRequest() {
    setState({ communityRequest: undefined });
  },
  saveSmoking(answers: SmokingAnswers) {
    setState({ smoking: { answers, score: smokingScore(answers) } });
  },
  saveSafety(safety: boolean[]) {
    setState({ safety, route: safetyRoute(safety) });
  },
  setMedicines(medicines: MedicinesAnswer) {
    setState({ medicines });
  },
  setTask(day: number, status: TaskStatus) {
    setState((s) => ({ tasks: { ...s.tasks, [day]: { status, at: Date.now() } } }));
  },
  saveMood(a: number, b: number) {
    setState({ mood: { answers: [a, b], score: phq2Score(a, b), at: Date.now() } });
  },
  /** D.1 to D.4 saved. Returns nothing; the rules in logic/safety decide what shows next. */
  logDiary(entry: Omit<DiaryRecord, 'id' | 'loggedAt'>) {
    const now = Date.now();
    setState((s) => ({ diary: [...s.diary, { ...entry, id: String(now), loggedAt: now }].slice(-60) }));
  },
  /** D.5 shown (chest pain or trouble breathing): turns on the doctor reminder. Never locks a day. */
  flagUnwell() {
    setState({ unwellFlagged: true });
  },
  markDiaryRule(rule: 'd6Shown' | 'd7') {
    setState((s) => ({ diaryFlags: { ...s.diaryFlags, ...(rule === 'd7' ? { d7LastShownAt: Date.now() } : { d6Shown: true }) } }));
  },
  openCrisisCard() {
    setState((s) => ({ crisisOpenedAt: [...(s.crisisOpenedAt ?? []), Date.now()].slice(-20) }));
  },
  doctorSeen() {
    setState((s) => ({ doctor: { ...s.doctor, seenAt: Date.now() } }));
  },
  doctorPlanConfirmed() {
    setState((s) => ({ doctor: { ...s.doctor, seenAt: s.doctor.seenAt ?? Date.now(), planConfirmedAt: Date.now() } }));
  },
  doctorRemindLater() {
    setState((s) => ({ doctor: { ...s.doctor, remindLaterAt: Date.now() } }));
  },
  setReasons(reasons: string[]) {
    setState({ reasons: reasons.map((r) => r.trim()).filter(Boolean).slice(0, 3) });
  },
  setNumbers(numbers: Numbers) {
    setState({ numbers });
  },
  setContact(contact: { name: string; phone: string } | undefined) {
    setState({ contact });
  },
  reachStep(day: ProgramDay, step: number) {
    setState((s) => ({
      program: { ...s.program, stepReached: { ...s.program.stepReached, [day]: Math.max(step, s.program.stepReached[day] ?? 0) } },
    }));
  },
  completeDay(day: ProgramDay) {
    setState((s) =>
      s.program.completedAt[day] !== undefined
        ? {}
        : { program: { ...s.program, completedAt: { ...s.program.completedAt, [day]: Date.now() }, stepReached: { ...s.program.stepReached, [day]: 0 } }, ...(day === 7 ? { slipRedo: false } : {}) },
    );
  },
  signPromise(ownLine: string | undefined, signature: string) {
    const now = Date.now();
    setState({ promise: { signedAt: now, ownLine: ownLine?.trim() || undefined, signature }, freeSince: now });
  },
  logCheckIn(a: CheckInAnswers) {
    const date = localDateKey(Date.now());
    setState((s) => ({ checkIns: [...s.checkIns.filter((c) => c.date !== date), { ...a, date }].slice(-60) }));
  },
  logSlip(amount: number) {
    const now = Date.now();
    setState((s) => ({
      ...applySlip({ freeSince: s.freeSince ?? now, bankedFreeDays: s.bankedFreeDays, bestStreakDays: s.bestStreakDays }, now),
      slips: [...s.slips, { at: now, amount, causes: [] }],
    }));
  },
  updateSlipAmount(amount: number) {
    setState((s) => ({
      slips: s.slips.map((slip, i) => i === s.slips.length - 1 ? { ...slip, amount } : slip),
    }));
  },
  saveSlipCauses(causes: string[], other?: string) {
    setState((s) => {
      const slips = [...s.slips];
      const last = slips[slips.length - 1];
      if (last) slips[slips.length - 1] = { ...last, causes, other };
      const newTriggers = [...causes, ...(other ? [other] : [])];
      return { slips, triggers: [...new Set([...s.triggers, ...newTriggers])] };
    });
  },
  redoDays6And7() {
    setState((s) => {
      const next = redoDays6And7(programState(s), Date.now());
      return { program: { ...s.program, completedAt: next.completedAt, day6ReopenedAt: next.day6ReopenedAt, stepReached: { ...s.program.stepReached, 6: 0, 7: 0 } }, slipRedo: true };
    });
  },
  markMilestoneSeen(day: number) {
    setState((s) => ({ milestonesSeen: [...new Set([...s.milestonesSeen, day])] }));
  },
  /** One more craving ridden out (SOS "Better", or an urge surf that ended lower). */
  cravingRidden() {
    setState((s) => ({ cravingsRidden: (s.cravingsRidden ?? 0) + 1 }));
  },
  bumpScriptPlays() {
    setState((s) => ({ scriptPlays: s.scriptPlays + 1 }));
  },
};
