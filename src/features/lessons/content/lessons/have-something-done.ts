import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: have and
// get, tenses, bad events (had my phone stolen).

export const haveSomethingDone: Lesson<TopicId> = {
  review: 'checked',
  related: ['passive-voice', 'passive-tenses-and-modals', 'irregular-verbs'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**Have** + rzecz + trzecia forma znaczy, że ktoś robi coś **dla ciebie**, zwykle za pieniądze. Ty tego nie robisz sam.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I had my hair cut.', pl: 'Ostrzygłem się u fryzjera.' },
            { en: "We're having the kitchen painted.", pl: 'Malują nam kuchnię.' },
            { en: 'She has her car washed every week.', pl: 'Co tydzień oddaje auto do myjni.' },
            { en: 'I need to have my eyes tested.', pl: 'Muszę zbadać wzrok.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['have', '+ rzecz', '+ trzecia forma'],
        },
        {
          type: 'table',
          header: ['Zdanie', 'Kto to robi?'],
          rows: [
            ['I cut my hair.', 'ja sam'],
            ['I had my hair cut.', 'fryzjer'],
          ],
        },
        {
          type: 'tip',
          text: 'Po polsku mówisz „obciąłem włosy”, choć zrobił to fryzjer. Po angielsku ==I cut my hair== znaczy, że sam wziąłeś nożyczki. Trzecie formy znajdziesz w lekcji [[irregular-verbs]].',
        },
      ],
    },
    {
      title: 'W różnych czasach',
      blocks: [
        {
          type: 'table',
          header: ['Czas', 'Przykład'],
          rows: [
            ['Present Simple', 'I have it cleaned.'],
            ['Present Continuous', "I'm having it cleaned."],
            ['Past Simple', 'I had it cleaned.'],
            ['Present Perfect', "I've had it cleaned."],
            ['will', "I'll have it cleaned."],
            ['be going to', "I'm going to have it cleaned."],
          ],
        },
        {
          type: 'tip',
          text: "Zmienia się tylko **have**. Przeczenia i pytania robisz jak przy zwykłym have, z do i did: ==Did you have your hair cut?== ==I didn't have it repaired.==",
        },
      ],
    },
    {
      title: 'get something done',
      blocks: [
        {
          type: 'text',
          text: 'W mowie zamiast have często mówisz **get**. Znaczy to samo, tylko brzmi luźniej.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I need to get my phone fixed.', pl: 'Muszę oddać telefon do naprawy.' },
            { en: 'Where did you get your hair done?', pl: 'Gdzie robiłaś włosy?' },
            { en: 'We finally got the windows cleaned.', pl: 'W końcu ktoś nam umył okna.' },
          ],
        },
      ],
    },
    {
      title: 'Gdy spotkało cię coś złego',
      blocks: [
        {
          type: 'text',
          text: 'Tej samej budowy używasz, gdy ktoś zrobił ci coś złego. Wtedy nikt tego nie zamawiał, po prostu cię to spotkało.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I had my phone stolen.', pl: 'Ukradziono mi telefon.' },
            { en: 'He had his nose broken in a fight.', pl: 'Złamali mu nos w bójce.' },
            { en: 'They had their house broken into.', pl: 'Ktoś się do nich włamał.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I had cut my hair.',
          right: 'I had my hair cut.',
          note: 'Rzecz stoi przed trzecią formą. I had cut to Past Perfect: sam obciąłem.',
        },
        {
          type: 'mistake',
          wrong: "I cut my hair at the hairdresser's.",
          right: "I had my hair cut at the hairdresser's.",
          note: 'Fryzjer to robi, więc lepiej have something done. W mowie usłyszysz też I cut my hair, ale to zwykle znaczy, że strzyżesz się sam.',
        },
        {
          type: 'mistake',
          wrong: 'I had my phone steal.',
          right: 'I had my phone stolen.',
          note: 'Na końcu zawsze trzecia forma.',
        },
      ],
    },
  ],
};
