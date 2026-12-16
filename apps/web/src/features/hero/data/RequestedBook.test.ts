import { describe, expect, it } from 'vitest';

import { toRequestedBookIndex } from './RequestedBook';

describe('toRequestedBookIndex', () => {
  it('converte o slug no índice da estante', () => {
    expect(toRequestedBookIndex('genesis')).toBe(0);
    expect(toRequestedBookIndex('jo')).toBe(17);
  });

  it('ignora um slug que não existe', () => {
    expect(toRequestedBookIndex('genesys')).toBeNull();
  });

  it('ignora parâmetro ausente ou repetido', () => {
    expect(toRequestedBookIndex(undefined)).toBeNull();
    expect(toRequestedBookIndex(['jo', 'ester'])).toBeNull();
  });
});
