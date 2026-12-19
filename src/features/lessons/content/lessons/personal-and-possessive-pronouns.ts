import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: subject,
// object, my or mine, it for things, its or it's.

export const personalAndPossessivePronouns: Lesson<TopicId> = {
  review: 'checked',
  related: ['possessive-s-and-of', 'reflexive-pronouns', 'this-that-these-those'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Każda osoba ma po angielsku **cztery formy**: **I** (kto robi), **me** (kogo, komu), **my** (czyj, przed rzeczownikiem) i **mine** (czyj, bez rzeczownika). Po polsku często pomijasz „ja” albo „on”, po angielsku zaimek przed czasownikiem musi stać zawsze.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I love her.', pl: 'Kocham ją.' },
            { en: 'She loves me.', pl: 'Ona mnie kocha.' },
            { en: 'This is my bike.', pl: 'To jest mój rower.' },
            { en: 'This bike is mine.', pl: 'Ten rower jest mój.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Kto?', 'Kogo?', 'Czyj + rzecz.', 'Czyj sam'],
          rows: [
            ['I', 'me', 'my', 'mine'],
            ['you', 'you', 'your', 'yours'],
            ['he', 'him', 'his', 'his'],
            ['she', 'her', 'her', 'hers'],
            ['it', 'it', 'its', '–'],
            ['we', 'us', 'our', 'ours'],
            ['they', 'them', 'their', 'theirs'],
          ],
        },
        {
          type: 'tip',
          text: '**you** znaczy i „ty”, i „wy”. Forma się nie zmienia: ==you are== mówisz do jednej osoby i do kilku.',
        },
      ],
    },
    {
      title: 'I czy me?',
      blocks: [
        {
          type: 'text',
          text: '**I, he, she, we, they** stoją **przed czasownikiem**, bo to one coś robią. **me, him, her, us, them** stoją **po czasowniku** albo **po przyimku** (with, for, to, about). Także w krótkiej odpowiedzi mówisz formę z drugiej kolumny.',
        },
        {
          type: 'examples',
          items: [
            { en: 'We know them well.', pl: 'Dobrze ich znamy.' },
            { en: 'Can you help us?', pl: 'Możesz nam pomóc?' },
            { en: 'This present is for him.', pl: 'Ten prezent jest dla niego.' },
            { en: '"Who is it?" "It\'s me."', pl: '– Kto tam? – To ja.' },
            { en: '"I\'m hungry." "Me too."', pl: '– Jestem głodny. – Ja też.' },
          ],
        },
      ],
    },
    {
      title: 'my czy mine?',
      blocks: [
        {
          type: 'text',
          text: '**my, your, his, her, its, our, their** zawsze stoją **przed rzeczownikiem**. **mine, yours, his, hers, ours, theirs** stoją **same**, zamiast rzeczownika. Przed żadną z tych form nie stawiasz the.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Is this your phone?', pl: 'Czy to twój telefon?' },
            { en: "No, it isn't mine. It's hers.", pl: 'Nie, nie mój. Jej.' },
            { en: 'Their house is bigger than ours.', pl: 'Ich dom jest większy niż nasz.' },
            { en: 'He is a friend of mine.', pl: 'To mój kolega.', note: 'Jeden z moich kolegów.' },
          ],
        },
        {
          type: 'tip',
          text: 'Polskie „swój” nie ma jednej formy. Mówisz o tej osobie, która robi: ==She took her bag.== (Wzięła swoją torbę), ==They sold their car.== (Sprzedali swój samochód).',
        },
      ],
    },
    {
      title: "it dla rzeczy: its czy it's?",
      blocks: [
        {
          type: 'text',
          text: "O rzeczach i zwierzętach mówisz **it**, nawet gdy po polsku są „on” albo „ona”. **it** stoi też w zdaniach o pogodzie, czasie i odległości, gdzie po polsku nie ma podmiotu. **its** znaczy „jego, jej” (czyj), a **it's** to skrót od **it is** albo **it has**.",
        },
        {
          type: 'examples',
          items: [
            { en: 'I like this table. It is old.', pl: 'Lubię ten stół. Jest stary.' },
            { en: "It's raining.", pl: 'Pada deszcz.' },
            { en: "It's ten o'clock.", pl: 'Jest dziesiąta.' },
            { en: 'The dog is eating its food.', pl: 'Pies je swoje jedzenie.' },
            { en: "It's been a long day.", pl: 'To był długi dzień.', note: "It's = it has." },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Am tired.',
          right: "I'm tired.",
          note: 'Po angielsku zaimek przed czasownikiem musi stać, nawet gdy po polsku go pomijasz.',
        },
        {
          type: 'mistake',
          wrong: 'Is cold today.',
          right: "It's cold today.",
          note: 'Pogoda, czas i odległość mają podmiot it.',
        },
        {
          type: 'mistake',
          wrong: 'Me and my sister live in Gdańsk.',
          right: 'My sister and I live in Gdańsk.',
          note: 'Przed czasownikiem stoi I, nie me. Z grzeczności siebie stawiasz na końcu.',
        },
        {
          type: 'mistake',
          wrong: "The company changed it's name.",
          right: 'The company changed its name.',
          note: "Czyj? to its, bez apostrofu. It's to zawsze it is albo it has.",
        },
        {
          type: 'mistake',
          wrong: 'This book is my.',
          right: 'This book is mine.',
          note: 'Bez rzeczownika po słowie mówisz mine, yours, hers.',
        },
      ],
    },
  ],
};
