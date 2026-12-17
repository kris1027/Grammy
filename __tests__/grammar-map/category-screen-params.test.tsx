import { render, screen } from '@testing-library/react-native';
import { useLocalSearchParams } from 'expo-router';

import { CategoryScreen } from '@/features/grammar-map';

// A real URL always gives one string, so the odd params are faked here.
jest.mock('expo-router', () => {
  const actual = jest.requireActual('expo-router');
  const { createElement } = jest.requireActual<typeof import('react')>('react');
  const { Text } = jest.requireActual<typeof import('react-native')>('react-native');
  return {
    ...actual,
    useLocalSearchParams: jest.fn(),
    Stack: { Screen: () => null },
    Link: ({ children }: { readonly children: import('react').ReactNode }) =>
      createElement(Text, null, children),
  };
});

test.each([
  ['an array param', { id: ['tense-guide', 'nouns-and-articles'] }],
  ['a missing param', {}],
  ['an empty string', { id: '' }],
])('%s shows the not found page and never throws (covers: AC-9)', async (_name, params) => {
  jest.mocked(useLocalSearchParams).mockReturnValue(params);

  await render(<CategoryScreen />);

  expect(screen.getByRole('heading', { name: 'Nie znaleziono kategorii' })).toBeOnTheScreen();
});
