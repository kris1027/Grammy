import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: nouns that
// differ from Polish (advice, information, money), a piece of, two meanings (a coffee).

export const countableAndUncountable: Lesson<TopicId> = {
  review: 'checked',
  related: ['plural-nouns', 'articles', 'some-and-any', 'much-many-few-little'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Rzeczowniki **policzalne** mają liczbę mnogą i stoi przed nimi a albo an: an apple, two apples. Rzeczowniki **niepoliczalne** nie mają liczby mnogiej ani a, a czasownik stoi po nich w liczbie pojedynczej: water, music. Kilka słów jest niepoliczalnych po angielsku, choć po polsku można je policzyć.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I ate an apple and two bananas.', pl: 'Zjadłem jabłko i dwa banany.' },
            { en: 'Can I have some water?', pl: 'Czy mogę prosić wodę?' },
            { en: 'This information is very useful.', pl: 'Te informacje są bardzo przydatne.' },
            { en: 'Money is not everything.', pl: 'Pieniądze to nie wszystko.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Cecha', 'Policzalne', 'Niepoliczalne'],
          rows: [
            ['a / an', 'a chair', 'nie: a water'],
            ['liczba mnoga', 'chairs', 'nie ma'],
            ['czasownik', 'chairs are', 'water is'],
            ['ile?', 'how many chairs', 'how much water'],
            ['trochę', 'some chairs', 'some water'],
          ],
        },
        {
          type: 'text',
          text: 'Niepoliczalne są zwykle **płyny i materiały** (milk, wood, glass), **jedzenie bez kształtu** (rice, bread, cheese) i **rzeczy abstrakcyjne** (love, time, help).',
        },
      ],
    },
    {
      title: 'Inaczej niż po polsku',
      blocks: [
        {
          type: 'table',
          header: ['Po angielsku', 'Po polsku'],
          rows: [
            ['advice', 'rada, rady'],
            ['information', 'informacja, informacje'],
            ['money', 'pieniądze'],
            ['news', 'wiadomość, wiadomości'],
            ['furniture', 'meble'],
            ['luggage, baggage', 'bagaż, walizki'],
            ['homework', 'zadanie domowe, zadania'],
            ['hair', 'włosy'],
            ['work', 'praca (ale a job)'],
            ['travel', 'podróże (ale a trip)'],
          ],
        },
        {
          type: 'tip',
          text: 'Te słowa nigdy nie dostają -s ani a: ==some advice==, ==a lot of furniture==, ==my hair is long==. Czasownik po nich jest w liczbie pojedynczej, nawet gdy po polsku stoi mnoga.',
        },
      ],
    },
    {
      title: 'Jak policzyć niepoliczalne',
      blocks: [
        {
          type: 'text',
          text: 'Żeby policzyć coś niepoliczalnego, dodajesz słowo, które można policzyć, i **of**. Najbardziej ogólne jest **a piece of**.',
        },
        {
          type: 'formula',
          label: 'Jedna porcja',
          parts: ['a piece / a bottle / a cup', '+ of', '+ rzeczownik niepoliczalny'],
        },
        {
          type: 'examples',
          items: [
            { en: 'Can I give you a piece of advice?', pl: 'Mogę ci dać jedną radę?' },
            { en: 'I bought two bottles of water.', pl: 'Kupiłem dwie butelki wody.' },
            { en: 'She ate a slice of bread.', pl: 'Zjadła kromkę chleba.' },
            {
              en: 'We need three pieces of furniture.',
              pl: 'Potrzebujemy trzech mebli.',
            },
          ],
        },
      ],
    },
    {
      title: 'Dwa znaczenia',
      blocks: [
        {
          type: 'text',
          text: 'Niektóre słowa bywają raz policzalne, raz nie, i wtedy zmienia się znaczenie. Policzalne to **jedna sztuka, porcja albo raz**, niepoliczalne to **materiał albo ogólnie**.',
        },
        {
          type: 'table',
          header: ['Niepoliczalne', 'Policzalne'],
          rows: [
            ['coffee: kawa (napój)', 'a coffee: jedna kawa'],
            ['glass: szkło', 'a glass: szklanka'],
            ['paper: papier', 'a paper: gazeta'],
            ['time: czas', 'three times: trzy razy'],
            ['chicken: kurczak (mięso)', 'a chicken: kura'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Two coffees, please.', pl: 'Poproszę dwie kawy.' },
            { en: "I don't drink coffee.", pl: 'Nie piję kawy.' },
            { en: "I've been there three times.", pl: 'Byłem tam trzy razy.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'He gave me a good advice.',
          right: 'He gave me some good advice.',
          note: 'Advice jest niepoliczalne. Jedna rada to a piece of advice.',
        },
        {
          type: 'mistake',
          wrong: 'I need some informations.',
          right: 'I need some information.',
          note: 'Information nie ma liczby mnogiej.',
        },
        {
          type: 'mistake',
          wrong: 'My hair are wet.',
          right: 'My hair is wet.',
          note: 'Hair to włosy na głowie razem, więc czasownik jest w liczbie pojedynczej.',
        },
        {
          type: 'mistake',
          wrong: 'The money are on the table.',
          right: 'The money is on the table.',
          note: 'Po polsku pieniądze są, po angielsku money is.',
        },
      ],
    },
  ],
};
