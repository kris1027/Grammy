import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: all forms,
// have or have got, be for age and feelings (I am 20, I am cold). AI draft, for you to check.

export const beAndHaveGot: Lesson<TopicId> = {
  review: 'draft',
  related: ['present-simple', 'questions', 'negatives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: '**Be** znaczy „być”, a **have got** znaczy „mieć”. To dwa najczęstsze czasowniki w angielskim i oba tworzą przeczenia i pytania bez **do**.',
        },
        {
          type: 'examples',
          items: [
            { en: "I'm a student.", pl: 'Jestem studentem.' },
            { en: 'She is at home.', pl: 'Ona jest w domu.' },
            { en: "We've got a dog.", pl: 'Mamy psa.' },
            { en: "He hasn't got a car.", pl: 'On nie ma samochodu.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa: be',
      blocks: [
        {
          type: 'table',
          caption: 'Twierdzenie',
          header: ['Pełna forma', 'Skrót'],
          rows: [
            ['I am', "I'm"],
            ['you are', "you're"],
            ['he / she / it is', "he's / she's / it's"],
            ['we / you / they are', "we're / you're / they're"],
          ],
        },
        {
          type: 'table',
          caption: 'Przeczenie',
          header: ['Pełna forma', 'Skrót'],
          rows: [
            ['I am not', "I'm not"],
            ['he / she / it is not', "he / she / it isn't"],
            ['we / you / they are not', "we / you / they aren't"],
          ],
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['am / is / are', '+ osoba', '+ reszta zdania?'],
        },
        {
          type: 'examples',
          items: [
            { en: "I'm not tired.", pl: 'Nie jestem zmęczony.' },
            { en: "They aren't here.", pl: 'Nie ma ich tutaj.' },
            { en: 'Are you ready? Yes, I am.', pl: 'Jesteś gotowy? Tak.' },
            { en: "Is it expensive? No, it isn't.", pl: 'Czy to jest drogie? Nie.' },
          ],
        },
        {
          type: 'tip',
          text: "W krótkiej odpowiedzi twierdzącej nie skracasz: ==Yes, I am.==, a nie „Yes, I'm.”. W przeszłości be ma dwie formy: **was** (I, he, she, it) i **were** (you, we, they).",
        },
      ],
    },
    {
      title: 'Budowa: have got',
      blocks: [
        {
          type: 'table',
          caption: 'Twierdzenie',
          header: ['Pełna forma', 'Skrót'],
          rows: [
            ['I / you / we / they have got', "I've got, they've got"],
            ['he / she / it has got', "he's got, she's got"],
          ],
        },
        {
          type: 'table',
          caption: 'Przeczenie',
          header: ['Pełna forma', 'Skrót'],
          rows: [
            ['I / we / they have not got', "I haven't got"],
            ['he / she / it has not got', "she hasn't got"],
          ],
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['have / has', '+ osoba', '+ got', '+ reszta zdania?'],
        },
        {
          type: 'examples',
          items: [
            { en: "I've got two brothers.", pl: 'Mam dwóch braci.' },
            { en: "She hasn't got time today.", pl: 'Ona nie ma dziś czasu.' },
            { en: 'Have you got a pen? Yes, I have.', pl: 'Masz długopis? Tak.' },
            { en: "Has he got a cat? No, he hasn't.", pl: 'Czy on ma kota? Nie.' },
          ],
        },
        {
          type: 'tip',
          text: "Skrót **he's** może znaczyć he is albo he has. Pomaga słowo got: ==He's got a car.== to „on ma samochód”, a ==He's tired.== to „on jest zmęczony”.",
        },
      ],
    },
    {
      title: 'have czy have got?',
      blocks: [
        {
          type: 'text',
          text: 'O posiadaniu, rodzinie, wyglądzie i chorobach możesz mówić na dwa sposoby. Znaczą to samo, ale inaczej tworzą przeczenia i pytania: **have** potrzebuje **do**, a **have got** nie.',
        },
        {
          type: 'table',
          header: ['have', 'have got'],
          rows: [
            ['I have a car.', "I've got a car."],
            ["I don't have a car.", "I haven't got a car."],
            ['Do you have a car?', 'Have you got a car?'],
            ['She has blue eyes.', "She's got blue eyes."],
          ],
        },
        {
          type: 'list',
          items: [
            '**have got** jest typowe dla mowy, zwłaszcza w Wielkiej Brytanii.',
            '**have** pasuje zawsze, także w piśmie i w amerykańskim angielskim.',
            'W przeszłości używasz tylko **had**: ==I had a bike.== (nie „I had got”).',
            'Gdy have znaczy czynność, a nie posiadanie, **got** nie dodajesz: ==have breakfast==, ==have a shower==, ==have fun==.',
          ],
        },
      ],
    },
    {
      title: 'Wiek i samopoczucie z be',
      blocks: [
        {
          type: 'text',
          text: 'Po polsku **masz** lata, zimno albo rację. Po angielsku w tych zwrotach **jesteś**, więc używasz **be**.',
        },
        {
          type: 'table',
          header: ['Po polsku', 'Po angielsku'],
          rows: [
            ['Mam 20 lat.', "I'm 20 (years old)."],
            ['Jest mi zimno.', "I'm cold."],
            ['Jestem głodny.', "I'm hungry."],
            ['Chce mi się pić.', "I'm thirsty."],
            ['Boję się.', "I'm afraid / I'm scared."],
            ['Masz rację.', "You're right."],
            ['Spóźniłem się.', "I'm late."],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'How old are you? I am 30.', pl: 'Ile masz lat? Mam 30 lat.' },
            { en: "Are you hungry? No, I'm not.", pl: 'Jesteś głodny? Nie.' },
            { en: "It's cold today.", pl: 'Dziś jest zimno.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I have 20 years.',
          right: "I'm 20.",
          note: 'Po polsku „mam 20 lat”, ale po angielsku wiek podajesz z be.',
        },
        {
          type: 'mistake',
          wrong: 'I have cold.',
          right: "I'm cold.",
          note: 'To samo z zimnem, głodem i racją: I am cold, I am hungry, you are right.',
        },
        {
          type: 'mistake',
          wrong: 'Do you have got a pen?',
          right: 'Have you got a pen?',
          note: 'Have got tworzy pytania bez do. Do pasuje tylko do samego have: Do you have a pen?',
        },
        {
          type: 'mistake',
          wrong: "She don't have got a car.",
          right: "She hasn't got a car.",
          note: "Przy he, she, it używasz has, a przeczenie to hasn't got albo doesn't have.",
        },
        {
          type: 'mistake',
          wrong: "Is he at home? Yes, he's.",
          right: 'Is he at home? Yes, he is.',
          note: 'Na końcu krótkiej odpowiedzi twierdzącej nie skracasz be ani have.',
        },
      ],
    },
  ],
};
