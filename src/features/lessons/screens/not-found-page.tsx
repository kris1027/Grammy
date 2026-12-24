import { Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Heading } from '@/ui/heading';
import { Screen, UNDER_HEADER_EDGES } from '@/ui/screen';
import { TextLink } from '@/ui/text-link';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { openFirstPage } from './open-first-page';

export const BACK_HOME = 'Wróć do strony głównej';

export type NotFoundPageProps = {
  /** Polish, for example `Nie znaleziono lekcji`. */
  readonly title: string;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.lg, paddingTop: spacing.lg },
  }),
);

/** What a route shows for an id it does not know: a title and a link back home. */
export function NotFoundPage({ title }: NotFoundPageProps) {
  const styles = useThemedStyles(themed);

  return (
    <Screen edges={UNDER_HEADER_EDGES}>
      <Stack.Screen options={{ title: '' }} />
      <View style={styles.page}>
        <Heading level={1}>{title}</Heading>
        <TextLink onPress={() => openFirstPage('/')}>{BACK_HOME}</TextLink>
      </View>
    </Screen>
  );
}
