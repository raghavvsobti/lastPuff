import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Paragraphs, SourceLinks } from '@/components/copy-text';
import { Chips, Reply, Segmented, Slider, Stepper } from '@/components/controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { day0, exercises } from '@/content';
import { haptics } from '@/lib/haptics';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { diaryNext, type DiaryNext, type PregnancyFlag } from '@/logic/safety';
import { isVapeOnly } from '@/logic/smoking';
import { DAY } from '@/logic/time';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

import { TaskCheckInStep } from './task-step';
import type { StepProps } from './types';

const D = exercises.diary;
/** Chip index to stored id (exercises_integration.md). */
const PRODUCT_IDS = ['cigarettes', 'vape', 'heated', 'shisha', 'midwakh', 'other'] as const;
const WHERE_IDS = ['home', 'car', 'work', 'cafe', 'friend_home', 'other'] as const;
const WHO_IDS = ['alone', 'partner', 'friends', 'family', 'work', 'other'] as const;
const FLAG_IDS = ['slept_badly', 'anxious', 'low', 'cough', 'chest_breath', 'none'] as const;
const MORE = 61;
const timeLabel = (d: Date) => new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(d);
const hm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const idsOf = <T extends string>(labels: readonly string[], all: readonly string[], ids: readonly T[]) =>
  labels.map((l) => ids[all.indexOf(l)]).filter(Boolean);

type Phase = 'd1' | 'd2' | 'd3' | 'd4' | 'result' | 'task';

/** The most common answer so far, used to prefill D.3 from Day 4. */
function mostCommon(values: readonly string[]): string[] {
  const counts = new Map<string, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return top ? [top[0]] : [];
}

/**
 * D.1 to D.4: the one-minute smoking diary at the start of Days 1 to 7, then the rules
 * D.5 (chest pain or trouble breathing), D.6 (using more before Day 7) and D.7 (low
 * mood twice in a row), then "Yesterday's task". Rules live in logic/safety.ts.
 */
