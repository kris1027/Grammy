import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: no -s and
// no to after modals, could or was able to, future with be able to. AI draft, for you to check.

export const canCouldBeAbleTo: Lesson<TopicId> = {
  review: 'draft',
  related: ['requests-offers-permission', 'may-might-must-cant'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**Can** mówi, co umiesz albo możesz zrobić teraz, a **could** to samo w przeszłości. Gdy can nie ma potrzebnej formy (przyszłość, Present Perfect), używasz **be able to**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I can swim.', pl: 'Umiem pływać.' },
            { en: "She can't come today.", pl: 'Ona nie może dziś przyjść.' },
            { en: 'I could read when I was four.', pl: 'Umiałem czytać, gdy miałem cztery lata.' },
            { en: "I'll be able to help you tomorrow.", pl: 'Jutro będę mógł ci pomóc.' },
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
          parts: ['can / could', '+ forma podstawowa'],
        },
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['twierdzenie', 'He can drive.'],
            ['przeczenie', "He can't (cannot) drive."],
            ['pytanie', 'Can he drive?'],
            ['krótka odpowiedź', "Yes, he can. / No, he can't."],
            ['przeszłość', "He could / couldn't drive."],
          ],
        },
        {
          type: 'list',
          items: [
            'Can jest takie samo dla każdej osoby: **he can**, bez -s.',
            'Po can i could nie ma **to**: ==I can go.==',
            "Pytania i przeczenia bez **do**: ==Can you…?==, ==I can't…==",
          ],
        },
        {
          type: 'tip',
          text: 'Te zasady (bez -s, bez to, bez do) dotyczą wszystkich czasowników modalnych: can, could, may, might, must, should, will, would.',
        },
      ],
    },
    {
      title: 'could czy was able to?',
      blocks: [
        {
          type: 'text',
          text: 'O ogólnej umiejętności w przeszłości mówisz z **could**. O jednym konkretnym razie, gdy coś się udało, mówisz **was / were able to** albo **managed to**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'My grandma could speak three languages.',
              pl: 'Babcia znała trzy języki.',
              note: 'Ogólna umiejętność: could.',
            },
            {
              en: 'The exam was hard, but I was able to pass it.',
              pl: 'Egzamin był trudny, ale udało mi się go zdać.',
              note: 'Jeden raz, udało się: was able to.',
            },
            {
              en: "I couldn't find my keys.",
              pl: 'Nie mogłem znaleźć kluczy.',
              note: "W przeczeniu couldn't pasuje zawsze.",
            },
          ],
        },
      ],
    },
    {
      title: 'be able to w innych czasach',
      blocks: [
        {
          type: 'table',
          header: ['Czas', 'Przykład'],
          rows: [
            ['przyszłość', "I'll be able to drive soon."],
            ['Present Perfect', "I haven't been able to sleep."],
            ['po innym czasowniku', 'I want to be able to cook.'],
            ['po modalnym', 'You might be able to win.'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Will you be able to come?', pl: 'Dasz radę przyjść?' },
            { en: "I've never been able to dance.", pl: 'Nigdy nie umiałem tańczyć.' },
            { en: "I'd love to be able to fly.", pl: 'Chciałbym umieć latać.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'She cans swim.',
          right: 'She can swim.',
          note: 'Czasowniki modalne nie dostają -s w trzeciej osobie.',
        },
        {
          type: 'mistake',
          wrong: 'I can to help you.',
          right: 'I can help you.',
          note: 'Po can stoi forma podstawowa bez to.',
        },
        {
          type: 'mistake',
          wrong: 'I will can come.',
          right: 'I will be able to come.',
          note: 'Dwa modalne nie stoją obok siebie. Przyszłość od can to will be able to.',
        },
        {
          type: 'mistake',
          wrong: 'Do you can help me?',
          right: 'Can you help me?',
          note: 'Pytanie z can tworzysz bez do.',
        },
      ],
    },
  ],
};
