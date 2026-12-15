import { type BibleBook, type BookDivision, TOTAL_BOOKS } from './Bible';
import { BIBLE_BOOKS, type BookSlug } from './BibleBooks';

const BOOKS_BY_SLUG: ReadonlyMap<string, BibleBook> = new Map(
  BIBLE_BOOKS.map((book) => [book.slug, book]),
);

const VALID_SLUGS: ReadonlySet<string> = new Set(BOOKS_BY_SLUG.keys());

export interface BookNeighbors {
  readonly previous: BibleBook;
  readonly next: BibleBook;
}

export function isBookSlug(value: string): value is BookSlug {
  return VALID_SLUGS.has(value);
}

export function getBookBySlug(slug: BookSlug): BibleBook {
  const book = BOOKS_BY_SLUG.get(slug);
  if (!book) {
    throw new Error(`Livro não encontrado: ${slug}`);
  }
  return book;
}

/** Livro pela posição na lista (0 = Gênesis, 65 = Apocalipse). */
export function getBookAt(index: number): BibleBook {
  const book = BIBLE_BOOKS[index];
  if (!book) {
    throw new RangeError(`Índice de livro inválido: ${index}`);
  }
  return book;
}

/** Índice (0 a 65) do primeiro livro da divisão. Usado pelas abas da estante. */
export function getFirstBookIndex(division: BookDivision): number {
  const index = BIBLE_BOOKS.findIndex((book) => book.division === division);
  if (index === -1) {
    throw new Error(`Divisão sem livros: ${division}`);
  }
  return index;
}

/** Livro anterior e próximo, dando a volta como a estante: antes de Gênesis vem Apocalipse. */
export function getNeighbors(book: BibleBook): BookNeighbors {
  const index = book.order - 1;
  return {
    previous: getBookAt((index - 1 + TOTAL_BOOKS) % TOTAL_BOOKS),
    next: getBookAt((index + 1) % TOTAL_BOOKS),
  };
}
