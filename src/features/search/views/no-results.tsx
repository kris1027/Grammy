import { StyleSheet, View } from 'react-native';

import { openFirstPage } from '@/features/lessons';
import { AppText } from '@/ui/app-text';
import { TextLink } from '@/ui/text-link';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { BROWSE_TOPICS, noResultsLine } from '../search-copy';

export type NoResultsProps = {
  readonly typed: string;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({ block: { gap: spacing.sm } }),
);

/** Says what found nothing, and offers the topics instead (AC-14). */
export function NoResults({ typed }: NoResultsProps) {
  const styles = useThemedStyles(themed);

  return (
    <View style={styles.block}>
      <AppText>{noResultsLine(typed)}</AppText>
      <TextLink onPress={() => openFirstPage('/topics')}>{BROWSE_TOPICS}</TextLink>
    </View>
  );
}
