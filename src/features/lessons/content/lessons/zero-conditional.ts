import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: if or when,
// comma rule.

export const zeroConditional: Lesson<TopicId> = {
  review: 'checked',
  related: ['first-conditional', 'present-simple'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Zero conditional mówi o tym, co dzieje się **zawsze** tak samo: o faktach, prawach natury i stałych regułach. W obu częściach zdania stoi [[present-simple]].',
        },
        {
          type: 'examples',
          items: [
            { en: 'If you heat ice, it melts.', pl: 'Kiedy podgrzewasz lód, on się topi.' },
            { en: 'If it rains, the grass gets wet.', pl: 'Kiedy pada, trawa robi się mokra.' },
            {
              en: "If I drink coffee at night, I can't sleep.",
              pl: 'Jeśli piję kawę wieczorem, nie mogę spać.',
            },
            {
              en: 'Plants die if they get no water.',
              pl: 'Rośliny usychają, jeśli nie dostają wody.',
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
            ['Present Simple', 'Present Simple'],
            ['If you press this button,', 'the door opens.'],
            ["If I don't sleep,", 'I feel terrible.'],
          ],
        },
        {
          type: 'tip',
          text: 'Skutek może też być **rozkazem**: ==If you feel sick, stay at home.== To nadal ogólna reguła, nie jedna konkretna sytuacja.',
        },
      ],
    },
    {
      title: 'if czy when?',
      blocks: [
        {
          type: 'text',
          text: 'W zero conditional **if** i **when** znaczą prawie to samo, bo skutek przychodzi za każdym razem. **When** brzmi pewniej: to na pewno się zdarza. **If** zostawia odrobinę miejsca na „jeśli w ogóle”.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'When water boils, it turns into steam.',
              pl: 'Kiedy woda wrze, zamienia się w parę.',
            },
            {
              en: 'If I get up late, I miss the bus.',
              pl: 'Jeśli wstaję późno, spóźniam się na autobus.',
            },
            {
              en: 'When I travel, I always take a book.',
              pl: 'Kiedy podróżuję, zawsze biorę książkę.',
            },
          ],
        },
      ],
    },
    {
      title: 'Przecinek',
      blocks: [
        {
          type: 'text',
          text: 'Gdy zdanie **zaczyna się od if**, po części z if stawiasz przecinek. Gdy if stoi **w środku**, przecinka nie ma. Po polsku przecinek przed „jeśli” stoi zawsze, po angielsku nie.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'If you mix red and blue, you get purple.',
              pl: 'Jeśli zmieszasz czerwony i niebieski, wychodzi fioletowy.',
              note: 'If na początku: przecinek.',
            },
            {
              en: 'You get purple if you mix red and blue.',
              pl: 'Wychodzi fioletowy, jeśli zmieszasz czerwony i niebieski.',
              note: 'If w środku: bez przecinka.',
            },
            {
              en: 'My dog barks when someone rings.',
              pl: 'Mój pies szczeka, kiedy ktoś dzwoni.',
              note: 'When w środku: też bez przecinka.',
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
          wrong: 'If you will heat ice, it melts.',
          right: 'If you heat ice, it melts.',
          note: 'Po if nie stawiasz will. W obu częściach jest Present Simple.',
        },
        {
          type: 'mistake',
          wrong: 'Water boils, if you heat it to 100 degrees.',
          right: 'Water boils if you heat it to 100 degrees.',
          note: 'Gdy if stoi w środku zdania, nie ma przed nim przecinka.',
        },
        {
          type: 'mistake',
          wrong: 'If you mix red and white, you would get pink.',
          right: 'If you mix red and white, you get pink.',
          note: 'To fakt, który zawsze się sprawdza, więc bez would.',
        },
      ],
    },
  ],
};
