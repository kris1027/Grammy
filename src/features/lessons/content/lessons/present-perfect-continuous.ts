import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A2 to B1 lesson in the 8 section template (spec 0004). AI draft: check it with the
// spec 0004 Grammar checklist, then set review to 'checked'.

export const presentPerfectContinuous: Lesson<TopicId> = {
  review: 'draft',
  related: ['present-perfect', 'present-continuous'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Present Perfect Continuous mówi o czynności, która **zaczęła się w przeszłości i trwa do teraz** (albo skończyła się przed chwilą). Liczy się to, **jak długo** coś trwa, albo **ślad**, który zostawiło.',
        },
        {
          type: 'list',
          items: [
            '**Jak długo coś trwa do teraz**, z for albo since.',
            '**Czynność, która przed chwilą się skończyła** i widać jej skutek.',
            '**Coś, co ostatnio robimy często**, przez jakiś czas.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I have been learning English for two years.',
              pl: 'Uczę się angielskiego od dwóch lat.',
              note: 'Trwa do teraz.',
            },
            {
              en: "You're wet. Have you been running?",
              pl: 'Jesteś mokry. Biegałeś?',
              note: 'Widać skutek.',
            },
            {
              en: 'She has been working a lot recently.',
              pl: 'Ona ostatnio dużo pracuje.',
              note: 'Ostatnio, przez jakiś czas.',
            },
            {
              en: 'It has been raining since morning.',
              pl: 'Pada od rana.',
              note: 'Trwa do teraz.',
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
          text: 'Ten czas budujemy z **have been** albo **has been** i czasownikiem z końcówką ==-ing==. Has been mówimy przy he, she, it.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'have / has been', 'czasownik + -ing'],
        },
        {
          type: 'table',
          caption: 'Czasownik wait (czekać)',
          header: ['Osoba', 'Twierdzenie'],
          rows: [
            ['I / you / we / they', 'I **have been waiting**'],
            ['he / she / it', 'she **has been waiting**'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'We have been waiting for an hour.', pl: 'Czekamy od godziny.' },
            { en: 'He has been playing games all day.', pl: 'Cały dzień gra w gry.' },
            {
              en: 'They have been living in Poznań since May.',
              pl: 'Mieszkają w Poznaniu od maja.',
            },
          ],
        },
        {
          type: 'tip',
          text: "Po polsku często mówimy w czasie teraźniejszym („czekam od godziny”). Po angielsku potrzebny jest ten czas: I've **been waiting** for an hour.",
        },
      ],
    },
    {
      title: 'Formy skrócone i pisownia -ing',
      blocks: [
        {
          type: 'text',
          text: "W mowie skracamy have do **'ve**, a has do **'s**. Pisownia -ing jest taka sama jak w [[present-continuous]].",
        },
        {
          type: 'table',
          header: ['Forma pełna', 'Forma skrócona'],
          rows: [
            ['I have been working', "I**'ve** been working"],
            ['she has been working', "she**'s** been working"],
            ['they have been working', "they**'ve** been working"],
          ],
        },
        {
          type: 'table',
          caption: 'Pisownia -ing',
          header: ['Reguła', 'Przykład'],
          rows: [
            ['większość czasowników: + **-ing**', 'work → working'],
            ['-e na końcu: usuwamy e', 'live → living'],
            [
              'krótki czasownik, jedna samogłoska + jedna spółgłoska: **podwajamy** spółgłoskę',
              'run → running, sit → sitting (ale visit → visiting)',
            ],
          ],
        },
        {
          type: 'mistake',
          wrong: 'I have been know her for years.',
          right: 'I have known her for years.',
          note: 'Czasowników stanu (know, like, want, have w znaczeniu „mieć”) zwykle nie używamy z -ing. Wtedy wybieramy Present Perfect.',
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **haven't been** albo **hasn't been** i czasownikiem z -ing.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "haven't / hasn't been", 'czasownik + -ing'],
        },
        {
          type: 'table',
          header: ['Osoba', 'Forma skrócona', 'Forma pełna'],
          rows: [
            ['I / you / we / they', "I **haven't been** sleeping", 'I **have not been** sleeping'],
            ['he / she / it', "he **hasn't been** sleeping", 'he **has not been** sleeping'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "I haven't been sleeping well.", pl: 'Ostatnio źle śpię.' },
            { en: "She hasn't been feeling well lately.", pl: 'Ona ostatnio źle się czuje.' },
            {
              en: "We haven't been waiting long.",
              pl: 'Czekamy dopiero chwilę.',
            },
          ],
        },
        {
          type: 'mistake',
          wrong: "He hasn't been work today.",
          right: "He hasn't been working today.",
          note: 'Po been zawsze stoi czasownik z ==-ing==.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie zaczynamy od **Have** albo **Has**, potem podmiot, **been** i czasownik z -ing. Bardzo częste jest pytanie **How long…?**',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Have / Has', 'podmiot', 'been', 'czasownik + -ing', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'have / has', 'podmiot', 'been', 'czasownik + -ing', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Have you been waiting long?', 'Yes, I have.', "No, I haven't."],
            ['Has she been crying?', 'Yes, she has.', "No, she hasn't."],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'How long have you been learning English?',
              pl: 'Od jak dawna uczysz się angielskiego?',
            },
            { en: 'Have you been waiting for me?', pl: 'Czekasz na mnie?' },
            { en: 'What have you been doing?', pl: 'Co robiłeś?' },
            { en: 'Has it been raining?', pl: 'Padało?' },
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
            '**for** + okres: **for an hour** (od godziny), **for ages** (od wieków).',
            '**since** + początek: **since 8 o’clock** (od ósmej), **since Monday** (od poniedziałku).',
            '**How long…?** (Jak długo…?, Od jak dawna…?).',
            '**all day** (cały dzień), **recently** i **lately** (ostatnio).',
          ],
        },
        {
          type: 'text',
          text: 'For i since stoją zwykle **na końcu** zdania. Recently i lately też najczęściej stawiamy na końcu.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I have been reading since lunch.', pl: 'Czytam od obiadu.' },
            { en: 'They have been talking for ages.', pl: 'Rozmawiają od wieków.' },
            { en: 'He has been studying a lot lately.', pl: 'Ostatnio dużo się uczy.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I am waiting here for an hour.',
          right: 'I have been waiting here for an hour.',
          note: 'Polskie „czekam od godziny” to nie Present Continuous. Z for i since potrzebny jest ten czas.',
        },
        {
          type: 'mistake',
          wrong: 'She has been living here for 2018.',
          right: 'She has been living here since 2018.',
          note: 'Przed początkiem (rok, dzień, godzina) stoi ==since==.',
        },
        {
          type: 'mistake',
          wrong: 'They have being working all day.',
          right: 'They have been working all day.',
          note: 'Po have zawsze ==been==, nie being.',
        },
        {
          type: 'mistake',
          wrong: 'How long are you learning English?',
          right: 'How long have you been learning English?',
          note: 'Pytając, od jak dawna coś trwa, używamy have been + -ing.',
        },
      ],
    },
    {
      title: 'Present Perfect Continuous czy Present Perfect?',
      blocks: [
        {
          type: 'text',
          text: 'Present Perfect Continuous skupia się na **czynności i czasie trwania**. Present Perfect skupia się na **wyniku**: ile zrobiliśmy albo co już jest gotowe.',
        },
        {
          type: 'table',
          header: ['Present Perfect Continuous', 'Present Perfect'],
          rows: [
            [
              'jak długo: I **have been reading** for two hours.',
              'wynik: I **have read** 50 pages.',
            ],
            [
              'czynność: She **has been painting** the kitchen.',
              'gotowe: She **has painted** the kitchen.',
            ],
            [
              'ślad: My hands are dirty. I **have been gardening**.',
              'ile razy: I **have called** him three times.',
            ],
          ],
        },
        {
          type: 'tip',
          text: 'Gdy podajesz liczbę (ile stron, ile razy), wybierz Present Perfect. Więcej w lekcji [[present-perfect]].',
        },
      ],
    },
  ],
};
