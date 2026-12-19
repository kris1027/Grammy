import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: frequency,
// manner, time, still, already, yet.

export const adverbPosition: Lesson<TopicId> = {
  review: 'checked',
  related: ['adverbs', 'word-order', 'present-perfect'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Po angielsku przysłówek **nie stoi między czasownikiem a dopełnieniem**. Słowa typu **always, often** stoją **przed czasownikiem**, a słowa „jak”, „gdzie” i „kiedy” zwykle **na końcu zdania**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I always drink coffee in the morning.', pl: 'Zawsze piję rano kawę.' },
            { en: 'She speaks English very well.', pl: 'Ona bardzo dobrze mówi po angielsku.' },
            { en: 'We met Tom yesterday.', pl: 'Wczoraj spotkaliśmy Toma.' },
            { en: 'He is probably at home.', pl: 'On jest pewnie w domu.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'table',
          header: ['Rodzaj', 'Przykłady', 'Miejsce'],
          rows: [
            ['jak często', 'always, often, never', 'przed czasownikiem'],
            ['jak', 'well, slowly, hard', 'na końcu'],
            ['gdzie', 'here, at home', 'na końcu'],
            ['kiedy', 'today, yesterday', 'na końcu (albo początek)'],
            ['jak pewne', 'probably, definitely', 'przed czasownikiem'],
          ],
        },
        {
          type: 'tip',
          text: 'Gdy na końcu jest kilka przysłówków, kolejność to: **jak, gdzie, kiedy**. ==She sang beautifully at the concert last night.==',
        },
      ],
    },
    {
      title: 'Jak często',
      blocks: [
        {
          type: 'text',
          text: "**always, usually, often, sometimes, rarely, never** stoją **przed zwykłym czasownikiem**, ale **po be** i **po pierwszym czasowniku posiłkowym** (can, have, will, don't).",
        },
        {
          type: 'examples',
          items: [
            { en: 'I usually get up at seven.', pl: 'Zwykle wstaję o siódmej.' },
            { en: 'She is never late.', pl: 'Ona nigdy się nie spóźnia.' },
            { en: 'I have often been to London.', pl: 'Często bywałem w Londynie.' },
            { en: "We don't usually eat meat.", pl: 'Zwykle nie jemy mięsa.' },
            { en: 'You can always call me.', pl: 'Zawsze możesz do mnie zadzwonić.' },
          ],
        },
        {
          type: 'tip',
          text: '**sometimes** może też stać na początku: ==Sometimes I walk to work.==',
        },
      ],
    },
    {
      title: 'still, already, yet',
      blocks: [
        {
          type: 'text',
          text: '**still** („nadal”) i **already** („już”) stoją jak always: przed czasownikiem, po be i po have. **yet** („już” w pytaniu, „jeszcze” w przeczeniu) stoi **na końcu zdania**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'She still lives with her parents.', pl: 'Ona nadal mieszka z rodzicami.' },
            { en: 'I am still waiting.', pl: 'Nadal czekam.' },
            { en: 'I have already eaten.', pl: 'Już jadłem.' },
            { en: 'Have you finished yet?', pl: 'Skończyłeś już?' },
            { en: "He hasn't called yet.", pl: 'On jeszcze nie zadzwonił.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I like very much football.',
          right: 'I like football very much.',
          note: 'Nic nie stoi między czasownikiem a dopełnieniem. Very much idzie na koniec.',
        },
        {
          type: 'mistake',
          wrong: 'She speaks very well English.',
          right: 'She speaks English very well.',
          note: 'Najpierw dopełnienie, potem jak.',
        },
        {
          type: 'mistake',
          wrong: 'I go always to the gym.',
          right: 'I always go to the gym.',
          note: 'Always stoi przed zwykłym czasownikiem.',
        },
        {
          type: 'mistake',
          wrong: 'He always is tired.',
          right: 'He is always tired.',
          note: 'Po be: be stoi pierwsze, potem always.',
        },
        {
          type: 'mistake',
          wrong: "I haven't yet finished.",
          right: "I haven't finished yet.",
          note: 'Yet stoi na końcu zdania.',
        },
      ],
    },
  ],
};
