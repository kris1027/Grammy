import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: cardinal
// and ordinal, years, half past, decimal point and comma, hundred without -s.

export const numbersDatesAndTime: Lesson<TopicId> = {
  review: 'checked',
  related: ['prepositions-of-time', 'punctuation-and-capitals'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Liczby czytasz prawie jak po polsku, ale uważaj na trzy rzeczy. W dacie mówisz liczbę **porządkową** (the fifth), w ułamku stawiasz **kropkę** (2.5), a **hundred** po liczbie nie ma -s.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'm twenty-five.", pl: 'Mam dwadzieścia pięć lat.' },
            { en: 'Today is the third of May.', pl: 'Dziś jest trzeci maja.' },
            {
              en: 'She was born in 1998.',
              pl: 'Urodziła się w 1998 roku.',
              note: 'Czytasz: nineteen ninety-eight.',
            },
            { en: "It's half past seven.", pl: 'Jest wpół do ósmej.' },
            {
              en: 'It costs £2.50.',
              pl: 'To kosztuje 2,50 funta.',
              note: 'Czytasz: two pounds fifty.',
            },
          ],
        },
      ],
    },
    {
      title: 'Liczby i liczby porządkowe',
      blocks: [
        {
          type: 'text',
          text: 'Liczbę porządkową (pierwszy, drugi) zwykle tworzysz końcówką **-th**. Wyjątki to **first, second, third** i liczby, które się na nie kończą (twenty-first).',
        },
        {
          type: 'table',
          header: ['Liczba', 'Porządkowa'],
          rows: [
            ['1 one', '1st first'],
            ['2 two', '2nd second'],
            ['3 three', '3rd third'],
            ['4 four', '4th fourth'],
            ['5 five', '5th fifth'],
            ['8 eight', '8th eighth'],
            ['9 nine', '9th ninth'],
            ['12 twelve', '12th twelfth'],
            ['20 twenty', '20th twentieth'],
            ['21 twenty-one', '21st twenty-first'],
          ],
        },
        {
          type: 'tip',
          text: 'Liczby od 21 do 99 piszesz z łącznikiem: ==forty-two==. Słuchaj akcentu: thir**teen** (13) ma go na końcu, **thir**ty (30) na początku.',
        },
      ],
    },
    {
      title: 'Duże liczby i ułamki',
      blocks: [
        {
          type: 'text',
          text: '**hundred, thousand, million** po liczbie nie mają -s: ==three hundred==. Z -s i z **of** mówisz tylko o dużej, niepoliczonej ilości: hundreds of people. Po hundred Brytyjczycy dodają **and**.',
        },
        {
          type: 'table',
          header: ['Zapis', 'Czytasz'],
          rows: [
            ['105', 'a hundred and five'],
            ['300', 'three hundred'],
            ['2,500', 'two thousand five hundred'],
            ['1,000,000', 'a million'],
            ['2.5', 'two point five'],
            ['0.75', 'nought point seven five'],
            ['£3.50', 'three pounds fifty'],
          ],
        },
        {
          type: 'tip',
          text: 'Odwrotnie niż po polsku: **kropka** oddziela ułamek (2.5), a **przecinek** tysiące (2,500). Cyfry po kropce czytasz po jednej: point seven five.',
        },
      ],
    },
    {
      title: 'Daty i lata',
      blocks: [
        {
          type: 'text',
          text: 'Mówisz **the fifth of May** albo **May the fifth**. Piszesz krócej: **5 May** w Wielkiej Brytanii, **May 5** w USA. Lata czytasz zwykle po dwie cyfry.',
        },
        {
          type: 'table',
          header: ['Rok', 'Czytasz'],
          rows: [
            ['1998', 'nineteen ninety-eight'],
            ['1900', 'nineteen hundred'],
            ['2005', 'two thousand and five'],
            ['2024', 'twenty twenty-four'],
          ],
        },
        {
          type: 'tip',
          text: 'Zapis 05/06 to w Wielkiej Brytanii 5 czerwca, a w USA 6 maja. Gdy to ważne, pisz miesiąc słowem. Przyimki przy datach znajdziesz w [[prepositions-of-time]].',
        },
      ],
    },
    {
      title: 'Godziny',
      blocks: [
        {
          type: 'text',
          text: 'Do 30 minut mówisz **past** (po), potem **to** (za). Anglik liczy od pełnej godziny, więc 7:30 to **half past seven**, choć po polsku to wpół do ósmej.',
        },
        {
          type: 'table',
          header: ['Godzina', 'Po angielsku'],
          rows: [
            ['7:00', "seven o'clock"],
            ['7:10', 'ten past seven'],
            ['7:15', 'a quarter past seven'],
            ['7:30', 'half past seven'],
            ['7:45', 'a quarter to eight'],
            ['7:50', 'ten to eight'],
          ],
        },
        {
          type: 'tip',
          text: 'Możesz też podać same liczby: ==seven thirty==. Zegar 24 godzinny widzisz w rozkładach, ale mówisz raczej **3 pm** (15:00) i **9 am** (9:00).',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'There were three hundreds people.',
          right: 'There were three hundred people.',
          note: 'Po liczbie hundred nie ma -s.',
        },
        {
          type: 'mistake',
          wrong: "It's half past eight.",
          right: "It's half past seven.",
          note: 'Gdy chcesz powiedzieć 7:30 (wpół do ósmej).',
        },
        {
          type: 'mistake',
          wrong: 'The result is 2,5.',
          right: 'The result is 2.5.',
          note: 'W ułamkach kropka, czytasz two point five.',
        },
        {
          type: 'mistake',
          wrong: 'My birthday is on the five of May.',
          right: 'My birthday is on the fifth of May.',
          note: 'W dacie liczba porządkowa.',
        },
      ],
    },
  ],
};
