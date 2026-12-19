import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: past, past
// perfect, would for annoyance, wish or hope.

export const wishAndIfOnly: Lesson<TopicId> = {
  review: 'checked',
  related: ['second-conditional', 'third-conditional', 'past-perfect'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**I wish** i **if only** mówią, że chciałbyś, żeby było inaczej. Po nich cofasz czas o krok: o teraźniejszości mówisz formą przeszłą, a o przeszłości Past Perfect.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I wish I had a car.', pl: 'Szkoda, że nie mam samochodu.' },
            { en: 'I wish I were taller.', pl: 'Chciałbym być wyższy.' },
            { en: 'If only I had more time!', pl: 'Gdybym tylko miał więcej czasu!' },
            { en: "I wish I hadn't said that.", pl: 'Żałuję, że to powiedziałem.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['O czym mówisz', 'Po wish i if only'],
          rows: [
            ['teraz', 'forma przeszła'],
            ['przeszłość', 'had + trzecia forma'],
            ['coś cię irytuje', 'ktoś + would + forma podstawowa'],
          ],
        },
      ],
    },
    {
      title: 'Teraz: wish + forma przeszła',
      blocks: [
        {
          type: 'table',
          header: ['Życzenie', 'Znaczenie'],
          rows: [
            ['I wish I knew.', 'szkoda, że nie wiem'],
            ['I wish I could swim.', 'szkoda, że nie umiem pływać'],
            ["I wish it wasn't so cold.", 'szkoda, że jest tak zimno'],
          ],
        },
        {
          type: 'tip',
          text: 'Tak jak w [[second-conditional]], przy I, he, she i it możesz użyć **were**: ==I wish I were rich.== Zamiast can stawiasz **could**. **If only** znaczy to samo, tylko mocniej.',
        },
      ],
    },
    {
      title: 'Przeszłość: wish + Past Perfect',
      blocks: [
        {
          type: 'text',
          text: 'Gdy żałujesz czegoś, co już się stało, po wish stoi **had** + trzecia forma. Po polsku najlepiej brzmi tu „żałuję, że…” albo „szkoda, że…”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I wish I had studied harder.', pl: 'Żałuję, że nie uczyłem się więcej.' },
            { en: 'I wish you had told me.', pl: 'Szkoda, że mi nie powiedziałeś.' },
            {
              en: "If only we hadn't missed the train!",
              pl: 'Gdybyśmy tylko nie spóźnili się na pociąg!',
            },
            {
              en: 'She wishes she had gone to the party.',
              pl: 'Żałuje, że nie poszła na imprezę.',
            },
          ],
        },
      ],
    },
    {
      title: 'wish + would: gdy coś cię irytuje',
      blocks: [
        {
          type: 'text',
          text: '**Wish** + ktoś + **would** to narzekanie: chcesz, żeby ktoś albo coś przestało albo zaczęło coś robić. Nie mówisz tak o sobie, czyli nie I wish I would.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I wish you would stop talking.', pl: 'Mógłbyś wreszcie przestać gadać.' },
            { en: 'I wish it would stop raining.', pl: 'Żeby wreszcie przestało padać.' },
            { en: 'I wish he would call me.', pl: 'Chciałabym, żeby wreszcie zadzwonił.' },
            {
              en: "I wish you wouldn't leave your socks everywhere.",
              pl: 'Mógłbyś nie zostawiać wszędzie skarpetek.',
            },
          ],
        },
      ],
    },
    {
      title: 'wish czy hope?',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Znaczenie'],
          rows: [
            ['hope + Present Simple albo will', 'realna nadzieja'],
            ['wish + forma przeszła', 'nierealne życzenie'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I hope you pass the exam.', pl: 'Mam nadzieję, że zdasz egzamin.' },
            {
              en: "I hope it doesn't rain tomorrow.",
              pl: 'Mam nadzieję, że jutro nie będzie padać.',
            },
            { en: 'I hope you will like it.', pl: 'Mam nadzieję, że ci się spodoba.' },
            { en: 'I wish I could help you.', pl: 'Szkoda, że nie mogę ci pomóc.' },
          ],
        },
        {
          type: 'tip',
          text: 'Wyjątek: życzenia typu „powodzenia” to **wish** + osoba + rzeczownik: ==I wish you luck.== ==We wish you a merry Christmas.==',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I wish I have a car.',
          right: 'I wish I had a car.',
          note: 'O teraźniejszości po wish mówisz formą przeszłą.',
        },
        {
          type: 'mistake',
          wrong: "I wish I didn't say that yesterday.",
          right: "I wish I hadn't said that yesterday.",
          note: 'Żal o przeszłość to Past Perfect.',
        },
        {
          type: 'mistake',
          wrong: 'I wish you pass the exam.',
          right: 'I hope you pass the exam.',
          note: 'Realna nadzieja to hope, nie wish.',
        },
        {
          type: 'mistake',
          wrong: 'I wish I would be rich.',
          right: 'I wish I were rich.',
          note: 'Wish + would nie pasuje do ciebie samego.',
        },
      ],
    },
  ],
};
