import { type BookDivision } from '@/shared/bible';

/**
 * Uma aba da estante. A navegação usa 8 abas curtas (boas para o toque no celular);
 * a folha do livro continua mostrando a divisão completa (ex.: "Profetas Menores").
 */
export interface ShelfTab {
  readonly id: string;
  readonly label: string;
  /** Sempre ao menos uma divisão: a primeira é para onde a aba leva. */
  readonly divisions: readonly [BookDivision, ...BookDivision[]];
}

export const SHELF_TABS = [
  { id: 'law', label: 'Lei', divisions: ['pentateuch'] },
  { id: 'history', label: 'Históricos', divisions: ['history'] },
  { id: 'poetry', label: 'Poéticos', divisions: ['poetry'] },
  { id: 'prophets', label: 'Profetas', divisions: ['majorProphets', 'minorProphets'] },
  { id: 'gospels', label: 'Evangelhos', divisions: ['gospels'] },
  { id: 'acts', label: 'Atos', divisions: ['acts'] },
  { id: 'letters', label: 'Cartas', divisions: ['paulineEpistles', 'generalEpistles'] },
  { id: 'revelation', label: 'Apocalipse', divisions: ['revelation'] },
] as const satisfies readonly ShelfTab[];

/** A aba que contém a divisão: Profetas Menores → "Profetas", Epístolas Gerais → "Cartas". */
export function getTabForDivision(division: BookDivision): ShelfTab {
  const tab = SHELF_TABS.find((candidate) =>
    candidate.divisions.some((member) => member === division),
  );
  if (!tab) {
    throw new Error(`Divisão sem aba na estante: ${division}`);
  }
  return tab;
}
