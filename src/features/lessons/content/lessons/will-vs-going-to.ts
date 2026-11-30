import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A comparison lesson from spec 0008, in its 5 section template: `Najważniejsza różnica`,
// `<A>: kiedy?`, `<B>: kiedy?`, `Pułapki`, `Słowa sygnałowe`. Table cells stay short (at
// most 40 characters) so the tables fit a phone; __tests__/lessons/comparisons.test.ts
// checks it. `going to: kiedy?` opens with the formula and ends with the Present
// Continuous tip (AC-5, AC-9). AI draft: you check it with the spec 0004 Grammar
// checklist (AC-15).

export const willVsGoingTo: Lesson<TopicId> = {
  review: 'draft',
  related: ['future-simple', 'present-continuous'],
  sections: [
    {
      title: 'Najważniejsza różnica',
      blocks: [
        {
          type: 'text',
          text: '**Will** wybierasz, gdy decydujesz w chwili mówienia albo przewidujesz coś na podstawie opinii. **Going to** wybierasz, gdy masz już plan albo widzisz, że coś zaraz się stanie.',
        },
        {
          type: 'table',
          header: ['will', 'going to'],
          rows: [
            ['decyzja teraz', 'plan podjęty wcześniej'],
            ['opinia, przypuszczenie', 'przewidywanie z tego, co widać'],
            ['obietnica, propozycja', 'zamiar'],
          ],
        },
      ],
    },
    {
      title: 'will: kiedy?',
      blocks: [
        {
          type: 'list',
          items: [
            '**Decyzja w chwili mówienia**, gdy dopiero teraz postanawiasz.',
            '**Przewidywanie z opinii**, gdy myślisz albo zgadujesz.',
            '**Obietnice i propozycje**.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "The phone is ringing. I'll answer it.",
              pl: 'Telefon dzwoni. Odbiorę.',
              note: 'Decyzja teraz.',
            },
            {
              en: 'I think Poland will win.',
              pl: 'Myślę, że Polska wygra.',
              note: 'Opinia.',
            },
            {
              en: "I'll call you tonight, I promise.",
              pl: 'Zadzwonię do ciebie wieczorem, obiecuję.',
              note: 'Obietnica.',
            },
            {
              en: "That bag looks heavy. I'll carry it.",
              pl: 'Ta torba wygląda na ciężką. Poniosę ją.',
              note: 'Propozycja.',
            },
          ],
        },
        {
          type: 'tip',
          text: "Po **I think**, **I'm sure** i ze słowem **probably** zwykle używasz will, bo mówisz o opinii, a nie o planie.",
        },
      ],
    },
    {
      title: 'going to: kiedy?',
      blocks: [
        {
          type: 'formula',
          label: 'Budowa',
          parts: ['am / is / are', '+ going to', '+ forma podstawowa'],
        },
        {
          type: 'list',
          items: [
            '**Plany i zamiary**, o których zdecydowałeś przed chwilą mówienia.',
            '**Przewidywanie z tego, co widać** albo co wiesz teraz.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I'm going to learn Spanish next year.",
              pl: 'W przyszłym roku zamierzam uczyć się hiszpańskiego.',
              note: 'Plan.',
            },
            {
              en: "We're going to paint the kitchen this weekend.",
              pl: 'W ten weekend będziemy malować kuchnię.',
              note: 'Plan.',
            },
            {
              en: "Look at those clouds! It's going to rain.",
              pl: 'Spójrz na te chmury! Będzie padać.',
              note: 'Widać znaki.',
            },
            {
              en: "Watch out! You're going to fall!",
              pl: 'Uważaj! Zaraz spadniesz!',
              note: 'Widać znaki.',
            },
          ],
        },
        {
          type: 'tip',
          text: "Przewidujesz coś **z tego, co widzisz** albo wiesz teraz? Użyj going to: ==She's going to have a baby.== Zgadujesz na podstawie **opinii**? Użyj will: ==I think it will be a girl.==",
        },
        {
          type: 'tip',
          text: 'Plany ustalone z kimś, na konkretny dzień albo godzinę, zwykle wyrażasz czasem [[present-continuous]]: ==I’m meeting Anna on Friday.==',
        },
      ],
    },
    {
      title: 'Pułapki',
      blocks: [
        {
          type: 'mistake',
          wrong: 'The phone is ringing. I answer it.',
          right: "The phone is ringing. I'll answer it.",
          note: 'Po polsku często mówisz „odbieram”. Po angielsku decyzja podjęta w chwili mówienia wymaga will.',
        },
        {
          type: 'mistake',
          wrong: 'Hurry up! We miss the train.',
          right: "Hurry up! We're going to miss the train.",
          note: 'Po polsku o tym, co zaraz się stanie, często mówisz w czasie teraźniejszym („spóźniamy się”). Po angielsku przewidywanie z tego, co widzisz, wyrażasz przez going to.',
        },
        {
          type: 'mistake',
          wrong: 'Next year I study in Spain.',
          right: "Next year I'm going to study in Spain.",
          note: 'Po polsku o planach często mówisz w czasie teraźniejszym („w przyszłym roku studiuję”). Po angielsku plan, który już masz, wyrażasz przez going to.',
        },
      ],
    },
    {
      title: 'Słowa sygnałowe',
      blocks: [
        {
          type: 'table',
          header: ['will', 'going to'],
          rows: [
            ["I think, I'm sure, probably", 'Look!, Watch out!'],
            ['I promise, I hope, maybe', 'plan: next week, this summer'],
          ],
        },
        {
          type: 'tip',
          text: 'Słowa sygnałowe to wskazówki, nie reguły. Zawsze zapytaj: decyzja teraz czy wcześniejszy plan?',
        },
      ],
    },
  ],
};
