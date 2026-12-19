import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: tags,
// special cases, short agreement (So do I, Neither do I).

export const questionTags: Lesson<TopicId> = {
  review: 'checked',
  related: ['questions', 'negatives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Polskie „prawda?” albo „nie?” na końcu zdania to po angielsku **krótkie pytanie** zbudowane z czasownika pomocniczego i zaimka. Zdanie twierdzące dostaje pytanie **przeczące**, a przeczące dostaje **twierdzące**.',
        },
        {
          type: 'examples',
          items: [
            { en: "It's cold, isn't it?", pl: 'Zimno, prawda?' },
            { en: "You live here, don't you?", pl: 'Mieszkasz tu, prawda?' },
            { en: "She can't swim, can she?", pl: 'Ona nie umie pływać, prawda?' },
            { en: "They didn't call, did they?", pl: 'Nie zadzwonili, co?' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Pytanie na końcu',
          parts: ['ten sam czasownik pomocniczy', '(not)', 'zaimek'],
        },
        {
          type: 'table',
          header: ['Zdanie', 'Pytanie na końcu'],
          rows: [
            ['You are tired,', "aren't you?"],
            ["He isn't here,", 'is he?'],
            ['She works a lot,', "doesn't she?"],
            ['You saw it,', "didn't you?"],
            ['They have left,', "haven't they?"],
            ['We will win,', "won't we?"],
          ],
        },
        {
          type: 'tip',
          text: 'Bez czasownika pomocniczego w zdaniu bierzesz **do, does** albo **did**, tak jak w pytaniu.',
        },
      ],
    },
    {
      title: 'Przypadki szczególne',
      blocks: [
        {
          type: 'table',
          header: ['Zdanie', 'Pytanie na końcu'],
          rows: [
            ["I'm late,", "aren't I?"],
            ["Let's go,", 'shall we?'],
            ['Close the door,', 'will you?'],
            ['Nobody called,', 'did they?'],
            ['He never cooks,', 'does he?'],
            ['This is yours,', "isn't it?"],
          ],
        },
        {
          type: 'text',
          text: 'Po **never, nobody, nothing** zdanie już przeczy, więc pytanie jest twierdzące. Po nobody i everybody mówisz **they**, a po this i that mówisz **it**.',
        },
      ],
    },
    {
      title: 'So do I, Neither do I',
      blocks: [
        {
          type: 'text',
          text: 'Polskie „ja też” to **So do I** po zdaniu twierdzącym i **Neither do I** po przeczącym. Czasownik pomocniczy bierzesz ze zdania rozmówcy, a szyk jest odwrócony.',
        },
        {
          type: 'table',
          header: ['Rozmówca', 'Ja też'],
          rows: [
            ['I like tea.', 'So do I.'],
            ["I'm hungry.", 'So am I.'],
            ['I went home.', 'So did I.'],
            ["I can't swim.", 'Neither can I.'],
            ["I don't smoke.", 'Neither do I.'],
          ],
        },
        {
          type: 'tip',
          text: 'W luźnej mowie usłyszysz też ==Me too== i ==Me neither==.',
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: "You are Polish, isn't it?",
          right: "You are Polish, aren't you?",
          note: "Pytanie powtarza czasownik i osobę ze zdania. Nie ma jednego „isn't it?” na wszystko.",
        },
        {
          type: 'mistake',
          wrong: "She likes it, isn't she?",
          right: "She likes it, doesn't she?",
          note: 'Present Simple bez be, więc does.',
        },
        {
          type: 'mistake',
          wrong: "I don't like it. So do I.",
          right: "I don't like it. Neither do I.",
          note: 'Po przeczeniu mówisz neither.',
        },
        {
          type: 'mistake',
          wrong: 'I love pizza. So I do.',
          right: 'I love pizza. So do I.',
          note: 'Po so czasownik stoi przed I.',
        },
      ],
    },
  ],
};
