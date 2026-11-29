import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// B1 lesson in the 8 section template (spec 0004). AI draft: check it with the
// spec 0004 Grammar checklist, then set review to 'checked'.

export const pastPerfectContinuous: Lesson<TopicId> = {
  review: 'draft',
  related: ['past-perfect', 'present-perfect-continuous'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Past Perfect Continuous mówi o czynności, która **trwała przez jakiś czas przed innym momentem** w przeszłości. Liczy się to, **jak długo** trwała, albo **ślad**, który zostawiła.',
        },
        {
          type: 'list',
          items: [
            '**Jak długo coś trwało** do danego momentu w przeszłości (for, since).',
            '**Przyczyna stanu** w przeszłości: widać było skutek długiej czynności.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I had been waiting for an hour when the bus came.',
              pl: 'Czekałem już godzinę, kiedy przyjechał autobus.',
              note: 'Jak długo.',
            },
            {
              en: 'Her eyes were red. She had been crying.',
              pl: 'Miała czerwone oczy. Płakała.',
              note: 'Ślad długiej czynności.',
            },
            {
              en: 'They had been living in Gdynia for ten years when they moved.',
              pl: 'Mieszkali w Gdyni już dziesięć lat, kiedy się przeprowadzili.',
              note: 'Jak długo, do momentu w przeszłości.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'text',
          text: 'Ten czas budujemy z **had been** i czasownikiem z końcówką ==-ing==. Had been jest **takie samo dla wszystkich osób**.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'had been', 'czasownik + -ing'],
        },
        {
          type: 'table',
          caption: 'Czasownik work (pracować)',
          header: ['Osoba', 'Twierdzenie'],
          rows: [
            ['I / you / we / they', 'we **had been working**'],
            ['he / she / it', 'he **had been working**'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'He was tired because he had been running.', pl: 'Był zmęczony, bo biegał.' },
            {
              en: 'We had been driving for hours before we stopped.',
              pl: 'Jechaliśmy już od kilku godzin, zanim się zatrzymaliśmy.',
            },
            {
              en: 'She had been studying all day, so she went to bed early.',
              pl: 'Uczyła się cały dzień, więc wcześnie poszła spać.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'To przeszła wersja [[present-perfect-continuous]]: have been working (do teraz) zamienia się w **had been working** (do momentu w przeszłości).',
        },
      ],
    },
    {
      title: "Skrót 'd i czasowniki stanu",
      blocks: [
        {
          type: 'text',
          text: "W mowie had skracamy do **'d**. Pisownia -ing jest taka sama jak w innych czasach ciągłych.",
        },
        {
          type: 'table',
          header: ['Forma pełna', 'Forma skrócona'],
          rows: [
            ['I had been sleeping', "I**'d** been sleeping"],
            ['they had been talking', "they**'d** been talking"],
          ],
        },
        {
          type: 'text',
          text: 'Czasowników stanu (**know**, **like**, **want**, **understand**) nie używamy w tym czasie. Wtedy wybieramy [[past-perfect]].',
        },
        {
          type: 'mistake',
          wrong: 'I had been knowing him for years.',
          right: 'I had known him for years.',
          note: 'Know to czasownik stanu, więc wybieramy Past Perfect: ==had known==.',
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **hadn't been** i czasownikiem z -ing.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "hadn't been", 'czasownik + -ing'],
        },
        {
          type: 'table',
          header: ['Forma skrócona', 'Forma pełna'],
          rows: [
            ["I **hadn't been** sleeping", 'I **had not been** sleeping'],
            ["she **hadn't been** working", 'she **had not been** working'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I hadn't been sleeping well, so I felt tired.",
              pl: 'Od jakiegoś czasu źle spałem, więc byłem zmęczony.',
            },
            {
              en: "They hadn't been waiting long when the doors opened.",
              pl: 'Nie czekali jeszcze długo, kiedy otworzono drzwi.',
            },
            {
              en: "She hadn't been feeling well for days.",
              pl: 'Od kilku dni źle się czuła.',
            },
          ],
        },
        {
          type: 'mistake',
          wrong: "We hadn't been wait long.",
          right: "We hadn't been waiting long.",
          note: 'Po been zawsze stoi czasownik z ==-ing==.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie zaczynamy od **Had**, potem podmiot, **been** i czasownik z -ing. Częste jest pytanie **How long had…?**',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Had', 'podmiot', 'been', 'czasownik + -ing', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'had', 'podmiot', 'been', 'czasownik + -ing', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Had you been waiting long?', 'Yes, I had.', "No, I hadn't."],
            ['Had she been crying?', 'Yes, she had.', "No, she hadn't."],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'How long had you been living there?',
              pl: 'Jak długo tam mieszkałeś (do tamtej chwili)?',
            },
            { en: 'Had they been arguing?', pl: 'Czy oni się kłócili?' },
            { en: 'What had he been doing before the accident?', pl: 'Co robił przed wypadkiem?' },
          ],
        },
      ],
    },
    {
      title: 'Słowa sygnałowe',
      blocks: [
        {
          type: 'list',
          items: [
            '**for** + okres: **for two hours** (od dwóch godzin, przez dwie godziny).',
            '**since** + początek: **since morning** (od rana).',
            '**before**, **when**, **by the time**: wskazują moment w przeszłości.',
            '**all day**, **all night** (cały dzień, całą noc).',
          ],
        },
        {
          type: 'text',
          text: 'Zwykle w zdaniu jest **drugie wydarzenie w Past Simple**, które wyznacza koniec trwania: …**when** the bus **came**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'It had been raining all night, so the roads were wet.',
              pl: 'Całą noc padało, więc drogi były mokre.',
            },
            {
              en: 'By the time I got home, I had been working for twelve hours.',
              pl: 'Kiedy wróciłem do domu, pracowałem już od dwunastu godzin.',
            },
            {
              en: 'She had been learning French since she was at school.',
              pl: 'Uczyła się francuskiego od czasów szkoły.',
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
          wrong: 'I was waiting for an hour when the bus came.',
          right: 'I had been waiting for an hour when the bus came.',
          note: 'Mówimy, jak długo coś trwało przed przyjazdem autobusu, więc potrzebny jest had been + -ing.',
        },
        {
          type: 'mistake',
          wrong: 'They had being working all day.',
          right: 'They had been working all day.',
          note: 'Po had zawsze ==been==, nie being.',
        },
        {
          type: 'mistake',
          wrong: 'He had been working there since five years.',
          right: 'He had been working there for five years.',
          note: 'Przed okresem (five years) stoi ==for==.',
        },
        {
          type: 'mistake',
          wrong: 'She had been writing three letters.',
          right: 'She had written three letters.',
          note: 'Gdy podajemy liczbę (ile listów), liczy się wynik, więc wybieramy Past Perfect.',
        },
      ],
    },
    {
      title: 'Past Perfect Continuous czy Past Perfect?',
      blocks: [
        {
          type: 'text',
          text: 'Past Perfect Continuous skupia się na **czynności i czasie trwania**. Past Perfect skupia się na **wyniku**: co było już gotowe przed innym wydarzeniem.',
        },
        {
          type: 'table',
          header: ['Past Perfect Continuous', 'Past Perfect'],
          rows: [
            [
              'jak długo: She **had been painting** for hours.',
              'gotowe: She **had painted** two rooms.',
            ],
            [
              'ślad: His hands were dirty. He **had been fixing** the car.',
              'wynik: The car worked. He **had fixed** it.',
            ],
          ],
        },
        {
          type: 'tip',
          text: 'Pytanie „jak długo?” wskazuje na ten czas, a „ile?” albo „czy gotowe?” na Past Perfect. Więcej w lekcji [[past-perfect]].',
        },
      ],
    },
  ],
};
