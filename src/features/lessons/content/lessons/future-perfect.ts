import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A2 to B1 lesson in the 8 section template (spec 0004). AI draft: check it with the
// spec 0004 Grammar checklist, then set review to 'checked'.

export const futurePerfect: Lesson<TopicId> = {
  review: 'draft',
  related: ['future-continuous', 'future-perfect-continuous'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Future Perfect mówi o czymś, co **będzie już zakończone przed danym momentem** w przyszłości. Patrzymy z przyszłości wstecz.',
        },
        {
          type: 'list',
          items: [
            '**Coś skończone do danego momentu** w przyszłości (by Friday, by 2030).',
            '**Ile czegoś będzie** do danego momentu (lat, stron, kilometrów).',
            '**Przypuszczenie**, że coś pewnie już się stało albo stanie się przed danym momentem (rzadziej).',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'I will have finished the report by Friday.',
              pl: 'Do piątku skończę raport.',
              note: 'Skończone do danego momentu.',
            },
            {
              en: 'By June we will have been married for ten years.',
              pl: 'W czerwcu minie dziesięć lat od naszego ślubu.',
              note: 'Ile czasu do danego momentu.',
            },
            {
              en: "Don't call at nine. He will have gone to bed.",
              pl: 'Nie dzwoń o dziewiątej. Będzie już w łóżku.',
              note: 'Przypuszczenie.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'text',
          text: 'Future Perfect budujemy z **will have** i **trzecią formą** czasownika. Will have jest **takie samo dla wszystkich osób**: nigdy nie mówimy will has.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'will have', 'trzecia forma'],
        },
        {
          type: 'table',
          caption: 'Czasownik regularny i nieregularny',
          header: ['Osoba', 'finish (skończyć)', 'leave (wyjść)'],
          rows: [
            ['I / you / we / they', 'we **will have finished**', 'they **will have left**'],
            ['he / she / it', 'she **will have finished**', 'he **will have left**'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'By ten the film will have started.', pl: 'O dziesiątej film będzie już trwał.' },
            {
              en: 'She will have read the book by Monday.',
              pl: 'Do poniedziałku przeczyta tę książkę.',
            },
            {
              en: 'By the end of the year I will have saved enough money.',
              pl: 'Do końca roku odłożę dość pieniędzy.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Po polsku zwykle mówimy po prostu czasem przyszłym dokonanym („skończę”). Słowo **by** (do) to znak, że po angielsku warto użyć Future Perfect.',
        },
      ],
    },
    {
      title: "Trzecia forma i skrót 'll have",
      blocks: [
        {
          type: 'text',
          text: "Trzecia forma jest taka sama jak w [[present-perfect]]. W mowie will skracamy do **'ll**, a will not do **won't**.",
        },
        {
          type: 'table',
          header: ['Forma pełna', 'Forma skrócona'],
          rows: [
            ['I will have done', "I**'ll** have done"],
            ['they will have gone', "they**'ll** have gone"],
            ['she will not have finished', "she **won't** have finished"],
          ],
        },
        {
          type: 'mistake',
          wrong: 'By Monday I will have wrote the essay.',
          right: 'By Monday I will have written the essay.',
          note: 'Po have stoi trzecia forma: ==written==, nie wrote.',
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **won't have** (will not have) i trzecią formą.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "won't have", 'trzecia forma'],
        },
        {
          type: 'table',
          header: ['Forma skrócona', 'Forma pełna'],
          rows: [
            ["I **won't have** finished", 'I **will not have** finished'],
            ["he **won't have** arrived", 'he **will not have** arrived'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: "I won't have finished by five.",
              pl: 'Do piątej nie skończę.',
            },
            {
              en: "They won't have arrived by then.",
              pl: 'Do tego czasu jeszcze nie przyjadą.',
            },
            {
              en: "She won't have seen the message yet.",
              pl: 'Pewnie jeszcze nie zobaczyła wiadomości.',
            },
          ],
        },
        {
          type: 'mistake',
          wrong: "We won't finished by Friday.",
          right: "We won't have finished by Friday.",
          note: 'Między won’t a trzecią formą musi stać ==have==.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie zaczynamy od **Will**, potem podmiot, **have** i trzecia forma.',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Will', 'podmiot', 'have', 'trzecia forma', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'will', 'podmiot', 'have', 'trzecia forma', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Will you have finished by six?', 'Yes, I will.', "No, I won't."],
            ['Will she have left by then?', 'Yes, she will.', "No, she won't."],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Will you have finished by six?', pl: 'Skończysz do szóstej?' },
            { en: 'Will they have arrived by noon?', pl: 'Czy dojadą do południa?' },
            {
              en: 'How many countries will you have visited by 2030?',
              pl: 'Ile krajów odwiedzisz do 2030 roku?',
            },
          ],
        },
      ],
    },
    {
      title: 'Słowa sygnałowe',
      blocks: [
        {
          type: 'list',
          items: [
            '**by** + czas: **by Friday** (do piątku), **by 2030** (do 2030 roku), **by then** (do tego czasu).',
            '**by the time** + Present Simple: **by the time you arrive** (zanim przyjedziesz).',
            '**before** (zanim), **in two years’ time** (za dwa lata).',
            '**by the end of** + okres: **by the end of the month** (do końca miesiąca).',
          ],
        },
        {
          type: 'text',
          text: '**By** znaczy „najpóźniej do”. Nie myl go z **until**, które znaczy „aż do” i mówi o czymś, co trwa.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'By the time you arrive, I will have cooked dinner.',
              pl: 'Zanim przyjedziesz, ugotuję obiad.',
            },
            {
              en: 'By the end of the month we will have paid the bill.',
              pl: 'Do końca miesiąca zapłacimy rachunek.',
            },
            {
              en: 'In two years’ time she will have graduated.',
              pl: 'Za dwa lata skończy studia.',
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
          wrong: 'She will has finished by then.',
          right: 'She will have finished by then.',
          note: 'Po will zawsze stoi forma podstawowa: ==have==, nawet przy she.',
        },
        {
          type: 'mistake',
          wrong: 'I will have finished until Friday.',
          right: 'I will have finished by Friday.',
          note: 'Polskie „do piątku” w znaczeniu „najpóźniej w piątek” to ==by==.',
        },
        {
          type: 'mistake',
          wrong: 'By the time you will come, we will have eaten.',
          right: 'By the time you come, we will have eaten.',
          note: 'Po by the time o przyszłości stoi Present Simple.',
        },
        {
          type: 'mistake',
          wrong: 'By next year I will have went to ten countries.',
          right: 'By next year I will have been to ten countries.',
          note: 'Po have stoi trzecia forma. O odwiedzonych miejscach mówimy ==been==.',
        },
      ],
    },
    {
      title: 'Future Perfect czy Future Continuous?',
      blocks: [
        {
          type: 'text',
          text: 'Future Perfect mówi, że coś będzie **już skończone** w danym momencie. Future Continuous mówi, że coś będzie **w trakcie**.',
        },
        {
          type: 'table',
          header: ['Future Perfect', 'Future Continuous'],
          rows: [
            [
              'skończone: At eight I **will have eaten** dinner.',
              'w trakcie: At eight I **will be eating** dinner.',
            ],
            [
              'gotowe: By noon they **will have painted** the room.',
              'w trakcie: At noon they **will be painting** the room.',
            ],
          ],
        },
        {
          type: 'tip',
          text: 'Wyobraź sobie zdjęcie o danej godzinie: talerz już pusty to Future Perfect, jedzenie w trakcie to Future Continuous. Więcej w lekcji [[future-continuous]].',
        },
      ],
    },
  ],
};
