/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Render smoke tests: each main screen renders with approved copy and without
 * throwing, in both a fresh state and an after-Day-7 state.
 */
import { render, screen } from '@testing-library/react-native';

import { after, app, day0, days, exercises, support } from '@/content';
import { DAY_GAP_MS } from '@/logic/program';
import { DAY } from '@/logic/time';
import { LessonRunner } from '@/screens/lesson';
import { Home } from '@/screens/home';
import { resetState, setState } from '@/store';
import { themes, type ThemeId, typography } from '@/theme';

jest.mock('expo-router', () => {
  const React = jest.requireActual('react');
  return {
    router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
    Redirect: () => null,
    useLocalSearchParams: () => ({}),
    useFocusEffect: (cb: () => void) => React.useEffect(() => cb(), [cb]),
  };
});

const T = Date.now();

function finishedProgram(route: 'safe' | 'doctor' = 'safe') {
  setState({
    consentAt: T - 10 * DAY,
    route,
    reasons: ['my kids', 'my sleep'],
    numbers: { usesPerDay: 15, costPerWeek: 140, hardTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
    program: {
      completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, T - 20 * DAY + d * DAY_GAP_MS])),
      stepReached: {},
    },
    freeSince: T - 12 * DAY,
    milestonesSeen: [1, 3, 7],
  });
}

beforeEach(() => resetState());

describe.each(Object.keys(themes) as ThemeId[])('Home in %s', (themeId) => {
  beforeEach(() => setState({ themeId }));

  it('shows Day 0 and its Start button for a new user', async () => {
    setState({ consentAt: T });
    await render(<Home />);
    expect(screen.getByText(app.brandName)).toHaveStyle({
      color: themes[themeId].primary,
      fontFamily: typography[themeId].fonts.headingBold,
    });
    expect(screen.getByText('Day 0 of 7')).toBeTruthy();
    expect(screen.getByText(app.dayCards[0].title)).toBeTruthy();
    expect(screen.getByText('Start Day 0')).toBeTruthy();
    expect(screen.queryByText(app.homeProgram.sos)).toBeNull();
  });

  it('shows the 12-hour wait after Day 0 and the two-reason strip', async () => {
    setState({ consentAt: T, reasons: ['my kids', 'my sleep'], program: { completedAt: { 0: T - 60_000 }, stepReached: {} } });
    await render(<Home />);
    expect(screen.getByText('Day 1 of 7')).toBeTruthy();
    expect(screen.getByText(/^Day 1 opens in 11 h 59 min$/)).toBeTruthy();
    expect(screen.getByText('You stop for my kids and my sleep.')).toBeTruthy();
  });

  it('shows SOS only once Day 7 is done, and keeps it when a slip reopens Days 6 and 7', async () => {
    const upTo = (n: number) => Object.fromEntries(Array.from({ length: n + 1 }, (_, d) => [d, T - (9 - d) * DAY]));
    setState({ consentAt: T, program: { completedAt: upTo(6), stepReached: {} } });
    const { unmount } = await render(<Home />);
    expect(screen.queryByText(app.homeProgram.sos)).toBeNull();
    await unmount();
    setState({ program: { completedAt: upTo(7), stepReached: {} } });
    const after = await render(<Home />);
    expect(screen.getByText(app.homeProgram.sos)).toBeTruthy();
    await after.unmount();
    setState({ program: { completedAt: upTo(5), stepReached: {} }, slipRedo: true });
    await render(<Home />);
    expect(screen.getByText(app.homeProgram.sos)).toBeTruthy();
  });

  it('keeps vape-only lesson titles on Home', async () => {
    setState({ consentAt: T, products: ['vapes'], program: { completedAt: { 0: T - DAY }, stepReached: {} } });
    await render(<Home />);
    expect(screen.getByText(app.dayCardsVapeOnly.title[1])).toBeTruthy();
  });

  it('uses the vape-only counter after the program', async () => {
    finishedProgram();
    setState({ products: ['vapes'] });
    await render(<Home />);
    expect(screen.getByText(after.progress.uses.labelVapeOnly)).toBeTruthy();
    expect(screen.queryByText(after.progress.uses.label)).toBeNull();
  });

  it('shows days free, the check-in and the next health win after Day 7', async () => {
    finishedProgram();
    await render(<Home />);
    expect(screen.getByText('Day 12 free')).toBeTruthy();
    expect(screen.getByText(app.homeAfter.checkIn)).toBeTruthy();
    expect(screen.getByText('Next health win in 2 days.')).toBeTruthy();
    expect(screen.getByLabelText(support.coach.card.button)).toBeTruthy();
  });
});

