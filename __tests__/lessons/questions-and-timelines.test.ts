import { getQuestions, getTimeline, isQuestionId, listTopics, plainText } from '@/features/lessons';
import { placeLabels } from '@/features/lessons/views/place-labels';

const tenses = listTopics('tenses');
const sets = tenses.map(({ id }) => [id, getQuestions(id)] as const);

describe('quick questions (covers: AC-11)', () => {
  test.each(sets)('%s has 6 good questions', (id, questions) => {
    expect(questions).toHaveLength(6);
    questions.forEach((question, index) => {
      expect(question.id).toBe(`${id}-${index + 1}`);
      expect(isQuestionId(question.id)).toBe(true);
      expect(new Set(question.options).size).toBe(3);
      expect(question.options).toContain(question.answer);
      expect(question.hint).toMatch(/^Prawie! .+\.$/);
      const parts = [question.before, question.after, ...question.options, question.hint];
      parts.forEach((part) => {
        expect(part).toBe(part.trim());
        expect(plainText(part)).toBe(part);
      });
    });
  });

  test.each(sets)('%s has its answers in every place', (_, questions) => {
    const places = questions.map(({ options, answer }) => options.indexOf(answer));
    expect([...new Set(places)].sort()).toEqual([0, 1, 2]);
  });

  test('other lessons have none, and odd ids find nothing', () => {
    expect(getQuestions('articles')).toEqual([]);
    expect(getQuestions('constructor')).toEqual([]);
    expect(isQuestionId('__proto__')).toBe(false);
  });
});

describe('timelines (covers: AC-15)', () => {
  test.each(tenses.map(({ id }) => id))('%s has a drawing inside its line', (id) => {
    const timeline = getTimeline(id);
    if (timeline === undefined) throw new Error('no timeline');
    const { now, wave, dashes, dots = [], pulse } = timeline;
    [now, ...(wave ?? []), ...(dashes ?? []), ...dots].forEach((place) => {
      expect(place).toBeGreaterThanOrEqual(0);
      expect(place).toBeLessThanOrEqual(1);
    });
    if (pulse !== undefined) expect(dots).toContain(pulse);
    expect(timeline.spoken).toMatch(/^Oś czasu: /);
  });

  test('a lesson that is not a tense has none', () => {
    expect(getTimeline('articles')).toBeUndefined();
    expect(getTimeline('constructor')).toBeUndefined();
  });

  test.each(tenses.map(({ id }) => id))('the labels of %s never overlap or leave the row', (id) => {
    const timeline = getTimeline(id);
    if (timeline === undefined) throw new Error('no timeline');
    const two = timeline.labels.length === 2;
    [60, 100, 150, 250].forEach((firstWidth) =>
      [40, 80].forEach((second) => {
        const secondWidth = two ? second : 0;
        const gap = two ? 12 : 0;
        const places = placeLabels(
          timeline,
          { row: 300, first: firstWidth, second: secondWidth },
          12,
        );
        expect(places.first).toBeGreaterThanOrEqual(0);
        expect(places.second).toBeGreaterThanOrEqual(0);
        if (firstWidth + gap + secondWidth <= 300) {
          expect(places.first + firstWidth + gap + places.second + secondWidth).toBeLessThanOrEqual(
            300 + 0.001,
          );
        }
      }),
    );
  });

  test('the bold label sits under its dot when there is room', () => {
    const timeline = getTimeline('past-continuous');
    if (timeline === undefined) throw new Error('no timeline');
    const { first, second } = placeLabels(timeline, { row: 320, first: 90, second: 60 }, 12);
    expect(first).toBe(0);
    expect(first + 90 + 12 + second + 30).toBeCloseTo(0.55 * 320);
  });
});
