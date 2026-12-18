import { fireEvent, render, screen } from '@testing-library/react-native';

import SignIn from '@/app/sign-in';
import { day0 } from '@/content';
import { signInWithGoogle } from '@/services/auth';

jest.mock('expo-router', () => ({ router: { replace: jest.fn() } }));
jest.mock('@/services/auth', () => ({ signInWithGoogle: jest.fn() }));
const mockSignIn = signInWithGoogle as jest.Mock;
const { router } = jest.requireMock('expo-router') as { router: { replace: jest.Mock } };

const s = day0.signIn;

beforeEach(() => {
  mockSignIn.mockReset();
  router.replace.mockReset();
});

it('shows the approved copy', async () => {
  await render(<SignIn />);
  for (const text of [s.title, s.body, s.smallPrint, s.button]) expect(screen.getByText(text)).toBeTruthy();
});

it('opens the app after sign-in', async () => {
  mockSignIn.mockResolvedValue('ok');
  await render(<SignIn />);
  await fireEvent.press(screen.getByLabelText(s.button));
  expect(router.replace).toHaveBeenCalledWith('/');
  expect(screen.queryByText(s.error)).toBeNull();
});

it('shows the error when sign-in fails, and nothing when the user cancels', async () => {
  mockSignIn.mockResolvedValueOnce('cancelled');
  await render(<SignIn />);
  await fireEvent.press(screen.getByLabelText(s.button));
  expect(screen.queryByText(s.error)).toBeNull();
  mockSignIn.mockResolvedValueOnce('error');
  await fireEvent.press(screen.getByLabelText(s.button));
  expect(screen.getByText(s.error)).toBeTruthy();
  expect(router.replace).not.toHaveBeenCalled();
});
