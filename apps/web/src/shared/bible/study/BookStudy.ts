import { type BookSlug } from '../BibleBooks';

/** As 10 categorias da folha do livro, na ordem em que aparecem. */
export const STUDY_CATEGORIES = [
  'originalName',
  'authorship',
  'audience',
  'genre',
  'context',
  'places',
  'structure',
  'keyWords',
  'themes',
  'interpretation',
] as const;
export type StudyCategory = (typeof STUDY_CATEGORIES)[number];

export const STUDY_CATEGORY_LABELS = {
  originalName: 'Nome no original',
  authorship: 'Autor e data',
  audience: 'Destinatários',
  genre: 'Forma',
  context: 'Contexto e ambiente',
  places: 'Lugares',
  structure: 'Estrutura',
  keyWords: 'Palavras no original',
  themes: 'Temas teológicos',
  interpretation: 'Questões de interpretação',
} as const satisfies Record<StudyCategory, string>;

/** O quanto uma afirmação é firme: o leitor sabe o que é fato e o que é tradição. */
export const CERTAINTIES = ['certain', 'probable', 'traditional', 'debated'] as const;
export type Certainty = (typeof CERTAINTIES)[number];

export const CERTAINTY_LABELS = {
  certain: 'Segura',
  probable: 'Provável',
  traditional: 'Tradição',
  debated: 'Questão interpretativa',
} as const satisfies Record<Certainty, string>;

/** Um item dentro da categoria: "Autor" → "Moisés…". */
export interface StudyFact {
  readonly label: string;
  readonly text: string;
  /** O selo de certeza; omitido quando não se aplica. */
  readonly certainty?: Certainty;
  /** Referências que sustentam o item: "Gn 1.1". */
  readonly references?: readonly string[];
}

export interface StudySection {
  /** A linha que aparece com a categoria fechada. */
  readonly summary: string;
  readonly facts: readonly StudyFact[];
}

/**
 * Regra 3: conteúdo teológico só aparece no site depois da autorização.
 * Um estudo em 'draft' pode estar no código, mas nunca é exibido.
 */
export type StudyStatus = 'draft' | 'approved';

export interface BookStudy {
  readonly slug: BookSlug;
  readonly status: StudyStatus;
  /** Data da autorização, no formato AAAA-MM-DD. */
  readonly approvedOn?: string;
  readonly sections: Readonly<Record<StudyCategory, StudySection>>;
}
