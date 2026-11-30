import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A comparison lesson from spec 0008, in its 5 section template: `Najważniejsza różnica`,
// `<A>: kiedy?`, `<B>: kiedy?`, `Pułapki`, `Słowa sygnałowe`. Table cells stay short (at
// most 40 characters) so the tables fit a phone; __tests__/lessons/comparisons.test.ts
// checks it. AI draft: you check it with the spec 0004 Grammar checklist (AC-15).

export const presentSimpleVsContinuous: Lesson<TopicId> = {
  review: 'draft',
  related: ['present-simple', 'present-continuous'],
  sections: [
    {
      title: 'Najważniejsza różnica',
      blocks: [
        {
          type: 'text',
          text: 'Present Simple mówi o tym, co dzieje się **zwykle**, regularnie albo zawsze. Present Continuous mówi o tym, co dzieje się **teraz** albo **tymczasowo**.',
        },
        {
          type: 'table',
          header: ['Present Simple', 'Present Continuous'],
          rows: [
            ['nawyk, rutyna', 'teraz, w tej chwili'],
            ['fakt, prawda ogólna', 'sytuacja tymczasowa'],
            ['stała sytuacja', 'zmiana, która trwa'],
          ],
        },
      ],
    },
    {
      title: 'Present Simple: kiedy?',
      blocks: [
        {
          type: 'list',
          items: [
            '**Nawyki i rutyny**, czyli to, co robisz regularnie.',
            '**Fakty i prawdy ogólne**, które są zawsze prawdziwe.',
            '**Stałe sytuacje**, na przykład gdzie mieszkasz albo pracujesz.',
            '**Stany**, czyli co wiesz, lubisz albo czego chcesz (know, like, want).',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I go to the gym three times a week.',
              pl: 'Chodzę na siłownię trzy razy w tygodniu.',
              note: 'Nawyk.',
            },
            {
              en: 'The sun rises in the east.',
              pl: 'Słońce wschodzi na wschodzie.',
              note: 'Fakt.',
            },
            {
              en: 'My parents live in Lublin.',
              pl: 'Moi rodzice mieszkają w Lublinie.',
              note: 'Stała sytuacja.',
            },
            { en: 'I know the answer.', pl: 'Znam odpowiedź.', note: 'Stan.' },
          ],
        },
        {
          type: 'tip',
          text: 'Pytasz, **jak często** coś się dzieje? To prawie zawsze Present Simple: ==How often do you cook?==',
        },
      ],
    },
    {
      title: 'Present Continuous: kiedy?',
      blocks: [
        {
          type: 'list',
          items: [
            '**Czynność w trakcie**, która dzieje się teraz, w tej chwili.',
            '**Sytuacja tymczasowa**, na przykład w tym tygodniu albo na razie.',
            '**Zmiana, która trwa**, na przykład coś staje się lepsze albo gorsze.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Be quiet, the baby is sleeping.',
              pl: 'Cicho, dziecko śpi.',
              note: 'Teraz.',
            },
            {
              en: "I'm reading a great book this week.",
              pl: 'W tym tygodniu czytam świetną książkę.',
              note: 'Tymczasowo.',
            },
            {
              en: 'She is staying with her aunt this month.',
              pl: 'W tym miesiącu ona mieszka u cioci.',
              note: 'Tymczasowo.',
            },
            {
              en: 'Your English is getting better.',
              pl: 'Twój angielski jest coraz lepszy.',
              note: 'Zmiana, która trwa.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Czasowniki stanu, na przykład **know**, **want**, **like**, **love**, **need** i **understand**, zwykle nie mają formy -ing, nawet gdy mówisz o chwili obecnej: ==I want a coffee now.==',
        },
      ],
    },
    {
      title: 'Pułapki',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Look! It snows.',
          right: 'Look! It is snowing.',
          note: 'Po polsku „pada śnieg” brzmi tak samo, gdy mówisz o zimie i o tej chwili. Po angielsku to, co dzieje się teraz, wymaga Present Continuous.',
        },
        {
          type: 'mistake',
          wrong: 'I am playing tennis every Saturday.',
          right: 'I play tennis every Saturday.',
          note: 'Every Saturday to nawyk, więc Present Simple. Polski nie ma osobnej formy na „teraz”, dlatego łatwo tu o błąd.',
        },
        {
          type: 'mistake',
          wrong: 'I am wanting a new phone.',
          right: 'I want a new phone.',
          note: 'Want to czasownik stanu, więc nie ma formy -ing, nawet gdy chodzi o teraz.',
        },
        {
          type: 'mistake',
          wrong: 'What do you do now?',
          right: 'What are you doing now?',
          note: 'Pytasz o to, co dzieje się w tej chwili, więc Present Continuous. What do you do? znaczy zwykle „Czym się zajmujesz?”.',
        },
      ],
    },
    {
      title: 'Słowa sygnałowe',
      blocks: [
        {
          type: 'table',
          header: ['Present Simple', 'Present Continuous'],
          rows: [
            ['always, usually, often', 'now, right now'],
            ['every day, on Mondays', 'at the moment, today'],
            ['once a week, never', 'this week, Look!, Listen!'],
          ],
        },
        {
          type: 'tip',
          text: 'Słowa sygnałowe to wskazówki, nie reguły. Zawsze zapytaj: zwykle czy teraz?',
        },
      ],
    },
  ],
};
