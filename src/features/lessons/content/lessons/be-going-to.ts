import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: all forms,
// was going to, Present Continuous for arrangements, Present Simple for timetables (the
// timetable part covers the deferred "Present Simple B1 extras"). AI draft, for you to check.

export const beGoingTo: Lesson<TopicId> = {
  review: 'draft',
  related: ['will-vs-going-to', 'future-simple', 'present-continuous', 'present-simple'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**Be going to** mówi o tym, co **zamierzasz** zrobić, bo już to postanowiłeś. Mówi też o tym, co **zaraz się stanie**, bo widzisz znaki.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'm going to buy a new phone.", pl: 'Zamierzam kupić nowy telefon.' },
            { en: "We're going to visit Grandma on Sunday.", pl: 'W niedzielę odwiedzimy babcię.' },
            { en: "Look at the sky. It's going to rain.", pl: 'Spójrz na niebo. Będzie padać.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['am / is / are', '+ going to', '+ forma podstawowa'],
        },
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['twierdzenie', "She's going to call."],
            ['przeczenie', "She isn't going to call."],
            ['pytanie', 'Is she going to call?'],
            ['krótka odpowiedź', "Yes, she is. / No, she isn't."],
            ['pytanie z wh-', 'When is she going to call?'],
          ],
        },
        {
          type: 'tip',
          text: "W mowie going to często brzmi jak **gonna**: „I'm gonna call you”. Tak możesz mówić, ale tak nie pisz.",
        },
      ],
    },
    {
      title: 'was going to',
      blocks: [
        {
          type: 'text',
          text: '**Was / were going to** to zamiar z przeszłości, który zwykle się nie spełnił: „miałem zamiar”, „chciałem”.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I was going to call you, but I forgot.',
              pl: 'Miałem do ciebie zadzwonić, ale zapomniałem.',
            },
            {
              en: 'We were going to go out, but it rained.',
              pl: 'Mieliśmy wyjść, ale padało.',
            },
            {
              en: 'She was going to tell him, but she changed her mind.',
              pl: 'Miała mu powiedzieć, ale zmieniła zdanie.',
            },
          ],
        },
      ],
    },
    {
      title: 'Inne sposoby na przyszłość',
      blocks: [
        {
          type: 'text',
          text: 'O przyszłości mówisz nie tylko przez will i going to. Dwa czasy teraźniejsze też to potrafią.',
        },
        {
          type: 'table',
          header: ['Forma', 'Kiedy'],
          rows: [
            ['going to', 'zamiar, który masz w głowie'],
            ['Present Continuous', 'ustalenie z kimś, z datą'],
            ['Present Simple', 'rozkład jazdy, plan zajęć'],
            ['will', 'decyzja teraz, przypuszczenie'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I'm meeting Tom at six.",
              pl: 'Spotykam się z Tomem o szóstej.',
              note: 'Ustalone z Tomem: Present Continuous.',
            },
            {
              en: 'The train leaves at 7:15.',
              pl: 'Pociąg odjeżdża o 7:15.',
              note: 'Rozkład jazdy: Present Simple.',
            },
            {
              en: 'The film starts at eight.',
              pl: 'Film zaczyna się o ósmej.',
              note: 'Program kina: Present Simple.',
            },
            {
              en: "I'm going to see a film tonight.",
              pl: 'Dziś wieczorem zamierzam obejrzeć film.',
              note: 'Twój zamiar: going to.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Jak wybrać między will a going to: [[will-vs-going-to]]',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I going to study tonight.',
          right: "I'm going to study tonight.",
          note: 'Przed going to zawsze stoi am, is albo are.',
        },
        {
          type: 'mistake',
          wrong: "She's going to studying.",
          right: "She's going to study.",
          note: 'Po going to stoi forma podstawowa, bez -ing.',
        },
        {
          type: 'mistake',
          wrong: 'I meet my friends tomorrow.',
          right: "I'm meeting my friends tomorrow.",
          note: 'Po polsku mówisz „jutro spotykam się”. Po angielsku plan ustalony z kimś wymaga Present Continuous, nie Present Simple.',
        },
        {
          type: 'mistake',
          wrong: 'The bus is leaving at 9 every day.',
          right: 'The bus leaves at 9 every day.',
          note: 'Stały rozkład jazdy wyrażasz przez Present Simple.',
        },
      ],
    },
  ],
};
