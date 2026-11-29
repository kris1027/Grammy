import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A1 to A2 lesson in the 8 section template (spec 0004). AI draft: check it with the
// spec 0004 Grammar checklist, then set review to 'checked'.

export const pastContinuous: Lesson<TopicId> = {
  review: 'draft',
  related: ['past-simple', 'present-continuous'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Past Continuous mówi o czynności, która **była w trakcie** w jakimś momencie w przeszłości. Nie interesuje nas, czy się skończyła.',
        },
        {
          type: 'list',
          items: [
            '**Czynność w trakcie w danym momencie** przeszłości (o ósmej, wczoraj o tej porze).',
            '**Tło dla krótkiego wydarzenia**: coś trwało, gdy nagle stało się coś innego.',
            '**Dwie czynności w tym samym czasie**, połączone while.',
            '**Opis sceny** na początku opowiadania.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'At eight o’clock I was having breakfast.',
              pl: 'O ósmej jadłem śniadanie.',
              note: 'W trakcie w danym momencie.',
            },
            {
              en: 'I was walking home when it started to rain.',
              pl: 'Szedłem do domu, kiedy zaczęło padać.',
              note: 'Tło i krótkie wydarzenie.',
            },
            {
              en: 'She was cooking while he was watching TV.',
              pl: 'Ona gotowała, a on oglądał telewizję.',
              note: 'Dwie czynności naraz.',
            },
            {
              en: 'The sun was shining and the birds were singing.',
              pl: 'Świeciło słońce i śpiewały ptaki.',
              note: 'Opis sceny.',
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
          text: 'Past Continuous budujemy z **was** albo **were** i czasownikiem z końcówką ==-ing==. Was mówimy przy I, he, she, it, a were przy you, we, they.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'was / were', 'czasownik + -ing'],
        },
        {
          type: 'table',
          caption: 'Czasownik work (pracować)',
          header: ['Osoba', 'Twierdzenie'],
          rows: [
            ['I / he / she / it', 'I **was working**'],
            ['you / we / they', 'we **were working**'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I was reading a book.', pl: 'Czytałem książkę.' },
            { en: 'They were playing football.', pl: 'Grali w piłkę.' },
            { en: 'It was snowing all night.', pl: 'Całą noc padał śnieg.' },
            { en: 'You were sleeping when I called.', pl: 'Spałeś, kiedy zadzwoniłem.' },
          ],
        },
        {
          type: 'tip',
          text: 'Past Continuous często odpowiada polskiemu czasownikowi **niedokonanemu** (czytałem, spałem), a Past Simple **dokonanemu** (przeczytałem, zasnąłem).',
        },
      ],
    },
    {
      title: 'Pisownia -ing i czasowniki stanu',
      blocks: [
        {
          type: 'text',
          text: 'Pisownia -ing jest taka sama jak w [[present-continuous]].',
        },
        {
          type: 'table',
          header: ['Reguła', 'Przykład'],
          rows: [
            ['większość czasowników: + **-ing**', 'read → reading, play → playing'],
            ['-e na końcu: usuwamy e', 'make → making, write → writing'],
            ['-ie na końcu: ie → **-ying**', 'lie → lying, die → dying'],
            [
              'krótki czasownik, jedna samogłoska + jedna spółgłoska: **podwajamy** spółgłoskę',
              'swim → swimming, sit → sitting (ale visit → visiting)',
            ],
          ],
        },
        {
          type: 'text',
          text: 'Czasowników stanu, takich jak **know**, **like**, **want**, **believe**, zwykle nie używamy w formie -ing. Wtedy wybieramy Past Simple.',
        },
        {
          type: 'mistake',
          wrong: 'I was knowing the answer.',
          right: 'I knew the answer.',
          note: 'Know to czasownik stanu, więc stoi w Past Simple: ==knew==.',
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **wasn't** albo **weren't** i czasownikiem z -ing.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "wasn't / weren't", 'czasownik + -ing'],
        },
        {
          type: 'table',
          header: ['Osoba', 'Forma skrócona', 'Forma pełna'],
          rows: [
            ['I / he / she / it', "she **wasn't** listening", 'she **was not** listening'],
            ['you / we / they', "they **weren't** listening", 'they **were not** listening'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "I wasn't sleeping.", pl: 'Nie spałem.' },
            { en: "He wasn't wearing a coat.", pl: 'Nie miał na sobie płaszcza.' },
            { en: "We weren't talking about you.", pl: 'Nie rozmawialiśmy o tobie.' },
          ],
        },
        {
          type: 'mistake',
          wrong: "They wasn't working.",
          right: "They weren't working.",
          note: 'Przy you, we, they zawsze ==weren’t==.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'W pytaniu zamieniamy miejscami podmiot i **was** albo **were**. Czasownik z -ing zostaje po podmiocie.',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Was / Were', 'podmiot', 'czasownik + -ing', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'was / were', 'podmiot', 'czasownik + -ing', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Was he working?', 'Yes, he was.', "No, he wasn't."],
            ['Were you working?', 'Yes, I was.', "No, I wasn't."],
            ['Were they working?', 'Yes, they were.', "No, they weren't."],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Were you sleeping when I called?', pl: 'Spałeś, kiedy dzwoniłem?' },
            { en: 'Was it raining in the morning?', pl: 'Czy rano padało?' },
            { en: 'What were you doing at ten?', pl: 'Co robiłeś o dziesiątej?' },
            { en: 'Why was she crying?', pl: 'Dlaczego ona płakała?' },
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
            '**at** + godzina: **at 7 pm yesterday** (wczoraj o 19).',
            '**at that moment** (w tamtej chwili), **this time yesterday** (wczoraj o tej porze).',
            '**while** (podczas gdy) i **when** (kiedy).',
            '**all day**, **all evening** (cały dzień, cały wieczór).',
          ],
        },
        {
          type: 'text',
          text: 'Po **while** zwykle stoi czynność długa (Past Continuous). Po **when** często stoi krótkie wydarzenie (Past Simple).',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'This time yesterday I was flying to Rome.',
              pl: 'Wczoraj o tej porze leciałem do Rzymu.',
            },
            {
              en: 'While I was cooking, the phone rang.',
              pl: 'Kiedy gotowałem, zadzwonił telefon.',
            },
            { en: 'He was studying all evening.', pl: 'Uczył się cały wieczór.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I was watch TV.',
          right: 'I was watching TV.',
          note: 'Po was i were potrzebny jest czasownik z ==-ing==.',
        },
        {
          type: 'mistake',
          wrong: 'When I arrived, they had dinner.',
          right: 'When I arrived, they were having dinner.',
          note: 'Jeśli kolacja trwała, gdy przyszedłem, potrzebny jest Past Continuous. They had dinner znaczyłoby, że zjedli ją dopiero po moim przyjściu.',
        },
        {
          type: 'mistake',
          wrong: 'We was walking in the park.',
          right: 'We were walking in the park.',
          note: 'Przy we zawsze ==were==.',
        },
        {
          type: 'mistake',
          wrong: 'While I was walking, I was seeing an accident.',
          right: 'While I was walking, I saw an accident.',
          note: 'Krótkie wydarzenie, które przerwało czynność, stoi w Past Simple.',
        },
      ],
    },
    {
      title: 'Past Continuous czy Past Simple?',
      blocks: [
        {
          type: 'text',
          text: 'Past Continuous to **tło**: czynność, która trwała. Past Simple to **wydarzenie**: coś, co się stało i skończyło, często krótkie.',
        },
        {
          type: 'table',
          header: ['Past Continuous', 'Past Simple'],
          rows: [
            ['w trakcie: I **was reading** at nine.', 'całość: I **read** the book yesterday.'],
            ['tło: It **was raining**…', '…wydarzenie: when we **left**.'],
            ['niedokonane: She **was writing** a letter.', 'dokonane: She **wrote** a letter.'],
          ],
        },
        {
          type: 'tip',
          text: 'Pomyśl o filmie: Past Continuous to scena, która trwa, a Past Simple to akcja, która się w niej dzieje. Więcej w lekcji [[past-simple]].',
        },
      ],
    },
  ],
};
