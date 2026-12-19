import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: at, on, in
// for places, to or no to (go home), across, through, by car.

export const prepositionsOfPlaceAndMovement: Lesson<TopicId> = {
  review: 'checked',
  related: ['prepositions-of-time', 'there-is-there-are', 'dependent-prepositions'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Gdzie coś **jest**, mówisz przez **at**, **on** albo **in**. Dokąd **idziesz**, mówisz przez **to** albo **into**. Po polsku „w”, „na” i „do” nie przekładają się na nie jeden do jednego.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'm at the station.", pl: 'Jestem na dworcu.' },
            { en: 'The keys are on the table.', pl: 'Klucze są na stole.' },
            { en: 'She lives in Poznań.', pl: 'Ona mieszka w Poznaniu.' },
            { en: "We're going to the cinema.", pl: 'Idziemy do kina.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Przyimek', 'Znaczenie', 'Przykład'],
          rows: [
            ['at', 'punkt, miejsce zdarzenia', 'at the bus stop, at work'],
            ['on', 'na powierzchni', 'on the wall, on the floor'],
            ['on', 'linia, piętro', 'on the left, on the 2nd floor'],
            ['in', 'w środku', 'in the box, in my bag'],
            ['in', 'miasto, kraj', 'in London, in Poland'],
          ],
        },
        {
          type: 'list',
          items: [
            '**at** home, **at** work, **at** school, **at** university',
            '**at** a party, **at** a concert (wydarzenie)',
            '**in** bed, **in** hospital, **in** the car',
            '**on** the bus, **on** the train, **on** a plane',
          ],
        },
      ],
    },
    {
      title: 'to czy bez to?',
      blocks: [
        {
          type: 'text',
          text: 'Po czasownikach ruchu (go, come, get) **dokąd** mówisz przez **to**. **into** znaczy „do środka”. Przed **home**, **here**, **there** nie ma żadnego przyimka.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I go to work by bus.', pl: 'Jeżdżę do pracy autobusem.' },
            { en: 'She walked into the room.', pl: 'Weszła do pokoju.' },
            { en: "Let's go home.", pl: 'Chodźmy do domu.' },
            { en: 'Come here!', pl: 'Chodź tutaj!' },
            { en: 'When did you get there?', pl: 'Kiedy tam dotarłeś?' },
          ],
        },
        {
          type: 'tip',
          text: '**arrive** łączy się z **at** (budynek) albo **in** (miasto, kraj), nigdy z to: ==We arrived in Rome.==',
        },
      ],
    },
    {
      title: 'across, through i inne',
      blocks: [
        {
          type: 'table',
          header: ['Przyimek', 'Po polsku', 'Przykład'],
          rows: [
            ['across', 'przez (na drugą stronę)', 'across the street'],
            ['through', 'przez (w środku)', 'through the forest'],
            ['along', 'wzdłuż', 'along the river'],
            ['past', 'obok, mijając', 'past the church'],
            ['over', 'nad, przez górą', 'over the wall'],
            ['under', 'pod', 'under the bridge'],
            ['out of', 'z (ze środka)', 'out of the house'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'We swam across the lake.', pl: 'Przepłynęliśmy przez jezioro.' },
            { en: 'The train goes through a tunnel.', pl: 'Pociąg jedzie przez tunel.' },
            { en: 'Walk past the bank and turn left.', pl: 'Miń bank i skręć w lewo.' },
          ],
        },
      ],
    },
    {
      title: 'by car, on foot',
      blocks: [
        {
          type: 'text',
          text: 'Środek transportu ogólnie to **by** bez a ani the: ==by car==, ==by bus==, ==by train==, ==by plane==. Pieszo to **on foot**. Gdy mówisz o konkretnym pojeździe, wracasz do in i on.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I usually go to work by bike.', pl: 'Zwykle jeżdżę do pracy rowerem.' },
            { en: 'She came on foot.', pl: 'Przyszła pieszo.' },
            { en: 'We went in my car.', pl: 'Pojechaliśmy moim samochodem.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "Let's go to home.",
          right: "Let's go home.",
          note: 'Przed home, here i there nie ma to.',
        },
        {
          type: 'mistake',
          wrong: 'We arrived to London.',
          right: 'We arrived in London.',
          note: 'Arrive łączy się z in albo at, nigdy z to.',
        },
        {
          type: 'mistake',
          wrong: 'I am on the work.',
          right: 'I am at work.',
          note: 'Polskie „w pracy” to at work, bez the.',
        },
        {
          type: 'mistake',
          wrong: 'I go to school with the bus.',
          right: 'I go to school by bus.',
          note: 'Środek transportu to by, bez the.',
        },
        {
          type: 'mistake',
          wrong: 'He lives on Warsaw.',
          right: 'He lives in Warsaw.',
          note: 'Miasto i kraj zawsze in.',
        },
      ],
    },
  ],
};
