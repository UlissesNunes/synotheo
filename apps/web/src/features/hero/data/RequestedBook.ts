import { getBookBySlug, isBookSlug } from '@/shared/bible';

/** Parâmetro de endereço que abre a estante num livro: /?livro=levitico. */
export const BOOK_PARAM = 'livro';

/**
 * Valor bruto de ?livro= → índice do livro na estante, ou null.
 * O valor pode não vir, vir com um slug inválido ou vir repetido (?livro=a&livro=b);
 * em todos esses casos a estante segue o padrão.
 */
export function toRequestedBookIndex(value: string | readonly string[] | undefined): number | null {
  if (typeof value !== 'string' || !isBookSlug(value)) return null;
  return getBookBySlug(value).order - 1;
}
