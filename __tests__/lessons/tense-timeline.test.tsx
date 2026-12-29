import { fireEvent, render, screen } from '@testing-library/react-native';

import { getTimeline, TenseTimeline, type TopicId } from '@/features/lessons';

// The small drawing of a tense (spec 0012, Timelines).

const show = async (id: TopicId) => {
  const timeline = getTimeline(id);
  if (timeline === undefined) throw new Error(`no timeline for ${id}`);
  await render(<TenseTimeline timeline={timeline} motion="short" />);
};
const hidden = { includeHiddenElements: true } as const;
const shapes = (type: string) => screen.container.queryAll((node) => node.type === type);

test('VoiceOver skips the drawing, its card says it instead (covers: AC-19)', async () => {
  await show('past-continuous');
  expect(screen.queryByText('teraz')).toBeNull();
  expect(screen.getByText('teraz', hidden)).toBeOnTheScreen();
});

test('labels are normal text below the drawing, so they grow and wrap (covers: AC-18)', async () => {
  await show('past-continuous');
  const first = screen.getByText('I was reading…', hidden);
  const second = screen.getByText('you called', hidden);
  [first, second].forEach((label) => {
    expect(label.props.allowFontScaling).not.toBe(false);
    expect(label.props.numberOfLines).toBeUndefined();
  });
  expect(first.parent).toHaveStyle({ flexWrap: 'wrap' });
});

test.each([
  ['future-simple', { alignItems: 'flex-start' }], // now at the left edge
  ['past-simple', { alignItems: 'flex-end' }], // now at the right edge
  ['present-simple', { alignItems: 'center', marginLeft: '0%' }], // now in the middle
] as const)('`teraz` in %s is never cut off at an edge (covers: AC-18)', async (id, style) => {
  await show(id);
  expect(screen.getByText('teraz', hidden).parent).toHaveStyle(style);
});

test.each([
  ['present-simple', 5, 0],
  ['present-continuous', 0, 1],
  ['past-perfect', 2, 0],
  ['past-continuous', 1, 1],
] as const)('%s draws %s dots and %s waves (covers: AC-15)', async (id, dots, waves) => {
  await show(id);
  expect(shapes('RNSVGCircle')).toHaveLength(dots);
  expect(shapes('RNSVGPath')).toHaveLength(waves);
});

test('once measured, the bold label moves under its dot', async () => {
  await show('past-continuous');
  const measured = (width: number) => ({
    nativeEvent: { layout: { x: 0, y: 0, width, height: 18 } },
  });
  const first = screen.getByText('I was reading…', hidden);
  const second = screen.getByText('you called', hidden);
  if (first.parent === null) throw new Error('no label row');

  await fireEvent(first.parent, 'layout', measured(320));
  await fireEvent(first, 'layout', measured(90));
  await fireEvent(second, 'layout', measured(60));

  // The dot is at 0.55 of 320. The label is 60 wide, after the first one and a gap of 12.
  expect(screen.getByText('you called', hidden)).toHaveStyle({
    marginLeft: expect.closeTo(0.55 * 320 - 30 - 90 - 12, 3) as unknown as number,
  });
});
