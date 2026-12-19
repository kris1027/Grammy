import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: not and
// n't, no double negative, no, never, nobody.

export const negatives: Lesson<TopicId> = {
  review: 'checked',
  related: ['something-anything-nothing', 'some-and-any', 'questions'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Przeczenie robisz słowem **not** po czasowniku pomocniczym (do, be, have, can). Po polsku „nikt nic nigdy nie” to wiele przeczeń naraz, a po angielsku w zdaniu jest **tylko jedno**.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'm not hungry.", pl: 'Nie jestem głodny.' },
            { en: "She doesn't eat meat.", pl: 'Ona nie je mięsa.' },
            { en: "I didn't see anything.", pl: 'Nic nie widziałem.' },
            { en: 'Nobody called.', pl: 'Nikt nie dzwonił.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', 'czasownik pomocniczy', 'not', 'czasownik'],
        },
        {
          type: 'table',
          header: ['Pełna forma', 'Skrót'],
          rows: [
            ['is not, are not', "isn't, aren't"],
            ['do not, does not', "don't, doesn't"],
            ['did not', "didn't"],
            ['have not, has not', "haven't, hasn't"],
            ['will not', "won't"],
            ['cannot', "can't"],
            ['am not', "I'm not"],
          ],
        },
        {
          type: 'tip',
          text: "W mowie i w wiadomościach używasz skrótów (==don't==). Pełna forma brzmi mocniej albo bardziej oficjalnie.",
        },
      ],
    },
    {
      title: 'Tylko jedno przeczenie',
      blocks: [
        {
          type: 'text',
          text: 'Gdy w zdaniu jest już **not**, dalej mówisz **any, anything, anybody, ever**. Możesz też zamiast not użyć jednego słowa przeczącego: **no, nothing, nobody, never**. Znaczenie jest to samo.',
        },
        {
          type: 'table',
          header: ['Z not', 'Bez not'],
          rows: [
            ["I don't have any money.", 'I have no money.'],
            ["I didn't say anything.", 'I said nothing.'],
            ["There isn't anybody here.", 'There is nobody here.'],
            ["I haven't ever been there.", 'I have never been there.'],
          ],
        },
      ],
    },
    {
      title: 'no, never, nobody',
      blocks: [
        {
          type: 'text',
          text: '**no** stoi przed rzeczownikiem, **never** przed czasownikiem, a **nobody** i **nothing** mogą być podmiotem. Wtedy czasownik jest w formie twierdzącej.',
        },
        {
          type: 'examples',
          items: [
            { en: 'There are no buses after midnight.', pl: 'Po północy nie ma autobusów.' },
            { en: 'He never says sorry.', pl: 'On nigdy nie przeprasza.' },
            { en: 'Nobody knows the answer.', pl: 'Nikt nie zna odpowiedzi.' },
            { en: 'Nothing happened.', pl: 'Nic się nie stało.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "I don't know nothing.",
          right: "I don't know anything.",
          note: 'Jedno przeczenie: po not mówisz anything.',
        },
        {
          type: 'mistake',
          wrong: "Nobody didn't come.",
          right: 'Nobody came.',
          note: 'Nobody już przeczy, czasownik zostaje twierdzący.',
        },
        {
          type: 'mistake',
          wrong: 'I not like it.',
          right: "I don't like it.",
          note: 'Bez czasownika pomocniczego dodajesz do.',
        },
        {
          type: 'mistake',
          wrong: "She doesn't likes it.",
          right: "She doesn't like it.",
          note: 'Końcówka -s jest już w does.',
        },
      ],
    },
  ],
};
