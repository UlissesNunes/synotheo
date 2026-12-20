import { BOOK_DIVISIONS, type BookDivision, type Testament } from './Bible';

type GrammaticalGender = 'masculine' | 'feminine';

export interface DivisionInfo {
  /** Nome completo, usado na folha do livro: "Livros Históricos". */
  readonly label: string;
  /** Nome curto, usado nas abas da estante: "Históricos". */
  readonly shortLabel: string;
  readonly testament: Testament;
  /** O grupo no plural, para a frase de apresentação: "dos 12 Livros Históricos". */
  readonly groupName: string;
  /** Um só livro na divisão: "o único Livro Histórico do Novo Testamento". */
  readonly singularName: string;
  /** Define "o 3º dos" ou "a 1ª das" na frase de apresentação. */
  readonly gender: GrammaticalGender;
}

/** Divisão protestante tradicional: 5 grupos em cada Testamento, que se espelham. */
export const DIVISIONS = {
  pentateuch: {
    label: 'Pentateuco',
    shortLabel: 'Pentateuco',
    testament: 'old',
    groupName: 'livros do Pentateuco',
    singularName: 'livro do Pentateuco',
    gender: 'masculine',
  },
  history: {
    label: 'Livros Históricos',
    shortLabel: 'Históricos',
    testament: 'old',
    groupName: 'Livros Históricos',
    singularName: 'Livro Histórico',
    gender: 'masculine',
  },
  poetry: {
    label: 'Livros Poéticos',
    shortLabel: 'Poéticos',
    testament: 'old',
    groupName: 'Livros Poéticos',
    singularName: 'Livro Poético',
    gender: 'masculine',
  },
  majorProphets: {
    label: 'Profetas Maiores',
    shortLabel: 'Profetas Maiores',
    testament: 'old',
    groupName: 'Profetas Maiores',
    singularName: 'Profeta Maior',
    gender: 'masculine',
  },
  minorProphets: {
    label: 'Profetas Menores',
    shortLabel: 'Profetas Menores',
    testament: 'old',
    groupName: 'Profetas Menores',
    singularName: 'Profeta Menor',
    gender: 'masculine',
  },
  gospels: {
    label: 'Evangelhos',
    shortLabel: 'Evangelhos',
    testament: 'new',
    groupName: 'Evangelhos',
    singularName: 'Evangelho',
    gender: 'masculine',
  },
  acts: {
    label: 'Livro Histórico',
    shortLabel: 'Histórico',
    testament: 'new',
    groupName: 'Livros Históricos',
    singularName: 'Livro Histórico',
    gender: 'masculine',
  },
  paulineEpistles: {
    label: 'Epístolas Paulinas',
    shortLabel: 'Paulinas',
    testament: 'new',
    groupName: 'Epístolas Paulinas',
    singularName: 'Epístola Paulina',
    gender: 'feminine',
  },
  generalEpistles: {
    label: 'Epístolas Gerais',
    shortLabel: 'Gerais',
    testament: 'new',
    groupName: 'Epístolas Gerais',
    singularName: 'Epístola Geral',
    gender: 'feminine',
  },
  revelation: {
    label: 'Livro Profético',
    shortLabel: 'Profético',
    testament: 'new',
    groupName: 'Livros Proféticos',
    singularName: 'Livro Profético',
    gender: 'masculine',
  },
} as const satisfies Record<BookDivision, DivisionInfo>;

/** Atalho para quem só precisa do nome completo: DIVISION_LABELS.history → "Livros Históricos". */
export const DIVISION_LABELS = Object.fromEntries(
  BOOK_DIVISIONS.map((division) => [division, DIVISIONS[division].label]),
) as Readonly<Record<BookDivision, string>>;

export const TESTAMENT_LABELS = {
  old: 'Antigo Testamento',
  new: 'Novo Testamento',
} as const satisfies Record<Testament, string>;
