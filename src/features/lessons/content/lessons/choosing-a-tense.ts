import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// The guide lesson from spec 0007: the two question method, all 12 tenses, traps for
// Polish speakers and signal words. AI draft: you check it with the spec 0004 Grammar
// checklist (AC-12). The `Kiedy` and `Jak` names in `Wszystkie 12 czasów` must match the
// picker (TENSE_TIME_LABELS and VIEW_CHOICES); a test in __tests__/tense-picker checks it.

export const choosingATense: Lesson<TopicId> = {
  review: 'checked',
  sections: [
    {
      title: 'Dwa pytania',
      blocks: [
        {
          type: 'text',
          text: 'Angielski ma 12 czasów, ale żeby wybrać właściwy, wystarczą **dwa pytania**. Pierwsze: **kiedy** to się dzieje? Drugie: **jak** na to patrzysz? Odpowiedź na pierwsze daje okres, a odpowiedź na drugie daje rodzaj czasu. Razem wskazują właściwy czas.',
        },
        {
          type: 'formula',
          label: 'Wybór czasu',
          parts: ['kiedy?', '+ jak na to patrzysz?', '= czas'],
        },
        {
          type: 'tip',
          text: 'Karta „Nie wiesz, który czas wybrać?” na ekranie głównym zada ci te pytania.',
        },
      ],
    },
    {
      title: 'Pytanie 1: kiedy?',
      blocks: [
        {
          type: 'text',
          text: 'Najpierw ustal **okres**: czy mówisz o teraźniejszości, o przeszłości, czy o przyszłości. Pomagają w tym słowa, które i tak są w zdaniu.',
        },
        {
          type: 'table',
          header: ['Okres', 'Wskazówki'],
          rows: [
            ['Teraźniejszość', 'teraz, zwykle, do dziś'],
            ['Przeszłość', 'wczoraj, rok temu, wcześniej'],
            ['Przyszłość', 'jutro, za rok, później'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I work in an office.',
              pl: 'Pracuję w biurze.',
              note: 'Teraźniejszość: [[present-simple]].',
            },
            {
              en: 'I worked in an office last year.',
              pl: 'W zeszłym roku pracowałem w biurze.',
              note: 'Przeszłość: [[past-simple]].',
            },
            {
              en: 'I will work from home tomorrow.',
              pl: 'Jutro będę pracować zdalnie.',
              note: 'Przyszłość: [[future-simple]].',
            },
          ],
        },
      ],
    },
    {
      title: 'Pytanie 2: jak na to patrzysz?',
      blocks: [
        {
          type: 'text',
          text: 'Potem zdecyduj, **jak widzisz czynność**. Ta sama sytuacja może być faktem, czymś w trakcie, czymś już zrobionym albo czymś, co trwa aż do jakiegoś momentu. Każdy z tych sposobów ma swoją angielską nazwę.',
        },
        {
          type: 'table',
          header: ['Sposób', 'Co znaczy'],
          rows: [
            ['**Fakt** (Simple)', 'Coś po prostu się dzieje: regularnie, zawsze albo raz.'],
            [
              '**W trakcie** (Continuous)',
              'Coś trwa w danym momencie i jeszcze się nie skończyło.',
            ],
            [
              '**Już zrobione** (Perfect)',
              'Coś już się stało i liczy się skutek albo doświadczenie.',
            ],
            [
              '**Trwa aż do momentu** (Perfect Continuous)',
              'Coś trwa od jakiegoś czasu aż do danego momentu i liczy się, jak długo.',
            ],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She drinks coffee every morning.',
              pl: 'Ona pije kawę każdego ranka.',
              note: 'Fakt.',
            },
            { en: 'She is drinking coffee now.', pl: 'Ona teraz pije kawę.', note: 'W trakcie.' },
            {
              en: 'She has already finished her coffee.',
              pl: 'Ona już skończyła kawę.',
              note: 'Już zrobione.',
            },
            {
              en: 'She has been drinking coffee for an hour.',
              pl: 'Ona pije kawę od godziny.',
              note: 'Trwa aż do momentu.',
            },
          ],
        },
      ],
    },
    {
      title: 'Wszystkie 12 czasów',
      blocks: [
        {
          type: 'text',
          text: 'Trzy okresy razy cztery sposoby patrzenia dają **12 czasów**. Każdy wiersz to jedna para odpowiedzi. Dotknij nazwy czasu, żeby otworzyć jego lekcję.',
        },
        {
          type: 'table',
          header: ['Czas', 'Kiedy', 'Jak'],
          rows: [
            ['[[present-simple]]', 'Teraźniejszość', 'Fakt'],
            ['[[present-continuous]]', 'Teraźniejszość', 'W trakcie'],
            ['[[present-perfect]]', 'Teraźniejszość', 'Już zrobione'],
            ['[[present-perfect-continuous]]', 'Teraźniejszość', 'Trwa aż do momentu'],
            ['[[past-simple]]', 'Przeszłość', 'Fakt'],
            ['[[past-continuous]]', 'Przeszłość', 'W trakcie'],
            ['[[past-perfect]]', 'Przeszłość', 'Już zrobione'],
            ['[[past-perfect-continuous]]', 'Przeszłość', 'Trwa aż do momentu'],
            ['[[future-simple]]', 'Przyszłość', 'Fakt'],
            ['[[future-continuous]]', 'Przyszłość', 'W trakcie'],
            ['[[future-perfect]]', 'Przyszłość', 'Już zrobione'],
            ['[[future-perfect-continuous]]', 'Przyszłość', 'Trwa aż do momentu'],
          ],
        },
      ],
    },
    {
      title: 'Pułapki dla Polaków',
      blocks: [
        {
          type: 'text',
          text: 'Polski ma **trzy czasy**, a angielski **dwanaście**, więc tłumaczenie słowo w słowo często prowadzi do błędu. Polski aspekt (robić i zrobić) to nie to samo co angielskie Perfect: „zrobiłem wczoraj” to w angielskim zwykle Past Simple, a nie Present Perfect.',
        },
        {
          type: 'mistake',
          wrong: 'I live here since 2020.',
          right: 'I have lived here since 2020.',
          note: 'Po polsku „mieszkam od 2020 roku” jest w czasie teraźniejszym. Po angielsku coś, co trwa od jakiegoś momentu aż do teraz, wymaga Present Perfect.',
        },
        {
          type: 'mistake',
          wrong: 'Yesterday I have seen him.',
          right: 'Yesterday I saw him.',
          note: 'Zakończony czas w przeszłości (wczoraj, rok temu) oznacza Past Simple, nawet gdy po polsku mówisz „widziałem”. Porównanie: [[present-perfect-vs-past-simple]].',
        },
        {
          type: 'mistake',
          wrong: 'When I will arrive, I will call you.',
          right: 'When I arrive, I will call you.',
          note: 'W zdaniach z when, if, before, after, until czy as soon as, które mówią, kiedy albo pod jakim warunkiem coś się stanie, nie używasz will. Po polsku mówisz „kiedy przyjadę”, a po angielsku when I arrive.',
        },
        {
          type: 'mistake',
          wrong: 'I am knowing him for years.',
          right: 'I have known him for years.',
          note: 'Know to czasownik stanu, więc nie ma formy -ing. A „znam go od lat” to coś, co trwa aż do teraz, czyli Present Perfect. Porównanie: [[present-simple-vs-continuous]].',
        },
      ],
    },
    {
      title: 'Słowa sygnałowe',
      blocks: [
        {
          type: 'text',
          text: 'Niektóre słowa często idą w parze z jednym czasem. Gdy je zobaczysz, masz dobrą wskazówkę.',
        },
        {
          type: 'table',
          header: ['Słowa', 'Zwykle'],
          rows: [
            ['every day, usually, often, always', '[[present-simple]]'],
            ['now, at the moment, Look!', '[[present-continuous]]'],
            ['already, just, yet, ever, never', '[[present-perfect]]'],
            [
              'for, since, all day, how long (czynność do teraz; z know, have, be: Present Perfect)',
              '[[present-perfect-continuous]]',
            ],
            ['yesterday, ago, last week', '[[past-simple]]'],
            ['while, at that moment, at eight yesterday', '[[past-continuous]]'],
            ['by the time, before (w przeszłości)', '[[past-perfect]]'],
            ['for, how long (przed momentem w przeszłości)', '[[past-perfect-continuous]]'],
            ["I think, probably, I'm sure, maybe", '[[future-simple]]'],
            ['this time tomorrow, at eight tomorrow', '[[future-continuous]]'],
            ['by tomorrow, by then, by the end of', '[[future-perfect]]'],
            ['for (+ by then, by next year)', '[[future-perfect-continuous]]'],
          ],
        },
        {
          type: 'tip',
          text: "O planach często mówisz be going to (I'm going to visit Gran), a o ustaleniach Present Continuous (I'm meeting Tom tomorrow). Porównanie: [[will-vs-going-to]].",
        },
        {
          type: 'tip',
          text: 'Słowa sygnałowe to wskazówki, nie reguły. Zawsze zadaj sobie dwa pytania.',
        },
      ],
    },
  ],
};
