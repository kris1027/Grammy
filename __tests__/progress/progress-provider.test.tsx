import { fireEvent, render, screen } from '@testing-library/react-native';
import Storage from 'expo-sqlite/kv-store';
import { useEffect } from 'react';
import { Pressable, Text } from 'react-native';

import {
  ProgressProvider,
  useProgress,
  type ProgressStorage,
  type ProgressValue,
} from '@/features/progress';
import { kvProgressStorage, PROGRESS_KEY } from '@/features/progress/storage';

// All 12 tenses are written now; this file tests unwritten tenses, so it keeps the
// starter lesson set (feature 7).
jest.mock('@/features/lessons/views/queries', () =>
  jest.requireActual('../../test-fixtures/starter-lessons'),
);

/** An in memory storage that records every write. */
const memoryStorage = (initial: string | null = null) => {
  let value = initial;
  const writes: string[] = [];
  const storage: ProgressStorage = {
    read: () => value,
    write: (next) => {
      writes.push(next);
      value = next;
    },
  };
  return { storage, writes, current: () => value };
};

const MARKED = JSON.stringify({
  version: 1,
  learned: [{ topicId: 'present-simple', learnedAt: '2026-11-29T18:04:11.000Z' }],
  lastTopicId: 'past-simple',
});

/** Shows the progress as text and offers buttons for each action. */
function Probe({ onValue }: { readonly onValue?: (value: ProgressValue) => void }) {
  const progress = useProgress();
  useEffect(() => {
    onValue?.(progress);
  });
  return (
    <>
      <Text testID="last">{progress.lastTopicId ?? 'none'}</Text>
      <Text testID="present-simple">{progress.isLearned('present-simple') ? 'yes' : 'no'}</Text>
      <Pressable role="button" onPress={() => progress.toggleLearned('present-simple')}>
        <Text>toggle</Text>
      </Pressable>
      <Pressable role="button" onPress={() => progress.recordOpened('articles')}>
        <Text>open articles</Text>
      </Pressable>
    </>
  );
}

const renderWith = (storage: ProgressStorage, onValue?: (value: ProgressValue) => void) =>
  render(
    <ProgressProvider storage={storage}>
      <Probe onValue={onValue} />
    </ProgressProvider>,
  );

let warn: jest.SpyInstance;

beforeEach(() => {
  jest.useFakeTimers({ now: new Date('2026-11-29T18:04:11.000Z') });
  warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
  warn.mockRestore();
  jest.useRealTimers();
});

test('shows saved progress on the first render (covers: AC-6)', async () => {
  const { storage } = memoryStorage(MARKED);
  const seen: string[] = [];
  await renderWith(storage, (value) => seen.push(value.lastTopicId ?? 'none'));

  expect(screen.getByTestId('last')).toHaveTextContent('past-simple');
  expect(screen.getByTestId('present-simple')).toHaveTextContent('yes');
  expect(seen[0]).toBe('past-simple');
});

test('saves a toggle with the date, and a fresh provider reads it back (covers: AC-1, AC-6)', async () => {
  const memory = memoryStorage();
  await renderWith(memory.storage);

  await fireEvent.press(screen.getByRole('button', { name: 'toggle' }));

  expect(screen.getByTestId('present-simple')).toHaveTextContent('yes');
  expect(memory.current()).toBe(
    '{"version":1,"learned":[{"topicId":"present-simple","learnedAt":"2026-11-29T18:04:11.000Z"}]}',
  );

  // Restart: unmount, then a new provider over the same storage.
  await screen.unmount();
  await renderWith(memory.storage);
  expect(screen.getByTestId('present-simple')).toHaveTextContent('yes');
});

