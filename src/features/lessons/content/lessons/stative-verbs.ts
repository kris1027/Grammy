import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: groups,
// verbs with two meanings (think, have, see). Covers the stative part of the deferred
// "Present Simple B1 extras".

export const stativeVerbs: Lesson<TopicId> = {
  review: 'checked',
  related: ['present-simple-vs-continuous', 'present-continuous', 'present-simple'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Czasowniki statyczne opisują **stan**, a nie czynność: co wiesz, lubisz, masz albo czujesz. Zwykle nie używasz ich w czasach **Continuous**, nawet gdy mówisz o „teraz”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I know the answer.', pl: 'Znam odpowiedź.' },
            { en: 'She wants a coffee.', pl: 'Ona chce kawę.' },
            { en: 'This bag belongs to me.', pl: 'Ta torba należy do mnie.' },
            { en: 'I understand you now.', pl: 'Teraz cię rozumiem.' },
          ],
        },
      ],
    },
    {
      title: 'Grupy',
      blocks: [
        {
          type: 'table',
          header: ['Grupa', 'Czasowniki'],
          rows: [
            ['uczucia i upodobania', 'like, love, hate, prefer, want, need'],
            ['myśli i wiedza', 'know, believe, understand, remember'],
            ['posiadanie', 'have (mieć), own, belong'],
            ['zmysły', 'see, hear, smell, taste'],
            ['cechy i wygląd', 'seem, look like, cost, weigh'],
            ['bycie i zawieranie', 'be, contain, mean, depend'],
          ],
        },
        {
          type: 'tip',
          text: "Prosty test: czy da się to „robić” przez chwilę i przestać? Jeśli nie, to zwykle stan, więc Present Simple: ==I need help.==, nie „I'm needing help”.",
        },
      ],
    },
    {
      title: 'Czasowniki o dwóch znaczeniach',
      blocks: [
        {
          type: 'text',
          text: 'Niektóre czasowniki raz są stanem, a raz czynnością. Gdy są czynnością, mogą mieć -ing.',
        },
        {
          type: 'table',
          header: ['Stan', 'Czynność'],
          rows: [
            ["I think it's good. (sądzę)", "I'm thinking. (zastanawiam się)"],
            ['I have a car. (mam)', "I'm having lunch. (jem)"],
            ['I see what you mean. (rozumiem)', "I'm seeing Anna. (spotykam się)"],
            ['It tastes good. (smakuje)', "He's tasting it. (próbuje)"],
            ['You look tired. (wyglądasz)', "I'm looking at it. (patrzę)"],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'What do you think of it?', pl: 'Co o tym sądzisz?' },
            { en: 'What are you thinking about?', pl: 'O czym myślisz?' },
            { en: "We're having a party on Friday.", pl: 'W piątek robimy imprezę.' },
          ],
        },
      ],
    },
    {
      title: 'Wyjątki z -ing',
      blocks: [
        {
          type: 'list',
          items: [
            "**I'm loving it** i podobne zwroty to luźna mowa, nie reguła. W nauce trzymaj się ==I love it.==",
            "Gdy mówisz o zmianie, która trwa, -ing czasem pasuje: ==I'm liking this city more and more.==",
            "**feel** o samopoczuciu pasuje w obu formach: ==I feel fine.== i ==I'm feeling fine.==",
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'How are you feeling today?', pl: 'Jak się dziś czujesz?' },
            { en: 'How do you feel today?', pl: 'Jak się dziś czujesz?' },
            { en: "I'm liking this city more and more.", pl: 'Coraz bardziej lubię to miasto.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "I'm knowing the answer.",
          right: 'I know the answer.',
          note: 'Know to stan, więc nie ma -ing, nawet gdy chodzi o teraz.',
        },
        {
          type: 'mistake',
          wrong: "I'm not understanding.",
          right: "I don't understand.",
          note: 'Po polsku „nie rozumiem” brzmi jak teraz, ale po angielsku understand to stan: Present Simple.',
        },
        {
          type: 'mistake',
          wrong: 'This book is belonging to Tom.',
          right: 'This book belongs to Tom.',
          note: 'Belong oznacza posiadanie, czyli stan.',
        },
        {
          type: 'mistake',
          wrong: "I'm wanting a coffee.",
          right: 'I want a coffee.',
          note: 'Want nie ma formy -ing w zwykłej mowie.',
        },
      ],
    },
  ],
};
