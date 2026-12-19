import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: some, any,
// no and every with one, thing and where; singular verb.

export const somethingAnythingNothing: Lesson<TopicId> = {
  review: 'checked',
  related: ['some-and-any', 'negatives', 'all-every-each-both'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Słowa „ktoś, coś, gdzieś” budujesz z **some, any, no, every** i końcówki **-one** (osoba), **-thing** (rzecz) albo **-where** (miejsce). Działają tak samo jak some i any, a w zdaniu może być **tylko jedno przeczenie**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Someone is at the door.', pl: 'Ktoś jest przy drzwiach.' },
            { en: 'Did you buy anything?', pl: 'Kupiłeś coś?' },
            { en: 'I saw nothing.', pl: 'Nic nie widziałem.' },
            { en: 'Everybody likes her.', pl: 'Wszyscy ją lubią.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Osoba', 'Rzecz', 'Miejsce'],
          rows: [
            ['someone', 'something', 'somewhere'],
            ['anyone', 'anything', 'anywhere'],
            ['no one', 'nothing', 'nowhere'],
            ['everyone', 'everything', 'everywhere'],
          ],
        },
        {
          type: 'tip',
          text: '**-body** znaczy to samo co **-one**: ==somebody = someone==, ==nobody = no one==. **no one** piszesz osobno, a resztę razem.',
        },
      ],
    },
    {
      title: 'some- czy any-?',
      blocks: [
        {
          type: 'text',
          text: 'Jak przy some i any: **some-** w zdaniach twierdzących, propozycjach i prośbach, **any-** w pytaniach i przeczeniach z not. W zdaniu twierdzącym **any-** znaczy „ktokolwiek, cokolwiek, gdziekolwiek”.',
        },
        {
          type: 'examples',
          items: [
            { en: "Let's go somewhere warm.", pl: 'Jedźmy gdzieś, gdzie jest ciepło.' },
            { en: 'Is anyone here?', pl: 'Jest tu ktoś?' },
            {
              en: 'Would you like something to drink?',
              pl: 'Napijesz się czegoś?',
              note: 'Propozycja.',
            },
            { en: "I didn't tell anybody.", pl: 'Nikomu nie powiedziałem.' },
            { en: 'You can sit anywhere.', pl: 'Możesz usiąść gdziekolwiek.' },
          ],
        },
      ],
    },
    {
      title: 'Tylko jedno przeczenie',
      blocks: [
        {
          type: 'text',
          text: 'Po polsku mówisz „**nikt nic nie** wie”, a po angielsku przeczenie stoi w zdaniu **raz**. Masz dwie drogi: **not + any-** albo samo **no-** z twierdzącym czasownikiem. Na początku zdania zawsze stoi **no-**.',
        },
        {
          type: 'list',
          items: [
            "I **didn't** see **anything**. = I saw **nothing**.",
            "She **doesn't** know **anyone**. = She knows **no one**.",
            '**Nobody** called. (na początku tylko no-)',
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "There's nothing in the fridge.", pl: 'W lodówce nic nie ma.' },
            { en: 'Nobody knows the answer.', pl: 'Nikt nie zna odpowiedzi.' },
            { en: "We aren't going anywhere.", pl: 'Nigdzie nie idziemy.' },
          ],
        },
      ],
    },
    {
      title: 'Czasownik w liczbie pojedynczej',
      blocks: [
        {
          type: 'text',
          text: 'Po wszystkich tych słowach czasownik jest w **liczbie pojedynczej**, także po **everyone** i **everything**, choć po polsku mówisz „wszyscy są”. Gdy potem wracasz do tej osoby, mówisz zwykle **they** i **their**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Everyone is here.', pl: 'Wszyscy są.' },
            { en: 'Everything was perfect.', pl: 'Wszystko było idealne.' },
            { en: 'Nobody has a car.', pl: 'Nikt nie ma samochodu.' },
            { en: 'Someone left their umbrella.', pl: 'Ktoś zostawił parasol.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "I didn't see nothing.",
          right: "I didn't see anything.",
          note: 'Jedno przeczenie w zdaniu: not z anything albo samo nothing.',
        },
        {
          type: 'mistake',
          wrong: "Nobody didn't come.",
          right: 'Nobody came.',
          note: 'Nobody już jest przeczeniem, więc czasownik jest twierdzący.',
        },
        {
          type: 'mistake',
          wrong: 'Everybody are happy.',
          right: 'Everybody is happy.',
          note: 'Po everybody i everyone czasownik jest w liczbie pojedynczej.',
        },
        {
          type: 'mistake',
          wrong: "Anybody doesn't know.",
          right: 'Nobody knows.',
          note: 'Na początku zdania przeczącego stoi no-, nie any-.',
        },
      ],
    },
  ],
};
