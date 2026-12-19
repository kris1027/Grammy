import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: statement
// word order, if, ask and tell someone to, suggest, promise, admit.

export const reportedQuestionsAndRequests: Lesson<TopicId> = {
  review: 'checked',
  related: ['reported-statements', 'indirect-questions', 'questions'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Powtórzone pytanie ma **szyk zdania twierdzącego**: najpierw osoba, potem czasownik, bez do i did. Prośby i polecenia powtarzasz przez **ask** albo **tell** + osoba + **to**.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She asked where I lived.',
              pl: 'Zapytała, gdzie mieszkam.',
              note: 'Jej słowa: Where do you live?',
            },
            {
              en: 'He asked if I was hungry.',
              pl: 'Zapytał, czy jestem głodny.',
              note: 'Jego słowa: Are you hungry?',
            },
            { en: 'My mum told me to tidy my room.', pl: 'Mama kazała mi posprzątać pokój.' },
            { en: 'I asked him not to smoke.', pl: 'Poprosiłem go, żeby nie palił.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['asked', '+ słowo pytające albo if', '+ osoba', '+ czasownik'],
        },
        {
          type: 'formula',
          label: 'Prośba albo polecenie',
          parts: ['ask / tell', '+ osoba', '+ (not) to', '+ forma podstawowa'],
        },
      ],
    },
    {
      title: 'Pytania z where, what, why',
      blocks: [
        {
          type: 'table',
          header: ['Pytanie', 'Mowa zależna'],
          rows: [
            ['Where do you live?', 'She asked where I lived.'],
            ['What are you doing?', 'He asked what I was doing.'],
            ['Why did you leave?', 'She asked why I had left.'],
            ['Who is she?', 'I asked who she was.'],
          ],
        },
        {
          type: 'tip',
          text: 'Znak zapytania znika, bo to już zdanie, nie pytanie. Czas cofasz tak samo jak w [[reported-statements]]. Ten sam szyk mają uprzejme [[indirect-questions]].',
        },
      ],
    },
    {
      title: 'Pytania tak albo nie: if i whether',
      blocks: [
        {
          type: 'text',
          text: 'Gdy pytanie nie ma słowa pytającego, dodajesz **if** albo **whether**, czyli „czy”. Whether brzmi trochę bardziej oficjalnie.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'He asked if I was OK.',
              pl: 'Zapytał, czy wszystko w porządku.',
              note: 'Jego słowa: Are you OK?',
            },
            {
              en: 'She asked whether I liked jazz.',
              pl: 'Zapytała, czy lubię jazz.',
              note: 'Jej słowa: Do you like jazz?',
            },
            {
              en: 'They asked if I could swim.',
              pl: 'Zapytali, czy umiem pływać.',
              note: 'Ich słowa: Can you swim?',
            },
          ],
        },
      ],
    },
    {
      title: 'Prośby i polecenia',
      blocks: [
        {
          type: 'table',
          header: ['Jej słowa', 'Mowa zależna'],
          rows: [
            ['Please help me.', 'She asked me to help her.'],
            ['Sit down.', 'She told me to sit down.'],
            ["Don't be late.", 'She told us not to be late.'],
          ],
        },
        {
          type: 'tip',
          text: '**Ask** to prośba, **tell** to polecenie. Przeczenie to **not to**: ==He told me not to worry.== Po polsku „kazał mi” i „poprosił mnie” brzmią podobnie, tylko budowa jest inna.',
        },
      ],
    },
    {
      title: 'suggest, promise, admit',
      blocks: [
        {
          type: 'table',
          header: ['Czasownik', 'Co stoi po nim'],
          rows: [
            ['suggest', '-ing albo that…'],
            ['promise', 'to albo that…'],
            ['admit', '-ing albo that…'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'She suggested going to the cinema.',
              pl: 'Zaproponowała, żebyśmy poszli do kina.',
              note: "Jej słowa: Let's go to the cinema.",
            },
            {
              en: 'He promised to call me.',
              pl: 'Obiecał, że do mnie zadzwoni.',
              note: "Jego słowa: I'll call you.",
            },
            {
              en: 'He admitted breaking the window.',
              pl: 'Przyznał się, że wybił okno.',
              note: 'Jego słowa: I broke the window.',
            },
            { en: 'She admitted that she had lied.', pl: 'Przyznała, że skłamała.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'She asked where did I live.',
          right: 'She asked where I lived.',
          note: 'W mowie zależnej nie ma did ani szyku pytania.',
        },
        {
          type: 'mistake',
          wrong: 'He asked me do I like jazz.',
          right: 'He asked me if I liked jazz.',
          note: 'Polskie „czy” to tutaj if albo whether.',
        },
        {
          type: 'mistake',
          wrong: 'She said me to sit down.',
          right: 'She told me to sit down.',
          note: 'Polecenie z osobą to tell + osoba + to.',
        },
        {
          type: 'mistake',
          wrong: 'He suggested me to go home.',
          right: 'He suggested going home.',
          note: 'Po suggest nie stawiasz osoby z to. Możesz też powiedzieć He suggested that I go home.',
        },
      ],
    },
  ],
};
