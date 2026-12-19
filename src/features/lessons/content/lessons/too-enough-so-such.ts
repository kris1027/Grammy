import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: place of
// enough, so or such, so … that, quite and rather, What a …! and How …!

export const tooEnoughSoSuch: Lesson<TopicId> = {
  review: 'checked',
  related: ['adjectives', 'much-many-few-little', 'comparatives-and-superlatives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**too** znaczy „za, zbyt” (więcej, niż trzeba). **enough** znaczy „wystarczająco”. **so** i **such** znaczą „tak, taki” i wzmacniają to, co mówisz.',
        },
        {
          type: 'examples',
          items: [
            { en: 'This coffee is too hot.', pl: 'Ta kawa jest za gorąca.' },
            { en: "I'm not old enough to drive.", pl: 'Nie jestem dość dorosły, żeby prowadzić.' },
            { en: 'The film was so funny!', pl: 'Ten film był taki zabawny!' },
            { en: 'She is such a nice person.', pl: 'Ona jest taką miłą osobą.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Budowa', 'Przykład'],
          rows: [
            ['too', 'too + przymiotnik', 'too expensive'],
            ['too', 'too much / many + rzecz.', 'too many people'],
            ['enough', 'przymiotnik + enough', 'big enough'],
            ['enough', 'enough + rzeczownik', 'enough money'],
            ['so', 'so + przymiotnik', 'so beautiful'],
            ['such', 'such (a) + przym. + rzecz.', 'such a good idea'],
          ],
        },
        {
          type: 'tip',
          text: '**enough** stoi **po** przymiotniku, ale **przed** rzeczownikiem: ==warm enough==, ==enough time==. Po too i enough często stoi **to + czasownik**: ==too tired to walk==.',
        },
      ],
    },
    {
      title: 'so czy such?',
      blocks: [
        {
          type: 'text',
          text: '**so** stoi przed samym przymiotnikiem albo przysłówkiem. **such** stoi przed rzeczownikiem (z przymiotnikiem albo bez), a przed jedną policzalną rzeczą jako **such a**. Z **that** obie formy mówią o skutku: „tak…, że…”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'It was so cold.', pl: 'Było tak zimno.' },
            { en: 'It was such a cold day.', pl: 'To był taki zimny dzień.' },
            { en: 'They are such nice people.', pl: 'To tacy mili ludzie.' },
            { en: 'I was so tired that I fell asleep.', pl: 'Byłem tak zmęczony, że zasnąłem.' },
            {
              en: 'It was such a good book that I read it twice.',
              pl: 'To była tak dobra książka, że przeczytałem ją dwa razy.',
            },
          ],
        },
      ],
    },
    {
      title: 'quite i rather',
      blocks: [
        {
          type: 'text',
          text: '**quite** znaczy „dość, całkiem” i brzmi zwykle pozytywnie. **rather** też znaczy „dość”, ale częściej przy czymś złym albo zaskakującym. Przed rzeczownikiem z a mówisz **quite a**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'The test was quite easy.', pl: 'Test był całkiem łatwy.' },
            { en: "It's quite a long way.", pl: 'To dość daleko.' },
            { en: 'The hotel was rather expensive.', pl: 'Hotel był dość drogi.' },
            { en: "It's rather cold in here.", pl: 'Dość tu zimno.' },
          ],
        },
      ],
    },
    {
      title: 'What a …! i How …!',
      blocks: [
        {
          type: 'text',
          text: 'Wykrzykniki „Co za…!” i „Jak…!” mają dwie formy. **What (a) + rzeczownik**, gdy jest rzeczownik. **How + przymiotnik**, gdy go nie ma.',
        },
        {
          type: 'examples',
          items: [
            { en: 'What a beautiful view!', pl: 'Co za piękny widok!' },
            {
              en: 'What nice weather!',
              pl: 'Jaka ładna pogoda!',
              note: 'Weather jest niepoliczalne, więc bez a.',
            },
            { en: 'How beautiful!', pl: 'Jak pięknie!' },
            { en: 'How kind of you!', pl: 'To bardzo miło z twojej strony!' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'She is enough old.',
          right: 'She is old enough.',
          note: 'Enough stoi po przymiotniku.',
        },
        {
          type: 'mistake',
          wrong: 'It was so a good film.',
          right: 'It was such a good film.',
          note: 'Przed a i rzeczownikiem stoi such, nie so.',
        },
        {
          type: 'mistake',
          wrong: 'This shirt is too much expensive.',
          right: 'This shirt is too expensive.',
          note: 'Przed przymiotnikiem stoi samo too. Too much stoi przed rzeczownikiem niepoliczalnym.',
        },
        {
          type: 'mistake',
          wrong: 'What beautiful!',
          right: 'How beautiful!',
          note: 'Bez rzeczownika mówisz How. What stoi przed rzeczownikiem.',
        },
        {
          type: 'mistake',
          wrong: "The coffee is too good, I'll have another.",
          right: "The coffee is very good, I'll have another.",
          note: 'Too znaczy „za bardzo”, czyli źle. Dobrze i bardzo to very albo so.',
        },
      ],
    },
  ],
};
