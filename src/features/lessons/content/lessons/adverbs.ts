import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: -ly, good
// or well, hard or hardly, comparing adverbs.

export const adverbs: Lesson<TopicId> = {
  review: 'checked',
  related: ['adjectives', 'adverb-position', 'comparatives-and-superlatives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Przysłówek mówi, **jak** ktoś coś robi. Najczęściej robisz go z przymiotnika, dodając **-ly**: ==quick → quickly==. Przymiotnik opisuje rzecz albo osobę, przysłówek opisuje czynność.',
        },
        {
          type: 'examples',
          items: [
            { en: 'She is a careful driver.', pl: 'Ona jest ostrożnym kierowcą.' },
            { en: 'She drives carefully.', pl: 'Ona jeździ ostrożnie.' },
            { en: 'Please speak slowly.', pl: 'Proszę mówić powoli.' },
            { en: 'He sings well.', pl: 'On dobrze śpiewa.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          parts: ['przymiotnik', '-ly'],
        },
        {
          type: 'table',
          header: ['Przymiotnik', 'Przysłówek', 'Zasada'],
          rows: [
            ['slow, quiet', 'slowly, quietly', '+ ly'],
            ['easy, happy', 'easily, happily', 'y → ily'],
            ['terrible, simple', 'terribly, simply', 'le → ly'],
            ['automatic', 'automatically', 'ic → ically'],
          ],
        },
        {
          type: 'tip',
          text: 'Nie każde słowo na **-ly** to przysłówek. **friendly**, **lovely**, **lonely** to przymiotniki: ==She spoke in a friendly way.==',
        },
      ],
    },
    {
      title: 'good czy well?',
      blocks: [
        {
          type: 'text',
          text: '**good** to przymiotnik („dobry”), **well** to przysłówek („dobrze”). Kilka słów ma jedną formę dla obu: **fast**, **hard**, **early**, **late**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'She is a good dancer.', pl: 'Ona jest dobrą tancerką.' },
            { en: 'She dances well.', pl: 'Ona dobrze tańczy.' },
            { en: 'He runs very fast.', pl: 'On biega bardzo szybko.' },
            { en: 'The train arrived late.', pl: 'Pociąg przyjechał późno.' },
          ],
        },
        {
          type: 'tip',
          text: "Po **feel** mówisz o zdrowiu: ==I don't feel well.== (Źle się czuję). ==I feel good.== znaczy raczej „mam dobry nastrój”.",
        },
      ],
    },
    {
      title: 'hard czy hardly?',
      blocks: [
        {
          type: 'text',
          text: '**hard** znaczy „ciężko, mocno”. **hardly** to inne słowo: znaczy „**prawie nie**”. Podobnie **late** to „późno”, a **lately** to „ostatnio”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'He works hard.', pl: 'On ciężko pracuje.' },
            { en: 'I can hardly hear you.', pl: 'Prawie cię nie słyszę.' },
            { en: 'We hardly ever go out.', pl: 'Prawie nigdy nie wychodzimy.' },
            { en: 'Have you seen Tom lately?', pl: 'Widziałeś ostatnio Toma?' },
          ],
        },
      ],
    },
    {
      title: 'Porównywanie przysłówków',
      blocks: [
        {
          type: 'text',
          text: 'Przysłówki na **-ly** porównujesz przez **more** i **the most**. Przysłówki z jedną formą (fast, hard, early) dostają **-er** i **-est**. **well** ma formy **better** i **best**, a **badly** **worse** i **worst**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Could you speak more slowly?', pl: 'Mógłbyś mówić wolniej?' },
            { en: 'She works harder than me.', pl: 'Ona pracuje ciężej niż ja.' },
            { en: 'I got up earlier than usual.', pl: 'Wstałem wcześniej niż zwykle.' },
            { en: 'He plays better than his brother.', pl: 'On gra lepiej niż jego brat.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'She speaks English very good.',
          right: 'She speaks English very well.',
          note: 'Jak mówi? Dobrze, czyli well.',
        },
        {
          type: 'mistake',
          wrong: 'I hardly work every day.',
          right: 'I work hard every day.',
          note: 'Hardly znaczy „prawie nie”. Ciężko to hard.',
        },
        {
          type: 'mistake',
          wrong: 'He drives very careful.',
          right: 'He drives very carefully.',
          note: 'Czynność opisuje przysłówek z -ly.',
        },
        {
          type: 'mistake',
          wrong: 'She runs fastly.',
          right: 'She runs fast.',
          note: 'Fast ma jedną formę, bez -ly.',
        },
      ],
    },
  ],
};
