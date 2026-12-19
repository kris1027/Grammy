import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: past form
// with present meaning, If I were you, could and might.

export const secondConditional: Lesson<TopicId> = {
  review: 'checked',
  related: ['first-conditional', 'third-conditional', 'wish-and-if-only', 'past-simple'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Second conditional mówi o sytuacjach **wyobrażonych**: nierealnych teraz albo mało prawdopodobnych w przyszłości. Po **if** stoi forma przeszła, choć chodzi o teraz, a w skutku **would**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'If I had more time, I would learn Spanish.',
              pl: 'Gdybym miał więcej czasu, uczyłbym się hiszpańskiego.',
            },
            {
              en: "If I won the lottery, I'd buy a house.",
              pl: 'Gdybym wygrał na loterii, kupiłbym dom.',
            },
            {
              en: 'What would you do if you lost your job?',
              pl: 'Co byś zrobił, gdybyś stracił pracę?',
            },
            {
              en: "If she lived closer, we'd see her more often.",
              pl: 'Gdyby mieszkała bliżej, widywalibyśmy ją częściej.',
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
            ['Past Simple', 'would + forma podstawowa'],
            ['If I knew,', "I'd tell you."],
            ["If I didn't have a car,", "I'd take the bus."],
          ],
        },
        {
          type: 'tip',
          text: 'Forma przeszła nie oznacza tu przeszłości. ==If I had a car== znaczy „gdybym miał samochód” dzisiaj. **’d** w skutku to skrót od would.',
        },
      ],
    },
    {
      title: 'If I were you',
      blocks: [
        {
          type: 'text',
          text: 'Po if przy I, he, she i it możesz użyć **were** zamiast was. W radzie „na twoim miejscu” zawsze mówisz **If I were you**.',
        },
        {
          type: 'examples',
          items: [
            { en: "If I were you, I'd call her.", pl: 'Na twoim miejscu zadzwoniłbym do niej.' },
            {
              en: "If I were you, I wouldn't buy it.",
              pl: 'Na twoim miejscu bym tego nie kupował.',
            },
            {
              en: 'If he were taller, he could play basketball.',
              pl: 'Gdyby był wyższy, mógłby grać w koszykówkę.',
              note: 'W mowie usłyszysz też If he was taller.',
            },
          ],
        },
      ],
    },
    {
      title: 'could i might w skutku',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Znaczenie'],
          rows: [
            ['would', 'zrobiłbym'],
            ['could', 'mógłbym, umiałbym'],
            ['might', 'może bym zrobił'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'If I had a car, I could drive you home.',
              pl: 'Gdybym miał samochód, mógłbym cię odwieźć.',
            },
            {
              en: 'If you asked him, he might help you.',
              pl: 'Gdybyś go poprosił, może by ci pomógł.',
            },
            {
              en: 'If we left now, we could catch the train.',
              pl: 'Gdybyśmy wyszli teraz, zdążylibyśmy na pociąg.',
            },
          ],
        },
      ],
    },
    {
      title: 'First czy second?',
      blocks: [
        {
          type: 'text',
          text: 'Wybór zależy od tego, jak **realne** jest to dla ciebie. Realne i możliwe to [[first-conditional]]. Wyobrażone albo mało prawdopodobne to second.',
        },
        {
          type: 'examples',
          items: [
            {
              en: "If I have time, I'll help you.",
              pl: 'Jeśli będę mieć czas, pomogę ci.',
              note: 'Może będę mieć czas.',
            },
            {
              en: "If I had time, I'd help you.",
              pl: 'Gdybym miał czas, pomógłbym ci.',
              note: 'Nie mam czasu.',
            },
            {
              en: "If I win, I'll buy you dinner.",
              pl: 'Jeśli wygram, postawię ci kolację.',
              note: 'Jestem w finale, to możliwe.',
            },
            {
              en: "If I won a million, I'd stop working.",
              pl: 'Gdybym wygrał milion, przestałbym pracować.',
              note: 'To raczej marzenie.',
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
          wrong: 'If I would have money, I would buy it.',
          right: 'If I had money, I would buy it.',
          note: 'Po if nie stawiasz would. Would jest tylko w skutku.',
        },
        {
          type: 'mistake',
          wrong: "If I was you, I'd go.",
          right: "If I were you, I'd go.",
          note: 'W radzie „na twoim miejscu” zawsze were.',
        },
        {
          type: 'mistake',
          wrong: 'If I had time, I will help you.',
          right: 'If I had time, I would help you.',
          note: 'Forma przeszła po if łączy się z would, nie z will.',
        },
      ],
    },
  ],
};
