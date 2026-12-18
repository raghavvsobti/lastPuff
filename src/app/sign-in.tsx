import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { day0 } from '@/content';
import { signInWithGoogle } from '@/services/auth';
import { spacing, useColors } from '@/theme';

/** 0.0c Save your progress. The root layout opens the app once the session starts. */
export default function SignIn() {
  const c = useColors();
  const s = day0.signIn;
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function go() {
    setBusy(true);
    setFailed(false);
    const result = await signInWithGoogle();
    setBusy(false);
    if (result === 'error') setFailed(true);
    if (result === 'ok') router.replace('/');
  }

  return (
    <Screen
      footer={
        <Button
          title={busy ? s.busy : s.button}
          icon="user"
          loading={busy}
          accessibilityLabel={s.button}
          onPress={() => void go()}
        />
      }
    >
      <Title>{s.title}</Title>
      <Card style={{ gap: spacing.md }}>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <View style={{ paddingTop: 2 }}>
            <Icon name="shield" color={c.primary} size={21} />
          </View>
          <Txt variant="bodyLarge" style={{ flex: 1 }}>{s.body}</Txt>
        </View>
        <Txt variant="caption" tone="muted">{s.smallPrint}</Txt>
      </Card>
      {failed ? (
        <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
          <Icon name="wifiOff" color={c.textSoft} size={20} />
          <Txt tone="soft" style={{ flex: 1 }}>{s.error}</Txt>
        </View>
      ) : null}
    </Screen>
  );
}
