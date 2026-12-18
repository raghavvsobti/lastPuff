import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';

import { CelebrationMoment } from '@/components/celebration';
import { Bullets, Paragraphs, SourceLinks } from '@/components/copy-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Field, Reply, Segmented } from '@/components/controls';
import { StepLayout } from '@/components/step-layout';
import { ShareCard } from '@/components/share-card';
import { SignaturePad } from '@/components/signature-pad';
import { Title, Txt } from '@/components/text';
import { day0, days } from '@/content';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { derive, programState } from '@/store/derived';
import { noSmokeDay7 } from '@/logic/safety';
import { isVapeOnly } from '@/logic/smoking';
import { useNow } from '@/hooks/use-now';
import { currentRegion } from '@/config/countries';
import { Art } from '@/illustrations';
import { haptics } from '@/lib/haptics';
import { spacing, useColors, useTypography } from '@/theme';

import { QuestionCount } from './day0-steps';
import { TaskCard } from './task-step';

import type { StepProps } from './types';

const setNoSmoke = (noSmoke: boolean) => setState({ day7: { noSmoke } });

type Phase =
  | { kind: 'doctorChoice'; picked?: 'talked' | 'notYet' }
  | { kind: 'question'; q: 1 | 2 | 3; answer?: boolean }
  | { kind: 'finished' };

/**
 * 7.0 Before you start: three checks (plus, for 0.4b users, the doctor or pharmacist
 * reminder first). Day 7 is never locked. Pregnancy and a redo after a slip skip
 * questions 1 and 3, and always use the no-smoke version.
 */
export function BeforeStart({ onNext, onExit }: StepProps) {
  const b = days.day7.beforeStart;
  const c = useColors();
  const route = useApp((s) => s.route);
  const { pregnancy = 'none' } = useApp(programState);
  const redo = useApp((s) => Boolean(s.slipRedo));
  const forcedNoSmoke = noSmokeDay7({ flag: pregnancy, redo });
  const questions: (1 | 2 | 3)[] = forcedNoSmoke ? [2] : [1, 2, 3];
  const first = questions[0];
  const [phase, setPhase] = useState<Phase>(route === 'doctor' ? { kind: 'doctorChoice' } : { kind: 'question', q: first });
  // A fresh start of Day 7 begins with the last-puff version unless it is forced off; answers below can switch it off.
  useEffect(() => setNoSmoke(forcedNoSmoke), [forcedNoSmoke]);

  const header = (
    <>
      <Title>{b.title}</Title>
      <Txt variant="callout" tone="soft">
        {b.intro}
      </Txt>
    </>
  );

  if (phase.kind === 'doctorChoice') {
    const go = () => setPhase({ kind: 'question', q: first });
    return (
      <StepLayout
        footer={
          phase.picked ? (
            <Button title={b.button} onPress={go} />
          ) : (
            <>
              <Button title={b.doctorChoice.talked} onPress={() => { actions.doctorSeen(); setPhase({ kind: 'doctorChoice', picked: 'talked' }); }} />
              <Button title={b.doctorChoice.notYet} variant="secondary" onPress={() => setPhase({ kind: 'doctorChoice', picked: 'notYet' })} />
            </>
          )
        }
      >
        {header}
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {b.doctorLine}
          </Txt>
        </Card>
        {phase.picked ? <Reply tone={phase.picked === 'talked' ? 'win' : 'tint'} text={stripSources(phase.picked === 'talked' ? b.replyTalked : b.replyNotYet)} /> : null}
      </StepLayout>
    );
  }

  if (phase.kind === 'finished') {
    return (
      <StepLayout footer={<Button title={b.button} onPress={onNext} />}>
        {header}
        <Reply text={b.q3.replyNo} />
      </StepLayout>
    );
  }

  const q = b[`q${phase.q}` as const];
  const answer = phase.answer;
  const nextQ = questions[questions.indexOf(phase.q) + 1];
  const next = () => (nextQ === undefined ? onNext() : setPhase({ kind: 'question', q: nextQ }));
  const answerWith = (yes: boolean) => {
    // Question 3 "Yes": the no-smoke version of 7.1 and 7.3. Question 2 changes nothing.
    if (phase.q === 3) setNoSmoke(yes);
    setPhase({ ...phase, answer: yes });
  };

  const footer =
    answer === undefined ? (
      <Button title={b.button} disabled />
    ) : phase.q === 1 && answer === false ? (
      <>
        <Button title={b.q1.buttonsNo.outside} onPress={next} />
        <Button title={b.q1.buttonsNo.later} variant="secondary" onPress={onExit} />
      </>
    ) : (
      <Button title={b.button} onPress={next} />
    );

  const reply = answer === undefined ? null : answer ? q.replyYes : q.replyNo;
  return (
    <StepLayout key={phase.q} footer={footer}>
      {phase.q === first ? header : <Title>{b.title}</Title>}
      <QuestionCount n={questions.indexOf(phase.q) + 1} of={questions.length} />
      <Txt variant="heading">{q.text}</Txt>
      <Segmented
        options={[
          { id: 'yes', label: b.yes },
          { id: 'no', label: b.no },
        ]}
        value={answer === undefined ? null : answer ? 'yes' : 'no'}
        onChange={(v) => answerWith(v === 'yes')}
      />
      {reply ? <Reply text={reply} tone={phase.q === 3 && answer ? 'win' : 'tint'} /> : null}
    </StepLayout>
  );
}

