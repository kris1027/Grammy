import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Appear } from '@/ui/appear';
import { Card } from '@/ui/card';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Screen, UNDER_HEADER_EDGES, type ScreenProps } from '@/ui/screen';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import type { TopicId } from '../content/catalog';
import { getTimeline } from '../content/timelines';
import type { Section, Timeline, Topic } from '../model/types';
import { SectionView } from '../views/block-view';
import { getLesson } from '../views/queries';
import { TenseTimeline } from '../views/tense-timeline';
import { TopicCard } from '../views/topic-card';
import { isHeaderTitleVisible } from './header-title';
import { NotFoundPage } from './not-found-page';
import { openTopic } from './open-topic';
import { useSectionsRead, type SectionRef } from './use-sections-read';

export const DRAFT_CHIP = 'Wersja robocza';
export const NOT_WRITTEN_TEXT = 'Ta lekcja jeszcze nie powstała.';
export const NOT_FOUND_TITLE = 'Nie znaleziono lekcji';
export const SEE_ALSO = 'Zobacz też';

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.xxl },
    // The top padding sits here, so `page-top` keeps its real distance from the page's edge.
    head: { gap: spacing.lg, paddingTop: spacing.lg },
    top: { gap: spacing.sm },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    sections: { gap: spacing.xxl },
    cards: { gap: spacing.md },
  }),
);

const notLearned = () => false;

export type LessonScreenProps = {
  /** Default: nothing is learned. Sets `learned` on each `Zobacz też` card (spec 0006). */
  readonly isLearned?: (id: TopicId) => boolean;
  /** Called once each time a written lesson is shown, never for other pages. */
  readonly onLessonShown?: (id: TopicId) => void;
  /** Called with the highest section whose end has been on screen, when that number grows. */
  readonly onSectionsRead?: (id: TopicId, count: number) => void;
  /** Rendered after the last section and before `Zobacz też`. */
  readonly lessonEnd?: (id: TopicId) => ReactNode;
};

/**
 * One route for every topic (spec 0004): a written lesson, a topic that is not written
 * yet, or a not found page. Never throws, whatever the route param is.
 */
export function LessonScreen({
  isLearned = notLearned,
  onLessonShown,
  onSectionsRead,
  lessonEnd,
}: LessonScreenProps = {}) {
  const { id } = useLocalSearchParams();
  const lookup = getLesson(id);
  const shownId = lookup.kind === 'ok' ? lookup.topic.id : undefined;

  useEffect(() => {
    if (shownId !== undefined) onLessonShown?.(shownId);
  }, [shownId, onLessonShown]);
  const { sectionRef, check } = useSectionsRead(shownId, onSectionsRead);

  if (lookup.kind === 'unknown') return <NotFoundPage title={NOT_FOUND_TITLE} />;

  const timeline = lookup.kind === 'ok' ? getTimeline(lookup.topic.id) : undefined;

  return (
    <TopicPage
      topic={lookup.topic}
      draft={lookup.kind === 'ok' && lookup.lesson.review === 'draft'}
      timeline={timeline}
      onViewChange={check}
    >
      {lookup.kind === 'ok' ? (
        <LessonBody
          currentId={lookup.topic.id}
          sections={lookup.lesson.sections}
          related={lookup.lesson.related ?? []}
          sectionRef={sectionRef}
          itemsBefore={timeline === undefined ? 2 : 3}
          isLearned={isLearned}
          end={lessonEnd?.(lookup.topic.id)}
        />
      ) : (
        <AppText variant="muted">{NOT_WRITTEN_TEXT}</AppText>
      )}
    </TopicPage>
  );
}

type TopicPageProps = {
  readonly topic: Topic<TopicId>;
  readonly draft: boolean;
  readonly timeline: Timeline | undefined;
  /** Something else may be on screen now: you scrolled, or the content changed its size. */
  readonly onViewChange: () => void;
  readonly children: ReactNode;
};

