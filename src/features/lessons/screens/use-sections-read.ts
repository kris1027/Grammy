import { useCallback, useContext, useRef } from 'react';
import { useWindowDimensions, type ViewInstance } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

import type { TopicId } from '../content/catalog';

export type SectionRef = (index: number) => (node: ViewInstance | null) => void;

export type SectionsRead = {
  /** Goes on a plain view around the section at `index`. */
  readonly sectionRef: SectionRef;
  /** Looks again at what is on screen. Cheap: it only measures the next unread section. */
  readonly check: () => void;
};

/**
 * Finds how many sections you have read (spec 0012, AC-3): a section counts once its bottom edge
 * has been above the bottom safe area, which covers the tab bar. `measureInWindow` gives the
 * place on screen, so it does not matter how deep the section sits.
 */
export const useSectionsRead = (
  id: TopicId | undefined,
  onSectionsRead: ((id: TopicId, count: number) => void) | undefined,
): SectionsRead => {
  const { height } = useWindowDimensions();
  const visibleBottom = height - (useContext(SafeAreaInsetsContext)?.bottom ?? 0);
  const nodes = useRef(new Map<number, ViewInstance>());
  const reached = useRef<{ readonly id: TopicId | undefined; readonly count: number }>({
    id,
    count: 0,
  });

  const sectionRef = useCallback<SectionRef>(
    (index) => (node) => {
      if (node === null) nodes.current.delete(index);
      else nodes.current.set(index, node);
    },
    [],
  );

  const check = useCallback(() => {
    if (id === undefined) return;
    const before = reached.current.id === id ? reached.current.count : 0;

    const finish = (count: number) => {
      if (count <= before) return;
      reached.current = { id, count };
      onSectionsRead?.(id, count);
    };
    const probe = (index: number) => {
      const node = nodes.current.get(index);
      if (node === undefined) {
        finish(index);
        return;
      }
      node.measureInWindow((_x, y, _width, sectionHeight) => {
        // A height of 0 means it has no layout yet.
        if (sectionHeight > 0 && y + sectionHeight <= visibleBottom) probe(index + 1);
        else finish(index);
      });
    };
    probe(before);
  }, [id, onSectionsRead, visibleBottom]);

  return { sectionRef, check };
};
