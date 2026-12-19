import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: all forms
// with past and future, there is or it is.

export const thereIsThereAre: Lesson<TopicId> = {
  review: 'checked',
  related: ['some-and-any', 'countable-and-uncountable', 'word-order'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**there is** i **there are** mówią, że coś gdzieś **jest** albo **istnieje**. Po polsku zaczynasz od miejsca („Na stole jest…”), a po angielsku od ==there is==, a miejsce stoi na końcu.',
        },
        {
          type: 'examples',
          items: [
            { en: 'There is a cat in the garden.', pl: 'W ogrodzie jest kot.' },
            { en: 'There are two banks in this street.', pl: 'Na tej ulicy są dwa banki.' },
            { en: 'Is there a shop near here?', pl: 'Czy jest tu w pobliżu sklep?' },
            { en: "There isn't any milk.", pl: 'Nie ma mleka.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'text',
          text: '**is** stoi przed jedną rzeczą i przed rzeczownikiem niepoliczalnym, **are** przed liczbą mnogą. Liczy się to, co stoi **zaraz po** czasowniku.',
        },
        {
          type: 'table',
          header: ['Forma', 'Jedna rzecz', 'Wiele rzeczy'],
          rows: [
            ['Zdanie', 'There is a bus.', 'There are buses.'],
            ['Przeczenie', "There isn't a bus.", "There aren't any buses."],
            ['Pytanie', 'Is there a bus?', 'Are there any buses?'],
            ['Krótka odpowiedź', 'Yes, there is.', "No, there aren't."],
          ],
        },
        {
          type: 'tip',
          text: "W mowie ==there is== skracasz do **there's**. **There are** w piśmie zwykle się nie skraca.",
        },
      ],
    },
    {
      title: 'Przeszłość i przyszłość',
      blocks: [
        {
          type: 'table',
          header: ['Czas', 'Jedna', 'Wiele'],
          rows: [
            ['Przeszły', 'there was', 'there were'],
            ['Przyszły', 'there will be', 'there will be'],
            ['Present Perfect', 'there has been', 'there have been'],
            ['Z modalnym', 'there must be', 'there must be'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'There was a party last night.', pl: 'Wczoraj wieczorem była impreza.' },
            { en: 'There were a lot of people.', pl: 'Było dużo ludzi.' },
            { en: 'There will be a test on Friday.', pl: 'W piątek będzie sprawdzian.' },
            { en: 'There has been an accident.', pl: 'Był wypadek.' },
            { en: 'There must be a mistake.', pl: 'To na pewno jakaś pomyłka.' },
          ],
        },
      ],
    },
    {
      title: 'there is czy it is?',
      blocks: [
        {
          type: 'text',
          text: '**there is** mówi, że coś **istnieje**, i podaje to po raz pierwszy. **it is** mówi o rzeczy, która już padła w rozmowie, i opisuje ją.',
        },
        {
          type: 'examples',
          items: [
            {
              en: "There's a new café in town. It's very nice.",
              pl: 'W mieście jest nowa kawiarnia. Jest bardzo fajna.',
            },
            {
              en: "There's a letter for you. It's from Anna.",
              pl: 'Jest list do ciebie. Jest od Anny.',
            },
            { en: "It's cold today.", pl: 'Dzisiaj jest zimno.', note: 'Pogoda: zawsze it.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'In my room is a big bed.',
          right: 'There is a big bed in my room.',
          note: 'Zacznij od there is, a miejsce daj na koniec.',
        },
        {
          type: 'mistake',
          wrong: 'There is many people here.',
          right: 'There are many people here.',
          note: 'Liczba mnoga po czasowniku, więc are.',
        },
        {
          type: 'mistake',
          wrong: 'It is a bank near my house.',
          right: 'There is a bank near my house.',
          note: 'Mówisz, że coś istnieje, więc there is.',
        },
        {
          type: 'mistake',
          wrong: 'There will have a concert.',
          right: 'There will be a concert.',
          note: 'Zawsze be, nigdy have: there will be, there was.',
        },
      ],
    },
  ],
};
