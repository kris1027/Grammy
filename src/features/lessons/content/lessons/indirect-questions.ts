import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: statement
// word order, if and whether.

export const indirectQuestions: Lesson<TopicId> = {
  review: 'checked',
  related: ['questions', 'reported-questions-and-requests', 'requests-offers-permission'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie pośrednie zaczyna się od uprzejmego wstępu (==Could you tell me…==, ==Do you know…==), a potem ma **szyk zdania oznajmującego**: podmiot przed czasownikiem i bez do. Brzmi grzeczniej niż zwykłe pytanie.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'Could you tell me where the station is?',
              pl: 'Czy może mi pan powiedzieć, gdzie jest dworzec?',
            },
            { en: 'Do you know what time it is?', pl: 'Wiesz, która godzina?' },
            { en: 'I wonder why she left.', pl: 'Ciekawe, dlaczego wyszła.' },
            { en: 'Do you know if he is at home?', pl: 'Wiesz, czy on jest w domu?' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Pytanie pośrednie',
          parts: ['wstęp', 'słowo pytające', 'podmiot', 'czasownik'],
        },
        {
          type: 'table',
          header: ['Zwykłe pytanie', 'Pytanie pośrednie'],
          rows: [
            ['Where is the bank?', '…where the bank is?'],
            ['What time does it open?', '…what time it opens?'],
            ['Why did she leave?', '…why she left?'],
            ['How much is it?', '…how much it is?'],
          ],
        },
        {
          type: 'tip',
          text: 'Do, does i did znikają, a czasownik bierze ich formę: does open to **opens**, did leave to **left**.',
        },
      ],
    },
    {
      title: 'Wstępy',
      blocks: [
        {
          type: 'list',
          items: [
            'Could you tell me…? (Czy może mi pan powiedzieć…?)',
            'Do you know…? (Wiesz…?)',
            'Can you tell me…? (Możesz mi powiedzieć…?)',
            'I would like to know… (Chciałbym wiedzieć…)',
            "I wonder… (Ciekawe…) albo I don't know… (Nie wiem…)",
          ],
        },
        {
          type: 'text',
          text: 'Gdy wstęp jest pytaniem, na końcu stawiasz znak zapytania. Gdy jest zdaniem (I wonder…), stawiasz kropkę.',
        },
      ],
    },
    {
      title: 'if i whether',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie tak lub nie nie ma słowa pytającego, więc dodajesz **if** albo **whether** („czy”). Whether brzmi bardziej oficjalnie i dobrze łączy się z **or not**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Do you know if the shop is open?', pl: 'Wiesz, czy sklep jest otwarty?' },
            {
              en: 'Can you tell me if there is a lift?',
              pl: 'Czy może mi pan powiedzieć, czy jest winda?',
            },
            { en: "I'm not sure whether he will come.", pl: 'Nie wiem na pewno, czy przyjdzie.' },
            { en: "I don't know whether or not to go.", pl: 'Nie wiem, czy iść, czy nie.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'Could you tell me where is the station?',
          right: 'Could you tell me where the station is?',
          note: 'Po wstępie podmiot stoi przed czasownikiem.',
        },
        {
          type: 'mistake',
          wrong: 'Do you know what time does the film start?',
          right: 'Do you know what time the film starts?',
          note: 'Bez does, czasownik dostaje -s.',
        },
        {
          type: 'mistake',
          wrong: 'Do you know is she at home?',
          right: 'Do you know if she is at home?',
          note: 'Pytanie tak lub nie potrzebuje if albo whether.',
        },
      ],
    },
  ],
};
