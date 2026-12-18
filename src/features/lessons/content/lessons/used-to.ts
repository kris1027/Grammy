import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: used to,
// would for habits, be used to, get used to. AI draft, for you to check.

export const usedTo: Lesson<TopicId> = {
  review: 'draft',
  related: ['past-simple', 'gerunds-and-infinitives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**Used to** + forma podstawowa mówi o tym, co robiło się **kiedyś**, a teraz już nie. **Be used to** i **get used to** + -ing to coś innego: „być przyzwyczajonym” i „przyzwyczajać się”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I used to smoke.', pl: 'Kiedyś paliłem.' },
            { en: 'She used to live in Kraków.', pl: 'Kiedyś mieszkała w Krakowie.' },
            {
              en: "I'm used to getting up early.",
              pl: 'Jestem przyzwyczajony do wczesnego wstawania.',
            },
            { en: "You'll get used to it.", pl: 'Przyzwyczaisz się.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa: used to',
      blocks: [
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['used to', '+ forma podstawowa'],
        },
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['twierdzenie', 'He used to play football.'],
            ['przeczenie', "He didn't use to play."],
            ['pytanie', 'Did he use to play?'],
          ],
        },
        {
          type: 'tip',
          text: "Po **did** i **didn't** piszesz **use to**, bez -d, tak jak każdy czasownik po did. Used to ma tylko przeszłość: o dzisiejszych zwyczajach mówisz w [[present-simple]].",
        },
      ],
    },
    {
      title: 'would o dawnych zwyczajach',
      blocks: [
        {
          type: 'text',
          text: 'O **powtarzanych czynnościach** z przeszłości możesz też mówić z **would**. O dawnych **stanach** (mieszkać, mieć, lubić, być) tylko z used to.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Every summer we would go to the lake.',
              pl: 'Każdego lata jeździliśmy nad jezioro.',
              note: 'Powtarzana czynność: would albo used to.',
            },
            {
              en: 'My grandpa would tell us stories.',
              pl: 'Dziadek opowiadał nam historie.',
              note: 'Powtarzana czynność.',
            },
            {
              en: 'I used to have long hair.',
              pl: 'Kiedyś miałem długie włosy.',
              note: 'Stan: tylko used to.',
            },
          ],
        },
      ],
    },
    {
      title: 'be used to i get used to',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Znaczenie'],
          rows: [
            ['used to + forma podstawowa', 'kiedyś coś robiłem'],
            ['be used to + -ing / rzeczownik', 'jestem przyzwyczajony'],
            ['get used to + -ing / rzeczownik', 'przyzwyczajam się'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I'm not used to driving on the left.",
              pl: 'Nie jestem przyzwyczajony do jazdy po lewej.',
            },
            { en: "She's used to the noise.", pl: 'Przywykła do hałasu.' },
            { en: "I'm getting used to my new job.", pl: 'Przyzwyczajam się do nowej pracy.' },
            {
              en: 'It took me a year to get used to the cold.',
              pl: 'Przyzwyczajenie się do zimna zajęło mi rok.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'W be used to i get used to słowo **to** jest przyimkiem, dlatego po nim stoi -ing albo rzeczownik, a nie forma podstawowa.',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I use to play tennis when I was young.',
          right: 'I used to play tennis when I was young.',
          note: 'W twierdzeniu zawsze used, z -d.',
        },
        {
          type: 'mistake',
          wrong: "I didn't used to like fish.",
          right: "I didn't use to like fish.",
          note: "Po didn't i did piszesz use, bez -d.",
        },
        {
          type: 'mistake',
          wrong: "I'm used to get up early.",
          right: "I'm used to getting up early.",
          note: 'Po be used to stoi -ing.',
        },
        {
          type: 'mistake',
          wrong: 'I usually used to drink tea now.',
          right: 'I usually drink tea now.',
          note: 'Used to nie mówi o teraźniejszości. O dzisiejszych zwyczajach mówisz w Present Simple.',
        },
      ],
    },
  ],
};
