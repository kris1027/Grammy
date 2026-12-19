import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: negative
// openers, not only, Had I known, Should you need.

export const inversion: Lesson<TopicId> = {
  review: 'checked',
  related: ['questions', 'third-conditional', 'second-conditional', 'cleft-sentences'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'W inwersji pomocnik staje **przed** podmiotem, jak w pytaniu, choć to nie jest pytanie. Robisz tak po przeczących słowach na początku zdania i w formalnych zdaniach bez if. Brzmi to oficjalnie albo dramatycznie.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Never have I seen such a mess.', pl: 'Nigdy nie widziałem takiego bałaganu.' },
            {
              en: 'Not only is she clever, but she is also kind.',
              pl: 'Jest nie tylko mądra, ale i miła.',
            },
            { en: 'Had I known, I would have helped.', pl: 'Gdybym wiedział, pomógłbym.' },
            { en: 'Should you need anything, call me.', pl: 'Gdybyś czegoś potrzebował, zadzwoń.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Inwersja',
          parts: ['słowo przeczące', 'pomocnik', 'podmiot', 'czasownik'],
        },
        {
          type: 'table',
          header: ['Zwykły szyk', 'Inwersja'],
          rows: [
            ['I have never seen it.', 'Never have I seen it.'],
            ['She rarely goes out.', 'Rarely does she go out.'],
            ['If I had known…', 'Had I known…'],
          ],
        },
        {
          type: 'tip',
          text: 'Gdy w zdaniu nie ma pomocnika (Present Simple, Past Simple), dodajesz do, does albo did, tak jak w [[questions|pytaniu]].',
        },
      ],
    },
    {
      title: 'Przeczące słowa na początku',
      blocks: [
        {
          type: 'table',
          header: ['Na początku', 'Przykład'],
          rows: [
            ['Never', 'Never have I felt so tired.'],
            ['Rarely, Seldom', 'Rarely do we eat out.'],
            ['Little', 'Little did he know.'],
            ['Only then', 'Only then did I understand.'],
            ['Not until', 'Not until later did I realise.'],
            ['Hardly … when', 'Hardly had I sat down when…'],
            ['No sooner … than', 'No sooner had we left than…'],
            ['At no time', 'At no time did I lie.'],
          ],
        },
        {
          type: 'tip',
          text: 'Inwersja jest tylko wtedy, gdy takie słowo stoi na samym początku. W środku zdania szyk jest zwykły: ==I have never seen it.==',
        },
      ],
    },
    {
      title: 'Not only … but also',
      blocks: [
        {
          type: 'text',
          text: '**Not only** na początku też wymaga inwersji, ale tylko w pierwszej części. Druga część z **but … also** ma zwykły szyk.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Not only did he lie, but he also stole.',
              pl: 'Nie tylko kłamał, ale też kradł.',
            },
            {
              en: "Not only is it cheap, but it's also fast.",
              pl: 'Jest nie tylko tani, ale i szybki.',
            },
            {
              en: 'Not only can she sing, but she can also dance.',
              pl: 'Umie nie tylko śpiewać, ale i tańczyć.',
            },
          ],
        },
      ],
    },
    {
      title: 'Had, Should, Were zamiast if',
      blocks: [
        {
          type: 'text',
          text: 'W formalnym stylu możesz pominąć **if** i postawić pomocnik na początku. **Had I…** to [[third-conditional|trzeci tryb warunkowy]], **Were I…** to [[second-conditional|drugi]], a **Should you…** znaczy „gdyby przypadkiem”. Przeczenie stoi po podmiocie i nie ma skrótu: **Had I not**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: "Had we left earlier, we wouldn't have missed it.",
              pl: 'Gdybyśmy wyszli wcześniej, nie przegapilibyśmy tego.',
            },
            {
              en: 'Should you have any questions, please contact us.',
              pl: 'W razie pytań prosimy o kontakt.',
            },
            {
              en: 'Were I in your position, I would accept.',
              pl: 'Na twoim miejscu przyjąłbym to.',
            },
            {
              en: "Had I not seen it, I wouldn't have believed it.",
              pl: 'Gdybym tego nie zobaczył, nie uwierzyłbym.',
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
          wrong: 'Never I have seen such a mess.',
          right: 'Never have I seen such a mess.',
          note: 'Po never na początku pomocnik idzie przed podmiot.',
        },
        {
          type: 'mistake',
          wrong: 'Rarely we go out.',
          right: 'Rarely do we go out.',
          note: 'Gdy nie ma pomocnika, dodajesz do.',
        },
        {
          type: 'mistake',
          wrong: 'Not only he is rich, but also famous.',
          right: "Not only is he rich, but he's also famous.",
          note: 'Po not only na początku stoi inwersja.',
        },
        {
          type: 'mistake',
          wrong: "Hadn't I seen it, I wouldn't have believed it.",
          right: "Had I not seen it, I wouldn't have believed it.",
          note: 'W inwersji z had przeczenie nie ma skrótu.',
        },
      ],
    },
  ],
};
