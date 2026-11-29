import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// B1 lesson in the 8 section template (spec 0004). AI draft: check it with the
// spec 0004 Grammar checklist, then set review to 'checked'.

export const futurePerfectContinuous: Lesson<TopicId> = {
  review: 'draft',
  related: ['future-perfect', 'present-perfect-continuous'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Future Perfect Continuous mówi, **jak długo coś będzie już trwało** w danym momencie w przyszłości. To najrzadszy z dwunastu czasów, ale łatwo go zbudować.',
        },
        {
          type: 'list',
          items: [
            '**Jak długo coś będzie trwało** do danego momentu w przyszłości (for + okres).',
            '**Przyczyna stanu** w przyszłości: skutek długiej czynności.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'In June I will have been working here for five years.',
              pl: 'W czerwcu minie pięć lat, odkąd tu pracuję.',
              note: 'Jak długo.',
            },
            {
              en: 'By eight she will have been driving for ten hours.',
              pl: 'O ósmej będzie już prowadzić od dziesięciu godzin.',
              note: 'Jak długo.',
            },
            {
              en: 'He will be tired because he will have been running all morning.',
              pl: 'Będzie zmęczony, bo będzie biegał cały ranek.',
              note: 'Przyczyna stanu.',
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
          text: 'Ten czas budujemy z **will have been** i czasownikiem z końcówką ==-ing==. Forma jest **taka sama dla wszystkich osób**.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'will have been', 'czasownik + -ing'],
        },
        {
          type: 'table',
          caption: 'Czasownik study (uczyć się)',
          header: ['Osoba', 'Twierdzenie'],
          rows: [
            ['I / you / we / they', 'I **will have been studying**'],
            ['he / she / it', 'she **will have been studying**'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'By May we will have been living here for a year.',
              pl: 'W maju minie rok, odkąd tu mieszkamy.',
            },
            {
              en: 'At five they will have been waiting for two hours.',
              pl: 'O piątej będą już czekać od dwóch godzin.',
            },
            {
              en: 'Next month he will have been playing the piano for ten years.',
              pl: 'W przyszłym miesiącu minie dziesięć lat, odkąd gra na pianinie.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Po polsku często mówimy „minie … odkąd” albo „będę już … od”. Po angielsku wystarczy **will have been + -ing**.',
        },
      ],
    },
    {
      title: 'Formy skrócone i czasowniki stanu',
      blocks: [
        {
          type: 'text',
          text: "W mowie will skracamy do **'ll**, a will not do **won't**. Pisownia -ing jest taka sama jak w innych czasach ciągłych.",
        },
        {
          type: 'table',
          header: ['Forma pełna', 'Forma skrócona'],
          rows: [
            ['I will have been working', "I**'ll** have been working"],
            ['we will not have been working', "we **won't** have been working"],
          ],
        },
        {
          type: 'text',
          text: 'Czasowników stanu (**know**, **like**, **have** w znaczeniu „mieć”) nie używamy w tym czasie. Wtedy wybieramy [[future-perfect]].',
        },
        {
          type: 'mistake',
          wrong: 'By June I will have been knowing her for a year.',
          right: 'By June I will have known her for a year.',
          note: 'Know to czasownik stanu, więc wybieramy Future Perfect: ==will have known==.',
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **won't have been** i czasownikiem z -ing. W praktyce używamy go rzadko.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "won't have been", 'czasownik + -ing'],
        },
        {
          type: 'table',
          header: ['Forma skrócona', 'Forma pełna'],
          rows: [
            ["I **won't have been** working", 'I **will not have been** working'],
            ["she **won't have been** working", 'she **will not have been** working'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I won't have been working here long by then.",
              pl: 'Do tego czasu nie będę tu jeszcze długo pracował.',
            },
            {
              en: "They won't have been waiting long when we arrive.",
              pl: 'Kiedy przyjedziemy, nie będą jeszcze długo czekać.',
            },
            {
              en: "She won't have been sleeping for long when the alarm rings.",
              pl: 'Kiedy zadzwoni budzik, nie będzie jeszcze długo spała.',
            },
          ],
        },
        {
          type: 'mistake',
          wrong: "He won't have being working.",
          right: "He won't have been working.",
          note: 'Po have zawsze ==been==, nie being.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie zaczynamy od **Will**, potem podmiot, **have been** i czasownik z -ing. Najczęściej pytamy **How long will…?**',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Will', 'podmiot', 'have been', 'czasownik + -ing', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'will', 'podmiot', 'have been', 'czasownik + -ing', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Will you have been working all day?', 'Yes, I will.', "No, I won't."],
            ['Will he have been waiting?', 'Yes, he will.', "No, he won't."],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'How long will you have been living here by next year?',
              pl: 'Od jak dawna będziesz tu mieszkać w przyszłym roku?',
            },
            {
              en: 'Will she have been studying all day?',
              pl: 'Czy do tego czasu będzie się uczyć już cały dzień?',
            },
            {
              en: 'How long will they have been travelling by then?',
              pl: 'Jak długo będą już podróżować do tego czasu?',
            },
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
            '**for** + okres: **for ten years** (od dziesięciu lat), **for hours** (od kilku godzin).',
            '**by** + czas: **by June** (do czerwca, w czerwcu), **by then** (do tego czasu).',
            '**by the time** + Present Simple: **by the time you come** (zanim przyjdziesz).',
            '**next month**, **in May** i podobne, gdy wskazują moment w przyszłości.',
          ],
        },
        {
          type: 'text',
          text: 'W zdaniu prawie zawsze jest **okres (for)** i **moment w przyszłości (by, in, at)**. Bez nich ten czas brzmi dziwnie.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'By the time you come, I will have been cooking for three hours.',
              pl: 'Zanim przyjdziesz, będę gotował już trzy godziny.',
            },
            {
              en: 'In 2030 she will have been teaching for twenty years.',
              pl: 'W 2030 roku minie dwadzieścia lat, odkąd uczy.',
            },
            {
              en: 'By then we will have been talking for ages.',
              pl: 'Do tego czasu będziemy już rozmawiać od wieków.',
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
          wrong: 'In June I will work here for five years.',
          right: 'In June I will have been working here for five years.',
          note: 'Mówimy, jak długo coś będzie trwało do czerwca, więc potrzebny jest will have been + -ing.',
        },
        {
          type: 'mistake',
          wrong: 'By then she will has been working for hours.',
          right: 'By then she will have been working for hours.',
          note: 'Po will zawsze ==have==, nawet przy she.',
        },
        {
          type: 'mistake',
          wrong: 'By the time you will arrive, I will have been waiting for an hour.',
          right: 'By the time you arrive, I will have been waiting for an hour.',
          note: 'Po by the time o przyszłości stoi Present Simple.',
        },
        {
          type: 'mistake',
          wrong: 'By June I will have been working here since five years.',
          right: 'By June I will have been working here for five years.',
          note: 'Przed okresem (five years) stoi ==for==.',
        },
      ],
    },
    {
      title: 'Future Perfect Continuous czy Future Perfect?',
      blocks: [
        {
          type: 'text',
          text: 'Future Perfect Continuous skupia się na **czasie trwania**. Future Perfect skupia się na **wyniku**: co i ile będzie gotowe.',
        },
        {
          type: 'table',
          header: ['Future Perfect Continuous', 'Future Perfect'],
          rows: [
            [
              'jak długo: By six I **will have been writing** for hours.',
              'ile: By six I **will have written** ten pages.',
            ],
            [
              'jak długo: In May he **will have been running** for a year.',
              'wynik: By May he **will have run** 1000 km.',
            ],
          ],
        },
        {
          type: 'tip',
          text: 'Jak długo? Ten czas. Ile albo czy gotowe? Future Perfect. Więcej w lekcji [[future-perfect]].',
        },
      ],
    },
  ],
};
