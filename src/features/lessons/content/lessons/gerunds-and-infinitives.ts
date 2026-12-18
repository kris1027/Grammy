import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: which verbs
// take which, stop doing or stop to do, make and let, want someone to do, I saw him cross or
// crossing. AI draft, for you to check.

export const gerundsAndInfinitives: Lesson<TopicId> = {
  review: 'draft',
  related: ['dependent-prepositions', 'stative-verbs', 'used-to'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Gdy po czasowniku stoi drugi czasownik, ma on formę **-ing** (gerund) albo **to** + forma podstawowa (bezokolicznik). Która to forma, zależy od pierwszego czasownika, więc trzeba się tego nauczyć.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I enjoy cooking.', pl: 'Lubię gotować.' },
            { en: 'I want to cook.', pl: 'Chcę gotować.' },
            { en: 'She made me laugh.', pl: 'Rozśmieszyła mnie.' },
            { en: 'I want you to stay.', pl: 'Chcę, żebyś został.' },
          ],
        },
      ],
    },
    {
      title: 'Które czasowniki co lubią',
      blocks: [
        {
          type: 'table',
          caption: 'Po nich stoi -ing',
          header: ['Czasownik', 'Przykład'],
          rows: [
            ['enjoy, mind, finish', 'I finished reading.'],
            ['avoid, keep, practise', 'Keep trying.'],
            ['suggest, consider, miss', 'She suggested waiting.'],
            ["can't stand, don't mind", "I can't stand waiting."],
          ],
        },
        {
          type: 'table',
          caption: 'Po nich stoi to + forma podstawowa',
          header: ['Czasownik', 'Przykład'],
          rows: [
            ['want, need, hope', 'I hope to see you.'],
            ['decide, plan, learn', 'He decided to leave.'],
            ['agree, refuse, promise', 'They refused to pay.'],
            ["would like, can't afford", "I'd like to go."],
          ],
        },
        {
          type: 'text',
          text: "Po **like, love, hate, start, begin** pasuje jedno i drugie, prawie bez różnicy: ==I like swimming.== i ==I like to swim.== Po przyimku (about, of, in, without) zawsze stoi **-ing**: ==I'm good at drawing.==",
        },
      ],
    },
    {
      title: 'stop doing czy stop to do?',
      blocks: [
        {
          type: 'text',
          text: 'Kilka czasowników zmienia znaczenie zależnie od formy po nich.',
        },
        {
          type: 'table',
          header: ['Forma', 'Znaczenie'],
          rows: [
            ['stop smoking', 'przestać palić'],
            ['stop to smoke', 'zatrzymać się, żeby zapalić'],
            ['remember locking the door', 'pamiętam, że zamknąłem'],
            ['remember to lock the door', 'pamiętaj, żeby zamknąć'],
            ['try opening the window', 'spróbuj, może pomoże'],
            ['try to open the window', 'staraj się (trudne)'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'He stopped talking.', pl: 'Przestał mówić.' },
            {
              en: 'He stopped to talk to me.',
              pl: 'Zatrzymał się, żeby ze mną porozmawiać.',
            },
            { en: "Don't forget to call Mum.", pl: 'Nie zapomnij zadzwonić do mamy.' },
          ],
        },
      ],
    },
    {
      title: 'Ktoś ma coś zrobić',
      blocks: [
        {
          type: 'table',
          header: ['Wzór', 'Przykład'],
          rows: [
            ['make + ktoś + forma podstawowa', 'They made me wait.'],
            ['let + ktoś + forma podstawowa', 'Let me go.'],
            ['want + ktoś + to + forma', 'I want him to know.'],
            ['ask / tell + ktoś + to + forma', 'She told me to sit.'],
          ],
        },
        {
          type: 'list',
          items: [
            '**make** to „zmusić”, „sprawić”: ==It made me cry.==',
            '**let** to „pozwolić”: ==My parents let me stay out late.==',
            'Po **want** nie mówisz „that”: ==I want you to help me.==, a nie „I want that you help me”.',
          ],
        },
      ],
    },
    {
      title: 'Widzę, jak ktoś coś robi',
      blocks: [
        {
          type: 'text',
          text: 'Po **see, hear, watch, notice, feel** + ktoś stoi forma podstawowa albo **-ing**. Forma podstawowa to cała czynność od początku do końca, a -ing to jej kawałek, w trakcie.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I saw him cross the street.',
              pl: 'Widziałem, jak przeszedł przez ulicę.',
              note: 'Cała czynność.',
            },
            {
              en: 'I saw him crossing the street.',
              pl: 'Widziałem, jak przechodził przez ulicę.',
              note: 'W trakcie.',
            },
            {
              en: 'I heard someone singing.',
              pl: 'Słyszałem, jak ktoś śpiewał.',
              note: 'W trakcie.',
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
          wrong: 'I enjoy to dance.',
          right: 'I enjoy dancing.',
          note: 'Po enjoy zawsze stoi -ing, choć po polsku mówisz „lubię tańczyć”.',
        },
        {
          type: 'mistake',
          wrong: 'I want that you come.',
          right: 'I want you to come.',
          note: 'Po polsku „chcę, żebyś przyszedł”. Po angielsku want + ktoś + to.',
        },
        {
          type: 'mistake',
          wrong: 'She made me to wait.',
          right: 'She made me wait.',
          note: 'Po make i let + ktoś nie ma to.',
        },
        {
          type: 'mistake',
          wrong: "I'm thinking about to change jobs.",
          right: "I'm thinking about changing jobs.",
          note: 'Po przyimku zawsze stoi -ing.',
        },
      ],
    },
  ],
};
