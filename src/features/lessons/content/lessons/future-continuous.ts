import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A2 to B1 lesson in the 8 section template (spec 0004). AI draft: check it with the
// spec 0004 Grammar checklist, then set review to 'checked'.

export const futureContinuous: Lesson<TopicId> = {
  review: 'draft',
  related: ['future-simple', 'future-perfect'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Future Continuous mówi o czynności, która **będzie w trakcie** w jakimś momencie w przyszłości.',
        },
        {
          type: 'list',
          items: [
            '**Czynność w trakcie w danym momencie** przyszłości (jutro o ósmej).',
            '**Plany i rzeczy, które i tak się wydarzą**, w zwykłym biegu spraw.',
            '**Uprzejme pytanie o plany** innej osoby.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'This time tomorrow I will be lying on the beach.',
              pl: 'Jutro o tej porze będę leżał na plaży.',
              note: 'W trakcie w danym momencie.',
            },
            {
              en: 'I will be seeing Anna at work, so I can tell her.',
              pl: 'Zobaczę Annę w pracy, więc mogę jej powiedzieć.',
              note: 'I tak się wydarzy.',
            },
            {
              en: 'Will you be using the car tonight?',
              pl: 'Będziesz dziś wieczorem korzystać z samochodu?',
              note: 'Uprzejme pytanie o plany.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'text',
          text: 'Future Continuous budujemy z **will be** i czasownikiem z końcówką ==-ing==. Will be jest **takie samo dla wszystkich osób**.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'will be', 'czasownik + -ing'],
        },
        {
          type: 'table',
          caption: 'Czasownik work (pracować)',
          header: ['Osoba', 'Twierdzenie'],
          rows: [
            ['I / you / we / they', 'I **will be working**'],
            ['he / she / it', 'she **will be working**'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'At nine I will be driving to work.', pl: 'O dziewiątej będę jechał do pracy.' },
            { en: 'They will be waiting for us.', pl: 'Będą na nas czekać.' },
            { en: 'It will be raining all weekend.', pl: 'Cały weekend będzie padać.' },
          ],
        },
        {
          type: 'tip',
          text: 'Ten czas często odpowiada polskiemu **będę + czasownik niedokonany**: będę pracował, będę czekać.',
        },
      ],
    },
    {
      title: "Formy skrócone 'll be i won't be",
      blocks: [
        {
          type: 'text',
          text: "W mowie will skracamy do **'ll**, a will not do **won't**. Pisownia -ing jest taka sama jak w [[present-continuous]].",
        },
        {
          type: 'table',
          header: ['Forma pełna', 'Forma skrócona'],
          rows: [
            ['I will be working', "I**'ll** be working"],
            ['she will be working', "she**'ll** be working"],
            ['we will not be working', "we **won't** be working"],
          ],
        },
        {
          type: 'mistake',
          wrong: "I'll working tomorrow.",
          right: "I'll be working tomorrow.",
          note: "Między 'll a czasownikiem z -ing musi stać ==be==.",
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **won't be** (will not be) i czasownikiem z -ing.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "won't be", 'czasownik + -ing'],
        },
        {
          type: 'table',
          header: ['Forma skrócona', 'Forma pełna'],
          rows: [
            ["I **won't be** working", 'I **will not be** working'],
            ["he **won't be** working", 'he **will not be** working'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "I won't be sleeping when you come.", pl: 'Nie będę spał, kiedy przyjdziesz.' },
            {
              en: "She won't be using her laptop tomorrow.",
              pl: 'Ona jutro nie będzie korzystać z laptopa.',
            },
            { en: "We won't be staying long.", pl: 'Nie zostaniemy długo.' },
          ],
        },
        {
          type: 'mistake',
          wrong: "He won't working on Sunday.",
          right: "He won't be working on Sunday.",
          note: 'Po won’t potrzebne jest ==be==, a potem czasownik z -ing.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie zaczynamy od **Will**, potem podmiot, **be** i czasownik z -ing.',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Will', 'podmiot', 'be', 'czasownik + -ing', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'will', 'podmiot', 'be', 'czasownik + -ing', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Will you be working?', 'Yes, I will.', "No, I won't."],
            ['Will she be coming?', 'Yes, she will.', "No, she won't."],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Will you be staying at home tonight?', pl: 'Będziesz dziś wieczorem w domu?' },
            {
              en: 'What will you be doing at six?',
              pl: 'Co będziesz robić o szóstej?',
            },
            { en: 'Will they be joining us?', pl: 'Czy oni do nas dołączą?' },
          ],
        },
      ],
    },
    {
      title: 'Słowa sygnałowe',
      blocks: [
        {
          type: 'list',
          items: [
            '**this time tomorrow** (jutro o tej porze), **this time next week** (za tydzień o tej porze).',
            '**at** + godzina: **at 8 pm tomorrow** (jutro o 20).',
            '**all day tomorrow** (jutro cały dzień), **all evening** (cały wieczór).',
            '**when** + Present Simple: …**when you arrive** (kiedy przyjedziesz).',
          ],
        },
        {
          type: 'text',
          text: 'Po **when** mówiącym o przyszłości stoi **Present Simple**, nie will: when you **arrive**, nie when you will arrive.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'This time next week we will be flying to Spain.',
              pl: 'Za tydzień o tej porze będziemy lecieć do Hiszpanii.',
            },
            {
              en: 'I will be cooking when you arrive.',
              pl: 'Będę gotował, kiedy przyjedziesz.',
            },
            { en: 'He will be working all day tomorrow.', pl: 'Jutro cały dzień będzie pracował.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'At eight I will work.',
          right: 'At eight I will be working.',
          note: 'Jeśli o ósmej praca będzie już w trakcie, potrzebny jest will be + -ing. At eight I will work znaczy raczej, że dopiero zaczniesz o ósmej.',
        },
        {
          type: 'mistake',
          wrong: 'I will be cooking when you will arrive.',
          right: 'I will be cooking when you arrive.',
          note: 'Po when o przyszłości stoi Present Simple.',
        },
        {
          type: 'mistake',
          wrong: 'She will be work late.',
          right: 'She will be working late.',
          note: 'Po will be stoi czasownik z ==-ing==.',
        },
        {
          type: 'mistake',
          wrong: 'This time tomorrow I will be knowing the results.',
          right: 'This time tomorrow I will know the results.',
          note: 'Know to czasownik stanu, więc nie ma formy -ing. Wystarczy will know.',
        },
      ],
    },
    {
      title: 'Future Continuous czy Future Simple?',
      blocks: [
        {
          type: 'text',
          text: 'Future Continuous mówi o czynności **w trakcie** w danym momencie. Future Simple mówi o **całym wydarzeniu**, decyzji albo obietnicy.',
        },
        {
          type: 'table',
          header: ['Future Continuous', 'Future Simple'],
          rows: [
            [
              'w trakcie: At ten I **will be watching** the match.',
              'całość: I **will watch** the match.',
            ],
            [
              'plany innych: **Will** you **be going** to the shop?',
              'prośba: **Will** you **go** to the shop for me?',
            ],
            [
              "zwykły bieg spraw: **I'll be seeing** him at work.",
              "decyzja teraz: **I'll call** him now.",
            ],
          ],
        },
        {
          type: 'tip',
          text: 'Will you be + -ing? brzmi uprzejmiej, bo pytasz o plany, a nie prosisz. Więcej w lekcji [[future-simple]].',
        },
      ],
    },
  ],
};
