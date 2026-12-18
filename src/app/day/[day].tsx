import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon, type IconName } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { app, days } from '@/content';
import { diaryLabel } from '@/content/app-strings';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { dayStatus, PROGRAM_DAYS, type ProgramDay } from '@/logic/program';
import { StepTrack } from '@/screens/lesson/step-track';
import { activeSteps, resumeIndex, type StepType } from '@/screens/lesson/steps';
import { useApp } from '@/store';
import { dayLine, dayTitle, programState } from '@/store/derived';
import { spacing, useColors, useTypography } from '@/theme';

const icons: Record<StepType, IconName> = {
  video: 'play', read: 'leaf', quiz: 'bulb', writeIn: 'pen', facts: 'star', complete: 'award',
  diary: 'pen',
};

export default function LessonList() {
  const { day: raw } = useLocalSearchParams<{ day: string }>();
  const day = PROGRAM_DAYS.find((d) => String(d) === raw);
  if (day === undefined) return <Redirect href="/" />;
  return <DayOverview day={day} />;
}

/** "Today's truth": one line per day, shown under the day line. */
const TRUTHS: Record<number, string> = {
  1: days.day1.truth,
  2: days.day2.truth,
  3: days.day3.truth,
  4: days.day4.truth,
  5: days.day5.truth,
  6: days.day6.truth,
  7: days.day7.truth,
};

function DayOverview({ day }: { day: ProgramDay }) {
  const { radius } = useTypography();
  const c = useColors();
  const now = useNow();
  const redo = useApp((s) => s.slipRedo);
  const reached = useApp((s) => resumeIndex(day, s.program.stepReached[day], s.slipRedo));
  const status = useApp((s) => dayStatus(day, programState(s), now));
  const card = app.dayCards.find((d) => d.day === day)!;
  const line = useApp((s) => dayLine(card, s));
  const title = useApp((s) => dayTitle(card, s));
  const truth = day >= 1 && day <= 7 ? TRUTHS[day] : undefined;
  const steps = activeSteps(day, redo);
  const doneCount = status.kind === 'done' ? steps.length : reached;
  const L = app.lessonList;
  return (
    <Screen
      topBar={<TopBar label={fill(app.homeProgram.header, { 'current day': day })} />}
      footer={status.kind === 'open' ? (
        <Button
          icon="play"
          title={reached ? app.homeProgram.keepGoing : fill(app.homeProgram.start, { N: day })}
          onPress={() => router.replace(`/lesson/${day}`)}
        />
      ) : null}
    >
      <View style={{ gap: spacing.xs }}>
        <Title>{title}</Title>
        <Txt variant="body" tone="soft">{line}</Txt>
        {truth ? <Txt variant="bodyStrong" tone="primary">{truth}</Txt> : null}
      </View>
      <Card style={{ backgroundColor: c.hero, gap: spacing.md, padding: spacing.lg }}>
        <Txt variant="heading" tone="onHero">{fill(L.progress, { done: doneCount, total: steps.length })}</Txt>
        <StepTrack done={doneCount} total={steps.length} active={status.kind === 'open'} inverse />
      </Card>
      <View>
        {steps.map((st, i) => {
          const done = i < doneCount;
          const next = i === doneCount && status.kind === 'open';
          const state = done ? 'done' : next ? 'next' : 'locked';
          return (
            <View key={i} accessible style={{ flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.sm, backgroundColor: next ? c.primaryTint : undefined, borderRadius: radius.md }}>
              <View style={{ width: 40, alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ width: 2, flex: 1, minHeight: spacing.md, backgroundColor: i === 0 ? 'transparent' : c.border }} />
                <View style={{ width: 40, height: 40, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? c.winSoft : next ? c.primary : c.surface }}>
                  <Icon name={done ? 'check' : next ? icons[st.type] : 'lock'} size={18} color={done ? c.winIcon : next ? c.onPrimary : c.textMuted} strokeWidth={2} />
                </View>
                <View style={{ width: 2, flex: 1, minHeight: spacing.md, backgroundColor: i === steps.length - 1 ? 'transparent' : c.border }} />
              </View>
              <View style={{ flex: 1, justifyContent: 'center', gap: spacing.xxs, paddingVertical: spacing.sm }}>
                <Txt variant="bodyStrong">{fill(L.meta, { type: (st.type === 'diary' ? diaryLabel : L.types[st.type]), minutes: st.minutes })}</Txt>
                <Txt variant="caption" tone={next ? 'primary' : 'soft'}>{i + 1} · {L.states[state]}</Txt>
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
