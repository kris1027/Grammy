import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: may I,
// shall I, would you like, would you mind, be allowed to. AI draft, for you to check.

export const requestsOffersPermission: Lesson<TopicId> = {
  review: 'draft',
  related: ['can-could-be-able-to', 'imperatives', 'gerunds-and-infinitives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Po angielsku prośby, propozycje i pytania o zgodę zwykle są **pytaniami** z can, could, would, may albo shall. Im dłuższe pytanie, tym grzeczniej brzmi.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Can you help me?', pl: 'Pomożesz mi?' },
            { en: 'Could I ask you something?', pl: 'Czy mogę o coś zapytać?' },
            { en: 'Would you like some tea?', pl: 'Napijesz się herbaty?' },
            { en: 'Shall I open the window?', pl: 'Otworzyć okno?' },
          ],
        },
      ],
    },
    {
      title: 'Prośby',
      blocks: [
        {
          type: 'table',
          header: ['Prośba', 'Jak brzmi'],
          rows: [
            ['Can you…?', 'zwykle, wśród znajomych'],
            ['Could you…?', 'grzecznie'],
            ['Would you…?', 'grzecznie'],
            ['Would you mind + -ing?', 'bardzo grzecznie'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Could you speak more slowly?', pl: 'Czy mógłbyś mówić wolniej?' },
            { en: 'Would you mind closing the door?', pl: 'Czy mógłbyś zamknąć drzwi?' },
            { en: 'Would you mind if I sat here?', pl: 'Czy mogę tu usiąść?' },
          ],
        },
        {
          type: 'tip',
          text: 'Would you mind znaczy dosłownie „czy masz coś przeciwko”. Zgadzasz się więc, mówiąc **nie**: ==No, not at all.==',
        },
      ],
    },
    {
      title: 'Pytanie o zgodę',
      blocks: [
        {
          type: 'table',
          header: ['Pytanie', 'Jak brzmi'],
          rows: [
            ['Can I…?', 'zwykle'],
            ['Could I…?', 'grzecznie'],
            ['May I…?', 'bardzo grzecznie, oficjalnie'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Can I use your phone?', pl: 'Mogę skorzystać z twojego telefonu?' },
            { en: 'May I come in?', pl: 'Czy mogę wejść?' },
            { en: "Sorry, you can't park here.", pl: 'Przepraszam, tu nie można parkować.' },
          ],
        },
        {
          type: 'text',
          text: 'O przepisach i o tym, na co ktoś pozwala, mówisz też **be allowed to**. Ma wszystkie czasy, więc pasuje tam, gdzie can nie ma formy.',
        },
        {
          type: 'examples',
          items: [
            {
              en: "We aren't allowed to use phones at work.",
              pl: 'W pracy nie wolno nam używać telefonów.',
            },
            { en: 'Were you allowed to stay out late?', pl: 'Czy pozwalano ci wracać późno?' },
            {
              en: "You'll be allowed to vote next year.",
              pl: 'W przyszłym roku będziesz mógł głosować.',
            },
          ],
        },
      ],
    },
    {
      title: 'Propozycje',
      blocks: [
        {
          type: 'table',
          header: ['Propozycja', 'Znaczenie'],
          rows: [
            ['Would you like + rzeczownik?', 'czy chcesz…?'],
            ['Would you like to + forma?', 'czy chcesz coś zrobić?'],
            ['Shall I…?', 'czy mam…? (pomoc)'],
            ['Shall we…?', 'może razem…?'],
            ["I'll… / Let me…", 'zrobię to'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Would you like a sandwich?', pl: 'Chcesz kanapkę?' },
            { en: 'Would you like to join us?', pl: 'Chcesz do nas dołączyć?' },
            { en: 'Shall I carry your bag?', pl: 'Ponieść ci torbę?' },
            { en: 'Shall we go?', pl: 'Idziemy?' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Do you want a coffee? (do obcej osoby)',
          right: 'Would you like a coffee?',
          note: 'Do you want brzmi wobec obcych zbyt bezpośrednio. Would you like jest uprzejme.',
        },
        {
          type: 'mistake',
          wrong: 'Would you mind to open the window?',
          right: 'Would you mind opening the window?',
          note: 'Po mind zawsze stoi -ing.',
        },
        {
          type: 'mistake',
          wrong: 'Would you mind helping me? Yes, of course.',
          right: 'Would you mind helping me? No, of course not.',
          note: 'Yes znaczyłoby „tak, mam coś przeciwko”. Zgadzasz się, mówiąc no.',
        },
        {
          type: 'mistake',
          wrong: 'You are not allow to smoke here.',
          right: "You aren't allowed to smoke here.",
          note: 'W be allowed to jest allowed, z -ed.',
        },
      ],
    },
  ],
};
