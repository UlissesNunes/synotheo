import { describe, expect, it } from 'vitest';

import { BOOK_DIVISIONS, type BookDivision, LAST_OLD_TESTAMENT_ORDER, TOTAL_BOOKS } from './Bible';
import { BIBLE_BOOKS, TOTAL_CHAPTERS } from './BibleBooks';
import {
  getBookAt,
  getBookBySlug,
  getFirstBookIndex,
  getNeighbors,
  isBookSlug,
} from './BibleQueries';
import { DIVISIONS } from './Divisions';

/** Quantos livros cada divisão tem na divisão protestante tradicional. */
const BOOKS_PER_DIVISION = {
  pentateuch: 5,
  history: 12,
  poetry: 5,
  majorProphets: 5,
  minorProphets: 12,
  gospels: 4,
  acts: 1,
  paulineEpistles: 13,
  generalEpistles: 8,
  revelation: 1,
} as const satisfies Record<BookDivision, number>;

describe('BIBLE_BOOKS', () => {
  it('tem os 66 livros, 39 no Antigo e 27 no Novo Testamento', () => {
    expect(BIBLE_BOOKS).toHaveLength(TOTAL_BOOKS);
    expect(BIBLE_BOOKS.filter((book) => book.testament === 'old')).toHaveLength(
      LAST_OLD_TESTAMENT_ORDER,
    );
    expect(BIBLE_BOOKS.filter((book) => book.testament === 'new')).toHaveLength(27);
  });

  it('soma os 1.189 capítulos das Bíblias protestantes', () => {
    expect(TOTAL_CHAPTERS).toBe(1189);
  });

  it('tem slugs únicos e reconhecidos pelo type guard', () => {
    const slugs = new Set(BIBLE_BOOKS.map((book) => book.slug));
    expect(slugs.size).toBe(TOTAL_BOOKS);
    for (const book of BIBLE_BOOKS) {
      expect(isBookSlug(book.slug)).toBe(true);
    }
  });

  it('tem a posição canônica igual à ordem da lista', () => {
    BIBLE_BOOKS.forEach((book, index) => {
      expect(book.order).toBe(index + 1);
    });
  });
});

describe('divisões', () => {
  it('distribui os livros nas 10 divisões com as quantidades tradicionais', () => {
    for (const division of BOOK_DIVISIONS) {
      const books = BIBLE_BOOKS.filter((book) => book.division === division);
      expect(books, division).toHaveLength(BOOKS_PER_DIVISION[division]);
    }
  });

  it('põe cada livro numa divisão do seu próprio Testamento', () => {
    for (const book of BIBLE_BOOKS) {
      expect(DIVISIONS[book.division].testament, book.name).toBe(book.testament);
    }
  });

  it('forma blocos contínuos, na mesma ordem das abas', () => {
    const sequence = BIBLE_BOOKS.map((book) => book.division).filter(
      (division, index, all) => index === 0 || division !== all[index - 1],
    );
    expect(sequence).toEqual([...BOOK_DIVISIONS]);
  });

  it('coloca os casos de fronteira no lugar certo', () => {
    expect(getBookBySlug('lamentacoes').division).toBe('majorProphets');
    expect(getBookBySlug('atos').division).toBe('acts');
    expect(getBookBySlug('hebreus').division).toBe('generalEpistles');
    expect(getBookBySlug('apocalipse').division).toBe('revelation');
  });

  it('encontra o primeiro livro de cada divisão', () => {
    expect(getBookAt(getFirstBookIndex('pentateuch')).slug).toBe('genesis');
    expect(getBookAt(getFirstBookIndex('minorProphets')).slug).toBe('oseias');
    expect(getBookAt(getFirstBookIndex('generalEpistles')).slug).toBe('hebreus');
  });
});

describe('getBookAt', () => {
  it('lança erro fora do intervalo', () => {
    expect(getBookAt(0).slug).toBe('genesis');
    expect(() => getBookAt(TOTAL_BOOKS)).toThrow(RangeError);
  });
});

describe('getNeighbors', () => {
  it('devolve o anterior e o próximo de um livro do meio', () => {
    const { previous, next } = getNeighbors(getBookBySlug('levitico'));
    expect(previous.slug).toBe('exodo');
    expect(next.slug).toBe('numeros');
  });

  it('dá a volta nas pontas, como a estante', () => {
    expect(getNeighbors(getBookBySlug('genesis')).previous.slug).toBe('apocalipse');
    expect(getNeighbors(getBookBySlug('apocalipse')).next.slug).toBe('genesis');
  });
});
