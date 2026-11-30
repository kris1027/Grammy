import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A1 to A2 lesson in the 8 section template (spec 0004). Checked by you with the
// spec 0004 Grammar checklist.

export const presentPerfect: Lesson<TopicId> = {
  review: 'checked',
  related: ['past-simple', 'present-perfect-continuous', 'present-perfect-vs-past-simple'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Present Perfect łączy **przeszłość z teraźniejszością**. Coś stało się wcześniej, ale liczy się to, co jest **teraz**. Nie mówimy, **kiedy** dokładnie to było.',
        },
        {
          type: 'list',
          items: [
            '**Doświadczenia życiowe**: czy coś kiedyś zrobiłeś (albo nie).',
            '**Skutek widoczny teraz**: coś się stało i ma znaczenie w tej chwili.',
            '**Świeże wiadomości**: coś stało się przed chwilą.',
            '**Stan, który trwa do teraz**, z for albo since.',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I have been to London twice.',
              pl: 'Byłem w Londynie dwa razy.',
              note: 'Doświadczenie.',
            },
            {
              en: 'She has lost her keys.',
              pl: 'Ona zgubiła klucze.',
              note: 'Skutek teraz: nie ma kluczy.',
            },
            {
              en: 'We have just finished dinner.',
              pl: 'Właśnie skończyliśmy kolację.',
              note: 'Świeża wiadomość.',
            },
            {
              en: 'They have lived here since 2015.',
              pl: 'Mieszkają tu od 2015 roku.',
              note: 'Stan, który trwa do teraz.',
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
          text: 'Present Perfect budujemy z **have** albo **has** i **trzecią formą** czasownika (past participle). Has mówimy tylko przy he, she, it.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'have / has', 'trzecia forma'],
        },
        {
          type: 'table',
          caption: 'Czasownik regularny i nieregularny',
          header: ['Osoba', 'work (pracować)', 'see (widzieć)'],
          rows: [
            ['I / you / we / they', 'I **have worked**', 'we **have seen**'],
            ['he / she / it', 'she **has worked**', 'he **has seen**'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I have read this book.', pl: 'Przeczytałem tę książkę.' },
            { en: 'He has bought a new car.', pl: 'Kupił nowy samochód.' },
            { en: 'We have met before.', pl: 'Już się kiedyś poznaliśmy.' },
            { en: 'It has stopped raining.', pl: 'Przestało padać.' },
          ],
        },
        {
          type: 'tip',
          text: "W mowie skracamy have do **'ve**, a has do **'s**: I've seen, she's gone. Uważaj, bo 's to też skrót od is.",
        },
      ],
    },
    {
      title: 'Trzecia forma czasownika',
      blocks: [
        {
          type: 'text',
          text: 'Czasowniki regularne mają trzecią formę taką samą jak w Past Simple: dodajemy ==-ed== (work → worked, live → lived, study → studied). Nieregularne mają własną formę, której trzeba się **nauczyć na pamięć**.',
        },
        {
          type: 'table',
          caption: 'Częste czasowniki nieregularne',
          header: ['Forma podstawowa', 'Past Simple', 'Trzecia forma'],
          rows: [
            ['be (być)', 'was / were', 'been'],
            ['go (iść, jechać)', 'went', 'gone'],
            ['do (robić)', 'did', 'done'],
            ['see (widzieć)', 'saw', 'seen'],
            ['eat (jeść)', 'ate', 'eaten'],
            ['write (pisać)', 'wrote', 'written'],
            ['take (wziąć)', 'took', 'taken'],
            ['have (mieć)', 'had', 'had'],
            ['make (robić, tworzyć)', 'made', 'made'],
            ['buy (kupić)', 'bought', 'bought'],
          ],
        },
        {
          type: 'tip',
          text: '**been** i **gone** to różne rzeczy. She has **been** to Paris: była tam i wróciła. She has **gone** to Paris: pojechała i nadal tam jest.',
        },
        {
          type: 'mistake',
          wrong: 'I have saw this film.',
          right: 'I have seen this film.',
          note: 'Po have potrzebna jest trzecia forma (==seen==), a nie forma z Past Simple.',
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **haven't** albo **hasn't** i trzecią formą czasownika. Często dodajemy **yet** na końcu zdania: jeszcze nie.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "haven't / hasn't", 'trzecia forma'],
        },
        {
          type: 'table',
          header: ['Osoba', 'Forma skrócona', 'Forma pełna'],
          rows: [
            ['I / you / we / they', "I **haven't** finished", 'I **have not** finished'],
            ['he / she / it', "she **hasn't** finished", 'she **has not** finished'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "I haven't seen him today.", pl: 'Nie widziałem go dzisiaj.' },
            { en: "She hasn't called yet.", pl: 'Ona jeszcze nie zadzwoniła.' },
            { en: "We haven't been to Spain.", pl: 'Nie byliśmy w Hiszpanii.' },
            { en: "It hasn't rained this week.", pl: 'W tym tygodniu nie padało.' },
          ],
        },
        {
          type: 'mistake',
          wrong: "He hasn't did his homework.",
          right: "He hasn't done his homework.",
          note: 'Po hasn’t też stoi trzecia forma. Od do to ==done==.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie zaczynamy od **Have** albo **Has**, potem idzie podmiot i trzecia forma. W pytaniach o doświadczenie często dodajemy **ever**: kiedykolwiek.',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Have / Has', 'podmiot', 'trzecia forma', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'have / has', 'podmiot', 'trzecia forma', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Have you finished?', 'Yes, I have.', "No, I haven't."],
            ['Has she finished?', 'Yes, she has.', "No, she hasn't."],
            ['Have they arrived?', 'Yes, they have.', "No, they haven't."],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Have you ever eaten sushi?', pl: 'Jadłeś kiedyś sushi?' },
            { en: 'Has he finished work yet?', pl: 'Czy on już skończył pracę?' },
            { en: 'Where have you been?', pl: 'Gdzie byłeś?' },
            { en: 'How long have you known her?', pl: 'Jak długo ją znasz?' },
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
            '**ever** (kiedykolwiek) i **never** (nigdy), przy doświadczeniach.',
            '**just** (właśnie), **already** (już) i **yet** (jeszcze, już w pytaniu).',
            '**for** + okres: **for two years** (od dwóch lat), **since** + początek: **since Monday** (od poniedziałku).',
            '**so far** (do tej pory), **today**, **this week**, **this year**, gdy ten okres jeszcze trwa.',
          ],
        },
        {
          type: 'text',
          text: 'Ever, never, just i already stoją **między have a trzecią formą**: I have **already** eaten. Yet stoi **na końcu** przeczenia albo pytania: Have you eaten **yet**?',
        },
        {
          type: 'examples',
          items: [
            { en: 'I have never been to Italy.', pl: 'Nigdy nie byłem we Włoszech.' },
            { en: 'She has already left.', pl: 'Ona już wyszła.' },
            { en: 'We have known each other for ten years.', pl: 'Znamy się od dziesięciu lat.' },
            { en: "I haven't had breakfast yet.", pl: 'Jeszcze nie jadłem śniadania.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I have seen him yesterday.',
          right: 'I saw him yesterday.',
          note: 'Z yesterday, last i ago używamy Past Simple, bo mówimy, kiedy to było.',
        },
        {
          type: 'mistake',
          wrong: 'I live here since 2010.',
          right: 'I have lived here since 2010.',
          note: 'Po polsku mówimy „mieszkam od”, ale po angielsku stan trwający do teraz to ==have lived==.',
        },
        {
          type: 'mistake',
          wrong: 'She have finished.',
          right: 'She has finished.',
          note: 'Przy he, she, it zawsze ==has==.',
        },
        {
          type: 'mistake',
          wrong: 'I have lived here since two years.',
          right: 'I have lived here for two years.',
          note: 'For stoi przed okresem (two years), a since przed początkiem (2020, Monday).',
        },
        {
          type: 'mistake',
          wrong: 'Did you ever eat sushi?',
          right: 'Have you ever eaten sushi?',
          note: 'W brytyjskim angielskim i w podręcznikach o doświadczenie w całym życiu pytamy w Present Perfect. Did you ever… usłyszysz w USA, ale ==Have you ever…== jest zawsze poprawne.',
        },
      ],
    },
    {
      title: 'Present Perfect czy Past Simple?',
      blocks: [
        {
          type: 'text',
          text: 'Present Perfect mówi o przeszłości ważnej **teraz** i nie podaje czasu. Past Simple mówi o **zakończonym** wydarzeniu, często z konkretnym czasem.',
        },
        {
          type: 'table',
          header: ['Present Perfect', 'Past Simple'],
          rows: [
            ['doświadczenie: I **have been** to Rome.', 'kiedy: I **went** to Rome in 2019.'],
            ['skutek teraz: He **has broken** his leg.', 'kiedy: He **broke** his leg last week.'],
            [
              'do teraz: We **have lived** here for two years.',
              'skończony okres: We **lived** there for two years.',
            ],
          ],
        },
        {
          type: 'tip',
          text: 'Często zaczynamy od Present Perfect, a szczegóły podajemy w Past Simple: I **have been** to Rome. I **went** there in 2019. Więcej w lekcji [[past-simple]].',
        },
        {
          type: 'text',
          text: 'Więcej przykładów i pułapek: [[present-perfect-vs-past-simple]].',
        },
      ],
    },
  ],
};