export function Diary(props: StepProps) {
  const { day, onNext } = props;
  const { pregnancy = 'none' } = useApp(programState);
  const products = useApp((s) => s.products ?? []);
  const vaper = products.includes('vapes') || products.includes('heated');
  const vapeOnly = isVapeOnly(products);
  const doctor = useApp((s) => s.route) === 'doctor';
  const [phase, setPhase] = useState<Phase>('d1');
  const [used, setUsed] = useState<boolean | null>(null);
  const [types, setTypes] = useState<string[]>([]);
  const [count, setCount] = useState(10);
  const [more, setMore] = useState(false);
  const [time, setTime] = useState(() => new Date(2000, 0, 1, 7, 30));
  const prior = getState().diary;
  const [where, setWhere] = useState<string[]>(() => (day >= 4 ? mostCommon(prior.flatMap((e) => (e.where ? [D.d3.where[WHERE_IDS.indexOf(e.where as (typeof WHERE_IDS)[number])]] : []))).filter(Boolean) : []));
  const [who, setWho] = useState<string[]>(() => (day >= 4 ? mostCommon(prior.flatMap((e) => (e.withWhom ?? []).map((w) => D.d3.with[WHO_IDS.indexOf(w as (typeof WHO_IDS)[number])]))).filter(Boolean) : []));
  const [before, setBefore] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const [mood, setMood] = useState<number | null>(null);
  const [flags, setFlags] = useState<string[]>([]);
  const [next, setNext] = useState<DiaryNext>('saved');
  const one = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [v]);
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const none = D.d4.chips[5];
  const toggleFlag = (label: string) => {
    if (label === none) return setFlags(flags.includes(label) ? [] : [label]);
    setFlags(toggle(flags.filter((f) => f !== none), label));
  };
  const toTask = () => setPhase('task');

  if (phase === 'task') return <TaskCheckInStep {...props} onNext={onNext} />;

  if (phase === 'd1') {
    const reply = pregnancy === 'pregnant' ? D.d1.replyNoPregnant : doctor ? `${D.d1.replyNo}\n\n${D.d1.replyNoDoctor}` : D.d1.replyNo;
    return (
      <StepLayout
        footer={
          used === null ? (
            <Button title={D.d1.next} disabled />
          ) : used ? (
            <Button title={D.d1.next} onPress={() => setPhase('d2')} />
          ) : (
            <Button
              title={D.d1.next}
              onPress={() => {
                actions.logDiary({ used: false });
                toTask();
              }}
            />
          )
        }
      >
        <Title>{D.d1.title}</Title>
        <Txt variant="callout" tone="soft">
          {D.d1.body}
        </Txt>
        <Txt variant="heading">{D.d1.question}</Txt>
        <Segmented
          options={[
            { id: 'yes', label: D.d1.yes },
            { id: 'no', label: D.d1.no },
          ]}
          value={used === null ? null : used ? 'yes' : 'no'}
          onChange={(v) => setUsed(v === 'yes')}
        />
        {used === false ? (
          <>
            <Reply text={stripSources(reply)} />
            <SourceLinks tags={sourcesOf(reply)} />
          </>
        ) : null}
      </StepLayout>
    );
  }

  if (phase === 'd2') {
    return (
      <StepLayout footer={<Button title={D.d2.next} disabled={!types.length} onPress={() => setPhase('d3')} />}>
        <Title>{D.d2.title}</Title>
        <Chips options={D.d2.chips} selected={types} onToggle={(o) => setTypes(toggle(types, o))} />
        <Stepper label={D.d2.stepperLabel} helper={D.d2.helper} value={count} min={1} max={60} onChange={(v) => { setMore(false); setCount(v); }} />
        {vaper ? (
          <Txt variant="callout" tone="soft">
            {D.d2.lineVapers}
          </Txt>
        ) : null}
        <Chips options={[D.d2.more]} selected={more ? [D.d2.more] : []} onToggle={() => setMore(!more)} />
        <Card tone="tint">
          <Txt variant="callout">{D.d2.picture}</Txt>
        </Card>
      </StepLayout>
    );
  }

  if (phase === 'd3') {
    return (
      <StepLayout footer={<Button title={D.d3.next} disabled={!where.length || !who.length} onPress={() => setPhase('d4')} />}>
        <Title>{D.d3.title}</Title>
        <PickerField label={D.d3.timeLabel} mode="time" value={time} display={timeLabel(time)} onChange={setTime} icon="clock" />
        {day < 4 || !where.length || !who.length ? (
          <>
            <Txt variant="label">{D.d3.whereLabel}</Txt>
            {vaper ? (
              <Txt variant="callout" tone="soft">
                {D.d3.lineVapers}
              </Txt>
            ) : null}
            <Chips options={D.d3.where} selected={where} onToggle={(o) => setWhere(one(where, o))} />
            <Txt variant="label">{D.d3.withLabel}</Txt>
            <Chips options={D.d3.with} selected={who} onToggle={(o) => setWho(toggle(who, o))} />
          </>
        ) : null}
      </StepLayout>
    );
  }

  const save = () => {
    actions.logDiary({
      used: true,
      products: idsOf(types, D.d2.chips, PRODUCT_IDS),
      count: more ? MORE : count,
      firstUseAt: hm(time),
      where: idsOf(where, D.d3.where, WHERE_IDS)[0],
      withWhom: idsOf(who, D.d3.with, WHO_IDS),
      stressBefore: before ?? undefined,
      stressAfter: after ?? undefined,
      mood: mood ?? undefined,
      flags: idsOf(flags, D.d4.chips, FLAG_IDS),
    });
    const s = getState();
    const now = Date.now();
    const day0At = s.program.completedAt[0] ?? now;
    const result = diaryNext({
      entries: s.diary,
      day,
      usesPerDay: s.numbers?.usesPerDay ?? 0,
      daysSinceDay0: Math.max(1, (now - day0At) / DAY),
      d6Shown: s.diaryFlags?.d6Shown,
      d7LastShownAt: s.diaryFlags?.d7LastShownAt,
      now,
    });
    if (result === 'D5') actions.flagUnwell();
    if (result === 'D6') actions.markDiaryRule('d6Shown');
    if (result === 'D7') actions.markDiaryRule('d7');
    haptics.success();
    setNext(result);
    setPhase('result');
  };

  if (phase === 'd4') {
    return (
      <StepLayout footer={<Button title={D.d4.save} disabled={before === null || after === null || mood === null || !flags.length} onPress={save} />}>
        <Title>{D.d4.title}</Title>
        <Txt variant="callout" tone="soft">
          {vapeOnly ? D.d4.bodyVapers : D.d4.body}
        </Txt>
        <Slider label={D.d4.slider1} ends={D.d4.stressEnds} value={before} onChange={setBefore} />
        <Slider label={D.d4.slider2} ends={D.d4.stressEnds} value={after} onChange={setAfter} />
        <Slider label={D.d4.slider3} ends={D.d4.moodEnds} value={mood} onChange={setMood} />
        <Txt variant="label">{D.d4.chipsLabel}</Txt>
        <Chips options={D.d4.chips} selected={flags} onToggle={toggleFlag} />
      </StepLayout>
    );
  }

  return <DiaryResult next={next} before={before} after={after} pregnancy={pregnancy} vapeOnly={vapeOnly} onNext={toTask} />;
}

