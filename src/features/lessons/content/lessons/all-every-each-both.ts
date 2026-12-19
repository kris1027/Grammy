import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: whole,
// either, neither, most of, verb number, other, another and the other.

export const allEveryEachBoth: Lesson<TopicId> = {
  review: 'checked',
  related: ['much-many-few-little', 'some-and-any', 'plural-nouns'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**all** mówi o całej grupie, **every** i **each** o każdym jej członku z osobna. **both**, **either** i **neither** dotyczą zawsze **dwóch** rzeczy. Po every i each rzeczownik i czasownik są w liczbie pojedynczej.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'All my friends like football.',
              pl: 'Wszyscy moi przyjaciele lubią piłkę nożną.',
            },
            { en: 'Every student has a book.', pl: 'Każdy uczeń ma książkę.' },
            { en: 'Both sisters live in Warsaw.', pl: 'Obie siostry mieszkają w Warszawie.' },
            { en: 'Neither answer is correct.', pl: 'Żadna z dwóch odpowiedzi nie jest poprawna.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Rzeczownik', 'Przykład'],
          rows: [
            ['all', 'mnoga albo niepoliczalny', 'all children, all water'],
            ['every', 'pojedyncza', 'every child is'],
            ['each', 'pojedyncza', 'each child is'],
            ['both', 'mnoga (dwie rzeczy)', 'both children are'],
            ['either, neither', 'pojedyncza (z dwóch)', 'either day is fine'],
          ],
        },
        {
          type: 'formula',
          label: 'Z of',
          parts: ['all / each / both / most', '+ of', '+ the / my / these', '+ rzeczownik'],
        },
        {
          type: 'tip',
          text: 'Przed zaimkiem of jest konieczne: ==all of us==, ==both of them==, ==each of you==. Every nie łączy się z of, mówisz ==every one of them==.',
        },
      ],
    },
    {
      title: 'every czy each?',
      blocks: [
        {
          type: 'text',
          text: 'Często znaczą to samo. **every** patrzy na całą grupę jak na sumę („wszyscy bez wyjątku”) i mówi o częstotliwości. **each** patrzy na każdego **osobno** i pasuje też do dwóch rzeczy.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I go swimming every day.', pl: 'Chodzę pływać codziennie.' },
            {
              en: 'Each player gets a shirt.',
              pl: 'Każdy zawodnik dostaje koszulkę.',
              note: 'Każdy po kolei, osobno.',
            },
            {
              en: 'She had a ring on each hand.',
              pl: 'Na każdej dłoni miała pierścionek.',
              note: 'Dwie dłonie, więc each, nie every.',
            },
          ],
        },
      ],
    },
    {
      title: 'both, either, neither',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Znaczenie', 'Para'],
          rows: [
            ['both', 'obie, oba, jedno i drugie', 'both … and'],
            ['either', 'jedno albo drugie, obojętnie', 'either … or'],
            ['neither', 'ani jedno, ani drugie', 'neither … nor'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Both my parents work.', pl: 'Oboje moi rodzice pracują.' },
            {
              en: 'You can sit on either side.',
              pl: 'Możesz usiąść po dowolnej stronie.',
            },
            {
              en: 'Neither of them speaks English.',
              pl: 'Żadne z nich nie mówi po angielsku.',
              note: 'Neither już zaprzecza, więc czasownik jest twierdzący.',
            },
            { en: "I don't like either of them.", pl: 'Nie lubię żadnego z nich (z dwóch).' },
          ],
        },
      ],
    },
    {
      title: 'all, whole, most',
      blocks: [
        {
          type: 'text',
          text: '**the whole** znaczy „cały” i stoi przed rzeczownikiem w liczbie pojedynczej: the whole day. **all** też tak działa z czasem: all day. **most** znaczy „większość”: z of, gdy mówisz o konkretnej grupie, bez of, gdy mówisz ogólnie.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I ate the whole cake.', pl: 'Zjadłem całe ciasto.' },
            { en: 'It rained all day.', pl: 'Padało cały dzień.' },
            { en: 'Most people like music.', pl: 'Większość ludzi lubi muzykę.' },
            {
              en: 'Most of my friends live nearby.',
              pl: 'Większość moich przyjaciół mieszka blisko.',
            },
          ],
        },
      ],
    },
    {
      title: 'other, another, the other',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Znaczenie', 'Przykład'],
          rows: [
            ['another + pojedyncza', 'jeszcze jeden, inny', 'another cup'],
            ['other + mnoga', 'inne', 'other people'],
            ['the other', 'ten drugi (z dwóch)', 'the other hand'],
            ['the others', 'pozostali', 'the others left'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Can I have another coffee?', pl: 'Mogę prosić jeszcze jedną kawę?' },
            { en: "Some people agree, other people don't.", pl: 'Jedni się zgadzają, inni nie.' },
            {
              en: 'One shoe is here. Where is the other one?',
              pl: 'Jeden but jest tutaj. Gdzie jest drugi?',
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
          wrong: 'Every students have a book.',
          right: 'Every student has a book.',
          note: 'Po every rzeczownik i czasownik są w liczbie pojedynczej.',
        },
        {
          type: 'mistake',
          wrong: "Neither of them doesn't know.",
          right: 'Neither of them knows.',
          note: 'Neither już zaprzecza. Po angielsku przeczenie jest w zdaniu tylko raz.',
        },
        {
          type: 'mistake',
          wrong: 'I need an other pen.',
          right: 'I need another pen.',
          note: 'Another piszesz razem, jako jedno słowo.',
        },
        {
          type: 'mistake',
          wrong: 'Both of us are not tired.',
          right: 'Neither of us is tired.',
          note: 'Gdy żadne z dwóch, mówisz neither, a nie both … not.',
        },
      ],
    },
  ],
};
