import { fireEvent, render, screen } from '@testing-library/react-native';

import JoinGroup from '@/app/groups/join';
import { AppTabs } from '@/components/app-tabs';
import { support } from '@/content';
import { getState, resetState, setState } from '@/store';

jest.mock('expo-router', () => {
  // Stand-in for Protected: renders its children only when the guard is true.
  function Protected({ guard, children }: { guard: boolean; children: unknown }) {
    return guard ? children : null;
  }
  return { router: { push: jest.fn(), back: jest.fn(), replace: jest.fn(), canGoBack: () => true }, Stack: { Protected } };
});
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn() }));

// A stand-in tab bar that shows which tabs are visible.
jest.mock('expo-router/native-tabs', () => {
  const { Text } = jest.requireActual('react-native');
  function Trigger({ name, hidden }: { name: string; hidden?: boolean }) {
    return hidden ? null : <Text>{`tab:${name}`}</Text>;
  }
  Trigger.Label = function Label() {
    return null;
  };
  Trigger.Icon = function TabIcon() {
    return null;
  };
  function NativeTabs({ children }: { children: unknown }) {
    return children;
  }
  NativeTabs.Trigger = Trigger;
  return { NativeTabs };
});

const R = support.whatsappRequest;

beforeEach(() => {
  resetState();
  setState({ consentAt: Date.now() - 1000 });
});

describe('tab bar', () => {
  it('shows only Home and Profile during Days 0 to 7', async () => {
    setState({ program: { ...getState().program, completedAt: { 0: 1, 6: 2 } } });
    await render(<AppTabs />);
    expect(screen.getByText('tab:index')).toBeTruthy();
    expect(screen.getByText('tab:profile')).toBeTruthy();
    for (const t of ['progress', 'community', 'tools']) expect(screen.queryByText(`tab:${t}`)).toBeNull();
  });

  it('adds Progress, Community and Tools once Day 7 is done', async () => {
    setState({ program: { ...getState().program, completedAt: { 7: 3 } } });
    await render(<AppTabs />);
    for (const t of ['index', 'progress', 'community', 'tools', 'profile']) expect(screen.getByText(`tab:${t}`)).toBeTruthy();
  });
});

describe('WhatsApp join request (no invite link yet)', () => {
  it('saves the request on the phone only after the tick', async () => {
    await render(<JoinGroup />);
    await fireEvent.changeText(screen.getByLabelText(R.nameLabel), 'Sara');
    await fireEvent.changeText(screen.getByLabelText(R.numberLabel), '+971 50 123 4567');
    expect(screen.getByRole('button', { name: R.button })).toBeDisabled();
    await fireEvent.press(screen.getByRole('checkbox', { name: R.tick }));
    await fireEvent.press(screen.getByRole('button', { name: R.button }));
    expect(getState().communityRequest).toMatchObject({ name: 'Sara', phone: '+971501234567', groupType: 'everyone', status: 'saved', v: 1 });
    expect(screen.getByText(R.savedTitle)).toBeTruthy();
    expect(screen.getByText(R.savedBody)).toBeTruthy();
  });

  it('refuses a number without a country code and saves nothing', async () => {
    await render(<JoinGroup />);
    await fireEvent.changeText(screen.getByLabelText(R.nameLabel), 'Sara');
    await fireEvent.changeText(screen.getByLabelText(R.numberLabel), '050 123 4567');
    await fireEvent.press(screen.getByRole('checkbox', { name: R.tick }));
    await fireEvent.press(screen.getByRole('button', { name: R.button }));
    expect(getState().communityRequest).toBeUndefined();
    expect(screen.getByText(R.numberError)).toBeTruthy();
  });

  it('removes a saved request', async () => {
    setState({ communityRequest: { id: 'a', name: 'Sara', phone: '+971501234567', groupType: 'women', requestedAt: Date.now(), status: 'saved', v: 1 } });
    await render(<JoinGroup />);
    await fireEvent.press(screen.getByRole('button', { name: R.remove }));
    expect(getState().communityRequest).toBeUndefined();
    expect(screen.getByText(R.removed)).toBeTruthy();
  });

  it('is cleared with all data', () => {
    setState({ communityRequest: { id: 'a', name: 'Sara', phone: '+971501234567', groupType: 'women', requestedAt: 1, status: 'saved', v: 1 } });
    resetState();
    expect(getState().communityRequest).toBeUndefined();
  });
});

describe('milestone screens', () => {
  it('never print a source tag like [NHS] in the text', async () => {
    const { after } = jest.requireActual('@/content') as typeof import('@/content');
    const { SOURCE_TAG } = jest.requireActual('@/logic/copy') as typeof import('@/logic/copy');
    const router = jest.requireMock('expo-router') as Record<string, unknown>;
    const Milestone = (jest.requireActual('@/app/milestone') as { default: () => React.JSX.Element }).default;
    for (const m of after.milestones) {
      router.useLocalSearchParams = () => ({ day: String(m.day) });
      router.Redirect = function Redirect() {
        return null;
      };
      const view = await render(<Milestone />);
      // Only the words on screen: the text children of the rendered tree.
      const words: string[] = [];
      const walk = (n: unknown): void => {
        if (typeof n === 'string') words.push(n);
        else if (Array.isArray(n)) n.forEach(walk);
        else if (n && typeof n === 'object' && 'children' in n) walk((n as { children: unknown }).children);
      };
      walk(view.toJSON());
      const text = words.join(' ');
      expect(text.length).toBeGreaterThan(20);
      expect({ day: m.day, tag: text.match(new RegExp(SOURCE_TAG.source))?.[0] ?? null }).toEqual({ day: m.day, tag: null });
      await view.unmount();
    }
  });
});
