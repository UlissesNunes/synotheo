import { describe, expect, it } from 'vitest';

import { BOOK_DIVISIONS } from '@/shared/bible';

import { getTabForDivision, SHELF_TABS } from './ShelfTabs';

describe('SHELF_TABS', () => {
  it('tem as 8 abas da estante', () => {
    expect(SHELF_TABS.map((tab) => tab.label)).toEqual([
      'Lei',
      'Históricos',
      'Poéticos',
      'Profetas',
      'Evangelhos',
      'Atos',
      'Cartas',
      'Apocalipse',
    ]);
  });

  it('cobre cada divisão exatamente uma vez, na ordem canônica', () => {
    const divisions = SHELF_TABS.flatMap((tab) => [...tab.divisions]);
    expect(divisions).toEqual([...BOOK_DIVISIONS]);
  });
});

describe('getTabForDivision', () => {
  it('agrupa Profetas Maiores e Menores em Profetas', () => {
    expect(getTabForDivision('majorProphets').label).toBe('Profetas');
    expect(getTabForDivision('minorProphets').label).toBe('Profetas');
  });

  it('agrupa Epístolas Paulinas e Gerais em Cartas', () => {
    expect(getTabForDivision('paulineEpistles').label).toBe('Cartas');
    expect(getTabForDivision('generalEpistles').label).toBe('Cartas');
  });

  it('leva o Pentateuco para a aba Lei', () => {
    expect(getTabForDivision('pentateuch').label).toBe('Lei');
  });
});
