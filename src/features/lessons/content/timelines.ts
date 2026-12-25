import type { Timeline } from '../model/types';
import type { TenseId } from './catalog';

// One small drawing per tense (spec 0012, AC-15). AI draft: you check the labels and the
// spoken lines. Places run from 0 (left) to 1 (right).

const timelinesByTense: Readonly<Record<TenseId, Timeline>> = {
  'present-simple': {
    now: 0.5,
    dots: [0.1, 0.3, 0.5, 0.7, 0.9],
    pulse: 0.5,
    labels: ['I walk every day'],
    spoken: 'Oś czasu: chodzę pieszo codziennie, czynność się powtarza',
  },
  'present-continuous': {
    now: 0.5,
    wave: [0.3, 0.7],
    labels: ['I am reading'],
    spoken: 'Oś czasu: czytam właśnie teraz',
  },
  'present-perfect': {
    now: 0.8,
    dashes: [0.35, 0.8],
    dots: [0.35],
    pulse: 0.35,
    labels: ['I have lost my key'],
    spoken: 'Oś czasu: zgubiłem klucz i nadal go nie mam',
  },
  'present-perfect-continuous': {
    now: 0.8,
    wave: [0.2, 0.8],
    labels: ['I have been waiting'],
    spoken: 'Oś czasu: czekam od jakiegoś czasu aż do teraz',
  },
  'past-simple': {
    now: 1,
    dots: [0.4],
    pulse: 0.4,
    labels: ['I called'],
    spoken: 'Oś czasu: zadzwoniłem, jedno wydarzenie w przeszłości',
  },
  'past-continuous': {
    now: 1,
    wave: [0, 0.74],
    dots: [0.55],
    pulse: 0.55,
    labels: ['I was reading…', 'you called'],
    spoken: 'Oś czasu: czytałem, gdy zadzwoniłeś',
  },
  'past-perfect': {
    now: 1,
    dots: [0.3, 0.65],
    pulse: 0.65,
    labels: ['the train had left', 'I arrived'],
    spoken: 'Oś czasu: pociąg odjechał, zanim przyjechałem',
  },
  'past-perfect-continuous': {
    now: 1,
    wave: [0.15, 0.6],
    dots: [0.6],
    pulse: 0.6,
    labels: ['I had been waiting', 'the bus came'],
    spoken: 'Oś czasu: czekałem przez jakiś czas, zanim przyjechał autobus',
  },
  'future-simple': {
    now: 0,
    dots: [0.6],
    pulse: 0.6,
    labels: ['I will call'],
    spoken: 'Oś czasu: zadzwonię, jedno wydarzenie w przyszłości',
  },
  'future-continuous': {
    now: 0,
    wave: [0.35, 0.85],
    dots: [0.6],
    pulse: 0.6,
    labels: ['I will be working', 'at eight'],
    spoken: 'Oś czasu: o ósmej będę w trakcie pracy',
  },
  'future-perfect': {
    now: 0,
    dots: [0.45, 0.8],
    pulse: 0.8,
    labels: ['I will have finished', 'by Friday'],
    spoken: 'Oś czasu: skończę przed piątkiem',
  },
  'future-perfect-continuous': {
    now: 0.3,
    wave: [0.1, 0.8],
    dots: [0.8],
    pulse: 0.8,
    labels: ['I will have been working', 'by June'],
    spoken: 'Oś czasu: w czerwcu minie jakiś czas, odkąd pracuję',
  },
};

const timelinesById: ReadonlyMap<string, Timeline> = new Map(Object.entries(timelinesByTense));

/** The timeline of a tense. Undefined for every other lesson. */
export const getTimeline = (id: string): Timeline | undefined => timelinesById.get(id);
