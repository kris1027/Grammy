import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: although,
// even though, despite, however, whereas; because of, due to, as, since, therefore, as a
// result; to, in order to, so that; both … and, either … or, neither … nor.

export const contrastReasonAndPurpose: Lesson<TopicId> = {
  review: 'checked',
  related: ['linking-words', 'relative-clauses', 'gerunds-and-infinitives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Te słowa łączą myśli w dłuższe, staranniejsze zdania: **kontrast** (chociaż), **przyczynę** (z powodu) i **cel** (po to, żeby). Najważniejsze to wiedzieć, co stoi **po** danym słowie: całe zdanie czy sam rzeczownik.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Although it was cold, we went out.', pl: 'Chociaż było zimno, wyszliśmy.' },
            { en: 'Despite the rain, we went out.', pl: 'Mimo deszczu wyszliśmy.' },
            {
              en: 'The flight was late because of the fog.',
              pl: 'Lot był opóźniony z powodu mgły.',
            },
            {
              en: 'I left early to catch the train.',
              pl: 'Wyszedłem wcześnie, żeby zdążyć na pociąg.',
            },
          ],
        },
      ],
    },
    {
      title: 'Kontrast',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Po nim', 'Znaczenie'],
          rows: [
            ['although', 'zdanie', 'chociaż'],
            ['even though', 'zdanie', 'mimo że (mocniej)'],
            ['despite / in spite of', 'rzeczownik lub -ing', 'mimo, pomimo'],
            ['however', 'nowe zdanie, przecinek', 'jednak'],
            ['whereas', 'zdanie', 'podczas gdy, a'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Even though he was ill, he went to work.',
              pl: 'Mimo że był chory, poszedł do pracy.',
            },
            { en: 'Despite being tired, she finished it.', pl: 'Mimo zmęczenia skończyła to.' },
            {
              en: 'It was cheap. However, it was very good.',
              pl: 'Było tanie. Było jednak bardzo dobre.',
            },
            {
              en: 'I like tea, whereas my wife likes coffee.',
              pl: 'Ja lubię herbatę, a moja żona kawę.',
            },
          ],
        },
      ],
    },
    {
      title: 'Przyczyna i skutek',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Po nim', 'Znaczenie'],
          rows: [
            ['because of / due to', 'rzeczownik', 'z powodu'],
            ['as / since', 'zdanie', 'ponieważ, skoro'],
            ['therefore', 'nowe zdanie', 'dlatego, zatem'],
            ['as a result', 'nowe zdanie, przecinek', 'w rezultacie'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'The match was cancelled due to the storm.',
              pl: 'Mecz odwołano z powodu burzy.',
            },
            {
              en: 'As it was late, we took a taxi.',
              pl: 'Ponieważ było późno, wzięliśmy taksówkę.',
            },
            { en: "Since you're here, you can help me.", pl: 'Skoro tu jesteś, możesz mi pomóc.' },
            {
              en: 'He lost his job. As a result, he moved.',
              pl: 'Stracił pracę. W rezultacie się przeprowadził.',
            },
          ],
        },
      ],
    },
    {
      title: 'Cel',
      blocks: [
        {
          type: 'text',
          text: '**to** i **in order to** stoją przed czasownikiem i znaczą „żeby”. **so that** stoi przed całym zdaniem, często z **can, could** albo **will, would**. Polskie „po to, żeby” nigdy nie jest **for to**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I went to the shop to buy milk.', pl: 'Poszedłem do sklepu kupić mleko.' },
            {
              en: 'We left early in order to avoid traffic.',
              pl: 'Wyjechaliśmy wcześnie, żeby uniknąć korków.',
            },
            {
              en: 'Speak louder so that everyone can hear.',
              pl: 'Mów głośniej, żeby wszyscy słyszeli.',
            },
            { en: 'I wrote it down so that I would remember.', pl: 'Zapisałem to, żeby pamiętać.' },
          ],
        },
      ],
    },
    {
      title: 'Pary: both, either, neither',
      blocks: [
        {
          type: 'table',
          header: ['Para', 'Znaczenie'],
          rows: [
            ['both … and', 'zarówno …, jak i'],
            ['either … or', 'albo …, albo'],
            ['neither … nor', 'ani …, ani'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She speaks both French and Spanish.',
              pl: 'Mówi zarówno po francusku, jak i po hiszpańsku.',
            },
            {
              en: 'We can either walk or take a bus.',
              pl: 'Możemy albo iść pieszo, albo pojechać autobusem.',
            },
            { en: 'Neither Tom nor Anna was at home.', pl: 'Ani Toma, ani Anny nie było w domu.' },
          ],
        },
        {
          type: 'tip',
          text: "**neither … nor** już przeczy, więc czasownik zostaje twierdzący: ==Neither Tom nor Anna was==, a nie wasn't.",
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Despite it was cold, we went out.',
          right: 'Although it was cold, we went out.',
          note: 'Po despite stoi rzeczownik albo -ing, a po although całe zdanie.',
        },
        {
          type: 'mistake',
          wrong: 'Although he was tired, but he worked.',
          right: 'Although he was tired, he worked.',
          note: 'Po angielsku nie łączysz although z but.',
        },
        {
          type: 'mistake',
          wrong: 'I came here for to learn English.',
          right: 'I came here to learn English.',
          note: '„Żeby” przed czasownikiem to samo to.',
        },
        {
          type: 'mistake',
          wrong: 'The flight was late because the fog.',
          right: 'The flight was late because of the fog.',
          note: 'Przed samym rzeczownikiem mówisz because of.',
        },
        {
          type: 'mistake',
          wrong: "Neither Tom nor Anna wasn't at home.",
          right: 'Neither Tom nor Anna was at home.',
          note: 'Jedno przeczenie: neither … nor wystarczy.',
        },
      ],
    },
  ],
};
