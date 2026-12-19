import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: offers with
// some, any meaning „dowolny”, no and none.

export const someAndAny: Lesson<TopicId> = {
  review: 'checked',
  related: ['countable-and-uncountable', 'much-many-few-little', 'something-anything-nothing'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**some** i **any** znaczą „trochę, kilka, jakieś”, gdy nie mówisz dokładnie ile. **some** stoi zwykle w zdaniach twierdzących, a **any** w pytaniach i przeczeniach. Oba łączą się z liczbą mnogą i z rzeczownikami niepoliczalnymi.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I bought some apples.', pl: 'Kupiłem trochę jabłek.' },
            { en: 'There is some milk in the fridge.', pl: 'W lodówce jest trochę mleka.' },
            { en: 'Do you have any questions?', pl: 'Czy macie jakieś pytania?' },
            { en: "We don't have any bread.", pl: 'Nie mamy chleba.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Zdanie', 'Słowo', 'Przykład'],
          rows: [
            ['twierdzące', 'some', 'I have some time.'],
            ['pytanie', 'any', 'Have you got any time?'],
            ['przeczenie z not', 'any', "I don't have any time."],
            ['przeczenie bez not', 'no', 'I have no time.'],
          ],
        },
        {
          type: 'tip',
          text: 'Z jedną policzalną rzeczą nie używasz some ani any, tylko ==a== albo ==an==: ==Have you got a pen?==',
        },
      ],
    },
    {
      title: 'some w pytaniach',
      blocks: [
        {
          type: 'text',
          text: 'W pytaniach, które są **propozycją** albo **prośbą**, mówisz **some**, bo spodziewasz się odpowiedzi „tak”.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Would you like some tea?',
              pl: 'Napijesz się herbaty?',
              note: 'Propozycja.',
            },
            {
              en: 'Can I have some water, please?',
              pl: 'Mogę prosić trochę wody?',
              note: 'Prośba.',
            },
            { en: 'Do you want some cake?', pl: 'Chcesz ciasta?' },
          ],
        },
      ],
    },
    {
      title: 'any znaczy „dowolny”',
      blocks: [
        {
          type: 'text',
          text: 'W zdaniu twierdzącym **any** znaczy „jakikolwiek, obojętnie który”. Wtedy może stać także przed jedną policzalną rzeczą.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Take any seat you like.', pl: 'Usiądź, gdzie chcesz.' },
            { en: 'Any bus goes to the centre.', pl: 'Każdy autobus jedzie do centrum.' },
            {
              en: 'Call me any time.',
              pl: 'Dzwoń do mnie o dowolnej porze.',
            },
          ],
        },
      ],
    },
    {
      title: 'no i none',
      blocks: [
        {
          type: 'text',
          text: '**no** stoi przed rzeczownikiem i znaczy to samo co **not any**, ale mocniej. **none** stoi **bez rzeczownika** albo przed **of**. Czasownik w zdaniu z no albo none jest twierdzący, bo przeczenie jest już w tym słowie.',
        },
        {
          type: 'list',
          items: [
            "There are **no** chairs. = There **aren't any** chairs.",
            'How many chairs are there? **None.**',
            '**None of** my friends came.',
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I have no idea.', pl: 'Nie mam pojęcia.' },
            { en: 'There was no time to talk.', pl: 'Nie było czasu na rozmowę.' },
            {
              en: '"Any milk?" "Sorry, there\'s none left."',
              pl: '– Jest mleko? – Niestety, nic nie zostało.',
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
          wrong: "I don't have no money.",
          right: "I don't have any money.",
          note: 'Po angielsku przeczenie jest w zdaniu tylko raz: not any albo samo no.',
        },
        {
          type: 'mistake',
          wrong: 'Do you have some brothers?',
          right: 'Do you have any brothers?',
          note: 'W zwykłym pytaniu mówisz any. Some tylko w propozycjach i prośbach.',
        },
        {
          type: 'mistake',
          wrong: 'Have you got any pen?',
          right: 'Have you got a pen?',
          note: 'Z jedną policzalną rzeczą w pytaniu stoi a albo an.',
        },
        {
          type: 'mistake',
          wrong: 'None students came.',
          right: 'No students came.',
          note: 'Przed rzeczownikiem stoi no. None stoi samo albo przed of: none of the students.',
        },
      ],
    },
  ],
};
