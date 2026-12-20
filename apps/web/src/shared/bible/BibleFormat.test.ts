import { describe, expect, it } from 'vitest';

import { describeBook, formatChapters } from './BibleFormat';
import { getBookBySlug } from './BibleQueries';

describe('formatChapters', () => {
  it('usa o singular só para um capítulo', () => {
    expect(formatChapters(1)).toBe('1 capítulo');
    expect(formatChapters(50)).toBe('50 capítulos');
  });
});

describe('describeBook', () => {
  it('conta a posição dentro da divisão (masculino)', () => {
    expect(describeBook(getBookBySlug('levitico'))).toBe(
      'Levítico é o 3º livro da Bíblia e o 3º dos 5 livros do Pentateuco. ' +
        'Tema central: Santidade e sacrifício.',
    );
    expect(describeBook(getBookBySlug('2-reis'))).toContain('o 7º dos 12 Livros Históricos');
    expect(describeBook(getBookBySlug('lamentacoes'))).toContain('o 3º dos 5 Profetas Maiores');
  });

  it('concorda no feminino para as epístolas', () => {
    expect(describeBook(getBookBySlug('romanos'))).toContain('a 1ª das 13 Epístolas Paulinas');
    expect(describeBook(getBookBySlug('hebreus'))).toContain('a 1ª das 8 Epístolas Gerais');
  });

  it('trata as divisões de um livro só', () => {
    expect(describeBook(getBookBySlug('atos'))).toContain(
      'Atos é o 44º livro da Bíblia e o único Livro Histórico do Novo Testamento.',
    );
    expect(describeBook(getBookBySlug('apocalipse'))).toContain(
      'o único Livro Profético do Novo Testamento',
    );
  });
});
