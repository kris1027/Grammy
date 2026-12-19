import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: it clefts,
// what clefts, the reason why, all I want.

export const cleftSentences: Lesson<TopicId> = {
  review: 'checked',
  related: ['relative-clauses', 'emphasis-and-ellipsis', 'inversion'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Zdanie rozszczepione dzieli jedną myśl na dwie części, żeby **wskazać**, co jest najważniejsze. Po polsku robisz to akcentem albo słowem „właśnie”, a po angielsku zmieniasz budowę zdania.',
        },
        {
          type: 'examples',
          items: [
            { en: 'It was Anna who called, not Kate.', pl: 'To Anna dzwoniła, nie Kasia.' },
            {
              en: 'What I need is a long holiday.',
              pl: 'To, czego potrzebuję, to długi urlop.',
            },
            {
              en: 'The reason why I came is to see you.',
              pl: 'Przyszedłem po to, żeby cię zobaczyć.',
            },
            { en: 'All I want is some sleep.', pl: 'Chcę tylko trochę się przespać.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Początek', 'Budowa'],
          rows: [
            ['It', 'It is / was + X + who / that…'],
            ['What', 'What + zdanie + is / was + X'],
            ['The reason why', 'The reason why … is that…'],
            ['All', 'All + zdanie + is / was + X'],
          ],
        },
        {
          type: 'text',
          text: 'X to ta część, którą chcesz wskazać.',
        },
      ],
    },
    {
      title: 'It is … that, It was … who',
      blocks: [
        {
          type: 'text',
          text: 'Za X wstawiasz osobę, rzecz, czas albo miejsce. Po osobie możesz dać **who** albo **that**, po reszcie **that**. Wybierasz is albo was zależnie od tego, kiedy coś się dzieje.',
        },
        {
          type: 'examples',
          items: [
            { en: 'It was my brother who broke the window.', pl: 'To mój brat wybił szybę.' },
            { en: "It's the noise that I can't stand.", pl: 'Nie znoszę właśnie tego hałasu.' },
            { en: 'It was in Paris that we met.', pl: 'Poznaliśmy się właśnie w Paryżu.' },
            {
              en: "It wasn't until midnight that he came home.",
              pl: 'Wrócił do domu dopiero o północy.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Z jednego zdania ==Tom bought the car yesterday.== zrobisz różne: ==It was Tom who bought it.== (Tom, nie ktoś inny) albo ==It was yesterday that Tom bought it.== (wczoraj, nie dziś).',
        },
      ],
    },
    {
      title: 'What … is',
      blocks: [
        {
          type: 'text',
          text: '**What** znaczy tu „to, co”. Najpierw budujesz napięcie, a nowość dajesz na koniec, po is albo was. Gdy wskazujesz czynność, w pierwszej części stoi **do**: What I did was…',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'What I love about London is the parks.',
              pl: 'W Londynie najbardziej kocham parki.',
            },
            { en: 'What you need is a good rest.', pl: 'Potrzebujesz porządnego odpoczynku.' },
            {
              en: 'What we did was call the police.',
              pl: 'Zrobiliśmy tak: zadzwoniliśmy na policję.',
            },
            {
              en: 'What happened was that the car broke down.',
              pl: 'Stało się tak, że zepsuł się samochód.',
            },
          ],
        },
      ],
    },
    {
      title: 'The reason why, All i inne',
      blocks: [
        {
          type: 'text',
          text: 'Ten sam pomysł działa z innymi początkami: **The reason why** (powód), **All** (jedyne, tylko), **The person who**, **The place where** i **The day when**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'The reason why I left is that I was bored.',
              pl: 'Wyszedłem, bo się nudziłem.',
            },
            { en: 'All I want is a cup of tea.', pl: 'Chcę tylko filiżankę herbaty.' },
            { en: 'All he did was complain.', pl: 'Tylko narzekał.' },
            {
              en: 'The person who helped me most was my teacher.',
              pl: 'Najbardziej pomogła mi moja nauczycielka.',
            },
            {
              en: 'The place where we met is now a café.',
              pl: 'Tam, gdzie się poznaliśmy, jest teraz kawiarnia.',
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
          wrong: 'It was Anna which called.',
          right: 'It was Anna who called.',
          note: 'Po osobie stoi who albo that, nie which.',
        },
        {
          type: 'mistake',
          wrong: 'What I need it is rest.',
          right: 'What I need is rest.',
          note: 'Przed is nie dodajesz it.',
        },
        {
          type: 'mistake',
          wrong: 'All what I want is sleep.',
          right: 'All I want is sleep.',
          note: 'Po all nie stawiasz what.',
        },
        {
          type: 'mistake',
          wrong: 'The reason why I left is because I was bored.',
          right: 'The reason why I left is that I was bored.',
          note: 'Po the reason why lepiej brzmi that niż because.',
        },
      ],
    },
  ],
};