function DiaryResult({ next, before, after, pregnancy, vapeOnly, onNext }: { vapeOnly: boolean; next: DiaryNext; before: number | null; after: number | null; pregnancy: PregnancyFlag; onNext: () => void }) {
  const c = useColors();
  const [answer, setAnswer] = useState<'yes' | 'no' | 'rather' | null>(null);
  const [passed, setPassed] = useState<boolean | null>(null);
  const [later, setLater] = useState(false);
  const pregnant = pregnancy === 'pregnant';

  if (next === 'D5') {
    const d = D.d5;
    const emergency = currentRegion().emergency;
    const body = exercises.d5Passed.body.map((l) => fill(l, { 'local emergency number': emergency }));
    const lines = pregnant ? [exercises.d5Passed.bodyPregnant, ...body.slice(1)] : body;
    return (
      <StepLayout
        footer={
          passed ? (
            <>
              <Button title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
              <Button title={d.buttons.seen} variant="secondary" onPress={() => { actions.doctorSeen(); onNext(); }} />
              {later ? <Button title={D.d1.next} onPress={onNext} /> : <Button title={pregnant ? d.buttons.laterPregnant : d.buttons.later} onPress={() => setLater(true)} />}
            </>
          ) : (
            <Button title={D.d1.next} disabled />
          )
        }
      >
        <Title>{d.title}</Title>
        <Txt variant="bodyLarge">{d.body}</Txt>
        <Txt variant="heading">{d.question}</Txt>
        <Segmented
          options={[
            { id: 'now' as const, label: d.options.now },
            { id: 'passed' as const, label: d.options.passed },
          ]}
          value={passed === null ? null : passed ? 'passed' : 'now'}
          onChange={(v) => {
            setPassed(v === 'passed');
            if (v === 'now') router.push('/emergency');
          }}
        />
        {passed ? (
          <>
            <Paragraphs lines={lines.map(stripSources)} />
            <SourceLinks tags={[...new Set(lines.flatMap(sourcesOf))]} />
          </>
        ) : null}
        {later ? <Reply text={pregnant ? d.replyLaterPregnant : d.replyLater} /> : null}
      </StepLayout>
    );
  }

  if (next === 'D6') {
    const d = D.d6;
    const second = vapeOnly ? d.lineVapeOnly : d.body[1];
    const lines = pregnancy !== 'none' ? [d.body[0], second, day0.flagLine(pregnancy)] : [d.body[0], second, d.body[2]];
    return (
      <StepLayout
        footer={
          <>
            <Button title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
            <Button title={d.buttons.gotIt} onPress={onNext} />
          </>
        }
      >
        <Title>{d.title}</Title>
        <Paragraphs lines={lines.map(stripSources)} />
        <SourceLinks tags={[...new Set(lines.flatMap(sourcesOf))]} />
      </StepLayout>
    );
  }

  if (next === 'D7') {
    const d = D.d7;
    return (
      <StepLayout footer={<Button title={d.next} disabled={answer === null} onPress={onNext} />}>
        <Title>{d.title}</Title>
        <Txt variant="bodyLarge">{d.body}</Txt>
        <Txt variant="heading">{d.question}</Txt>
        <Segmented
          options={[
            { id: 'yes' as const, label: d.options.yes },
            { id: 'no' as const, label: d.options.no },
            { id: 'rather' as const, label: d.options.rather },
          ]}
          value={answer}
          onChange={(v) => {
            setAnswer(v);
            if (v === 'yes') router.push('/crisis');
          }}
        />
        {answer === 'no' ? (
          <>
            <Reply text={stripSources(d.replyNo)} />
            <SourceLinks tags={sourcesOf(d.replyNo)} />
          </>
        ) : null}
        {answer === 'rather' ? (
          <>
            <Reply text={d.replyRather} />
            <Button title={d.buttonHelp} variant="secondary" onPress={() => router.push('/crisis')} />
          </>
        ) : null}
      </StepLayout>
    );
  }

  const reply =
    next === 'calmer' ? D.d4.replyCalmer : next === 'notCalmer' ? D.d4.replyNotCalmer : D.d4.replyDefault;
  const vars = { 'slider 1': String(before ?? ''), 'slider 2': String(after ?? '') };
  return (
    <StepLayout footer={<Button title={D.d1.next} onPress={onNext} />}>
      <View style={{ height: spacing.sm }} />
      <Reply tone={next === 'calmer' ? 'tint' : 'win'} text={fill(stripSources(reply), vars)} />
      <SourceLinks tags={sourcesOf(reply)} />
      <View style={{ height: 1, backgroundColor: c.border }} />
    </StepLayout>
  );
}
