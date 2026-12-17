import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Reply, Slider } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { ScriptPlayer } from '@/components/script-player';
import { Title, Txt } from '@/components/text';
import { app, days, exercises } from '@/content';
import { parseSegments, type CravingScriptVersion } from '@/content/generated-modules';
import { fill } from '@/logic/copy';
import { setState, useApp } from '@/store';
import { spacing } from '@/theme';

type Stage = 'start' | 'rate' | 'guide' | 'again' | 'result';

/**
 * Ongoing exercise 1, urge surfing (exercises.md O1.1 to O1.4). Opens from SOS ("Surf it")
 * and Tools. Saves urge before and after. "Same or higher" goes to 4-7-8 breathing; 8 or
 * more on the second try goes to "Talk to someone now" on the SOS screen.
 */
export default function UrgeSurf() {
  const U = exercises.urgeSurfing;
  const voice = useApp((s) => s.voice);
  const [stage, setStage] = useState<Stage>('start');
  const [memory, setMemory] = useState(false);
  const [before, setBefore] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const guide = useMemo<CravingScriptVersion>(
    () => ({ id: 'urgeSurf', script: 1, version: 'A', unlockDay: 0, lines: U.guide.voice.map((v) => ({ voice: v, segments: parseSegments(v), screen: [] })) }),
    [U.guide.voice],
  );

  const save = () => {
    if (before === null || after === null) return;
    setState((s) => ({
      urgeWaits: [...(s.urgeWaits ?? []), { before, after, memory, at: Date.now() }].slice(-100),
      cravingsRidden: (s.cravingsRidden ?? 0) + (after < before ? 1 : 0),
    }));
    setTries((t) => t + 1);
    setStage('result');
  };

  return (
    <Screen
      key={stage}
      topBar={<TopBar mode="close" onLeave={close} />}
      footer={<Button title={app.sos.unwell} variant="sosSoft" icon="alert" onPress={() => router.push('/unwell')} />}
    >
      {stage === 'start' ? (
        <View style={{ gap: spacing.md }}>
          <Title>{U.start.title}</Title>
          <Txt variant="bodyLarge">{U.start.body}</Txt>
          <Button title={U.start.buttons.now} onPress={() => { setMemory(false); setStage('rate'); }} />
          <Button title={U.start.buttons.memory} variant="secondary" onPress={() => { setMemory(true); setStage('rate'); }} />
        </View>
      ) : null}

      {stage === 'rate' ? (
        <View style={{ gap: spacing.md }}>
          <Title>{U.rate.title}</Title>
          <Slider label={U.rate.title} ends={U.rate.ends} value={before} onChange={setBefore} />
          <Button title={U.rate.button} disabled={before === null} onPress={() => setStage('guide')} />
        </View>
      ) : null}

      {stage === 'guide' ? (
        <View style={{ gap: spacing.md }}>
          <Title>{U.guide.line}</Title>
          <ScriptPlayer version={guide} vars={{}} voice={voice === 'mine' ? 'female' : voice} onEnd={() => setStage('again')} />
          <Button title={days.VIDEO_DONE} variant="secondary" onPress={() => setStage('again')} />
        </View>
      ) : null}

      {stage === 'again' ? (
        <View style={{ gap: spacing.md }}>
          <Title>{U.rateAgain.title}</Title>
          <Slider label={U.rateAgain.title} ends={U.rate.ends} value={after} onChange={setAfter} />
          <Button title={days.VIDEO_DONE} disabled={after === null} onPress={save} />
        </View>
      ) : null}

      {stage === 'result' && before !== null && after !== null ? (
        <View style={{ gap: spacing.md }}>
          {after >= 8 && tries >= 2 ? (
            <>
              <Title>{app.sos.talk.title}</Title>
              <Txt variant="bodyLarge">{app.sos.talk.body}</Txt>
              <Button title={app.sos.talk.coach} icon="message" onPress={() => router.replace('/coach')} />
              <Button title={app.sos.talk.clinic} variant="secondary" onPress={() => router.replace('/clinics')} />
            </>
          ) : after < before ? (
            <>
              <Reply tone="win" text={fill(U.rateAgain.replyLower, { before, after })} />
              <Button title={days.VIDEO_DONE} onPress={close} />
            </>
          ) : (
            <>
              <Reply text={U.rateAgain.replySame} />
              <Button title={days.day6.breathing.start} icon="wind" onPress={() => router.replace('/breathing')} />
              <Button title={U.rate.button} variant="secondary" onPress={() => { setAfter(null); setStage('guide'); }} />
            </>
          )}
        </View>
      ) : null}
    </Screen>
  );
}
