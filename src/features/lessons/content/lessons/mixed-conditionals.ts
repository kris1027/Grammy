import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: both mixes.

export const mixedConditionals: Lesson<TopicId> = {
  review: 'checked',
  related: ['second-conditional', 'third-conditional'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Mixed conditionals łączą warunek z jednego czasu ze skutkiem z innego. Najczęściej przeszła przyczyna ma skutek **teraz** albo stała cecha z teraz tłumaczy, co stało się **wtedy**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'If I had taken that job, I would be rich now.',
              pl: 'Gdybym wziął tamtą pracę, byłbym teraz bogaty.',
            },
            {
              en: "If I hadn't missed the flight, I would be in Paris now.",
              pl: 'Gdybym nie spóźnił się na samolot, byłbym teraz w Paryżu.',
            },
            {
              en: 'If I spoke French, I would have understood him.',
              pl: 'Gdybym mówił po francusku, zrozumiałbym go.',
            },
            {
              en: "If she weren't so shy, she would have asked.",
              pl: 'Gdyby nie była taka nieśmiała, zapytałaby.',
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
          header: ['Warunek (if)', 'Skutek'],
          rows: [
            ['Past Perfect (wtedy)', 'would + forma podstawowa (teraz)'],
            ['forma przeszła (zawsze)', 'would have + 3. forma (wtedy)'],
          ],
        },
      ],
    },
    {
      title: 'Wtedy przyczyna, teraz skutek',
      blocks: [
        {
          type: 'table',
          header: ['Warunek (if)', 'Skutek'],
          rows: [["If I'd slept more,", "I wouldn't be tired."]],
        },
        {
          type: 'examples',
          items: [
            {
              en: "If I had slept more, I wouldn't be tired now.",
              pl: 'Gdybym się wyspał, nie byłbym teraz zmęczony.',
            },
            {
              en: 'If you had listened, you would know the answer.',
              pl: 'Gdybyś słuchał, znałbyś odpowiedź.',
            },
            {
              en: "If we hadn't moved, we would still live in Gdańsk.",
              pl: 'Gdybyśmy się nie przeprowadzili, mieszkalibyśmy dalej w Gdańsku.',
            },
          ],
        },
      ],
    },
    {
      title: 'Stała cecha, skutek wtedy',
      blocks: [
        {
          type: 'table',
          header: ['Warunek (if)', 'Skutek'],
          rows: [["If I weren't afraid,", "I'd have gone."]],
        },
        {
          type: 'examples',
          items: [
            {
              en: "If I weren't afraid of dogs, I would have stroked it.",
              pl: 'Gdybym nie bał się psów, pogłaskałbym go.',
            },
            {
              en: 'If he were more careful, he would have seen the sign.',
              pl: 'Gdyby był ostrożniejszy, zobaczyłby znak.',
            },
            {
              en: "If I didn't love you, I wouldn't have come.",
              pl: 'Gdybym cię nie kochał, nie przyszedłbym.',
            },
          ],
        },
      ],
    },
    {
      title: 'Jak wybrać formę',
      blocks: [
        {
          type: 'list',
          items: [
            'Zapytaj o każdą połowę osobno: czy chodzi o teraz, czy o wtedy?',
            'Warunek **wtedy** (jedno zdarzenie z przeszłości) to ==had done==. Warunek **teraz albo zawsze** (cecha, stan) to forma przeszła.',
            'Skutek **teraz** to ==would do==. Skutek **wtedy** to ==would have done==.',
            'Słowa **now**, **still** i **today** w skutku zwykle oznaczają skutek teraz.',
          ],
        },
        {
          type: 'tip',
          text: 'Mixed conditionals to składanka z [[second-conditional]] i [[third-conditional]]. Każdą połowę budujesz tak samo jak tam.',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'If I had taken that job, I would have been rich now.',
          right: 'If I had taken that job, I would be rich now.',
          note: 'Now pokazuje skutek teraz, więc would + forma podstawowa.',
        },
        {
          type: 'mistake',
          wrong: "If I didn't eat so much yesterday, I wouldn't feel sick.",
          right: "If I hadn't eaten so much yesterday, I wouldn't feel sick.",
          note: 'Yesterday to jedno zdarzenie z przeszłości, więc Past Perfect.',
        },
        {
          type: 'mistake',
          wrong: 'If I would speak French, I would have understood him.',
          right: 'If I spoke French, I would have understood him.',
          note: 'Po if nigdy nie stawiasz would.',
        },
      ],
    },
  ],
};
