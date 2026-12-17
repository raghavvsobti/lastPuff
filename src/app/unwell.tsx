import { router } from 'expo-router';
import { Pressable } from 'react-native';

import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { useColors } from '@/theme';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { stripSources } from '@/logic/copy';
import { support } from '@/content';

/**
 * "I feel unwell" question. Safety rule: shaking, sweating or confusion shows
 * the Emergency screen, not a script.
 */
export default function Unwell() {
  const c = useColors();
  const e = support.emergency.entry;
  return (
    <Screen
      topBar={<TopBar mode="close" />}
      footer={
        <>
          <Button title={e.yes} variant="sos" onPress={() => router.replace('/emergency')} />
          <Button title={e.no} variant="secondary" onPress={() => router.replace('/script?kind=main')} />
          <Button title={e.crisis} variant="ghost" onPress={() => router.replace('/crisis')} />
        </>
      }
    >
      <Icon name="alert" color={c.sos} size={40} />
      <Title>{stripSources(e.question)}</Title>
      <Txt variant="body">{e.lineUnder}</Txt>
      <Pressable accessibilityRole="link" onPress={() => router.replace('/emergency')} hitSlop={8} style={{ minHeight: 48, justifyContent: 'center' }}>
        <Txt variant="bodyStrong" tone="primary">{e.linkUnder}</Txt>
      </Pressable>
    </Screen>
  );
}
