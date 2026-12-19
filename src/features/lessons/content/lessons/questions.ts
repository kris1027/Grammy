import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: yes or no
// questions, question words, subject questions (Who called?), preposition at the end,
// negative questions (Don't you like it?).

export const questions: Lesson<TopicId> = {
  review: 'checked',
  related: ['word-order', 'negatives', 'indirect-questions', 'question-tags'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Po polsku pytanie często różni się od zdania tylko intonacją. Po angielsku **zmieniasz szyk**: czasownik pomocniczy (do, be, have, can) staje **przed** podmiotem, a gdy go nie ma, dodajesz ==do==.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Are you tired?', pl: 'Jesteś zmęczony?' },
            { en: 'Do you like jazz?', pl: 'Lubisz jazz?' },
            { en: 'Where does she live?', pl: 'Gdzie ona mieszka?' },
            { en: 'Can you swim?', pl: 'Umiesz pływać?' },
            { en: 'Who called?', pl: 'Kto dzwonił?' },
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
          parts: ['(słowo pytające)', 'czasownik pomocniczy', 'podmiot', 'czasownik'],
        },
        {
          type: 'table',
          header: ['Zdanie', 'Pytanie'],
          rows: [
            ['She is at home.', 'Is she at home?'],
            ['They have finished.', 'Have they finished?'],
            ['He can drive.', 'Can he drive?'],
            ['You work here.', 'Do you work here?'],
            ['She works here.', 'Does she work here?'],
            ['They left early.', 'Did they leave early?'],
          ],
        },
        {
          type: 'tip',
          text: 'Po **does** i **did** czasownik wraca do formy podstawowej: ==Does she work?==, ==Did they leave?==',
        },
      ],
    },
    {
      title: 'Słowa pytające',
      blocks: [
        {
          type: 'table',
          header: ['Słowo', 'Znaczenie'],
          rows: [
            ['what', 'co, jaki'],
            ['where', 'gdzie'],
            ['when', 'kiedy'],
            ['why', 'dlaczego'],
            ['who', 'kto, kogo'],
            ['which', 'który (z kilku)'],
            ['whose', 'czyj'],
            ['how', 'jak'],
            ['how much / how many', 'ile'],
            ['how long / how often', 'jak długo / jak często'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'What time is it?', pl: 'Która godzina?' },
            { en: 'Which bus goes to the centre?', pl: 'Który autobus jedzie do centrum?' },
            { en: 'How often do you go swimming?', pl: 'Jak często chodzisz na basen?' },
          ],
        },
      ],
    },
    {
      title: 'Pytania o podmiot',
      blocks: [
        {
          type: 'text',
          text: 'Gdy **who** albo **what** pyta o to, kto lub co **robi** (o podmiot), nie ma do i szyk się nie zmienia. Gdy pyta o to, **kogo** albo **co**, dodajesz do jak zwykle.',
        },
        {
          type: 'table',
          header: ['O podmiot (kto?)', 'O dopełnienie (kogo?)'],
          rows: [
            ['Who called you?', 'Who did you call?'],
            ['What happened?', 'What did you do?'],
            ['Who knows the answer?', 'Who do you know here?'],
          ],
        },
      ],
    },
    {
      title: 'Przyimek na końcu i pytania przeczące',
      blocks: [
        {
          type: 'text',
          text: "Przyimek z pytania stoi zwykle **na końcu**, a nie na początku jak po polsku. Pytanie przeczące (==Don't you…?==) wyraża zdziwienie albo oczekuje odpowiedzi „tak”.",
        },
        {
          type: 'examples',
          items: [
            { en: 'Who are you talking to?', pl: 'Z kim rozmawiasz?' },
            { en: 'Where are you from?', pl: 'Skąd jesteś?' },
            { en: 'What are you looking at?', pl: 'Na co patrzysz?' },
            { en: "Don't you like it?", pl: 'Nie podoba ci się?', note: 'Dziwię się.' },
            { en: "Isn't she your sister?", pl: 'Czy to nie twoja siostra?' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'You like coffee?',
          right: 'Do you like coffee?',
          note: 'Pytanie potrzebuje do albo innego czasownika pomocniczego na początku.',
        },
        {
          type: 'mistake',
          wrong: 'Where she lives?',
          right: 'Where does she live?',
          note: 'Po słowie pytającym też zmieniasz szyk.',
        },
        {
          type: 'mistake',
          wrong: 'Does she works here?',
          right: 'Does she work here?',
          note: 'Końcówka -s przechodzi na does.',
        },
        {
          type: 'mistake',
          wrong: 'Who did call you?',
          right: 'Who called you?',
          note: 'Pytanie o podmiot nie ma did.',
        },
        {
          type: 'mistake',
          wrong: 'With who are you going?',
          right: 'Who are you going with?',
          note: 'Przyimek idzie na koniec pytania.',
        },
      ],
    },
  ],
};
