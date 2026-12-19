import type { Lesson } from '../../model/types';
import type { TopicId } from '../catalog';

// A lesson in the light template from spec 0009 (*Lesson template*). Must cover: suggest,
// insist, recommend, it is essential that, should instead, fixed phrases.

export const subjunctive: Lesson<TopicId> = {
  review: 'checked',
  related: ['second-conditional', 'should-and-had-better', 'gerunds-and-infinitives'],
  sections: [
    {
      title: 'Najważniejsze',
      blocks: [
        {
          type: 'text',
          text: 'Tryb łączący to **forma podstawowa** czasownika po that, taka sama dla każdej osoby: **he go**, **she be**, bez -s. Używasz go po słowach, które coś zalecają albo czegoś wymagają, głównie w formalnym stylu.',
        },
        {
          type: 'examples',
          items: [
            { en: 'I suggest that he go home.', pl: 'Proponuję, żeby poszedł do domu.' },
            { en: 'They insisted that she be present.', pl: 'Nalegali, żeby była obecna.' },
            {
              en: 'It is essential that everyone arrive on time.',
              pl: 'Ważne, żeby wszyscy przyszli punktualnie.',
            },
            {
              en: 'The doctor recommended that he not drink alcohol.',
              pl: 'Lekarz zalecił, żeby nie pił alkoholu.',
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
          label: 'Tryb łączący',
          parts: ['suggest, insist…', 'that', 'podmiot', 'forma podstawowa'],
        },
        {
          type: 'tip',
          text: 'Przeczenie to samo **not** przed czasownikiem, bez do: ==that he not be late==. Czas głównego zdania nic nie zmienia: ==She suggested that he go.==',
        },
      ],
    },
    {
      title: 'Czasowniki, które zalecają',
      blocks: [
        {
          type: 'table',
          header: ['Czasownik', 'Przykład'],
          rows: [
            ['suggest', 'I suggest that she wait.'],
            ['recommend', 'We recommend that he rest.'],
            ['insist', 'She insists that he leave.'],
            ['demand', 'They demanded that he pay.'],
            ['propose', 'I propose that we meet.'],
            ['request', 'We request that you reply.'],
          ],
        },
        {
          type: 'tip',
          text: 'Po suggest i recommend możesz też postawić samo -ing, bez osoby: ==I suggest leaving early.== Nigdy nie mówisz suggest + osoba + to.',
        },
      ],
    },
    {
      title: 'It is essential that…',
      blocks: [
        {
          type: 'text',
          text: 'Tak samo działa po przymiotnikach, które mówią, że coś jest ważne albo konieczne: **essential**, **important**, **vital**, **necessary**, **crucial**.',
        },
        {
          type: 'examples',
          items: [
            { en: 'It is important that he be told.', pl: 'Ważne, żeby mu o tym powiedziano.' },
            {
              en: "It's vital that she take the medicine.",
              pl: 'To bardzo ważne, żeby wzięła lekarstwo.',
            },
            {
              en: 'It is necessary that every student register.',
              pl: 'Każdy student musi się zarejestrować.',
            },
            {
              en: "It's crucial that we not lose this client.",
              pl: 'Nie możemy stracić tego klienta.',
            },
          ],
        },
      ],
    },
    {
      title: 'should zamiast trybu łączącego',
      blocks: [
        {
          type: 'text',
          text: 'W brytyjskim angielskim zamiast trybu łączącego często mówi się **should** + forma podstawowa. W luźnej mowie Brytyjczycy stawiają nawet zwykły czas. Sam tryb łączący jest częstszy w amerykańskim i formalnym angielskim.',
        },
        {
          type: 'table',
          header: ['Styl', 'Zdanie'],
          rows: [
            ['formalny', 'I suggest that he go.'],
            ['brytyjski', 'I suggest that he should go.'],
            ['potoczny', 'I suggest that he goes.'],
          ],
        },
      ],
    },
    {
      title: 'Stałe zwroty',
      blocks: [
        {
          type: 'text',
          text: 'Tryb łączący przetrwał też w kilku starych zwrotach. Uczysz się ich na pamięć, bez budowania od nowa.',
        },
        {
          type: 'table',
          header: ['Zwrot', 'Znaczenie'],
          rows: [
            ['God save the King!', 'Boże, chroń króla!'],
            ['Long live the Queen!', 'Niech żyje królowa!'],
            ['Heaven forbid!', 'Broń Boże!'],
            ['if need be', 'w razie potrzeby'],
            ['Be that as it may…', 'Tak czy inaczej…'],
            ['as it were', 'że tak powiem'],
            ['If I were you…', 'Na twoim miejscu…'],
          ],
        },
      ],
    },
    {
      title: 'Typowe błędy',
      blocks: [
        {
          type: 'mistake',
          wrong: 'I suggest you to go home.',
          right: 'I suggest that you go home.',
          note: 'Po suggest nie ma osoby + to.',
        },
        {
          type: 'mistake',
          wrong: "It's essential that she not misses it.",
          right: "It's essential that she not miss it.",
          note: 'W trybie łączącym zawsze stoi forma podstawowa, bez -s.',
        },
        {
          type: 'mistake',
          wrong: 'They insisted that he was present.',
          right: 'They insisted that he be present.',
          note: 'Gdy insist to żądanie, stawiasz formę podstawową. Was znaczyłoby, że twierdzili, że był.',
        },
      ],
    },
  ],
};
