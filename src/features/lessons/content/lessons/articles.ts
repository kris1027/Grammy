import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: a and an,
// the, no article, general or specific, names of places. It also keeps all 7 block types,
// which content.test.ts checks across this lesson and Present Simple.

export const articles: Lesson<TopicId> = {
  review: 'checked',
  related: ['countable-and-uncountable', 'plural-nouns', 'some-and-any'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'W polskim nie ma przedimków, a w angielskim prawie każdy rzeczownik ma coś przed sobą. **a / an** znaczy „jakiś, jeden z wielu”, a **the** znaczy „ten konkretny, wiadomo który”. Gdy mówisz ogólnie o rzeczach w liczbie mnogiej albo niepoliczalnych, nie stawiasz przedimka wcale.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I have a dog.',
              pl: 'Mam psa.',
              note: 'Jakiegoś psa, pierwszy raz o nim mówię.',
            },
            {
              en: 'The dog is in the garden.',
              pl: 'Pies jest w ogrodzie.',
              note: 'Ten pies, o którym już wiemy.',
            },
            { en: 'Dogs are friendly.', pl: 'Psy są przyjazne.', note: 'Psy w ogóle.' },
            { en: 'She is an engineer.', pl: 'Ona jest inżynierką.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Jedna rzecz',
          parts: ['a / an', '+ rzeczownik policzalny w liczbie pojedynczej'],
        },
        {
          type: 'table',
          header: ['Przedimek', 'Z czym', 'Przykład'],
          rows: [
            ['a / an', 'jedna rzecz, policzalna', 'a car, an egg'],
            ['the', 'każdy rzeczownik', 'the car, the cars'],
            ['bez', 'liczba mnoga, ogólnie', 'cars, water'],
          ],
        },
        {
          type: 'tip',
          text: 'O wyborze **a** albo **an** decyduje **dźwięk**, nie litera: ==an hour== (h jest nieme), ale ==a university== i ==a European== (wymawiamy „ju”).',
        },
      ],
    },
    {
      title: 'Kiedy the',
      blocks: [
        {
          type: 'list',
          items: [
            'Rzecz, o której już była mowa: I bought a car. **The** car is red.',
            'Jedyna w swoim rodzaju: **the** sun, **the** moon, **the** internet.',
            'Wiadomo z sytuacji, o którą chodzi: Close **the** door, please.',
            'Rzecz określona dalszą częścią zdania: **the** man in the red coat.',
            'Stopień najwyższy i kolejność: **the** best, **the** first.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I bought a car. The car is red.',
              pl: 'Kupiłem samochód. Ten samochód jest czerwony.',
            },
            { en: 'The sun is very hot today.', pl: 'Słońce jest dziś bardzo gorące.' },
            {
              en: 'The book on the table is mine.',
              pl: 'Książka na stole jest moja.',
              note: 'Wiadomo, którą książkę masz na myśli.',
            },
            { en: 'It was the best day of my life.', pl: 'To był najlepszy dzień mojego życia.' },
          ],
        },
      ],
    },
    {
      title: 'Bez przedimka: ogólnie czy konkretnie?',
      blocks: [
        {
          type: 'text',
          text: 'Gdy mówisz o czymś **ogólnie**, w liczbie mnogiej albo o rzeczy niepoliczalnej, przedimka nie ma. Gdy mówisz o **konkretnych** rzeczach, stawiasz **the**. Bez przedimka są też zwykle posiłki, sporty, języki i przedmioty w szkole.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I like music.',
              pl: 'Lubię muzykę.',
              note: 'Muzykę w ogóle, więc bez przedimka.',
            },
            {
              en: 'I like the music in this film.',
              pl: 'Lubię muzykę w tym filmie.',
              note: 'Konkretną muzykę, więc the.',
            },
            { en: 'Cats sleep a lot.', pl: 'Koty dużo śpią.' },
            { en: 'We have lunch at one.', pl: 'Jemy obiad o pierwszej.' },
            {
              en: 'She plays tennis and speaks French.',
              pl: 'Ona gra w tenisa i mówi po francusku.',
            },
          ],
        },
      ],
    },
    {
      title: 'Nazwy miejsc',
      blocks: [
        {
          type: 'table',
          header: ['Bez the', 'Z the'],
          rows: [
            ['większość krajów: Poland', 'nazwy z of, states: the USA'],
            ['miasta: London, Kraków', 'rzeki: the Vistula, the Thames'],
            ['jeziora: Lake Como', 'morza, oceany: the Baltic Sea'],
            ['pojedyncze góry: Mount Everest', 'pasma górskie: the Alps'],
            ['ulice: Oxford Street', 'hotele, kina: the Hilton'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'We live in Poland, near the Vistula.',
              pl: 'Mieszkamy w Polsce, niedaleko Wisły.',
            },
            { en: 'She works in the UK.', pl: 'Ona pracuje w Wielkiej Brytanii.' },
            { en: 'They went skiing in the Alps.', pl: 'Pojechali na narty w Alpy.' },
          ],
        },
        {
          type: 'tip',
          text: 'Uwaga na słowa jak ==school==, ==work==, ==home==, ==bed==: mówisz ==go to school== i ==go to bed== bez przedimka, gdy chodzi o zwykły cel tego miejsca.',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I am student.',
          right: 'I am a student.',
          note: 'Przed policzalnym rzeczownikiem w liczbie pojedynczej musi coś stać, a przed zawodem stoi a albo an.',
        },
        {
          type: 'mistake',
          wrong: 'The life is beautiful.',
          right: 'Life is beautiful.',
          note: 'Mówisz o życiu w ogóle, więc bez the.',
        },
        {
          type: 'mistake',
          wrong: 'She plays the tennis.',
          right: 'She plays tennis.',
          note: 'Przed nazwami sportów nie stawiamy przedimka.',
        },
        {
          type: 'mistake',
          wrong: 'I waited for a hour.',
          right: 'I waited for an hour.',
          note: 'W hour nie słychać h, więc zaczyna się od samogłoski i mówisz an.',
        },
      ],
    },
  ],
};
