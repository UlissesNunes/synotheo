import { type BookSlug } from '../BibleBooks';
import { type BookStudy } from './BookStudy';
import { DEUTERONOMIO_STUDY } from './Deuteronomio';
import { EXODO_STUDY } from './Exodo';
import { GENESIS_STUDY } from './Genesis';
import { JOSUE_STUDY } from './Josue';
import { JUIZES_STUDY } from './Juizes';
import { LEVITICO_STUDY } from './Levitico';
import { NUMEROS_STUDY } from './Numeros';
import { PRIMEIRO_SAMUEL_STUDY } from './PrimeiroSamuel';
import { RUTE_STUDY } from './Rute';
import { SEGUNDO_SAMUEL_STUDY } from './SegundoSamuel';

/** Os estudos já escritos, por livro. Cada lote autorizado entra aqui. */
const STUDIES: Partial<Record<BookSlug, BookStudy>> = {
  // Pentateuco
  genesis: GENESIS_STUDY,
  exodo: EXODO_STUDY,
  levitico: LEVITICO_STUDY,
  numeros: NUMEROS_STUDY,
  deuteronomio: DEUTERONOMIO_STUDY,

  // Livros Históricos
  josue: JOSUE_STUDY,
  juizes: JUIZES_STUDY,
  rute: RUTE_STUDY,
  '1-samuel': PRIMEIRO_SAMUEL_STUDY,
  '2-samuel': SEGUNDO_SAMUEL_STUDY,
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
