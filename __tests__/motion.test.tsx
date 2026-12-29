import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo, AppState, StyleSheet, Text } from 'react-native';

import { MAX_APPEARING, Appear } from '@/ui/appear';
import { appearMotion, loopMotions, onceMotions, ringMotion } from '@/ui/motion';
import { LoopingMotion, ReactionMotion } from '@/ui/moving';
import { useOpeningMotion, usePageMotion, PageMotionProvider } from '@/ui/page-motion';
import { PressableScale } from '@/ui/pressable-scale';
import { ProgressRing } from '@/ui/progress-ring';
import { ReduceMotionProvider, useReduceMotion } from '@/ui/reduce-motion';

// A spy, because Animated does not show `animatedProps` on what it draws in Jest.
jest.mock('@/ui/motion', () => {
  const actual = jest.requireActual<typeof import('@/ui/motion')>('@/ui/motion');
  return { ...actual, ringMotion: jest.fn(actual.ringMotion) };
});

// Motion rules (spec 0012, AC-14 and AC-16). Jest does not play CSS animations, so these
// tests check the decisions, and /check verify looks at the movement itself.

const State = () => {
  const motion = useOpeningMotion();
  const { visible } = usePageMotion();
  return <Text testID="state">{`${motion} ${String(visible)} ${String(useReduceMotion())}`}</Text>;
};
const state = () => screen.getByTestId('state').props.children as string;

const page = (focused: boolean, late = false) => (
  <ReduceMotionProvider>
    <PageMotionProvider focused={focused}>
      {!late && <State />}
      {late && <State key="late" />}
    </PageMotionProvider>
  </ReduceMotionProvider>
);

const listenForReduceMotion = () => {
  const listeners: ((on: boolean) => void)[] = [];
  jest.spyOn(AccessibilityInfo, 'addEventListener').mockImplementation(((
    name: string,
    listener: (on: boolean) => void,
  ) => {
    if (name === 'reduceMotionChanged') listeners.push(listener);
    return { remove: jest.fn() };
  }) as never);
  return (on: boolean) => act(async () => listeners.forEach((listener) => listener(on)));
};

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

test('an entrance waits for the first look, plays, and does not start over', async () => {
  await render(page(false));
  expect(state()).toBe('waiting false false');
  await screen.rerender(page(true));
  await act(async () => jest.advanceTimersByTime(50));
  expect(state()).toBe('playing true false');
  await screen.rerender(page(false));
  expect(state()).toBe('playing false false');
});

test('a part added after the page opened is simply there', async () => {
  await render(page(true));
  await act(async () => jest.advanceTimersByTime(50));
  await screen.rerender(page(true, true));
  expect(state()).toBe('off true false');
});

test('Reduce Motion stops every move, also while the app runs (covers: AC-16)', async () => {
  const setReduceMotion = listenForReduceMotion();
  await render(page(true));
  expect(state()).toMatch(/^playing/);
  await setReduceMotion(true);
  expect(state()).toBe('off true true');
  await setReduceMotion(false);
  expect(state()).toBe('off true false');
});

test('only the first items of a page move, each a little later', async () => {
  const delays = Array.from({ length: MAX_APPEARING }, (_, index) =>
    JSON.stringify(appearMotion(index)),
  );
  expect(new Set(delays).size).toBe(MAX_APPEARING);

  await render(
    <Appear index={MAX_APPEARING}>
      <Text>later</Text>
    </Appear>,
  );
  expect(screen.getByText('later')).toBeOnTheScreen();
});

// Reanimated can lose the frame that returns a finished item to its own style, when a slow launch
// makes a move start and end in one frame. So the move itself has to end on the finished look.
test.each([
  ['appear', appearMotion(0), { opacity: 1, transform: [{ translateY: 0 }] }],
  ['pop', onceMotions.pop, { opacity: 1, transform: [{ scale: 1 }, { rotate: '0deg' }] }],
  ['fill', onceMotions.fill, { transform: [{ scaleX: 1 }] }],
  ['ring', ringMotion(100, 40), { strokeDashoffset: 40 }],
])('%s holds its finished look, so a slow launch hides nothing (covers: AC-14)', (_, css, end) => {
  expect(css).toMatchObject({ animationName: { to: end }, animationFillMode: 'both' });
});

