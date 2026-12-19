import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: spelling,
// irregular plurals, always plural (trousers), singular with -s (news), group nouns (the team
// is or are).

export const pluralNouns: Lesson<TopicId> = {
  review: 'checked',
  related: ['countable-and-uncountable', 'articles', 'possessive-s-and-of'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Liczbę mnogą zwykle tworzysz, dodając **-s** na końcu: one book, two books. Kilka końcówek zmienia pisownię, a kilkanaście częstych słów ma formę **nieregularną**: man, men. Przymiotnik przed rzeczownikiem się nie zmienia: ==a big house, big houses==.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I have two brothers.', pl: 'Mam dwóch braci.' },
            { en: 'These boxes are heavy.', pl: 'Te pudła są ciężkie.' },
            { en: 'Three children are playing outside.', pl: 'Troje dzieci bawi się na dworze.' },
            { en: 'My feet hurt.', pl: 'Bolą mnie stopy.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Zwykła liczba mnoga',
          parts: ['rzeczownik', '+ -s'],
        },
        {
          type: 'table',
          caption: 'Pisownia',
          header: ['Końcówka', 'Co dodajesz', 'Przykład'],
          rows: [
            ['większość słów', '-s', 'car, cars'],
            ['-s, -ss, -sh, -ch, -x', '-es', 'bus, buses; box, boxes'],
            ['spółgłoska + -y', '-y zmienia się w -ies', 'city, cities'],
            ['samogłoska + -y', '-s', 'day, days; boy, boys'],
            ['-f, -fe', 'zwykle -ves', 'leaf, leaves; knife, knives'],
            ['-o', 'często -es', 'potato, potatoes'],
          ],
        },
        {
          type: 'tip',
          text: 'Wyjątki od -o: ==photos==, ==pianos==, ==radios==. Wyjątki od -f: ==roofs==, ==chefs==.',
        },
      ],
    },
    {
      title: 'Formy nieregularne',
      blocks: [
        {
          type: 'table',
          header: ['Pojedyncza', 'Mnoga', 'Po polsku'],
          rows: [
            ['man', 'men', 'mężczyzna'],
            ['woman', 'women', 'kobieta'],
            ['child', 'children', 'dziecko'],
            ['person', 'people', 'osoba, ludzie'],
            ['foot', 'feet', 'stopa'],
            ['tooth', 'teeth', 'ząb'],
            ['mouse', 'mice', 'mysz'],
            ['sheep', 'sheep', 'owca'],
            ['fish', 'fish', 'ryba'],
          ],
        },
        {
          type: 'text',
          text: 'Uwaga na wymowę: ==women== czytasz mniej więcej „łimin”. **Sheep** i **fish** w liczbie mnogiej wyglądają tak samo jak w pojedynczej.',
        },
      ],
    },
    {
      title: 'Zawsze mnoga, a z -s pojedyncza',
      blocks: [
        {
          type: 'text',
          text: 'Niektóre rzeczy z **dwóch części** są w angielskim zawsze w liczbie mnogiej: trousers, jeans, glasses, scissors. Żeby je policzyć, mówisz ==a pair of==. Z kolei **news**, **maths** i **physics** kończą się na -s, ale czasownik stoi po nich w liczbie pojedynczej.',
        },
        {
          type: 'examples',
          items: [
            { en: 'My jeans are too long.', pl: 'Moje dżinsy są za długie.' },
            { en: 'I bought two pairs of trousers.', pl: 'Kupiłem dwie pary spodni.' },
            {
              en: 'The news is good.',
              pl: 'Wiadomości są dobre.',
              note: 'Po polsku liczba mnoga, po angielsku pojedyncza.',
            },
            { en: 'Maths is my favourite subject.', pl: 'Matematyka to mój ulubiony przedmiot.' },
          ],
        },
      ],
    },
    {
      title: 'Grupy ludzi',
      blocks: [
        {
          type: 'text',
          text: 'Po słowach jak **team**, **family**, **government** i **company** w brytyjskim angielskim możesz użyć **is** albo **are**. **Is** traktuje grupę jako całość, **are** myśli o ludziach w niej. W amerykańskim zwykle jest **is**. Słowo **police** łączy się zawsze z **are**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'The team is very strong this year.',
              pl: 'Drużyna jest w tym roku bardzo silna.',
            },
            {
              en: 'My family are all doctors.',
              pl: 'Wszyscy w mojej rodzinie są lekarzami.',
              note: 'Myślisz o poszczególnych osobach.',
            },
            { en: 'The police are here.', pl: 'Policja jest tutaj.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'There are three childs.',
          right: 'There are three children.',
          note: 'Child ma nieregularną liczbę mnogą.',
        },
        {
          type: 'mistake',
          wrong: 'The news are bad.',
          right: 'The news is bad.',
          note: 'News łączy się z czasownikiem w liczbie pojedynczej.',
        },
        {
          type: 'mistake',
          wrong: 'I need a new trouser.',
          right: 'I need new trousers.',
          note: 'Trousers są zawsze w liczbie mnogiej. Możesz też powiedzieć a new pair of trousers.',
        },
        {
          type: 'mistake',
          wrong: 'They are goods friends.',
          right: 'They are good friends.',
          note: 'Przymiotnik nie dostaje -s w liczbie mnogiej.',
        },
      ],
    },
  ],
};