/**
 * The shared top (title, subtitle, level and draft chips, summary, timeline) and the header
 * title on scroll.
 */
function TopicPage({ topic, draft, timeline, onViewChange, children }: TopicPageProps) {
  const styles = useThemedStyles(themed);
  const [headingBottom, setHeadingBottom] = useState<number | undefined>(undefined);
  const [titleVisible, setTitleVisible] = useState(false);

  const onTopLayout = ({ nativeEvent: { layout } }: LayoutChangeEvent) =>
    setHeadingBottom(layout.y + layout.height);

  const onScroll: ScreenProps['onScroll'] = ({ nativeEvent }) => {
    onViewChange();
    const visible = isHeaderTitleVisible(nativeEvent.contentOffset.y, headingBottom);
    if (visible !== titleVisible) setTitleVisible(visible);
  };

  return (
    <Screen
      edges={UNDER_HEADER_EDGES}
      onScroll={onScroll}
      onScrollEndDrag={onViewChange}
      onMomentumScrollEnd={onViewChange}
      onContentSizeChange={onViewChange}
    >
      <Stack.Screen options={{ title: titleVisible ? topic.title : '' }} />
      <View style={styles.page}>
        <View style={styles.head}>
          <View testID="page-top" onLayout={onTopLayout}>
            <Appear index={0} style={styles.top}>
              <Heading level={1}>{topic.title}</Heading>
              {topic.subtitle !== undefined && (
                <AppText variant="subhead">{topic.subtitle}</AppText>
              )}
              {(topic.level !== undefined || draft) && (
                <View style={styles.chips}>
                  {topic.level !== undefined && (
                    <Chip surface="page" size="caption">{`Poziom ${topic.level}`}</Chip>
                  )}
                  {draft && (
                    <Chip surface="page" size="caption">
                      {DRAFT_CHIP}
                    </Chip>
                  )}
                </View>
              )}
            </Appear>
          </View>
          <Appear index={1}>
            <Card>
              <AppText>{topic.summary}</AppText>
            </Card>
          </Appear>
          {timeline !== undefined && (
            <Appear index={2}>
              <View accessible role="img" accessibilityLabel={timeline.spoken}>
                <Card>
                  <TenseTimeline timeline={timeline} motion="short" />
                </Card>
              </View>
            </Appear>
          )}
        </View>
        {children}
      </View>
    </Screen>
  );
}

type LessonBodyProps = {
  readonly currentId: TopicId;
  readonly sections: readonly Section[];
  readonly sectionRef: SectionRef;
  /** What appears before the first section: the title block, the summary, maybe a timeline. */
  readonly itemsBefore: number;
  readonly related: readonly TopicId[];
  readonly isLearned: (id: TopicId) => boolean;
  readonly end: ReactNode;
};

function LessonBody({
  currentId,
  sections,
  sectionRef,
  itemsBefore,
  related,
  isLearned,
  end,
}: LessonBodyProps) {
  const styles = useThemedStyles(themed);
  // A link to the lesson you are on does nothing (spec 0004, AC-4).
  const onOpenTopic = (id: TopicId) => {
    if (id !== currentId) openTopic(id);
  };

  return (
    <>
      <View style={styles.sections}>
        {sections.map((section, index) => (
          // Measured outside `Appear`, so the entrance never moves what is measured.
          <View key={index} ref={sectionRef(index)} collapsable={false}>
            <Appear index={itemsBefore + index}>
              <SectionView section={section} number={index + 1} onOpenTopic={onOpenTopic} />
            </Appear>
          </View>
        ))}
      </View>
      {end}
      {related.length > 0 && (
        <View style={styles.cards}>
          <Heading level={2}>{SEE_ALSO}</Heading>
          {related.map((id) => (
            <TopicCard
              key={id}
              topicId={id}
              variant="plain"
              learned={isLearned(id)}
              onPress={() => onOpenTopic(id)}
            />
          ))}
        </View>
      )}
    </>
  );
}
