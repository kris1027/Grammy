import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A comparison lesson from spec 0008, in its 5 section template: `Najważniejsza różnica`,
// `<A>: kiedy?`, `<B>: kiedy?`, `Pułapki`, `Słowa sygnałowe`. Table cells stay short (at
// most 40 characters) so the tables fit a phone; __tests__/lessons/comparisons.test.ts
// checks it. AI draft: you check it with the spec 0004 Grammar checklist (AC-15).

export const presentPerfectVsPastSimple: Lesson<TopicId> = {
  review: 'draft',
  related: ['present-perfect', 'past-simple'],
  sections: [
    {
      title: 'Najważniejsza różnica',
      blocks: [
        {
          type: 'text',
          text: 'Present Perfect łączy przeszłość z **teraz** i nie mówi, kiedy dokładnie coś się stało. Past Simple mówi o wydarzeniu **zakończonym** w konkretnym czasie w przeszłości.',
        },
        {
          type: 'table',
          header: ['Present Perfect', 'Past Simple'],
          rows: [
            ['ważne teraz', 'zamknięta przeszłość'],
            ['bez konkretnego czasu', 'konkretny czas, data'],
            ['doświadczenie w życiu', 'jedno konkretne wydarzenie'],
          ],
        },
      ],
    },
    {
      title: 'Present Perfect: kiedy?',
      blocks: [
        {
          type: 'list',
          items: [
            '**Doświadczenia**, czyli co zrobiłeś kiedykolwiek w życiu, bez podawania kiedy.',
            '**Skutek widoczny teraz**, gdy liczy się wynik, a nie moment.',
            '**Coś, co trwa do teraz**, z for albo since.',
            '**Świeże wiadomości**, często z just, already albo yet.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I have visited London twice.',
              pl: 'Byłem w Londynie dwa razy.',
              note: 'Doświadczenie.',
            },
            {
              en: "I've lost my keys, so I can't get in.",
              pl: 'Zgubiłem klucze, więc nie mogę wejść.',
              note: 'Skutek teraz.',
            },
            {
              en: 'We have known each other since 2015.',
              pl: 'Znamy się od 2015 roku.',
              note: 'Trwa do teraz.',
            },
            {
              en: 'She has just left.',
              pl: 'Ona właśnie wyszła.',
              note: 'Świeża wiadomość.',
            },
          ],
        },
        {
          type: 'tip',
          text: '**Just** (właśnie) i **already** (już) stoją przed trzecią formą: ==I have just eaten.== **Yet** stoi na końcu pytania (już?) albo przeczenia (jeszcze nie): ==Have you finished yet?==',
        },
      ],
    },
    {
      title: 'Past Simple: kiedy?',
      blocks: [
        {
          type: 'list',
          items: [
            '**Zakończone wydarzenie** w konkretnym czasie, który podajesz albo który jest jasny.',
            '**Wydarzenia po kolei**, gdy opowiadasz historię.',
            '**Zamknięty okres**, który już się skończył.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I visited London in 2019.',
              pl: 'W 2019 roku byłem w Londynie.',
              note: 'Konkretny czas.',
            },
            {
              en: 'I lost my keys on Monday, but I found them.',
              pl: 'W poniedziałek zgubiłem klucze, ale je znalazłem.',
              note: 'Zakończone wydarzenie.',
            },
            {
              en: 'He got up, had a shower and left.',
              pl: 'Wstał, wziął prysznic i wyszedł.',
              note: 'Wydarzenia po kolei.',
            },
            {
              en: 'We lived in Gdańsk for five years.',
              pl: 'Mieszkaliśmy w Gdańsku przez pięć lat.',
              note: 'Zamknięty okres.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Słowa o **zakończonym czasie**, na przykład **yesterday**, **last year**, **two days ago** albo **in 2019**, idą z Past Simple, nigdy z Present Perfect. Pytanie o moment, **When…?**, też wymaga Past Simple.',
        },
      ],
    },
    {
      title: 'Pułapki',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I have finished school in 2018.',
          right: 'I finished school in 2018.',
          note: 'In 2018 to konkretny, zakończony czas, więc Past Simple, chociaż po polsku „skończyłem” brzmi jak coś dokonanego.',
        },
        {
          type: 'mistake',
          wrong: 'When have you arrived?',
          right: 'When did you arrive?',
          note: 'Pytasz o konkretny moment w przeszłości, więc Past Simple.',
        },
        {
          type: 'mistake',
          wrong: "I didn't finish my homework yet.",
          right: "I haven't finished my homework yet.",
          note: 'Po polsku „jeszcze nie skończyłem” to czas przeszły, ale yet łączy przeszłość z teraz, więc Present Perfect.',
        },
      ],
    },
    {
      title: 'Słowa sygnałowe',
      blocks: [
        {
          type: 'table',
          header: ['Present Perfect', 'Past Simple'],
          rows: [
            ['ever, never, before', 'yesterday, last week'],
            ['just, already, yet', 'ago, in 2019, then'],
            ['since, so far, recently', 'When…?, last night'],
          ],
        },
        {
          type: 'tip',
          text: 'For pasuje do obu czasów. Okres trwa do teraz: ==I have lived here for two years.== Okres się skończył: ==I lived there for two years.==',
        },
      ],
    },
  ],
};