/** 7.1 Get ready (or the no-smoke version), with product lines for vapes, shisha and midwakh. */
export function GetReady({ onNext }: StepProps) {
  const g = days.day7.getReady;
  const noSmoke = useApp((s) => s.day7?.noSmoke ?? false);
  const products = useApp((s) => s.products ?? []);
  if (noSmoke) {
    return (
      <StepLayout illustration="lastPuffNoSmoke" footer={<Button title={g.buttons.ready} onPress={onNext} />}>
        <Title>{g.title}</Title>
        <Paragraphs lines={g.noSmokeBody.map(stripSources)} />
      </StepLayout>
    );
  }
  const vaper = products.includes('vapes') || products.includes('heated');
  const lines = [
    ...(products.includes('vapes') || products.includes('heated') ? [g.lineVapers] : []),
    ...(products.includes('shisha') ? [g.lineShisha] : []),
    ...(products.includes('midwakh') ? [g.lineMidwakh] : []),
  ];
  return (
    <StepLayout
      illustration="getReady"
      footer={
        <>
          <Button title={g.buttons.ready} onPress={onNext} />
          <Button
            title={g.buttons.none}
            variant="secondary"
            onPress={() => {
              setNoSmoke(true);
              onNext();
            }}
          />
        </>
      }
    >
      <Title>{g.title}</Title>
      <Paragraphs lines={g.body} />
      <Card style={{ gap: spacing.sm }}>
        <Txt variant="heading">{g.needIntro}</Txt>
        <Bullets items={g.need.filter((_, i) => i !== g.needVapeOnlyIndex || vaper)} variant="body" />
      </Card>
      <Txt variant="body">{stripSources(vaper ? g.afterNeed : g.afterNeed.split('. ')[0] + '.')}</Txt>
      {lines.map((l) => (
        <Reply key={l} text={l} />
      ))}
      <Txt variant="callout" tone="soft">
        {g.noneHint}
      </Txt>
    </StepLayout>
  );
}

/** 7.2 Your reasons, one per screen, large text, tap to go on. */
export function Reasons({ onNext }: StepProps) {
  const { radius } = useTypography();
  const r = days.day7.reasons;
  const reasons = useApp((s) => s.reasons.filter(Boolean));
  const screens = [r.lead, ...reasons, r.last];
  const [i, setI] = useState(0);
  const last = i === screens.length - 1;
  const c = useColors();
  const isReason = i > 0 && !last;
  return (
    <StepLayout key={i} footer={last ? <Button title={r.button} onPress={onNext} /> : <Button title={day0.smoking.button} variant="secondary" onPress={() => setI(i + 1)} />}>
      <Txt variant="label" tone="soft">
        {r.title}
      </Txt>
      <Pressable
        onPress={() => !last && setI(i + 1)}
        disabled={last}
        accessibilityRole={last ? 'text' : 'button'}
        accessibilityLabel={screens[i]}
        style={{ minHeight: 360, borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.hero, justifyContent: 'flex-end' }}
      >
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
          <Art name="safe" />
        </View>
        <View style={{ padding: spacing.lg, gap: spacing.sm, backgroundColor: c.hero }}>
          {isReason ? (
            <Txt variant="label" style={{ color: c.onHero }}>{`${i} / ${reasons.length}`}</Txt>
          ) : null}
          <Txt variant={isReason ? 'display' : 'heading'} tone="onHero">
            {screens[i]}
          </Txt>
        </View>
      </Pressable>
    </StepLayout>
  );
}

/** 7.4 My promise: read it out loud, sign with a finger. Signing starts the counter. */
export function PromiseStep({ onNext }: StepProps) {
  const p = days.day7.promise;
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const stack = width < 370 || fontScale > 1.3;
  const [own, setOwn] = useState('');
  const [sig, setSig] = useState('');
  const [padKey, setPadKey] = useState(0);
  const promise = useApp((s) => s.promise);
  const signedAt = promise?.signedAt && Number.isFinite(new Date(promise.signedAt).getTime()) ? promise.signedAt : undefined;
  const fmt = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);
  return (
    <StepLayout
      footer={
        signedAt ? (
          <Button title={day0.smoking.button} onPress={onNext} />
        ) : (
          <View style={{ flexDirection: stack ? 'column' : 'row', gap: spacing.sm }}>
            <Button
              title={p.buttons.clear}
              variant="secondary"
              style={stack ? undefined : { flex: 1 }}
              onPress={() => {
                setSig('');
                setPadKey((k) => k + 1);
              }}
            />
            <Button
              title={p.buttons.sign}
              style={stack ? undefined : { flex: 2 }}
              disabled={sig.length < 12}
              onPress={() => {
                actions.signPromise(own, sig);
                haptics.success();
              }}
            />
          </View>
        )
      }
    >
      <Title>{p.title}</Title>
      <Txt variant="callout" tone="soft">
        {p.intro}
      </Txt>
      <Card tone="tint" style={{ gap: spacing.sm, padding: spacing.lg }}>
        {p.text.map((l) => (
          <Txt key={l} variant="heading" style={{ color: c.onPrimaryTint }}>
            {l}
          </Txt>
        ))}
      </Card>
      {signedAt ? (
        promise?.ownLine ? <Txt variant="bodyLarge">{promise.ownLine}</Txt> : null
      ) : (
        <>
          <Field label={p.ownLineLabel} placeholder={p.ownLinePlaceholder} value={own} onChangeText={setOwn} maxLength={120} />
          <Txt variant="label">{p.signLabel}</Txt>
          <SignaturePad key={padKey} onChange={setSig} />
        </>
      )}
      {signedAt ? (
        <Reply tone="win" text={fill(p.reply, { date: fmt(signedAt, { dateStyle: 'long' }), time: fmt(signedAt, { timeStyle: 'short' }) })} />
      ) : null}
    </StepLayout>
  );
}

