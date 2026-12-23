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

  it('os 66 livros têm estudo', () => {
    expect(getAllStudies()).toHaveLength(66);
  });

  it('devolve só estudos autorizados; rascunho nunca chega à tela', () => {
    for (const study of getAllStudies()) {
      const expected = study.status === 'approved' ? study : null;
      expect(getApprovedStudy(study.slug), study.slug).toBe(expected);
    }
  });
});