test('launch writes nothing, and opening the same lesson twice writes once (covers: AC-4, AC-6)', async () => {
  const memory = memoryStorage(MARKED);
  await renderWith(memory.storage);
  expect(memory.writes).toEqual([]);

  await fireEvent.press(screen.getByRole('button', { name: 'open articles' }));
  await fireEvent.press(screen.getByRole('button', { name: 'open articles' }));

  expect(memory.writes).toHaveLength(1);
  expect(JSON.parse(memory.writes[0] ?? '')).toMatchObject({ lastTopicId: 'articles' });
});

test('broken saved entries leave storage on the next real change (covers: AC-7)', async () => {
  const memory = memoryStorage(
    JSON.stringify({
      version: 1,
      learned: [
        { topicId: 'nope', learnedAt: 'x' },
        { topicId: 'present-perfect', learnedAt: 'x' },
      ],
      lastTopicId: 'present-perfect',
    }),
  );
  await renderWith(memory.storage);

  expect(screen.getByTestId('last')).toHaveTextContent('none');
  expect(memory.writes).toEqual([]);

  await fireEvent.press(screen.getByRole('button', { name: 'toggle' }));

  expect(JSON.parse(memory.current() ?? '')).toEqual({
    version: 1,
    learned: [{ topicId: 'present-simple', learnedAt: '2026-11-29T18:04:11.000Z' }],
  });
});

test('a read that throws starts empty, and never writes over what is saved (covers: AC-7, AC-8, spec 0012 AC-17)', async () => {
  const write = jest.fn();
  const storage: ProgressStorage = {
    read: () => {
      throw new Error('disk gone');
    },
    write,
  };
  await renderWith(storage);
  expect(warn).toHaveBeenCalledTimes(1);

  expect(screen.getByTestId('last')).toHaveTextContent('none');
  expect(screen.getByTestId('present-simple')).toHaveTextContent('no');

  await fireEvent.press(screen.getByRole('button', { name: 'toggle' }));
  expect(screen.getByTestId('present-simple')).toHaveTextContent('yes');
  expect(write).not.toHaveBeenCalled();
});

test('a write that throws keeps the change, warns once and retries next time (covers: AC-8)', async () => {
  const write = jest.fn(() => {
    throw new Error('disk full');
  });
  await renderWith({ read: () => null, write });

  await fireEvent.press(screen.getByRole('button', { name: 'toggle' }));

  expect(screen.getByTestId('present-simple')).toHaveTextContent('yes');
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledWith('Grammy: could not save progress', expect.any(Error));

  await fireEvent.press(screen.getByRole('button', { name: 'open articles' }));
  expect(write).toHaveBeenCalledTimes(2);
});

test('the actions keep their identity across changes (covers: AC-4)', async () => {
  const values: ProgressValue[] = [];
  await renderWith(memoryStorage().storage, (value) => values.push(value));

  await fireEvent.press(screen.getByRole('button', { name: 'toggle' }));
  await fireEvent.press(screen.getByRole('button', { name: 'open articles' }));

  const first = values[0];
  const last = values[values.length - 1];
  expect(values.length).toBeGreaterThan(1);
  expect(last?.toggleLearned).toBe(first?.toggleLearned);
  expect(last?.recordOpened).toBe(first?.recordOpened);
});

test('without a provider, progress is empty and the actions do nothing', async () => {
  await render(<Probe />);

  await fireEvent.press(screen.getByRole('button', { name: 'toggle' }));

  expect(screen.getByTestId('last')).toHaveTextContent('none');
  expect(screen.getByTestId('present-simple')).toHaveTextContent('no');
});

test('the default storage uses the one key in the key value store (covers: AC-6)', async () => {
  kvProgressStorage.write('{"version":1,"learned":[]}');

  expect(Storage.getItemSync(PROGRESS_KEY)).toBe('{"version":1,"learned":[]}');
  expect(PROGRESS_KEY).toBe('grammy.progress');

  Storage.setItemSync(PROGRESS_KEY, MARKED);
  await render(
    <ProgressProvider>
      <Probe />
    </ProgressProvider>,
  );
  expect(screen.getByTestId('last')).toHaveTextContent('past-simple');
});
