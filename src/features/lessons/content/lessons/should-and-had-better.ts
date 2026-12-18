import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: should,
// ought to, had better, be supposed to. AI draft, for you to check.

export const shouldAndHadBetter: Lesson<TopicId> = {
  review: 'draft',
  related: ['must-and-have-to', 'modals-in-the-past'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**Should** to rada: „powinieneś”. **Had better** to mocniejsza rada z ostrzeżeniem, a **be supposed to** mówi, czego się od kogoś oczekuje.',
        },
        {
          type: 'examples',
          items: [
            { en: 'You should see a doctor.', pl: 'Powinieneś iść do lekarza.' },
            { en: "You shouldn't eat so much sugar.", pl: 'Nie powinieneś jeść tyle cukru.' },
            { en: "You'd better hurry.", pl: 'Lepiej się pospiesz.' },
            { en: "We're supposed to be there at six.", pl: 'Mamy tam być o szóstej.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['should + forma podstawowa', 'You should rest.'],
            ["shouldn't + forma podstawowa", "You shouldn't worry."],
            ['Should + osoba + forma?', 'Should I call him?'],
            ['ought to + forma podstawowa', 'You ought to rest.'],
          ],
        },
        {
          type: 'list',
          items: [
            '**should** jest modalny: bez -s, bez to, bez do.',
            '**ought to** znaczy to samo co should, ale brzmi bardziej oficjalnie i rzadziej się go używa.',
            '**Should I…?** to też pytanie o radę: ==What should I do?== „Co mam zrobić?”',
          ],
        },
      ],
    },
    {
      title: 'had better',
      blocks: [
        {
          type: 'formula',
          label: 'Budowa',
          parts: ["had better ('d better)", '+ forma podstawowa'],
        },
        {
          type: 'text',
          text: 'Had better mówi o tej chwili albo o najbliższej przyszłości, choć wygląda jak przeszłość. Znaczy „lepiej zrób to, bo inaczej będzie problem”.',
        },
        {
          type: 'examples',
          items: [
            { en: "You'd better take an umbrella.", pl: 'Lepiej weź parasol.' },
            {
              en: "We'd better leave now, or we'll miss the bus.",
              pl: 'Lepiej wyjdźmy już, bo spóźnimy się na autobus.',
            },
            { en: "You'd better not be late again.", pl: 'Lepiej znowu się nie spóźnij.' },
          ],
        },
        {
          type: 'tip',
          text: "Przeczenie to **had better not**: ==You'd better not tell her.==, a nie „hadn't better”.",
        },
      ],
    },
    {
      title: 'be supposed to',
      blocks: [
        {
          type: 'text',
          text: '**Be supposed to** mówi o tym, co jest ustalone, zaplanowane albo czego ktoś oczekuje: „mam”, „miałem”, „podobno”. Często znaczy, że w praktyce jest inaczej.',
        },
        {
          type: 'examples',
          items: [
            {
              en: "I'm supposed to work today, but I'm ill.",
              pl: 'Mam dziś pracować, ale jestem chory.',
            },
            { en: "You're not supposed to park here.", pl: 'Tu nie wolno parkować.' },
            { en: 'The film is supposed to be good.', pl: 'Ten film podobno jest dobry.' },
            {
              en: 'The train was supposed to arrive at five.',
              pl: 'Pociąg miał przyjechać o piątej.',
            },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'You should to rest.',
          right: 'You should rest.',
          note: 'Po should nie ma to. Po ought to jest, i tylko tam.',
        },
        {
          type: 'mistake',
          wrong: "You hadn't better go.",
          right: "You'd better not go.",
          note: 'Not stoi po better.',
        },
        {
          type: 'mistake',
          wrong: 'You had better to go.',
          right: 'You had better go.',
          note: 'Po had better stoi forma podstawowa bez to.',
        },
        {
          type: 'mistake',
          wrong: 'I suppose to be at work.',
          right: "I'm supposed to be at work.",
          note: 'Potrzebujesz be i formy supposed, z -d.',
        },
      ],
    },
  ],
};
