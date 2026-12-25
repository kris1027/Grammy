import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';

import TensesRoute from '@/app/(tenses)/tenses';

// The page with the real catalog, which has the guide lesson (spec 0007).

test('the intro link opens the guide lesson (spec 0011, covers: AC-4)', async () => {
  const push = jest.spyOn(router, 'push').mockImplementation(() => {});
  await render(<TensesRoute />);

  const link = screen.getByRole('link', { name: 'Otwórz lekcję: Jak wybrać czas?' });
  expect(within(link).getByText('Jak to działa?')).toBeOnTheScreen();
  await fireEvent.press(link);

  expect(push).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'choosing-a-tense' },
  });
  push.mockRestore();
});
