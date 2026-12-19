import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: 's, s', of,
// a friend of mine, noun plus noun (a car door).

export const possessiveSAndOf: Lesson<TopicId> = {
  review: 'checked',
  related: ['plural-nouns', 'personal-and-possessive-pronouns', 'articles'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: "Gdy coś należy do **osoby albo zwierzęcia**, dodajesz **'s**: Anna's car. Gdy chodzi o **część rzeczy**, zwykle mówisz **of**: the door of the car. Często wystarczą też dwa rzeczowniki obok siebie: a car door.",
        },
        {
          type: 'examples',
          items: [
            { en: "This is Anna's car.", pl: 'To jest samochód Anny.' },
            { en: "My parents' house is old.", pl: 'Dom moich rodziców jest stary.' },
            { en: 'The end of the film was sad.', pl: 'Koniec filmu był smutny.' },
            { en: 'I lost my car keys.', pl: 'Zgubiłem kluczyki do samochodu.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Właściciel',
          parts: ["osoba + 's", '+ rzecz'],
        },
        {
          type: 'table',
          header: ['Kto', 'Dodajesz', 'Przykład'],
          rows: [
            ['jedna osoba', "'s", "my sister's room"],
            ['liczba mnoga z -s', "' (sam apostrof)", "my sisters' room"],
            ['liczba mnoga bez -s', "'s", "the children's toys"],
            ['imię na -s', "'s albo '", "James's car, James' car"],
            ['dwie osoby razem', "'s na końcu", "Tom and Ann's flat"],
          ],
        },
        {
          type: 'tip',
          text: "Uwaga na kolejność: po polsku ==samochód Anny==, po angielsku najpierw właściciel: ==Anna's car==. Przed rzeczą nie stawiasz wtedy the: nie ==the Anna's car==.",
        },
      ],
    },
    {
      title: 'Kiedy of',
      blocks: [
        {
          type: 'text',
          text: 'Z rzeczami, miejscami i częściami czegoś używasz zwykle **of**. Najpierw stoi część, potem całość, tak jak po polsku.',
        },
        {
          type: 'examples',
          items: [
            { en: 'the top of the page', pl: 'góra strony' },
            { en: 'the name of the street', pl: 'nazwa ulicy' },
            { en: 'the beginning of the year', pl: 'początek roku' },
            {
              en: "the capital of Poland, but Poland's capital",
              pl: 'stolica Polski',
              note: "Przy krajach, miastach i firmach pasuje i of, i 's.",
            },
          ],
        },
        {
          type: 'tip',
          text: "Z czasem też używasz 's: ==today's newspaper==, ==a week's holiday==, ==in two hours' time==.",
        },
      ],
    },
    {
      title: 'a friend of mine',
      blocks: [
        {
          type: 'text',
          text: "Gdy chcesz powiedzieć „jeden z moich przyjaciół”, mówisz **a friend of mine**, a nie a my friend. Tak samo z innymi zaimkami i z 's: a friend of hers, a colleague of Tom's.",
        },
        {
          type: 'examples',
          items: [
            { en: 'She is a friend of mine.', pl: 'Ona jest moją przyjaciółką.' },
            { en: "He's a cousin of Anna's.", pl: 'On jest kuzynem Anny.' },
            {
              en: 'Is this a book of yours?',
              pl: 'Czy to jedna z twoich książek?',
            },
          ],
        },
      ],
    },
    {
      title: 'Dwa rzeczowniki obok siebie',
      blocks: [
        {
          type: 'text',
          text: 'Często pierwszy rzeczownik działa jak przymiotnik i mówi, **jaki rodzaj** rzeczy masz na myśli. Pierwszy rzeczownik zostaje wtedy w liczbie pojedynczej, a ważniejsze jest słowo drugie.',
        },
        {
          type: 'table',
          header: ['Po angielsku', 'Po polsku'],
          rows: [
            ['a car door', 'drzwi samochodu'],
            ['a coffee cup', 'filiżanka do kawy'],
            ['a bus stop', 'przystanek autobusowy'],
            ['a shoe shop', 'sklep obuwniczy'],
            ['a ten-minute walk', 'dziesięciominutowy spacer'],
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'This is the car of Anna.',
          right: "This is Anna's car.",
          note: "Gdy właścicielem jest osoba, mówisz 's.",
        },
        {
          type: 'mistake',
          wrong: 'He is a my friend.',
          right: 'He is a friend of mine.',
          note: 'A i my nie mogą stać razem.',
        },
        {
          type: 'mistake',
          wrong: "The childrens' room is upstairs.",
          right: "The children's room is upstairs.",
          note: "Children nie kończy się na -s, więc dodajesz 's.",
        },
        {
          type: 'mistake',
          wrong: 'There is a shoes shop near here.',
          right: 'There is a shoe shop near here.',
          note: 'Pierwszy z dwóch rzeczowników zostaje w liczbie pojedynczej.',
        },
      ],
    },
  ],
};
