import { describe, expect, it } from 'vitest';

import { STUDY_CATEGORIES } from './BookStudy';
import { getAllStudies, getApprovedStudy } from './Studies';

describe('estudos dos livros', () => {
  it('todo estudo tem as 10 categorias preenchidas', () => {
    for (const study of getAllStudies()) {
      for (const category of STUDY_CATEGORIES) {
        const section = study.sections[category];
        expect(section.summary, `${study.slug}/${category}`).not.toBe('');
        expect(section.facts.length, `${study.slug}/${category}`).toBeGreaterThan(0);
      }
    }
  });

  it('todo estudo autorizado tem a data da autorização', () => {
    for (const study of getAllStudies().filter((s) => s.status === 'approved')) {
      expect(study.approvedOn, study.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('o Antigo Testamento inteiro tem estudo', () => {
    expect(getAllStudies()).toHaveLength(39);
  });

  it('devolve só estudos autorizados', () => {
    expect(getApprovedStudy('genesis')?.slug).toBe('genesis');
    expect(getApprovedStudy('mateus')).toBeNull();
  });
});
