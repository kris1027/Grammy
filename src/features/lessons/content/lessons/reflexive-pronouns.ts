import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: verbs with
// no reflexive (wash, meet, feel), by myself, each other.

export const reflexivePronouns: Lesson<TopicId> = {
  review: 'checked',
  related: ['personal-and-possessive-pronouns', 'phrasal-verbs'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**myself, yourself, himself** i reszta znaczą „siebie, sobie, się”, gdy ktoś robi coś **samemu sobie**. Wiele polskich czasowników z „się” nie ma po angielsku takiego słowa wcale: ==I wash==, ==we meet==, ==I feel==.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I cut myself.', pl: 'Skaleczyłem się.' },
            { en: 'She looked at herself in the mirror.', pl: 'Spojrzała na siebie w lustrze.' },
            { en: 'We met at the station.', pl: 'Spotkaliśmy się na dworcu.' },
            { en: 'I feel tired.', pl: 'Czuję się zmęczony.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Osoba', 'Forma'],
          rows: [
            ['I', 'myself'],
            ['you (ty)', 'yourself'],
            ['he', 'himself'],
            ['she', 'herself'],
            ['it', 'itself'],
            ['we', 'ourselves'],
            ['you (wy)', 'yourselves'],
            ['they', 'themselves'],
          ],
        },
        {
          type: 'tip',
          text: 'W liczbie pojedynczej końcówka to **-self**, w mnogiej **-selves**.',
        },
      ],
    },
    {
      title: 'Kiedy mówisz myself',
      blocks: [
        {
          type: 'text',
          text: 'Gdy ta sama osoba robi i dostaje (==hurt yourself==, ==enjoy yourselves==). Także dla nacisku, że ktoś zrobił coś **sam**, bez pomocy: wtedy myself stoi zwykle na końcu.',
        },
        {
          type: 'examples',
          items: [
            { en: "Be careful! Don't hurt yourself.", pl: 'Uważaj! Nie zrób sobie krzywdy.' },
            { en: 'Enjoy yourselves!', pl: 'Bawcie się dobrze!' },
            { en: 'Help yourself to some cake.', pl: 'Częstuj się ciastem.' },
            { en: 'He talks to himself.', pl: 'On mówi do siebie.' },
            { en: 'I painted the room myself.', pl: 'Sam pomalowałem pokój.' },
          ],
        },
      ],
    },
    {
      title: '„się” bez myself',
      blocks: [
        {
          type: 'text',
          text: 'Te czasowniki mają po polsku „się”, a po angielsku **nic**. Mówisz tylko czasownik, a przy ubieraniu, myciu i ślubie często **get + forma -ed**.',
        },
        {
          type: 'table',
          header: ['Po polsku', 'Po angielsku'],
          rows: [
            ['myć się', 'wash'],
            ['spotkać się', 'meet'],
            ['czuć się', 'feel'],
            ['relaksować się', 'relax'],
            ['martwić się', 'worry'],
            ['skupić się', 'concentrate'],
            ['ubrać się', 'get dressed'],
            ['ożenić się, wyjść za mąż', 'get married'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I usually shower in the morning.', pl: 'Zwykle biorę prysznic rano.' },
            { en: "Don't worry.", pl: 'Nie martw się.' },
            { en: 'Get dressed, we are late!', pl: 'Ubierz się, jesteśmy spóźnieni!' },
          ],
        },
      ],
    },
    {
      title: 'by myself i each other',
      blocks: [
        {
          type: 'text',
          text: '**by myself** znaczy „sam, w pojedynkę”. **each other** znaczy „nawzajem, siebie nawzajem”: dwie osoby robią coś **jedna drugiej**. **themselves** znaczy, że każdy robi coś sobie.',
        },
        {
          type: 'examples',
          items: [
            { en: 'She lives by herself.', pl: 'Ona mieszka sama.' },
            { en: 'I did it all by myself.', pl: 'Zrobiłem to zupełnie sam.' },
            {
              en: 'Anna and Tom love each other.',
              pl: 'Anna i Tom się kochają.',
              note: 'Ona jego, on ją.',
            },
            {
              en: 'They looked at themselves.',
              pl: 'Patrzyli na siebie.',
              note: 'Każdy na siebie, np. w lustrze.',
            },
            { en: 'We write to each other every week.', pl: 'Piszemy do siebie co tydzień.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I feel myself good.',
          right: 'I feel good.',
          note: 'Feel nie ma po angielsku słowa „się”.',
        },
        {
          type: 'mistake',
          wrong: 'We met ourselves at eight.',
          right: 'We met at eight.',
          note: 'Meet znaczy już „spotkać się”.',
        },
        {
          type: 'mistake',
          wrong: 'Anna and Tom love themselves.',
          right: 'Anna and Tom love each other.',
          note: 'Nawzajem to each other. Themselves znaczy, że każde kocha samo siebie.',
        },
        {
          type: 'mistake',
          wrong: 'I can relax myself here.',
          right: 'I can relax here.',
          note: 'Relax, worry i concentrate stoją bez myself.',
        },
      ],
    },
  ],
};
