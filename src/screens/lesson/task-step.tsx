import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { SourceLinks } from '@/components/copy-text';
import { Reply, Segmented } from '@/components/controls';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { day0, exercises } from '@/content';
import { useTaskVars } from '@/hooks/use-script-vars';
import { fillOrDrop, sourcesOf, stripSources, type Vars } from '@/logic/copy';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

import type { StepProps } from './types';

/** The task lines this user sees, in the order of the copy (pregnancy and product variants applied). */
export function taskLines(task: exercises.DayTask, opts: { pregnant: boolean; doctor: boolean; vaper: boolean; shisha: boolean; stopNow?: boolean }) {
  const title = opts.pregnant && task.titlePregnant ? task.titlePregnant : task.title;
  const text = opts.pregnant && task.textPregnant ? task.textPregnant : task.text;
  const extras = opts.pregnant
    ? [task.linePregnant && opts.stopNow ? day0.forFlag(task.linePregnant, 'stop_now') : task.linePregnant]
    : [opts.vaper ? task.lineVapers : undefined, opts.shisha ? task.lineShisha : undefined, task.lineUnder];
  return { title, lines: [text, ...extras, opts.doctor ? task.line04b : undefined].filter((l): l is string => Boolean(l)) };
}

/**
 * The task as it is shown: placeholders filled, and any sentence (or whole line) that
 * still holds an unfilled [placeholder] left out, so a bracket never reaches the screen.
 */
export function filledTask(task: { title: string; lines: string[] }, vars: Vars) {
  return { title: fillOrDrop(task.title, vars), lines: task.lines.map((l) => fillOrDrop(l, vars)).filter(Boolean) };
}

/** "Today in real life": shown on each day-complete screen (exercises.md). */
export function TaskCard({ day }: { day: number }) {
  const c = useColors();
  const task = exercises.tasks[day];
  const { pregnancy = 'none' } = useApp(programState);
  const route = useApp((s) => s.route);
  const products = useApp((s) => s.products ?? []);
  const vars = useTaskVars();
  if (!task?.title) return null;
  const { title, lines } = filledTask(
    taskLines(task, {
      pregnant: pregnancy !== 'none',
      stopNow: pregnancy === 'stop_now',
      doctor: route === 'doctor',
      vaper: products.includes('vapes') || products.includes('heated'),
      shisha: products.includes('shisha'),
    }),
    vars,
  );
  if (!title && lines.length === 0) return null;
  return (
    <Card tone="tint" style={{ gap: spacing.sm }}>
      {title ? (
        <Txt variant="heading" style={{ color: c.onPrimaryTint }}>
          {title}
        </Txt>
      ) : null}
      {lines.map((l) => (
        <Txt key={l} variant="callout" style={{ color: c.onPrimaryTint }}>
          {stripSources(l)}
        </Txt>
      ))}
      <SourceLinks tags={[...new Set(lines.flatMap(sourcesOf))]} />
    </Card>
  );
}

/** "Yesterday's task": one question after the smoking diary on Days 1 to 7. Never blocks the lesson. */
export function TaskCheckInStep({ day, onNext }: StepProps) {
  const t = exercises.taskCheckIn;
  const check = exercises.taskCheckIns[day];
  const { pregnancy = 'none' } = useApp(programState);
  const [pick, setPick] = useState<'yes' | 'partly' | 'notYet' | null>(null);
  const [done, setDone] = useState(false);
  const vars = useTaskVars();
  const missing = !check?.taskTitle;
  useEffect(() => {
    if (missing) onNext();
  }, [missing, onNext]);
  if (missing) return null;
  const prev = exercises.tasks[day - 1];
  const title = fillOrDrop(pregnancy !== 'none' && prev?.titlePregnant ? prev.titlePregnant : check.taskTitle, vars);
  const rawReply =
    pick === 'yes'
      ? (pregnancy !== 'none' && check.replies.yesPregnant) || check.replies.yes
      : pick === 'partly'
        ? (pregnancy !== 'none' && check.replies.partlyPregnant) || check.replies.partly
        : pick === 'notYet'
          ? (pregnancy !== 'none' && check.replies.notYetPregnant) || check.replies.notYet
          : null;
  const reply = rawReply ? fillOrDrop(rawReply, vars) : null;
  const finish = (status: 'yes' | 'partly' | 'not_yet' | 'skipped') => {
    actions.setTask(day - 1, status);
    onNext();
  };
  return (
    <StepLayout
      footer={
        pick === 'notYet' && !done ? (
          <>
            <Button title={t.notYetButtons.today} onPress={() => { setDone(true); finish('not_yet'); }} />
            <Button title={t.notYetButtons.skip} variant="secondary" onPress={() => { setDone(true); finish('skipped'); }} />
          </>
        ) : (
          <Button title={t.button} disabled={!pick} onPress={() => finish(pick === 'yes' ? 'yes' : 'partly')} />
        )
      }
    >
      <Title>{t.title}</Title>
      {title ? (
        <Card>
          <Txt variant="heading">{title}</Txt>
        </Card>
      ) : null}
      <Txt variant="heading">{t.question}</Txt>
      <Segmented
        options={[
          { id: 'yes' as const, label: t.options.yes },
          { id: 'partly' as const, label: t.options.partly },
          { id: 'notYet' as const, label: t.options.notYet },
        ]}
        value={pick}
        onChange={setPick}
      />
      {reply ? (
        <View style={{ gap: spacing.xs }}>
          <Reply text={stripSources(reply)} tone={pick === 'yes' ? 'win' : 'tint'} />
          <SourceLinks tags={sourcesOf(reply)} />
        </View>
      ) : null}
    </StepLayout>
  );
}
