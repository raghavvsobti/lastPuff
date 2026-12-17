import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { Cards } from '@/screens/lesson/day-steps';
import { DAYS } from '@/screens/lesson/steps';

/** Quit medicines: the 6.3b cards, from Tools, Profile and the slip flow. */
export default function Medicines() {
  const step = DAYS[6].find((s) => s.ref === 'medicines')!;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <Cards day={6} step={step} onNext={back} onExit={back} />
    </Screen>
  );
}
