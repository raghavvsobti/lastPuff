import { render, screen } from '@testing-library/react-native';

import Consent from '@/app/consent';
import { env } from '@/config/env';
import { day0 } from '@/content';

jest.mock('expo-router', () => ({ router: { replace: jest.fn() } }));
jest.mock('@/store/age-gate', () => ({ hasPassedAgeCheck: () => true, resetAgeCheck: jest.fn() }));
jest.mock('@/services/auth', () => ({ needsSignIn: () => false }));

const original = env.playBuild;

afterEach(() => { env.playBuild = original; });

it('describes local-only data handling in the Play variant', async () => {
  env.playBuild = true;
  await render(<Consent />);
  for (const bullet of day0.dataConsent.playLocalBullets) expect(screen.getByText(bullet)).toBeTruthy();
  expect(screen.queryByText(day0.dataConsent.bullets[0])).toBeNull();
});

it('preserves the approved existing consent copy for sideload', async () => {
  env.playBuild = false;
  await render(<Consent />);
  for (const bullet of day0.dataConsent.bullets) expect(screen.getByText(bullet)).toBeTruthy();
  expect(screen.queryByText(day0.dataConsent.playLocalBullets[0])).toBeNull();
});
