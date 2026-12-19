import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: days,
// months, nationalities and I with capitals, no comma before that, apostrophe, quotation
// marks.

export const punctuationAndCapitals: Lesson<TopicId> = {
  review: 'checked',
  related: ['possessive-s-and-of', 'relative-clauses', 'linking-words'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Angielski pisze wielką literą więcej słów niż polski: **dni, miesiące, narodowości, języki** i słowo **I**. Przecinków jest za to mniej, bo przed **that** nie stawiasz przecinka.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I speak Polish and English.', pl: 'Mówię po polsku i po angielsku.' },
            { en: 'See you on Monday.', pl: 'Do zobaczenia w poniedziałek.' },
            { en: "I think that he's right.", pl: 'Myślę, że on ma rację.' },
            { en: "It's Tom's car.", pl: 'To samochód Toma.' },
          ],
        },
      ],
    },
    {
      title: 'Wielkie litery',
      blocks: [
        {
          type: 'table',
          header: ['Po polsku', 'Po angielsku'],
          rows: [
            ['poniedziałek', 'Monday'],
            ['maj', 'May'],
            ['polski, Polak', 'Polish, a Pole'],
            ['język angielski', 'English'],
            ['ja', 'I'],
            ['Boże Narodzenie', 'Christmas'],
          ],
        },
        {
          type: 'text',
          text: 'Wielką literą piszesz też **Mr, Mrs, Ms** przed nazwiskiem i ważne słowa w tytułach książek i filmów (The Lord of the Rings).',
        },
        {
          type: 'tip',
          text: 'Pory roku piszesz małą literą, tak jak po polsku: ==spring, summer==.',
        },
      ],
    },
    {
      title: 'Przecinki',
      blocks: [
        {
          type: 'text',
          text: 'Po polsku przecinek stoi przed każdym „że”, „który” i „czy”. Po angielsku **nie** stawiasz go przed **that**, **if** i przed **who** lub **which**, gdy mówią, o kogo chodzi.',
        },
        {
          type: 'table',
          header: ['Po polsku', 'Po angielsku'],
          rows: [
            ['Wiem, że to prawda.', "I know that it's true."],
            ['Pan, który dzwonił…', 'The man who called…'],
            ['Nie wiem, czy przyjdzie.', "I don't know if he'll come."],
          ],
        },
        {
          type: 'text',
          text: 'Przecinek stawiasz po zdaniu z **if** lub **when** na początku, w wyliczeniach i wokół dodatkowej informacji z **who** lub **which** (więcej w [[relative-clauses]]).',
        },
        {
          type: 'examples',
          items: [
            { en: "If it rains, we'll stay home.", pl: 'Jeśli będzie padać, zostaniemy w domu.' },
            { en: "We'll stay home if it rains.", pl: 'Zostaniemy w domu, jeśli będzie padać.' },
            {
              en: 'My sister, who lives in Kraków, is a doctor.',
              pl: 'Moja siostra, która mieszka w Krakowie, jest lekarką.',
            },
          ],
        },
      ],
    },
    {
      title: 'Apostrof',
      blocks: [
        {
          type: 'text',
          text: "Apostrof ma dwie role. Zastępuje brakujące litery w skrótach (**don't, it's**) i pokazuje, czyje coś jest (**Tom's**).",
        },
        {
          type: 'table',
          header: ['Zapis', 'Znaczy'],
          rows: [
            ["it's", 'it is albo it has'],
            ['its', 'jego, jej (o rzeczy)'],
            ["who's", 'who is albo who has'],
            ['whose', 'czyj'],
            ["Tom's", 'Toma'],
            ["my parents' house", 'dom moich rodziców'],
          ],
        },
        {
          type: 'tip',
          text: "Zwykła liczba mnoga nie ma apostrofu: ==apples==, nie apple's. Więcej o 's w [[possessive-s-and-of]].",
        },
      ],
    },
    {
      title: 'Cudzysłów',
      blocks: [
        {
          type: 'text',
          text: 'Angielski cudzysłów ma oba znaki u góry: **"Hello"** albo **‘Hello’**. Przed cytatem stawiasz przecinek, a nie dwukropek, a kropka i znak zapytania zostają w środku cudzysłowu.',
        },
        {
          type: 'examples',
          items: [
            { en: 'He said, "I\'m tired."', pl: 'Powiedział: „Jestem zmęczony”.' },
            { en: 'She asked, "Where are you?"', pl: 'Zapytała: „Gdzie jesteś?”.' },
            { en: 'The word "cool" is informal.', pl: 'Słowo „cool” jest potoczne.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "I think, that you're right.",
          right: "I think that you're right.",
          note: 'Przed that nie ma przecinka.',
        },
        {
          type: 'mistake',
          wrong: 'My brother and i are polish.',
          right: 'My brother and I are Polish.',
          note: 'I i narodowości zawsze wielką literą.',
        },
        {
          type: 'mistake',
          wrong: 'We meet on monday in january.',
          right: 'We meet on Monday in January.',
          note: 'Dni i miesiące też wielką literą.',
        },
        {
          type: 'mistake',
          wrong: "The dog wagged it's tail.",
          right: 'The dog wagged its tail.',
          note: "it's to it is, a its to jego.",
        },
        {
          type: 'mistake',
          wrong: "I love apple's.",
          right: 'I love apples.',
          note: 'Liczba mnoga bez apostrofu.',
        },
      ],
    },
  ],
};
