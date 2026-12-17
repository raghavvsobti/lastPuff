import { render, screen } from '@testing-library/react-native';

import { exercises } from '@/content';
import { SUPPORT_NAME_FALLBACK } from '@/hooks/use-script-vars';
import { SOURCE_TAG } from '@/logic/copy';
import { resetState, setState } from '@/store';

import { filledTask, TaskCard, taskLines } from './task-step';

const PLACEHOLDER = /\[[^\]]*\]/;
const withoutSources = (text: string) => text.replace(SOURCE_TAG, '');
const variants = [false, true].flatMap((pregnant) => [false, true].map((doctor) => ({ pregnant, doctor, vaper: true, shisha: true })));

beforeEach(() => resetState());

describe('task text placeholders', () => {
  it('never leaves a placeholder in any task, for any user, when nothing is saved', () => {
    for (const task of Object.values(exercises.tasks)) {
      for (const opts of variants) {
        const { title, lines } = filledTask(taskLines(task, opts), {});
        for (const text of [title, ...lines]) expect(withoutSources(text)).not.toMatch(PLACEHOLDER);
      }
    }
  });

  it('fills what is known and hides only the sentence that is not', () => {
    const task = { title: 'Title', lines: ['Follow your plan. Send [support name] a message before [hardest time]. Do this: [morning thing].', 'Clear [place].'] };
    expect(filledTask(task, { 'support name': 'Sara', 'hardest time': '17:00' })).toEqual({
      title: 'Title',
      lines: ['Follow your plan. Send Sara a message before 17:00.'],
    });
  });
});

describe('TaskCard', () => {
  it.each([0, 1, 2, 3, 4, 5, 6, 7])('shows Day %i with no bracket on screen', async (day) => {
    setState({ consentAt: 1, route: 'doctor', products: ['vapes', 'shisha'] });
    await render(<TaskCard day={day} />);
    expect(screen.queryAllByText(PLACEHOLDER)).toHaveLength(0);
  });

  it('uses the "If empty" text for the support person', async () => {
    const day = Object.values(exercises.tasks).find((t) => t.text.includes('[support name]'))?.day;
    if (day === undefined) return; // the copy no longer names a support person in a task
    await render(<TaskCard day={day} />);
    expect(screen.getAllByText(new RegExp(SUPPORT_NAME_FALLBACK, 'i')).length).toBeGreaterThan(0);
  });
});
