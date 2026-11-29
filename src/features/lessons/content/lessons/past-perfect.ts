import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A2 to B1 lesson in the 8 section template (spec 0004). AI draft: check it with the
// spec 0004 Grammar checklist, then set review to 'checked'.

export const pastPerfect: Lesson<TopicId> = {
  review: 'draft',
  related: ['past-simple', 'past-perfect-continuous'],
  sections: [
    {
      title: 'Kiedy używamy',
      blocks: [
        {
          type: 'text',
          text: 'Past Perfect to „przeszłość przeszłości”. Mówimy o czymś, co stało się **wcześniej niż inne wydarzenie** w przeszłości.',
        },
        {
          type: 'list',
          items: [
            '**Wcześniejsze wydarzenie** z dwóch: najpierw jedno, potem drugie.',
            '**Wyjaśnienie przyczyny**: dlaczego coś było tak, a nie inaczej.',
            '**Coś zakończone przed danym momentem** w przeszłości (by, before).',
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'When I arrived, the train had left.',
              pl: 'Kiedy przyjechałem, pociąg już odjechał.',
              note: 'Pociąg odjechał wcześniej.',
            },
            {
              en: 'She was tired because she had worked all night.',
              pl: 'Była zmęczona, bo pracowała całą noc.',
              note: 'Przyczyna.',
            },
            {
              en: 'By 2010 they had moved to Wrocław.',
              pl: 'Do 2010 roku przeprowadzili się już do Wrocławia.',
              note: 'Zakończone przed danym momentem.',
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
          text: 'Past Perfect budujemy z **had** i **trzecią formą** czasownika. Had jest **takie samo dla wszystkich osób**.',
        },
        {
          type: 'formula',
          label: 'Twierdzenie',
          parts: ['podmiot', 'had', 'trzecia forma'],
        },
        {
          type: 'table',
          caption: 'Czasownik regularny i nieregularny',
          header: ['Osoba', 'finish (skończyć)', 'go (iść, jechać)'],
          rows: [
            ['I / you / we / they', 'I **had finished**', 'they **had gone**'],
            ['he / she / it', 'she **had finished**', 'he **had gone**'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'I had already eaten when they came.', pl: 'Kiedy przyszli, już zjadłem.' },
            { en: 'He had never seen the sea before.', pl: 'Nigdy wcześniej nie widział morza.' },
            { en: 'We had bought the tickets earlier.', pl: 'Kupiliśmy bilety wcześniej.' },
          ],
        },
        {
          type: 'tip',
          text: 'Polski nie ma osobnego czasu zaprzeszłego. Często pomagają słowa **już** i **wcześniej**: pociąg **już** odjechał.',
        },
      ],
    },
    {
      title: "Trzecia forma i skrót 'd",
      blocks: [
        {
          type: 'text',
          text: "Trzecia forma jest taka sama jak w [[present-perfect]]: regularne czasowniki dostają ==-ed==, a nieregularne mają własną formę. W mowie had skracamy do **'d**.",
        },
        {
          type: 'table',
          header: ['Forma pełna', 'Forma skrócona'],
          rows: [
            ['I had seen', "I**'d** seen"],
            ['she had left', "she**'d** left"],
            ['they had forgotten', "they**'d** forgotten"],
          ],
        },
        {
          type: 'table',
          caption: 'Częste czasowniki nieregularne',
          header: ['Forma podstawowa', 'Trzecia forma'],
          rows: [
            ['leave (wyjść, odjechać)', 'left'],
            ['forget (zapomnieć)', 'forgotten'],
            ['break (zepsuć, złamać)', 'broken'],
            ['lose (zgubić)', 'lost'],
            ['begin (zacząć)', 'begun'],
          ],
        },
        {
          type: 'mistake',
          wrong: 'When we got there, the film had began.',
          right: 'When we got there, the film had begun.',
          note: 'Po had stoi trzecia forma: ==begun==, nie began.',
        },
      ],
    },
    {
      title: 'Przeczenia',
      blocks: [
        {
          type: 'text',
          text: "Przeczenie tworzymy z **hadn't** i trzecią formą czasownika.",
        },
        {
          type: 'formula',
          label: 'Przeczenie',
          parts: ['podmiot', "hadn't", 'trzecia forma'],
        },
        {
          type: 'table',
          header: ['Forma skrócona', 'Forma pełna'],
          rows: [
            ["I **hadn't** finished", 'I **had not** finished'],
            ["she **hadn't** called", 'she **had not** called'],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: "I hadn't seen her before.", pl: 'Nie widziałem jej wcześniej.' },
            { en: "They hadn't finished when I left.", pl: 'Nie skończyli, kiedy wyszedłem.' },
            { en: "She hadn't eaten all day.", pl: 'Nic nie jadła przez cały dzień.' },
          ],
        },
        {
          type: 'mistake',
          wrong: "He hadn't saw the film before.",
          right: "He hadn't seen the film before.",
          note: 'Po hadn’t stoi trzecia forma: ==seen==, nie saw.',
        },
      ],
    },
    {
      title: 'Pytania i krótkie odpowiedzi',
      blocks: [
        {
          type: 'text',
          text: 'Pytanie zaczynamy od **Had**, potem idzie podmiot i trzecia forma.',
        },
        {
          type: 'formula',
          label: 'Pytanie',
          parts: ['Had', 'podmiot', 'trzecia forma', '?'],
        },
        {
          type: 'formula',
          label: 'Pytanie z wh-',
          parts: ['słowo pytające', 'had', 'podmiot', 'trzecia forma', '?'],
        },
        {
          type: 'table',
          caption: 'Krótkie odpowiedzi',
          header: ['Pytanie', 'Tak', 'Nie'],
          rows: [
            ['Had you met him before?', 'Yes, I had.', "No, I hadn't."],
            ['Had she left?', 'Yes, she had.', "No, she hadn't."],
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'Had you ever been abroad before?', pl: 'Byłeś kiedyś wcześniej za granicą?' },
            {
              en: 'Had they finished when you arrived?',
              pl: 'Czy już skończyli, kiedy przyszedłeś?',
            },
            { en: 'Where had you been before the party?', pl: 'Gdzie byłeś przed imprezą?' },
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
            '**before** (zanim, wcześniej) i **after** (po tym, jak).',
            '**already** (już), **just** (właśnie), **never** (nigdy) w odniesieniu do przeszłości.',
            '**by the time** (zanim, do czasu gdy) i **by** + czas: **by 2010** (do 2010 roku).',
            '**when** (kiedy), gdy łączy dwa wydarzenia.',
          ],
        },
        {
          type: 'text',
          text: 'Already, just i never stoją **między had a trzecią formą**: she had **already** left.',
        },
        {
          type: 'examples',
          items: [
            {
              en: 'By the time we arrived, the party had ended.',
              pl: 'Zanim przyjechaliśmy, impreza się skończyła.',
            },
            {
              en: 'After she had finished, she went home.',
              pl: 'Kiedy skończyła, poszła do domu.',
            },
            { en: 'He had just left when you called.', pl: 'Właśnie wyszedł, kiedy zadzwoniłeś.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'When I arrived, the train left.',
          right: 'When I arrived, the train had left.',
          note: 'Pociąg odjechał wcześniej, niż przyjechałem, więc potrzebny jest Past Perfect.',
        },
        {
          type: 'mistake',
          wrong: 'She had went home.',
          right: 'She had gone home.',
          note: 'Po had stoi trzecia forma: ==gone==.',
        },
        {
          type: 'mistake',
          wrong: 'I had seen him yesterday.',
          right: 'I saw him yesterday.',
          note: 'Gdy jest tylko jedno wydarzenie w przeszłości, wystarczy Past Simple.',
        },
        {
          type: 'mistake',
          wrong: 'She has been tired because she had worked all night.',
          right: 'She was tired because she had worked all night.',
          note: 'Cała historia dzieje się w przeszłości, więc główna część zdania stoi w Past Simple.',
        },
      ],
    },
    {
      title: 'Past Perfect czy Past Simple?',
      blocks: [
        {
          type: 'text',
          text: 'Past Simple opowiada wydarzenia **po kolei**. Past Perfect cofa nas **jeszcze dalej**, do czegoś, co stało się wcześniej.',
        },
        {
          type: 'table',
          header: ['Past Simple', 'Past Perfect'],
          rows: [
            [
              'po kolei: When I arrived, she **left**. (najpierw ja, potem ona)',
              'wcześniej: When I arrived, she **had left**. (najpierw ona)',
            ],
            [
              'jedno wydarzenie: I **lost** my keys.',
              "przyczyna: I couldn't get in. I **had lost** my keys.",
            ],
          ],
        },
        {
          type: 'tip',
          text: 'Gdy kolejność jest jasna dzięki before albo after, w mowie wolno użyć samego Past Simple: I ate before I left. W teście i w piśmie bezpieczniej wybrać Past Perfect. Więcej w lekcji [[past-simple]].',
        },
      ],
    },
  ],
};
