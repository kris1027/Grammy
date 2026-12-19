import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: no will,
// as soon as, until, by the time, while.

export const timeClauses: Lesson<TopicId> = {
  review: 'checked',
  related: ['first-conditional', 'linking-words', 'past-continuous'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Zdanie czasowe zaczyna się od **when, before, after, as soon as, until** i mówi, kiedy coś się dzieje. O przyszłości mówisz w nim w **Present Simple**, a nie z will, choć po polsku jest czas przyszły.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'll call you when I get home.", pl: 'Zadzwonię, kiedy wrócę do domu.' },
            { en: 'Wash your hands before you eat.', pl: 'Umyj ręce, zanim zjesz.' },
            { en: 'We left after the film ended.', pl: 'Wyszliśmy, gdy film się skończył.' },
            { en: 'Wait here until I come back.', pl: 'Czekaj tu, aż wrócę.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'O przyszłości',
          parts: ['zdanie z will', 'when', 'Present Simple'],
        },
        {
          type: 'table',
          header: ['Zdanie główne', 'Zdanie czasowe'],
          rows: [
            ["I'll tell her", 'when I see her.'],
            ["We'll eat", 'after you arrive.'],
            ["I'll text you", 'as soon as I land.'],
            ["Don't go", 'until I say so.'],
          ],
        },
        {
          type: 'tip',
          text: "Zdanie czasowe może stać na początku. Wtedy po nim stawiasz przecinek: ==When I see her, I'll tell her.==",
        },
      ],
    },
    {
      title: 'Słowa czasowe',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Znaczenie'],
          rows: [
            ['when', 'kiedy, gdy'],
            ['while', 'podczas gdy, w czasie gdy'],
            ['before / after', 'zanim / po tym, jak'],
            ['as soon as', 'jak tylko, gdy tylko'],
            ['until (till)', 'aż, dopóki nie'],
            ['by the time', 'zanim, do czasu, gdy'],
          ],
        },
        {
          type: 'text',
          text: '**until** po angielsku nie ma przeczenia, choć po polsku mówisz „dopóki **nie**”. **by the time** znaczy, że coś stanie się **wcześniej**, niż nastąpi drugie.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'll wait until you're ready.", pl: 'Poczekam, aż będziesz gotowy.' },
            {
              en: 'By the time we arrived, the film had started.',
              pl: 'Zanim dotarliśmy, film już się zaczął.',
            },
            { en: 'Call me as soon as you know.', pl: 'Zadzwoń, gdy tylko będziesz wiedzieć.' },
          ],
        },
      ],
    },
    {
      title: 'while i when',
      blocks: [
        {
          type: 'text',
          text: '**while** mówi o czymś, co **trwało**, więc stoi zwykle z czasem Continuous. **when** mówi o krótkiej chwili, która to przerwała.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'The phone rang while I was cooking.',
              pl: 'Telefon zadzwonił, kiedy gotowałem.',
            },
            { en: 'I was cooking when the phone rang.', pl: 'Gotowałem, kiedy zadzwonił telefon.' },
            { en: 'While you were out, Anna called.', pl: 'Kiedy cię nie było, dzwoniła Anna.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "I'll call you when I will get home.",
          right: "I'll call you when I get home.",
          note: 'Po when, before, after i as soon as nie ma will.',
        },
        {
          type: 'mistake',
          wrong: "Wait until I don't come back.",
          right: 'Wait until I come back.',
          note: 'until już znaczy „dopóki nie”, nie dodajesz not.',
        },
        {
          type: 'mistake',
          wrong: 'Before you will leave, close the window.',
          right: 'Before you leave, close the window.',
          note: 'Przyszłość w zdaniu czasowym to Present Simple.',
        },
      ],
    },
  ],
};
