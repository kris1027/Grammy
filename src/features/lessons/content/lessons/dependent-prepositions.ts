import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: pairs that
// differ from Polish, preposition plus -ing, like or as, by or with for how something is done.

export const dependentPrepositions: Lesson<TopicId> = {
  review: 'checked',
  related: ['gerunds-and-infinitives', 'phrasal-verbs', 'passive-voice'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Wiele czasowników i przymiotników ma **stały przyimek**, którego nie wyprowadzisz z polskiego. Ucz się ich **w parach**: ==depend on==, ==good at==, ==listen to==.',
        },
        {
          type: 'examples',
          items: [
            { en: 'It depends on the weather.', pl: 'To zależy od pogody.' },
            { en: "She's good at maths.", pl: 'Ona jest dobra z matematyki.' },
            { en: "I'm listening to music.", pl: 'Słucham muzyki.' },
            { en: 'Are you afraid of dogs?', pl: 'Boisz się psów?' },
          ],
        },
      ],
    },
    {
      title: 'Pary inne niż po polsku',
      blocks: [
        {
          type: 'table',
          caption: 'Czasowniki',
          header: ['Po angielsku', 'Po polsku'],
          rows: [
            ['depend on', 'zależeć od'],
            ['listen to', 'słuchać (kogoś, czegoś)'],
            ['wait for', 'czekać na'],
            ['look for', 'szukać'],
            ['think about / of', 'myśleć o'],
            ['pay for', 'płacić za'],
            ['ask for', 'prosić o'],
            ['agree with', 'zgadzać się z'],
            ['arrive at / in', 'przyjechać do'],
          ],
        },
        {
          type: 'table',
          caption: 'Przymiotniki',
          header: ['Po angielsku', 'Po polsku'],
          rows: [
            ['good at', 'dobry w, dobry z'],
            ['interested in', 'zainteresowany'],
            ['afraid of', 'bać się'],
            ['proud of', 'dumny z'],
            ['married to', 'żonaty z, zamężna z'],
            ['different from', 'różny od, inny niż'],
            ['angry with (kimś)', 'zły na'],
            ['angry about (czymś)', 'zły o'],
          ],
        },
      ],
    },
    {
      title: 'Przyimek + -ing',
      blocks: [
        {
          type: 'text',
          text: 'Po przyimku czasownik ma **zawsze formę -ing**, nigdy to + czasownik. To dotyczy też takich par jak ==look forward to== i ==be used to==, gdzie **to** jest przyimkiem.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'm interested in learning Spanish.", pl: 'Chcę się uczyć hiszpańskiego.' },
            { en: 'Thank you for helping me.', pl: 'Dziękuję, że mi pomogłeś.' },
            { en: 'She is good at cooking.', pl: 'Ona dobrze gotuje.' },
            {
              en: "I'm looking forward to seeing you.",
              pl: 'Nie mogę się doczekać, aż cię zobaczę.',
            },
          ],
        },
      ],
    },
    {
      title: 'like czy as?',
      blocks: [
        {
          type: 'text',
          text: '**like** znaczy „**jak**, podobnie do” (porównanie, ale to nie to samo). **as** znaczy „**jako**”: ktoś naprawdę jest tym albo pełni taką rolę.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She works as a teacher.',
              pl: 'Ona pracuje jako nauczycielka.',
              note: 'Jest nauczycielką.',
            },
            {
              en: 'He talks like a teacher.',
              pl: 'On mówi jak nauczyciel.',
              note: 'Nie jest nim.',
            },
            { en: 'I used the box as a table.', pl: 'Użyłem pudła jako stołu.' },
            { en: 'You look like your mother.', pl: 'Wyglądasz jak twoja mama.' },
          ],
        },
      ],
    },
    {
      title: 'by czy with?',
      blocks: [
        {
          type: 'text',
          text: '**with** mówi, **czym** (jakim narzędziem) coś robisz. **by** mówi, **jakim sposobem** (by email, by card) albo **kto** coś zrobił w stronie biernej.',
        },
        {
          type: 'examples',
          items: [
            { en: 'He opened the door with a key.', pl: 'Otworzył drzwi kluczem.' },
            { en: 'Can I pay by card?', pl: 'Mogę zapłacić kartą?' },
            { en: 'I sent it by email.', pl: 'Wysłałem to mailem.' },
            { en: 'This book was written by my friend.', pl: 'Tę książkę napisał mój przyjaciel.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'It depends from the price.',
          right: 'It depends on the price.',
          note: 'Polskie „zależy od” to depend on.',
        },
        {
          type: 'mistake',
          wrong: "I'm waiting on the bus.",
          right: "I'm waiting for the bus.",
          note: 'Czekać na to wait for.',
        },
        {
          type: 'mistake',
          wrong: 'Listen me!',
          right: 'Listen to me!',
          note: 'Listen zawsze ma to przed tym, czego słuchasz.',
        },
        {
          type: 'mistake',
          wrong: "I'm interested to learn Spanish.",
          right: "I'm interested in learning Spanish.",
          note: 'Po przyimku stoi forma -ing.',
        },
        {
          type: 'mistake',
          wrong: 'She works like a nurse.',
          right: 'She works as a nurse.',
          note: 'Jeśli naprawdę jest pielęgniarką, mówisz as.',
        },
      ],
    },
  ],
};
