import { act, fireEvent } from '@testing-library/react-native';
import Storage from 'expo-sqlite/kv-store';
import { router } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';
import { View } from 'react-native';

import { getLesson, getTimeline } from '@/features/lessons';
import { PROGRESS_KEY } from '@/features/progress/storage';
import { MAX_APPEARING } from '@/ui/appear';
import * as motion from '@/ui/motion';

import { appRoutes } from '../../test-fixtures/app-routes';
import { currentTab, currentTabNode } from '../../test-fixtures/current-tab';

// What spec 0012 adds to a lesson: the timeline card, and counting the sections you read.

const open = (path: string) => renderRouter(appRoutes, { initialUrl: path });

const scrollView = () => {
  const node = currentTabNode()
    .queryAll(({ type }) => type === 'RCTScrollView')
    .at(-1);
  if (node === undefined) throw new Error('no scroll view');
  return node;
};

type Measure = (done: (x: number, y: number, width: number, height: number) => void) => void;
/** Not in the public types: the mocked `View` measures through its prototype. */
const viewPrototype = (View as unknown as { prototype: { measureInWindow: Measure } }).prototype;

/** The first `count` sections end on screen and the rest far below it. */
const showSections = (count: number) => {
  let measured = 0;
  jest.spyOn(viewPrototype, 'measureInWindow').mockImplementation((done) => {
    measured += 1;
    done(0, measured <= count ? 0 : 100_000, 300, 100);
  });
};

const savedSections = () =>
  JSON.parse(Storage.getItemSync(PROGRESS_KEY) ?? '{}').sectionsRead as unknown;

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('the timeline card (covers: AC-15, AC-19)', () => {
  test('sits after the summary and before the first section, as one image', async () => {
    const lookup = getLesson('past-continuous');
    if (lookup.kind !== 'ok') throw new Error('Past Continuous should be written');
    await open('/lesson/past-continuous');

    const spoken = getTimeline('past-continuous')?.spoken ?? 'no timeline';
    expect(currentTab().getByRole('img', { name: spoken })).toBeOnTheScreen();

    const nodes = currentTabNode().queryAll(() => true);
    const summary = nodes.indexOf(currentTab().getByText(lookup.topic.summary));
    const timeline = nodes.indexOf(currentTab().getByRole('img', { name: spoken }));
    const firstSection = nodes.indexOf(currentTab().getByRole('heading', { name: /^1\. / }));
    expect(summary).toBeGreaterThan(-1);
    expect(timeline).toBeGreaterThan(summary);
    expect(firstSection).toBeGreaterThan(timeline);
  });

  test('a lesson outside the tenses has none', async () => {
    await open('/lesson/articles');
    expect(currentTab().queryByRole('img', { name: /^Oś czasu/ })).toBeNull();
    expect(
      currentTab().queryByTestId('tense-timeline', { includeHiddenElements: true }),
    ).toBeNull();
  });
});

test.each([
  ['past-simple', 3],
  ['articles', 4],
])('%s moves its first %i sections, so 6 items in all (covers: AC-14)', async (id, moving) => {
  const appear = jest.spyOn(motion, 'appearMotion');
  await open(`/lesson/${id}`);
  const places = new Set(appear.mock.calls.map(([index]) => index));
  expect([...places].sort()).toEqual([0, 1, 2, 3, 4, 5]);
  expect(MAX_APPEARING - (getTimeline(id) === undefined ? 2 : 3)).toBe(moving);
});

describe('sections read (covers: AC-2, AC-3)', () => {
  test('scrolling saves the last section you reached, and Start shows it', async () => {
    await open('/lesson/past-simple');
    expect(savedSections()).toBeUndefined();

    showSections(3);
    await fireEvent.scroll(scrollView(), { nativeEvent: { contentOffset: { x: 0, y: 400 } } });
    expect(savedSections()).toEqual({ 'past-simple': 3 });

    await act(async () => router.navigate('/'));
    expect(currentTab().getByText('3 z 8')).toBeOnTheScreen();
    expect(
      currentTab().getByRole('link', {
        name: /^Kontynuuj lekcję: Past Simple, przeczytane 3 z 8 części, /,
      }),
    ).toBeOnTheScreen();
  });

  test.each(['contentSizeChange', 'scrollEndDrag', 'momentumScrollEnd'])(
    'looks again on %s, so a lesson that fits on one screen counts too',
    async (event) => {
      await open('/lesson/past-simple');
      showSections(8);
      await fireEvent(scrollView(), event, 390, 5000);
      expect(savedSections()).toEqual({ 'past-simple': 8 });
    },
  );
});
