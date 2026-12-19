import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: near and
// far, with and without a noun, one and ones.

export const thisThatTheseThose: Lesson<TopicId> = {
  review: 'checked',
  related: ['personal-and-possessive-pronouns', 'plural-nouns', 'articles'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**this** i **these** mówisz o rzeczach **blisko** ciebie, **that** i **those** o rzeczach **dalej**. **this** i **that** są dla jednej rzeczy, **these** i **those** dla wielu.',
        },
        {
          type: 'examples',
          items: [
            { en: 'This coffee is very good.', pl: 'Ta kawa jest bardzo dobra.' },
            { en: 'Look at that car!', pl: 'Spójrz na tamten samochód!' },
            { en: 'These shoes are new.', pl: 'Te buty są nowe.' },
            { en: 'Who are those people?', pl: 'Kim są tamci ludzie?' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Ile?', 'Blisko', 'Daleko'],
          rows: [
            ['jedna rzecz', 'this book', 'that book'],
            ['wiele rzeczy', 'these books', 'those books'],
          ],
        },
        {
          type: 'tip',
          text: 'Po **this** i **that** czasownik jest w liczbie pojedynczej (==this is==), po **these** i **those** w mnogiej (==these are==). Polskie „ten, ta, to” nie zmienia się tu przez rodzaj, tylko przez liczbę.',
        },
      ],
    },
    {
      title: 'Z rzeczownikiem i bez',
      blocks: [
        {
          type: 'text',
          text: 'Te słowa mogą stać przed rzeczownikiem albo same, zamiast niego. Same często przedstawiają kogoś albo coś pokazują. **this** stoi też przy czasie teraz (==this week==), a **that** przy tym, co ktoś właśnie powiedział.',
        },
        {
          type: 'examples',
          items: [
            { en: 'This is my brother, Tom.', pl: 'To mój brat, Tom.' },
            { en: 'Hi, this is Anna.', pl: 'Cześć, tu Anna.', note: 'Przez telefon.' },
            { en: 'What is that?', pl: 'Co to jest?', note: 'O czymś daleko.' },
            { en: "I'm very busy this week.", pl: 'W tym tygodniu jestem bardzo zajęty.' },
            { en: "That's a great idea!", pl: 'Świetny pomysł!' },
          ],
        },
      ],
    },
    {
      title: 'one i ones',
      blocks: [
        {
          type: 'text',
          text: 'Żeby nie powtarzać rzeczownika, mówisz **one** (jedna rzecz) albo **ones** (wiele rzeczy). Gdy przed rzeczownikiem stoi przymiotnik, **one** jest konieczne: nie mówisz samego „the red”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Which cake do you want? This one.', pl: 'Które ciasto chcesz? To.' },
            {
              en: "I don't like these shoes. I prefer those ones.",
              pl: 'Nie lubię tych butów. Wolę tamte.',
            },
            { en: 'I want the red one.', pl: 'Chcę ten czerwony.' },
            {
              en: 'My old phone was better than my new one.',
              pl: 'Mój stary telefon był lepszy niż nowy.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Po samym **these** i **those** możesz ones pominąć: ==I prefer those.== Po przymiotniku nie: ==the blue ones==.',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'This books are interesting.',
          right: 'These books are interesting.',
          note: 'Przed liczbą mnogą stoi these albo those.',
        },
        {
          type: 'mistake',
          wrong: 'Those is my keys.',
          right: 'Those are my keys.',
          note: 'Po these i those czasownik jest w liczbie mnogiej.',
        },
        {
          type: 'mistake',
          wrong: 'I like the green.',
          right: 'I like the green one.',
          note: 'Przymiotnik nie stoi sam, potrzebuje one albo ones.',
        },
        {
          type: 'mistake',
          wrong: 'It is my mother.',
          right: 'This is my mother.',
          note: 'Gdy kogoś przedstawiasz, mówisz this is, nie it is.',
        },
      ],
    },
  ],
};
