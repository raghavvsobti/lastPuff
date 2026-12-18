import { render } from '@testing-library/react-native';
import { useRef } from 'react';
import { Keyboard, TextInput, type ScrollViewInstance } from 'react-native';

import { FIELD_MARGIN, KEYBOARD_BEHAVIOR, useScrollToFocusedField } from './keyboard';

let shown: (() => void) | undefined;
const remove = jest.fn();

beforeEach(() => {
  shown = undefined;
  jest.spyOn(Keyboard, 'addListener').mockImplementation(((_event: string, cb: () => void) => {
    shown = cb;
    return { remove };
  }) as unknown as typeof Keyboard.addListener);
  jest.spyOn(global, 'requestAnimationFrame').mockImplementation((cb: FrameRequestCallback) => {
    cb(0);
    return 0;
  });
});

afterEach(() => jest.restoreAllMocks());

function Harness({ scroll }: { scroll: Partial<ScrollViewInstance> }) {
  const ref = useRef(scroll as ScrollViewInstance);
  useScrollToFocusedField(ref);
  return null;
}

it('avoids the keyboard on both platforms', () => {
  expect(KEYBOARD_BEHAVIOR).toBe('padding');
});

it('scrolls the focused field into view when the keyboard opens', async () => {
  const scrollTo = jest.fn();
  const inner = {};
  const measureLayout = jest.fn((_rel: unknown, ok: (x: number, y: number) => void) => ok(0, 600));
  jest.spyOn(TextInput.State, 'currentlyFocusedInput').mockReturnValue({ measureLayout } as never);
  const view = await render(<Harness scroll={{ scrollTo, getInnerViewRef: () => inner } as never} />);
  shown?.();
  expect(measureLayout).toHaveBeenCalledWith(inner, expect.any(Function), expect.any(Function));
  expect(scrollTo).toHaveBeenCalledWith({ y: 600 - FIELD_MARGIN, animated: true });
  await view.unmount();
  expect(remove).toHaveBeenCalled();
});

it('leaves the scroll alone when no field is focused', async () => {
  const scrollTo = jest.fn();
  jest.spyOn(TextInput.State, 'currentlyFocusedInput').mockReturnValue(null as never);
  await render(<Harness scroll={{ scrollTo, getInnerViewRef: () => ({}) } as never} />);
  shown?.();
  expect(scrollTo).not.toHaveBeenCalled();
});

it('never scrolls above the top', async () => {
  const scrollTo = jest.fn();
  jest.spyOn(TextInput.State, 'currentlyFocusedInput').mockReturnValue({ measureLayout: (_r: unknown, ok: (x: number, y: number) => void) => ok(0, 20) } as never);
  await render(<Harness scroll={{ scrollTo, getInnerViewRef: () => ({}) } as never} />);
  shown?.();
  expect(scrollTo).toHaveBeenCalledWith({ y: 0, animated: true });
});
