import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: a lot of,
// plenty of, few or a few, less and fewer.

export const muchManyFewLittle: Lesson<TopicId> = {
  review: 'checked',
  related: ['countable-and-uncountable', 'some-and-any', 'all-every-each-both'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Wybór słowa zależy od tego, czy rzeczownik jest **policzalny**, czy **niepoliczalny**. Z policzalnymi mówisz **many** i **few**, z niepoliczalnymi **much** i **little**. **a lot of** pasuje do obu.',
        },
        {
          type: 'examples',
          items: [
            { en: "I don't have many friends here.", pl: 'Nie mam tu wielu przyjaciół.' },
            { en: "We don't have much time.", pl: 'Nie mamy dużo czasu.' },
            { en: 'She has a lot of books.', pl: 'Ona ma dużo książek.' },
            { en: 'There is a little sugar left.', pl: 'Zostało trochę cukru.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Znaczenie', 'Policzalne', 'Niepoliczalne'],
          rows: [
            ['dużo', 'many, a lot of', 'much, a lot of'],
            ['mało', 'few', 'little'],
            ['trochę, kilka', 'a few', 'a little'],
            ['ile?', 'how many?', 'how much?'],
            ['za dużo', 'too many', 'too much'],
            ['mniej', 'fewer', 'less'],
          ],
        },
      ],
    },
    {
      title: 'much, many czy a lot of?',
      blocks: [
        {
          type: 'text',
          text: '**much** i **many** brzmią naturalnie w **pytaniach i przeczeniach**. W zwykłym zdaniu twierdzącym mówisz raczej **a lot of** albo **lots of**. **plenty of** znaczy „dużo, nawet więcej niż trzeba”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'How many people came?', pl: 'Ile osób przyszło?' },
            { en: "I didn't eat much.", pl: 'Nie zjadłem dużo.' },
            {
              en: 'He drinks a lot of coffee.',
              pl: 'On pije dużo kawy.',
              note: 'He drinks much coffee brzmi sztywno.',
            },
            {
              en: "Don't hurry, we have plenty of time.",
              pl: 'Nie spiesz się, mamy mnóstwo czasu.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Na końcu zdania, bez rzeczownika, mówisz ==a lot==, bez of: ==I like it a lot.==',
        },
      ],
    },
    {
      title: 'few czy a few?',
      blocks: [
        {
          type: 'text',
          text: 'Mała różnica w zapisie, duża w znaczeniu. **a few** i **a little** znaczą „kilka, trochę” i brzmią **dobrze**: coś jest. **few** i **little** bez a znaczą „mało, prawie wcale” i brzmią **źle**: za mało.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I have a few friends in London.',
              pl: 'Mam kilku przyjaciół w Londynie.',
              note: 'Kilku jest, to dobrze.',
            },
            {
              en: 'Few people understand this.',
              pl: 'Mało kto to rozumie.',
              note: 'Prawie nikt.',
            },
            { en: 'Add a little salt.', pl: 'Dodaj trochę soli.' },
            { en: 'There is little hope.', pl: 'Jest niewiele nadziei.' },
          ],
        },
      ],
    },
    {
      title: 'less czy fewer?',
      blocks: [
        {
          type: 'text',
          text: '**fewer** stoi przed rzeczownikami policzalnymi, a **less** przed niepoliczalnymi. W mowie wiele osób mówi less także z policzalnymi, ale w piśmie lepiej trzymać się reguły.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I eat less sugar now.', pl: 'Jem teraz mniej cukru.' },
            {
              en: 'There were fewer people than last year.',
              pl: 'Było mniej ludzi niż w zeszłym roku.',
            },
            { en: 'Fewer cars means less noise.', pl: 'Mniej samochodów to mniej hałasu.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'How much people live here?',
          right: 'How many people live here?',
          note: 'People to liczba mnoga, więc many.',
        },
        {
          type: 'mistake',
          wrong: 'I have many homework today.',
          right: 'I have a lot of homework today.',
          note: 'Homework jest niepoliczalne, a w zdaniu twierdzącym lepiej brzmi a lot of.',
        },
        {
          type: 'mistake',
          wrong: 'Can I have few minutes?',
          right: 'Can I have a few minutes?',
          note: 'Bez a znaczy „prawie wcale”. Gdy prosisz o trochę czasu, mówisz a few.',
        },
        {
          type: 'mistake',
          wrong: 'I have a lot of.',
          right: 'I have a lot.',
          note: 'Bez rzeczownika po a lot nie stawiasz of.',
        },
      ],
    },
  ],
};
