import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: say or tell,
// tense shift, when there is no shift, time and place words, would as the future seen from
// the past.

export const reportedStatements: Lesson<TopicId> = {
  review: 'checked',
  related: ['reported-questions-and-requests', 'past-perfect', 'indirect-questions'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Mowa zależna to powtarzanie cudzych słów: **He said (that)…** Gdy czasownik wprowadzający jest w przeszłości, zwykle cofasz czas o krok. Po polsku czasu nie zmieniasz, po angielsku tak.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She said she was tired.',
              pl: 'Powiedziała, że jest zmęczona.',
              note: "Jej słowa: I'm tired.",
            },
            {
              en: 'He said he would call me.',
              pl: 'Powiedział, że do mnie zadzwoni.',
              note: "Jego słowa: I'll call you.",
            },
            {
              en: 'They told us they had missed the train.',
              pl: 'Powiedzieli nam, że spóźnili się na pociąg.',
              note: 'Ich słowa: We missed the train.',
            },
            {
              en: 'Anna said that she lived in Poznań.',
              pl: 'Anna powiedziała, że mieszka w Poznaniu.',
            },
          ],
        },
      ],
    },
    {
      title: 'say czy tell?',
      blocks: [
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['say (that)…', 'He said he was busy.'],
            ['say something to someone', 'He said goodbye to me.'],
            ['tell someone (that)…', 'He told me he was busy.'],
          ],
        },
        {
          type: 'tip',
          text: '**Tell** zawsze potrzebuje osoby: told **me**, told **Anna**. **Say** osoby nie potrzebuje, a jeśli już, to z **to**. Słowo **that** możesz pominąć.',
        },
      ],
    },
    {
      title: 'Cofanie czasu',
      blocks: [
        {
          type: 'table',
          header: ['Jego słowa', 'He said (that)…'],
          rows: [
            ['I work.', 'he worked.'],
            ["I'm working.", 'he was working.'],
            ['I worked.', 'he had worked.'],
            ["I've worked.", 'he had worked.'],
            ["I'll work.", 'he would work.'],
            ['I can work.', 'he could work.'],
            ['I must work.', 'he had to work.'],
          ],
        },
        {
          type: 'tip',
          text: 'W mowie potocznej Past Simple często zostaje bez zmiany: ==He said he worked there.== Na egzaminie i w piśmie bezpieczniej cofnąć go do [[past-perfect]].',
        },
      ],
    },
    {
      title: 'Kiedy czasu nie cofasz',
      blocks: [
        {
          type: 'list',
          items: [
            'Gdy czasownik wprowadzający jest w **teraźniejszości**: ==He says he is tired.==',
            'Gdy to **wciąż prawda**: ==She said she lives in Poznań== (i dalej tam mieszka).',
            'Przy **prawdach ogólnych**: ==The teacher said the Earth is round.==',
            '**Would**, **could**, **should**, **might** i **had better** zostają bez zmian. **Must** możesz zostawić albo zmienić na **had to**.',
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Tom says he is coming.', pl: 'Tom mówi, że przyjdzie.' },
            {
              en: 'She told me she has two kids.',
              pl: 'Powiedziała mi, że ma dwoje dzieci.',
              note: 'Nadal ma, więc można zostawić has.',
            },
            { en: 'He said I should rest.', pl: 'Powiedział, że powinienem odpocząć.' },
          ],
        },
      ],
    },
    {
      title: 'would: przyszłość widziana z przeszłości',
      blocks: [
        {
          type: 'text',
          text: '**Will** z cudzych słów zmienia się w **would**. Tak samo opowiadasz, co kiedyś myślałeś o przyszłości: wtedy to jeszcze się nie stało.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She said she would help me.',
              pl: 'Powiedziała, że mi pomoże.',
              note: "Jej słowa: I'll help you.",
            },
            { en: 'I knew it would rain.', pl: 'Wiedziałem, że będzie padać.' },
            { en: 'He promised he would come back.', pl: 'Obiecał, że wróci.' },
            { en: 'We thought the film would be boring.', pl: 'Myśleliśmy, że film będzie nudny.' },
          ],
        },
      ],
    },
    {
      title: 'Słowa czasu i miejsca',
      blocks: [
        {
          type: 'table',
          header: ['Jego słowa', 'Mowa zależna'],
          rows: [
            ['now', 'then'],
            ['today', 'that day'],
            ['yesterday', 'the day before'],
            ['tomorrow', 'the next day'],
            ['last week', 'the week before'],
            ['next week', 'the following week'],
            ['here', 'there'],
            ['this', 'that'],
          ],
        },
        {
          type: 'tip',
          text: "Zmieniasz je tylko wtedy, gdy powtarzasz w innym czasie albo miejscu. Gdy powtarzasz jeszcze tego samego dnia, ==tomorrow== zostaje: ==He said he'd come tomorrow.==",
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'He said me that he was tired.',
          right: 'He told me that he was tired.',
          note: 'Z osobą bez to mówisz tell, nie say.',
        },
        {
          type: 'mistake',
          wrong: 'She told that she was busy.',
          right: 'She said that she was busy.',
          note: 'Tell potrzebuje osoby. Bez osoby mówisz say.',
        },
        {
          type: 'mistake',
          wrong: 'Yesterday Tom said he will call.',
          right: 'Yesterday Tom said he would call.',
          note: 'Will po said zmienia się w would.',
        },
      ],
    },
  ],
};
