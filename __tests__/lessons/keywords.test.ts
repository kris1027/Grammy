import { categories, topics } from '@/features/lessons/content/catalog';
import { TOPIC_KEYWORDS } from '@/features/lessons/content/keywords';
import type { Topic } from '@/features/lessons';
import { foldWords } from '@/features/search/model/fold-words';

// The rules for hidden keywords (spec 0011, *Keywords*, covers: AC-16).

const all: readonly Topic[] = topics;

test('keywords exist for exactly the topics of the catalog', () => {
  expect(categories.length).toBeGreaterThan(0);
  expect(Object.keys(TOPIC_KEYWORDS).sort()).toEqual(all.map(({ id }) => id).sort());
});

test.each(topics.map(({ id }) => id))('%s has 3 to 10 useful keywords', (id) => {
  const topic = all.find((item) => item.id === id);
  const keywords = TOPIC_KEYWORDS[id];
  expect(keywords.length).toBeGreaterThanOrEqual(3);
  expect(keywords.length).toBeLessThanOrEqual(10);

  const folded = keywords.map((keyword) => foldWords(keyword).join(' '));
  expect(folded).not.toContain('');
  expect(new Set(folded).size).toBe(folded.length);

  const known = foldWords(`${topic?.title} ${topic?.subtitle ?? ''}`);
  const useless = keywords.filter((keyword) =>
    foldWords(keyword).every((word) => known.includes(word)),
  );
  expect(useless).toEqual([]);
});
