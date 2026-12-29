import { act, renderHook } from '@testing-library/react-native';
import { useWindowDimensions, type ViewInstance } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

import { useSectionsRead } from '@/features/lessons/screens/use-sections-read';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

/** A section whose bottom edge sits at `bottom` on the screen. */
const section = (place: { bottom: number; height?: number }) =>
  ({
    measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => {
      const height = place.height ?? 100;
      done(0, place.bottom - height, 300, height);
    },
  }) as unknown as ViewInstance;

const setUp = async (places: readonly { bottom: number; height?: number }[]) => {
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({ width: 390, height: 800, scale: 3, fontScale: 1 });
  const onRead = jest.fn();
  const { result } = await renderHook(() => useSectionsRead('past-simple', onRead), {
    wrapper: ({ children }) => (
      <SafeAreaInsetsContext.Provider value={{ top: 60, bottom: 90, left: 0, right: 0 }}>
        {children}
      </SafeAreaInsetsContext.Provider>
    ),
  });
  places.forEach((place, index) => result.current.sectionRef(index)(section(place)));
  return { onRead, check: () => act(async () => result.current.check()) };
};

// Covers: spec 0012, AC-3. 800 high with 90 under the tab bar leaves 710 to see.
test('a section counts once its end is above the tab bar', async () => {
  const places = [{ bottom: 400 }, { bottom: 710 }, { bottom: 711 }];
  const { onRead, check } = await setUp(places);

  await check();
  expect(onRead.mock.calls).toEqual([['past-simple', 2]]);
});

test('scrolling back never lowers the count, and scrolling on adds to it', async () => {
  const places = [{ bottom: 400 }, { bottom: 900 }, { bottom: 1500 }];
  const { onRead, check } = await setUp(places);

  await check();
  places.forEach((place) => (place.bottom += 500));
  await check();
  places.forEach((place) => (place.bottom -= 1500));
  await check();
  expect(onRead.mock.calls).toEqual([
    ['past-simple', 1],
    ['past-simple', 3],
  ]);
});

test('a section without a layout yet does not count', async () => {
  const { onRead, check } = await setUp([{ bottom: 0, height: 0 }]);
  await check();
  expect(onRead).not.toHaveBeenCalled();
});
