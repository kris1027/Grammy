import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: should,
// could, must, can't, might, needn't plus have done. AI draft, for you to check.

export const modalsInThePast: Lesson<TopicId> = {
  review: 'draft',
  related: ['may-might-must-cant', 'should-and-had-better', 'irregular-verbs', 'third-conditional'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Czasownik modalny + **have** + trzecia forma mówi o przeszłości. Tak oceniasz coś, co już się stało („trzeba było”), albo zgadujesz, co się stało („na pewno było”).',
        },
        {
          type: 'examples',
          items: [
            { en: 'You should have told me.', pl: 'Trzeba było mi powiedzieć.' },
            { en: 'She must have forgotten.', pl: 'Na pewno zapomniała.' },
            { en: "He can't have seen us.", pl: 'On na pewno nas nie widział.' },
            { en: 'They might have missed the bus.', pl: 'Może spóźnili się na autobus.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['modalny', '+ have', '+ trzecia forma'],
        },
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['twierdzenie', 'I should have called.'],
            ['przeczenie', "I shouldn't have called."],
            ['pytanie', 'Should I have called?'],
          ],
        },
        {
          type: 'tip',
          text: "W mowie **have** brzmi jak „of”: ==should've== („szudof”). Pisz jednak **should have**, nigdy „should of”. Trzecie formy znajdziesz w lekcji [[irregular-verbs]].",
        },
      ],
    },
    {
      title: 'Ocena: trzeba było',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Znaczenie'],
          rows: [
            ['should have done', 'trzeba było (a nie zrobiłeś)'],
            ["shouldn't have done", 'nie trzeba było (a zrobiłeś)'],
            ['could have done', 'mogłeś (a nie zrobiłeś)'],
            ["needn't have done", 'zrobiłeś, ale niepotrzebnie'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I should have studied more.', pl: 'Powinienem był się więcej uczyć.' },
            { en: "You shouldn't have shouted at him.", pl: 'Nie trzeba było na niego krzyczeć.' },
            { en: 'You could have asked me!', pl: 'Mogłeś mnie zapytać!' },
            { en: "You needn't have brought a cake.", pl: 'Niepotrzebnie przyniosłeś ciasto.' },
          ],
        },
      ],
    },
    {
      title: 'Zgadywanie: na pewno było',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Pewność'],
          rows: [
            ['must have done', 'na pewno tak'],
            ['may / might / could have done', 'może'],
            ["can't / couldn't have done", 'na pewno nie'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'The ground is wet. It must have rained.',
              pl: 'Ziemia jest mokra. Na pewno padało.',
            },
            {
              en: "I can't find my wallet. I might have left it at work.",
              pl: 'Nie mogę znaleźć portfela. Może zostawiłem go w pracy.',
            },
            {
              en: "She can't have said that. She's too kind.",
              pl: 'Ona na pewno tego nie powiedziała. Jest zbyt miła.',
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
          wrong: 'You should told me.',
          right: 'You should have told me.',
          note: 'Po modalnym o przeszłości zawsze stoi have i trzecia forma.',
        },
        {
          type: 'mistake',
          wrong: 'I should of called.',
          right: 'I should have called.',
          note: "Of tylko brzmi podobnie do skrótu 've. Piszesz have.",
        },
        {
          type: 'mistake',
          wrong: "He mustn't have seen us.",
          right: "He can't have seen us.",
          note: "Pewność, że coś się nie stało, wyrażasz przez can't have, nie mustn't have.",
        },
        {
          type: 'mistake',
          wrong: 'She must have went home.',
          right: 'She must have gone home.',
          note: 'Po have stoi trzecia forma (gone), nie druga (went).',
        },
      ],
    },
  ],
};
