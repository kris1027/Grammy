import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: -ing, past
// participle, having done, shortened relative clauses, same subject rule.

export const participleClauses: Lesson<TopicId> = {
  review: 'checked',
  related: ['relative-clauses', 'time-clauses', 'passive-voice'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Imiesłów pozwala połączyć dwa zdania w jedno: zamiast **When I was walking home, I met Tom** mówisz **Walking home, I met Tom**. Obie części muszą mieć ten sam podmiot. Brzmi to zgrabnie, zwłaszcza w piśmie.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Walking home, I met Tom.', pl: 'Idąc do domu, spotkałem Toma.' },
            {
              en: 'Built in 1900, the house needs repairs.',
              pl: 'Ten dom, zbudowany w 1900 roku, wymaga remontu.',
            },
            { en: 'Having finished work, she went out.', pl: 'Skończywszy pracę, wyszła.' },
            {
              en: 'The man sitting there is my uncle.',
              pl: 'Mężczyzna, który tam siedzi, to mój wujek.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Imiesłów', 'Znaczenie'],
          rows: [
            ['-ing (doing)', 'czynne, w tym samym czasie'],
            ['trzecia forma (done)', 'bierne'],
            ['having + trzecia forma', 'czynne, wcześniej'],
          ],
        },
      ],
    },
    {
      title: '-ing: w tym samym czasie',
      blocks: [
        {
          type: 'text',
          text: 'Forma z **-ing** zastępuje zdanie z when, while, because albo and. Mówi, co podmiot robił w tym samym czasie albo dlaczego coś zrobił. Przeczenie to **not** na samym początku.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Feeling tired, I went to bed.', pl: 'Czując zmęczenie, poszedłem spać.' },
            {
              en: 'Opening the door, she saw a stranger.',
              pl: 'Otwierając drzwi, zobaczyła obcego.',
            },
            {
              en: 'Not knowing what to do, he called his dad.',
              pl: 'Nie wiedząc, co robić, zadzwonił do taty.',
            },
            { en: 'She ran out, slamming the door.', pl: 'Wybiegła, trzaskając drzwiami.' },
          ],
        },
      ],
    },
    {
      title: 'Trzecia forma i having done',
      blocks: [
        {
          type: 'text',
          text: '**Trzecia forma** ma znaczenie bierne: ktoś coś zrobił z podmiotem. **Having** + trzecia forma mówi, że jedna czynność skończyła się przed drugą.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Written in 1813, the book is still popular.',
              pl: 'Ta książka, napisana w 1813 roku, wciąż jest popularna.',
            },
            { en: 'Shocked by the news, he sat down.', pl: 'Wstrząśnięty wiadomością, usiadł.' },
            {
              en: "Having lost my keys, I couldn't get in.",
              pl: 'Zgubiwszy klucze, nie mogłem wejść.',
            },
            {
              en: "Having seen the film, I didn't want to read the book.",
              pl: 'Po obejrzeniu filmu nie chciałem już czytać książki.',
            },
          ],
        },
      ],
    },
    {
      title: 'Skrócone zdania względne',
      blocks: [
        {
          type: 'text',
          text: 'Zdanie z who, which albo that możesz skrócić: pomijasz je razem z be. Przy znaczeniu czynnym zostaje -ing, przy biernym trzecia forma. Więcej o takich zdaniach znajdziesz w [[relative-clauses]].',
        },
        {
          type: 'table',
          header: ['Pełne zdanie', 'Skrócone'],
          rows: [
            ['the girl who is talking', 'the girl talking'],
            ['people who live here', 'people living here'],
            ['a car which was made in Japan', 'a car made in Japan'],
            ['the email that was sent to you', 'the email sent to you'],
          ],
        },
      ],
    },
    {
      title: 'Ten sam podmiot',
      blocks: [
        {
          type: 'text',
          text: 'Imiesłów na początku zawsze opisuje podmiot głównego zdania. Gdy podmioty są różne, zostaw pełne zdanie z when, because albo after. Po polsku działa to tak samo: „idąc” i „zrobiwszy” też muszą pasować do podmiotu.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Walking to school, I saw an accident.',
              pl: 'Idąc do szkoły, zobaczyłem wypadek.',
              note: 'Dobrze: to ja szedłem i ja zobaczyłem.',
            },
            {
              en: 'When I was walking to school, it started to rain.',
              pl: 'Kiedy szedłem do szkoły, zaczęło padać.',
              note: 'Podmioty są różne (I i it), więc zostaje pełne zdanie.',
            },
            {
              en: 'Having eaten, we went for a walk.',
              pl: 'Po jedzeniu poszliśmy na spacer.',
              note: 'My jedliśmy i my poszliśmy.',
            },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Walking home, it started to rain.',
          right: 'As I was walking home, it started to rain.',
          note: 'Deszcz nie szedł do domu: podmioty są różne.',
        },
        {
          type: 'mistake',
          wrong: 'Writing in 1813, the book is still popular.',
          right: 'Written in 1813, the book is still popular.',
          note: 'Książkę ktoś napisał, więc znaczenie jest bierne: trzecia forma.',
        },
        {
          type: 'mistake',
          wrong: "Don't knowing what to say, I left.",
          right: 'Not knowing what to say, I left.',
          note: 'Przeczenie to samo not, bez do.',
        },
      ],
    },
  ],
};
