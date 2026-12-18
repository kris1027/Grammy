import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: don't,
// let's, let me, making it polite. AI draft, for you to check.

export const imperatives: Lesson<TopicId> = {
  review: 'draft',
  related: ['requests-offers-permission', 'present-simple'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: "Tryb rozkazujący to sama **forma podstawowa** czasownika, bez osoby: ==Sit down.== Przeczenie tworzysz z **don't**, a propozycję z **let's**.",
        },
        {
          type: 'examples',
          items: [
            { en: 'Open the window, please.', pl: 'Otwórz okno, proszę.' },
            { en: "Don't touch it!", pl: 'Nie dotykaj tego!' },
            { en: "Let's go home.", pl: 'Chodźmy do domu.' },
            { en: 'Be careful.', pl: 'Uważaj.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['forma podstawowa', 'Wait here.'],
            ["don't + forma podstawowa", "Don't wait."],
            ["let's + forma podstawowa", "Let's wait."],
            ["let's not + forma podstawowa", "Let's not wait."],
            ['let me + forma podstawowa', 'Let me help you.'],
          ],
        },
        {
          type: 'text',
          text: "Forma jest ta sama dla jednej osoby i dla wielu: ==Sit down.== to „usiądź” i „usiądźcie”. Z **be** też: ==Be quiet.==, ==Don't be late.==",
        },
      ],
    },
    {
      title: "let's i let me",
      blocks: [
        {
          type: 'list',
          items: [
            "**let's** (let us) to propozycja dla ciebie i dla innych: „chodźmy”, „zróbmy”.",
            '**let me** to „pozwól mi”, „daj, ja to zrobię”, gdy proponujesz pomoc albo prosisz o chwilę.',
            '**let him / her / them** to „niech on / ona / oni”.',
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "Let's have a break.", pl: 'Zróbmy przerwę.' },
            { en: "Let's not argue.", pl: 'Nie kłóćmy się.' },
            { en: 'Let me think.', pl: 'Daj mi pomyśleć.' },
            { en: 'Let me carry that bag.', pl: 'Daj, poniosę tę torbę.' },
          ],
        },
        {
          type: 'tip',
          text: "Na propozycję z let's odpowiadasz krótko: ==Yes, let's.== albo ==No, let's not.==",
        },
      ],
    },
    {
      title: 'Jak mówić uprzejmie',
      blocks: [
        {
          type: 'text',
          text: 'Sam tryb rozkazujący brzmi po angielsku ostro, nawet z **please**. Wobec obcych i w pracy zwykle zamieniasz go na pytanie.',
        },
        {
          type: 'table',
          header: ['Bezpośrednio', 'Uprzejmiej'],
          rows: [
            ['Close the door.', 'Could you close the door?'],
            ['Wait a moment.', 'Can you wait a moment?'],
            ['Help me.', 'Would you help me, please?'],
          ],
        },
        {
          type: 'list',
          items: [
            '**please** stawiasz na początku albo na końcu: ==Please sit down.==, ==Sit down, please.==',
            'Tryb rozkazujący jest w porządku w instrukcjach, przepisach, ostrzeżeniach i wśród bliskich: ==Turn left.==, ==Mix the eggs.==',
            '**Do** przed czasownikiem robi zaproszenie cieplejszym: ==Do come in!== to „ależ wejdź!”.',
          ],
        },
        {
          type: 'tip',
          text: 'Więcej o uprzejmych prośbach: [[requests-offers-permission]]',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Not touch it!',
          right: "Don't touch it!",
          note: "Przeczenie w trybie rozkazującym zawsze tworzysz z don't, nawet z be: Don't be late.",
        },
        {
          type: 'mistake',
          wrong: 'You sit down!',
          right: 'Sit down!',
          note: 'W poleceniu zwykle nie mówisz you. Z you brzmi to jak zirytowany rozkaz.',
        },
        {
          type: 'mistake',
          wrong: "Let's to go.",
          right: "Let's go.",
          note: "Po let's i let me stoi forma podstawowa bez to.",
        },
        {
          type: 'mistake',
          wrong: 'Give me the salt.',
          right: 'Could you pass me the salt, please?',
          note: 'Po polsku „podaj sól” jest w porządku. Po angielsku przy stole i wobec obcych brzmi to niegrzecznie, lepiej zapytać.',
        },
      ],
    },
  ],
};