describe('Lessons', () => {
  it('restores the products step if a saved step has lost its answers', async () => {
    setState({ consentAt: T, program: { completedAt: {}, stepReached: { 0: 3 } } });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.products.question)).toBeTruthy();
  });

  it('restores the smoking questions if the safety step has lost them', async () => {
    setState({ consentAt: T, products: ['cigarettes'], program: { completedAt: {}, stepReached: { 0: 3 } } });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.smoking.questions[0].text)).toBeTruthy();
  });

  it('starts Day 0 with the welcome card', async () => {
    setState({ consentAt: T });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.welcome.title)).toBeTruthy();
    expect(screen.getByText(day0.welcome.button)).toBeTruthy();
  });

  it('opens Day 7 at "Before you start" with the doctor reminder for 0.4b users (never locked)', async () => {
    setState({
      consentAt: T,
      route: 'doctor',
      program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, T - 10 * DAY + d * DAY_GAP_MS])), stepReached: { 7: 1 } },
    });
    await render(<LessonRunner day={7} />);
    expect(screen.getByText(days.day7.beforeStart.title)).toBeTruthy();
    expect(screen.getByText(days.day7.beforeStart.doctorChoice.notYet)).toBeTruthy();
  });

  it('starts Days 1 to 7 with the smoking diary question', async () => {
    setState({
      consentAt: T,
      program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, T - 10 * DAY + d * DAY_GAP_MS])), stepReached: {} },
    });
    await render(<LessonRunner day={7} />);
    expect(screen.getByText(exercises.diary.d1.question)).toBeTruthy();
  });

  it('skips the diary on a redo of Day 7 after a slip and asks only the medicine question', async () => {
    setState({
      consentAt: T,
      slipRedo: true,
      route: 'safe',
      safety: [false, false, false, false, false, false],
      program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, T - 10 * DAY + d * DAY_GAP_MS])), stepReached: {} },
    });
    await render(<LessonRunner day={7} />);
    expect(screen.queryByText(exercises.diary.d1.question)).toBeNull();
    expect(screen.getByText(days.day7.beforeStart.title)).toBeTruthy();
    expect(screen.getByText(days.day7.beforeStart.q2.text)).toBeTruthy();
    expect(screen.queryByText(days.day7.beforeStart.q1.text)).toBeNull();
  });

  it.each([1, 2, 3, 4, 5, 6] as const)('renders the first step of Day %i', async (d) => {
    setState({
      consentAt: T,
      program: { completedAt: Object.fromEntries(Array.from({ length: d }, (_, i) => [i, T - 30 * DAY + i * DAY_GAP_MS])), stepReached: {} },
    });
    await render(<LessonRunner day={d} />);
    expect(screen.toJSON()).toBeTruthy();
  });
});

describe('Tabs and safety screens', () => {
  it('Progress shows money and the healing card', async () => {
    finishedProgram();
    const Progress = require('@/app/(tabs)/progress').default;
    await render(<Progress />);
    expect(screen.getByText(after.progress.title)).toBeTruthy();
    expect(screen.getByText('12')).toBeTruthy();
    expect(screen.getByText(after.progress.healing.title)).toBeTruthy();
  });

  it('keeps "I feel unwell" in Profile before and after SOS opens', async () => {
    const Profile = require('@/app/(tabs)/profile').default;
    for (const completedAt of [{ 0: T - DAY }, { 0: T - 9 * DAY, 7: T - DAY }]) {
      setState({ consentAt: T, program: { completedAt, stepReached: {} } });
      const { unmount } = await render(<Profile />);
      expect(screen.getAllByText(app.sos.unwell)).toHaveLength(1);
      await unmount();
    }
  });

  it('Profile shows private notifications on and the badges row', async () => {
    finishedProgram();
    const Profile = require('@/app/(tabs)/profile').default;
    await render(<Profile />);
    expect(screen.getByText(app.profile.rows.privateNotifications.label)).toBeTruthy();
    expect(screen.getByLabelText(app.profile.rows.privateNotifications.label).props.value).toBe(true);
    expect(screen.getByText(/of 13 earned$/)).toBeTruthy();
  });

  it('Emergency screen calls the local number (998 by default)', async () => {
    const Emergency = require('@/app/emergency').default;
    await render(<Emergency />);
    expect(screen.getByText(support.emergency.title)).toBeTruthy();
    expect(screen.getByText(/^Call \d+ now$/)).toBeTruthy();
    expect(screen.getByText(support.emergency.addContact)).toBeTruthy();
  });

  it('Tools, Community and the timeline render', async () => {
    finishedProgram();
    for (const path of ['@/app/(tabs)/tools', '@/app/(tabs)/community', '@/app/timeline', '@/app/badges', '@/app/check-in', '@/app/slip', '@/app/groups/join']) {
      const C = require(path).default;
      await render(<C />);
      expect(screen.toJSON()).toBeTruthy();
    }
  });
});

describe('2.2a The lies a craving tells', () => {
  it('shows each lie with its truth, from the approved table', async () => {
    const { Lies } = jest.requireActual('@/screens/lesson/day-steps') as typeof import('@/screens/lesson/day-steps');
    const { generated: g } = jest.requireActual('@/content') as typeof import('@/content');
    const L = g.cravingLies;
    expect(L.items).toHaveLength(17);
    await render(<Lies day={2} step={{ id: '2.2a', kind: 'lies', type: 'read', minutes: 3 }} onNext={jest.fn()} onExit={jest.fn()} />);
    expect(screen.getByText(L.title)).toBeTruthy();
    expect(screen.getByText(`"${L.items[0].says}"`)).toBeTruthy();
    expect(screen.getByText(L.items[0].truth)).toBeTruthy();
    for (const item of L.items) expect(`${item.says} ${item.truth}`).not.toMatch(/\[|\(no health claim\)/);
  });
});

it('distinguishes the current day from completed days in Pulse', async () => {
  setState({
    themeId: 'pulse', consentAt: T - 4 * DAY,
    program: { completedAt: { 0: T - 3 * DAY, 1: T - DAY }, stepReached: {} },
  });
  await render(<Home />);
  expect(screen.getByText('Day 2 of 7')).toBeTruthy();
  expect(screen.getByText('1 of 7 done')).toBeTruthy();
  expect(screen.getByRole('progressbar', { name: '1 of 7 done' })).toBeTruthy();
});
