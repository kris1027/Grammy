import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: subject
// always needed, SVO, place before time, two objects (give me it / give it to me).

export const wordOrder: Lesson<TopicId> = {
  review: 'checked',
  related: ['questions', 'adverb-position', 'personal-and-possessive-pronouns'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Po polsku możesz przestawiać słowa, bo końcówki mówią, kto co robi. Po angielsku **kolejność słów** niesie to znaczenie, więc jest prawie stała: ==kto, co robi, co==, a potem gdzie i kiedy.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Tom loves Anna.', pl: 'Tom kocha Annę.' },
            {
              en: 'Anna loves Tom.',
              pl: 'Anna kocha Toma.',
              note: 'Inna kolejność, inne znaczenie.',
            },
            {
              en: 'I play football in the park on Sundays.',
              pl: 'W niedziele gram w piłkę w parku.',
            },
            { en: 'It is cold today.', pl: 'Dzisiaj jest zimno.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Zdanie oznajmujące',
          parts: ['podmiot', 'czasownik', 'dopełnienie', 'miejsce', 'czas'],
        },
        {
          type: 'table',
          header: ['Część', 'Przykład'],
          rows: [
            ['Kto? (podmiot)', 'My sister'],
            ['Co robi? (czasownik)', 'bought'],
            ['Co? (dopełnienie)', 'a new phone'],
            ['Gdzie?', 'in town'],
            ['Kiedy?', 'yesterday'],
          ],
        },
        {
          type: 'tip',
          text: 'Czasownik i dopełnienie stoją **razem**. Nie wstawiasz między nie słów typu very much ani often: ==I like coffee very much==.',
        },
      ],
    },
    {
      title: 'Podmiot jest zawsze',
      blocks: [
        {
          type: 'text',
          text: 'Po polsku mówisz „Jestem zmęczony” albo „Pada”. Po angielsku zdanie **zawsze** ma podmiot. Gdy nie ma kogo wstawić, przy pogodzie, czasie i odległości mówisz **it**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I am tired.', pl: 'Jestem zmęczony.' },
            { en: 'It is raining.', pl: 'Pada deszcz.' },
            { en: "It is ten o'clock.", pl: 'Jest dziesiąta.' },
            { en: 'It is far from here.', pl: 'To daleko stąd.' },
            { en: 'She works in a bank.', pl: 'Pracuje w banku.' },
          ],
        },
      ],
    },
    {
      title: 'Miejsce przed czasem',
      blocks: [
        {
          type: 'text',
          text: 'Na końcu zdania najpierw mówisz **gdzie**, a potem **kiedy**. Słowo o czasie możesz też postawić na samym początku zdania.',
        },
        {
          type: 'examples',
          items: [
            { en: 'We met at the station at six.', pl: 'Spotkaliśmy się na dworcu o szóstej.' },
            {
              en: 'She goes to work by bus every day.',
              pl: 'Codziennie jeździ do pracy autobusem.',
            },
            { en: 'Last year we went to Spain.', pl: 'W zeszłym roku pojechaliśmy do Hiszpanii.' },
          ],
        },
      ],
    },
    {
      title: 'Dwa dopełnienia',
      blocks: [
        {
          type: 'text',
          text: 'Przy give, send, show, buy i podobnych są dwa sposoby: **osoba, potem rzecz** albo **rzecz, potem to i osoba** (przy buy i make: for). Gdy rzecz to zaimek (it, them), wybierz drugi sposób.',
        },
        {
          type: 'table',
          header: ['Osoba, potem rzecz', 'Rzecz, potem to i osoba'],
          rows: [
            ['Give me the book.', 'Give the book to me.'],
            ['She sent Tom a card.', 'She sent a card to Tom.'],
            ['I bought my mum flowers.', 'I bought flowers for my mum.'],
          ],
        },
        {
          type: 'tip',
          text: 'Z it i them mówisz ==Give it to me==, a nie Give me it.',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Is raining.',
          right: 'It is raining.',
          note: 'Zdanie zawsze ma podmiot, tu it.',
        },
        {
          type: 'mistake',
          wrong: 'I like very much coffee.',
          right: 'I like coffee very much.',
          note: 'Nic nie stoi między czasownikiem a dopełnieniem.',
        },
        {
          type: 'mistake',
          wrong: 'We go every Sunday to church.',
          right: 'We go to church every Sunday.',
          note: 'Najpierw gdzie, potem kiedy.',
        },
        {
          type: 'mistake',
          wrong: 'Can you give me it?',
          right: 'Can you give it to me?',
          note: 'Gdy rzecz to it albo them, mówisz to me.',
        },
      ],
    },
  ],
};
