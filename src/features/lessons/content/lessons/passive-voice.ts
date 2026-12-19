import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: present
// and past simple, by, when to use it, Polish forms with „się” and „-no”.

export const passiveVoice: Lesson<TopicId> = {
  review: 'checked',
  related: ['passive-tenses-and-modals', 'have-something-done', 'irregular-verbs'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'W stronie biernej ważne jest, **co dzieje się z rzeczą**, a nie kto to robi. Budujesz ją z **be** + trzecia forma.',
        },
        {
          type: 'examples',
          items: [
            { en: 'English is spoken here.', pl: 'Tu mówi się po angielsku.' },
            { en: 'My bike was stolen.', pl: 'Ukradziono mi rower.' },
            { en: 'This house was built in 1920.', pl: 'Ten dom zbudowano w 1920 roku.' },
            {
              en: 'The bins are emptied every Monday.',
              pl: 'Śmietniki opróżnia się w każdy poniedziałek.',
            },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'Strona bierna',
          parts: ['be', '+ trzecia forma'],
        },
        {
          type: 'table',
          header: ['Forma', 'Przykład'],
          rows: [
            ['Present Simple', 'It is made in Poland.'],
            ['Past Simple', 'It was made in 1990.'],
            ['przeczenie', "It isn't made here."],
            ['pytanie', 'Was it made by hand?'],
          ],
        },
        {
          type: 'tip',
          text: '**Be** odmieniasz jak zwykle (am, is, are, was, were), a czasownik główny jest zawsze w trzeciej formie. Trzecie formy znajdziesz w lekcji [[irregular-verbs]].',
        },
      ],
    },
    {
      title: 'Kiedy jej używać',
      blocks: [
        {
          type: 'list',
          items: [
            'Gdy **nie wiesz**, kto to zrobił: ==My wallet was stolen.==',
            'Gdy to **oczywiste** albo **nieważne**: ==Rubbish is collected on Fridays.==',
            'W **wiadomościach**, instrukcjach i tekstach oficjalnych: ==The museum was opened in 2005.==',
          ],
        },
        {
          type: 'examples',
          items: [
            { en: 'The meeting was cancelled.', pl: 'Spotkanie odwołano.' },
            { en: 'Coffee is grown in Brazil.', pl: 'Kawę uprawia się w Brazylii.' },
            {
              en: 'Two people were injured in the crash.',
              pl: 'W wypadku zostały ranne dwie osoby.',
            },
          ],
        },
      ],
    },
    {
      title: 'by: kto to zrobił',
      blocks: [
        {
          type: 'text',
          text: 'Gdy chcesz powiedzieć, kto to zrobił, dodajesz **by**. Robisz to tylko wtedy, gdy to, kto to zrobił, jest ważną, nową informacją.',
        },
        {
          type: 'examples',
          items: [
            { en: 'Hamlet was written by Shakespeare.', pl: 'Hamleta napisał Szekspir.' },
            {
              en: 'The window was broken by the kids next door.',
              pl: 'Okno wybiły dzieci sąsiadów.',
            },
            {
              en: 'The film was directed by a woman from Łódź.',
              pl: 'Film wyreżyserowała kobieta z Łodzi.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Narzędzie to **with**, nie by: ==It was cut with a knife.== By + zaimek (by them, by people, by someone) zwykle pomijasz, bo nic nie dodaje.',
        },
      ],
    },
    {
      title: 'Po polsku: „się”, „-no” i „zostać”',
      blocks: [
        {
          type: 'text',
          text: 'Polskie formy na **-no** i **-to** (zbudowano, ukradziono), wiele zdań z **się** i zdania z **został** to po angielsku zwykle strona bierna z be.',
        },
        {
          type: 'table',
          header: ['Po polsku', 'Po angielsku'],
          rows: [
            ['Ukradziono mi rower.', 'My bike was stolen.'],
            ['Tu mówi się po angielsku.', 'English is spoken here.'],
            ['Okno zostało wybite.', 'The window was broken.'],
            ['Jak to się pisze?', 'How is it spelled?'],
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'My bike stole yesterday.',
          right: 'My bike was stolen yesterday.',
          note: 'Bez be zdanie znaczy, że to rower coś ukradł.',
        },
        {
          type: 'mistake',
          wrong: 'The house was build in 1920.',
          right: 'The house was built in 1920.',
          note: 'Po be stoi trzecia forma, nie forma podstawowa.',
        },
        {
          type: 'mistake',
          wrong: 'This book was written from Sienkiewicz.',
          right: 'This book was written by Sienkiewicz.',
          note: 'Wykonawcę wprowadza by. Po polsku nie ma tu przyimka, więc łatwo zgadnąć źle.',
        },
        {
          type: 'mistake',
          wrong: 'The problem was discussed by them.',
          right: 'The problem was discussed.',
          note: 'By them nic nie mówi. Pomiń je.',
        },
      ],
    },
  ],
};
