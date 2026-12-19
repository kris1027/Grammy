import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: do for
// emphasis, leaving out verbs, so and not (I hope not), to on its own.

export const emphasisAndEllipsis: Lesson<TopicId> = {
  review: 'checked',
  related: ['questions', 'question-tags', 'cleft-sentences'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Czasem chcesz coś powiedzieć **mocniej**, a czasem **krócej**. Mocniej: dodajesz akcentowane do, does albo did. Krócej: pomijasz słowa, które już padły.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I do like your dress!', pl: 'Naprawdę podoba mi się twoja sukienka!' },
            { en: 'She did call you, I promise.', pl: 'Ona naprawdę dzwoniła, obiecuję.' },
            { en: '"Will it rain?" "I hope not."', pl: '– Będzie padać? – Mam nadzieję, że nie.' },
            {
              en: '"Can you help me?" "I\'d like to, but I can\'t."',
              pl: '– Pomożesz mi? – Chciałbym, ale nie mogę.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Podkreślenie',
          parts: ['do / does / did', 'forma podstawowa'],
        },
        {
          type: 'table',
          header: ['Skrót', 'Co zostaje'],
          rows: [
            ['krótka odpowiedź', 'sam pomocnik: Yes, I can.'],
            ['całe zdanie z that', 'so albo not: I hope so.'],
            ['czasownik po want, like', 'samo to: I want to.'],
          ],
        },
      ],
    },
    {
      title: 'do, does, did dla podkreślenia',
      blocks: [
        {
          type: 'text',
          text: 'W zdaniu twierdzącym zwykle nie ma do. Gdy je dodasz i mocno zaakcentujesz, brzmi jak „naprawdę”, „jednak” albo „przecież”. Czasownik wraca wtedy do formy podstawowej: does like, did go. W prośbie **do** brzmi ciepło i zachęcająco.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I do understand, really.', pl: 'Naprawdę rozumiem.' },
            {
              en: 'He does work hard, but he is slow.',
              pl: 'Naprawdę ciężko pracuje, ale jest powolny.',
            },
            {
              en: '"You didn\'t lock the door." "I did lock it!"',
              pl: '– Nie zamknąłeś drzwi. – Przecież zamknąłem!',
            },
            { en: 'Do sit down.', pl: 'Usiądź, proszę.' },
          ],
        },
        {
          type: 'tip',
          text: 'Do dodajesz tylko w Present Simple i Past Simple. W innych czasach mocniej akcentujesz pomocnik, który już stoi w zdaniu: ==I am listening!== znaczy „ależ słucham!”.',
        },
      ],
    },
    {
      title: 'Pomijanie czasownika',
      blocks: [
        {
          type: 'text',
          text: 'Żeby się nie powtarzać, zostawiasz sam pomocnik (be, have, do, can, will i inne), a resztę pomijasz. Tak działają krótkie odpowiedzi, **so do I** i **but … not**.',
        },
        {
          type: 'examples',
          items: [
            { en: '"Can you swim?" "Yes, I can."', pl: '– Umiesz pływać? – Tak, umiem.' },
            { en: "I've finished, but Tom hasn't.", pl: 'Ja skończyłem, ale Tom nie.' },
            { en: 'She likes jazz and so do I.', pl: 'Ona lubi jazz i ja też.' },
            { en: '"Who broke it?" "I did."', pl: '– Kto to zepsuł? – Ja.' },
            {
              en: 'He said he would call, and he did.',
              pl: 'Powiedział, że zadzwoni, i zadzwonił.',
            },
          ],
        },
      ],
    },
    {
      title: 'so, not i samo to',
      blocks: [
        {
          type: 'text',
          text: "Po think, hope, expect, guess i be afraid słowo **so** zastępuje całe zdanie z that. W przeczeniu think i expect mają zwykle don't … so, a hope i be afraid mają **not**. Po want, would like, try i need zostaje samo **to**.",
        },
        {
          type: 'table',
          header: ['Zdanie', 'Znaczenie'],
          rows: [
            ['I think so.', 'Myślę, że tak.'],
            ["I don't think so.", 'Nie sądzę.'],
            ['I hope so.', 'Mam nadzieję, że tak.'],
            ['I hope not.', 'Mam nadzieję, że nie.'],
            ["I'm afraid not.", 'Obawiam się, że nie.'],
            ["I'd love to.", 'Bardzo chętnie.'],
            ["I don't want to.", 'Nie chcę.'],
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'He does works hard.',
          right: 'He does work hard.',
          note: 'Po does czasownik jest bez -s.',
        },
        {
          type: 'mistake',
          wrong: 'I hope it.',
          right: 'I hope so.',
          note: 'Całe zdanie zastępuje so, nie it.',
        },
        {
          type: 'mistake',
          wrong: "I don't hope so.",
          right: 'I hope not.',
          note: 'Przy hope przeczenie to hope not.',
        },
        {
          type: 'mistake',
          wrong: "I'd like, but I'm busy.",
          right: "I'd like to, but I'm busy.",
          note: 'Po would like zostaje samo to.',
        },
      ],
    },
  ],
};
