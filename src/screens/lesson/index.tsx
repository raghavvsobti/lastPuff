import { Redirect, router } from 'expo-router';
import { useState, type ComponentType } from 'react';
import { View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TopBar } from '@/components/screen';
import { app } from '@/content';
import { fill } from '@/logic/copy';
import { dayStatus, type ProgramDay } from '@/logic/program';
import { useNow } from '@/hooks/use-now';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

import { ContactForm, Medicines, Mood, NumbersForm, BeforeVaped, Products, Result, Safety, Smoking, Welcome, Why } from './day0-steps';
import { Breathing, Calculator, Cards, DayComplete, Facts, Goal, Lies, Myths, Record, SayNo, Situations, Triggers, VideoStep, Worry } from './day-steps';
import { BeforeStart, Celebration, GetReady, PromiseStep, Reasons, StaySafe, Tonight } from './day7-steps';
import { Diary } from './diary-step';
import { StepTrack } from './step-track';
import { activeSteps, resumeIndex, type StepKind } from './steps';
import type { StepProps } from './types';

const STEP_COMPONENTS: Record<StepKind, ComponentType<StepProps>> = {
  welcome: Welcome,
  products: Products,
  beforeVaped: BeforeVaped,
  smoking: Smoking,
  medicines: Medicines,
  safety: Safety,
  mood: Mood,
  diary: Diary,
  result: Result,
  why: Why,
  numbers: NumbersForm,
  contact: ContactForm,
  video: VideoStep,
  triggers: Triggers,
  cards: Cards,
  myths: Myths,
  lies: Lies,
  facts: Facts,
  worry: Worry,
  calculator: Calculator,
  goal: Goal,
  sayNo: SayNo,
  situations: Situations,
  breathing: Breathing,
  record: Record,
  complete: DayComplete,
  beforeStart: BeforeStart,
  getReady: GetReady,
  reasons: Reasons,
  promise: PromiseStep,
  celebration: Celebration,
  staySafe: StaySafe,
  tonight: Tonight,
};

/**
 * Runs one program day, step by step. Progress is saved after every step so
 * "Keep going" resumes where the user stopped. Reaching a day's completion
 * screen marks the day done (Day 7 is done after "Tonight").
 */
export function LessonRunner({ day }: { day: ProgramDay }) {
  const now = useNow();
  const c = useColors();
  const insets = useSafeAreaInsets();
  const status = useApp((s) => dayStatus(day, programState(s), now));
  const [index, setIndex] = useState(() => {
    const state = getState();
    const saved = resumeIndex(day, state.program.stepReached[day], state.slipRedo);
    // A partial restore may contain a valid step number without the preceding answers.
    // Day 0 steps: 0 welcome, 1 products, 2 before you vaped, 3 smoking, 4 safety, 5 mood, 6 result, ...
    if (day === 0 && saved >= 2) {
      if (!state.products?.length) return 1;
      const answers = state.smoking?.answers;
      if (saved >= 4 && (!Array.isArray(answers) || answers.length !== 3 ||
          !answers.every((a) => Number.isInteger(a) && a >= 0 && a <= 3))) return 3;
      if (saved >= 5 && state.route !== 'safe' && state.route !== 'doctor') return 4;
    }
    return saved;
  });
  const steps = activeSteps(day, useApp((s) => s.slipRedo));
  const step = steps[index];

  if (status.kind === 'blocked' || status.kind === 'waiting') return <Redirect href="/" />;

  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const next = () => {
    const n = index + 1;
    if (n >= steps.length) {
      exit();
      return;
    }
    if (steps[n].kind === 'complete' && day !== 7) actions.completeDay(day);
    actions.reachStep(day, n);
    setIndex(n);
  };

  const StepComponent = STEP_COMPONENTS[step.kind];
  const done = status.kind === 'done' ? steps.length : index;
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top }}>
        <TopBar mode="close" label={fill(app.homeProgram.header, { 'current day': day })} onLeave={exit} />
        <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.sm }}>
          <StepTrack done={done} total={steps.length} active={done < steps.length} />
        </View>
      </View>
      <StepComponent key={step.id} day={day} step={step} onNext={next} onExit={exit} />
    </View>
  );
}
