import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: no
// preposition (next week), for, since, during, by or until.

export const prepositionsOfTime: Lesson<TopicId> = {
  review: 'checked',
  related: ['prepositions-of-place-and-movement', 'present-perfect', 'numbers-dates-and-time'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Trzy podstawowe przyimki czasu to **at** (godzina, dokładny moment), **on** (dzień, data) i **in** (dłuższy okres: miesiąc, rok, pora roku). Im krótszy czas, tym „węższy” przyimek: at, potem on, potem in.',
        },
        {
          type: 'examples',
          items: [
            { en: 'The film starts at eight.', pl: 'Film zaczyna się o ósmej.' },
            { en: 'I was born on 3 May.', pl: 'Urodziłem się trzeciego maja.' },
            { en: 'We go skiing in winter.', pl: 'Zimą jeździmy na nartach.' },
            {
              en: 'She moved to Kraków in 2020.',
              pl: 'Przeprowadziła się do Krakowa w 2020 roku.',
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
          header: ['Przyimek', 'Kiedy', 'Przykład'],
          rows: [
            ['at', 'godzina', "at 7 o'clock"],
            ['at', 'święta, weekend', 'at Christmas, at the weekend'],
            ['at', 'stałe wyrażenia', 'at night, at noon'],
            ['on', 'dzień tygodnia', 'on Monday'],
            ['on', 'data, konkretny dzień', 'on 5 June, on my birthday'],
            ['in', 'miesiąc, rok', 'in July, in 1999'],
            ['in', 'pora roku, wiek', 'in summer, in the 1990s'],
            ['in', 'pora dnia', 'in the morning'],
          ],
        },
        {
          type: 'tip',
          text: 'Uważaj: ==in the morning==, ==in the evening==, ale ==at night==. A z konkretnym dniem: ==on Monday morning==.',
        },
      ],
    },
    {
      title: 'Bez przyimka',
      blocks: [
        {
          type: 'text',
          text: 'Przed **next, last, this, every** i przed **today, tomorrow, yesterday** nie stawiasz żadnego przyimka.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'll see you next week.", pl: 'Do zobaczenia w przyszłym tygodniu.' },
            { en: 'We went to Spain last summer.', pl: 'Zeszłego lata pojechaliśmy do Hiszpanii.' },
            { en: 'She works every Saturday.', pl: 'Ona pracuje w każdą sobotę.' },
            { en: 'What are you doing tomorrow?', pl: 'Co robisz jutro?' },
          ],
        },
      ],
    },
    {
      title: 'for, since, during',
      blocks: [
        {
          type: 'text',
          text: '**for** mówi, **jak długo** coś trwa (for two hours). **since** mówi, **od kiedy** (since Monday), zwykle z [[present-perfect]]. **during** znaczy „w trakcie, podczas” i stoi przed rzeczownikiem, nie przed długością czasu.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I lived in Berlin for three years.',
              pl: 'Mieszkałem w Berlinie przez trzy lata.',
            },
            { en: "I've known her since 2015.", pl: 'Znam ją od 2015 roku.' },
            { en: "We've been here for an hour.", pl: 'Jesteśmy tu od godziny.' },
            { en: 'He fell asleep during the film.', pl: 'Zasnął w trakcie filmu.' },
          ],
        },
      ],
    },
    {
      title: 'by czy until?',
      blocks: [
        {
          type: 'text',
          text: '**until** (albo **till**) znaczy „**aż do**”: coś trwa do tej chwili. **by** znaczy „**najpóźniej do**”: coś się stanie przed tą chwilą albo w niej.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I worked until midnight.',
              pl: 'Pracowałem do północy.',
              note: 'Cały czas, aż do północy.',
            },
            {
              en: 'Please send it by Friday.',
              pl: 'Proszę to wysłać do piątku.',
              note: 'Najpóźniej w piątek.',
            },
            { en: 'The shop is open until six.', pl: 'Sklep jest otwarty do szóstej.' },
            { en: "I'll be home by ten.", pl: 'Będę w domu najpóźniej o dziesiątej.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'See you on next Monday.',
          right: 'See you next Monday.',
          note: 'Przed next, last i this nie ma przyimka.',
        },
        {
          type: 'mistake',
          wrong: 'I was born in 3 May.',
          right: 'I was born on 3 May.',
          note: 'Konkretna data to on.',
        },
        {
          type: 'mistake',
          wrong: "I've lived here since five years.",
          right: "I've lived here for five years.",
          note: 'Jak długo to for. Since stoi przed początkiem: since 2020.',
        },
        {
          type: 'mistake',
          wrong: 'I slept during two hours.',
          right: 'I slept for two hours.',
          note: 'Przed długością czasu stoi for. During stoi przed wydarzeniem: during the night.',
        },
        {
          type: 'mistake',
          wrong: 'I must finish this until Monday.',
          right: 'I must finish this by Monday.',
          note: 'Najpóźniej do to by. Until znaczy, że coś trwa aż do tej chwili.',
        },
      ],
    },
  ],
};
