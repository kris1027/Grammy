import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: had done,
// would have done, could have, might have.

export const thirdConditional: Lesson<TopicId> = {
  review: 'checked',
  related: ['second-conditional', 'mixed-conditionals', 'past-perfect', 'modals-in-the-past'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Third conditional mówi o **przeszłości, której nie zmienisz**: co by było, gdyby wtedy stało się coś innego. Po **if** stoi [[past-perfect]], a w skutku **would have** + trzecia forma.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'If I had studied, I would have passed.',
              pl: 'Gdybym się uczył, zdałbym.',
              note: 'Nie uczyłem się i nie zdałem.',
            },
            {
              en: 'If you had told me, I would have helped.',
              pl: 'Gdybyś mi powiedział, pomógłbym.',
            },
            {
              en: "We wouldn't have got lost if we had taken a map.",
              pl: 'Nie zgubilibyśmy się, gdybyśmy wzięli mapę.',
            },
            {
              en: "If she hadn't missed the bus, she wouldn't have been late.",
              pl: 'Gdyby nie spóźniła się na autobus, nie spóźniłaby się do pracy.',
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
            ['Past Perfect', 'would have + 3. forma'],
            ['If I had known,', 'I would have come.'],
            ["If you hadn't called,", "I wouldn't have woken up."],
          ],
        },
        {
          type: 'tip',
          text: 'Po polsku „gdybym wiedział” może znaczyć teraz albo wtedy. Po angielsku wybierasz: teraz to [[second-conditional]], przeszłość to third. Trzecie formy znajdziesz w lekcji [[irregular-verbs]].',
        },
      ],
    },
    {
      title: 'Skróty w mowie',
      blocks: [
        {
          type: 'table',
          header: ['Pełna forma', 'W mowie'],
          rows: [
            ['If I had known', "If I'd known"],
            ['I would have come', "I'd have come"],
            ['would have', "would've"],
          ],
        },
        {
          type: 'tip',
          text: '**’d** po if to **had**, a w skutku to **would**: ==If I’d known, I’d have come.== Would have w mowie brzmi jak „wudof”, ale piszesz would have, nigdy „would of”.',
        },
      ],
    },
    {
      title: 'could have i might have',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Znaczenie'],
          rows: [
            ['would have done', 'zrobiłbym'],
            ['could have done', 'mógłbym zrobić'],
            ['might have done', 'może bym zrobił'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'If I had had a car, I could have driven you.',
              pl: 'Gdybym miał samochód, mógłbym cię zawieźć.',
            },
            {
              en: 'If you had asked, she might have said yes.',
              pl: 'Gdybyś zapytał, może by się zgodziła.',
            },
            {
              en: 'If we had left earlier, we could have caught the train.',
              pl: 'Gdybyśmy wyszli wcześniej, zdążylibyśmy na pociąg.',
            },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'If I would have known, I would have come.',
          right: 'If I had known, I would have come.',
          note: 'Po if stoi had + trzecia forma, nigdy would have.',
        },
        {
          type: 'mistake',
          wrong: 'If I had known, I would come.',
          right: 'If I had known, I would have come.',
          note: 'Skutek też jest w przeszłości, więc potrzebne would have.',
        },
        {
          type: 'mistake',
          wrong: 'If you had told me, I would of helped.',
          right: 'If you had told me, I would have helped.',
          note: 'Of to tylko brzmienie skrótu would’ve. Piszesz have.',
        },
      ],
    },
  ],
};