/** 7.6 Celebration. */
export function Celebration({ onNext }: StepProps) {
  const k = days.day7.celebration;
  const now = useNow(60_000);
  const hours = useApp((s) => derive(s, now).hoursFree);
  const vapeOnly = isVapeOnly(useApp((s) => s.products ?? []));
  const message = vapeOnly ? k.messageVapeOnly : k.message;
  useEffect(() => {
    haptics.success();
  }, []);
  return (
    <StepLayout footer={<Button title={k.button} onPress={onNext} />}>
      <CelebrationMoment label={k.badge} size={140} />
      <Txt variant="display" style={{ textAlign: 'center' }} accessibilityRole="header">
        {k.title}
      </Txt>
      <Txt variant="bodyLarge" style={{ textAlign: 'center' }}>
        {stripSources(message)}
      </Txt>
      <SourceLinks tags={sourcesOf(message)} />
      <Txt variant="heading" tone="primary" style={{ textAlign: 'center', fontVariant: ['tabular-nums'] }}>
        {fill(k.counter, { hours })}
      </Txt>
      <ShareCard text={k.shareText} badge={k.badge} />
    </StepLayout>
  );
}

/** 7.7 Your first week: what to expect (must be read before Home opens). */
export function StaySafe({ onNext }: StepProps) {
  const s = days.day7.staySafe;
  const route = useApp((st) => st.route);
  const usesNrt = useApp((st) => st.medicines === 'using');
  const c = useColors();
  const emergency = currentRegion().emergency;
  const vapeOnly = isVapeOnly(useApp((st) => st.products ?? []));
  const helps = s.helps.filter((_, i) => !(vapeOnly && i === s.coffeeIndex));
  const all = [...s.body, ...helps, ...(vapeOnly ? [s.lineVapeOnly] : [s.medicineCheck]), ...(usesNrt ? [s.nrtLine] : []), ...(route === 'doctor' ? [s.doctorLine] : [])];
  return (
    <StepLayout
      footer={
        <>
          <Button title={s.buttons.ok} onPress={onNext} />
          <Button title={s.buttons.support} variant="secondary" onPress={() => router.push('/crisis')} />
          <Button title={s.buttons.contact} variant="ghost" onPress={() => router.push('/contact')} />
        </>
      }
    >
      <Title>{s.title}</Title>
      <Paragraphs lines={s.body.map(stripSources)} />
      <Card style={{ gap: spacing.sm }}>
        <Txt variant="heading">{s.helpsIntro}</Txt>
        <Bullets items={helps.map(stripSources)} variant="body" />
      </Card>
      {vapeOnly ? null : <Txt variant="body">{stripSources(s.medicineCheck)}</Txt>}
      <Txt variant="body">{s.after[0]}</Txt>
      <Txt variant="bodyStrong">{s.supportLine}</Txt>
      <Card tone="sos">
        <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>
          {fill(s.emergencyLine, { 'local emergency number': emergency })}
        </Txt>
      </Card>
      {usesNrt ? <Reply tone="win" text={stripSources(s.nrtLine)} /> : null}
      {vapeOnly ? <Reply text={stripSources(s.lineVapeOnly)} /> : null}
      {route === 'doctor' ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {stripSources(s.doctorLine)}
          </Txt>
        </Card>
      ) : null}
      <SourceLinks tags={[...new Set(all.flatMap(sourcesOf))]} />
    </StepLayout>
  );
}

/** 7.8 Tonight. Finishing it completes Day 7. */
export function Tonight({ onExit }: StepProps) {
  const t = days.day7.tonight;
  return (
    <StepLayout
      illustration="myth"
      footer={
        <Button
          title={t.button}
          onPress={() => {
            actions.completeDay(7);
            onExit();
          }}
        />
      }
    >
      <Title>{t.title}</Title>
      <Paragraphs lines={t.body} />
      <TaskCard day={7} />
    </StepLayout>
  );
}
