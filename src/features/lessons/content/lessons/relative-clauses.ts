import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: leaving out
// that, where, whose, commas or no commas, which about a whole sentence.

export const relativeClauses: Lesson<TopicId> = {
  review: 'checked',
  related: ['linking-words', 'participle-clauses', 'personal-and-possessive-pronouns'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Polskie „który” to po angielsku **who** dla ludzi, **which** dla rzeczy i zwierząt, albo **that** dla jednych i drugich. Zdanie względne stoi **zaraz po** rzeczowniku, który opisuje.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'The woman who lives next door is a doctor.',
              pl: 'Kobieta, która mieszka obok, jest lekarką.',
            },
            { en: 'I lost the book which you gave me.', pl: 'Zgubiłem książkę, którą mi dałeś.' },
            {
              en: 'This is the man that helped me.',
              pl: 'To jest ten mężczyzna, który mi pomógł.',
            },
            { en: 'That is the house where I was born.', pl: 'To dom, w którym się urodziłem.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'O czym', 'Znaczenie'],
          rows: [
            ['who', 'ludzie', 'który, która, którzy'],
            ['which', 'rzeczy, zwierzęta', 'który, która, które'],
            ['that', 'ludzie i rzeczy', 'który (bez przecinków)'],
            ['where', 'miejsca', 'gdzie, w którym'],
            ['whose', 'czyj', 'którego, której'],
          ],
        },
        {
          type: 'text',
          text: 'Słowo względne **zastępuje** he, she, it albo them. Nie powtarzasz ich w zdaniu: ==the man who helped me==, a nie the man who he helped me.',
        },
      ],
    },
    {
      title: 'Kiedy możesz pominąć that',
      blocks: [
        {
          type: 'text',
          text: 'Gdy po who, which albo that stoi **nowy podmiot** (I, you, she…), słowo możesz pominąć. Gdy samo who lub that jest podmiotem, musi zostać.',
        },
        {
          type: 'table',
          header: ['Można pominąć', 'Trzeba zostawić'],
          rows: [
            ['the film (that) we saw', 'the film that won'],
            ['the girl (who) I met', 'the girl who called'],
            ['the car (which) he bought', 'the car which broke down'],
          ],
        },
        {
          type: 'tip',
          text: 'Przyimek możesz wtedy postawić na końcu: ==the man I talked to== („mężczyzna, z którym rozmawiałem”).',
        },
      ],
    },
    {
      title: 'where i whose',
      blocks: [
        {
          type: 'examples',
          items: [
            { en: 'This is the café where we met.', pl: 'To kawiarnia, w której się poznaliśmy.' },
            { en: 'I know a shop where you can buy it.', pl: 'Znam sklep, w którym to kupisz.' },
            {
              en: 'She is the girl whose dog bit me.',
              pl: 'To ta dziewczyna, której pies mnie ugryzł.',
            },
            {
              en: 'I have a friend whose father is a pilot.',
              pl: 'Mam kolegę, którego tata jest pilotem.',
            },
          ],
        },
      ],
    },
    {
      title: 'Z przecinkami czy bez?',
      blocks: [
        {
          type: 'text',
          text: '**Bez przecinków** zdanie mówi, **o kogo** chodzi, i bez niego nie wiadomo, o kim mowa. **Z przecinkami** tylko dodaje informację o kimś już znanym: wtedy nie możesz użyć **that** ani pominąć słowa.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'My brother who lives in Oslo is a pilot.',
              pl: 'Mój brat, ten z Oslo, jest pilotem.',
              note: 'Mam kilku braci.',
            },
            {
              en: 'My brother, who lives in Oslo, is a pilot.',
              pl: 'Mój brat, który mieszka w Oslo, jest pilotem.',
              note: 'Mam jednego brata.',
            },
            {
              en: 'Warsaw, which is the capital, is big.',
              pl: 'Warszawa, która jest stolicą, jest duża.',
            },
            {
              en: 'He passed the exam, which surprised everyone.',
              pl: 'Zdał egzamin, co wszystkich zaskoczyło.',
              note: 'which o całym zdaniu znaczy „co”.',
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
          wrong: 'The man which lives here is nice.',
          right: 'The man who lives here is nice.',
          note: 'Dla ludzi mówisz who albo that, nie which.',
        },
        {
          type: 'mistake',
          wrong: 'This is the book that I bought it.',
          right: 'This is the book that I bought.',
          note: 'that już zastępuje it, nie powtarzasz go.',
        },
        {
          type: 'mistake',
          wrong: 'Anna, that is my cousin, lives here.',
          right: 'Anna, who is my cousin, lives here.',
          note: 'Z przecinkami nie ma that.',
        },
        {
          type: 'mistake',
          wrong: 'He was late, what made me angry.',
          right: 'He was late, which made me angry.',
          note: '„co” o całym zdaniu to which, nie what.',
        },
      ],
    },
  ],
};
