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

/**
 * As cores da capa, traduzidas para o papel do site. Auxiliares: a cor principal do
 * detalhe continua sendo a da SynoTheo (preto e cobalto, e as referências em cobalto).
 */
export interface DetailTone {
  /** Texto e borda dos selos e a linha do "Estudo do livro": legível no papel (≥ 4,5). */
  readonly text: string;
  /** Fundo dos selos: o fundo da capa, diluído no papel. */
  readonly wash: string;
  /** Filete dos versículos e marcador da categoria aberta: o destaque da capa. */
  readonly line: string;
}

/** Mistura a tinta com transparência: sobre o papel, vira um tom bem claro da mesma cor. */
function diluted(ink: string, percent: number): string {
  return `color-mix(in srgb, ${ink} ${String(percent)}%, transparent)`;
}

/** O dourado não serve para texto no papel (contraste 1,6): só entra como fundo ou filete. */
const PROPHETS_DETAIL = {
  text: INK.graphite,
  wash: diluted(INK.graphite, 9),
  line: INK.graphite,
} as const;
const LETTERS_DETAIL = { text: INK.cobalt, wash: INK.paper, line: INK.black } as const;

export const DIVISION_DETAIL = {
  pentateuch: { text: INK.vermilion, wash: INK.paper, line: INK.vermilion },
  history: { text: INK.cobalt, wash: diluted(INK.cobalt, 9), line: INK.gold },
  poetry: { text: INK.vermilion, wash: diluted(INK.vermilion, 10), line: INK.black },
  majorProphets: PROPHETS_DETAIL,
  minorProphets: PROPHETS_DETAIL,
  gospels: { text: INK.cobalt, wash: diluted(INK.cobalt, 7), line: INK.vermilion },
  acts: { text: INK.cobalt, wash: diluted(INK.gold, 45), line: INK.cobalt },
  paulineEpistles: LETTERS_DETAIL,
  generalEpistles: LETTERS_DETAIL,
  revelation: { text: INK.deepGraphite, wash: diluted(INK.deepGraphite, 9), line: INK.gold },
} as const satisfies Record<BookDivision, DetailTone>;
