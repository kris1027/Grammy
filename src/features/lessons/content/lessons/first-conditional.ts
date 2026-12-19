import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: no will
// after if, modals and imperatives, unless, as long as, in case.

export const firstConditional: Lesson<TopicId> = {
  review: 'checked',
  related: ['zero-conditional', 'second-conditional', 'future-simple', 'time-clauses'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'First conditional mówi o **realnej przyszłości**: coś może się stać, a wtedy będzie skutek. Po **if** stoi Present Simple, a w skutku **will**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: "If it rains, we'll stay at home.",
              pl: 'Jeśli będzie padać, zostaniemy w domu.',
            },
            {
              en: "If you study, you'll pass the exam.",
              pl: 'Jeśli będziesz się uczyć, zdasz egzamin.',
            },
            {
              en: "I'll call you if I have time.",
              pl: 'Zadzwonię do ciebie, jeśli będę mieć czas.',
            },
            {
              en: "If he doesn't hurry, he'll be late.",
              pl: 'Jeśli się nie pospieszy, spóźni się.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Warunek (if)', 'Skutek'],
          rows: [
            ['Present Simple', 'will + forma podstawowa'],
            ['If it rains,', "we'll stay at home."],
            ["If you don't go,", "I won't go either."],
          ],
        },
        {
          type: 'tip',
          text: "Po polsku mówisz „jeśli **będzie** padać”, w czasie przyszłym. Po angielsku po if **nie ma will**: ==If it rains==, a nie If it will rain. Tak samo po when, as soon as, before i after: ==I'll call you when I get home.==",
        },
      ],
    },
    {
      title: 'Skutek z can, might, should i rozkazem',
      blocks: [
        {
          type: 'text',
          text: 'Zamiast will w skutku możesz postawić **can**, **may**, **might**, **should** albo **rozkaz**. Część z if się nie zmienia.',
        },
        {
          type: 'examples',
          items: [
            {
              en: "If you're tired, you can go home.",
              pl: 'Jeśli jesteś zmęczony, możesz iść do domu.',
            },
            {
              en: "If it's sunny, we might go to the beach.",
              pl: 'Jeśli będzie słońce, może pojedziemy na plażę.',
            },
            {
              en: 'If you feel ill, you should stay in bed.',
              pl: 'Jeśli źle się poczujesz, zostań lepiej w łóżku.',
            },
            {
              en: 'If you see Tom, tell him to call me.',
              pl: 'Jeśli zobaczysz Toma, powiedz mu, żeby do mnie zadzwonił.',
            },
          ],
        },
      ],
    },
    {
      title: 'unless, as long as, in case',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Znaczenie'],
          rows: [
            ['unless', 'jeśli nie, chyba że'],
            ['as long as', 'pod warunkiem, że'],
            ['in case', 'na wypadek, gdyby'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I'll go unless it rains.",
              pl: 'Pójdę, chyba że będzie padać.',
              note: "To samo co: if it doesn't rain.",
            },
            {
              en: 'You can borrow my car as long as you drive carefully.',
              pl: 'Możesz pożyczyć moje auto, pod warunkiem że będziesz jechać ostrożnie.',
            },
            {
              en: 'Take an umbrella in case it rains.',
              pl: 'Weź parasol na wypadek, gdyby padało.',
              note: 'Parasol bierzesz teraz, zanim cokolwiek się stanie.',
            },
          ],
        },
        {
          type: 'tip',
          text: "**Unless** już zawiera przeczenie, więc po nim zdanie jest twierdzące. **In case** to nie to samo co if: ==I'll take a coat in case it gets cold== znaczy, że biorę płaszcz tak czy inaczej, na zapas.",
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "If it will rain, we'll stay at home.",
          right: "If it rains, we'll stay at home.",
          note: 'Po if stoi Present Simple, choć po polsku mówisz „będzie padać”.',
        },
        {
          type: 'mistake',
          wrong: "Unless you don't hurry, you'll miss the bus.",
          right: "Unless you hurry, you'll miss the bus.",
          note: 'Unless znaczy „jeśli nie”, więc drugie przeczenie jest zbędne.',
        },
        {
          type: 'mistake',
          wrong: 'We stay at home if it rains tomorrow.',
          right: "We'll stay at home if it rains tomorrow.",
          note: 'Skutek w przyszłości potrzebuje will.',
        },
      ],
    },
  ],
};