test('the ring drops its held opening move once the value changes, and follows it', async () => {
  const ring = (value: number) => <ProgressRing value={value} text="" label="ring" />;
  const arc = () => screen.getByTestId('ring-arc', { includeHiddenElements: true }).props;
  const offsetAt = (value: number) => arc().strokeDashoffset / (1 - value);

  await render(ring(0.25));
  expect(ringMotion).toHaveBeenCalled();
  jest.mocked(ringMotion).mockClear();
  const circumference = offsetAt(0.25);

  await screen.rerender(ring(0.5));
  expect(offsetAt(0.5)).toBeCloseTo(circumference);
  // Back to the first value: still no replay.
  await screen.rerender(ring(0.25));
  expect(offsetAt(0.25)).toBeCloseTo(circumference);
  expect(ringMotion).not.toHaveBeenCalled();
});

test('a press shrinks, or fades with Reduce Motion (covers: AC-13, AC-16)', async () => {
  const setReduceMotion = listenForReduceMotion();
  await render(
    <ReduceMotionProvider>
      <PressableScale role="button" testID="button" />
    </ReduceMotionProvider>,
  );
  const button = () => screen.getByTestId('button');
  await fireEvent(button(), 'pressIn');
  expect(button()).toHaveStyle({ transform: [{ scale: 0.96 }] });
  await fireEvent(button(), 'pressOut');
  expect(button()).toHaveStyle({ transform: [{ scale: 1 }] });

  await setReduceMotion(true);
  await fireEvent(button(), 'pressIn');
  expect(button()).toHaveStyle({ opacity: 0.6 });
});

/** The animation a moving part around `text` was given. Reanimated keeps it here in Jest. */
const animationAround = (text: string): Record<string, unknown> =>
  StyleSheet.flatten(screen.getByText(text).parent?.props.jestInlineStyle) ?? {};

describe('moves that repeat (covers: AC-14, AC-16)', () => {
  const wave = (focused: boolean, short: boolean) => (
    <ReduceMotionProvider>
      <PageMotionProvider focused={focused}>
        <LoopingMotion name="wave" short={short}>
          <Text>wave</Text>
        </LoopingMotion>
      </PageMotionProvider>
    </ReduceMotionProvider>
  );

  test('run without end on Start, and wait while another tab is open', async () => {
    await render(wave(true, false));
    expect(animationAround('wave')).toMatchObject({
      animationIterationCount: 'infinite',
      animationPlayState: 'running',
    });
    await screen.rerender(wave(false, false));
    expect(animationAround('wave')).toMatchObject({ animationPlayState: 'paused' });
  });

  test('wait while the app is not active', async () => {
    const listeners: ((state: string) => void)[] = [];
    jest.spyOn(AppState, 'addEventListener').mockImplementation(((
      _: string,
      listener: (state: string) => void,
    ) => {
      listeners.push(listener);
      return { remove: jest.fn() };
    }) as never);
    const become = (state: string) =>
      act(async () => listeners.forEach((listener) => listener(state)));

    await render(wave(true, false));
    await become('background');
    expect(animationAround('wave')).toMatchObject({ animationPlayState: 'paused' });
    await become('active');
    expect(animationAround('wave')).toMatchObject({ animationPlayState: 'running' });
  });

  test('beside text you read, each one ends within 5 seconds', async () => {
    Object.values(loopMotions).forEach(({ css, shortRepeats }) =>
      expect(css.animationDuration * shortRepeats).toBeLessThan(5000),
    );
    await render(wave(true, true));
    expect(animationAround('wave')).toMatchObject({
      animationIterationCount: loopMotions.wave.shortRepeats,
    });
  });

  test('do not move at all with Reduce Motion', async () => {
    const setReduceMotion = listenForReduceMotion();
    await render(wave(true, false));
    await setReduceMotion(true);
    expect(animationAround('wave')).not.toHaveProperty('animationName');
  });
});

test('an answer moves only right after you pick it, and never with Reduce Motion (covers: AC-16)', async () => {
  const setReduceMotion = listenForReduceMotion();
  const answer = (name: 'shake' | undefined) => (
    <ReduceMotionProvider>
      <ReactionMotion name={name}>
        <Text>answer</Text>
      </ReactionMotion>
    </ReduceMotionProvider>
  );
  await render(answer(undefined));
  expect(animationAround('answer')).not.toHaveProperty('animationName');
  await screen.rerender(answer('shake'));
  expect(animationAround('answer')).toMatchObject({
    animationName: onceMotions.shake.animationName,
  });
  await setReduceMotion(true);
  expect(animationAround('answer')).not.toHaveProperty('animationName');
});
