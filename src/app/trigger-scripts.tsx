import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Choice } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { ScriptPlayer } from '@/components/script-player';
import { Title } from '@/components/text';
import { after, app, days, generated } from '@/content';
import { useScriptVars } from '@/hooks/use-script-vars';
import { useApp } from '@/store';
import { spacing } from '@/theme';

/**
 * Script 6: short trigger scripts (coffee, after meals, stress, driving, drinking
 * alcohol, breaks with colleagues). The user's own 1.2 triggers come first.
 */
export default function TriggerScripts() {
  const triggers = useApp((s) => s.triggers);
  const vars = useScriptVars();
  const voice = useApp((s) => s.voice);
  const [picked, setPicked] = useState<string | null>(null);
  const [ended, setEnded] = useState(false);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const ordered = useMemo(() => {
    const mine = new Set(triggers.map((t) => generated.TRIGGER_FOR_SCRIPT[t]).filter(Boolean));
    return [...generated.triggerScripts].sort((a, b) => Number(mine.has(b.title as never)) - Number(mine.has(a.title as never)));
  }, [triggers]);
  const script = ordered.find((t) => t.id === picked);

  return (
    <Screen
      key={picked ?? 'list'}
      topBar={<TopBar mode="close" onLeave={close} />}
      footer={
        <>
          {script && ended ? <Button title={days.VIDEO_DONE} onPress={close} /> : null}
          <Button title={app.sos.unwell} variant="sosSoft" icon="alert" onPress={() => router.push('/unwell')} />
        </>
      }
    >
      <Title>{script ? script.title : after.tools.rows.triggerScripts.label}</Title>
      {script ? (
        <ScriptPlayer version={generated.triggerScriptVersion(script)} vars={vars} voice={voice} onEnd={() => setEnded(true)} />
      ) : (
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {ordered.map((t) => (
            <Choice key={t.id} label={t.title} selected={false} onPress={() => setPicked(t.id)} />
          ))}
        </View>
      )}
    </Screen>
  );
}
