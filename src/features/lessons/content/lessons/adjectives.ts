import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: place,
// after be and look, order of several, bored or boring, very or absolutely (good, excellent).

export const adjectives: Lesson<TopicId> = {
  review: 'checked',
  related: ['comparatives-and-superlatives', 'adverbs', 'too-enough-so-such'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Przymiotnik po angielsku ma **jedną formę**: nie zmienia się przez rodzaj ani liczbę. Stoi **przed rzeczownikiem** albo **po be** i czasownikach typu look, feel, seem.',
        },
        {
          type: 'examples',
          items: [
            { en: 'She has a new car.', pl: 'Ona ma nowy samochód.' },
            { en: 'They have new cars.', pl: 'Oni mają nowe samochody.' },
            { en: 'The soup is hot.', pl: 'Zupa jest gorąca.' },
            { en: 'You look tired.', pl: 'Wyglądasz na zmęczonego.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Przed rzeczownikiem',
          parts: ['(a / the)', 'przymiotnik', 'rzeczownik'],
        },
        {
          type: 'formula',
          label: 'Po czasowniku',
          parts: ['be / look / feel / seem', 'przymiotnik'],
        },
        {
          type: 'examples',
          items: [
            { en: 'It was a long day.', pl: 'To był długi dzień.' },
            { en: 'This cake smells good.', pl: 'To ciasto ładnie pachnie.' },
            { en: 'I feel happy today.', pl: 'Czuję się dziś szczęśliwy.' },
          ],
        },
        {
          type: 'tip',
          text: 'Po look, feel, smell, taste, sound stoi **przymiotnik**, nie przysłówek: ==It sounds great.==, nie ==greatly==. Patrz [[adverbs]].',
        },
      ],
    },
    {
      title: 'Kilka przymiotników',
      blocks: [
        {
          type: 'text',
          text: 'Gdy przed rzeczownikiem stoi kilka przymiotników, najpierw jest **opinia**, potem **fakty** w stałej kolejności. Zwykle wystarczą dwa albo trzy.',
        },
        {
          type: 'table',
          header: ['Kolejność', 'Przykład'],
          rows: [
            ['1. opinia', 'nice, ugly, lovely'],
            ['2. rozmiar', 'big, small, long'],
            ['3. wiek', 'old, new, young'],
            ['4. kształt', 'round, square'],
            ['5. kolor', 'red, black'],
            ['6. pochodzenie', 'Polish, Italian'],
            ['7. materiał', 'wooden, cotton'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'a beautiful old house', pl: 'piękny stary dom' },
            { en: 'a small black dog', pl: 'mały czarny pies' },
            { en: 'a lovely Italian restaurant', pl: 'urocza włoska restauracja' },
          ],
        },
      ],
    },
    {
      title: 'bored czy boring?',
      blocks: [
        {
          type: 'text',
          text: 'Przymiotnik na **-ed** mówi, jak **ktoś się czuje**. Przymiotnik na **-ing** mówi, jaka **jest rzecz albo osoba**, która to uczucie wywołuje.',
        },
        {
          type: 'table',
          header: ['-ed (czuję)', '-ing (jest)'],
          rows: [
            ['bored (znudzony)', 'boring (nudny)'],
            ['interested', 'interesting'],
            ['tired (zmęczony)', 'tiring (męczący)'],
            ['surprised', 'surprising'],
            ['excited', 'exciting'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I am bored.', pl: 'Nudzę się.' },
            { en: 'This film is boring.', pl: 'Ten film jest nudny.' },
            { en: "I'm interested in history.", pl: 'Interesuję się historią.' },
            { en: 'The trip was very tiring.', pl: 'Wycieczka była bardzo męcząca.' },
          ],
        },
      ],
    },
    {
      title: 'very czy absolutely?',
      blocks: [
        {
          type: 'text',
          text: 'Zwykłe przymiotniki (good, bad, cold) wzmacniasz słowem **very**. Mocne przymiotniki już znaczą „bardzo”, więc z nimi mówisz **absolutely** albo **really**, nigdy very.',
        },
        {
          type: 'table',
          header: ['very + zwykły', 'absolutely + mocny'],
          rows: [
            ['very good', 'absolutely excellent'],
            ['very bad', 'absolutely terrible'],
            ['very cold', 'absolutely freezing'],
            ['very tired', 'absolutely exhausted'],
            ['very big', 'absolutely huge'],
          ],
        },
        {
          type: 'tip',
          text: '**really** pasuje do obu: ==really good== i ==really excellent==.',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'They are news cars.',
          right: 'They are new cars.',
          note: 'Przymiotnik nie ma liczby mnogiej.',
        },
        {
          type: 'mistake',
          wrong: 'I am boring in this lesson.',
          right: 'I am bored in this lesson.',
          note: 'Jak się czujesz, to -ed. I am boring znaczy „jestem nudny”.',
        },
        {
          type: 'mistake',
          wrong: 'The food was very delicious.',
          right: 'The food was absolutely delicious.',
          note: 'Delicious już znaczy „bardzo smaczny”, więc nie stoi z very.',
        },
        {
          type: 'mistake',
          wrong: 'a car red',
          right: 'a red car',
          note: 'Przymiotnik stoi przed rzeczownikiem, nie po nim.',
        },
      ],
    },
  ],
};
