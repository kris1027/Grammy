import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover:
// continuous, perfect, modals, two objects (I was given), It is said that, He is said to, get.

export const passiveTensesAndModals: Lesson<TopicId> = {
  review: 'checked',
  related: ['passive-voice', 'have-something-done', 'modals-in-the-past'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Stronę bierną zbudujesz w każdym czasie: **be** przyjmuje formę czasu, a czasownik główny zostaje w trzeciej formie. Po czasowniku modalnym stoi **be** + trzecia forma.',
        },
        {
          type: 'examples',
          items: [
            { en: 'The road is being repaired.', pl: 'Droga jest w remoncie.' },
            { en: 'All the tickets have been sold.', pl: 'Wszystkie bilety zostały sprzedane.' },
            { en: 'The work will be finished tomorrow.', pl: 'Praca zostanie skończona jutro.' },
            { en: 'This must be done today.', pl: 'To trzeba zrobić dzisiaj.' },
          ],
        },
      ],
    },
    {
      title: 'Budowa',
      blocks: [
        {
          type: 'formula',
          label: 'W każdym czasie',
          parts: ['be w tym czasie', '+ trzecia forma'],
        },
        {
          type: 'table',
          header: ['Czas', 'Strona bierna'],
          rows: [
            ['Present Continuous', 'it is being made'],
            ['Past Continuous', 'it was being made'],
            ['Present Perfect', 'it has been made'],
            ['Past Perfect', 'it had been made'],
            ['will', 'it will be made'],
            ['be going to', 'it is going to be made'],
          ],
        },
        {
          type: 'tip',
          text: 'Czasy continuous mają **being**, a czasy perfect mają **been**. Resztę budujesz tak samo jak w [[passive-voice]].',
        },
      ],
    },
    {
      title: 'Po can, must, should',
      blocks: [
        {
          type: 'formula',
          label: 'Po czasowniku modalnym',
          parts: ['modalny', '+ be', '+ trzecia forma'],
        },
        {
          type: 'examples',
          items: [
            { en: 'The form must be signed.', pl: 'Formularz musi zostać podpisany.' },
            { en: "It can't be done.", pl: 'Tego nie da się zrobić.' },
            { en: 'Phones should be switched off.', pl: 'Telefony należy wyłączyć.' },
            {
              en: 'The car might have been stolen.',
              pl: 'Samochód mógł zostać ukradziony.',
              note: 'O przeszłości: modalny + have been + trzecia forma.',
            },
          ],
        },
      ],
    },
    {
      title: 'Dwa dopełnienia: I was given',
      blocks: [
        {
          type: 'text',
          text: 'Give, send, offer, show i tell mają dwa dopełnienia: osobę i rzecz. W stronie biernej na początek zwykle idzie **osoba**. Po polsku mówisz tu „dostałem” albo „zaproponowano mi”.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I was given a present.', pl: 'Dostałem prezent.' },
            { en: 'She was offered a job in London.', pl: 'Zaproponowano jej pracę w Londynie.' },
            { en: 'We were told to wait.', pl: 'Kazano nam czekać.' },
            { en: 'He was shown the way.', pl: 'Pokazano mu drogę.' },
          ],
        },
      ],
    },
    {
      title: 'It is said that, he is said to',
      blocks: [
        {
          type: 'table',
          header: ['Zdanie', 'Znaczenie'],
          rows: [
            ['It is said that he is rich.', 'mówi się, że jest bogaty'],
            ['He is said to be rich.', 'podobno jest bogaty'],
            ['He is said to have left.', 'podobno wyjechał'],
          ],
        },
        {
          type: 'examples',
          items: [
            {
              en: 'It is believed that the painting is fake.',
              pl: 'Uważa się, że obraz jest podróbką.',
            },
            {
              en: 'She is thought to be the best player.',
              pl: 'Uchodzi za najlepszą zawodniczkę.',
            },
            {
              en: 'The thieves are reported to have escaped.',
              pl: 'Według doniesień złodzieje uciekli.',
            },
          ],
        },
        {
          type: 'tip',
          text: 'Tak samo działają believe, think, know, expect i report. To styl wiadomości i tekstów oficjalnych. O przeszłości mówisz z **to have** + trzecia forma.',
        },
      ],
    },
    {
      title: 'get zamiast be',
      blocks: [
        {
          type: 'text',
          text: 'W mowie zamiast be możesz użyć **get**, gdy coś się komuś **przydarza**, często coś złego, albo gdy coś się zmienia.',
        },
        {
          type: 'examples',
          items: [
            { en: 'He got hurt in the accident.', pl: 'Został ranny w wypadku.' },
            { en: 'My car got stolen last night.', pl: 'Wczoraj w nocy ukradli mi samochód.' },
            { en: 'They got married last year.', pl: 'Pobrali się w zeszłym roku.' },
            { en: 'I get paid on Fridays.', pl: 'Wypłatę dostaję w piątki.' },
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'The road is repairing.',
          right: 'The road is being repaired.',
          note: 'Droga sama się nie remontuje. Continuous w stronie biernej ma being.',
        },
        {
          type: 'mistake',
          wrong: 'The letter has sent.',
          right: 'The letter has been sent.',
          note: 'W czasach perfect potrzebne jest been.',
        },
        {
          type: 'mistake',
          wrong: 'It must be do today.',
          right: 'It must be done today.',
          note: 'Po must be stoi trzecia forma.',
        },
        {
          type: 'mistake',
          wrong: 'He is said that he is rich.',
          right: 'He is said to be rich.',
          note: 'Albo It is said that he is rich, albo He is said to be rich. Nie mieszaj obu.',
        },
      ],
    },
  ],
};
