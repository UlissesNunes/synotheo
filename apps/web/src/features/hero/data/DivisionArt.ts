import { type BookDivision } from '@/shared/bible';

export interface DivisionArt {
  readonly background: string;
  readonly ink: string;
  readonly accent: string;
}

/**
 * Paleta de serigrafia: poucas tintas, sempre as mesmas, combinadas de jeitos diferentes.
 * Nenhuma divisão ganha uma cor fora desta lista; é isso que mantém a estante limpa.
 */
const INK = {
  black: '#141414',
  cobalt: '#1f3fb0',
  vermilion: '#c2412d',
  /** Escuro sem ser preto, e bem distinto do cobalto dos Históricos. */
  graphite: '#3e4349',
  /** Só do Apocalipse: mais fundo que o grafite dos Profetas, sem chegar ao preto. */
  deepGraphite: '#2a2e33',
  cream: '#f2ead8',
  paper: '#e9dcc3',
  /** Dourado suave: mesma matiz do anterior, menos croma; 5,0 de contraste com o cobalto. */
  gold: '#dfc07a',
} as const;

/** O destaque pinta o ornamento e o nome original: vermelhão sobre grafite dava só 1,9. */
const PROPHETS = { background: INK.graphite, ink: INK.cream, accent: INK.cream } as const;
const LETTERS = { background: INK.paper, ink: INK.cobalt, accent: INK.black } as const;

/**
 * Uma combinação por aba da estante. Divisões da mesma aba (Profetas, Cartas) dividem
 * as cores e se distinguem pelo ornamento. O NT espelha o AT: Atos troca o fundo e a
 * tinta dos Históricos; o Apocalipse aprofunda o grafite dos Profetas.
 */
export const DIVISION_ART = {
  pentateuch: { background: INK.paper, ink: INK.black, accent: INK.vermilion },
  history: { background: INK.cobalt, ink: INK.cream, accent: INK.gold },
  poetry: { background: INK.vermilion, ink: INK.cream, accent: INK.black },
  majorProphets: PROPHETS,
  minorProphets: PROPHETS,
  gospels: { background: INK.cream, ink: INK.cobalt, accent: INK.vermilion },
  acts: { background: INK.gold, ink: INK.cobalt, accent: INK.cobalt },
  paulineEpistles: LETTERS,
  generalEpistles: LETTERS,
  revelation: { background: INK.deepGraphite, ink: INK.cream, accent: INK.gold },
} as const satisfies Record<BookDivision, DivisionArt>;
