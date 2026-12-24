import { Stack, useFocusEffect, useNavigation } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  StyleSheet,
  View,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';
import type { SearchBarCommands } from 'react-native-screens';

import { getLesson, listCategories, listTopics, TOPIC_KEYWORDS } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { Screen, UNDER_HEADER_EDGES } from '@/ui/screen';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';
import { useTheme } from '@/ui/use-theme';

import { foldWords } from '../model/fold-words';
import { buildSearchIndex } from '../model/search-index';
import { searchLessons } from '../model/search-lessons';
import { NO_RESULTS_SPOKEN, resultsSpoken, SEARCH_PLACEHOLDER } from '../search-copy';
import { BrowseList } from '../views/browse-list';
import { NoResults } from '../views/no-results';
import { ResultList } from '../views/result-list';

/** How long after the last letter VoiceOver says the number of results (AC-17). */
export const SEARCH_ANNOUNCE_DELAY_MS = 500;

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({ page: { paddingTop: spacing.lg } }),
);

const createIndex = () =>
  buildSearchIndex({
    categories: listCategories(),
    topicsOf: listTopics,
    lessonOf: getLesson,
    keywords: TOPIC_KEYWORDS,
  });

/**
 * The `Szukaj` tab: the system search field over every lesson, then over what matches. The
 * typed text lives here, and survives because tabs stay mounted. Nothing is saved.
 */
export function SearchScreen() {
  const styles = useThemedStyles(themed);
  const { colors } = useTheme();
  const { isLearned } = useProgress();
  const navigation = useNavigation();
  const field = useRef<SearchBarCommands>(null);
  const scroller = useRef<ScrollViewInstance>(null);
  const [index] = useState(createIndex);
  const [query, setQuery] = useState('');
  const lastTyped = useRef('');

  const outcome = searchLessons(index, query);
  const words = foldWords(query).join(' ');
  const spoken =
    outcome.kind === 'browse'
      ? undefined
      : outcome.items.length === 0
        ? NO_RESULTS_SPOKEN
        : resultsSpoken(outcome.items.length);

  const changeQuery = (text: string) => {
    lastTyped.current = text;
    setQuery(text);
  };

  // iOS may empty the field as the page goes away. That is not you clearing it, so it is
  // ignored, and the text goes back into the field when the page returns (AC-15). Only then:
  // a write takes a moment to arrive, so one sent as you type would wipe newer letters.
  const onChangeText = ({ nativeEvent: { text } }: NativeSyntheticEvent<{ text: string }>) => {
    if (text !== '' || navigation.isFocused()) changeQuery(text);
  };
  useFocusEffect(
    useCallback(() => {
      if (lastTyped.current !== '') field.current?.setText(lastTyped.current);
    }, []),
  );

  // New words start at the top of their list.
  useEffect(() => {
    scroller.current?.scrollTo({ y: 0, animated: false });
  }, [words]);

  useEffect(() => {
    if (spoken === undefined) return undefined;
    const timer = setTimeout(() => {
      if (navigation.isFocused()) {
        AccessibilityInfo.announceForAccessibilityWithOptions(spoken, { queue: true });
      }
    }, SEARCH_ANNOUNCE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [query, spoken, navigation]);

  return (
    <Screen
      edges={UNDER_HEADER_EDGES}
      scrollRef={scroller}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen
        options={{
          // A search field makes the header see through and iOS hides it while you type. Solid
          // and always there, the list starts below it, so `scrollTo` 0 is its real top.
          headerTransparent: false,
          headerSearchBarOptions: {
            ref: field,
            placeholder: SEARCH_PLACEHOLDER,
            autoCapitalize: 'none',
            hideWhenScrolling: false,
            hideNavigationBar: false,
            obscureBackground: false,
            tintColor: colors.accentText,
            textColor: colors.ink,
            onChangeText,
            onCancelButtonPress: () => changeQuery(''),
          },
        }}
      />
      <View style={styles.page}>
        {outcome.kind === 'browse' ? (
          <BrowseList isLearned={isLearned} />
        ) : outcome.items.length === 0 ? (
          <NoResults typed={query.trim()} />
        ) : (
          <ResultList items={outcome.items} isLearned={isLearned} />
        )}
      </View>
    </Screen>
  );
}
