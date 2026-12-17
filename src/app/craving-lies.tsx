import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { Lies } from '@/screens/lesson/day-steps';
import { DAYS } from '@/screens/lesson/steps';

/** The lies a craving tells (2.2a), from the Tools tab. */
export default function CravingLies() {
  const step = DAYS[2].find((s) => s.kind === 'lies')!;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <Lies day={2} step={step} onNext={back} onExit={back} tools />
    </Screen>
  );
}
