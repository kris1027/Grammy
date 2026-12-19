import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: and, but,
// or, because, so, also, too.

export const linkingWords: Lesson<TopicId> = {
  review: 'checked',
  related: ['time-clauses', 'contrast-reason-and-purpose', 'punctuation-and-capitals'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Pięć krótkich słów łączy dwa zdania w jedno: **and** (i), **but** (ale), **or** (albo), **because** (bo) i **so** (więc). **also** i **too** znaczą „też” i dokładają coś do zdania.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I like tea and coffee.', pl: 'Lubię herbatę i kawę.' },
            { en: "It's small but nice.", pl: 'Jest mały, ale ładny.' },
            { en: "I'm tired because I worked late.", pl: 'Jestem zmęczony, bo długo pracowałem.' },
            { en: 'It was late, so we went home.', pl: 'Było późno, więc poszliśmy do domu.' },
          ],
        },
      ],
    },
    {
      title: 'Pięć spójników',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Znaczenie', 'Przykład'],
          rows: [
            ['and', 'i, a', 'I sing and he plays.'],
            ['but', 'ale', "I called but she didn't answer."],
            ['or', 'albo, czy', 'Tea or coffee?'],
            ['because', 'bo, ponieważ', 'I stayed because it rained.'],
            ['so', 'więc, dlatego', 'It rained, so I stayed.'],
          ],
        },
        {
          type: 'tip',
          text: '**because** podaje przyczynę, a **so** skutek. To samo możesz powiedzieć na dwa sposoby: ==I stayed because it rained== i ==It rained, so I stayed==.',
        },
      ],
    },
    {
      title: 'Przecinki',
      blocks: [
        {
          type: 'text',
          text: 'Przed **so** zwykle stawiasz przecinek. Przed **and**, **but** i **because** często go nie ma, inaczej niż po polsku przed „ale” i „bo”. Przed but przecinek jest dozwolony, gdy zdania są długie.',
        },
        {
          type: 'examples',
          items: [
            { en: 'She was ill, so she stayed at home.', pl: 'Była chora, więc została w domu.' },
            { en: 'I want to go but I have no time.', pl: 'Chcę iść, ale nie mam czasu.' },
            { en: 'He left because he was bored.', pl: 'Wyszedł, bo się nudził.' },
          ],
        },
      ],
    },
    {
      title: 'also i too',
      blocks: [
        {
          type: 'text',
          text: '**too** stoi zwykle **na końcu** zdania. **also** stoi **przed** czasownikiem, ale **po** be i po czasowniku pomocniczym. W przeczeniu zamiast too mówisz **either**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I speak English. I speak German too.',
              pl: 'Mówię po angielsku. Mówię też po niemiecku.',
            },
            { en: 'She also plays the piano.', pl: 'Ona gra też na pianinie.' },
            { en: "He's also a teacher.", pl: 'On też jest nauczycielem.' },
            {
              en: "I can't swim. I can't dance either.",
              pl: 'Nie umiem pływać. Tańczyć też nie umiem.',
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
          wrong: 'I also like it too.',
          right: 'I also like it.',
          note: 'Wybierz jedno: also albo too.',
        },
        {
          type: 'mistake',
          wrong: "I don't like it too.",
          right: "I don't like it either.",
          note: 'W przeczeniu „też nie” to either.',
        },
        {
          type: 'mistake',
          wrong: 'I like also pizza.',
          right: 'I also like pizza.',
          note: 'also stoi przed czasownikiem.',
        },
        {
          type: 'mistake',
          wrong: 'Because I was tired. I went to bed.',
          right: 'I went to bed because I was tired.',
          note: 'Zdanie z because nie stoi samo, łączysz je z drugim.',
        },
      ],
    },
  ],
};
