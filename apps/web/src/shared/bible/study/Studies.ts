import { type BookSlug } from '../BibleBooks';
import { type BookStudy } from './BookStudy';
import { GENESIS_STUDY } from './Genesis';

/** Os estudos já escritos, por livro. Cada lote autorizado entra aqui. */
const STUDIES: Partial<Record<BookSlug, BookStudy>> = {
  genesis: GENESIS_STUDY,
};

/** Regra 3: só devolve o estudo se ele foi autorizado; rascunhos nunca chegam à tela. */
export function getApprovedStudy(slug: BookSlug): BookStudy | null {
  const study = STUDIES[slug];
  return study?.status === 'approved' ? study : null;
}

/** Todos os estudos registrados, autorizados ou não (para o teste de integridade). */
export function getAllStudies(): readonly BookStudy[] {
  return Object.values(STUDIES);
}
