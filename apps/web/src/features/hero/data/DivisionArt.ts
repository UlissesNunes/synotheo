import { type BookDivision } from '@/shared/bible';

export interface DivisionArt {
  readonly background: string;
  readonly ink: string;
  readonly accent: string;
}

const LAW = { background: '#e9dcc3', ink: '#141414', accent: '#c2412d' } as const;
const HISTORY = { background: '#1f3fb0', ink: '#f2ead8', accent: '#e9b949' } as const;
/** Cinza grafite: escuro sem ser preto, e bem distinto do cobalto dos Históricos. */
const PROPHETS = { background: '#3e4349', ink: '#f2ead8', accent: '#c2412d' } as const;
const LETTERS = { background: '#e9dcc3', ink: '#1f3fb0', accent: '#141414' } as const;

/**
 * Paleta de serigrafia: tinta preta, cobalto, vermelhão, grafite e creme.
 * Provisório (Fase 10.1): as divisões novas reaproveitam as cores das antigas
 * até o preview das cores próprias (Fase 10.3).
 */
export const DIVISION_ART = {
  pentateuch: LAW,
  history: HISTORY,
  poetry: { background: '#c2412d', ink: '#f2ead8', accent: '#141414' },
  majorProphets: PROPHETS,
  minorProphets: PROPHETS,
  gospels: { background: '#f2ead8', ink: '#1f3fb0', accent: '#c2412d' },
  acts: HISTORY,
  paulineEpistles: LETTERS,
  generalEpistles: LETTERS,
  revelation: PROPHETS,
} as const satisfies Record<BookDivision, DivisionArt>;
