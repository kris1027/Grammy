import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: negative
// prefixes, endings for nouns, adjectives and verbs, compound nouns.

export const wordFormation: Lesson<TopicId> = {
  review: 'checked',
  related: ['adjectives', 'adverbs', 'plural-nouns'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Z jednego słowa zrobisz kilka, dodając **przedrostek** na początku albo **końcówkę** na końcu. Przedrostek zmienia znaczenie (happy, unhappy), a końcówka część mowy (happy, happiness).',
        },
        {
          type: 'examples',
          items: [
            { en: 'She was unhappy at work.', pl: 'Była nieszczęśliwa w pracy.' },
            { en: 'Money does not buy happiness.', pl: 'Pieniądze nie dają szczęścia.' },
            { en: 'This app is really useful.', pl: 'Ta aplikacja jest naprawdę przydatna.' },
            { en: 'He works as a teacher.', pl: 'Pracuje jako nauczyciel.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Nowe słowo',
          parts: ['przedrostek', 'słowo', 'końcówka'],
        },
        {
          type: 'table',
          header: ['Części', 'Słowo'],
          rows: [
            ['un + comfort + able', 'uncomfortable (niewygodny)'],
            ['care + less', 'careless (nieostrożny)'],
            ['dis + agree + ment', 'disagreement (niezgoda)'],
          ],
        },
        {
          type: 'tip',
          text: 'Przy końcówce pisownia czasem się zmienia: y na i (happy, ==happiness==), znika e (use, ==usable==).',
        },
      ],
    },
    {
      title: 'Przedrostki przeczące',
      blocks: [
        {
          type: 'text',
          text: 'Nie ma reguły, który przedrostek wybrać, więc ucz się słowa razem z nim. Pomaga tylko pisownia: **im-** przed m i p, **il-** przed l, **ir-** przed r.',
        },
        {
          type: 'table',
          header: ['Przedrostek', 'Przykłady'],
          rows: [
            ['un-', 'unhappy, unusual, unlock'],
            ['in-', 'incorrect, invisible'],
            ['im- (przed m, p)', 'impossible, impolite'],
            ['il- (przed l)', 'illegal, illogical'],
            ['ir- (przed r)', 'irregular, irresponsible'],
            ['dis-', 'dislike, disagree'],
            ['mis- (źle)', 'misunderstand, misspell'],
            ['non-', 'non-smoker, non-stop'],
          ],
        },
        {
          type: 'tip',
          text: 'Inne częste przedrostki: **re-** (znowu: rewrite), **over-** (za bardzo: oversleep), **pre-** (przed: prepaid).',
        },
      ],
    },
    {
      title: 'Końcówki rzeczowników, przymiotników i czasowników',
      blocks: [
        {
          type: 'table',
          caption: 'Rzeczowniki',
          header: ['Końcówka', 'Przykład'],
          rows: [
            ['-ness', 'happy → happiness'],
            ['-ment', 'pay → payment'],
            ['-tion, -sion', 'inform → information'],
            ['-ity', 'possible → possibility'],
            ['-ship', 'friend → friendship'],
            ['-er, -or (osoba)', 'teach → teacher'],
            ['-ist (osoba)', 'art → artist'],
          ],
        },
        {
          type: 'table',
          caption: 'Przymiotniki',
          header: ['Końcówka', 'Przykład'],
          rows: [
            ['-ful (z czymś)', 'use → useful'],
            ['-less (bez czegoś)', 'use → useless'],
            ['-able, -ible', 'wash → washable'],
            ['-ous', 'danger → dangerous'],
            ['-al', 'nation → national'],
            ['-ive', 'act → active'],
            ['-y', 'rain → rainy'],
          ],
        },
        {
          type: 'table',
          caption: 'Czasowniki',
          header: ['Końcówka', 'Przykład'],
          rows: [
            ['-ize (-ise)', 'modern → modernize'],
            ['-en', 'wide → widen'],
            ['-ify', 'simple → simplify'],
          ],
        },
        {
          type: 'tip',
          text: '**-ful** znaczy „pełen”, a **-less** „bez”, więc careful i careless to przeciwieństwa. Brytyjczycy często piszą -ise (organise), Amerykanie -ize (organize).',
        },
      ],
    },
    {
      title: 'Słowa złożone',
      blocks: [
        {
          type: 'text',
          text: 'Dwa rzeczowniki łączysz w jeden: pierwszy mówi, jaki jest drugi. Pierwszy zostaje w liczbie pojedynczej: ==a shoe shop==. Piszesz je osobno, razem albo z łącznikiem, więc sprawdzaj w słowniku.',
        },
        {
          type: 'examples',
          items: [
            { en: 'a bus stop', pl: 'przystanek autobusowy' },
            { en: 'a toothbrush', pl: 'szczoteczka do zębów' },
            {
              en: 'a ten-minute walk',
              pl: 'dziesięciominutowy spacer',
              note: 'Liczba z rzeczownikiem przed innym rzeczownikiem też bez -s.',
            },
            {
              en: 'a coffee cup',
              pl: 'filiżanka do kawy',
              note: 'A cup of coffee to filiżanka kawy, czyli z kawą w środku.',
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
          wrong: "It's unpossible.",
          right: "It's impossible.",
          note: 'Przed p przedrostek im-.',
        },
        {
          type: 'mistake',
          wrong: 'Be carefull!',
          right: 'Be careful!',
          note: 'Końcówka -ful ma jedno l.',
        },
        {
          type: 'mistake',
          wrong: 'I want happyness.',
          right: 'I want happiness.',
          note: 'Przed końcówką y zmienia się w i.',
        },
        {
          type: 'mistake',
          wrong: 'I went to a shoes shop.',
          right: 'I went to a shoe shop.',
          note: 'Pierwszy rzeczownik w liczbie pojedynczej.',
        },
      ],
    },
  ],
};
