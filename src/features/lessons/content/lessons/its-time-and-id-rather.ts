import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: it's time,
// I'd rather, I'd sooner, as if.

export const itsTimeAndIdRather: Lesson<TopicId> = {
  review: 'checked',
  related: ['wish-and-if-only', 'second-conditional', 'past-simple'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: "Po **it's time**, **I'd rather** i **as if** często stoi forma przeszła, choć mówisz o teraźniejszości. Ta forma nie mówi wtedy o czasie, tylko o tym, że coś jest życzeniem albo nie jest prawdą.",
        },
        {
          type: 'examples',
          items: [
            { en: "It's time we went home.", pl: 'Czas, żebyśmy poszli do domu.' },
            { en: "I'd rather you didn't smoke here.", pl: 'Wolałbym, żebyś tu nie palił.' },
            { en: 'He talks as if he knew everything.', pl: 'Mówi tak, jakby wszystko wiedział.' },
            { en: "I'd rather stay at home.", pl: 'Wolę zostać w domu.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Po tym', 'Co stawiasz'],
          rows: [
            ["it's time", 'to + forma podstawowa'],
            ["it's time + ktoś", 'forma przeszła'],
            ["I'd rather (o sobie)", 'forma podstawowa bez to'],
            ["I'd rather + ktoś", 'forma przeszła'],
            ['as if (to nieprawda)', 'forma przeszła'],
          ],
        },
      ],
    },
    {
      title: "it's time",
      blocks: [
        {
          type: 'text',
          text: "**It's time to** + forma podstawowa to po prostu „czas coś zrobić”. **It's time** + ktoś + forma przeszła brzmi mocniej: to już powinno się stać. **It's high time** i **it's about time** dodają, że jest wręcz późno.",
        },
        {
          type: 'examples',
          items: [
            { en: "It's time to go.", pl: 'Czas iść.' },
            { en: "It's time you got a job.", pl: 'Najwyższy czas, żebyś znalazł pracę.' },
            { en: "It's high time we left.", pl: 'Najwyższa pora, żebyśmy wyszli.' },
            {
              en: "It's about time you called your mum.",
              pl: 'Najwyższy czas, żebyś zadzwonił do mamy.',
            },
          ],
        },
      ],
    },
    {
      title: "I'd rather i I'd sooner",
      blocks: [
        {
          type: 'text',
          text: "**I'd rather** (czyli I would rather) znaczy „wolałbym”. O sobie mówisz formą podstawową bez to, a o kimś innym: ktoś + forma przeszła. **I'd sooner** znaczy to samo, ale jest rzadsze. Dwie rzeczy porównujesz przez **than**.",
        },
        {
          type: 'examples',
          items: [
            {
              en: "I'd rather walk than take the bus.",
              pl: 'Wolę iść pieszo, niż jechać autobusem.',
            },
            { en: "I'd rather you stayed.", pl: 'Wolałbym, żebyś został.' },
            { en: "I'd rather not talk about it.", pl: 'Wolałbym o tym nie rozmawiać.' },
            {
              en: "I'd sooner die than apologise to him.",
              pl: 'Prędzej umrę, niż go przeproszę.',
            },
            { en: 'Would you rather have tea or coffee?', pl: 'Wolisz herbatę czy kawę?' },
          ],
        },
        {
          type: 'tip',
          text: "O przeszłości: **I'd rather** + ktoś + Past Perfect. ==I'd rather you hadn't told her.== znaczy „wolałbym, żebyś jej tego nie mówił”.",
        },
      ],
    },
    {
      title: 'as if i as though',
      blocks: [
        {
          type: 'text',
          text: '**As if** i **as though** znaczą „jakby”. Gdy to, co mówisz, może być prawdą, zostaje zwykły czas. Gdy to nieprawda, cofasz czas o krok, tak jak po [[wish-and-if-only|wish]]. Przy I, he, she i it w staranniejszym stylu stawiasz **were**.',
        },
        {
          type: 'examples',
          items: [
            { en: "It looks as if it's going to rain.", pl: 'Wygląda na to, że będzie padać.' },
            {
              en: 'He acts as if he owned the place.',
              pl: 'Zachowuje się, jakby był tu właścicielem.',
            },
            {
              en: 'She looked at me as if I were crazy.',
              pl: 'Patrzyła na mnie, jakbym zwariował.',
            },
            {
              en: "You look as though you've seen a ghost.",
              pl: 'Wyglądasz, jakbyś zobaczył ducha.',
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
          wrong: "It's time we go home.",
          right: "It's time we went home.",
          note: "Po it's time + ktoś stoi forma przeszła.",
        },
        {
          type: 'mistake',
          wrong: "I'd rather to stay here.",
          right: "I'd rather stay here.",
          note: "Po I'd rather nie ma to.",
        },
        {
          type: 'mistake',
          wrong: "I'd rather you don't tell anyone.",
          right: "I'd rather you didn't tell anyone.",
          note: "Gdy po I'd rather mówisz o kimś innym, stawiasz formę przeszłą.",
        },
      ],
    },
  ],
};
