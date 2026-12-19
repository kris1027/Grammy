import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: -er and
// more, the -est and most, irregular, as … as, than, much bigger, the more … the more.

export const comparativesAndSuperlatives: Lesson<TopicId> = {
  review: 'checked',
  related: ['adjectives', 'adverbs', 'too-enough-so-such'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Krótkie przymiotniki dostają **-er** (większy) i **the -est** (największy). Długie dostają **more** i **the most**. Po stopniu wyższym porównujesz słowem **than** („niż”).',
        },
        {
          type: 'examples',
          items: [
            { en: 'My brother is taller than me.', pl: 'Mój brat jest wyższy ode mnie.' },
            { en: 'This is the cheapest hotel in town.', pl: 'To najtańszy hotel w mieście.' },
            {
              en: 'Russian is more difficult than English.',
              pl: 'Rosyjski jest trudniejszy niż angielski.',
            },
            {
              en: 'It was the most beautiful day of my life.',
              pl: 'To był najpiękniejszy dzień mojego życia.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Przymiotnik', 'Wyższy', 'Najwyższy'],
          rows: [
            ['old', 'older', 'the oldest'],
            ['nice', 'nicer', 'the nicest'],
            ['big', 'bigger', 'the biggest'],
            ['easy', 'easier', 'the easiest'],
            ['modern', 'more modern', 'the most modern'],
            ['expensive', 'more expensive', 'the most expensive'],
          ],
        },
        {
          type: 'list',
          items: [
            'Jedna sylaba: **-er**, **-est** (old, cheap).',
            'Na końcu **-e**: dodajesz tylko **-r**, **-st** (nice, late).',
            'Samogłoska + spółgłoska: podwajasz ją (big → bigger, hot → hotter).',
            'Dwie sylaby z **-y**: y → **i** (easy → easier, happy → happiest).',
            'Dwie sylaby i więcej: **more**, **the most** (careful, interesting).',
          ],
        },
      ],
    },
    {
      title: 'Formy nieregularne',
      blocks: [
        {
          type: 'table',
          header: ['Przymiotnik', 'Wyższy', 'Najwyższy'],
          rows: [
            ['good', 'better', 'the best'],
            ['bad', 'worse', 'the worst'],
            ['far', 'further', 'the furthest'],
            ['much, many', 'more', 'the most'],
            ['little', 'less', 'the least'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Your English is better than mine.', pl: 'Twój angielski jest lepszy niż mój.' },
            {
              en: 'Today is the worst day of the week.',
              pl: 'Dziś jest najgorszy dzień tygodnia.',
            },
            {
              en: 'The station is further than I thought.',
              pl: 'Dworzec jest dalej, niż myślałem.',
            },
          ],
        },
      ],
    },
    {
      title: 'as … as i much bigger',
      blocks: [
        {
          type: 'text',
          text: '**as + przymiotnik + as** znaczy „tak samo… jak”, a **not as … as** „nie tak… jak”. Różnicę wzmacniasz słowem **much**, **far** albo **a lot** przed stopniem wyższym, a zmniejszasz słowem **a bit**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Tom is as tall as his father.', pl: 'Tom jest tak wysoki jak jego ojciec.' },
            {
              en: "The film wasn't as good as the book.",
              pl: 'Film nie był tak dobry jak książka.',
            },
            {
              en: 'This flat is much bigger than ours.',
              pl: 'To mieszkanie jest dużo większe od naszego.',
            },
            { en: 'It is a bit colder today.', pl: 'Dziś jest trochę zimniej.' },
          ],
        },
      ],
    },
    {
      title: 'the more …, the more …',
      blocks: [
        {
          type: 'text',
          text: '**the + stopień wyższy, the + stopień wyższy** znaczy „im…, tym…”. Każda połowa ma swój podmiot i czasownik.',
        },
        {
          type: 'examples',
          items: [
            { en: 'The sooner, the better.', pl: 'Im szybciej, tym lepiej.' },
            {
              en: 'The more you practise, the better you get.',
              pl: 'Im więcej ćwiczysz, tym lepiej ci idzie.',
            },
            { en: 'The older I get, the less I sleep.', pl: 'Im jestem starszy, tym mniej śpię.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'She is more tall than me.',
          right: 'She is taller than me.',
          note: 'Krótki przymiotnik dostaje -er, nie more.',
        },
        {
          type: 'mistake',
          wrong: 'This is more better.',
          right: 'This is better.',
          note: 'Better już jest stopniem wyższym. Nie łączysz more z -er.',
        },
        {
          type: 'mistake',
          wrong: 'He is older then me.',
          right: 'He is older than me.',
          note: 'Niż to than. Then znaczy „potem”.',
        },
        {
          type: 'mistake',
          wrong: 'It is the most cheap shop.',
          right: 'It is the cheapest shop.',
          note: 'Jedna sylaba: the -est.',
        },
        {
          type: 'mistake',
          wrong: 'My car is very bigger than yours.',
          right: 'My car is much bigger than yours.',
          note: 'Przed stopniem wyższym stoi much albo far, nie very.',
        },
      ],
    },
  ],
};
