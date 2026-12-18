import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: may, might,
// could, must and can't for guessing now. AI draft, for you to check.

export const mayMightMustCant: Lesson<TopicId> = {
  review: 'draft',
  related: ['modals-in-the-past', 'must-and-have-to', 'can-could-be-able-to'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: "Gdy zgadujesz, czasownik modalny mówi, jak bardzo jesteś pewny. **Must** to „na pewno tak”, **can't** to „na pewno nie”, a **may**, **might** i **could** to „może”.",
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She must be at home. The lights are on.',
              pl: 'Ona na pewno jest w domu. Światła się palą.',
            },
            {
              en: "He can't be hungry. He's just eaten.",
              pl: 'On nie może być głodny. Dopiero co jadł.',
            },
            { en: 'It might rain later.', pl: 'Później może padać.' },
            { en: 'That may be true.', pl: 'To może być prawda.' },
          ],
        },
      ],
    },
    {
      title: 'Jak bardzo jesteś pewny',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Pewność'],
          rows: [
            ['must', 'na pewno tak (ok. 95%)'],
            ['may', 'możliwe (ok. 50%)'],
            ['might, could', 'może, mniej pewne'],
            ['might not, may not', 'możliwe, że nie'],
            ["can't, couldn't", 'na pewno nie (ok. 95%)'],
          ],
        },
        {
          type: 'formula',
          label: 'Budowa',
          parts: ["must / may / might / could / can't", '+ forma podstawowa'],
        },
      ],
    },
    {
      title: "must i can't przy zgadywaniu",
      blocks: [
        {
          type: 'text',
          text: "Must i can't to wnioski z tego, co wiesz albo widzisz. Przeciwieństwem **must** jest tu **can't**, a nie mustn't.",
        },
        {
          type: 'examples',
          items: [
            { en: 'You must be tired after the trip.', pl: 'Musisz być zmęczony po podróży.' },
            {
              en: "That can't be Tom. He's in Spain.",
              pl: 'To nie może być Tom. On jest w Hiszpanii.',
            },
            { en: 'This must be your sister.', pl: 'To pewnie twoja siostra.' },
          ],
        },
        {
          type: 'tip',
          text: 'Gdy zgadujesz o tym, co dzieje się teraz, użyj **be + -ing**: ==She must be sleeping.== „Ona pewnie śpi.”',
        },
      ],
    },
    {
      title: 'may, might i could',
      blocks: [
        {
          type: 'list',
          items: [
            '**may** i **might** znaczą prawie to samo. Might brzmi odrobinę mniej pewnie i częściej słychać je w mowie.',
            "**could** też znaczy „może”, ale tylko w twierdzeniu. W przeczeniu **couldn't** to „na pewno nie”.",
            'Pytanie o przypuszczenie zwykle zaczynasz od ==Do you think…?==, a nie od may.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I might go to the party, I'm not sure.",
              pl: 'Może pójdę na imprezę, nie wiem.',
            },
            { en: 'The keys could be in the car.', pl: 'Klucze mogą być w samochodzie.' },
            { en: 'She may not know about it.', pl: 'Może ona o tym nie wie.' },
            { en: 'Do you think it will rain?', pl: 'Myślisz, że będzie padać?' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "He mustn't be at home. His car isn't here.",
          right: "He can't be at home. His car isn't here.",
          note: "Przy zgadywaniu „na pewno nie” to can't. Mustn't to zakaz.",
        },
        {
          type: 'mistake',
          wrong: "Where's Tom? He can be in the garden.",
          right: "Where's Tom? He could be in the garden.",
          note: 'Gdy zgadujesz o jednej konkretnej sytuacji, „może” to could, may albo might. Can w tym znaczeniu pasuje tylko do ogólnych prawd: It can be cold here in winter.',
        },
        {
          type: 'mistake',
          wrong: 'It may to rain.',
          right: 'It may rain.',
          note: 'Po may, might i must stoi forma podstawowa bez to.',
        },
        {
          type: 'mistake',
          wrong: 'May he be at work?',
          right: 'Do you think he is at work?',
          note: 'Pytania o przypuszczenia z may brzmią dziwnie. Zapytaj przez Do you think…?',
        },
      ],
    },
  ],
};
