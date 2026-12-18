import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: must or have
// to, mustn't or don't have to, had to, need to, needn't. AI draft, for you to check.

export const mustAndHaveTo: Lesson<TopicId> = {
  review: 'draft',
  related: ['should-and-had-better', 'may-might-must-cant', 'requests-offers-permission'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: "**Must** i **have to** znaczą „muszę”. Ale **mustn't** to „nie wolno”, a **don't have to** to „nie muszę”, czyli dwie zupełnie różne rzeczy.",
        },
        {
          type: 'examples',
          items: [
            { en: 'I must call my mum.', pl: 'Muszę zadzwonić do mamy.' },
            { en: 'I have to work on Saturday.', pl: 'Muszę pracować w sobotę.' },
            { en: "You mustn't smoke here.", pl: 'Tu nie wolno palić.' },
            { en: "You don't have to come.", pl: 'Nie musisz przychodzić.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['must', 'have to'],
          rows: [
            ['I must go.', 'I have to go.'],
            ['She must go.', 'She has to go.'],
            ["You mustn't go. (nie wolno)", "You don't have to go."],
            ['Must I go? (rzadko)', 'Do I have to go?'],
          ],
        },
        {
          type: 'list',
          items: [
            '**must** jest modalny: bez -s, bez to, bez do.',
            "**have to** odmienia się jak zwykły czasownik: **has to**, **do I have to**, **don't have to**.",
          ],
        },
      ],
    },
    {
      title: 'must czy have to?',
      blocks: [
        {
          type: 'text',
          text: 'Często pasują oba. Różnica jest w tym, **kto** wymaga.',
        },
        {
          type: 'table',
          header: ['must', 'have to'],
          rows: [
            ['ty sam uważasz, że trzeba', 'wymaga ktoś inny, przepis'],
            ['I must lose weight.', 'I have to wear a uniform.'],
            ['napisy, regulaminy', 'zwykła rozmowa'],
          ],
        },
        {
          type: 'tip',
          text: "Must ma tylko teraźniejszość. W przeszłości mówisz **had to**, a w przyszłości **will have to**: ==I had to wait.==, ==You'll have to wait.==",
        },
        {
          type: 'examples',
          items: [
            { en: 'I had to get up at five yesterday.', pl: 'Wczoraj musiałem wstać o piątej.' },
            { en: 'Did you have to pay?', pl: 'Musiałeś zapłacić?' },
            { en: "We'll have to take a taxi.", pl: 'Będziemy musieli wziąć taksówkę.' },
          ],
        },
      ],
    },
    {
      title: "mustn't, don't have to i needn't",
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Znaczenie'],
          rows: [
            ["mustn't", 'nie wolno'],
            ["don't have to", 'nie musisz (ale możesz)'],
            ["don't need to", 'nie musisz, nie trzeba'],
            ["needn't", 'nie musisz (brytyjskie)'],
            ['need to', 'musisz, trzeba'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "You mustn't tell anyone.", pl: 'Nie wolno ci nikomu mówić.' },
            { en: "You don't have to tell anyone.", pl: 'Nie musisz nikomu mówić.' },
            { en: "You needn't wait for me.", pl: 'Nie musisz na mnie czekać.' },
            { en: 'I need to sleep.', pl: 'Muszę się przespać.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "You mustn't come if you're busy.",
          right: "You don't have to come if you're busy.",
          note: "Po polsku „nie musisz” i „nie wolno” brzmią podobnie. Mustn't to zakaz, a don't have to to brak obowiązku.",
        },
        {
          type: 'mistake',
          wrong: 'I must to go.',
          right: 'I must go.',
          note: 'Po must nie ma to.',
        },
        {
          type: 'mistake',
          wrong: 'Yesterday I must work.',
          right: 'Yesterday I had to work.',
          note: 'Must nie ma przeszłości. Używasz had to.',
        },
        {
          type: 'mistake',
          wrong: 'She have to leave.',
          right: 'She has to leave.',
          note: 'Have to odmienia się jak have: he, she, it has to.',
        },
      ],
    },
  ],
};
