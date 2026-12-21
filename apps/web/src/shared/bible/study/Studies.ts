import { type BookSlug } from '../BibleBooks';
import { AGEU_STUDY } from './Ageu';
import { AMOS_STUDY } from './Amos';
import { type BookStudy } from './BookStudy';
import { CANTARES_STUDY } from './Cantares';
import { DANIEL_STUDY } from './Daniel';
import { DEUTERONOMIO_STUDY } from './Deuteronomio';
import { ECLESIASTES_STUDY } from './Eclesiastes';
import { ESDRAS_STUDY } from './Esdras';
import { ESTER_STUDY } from './Ester';
import { EXODO_STUDY } from './Exodo';
import { EZEQUIEL_STUDY } from './Ezequiel';
import { GENESIS_STUDY } from './Genesis';
import { HABACUQUE_STUDY } from './Habacuque';
import { ISAIAS_STUDY } from './Isaias';
import { JEREMIAS_STUDY } from './Jeremias';
import { JO_STUDY } from './Jo';
import { JOEL_STUDY } from './Joel';
import { JONAS_STUDY } from './Jonas';
import { JOSUE_STUDY } from './Josue';
import { JUIZES_STUDY } from './Juizes';
import { LAMENTACOES_STUDY } from './Lamentacoes';
import { LEVITICO_STUDY } from './Levitico';
import { MALAQUIAS_STUDY } from './Malaquias';
import { MIQUEIAS_STUDY } from './Miqueias';
import { NAUM_STUDY } from './Naum';
import { NEEMIAS_STUDY } from './Neemias';
import { NUMEROS_STUDY } from './Numeros';
import { OBADIAS_STUDY } from './Obadias';
import { OSEIAS_STUDY } from './Oseias';
import { PRIMEIRO_CRONICAS_STUDY } from './PrimeiroCronicas';
import { PRIMEIRO_REIS_STUDY } from './PrimeiroReis';
import { PRIMEIRO_SAMUEL_STUDY } from './PrimeiroSamuel';
import { PROVERBIOS_STUDY } from './Proverbios';
import { RUTE_STUDY } from './Rute';
import { SALMOS_STUDY } from './Salmos';
import { SEGUNDO_CRONICAS_STUDY } from './SegundoCronicas';
import { SEGUNDO_REIS_STUDY } from './SegundoReis';
import { SEGUNDO_SAMUEL_STUDY } from './SegundoSamuel';
import { SOFONIAS_STUDY } from './Sofonias';
import { ZACARIAS_STUDY } from './Zacarias';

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
  '1-reis': PRIMEIRO_REIS_STUDY,
  '2-reis': SEGUNDO_REIS_STUDY,
  '1-cronicas': PRIMEIRO_CRONICAS_STUDY,
  '2-cronicas': SEGUNDO_CRONICAS_STUDY,
  esdras: ESDRAS_STUDY,
  neemias: NEEMIAS_STUDY,
  ester: ESTER_STUDY,

  // Livros Poéticos
  jo: JO_STUDY,
  salmos: SALMOS_STUDY,
  proverbios: PROVERBIOS_STUDY,
  eclesiastes: ECLESIASTES_STUDY,
  cantares: CANTARES_STUDY,

  // Profetas Maiores
  isaias: ISAIAS_STUDY,
  jeremias: JEREMIAS_STUDY,
  lamentacoes: LAMENTACOES_STUDY,
  ezequiel: EZEQUIEL_STUDY,
  daniel: DANIEL_STUDY,

  // Profetas Menores
  oseias: OSEIAS_STUDY,
  joel: JOEL_STUDY,
  amos: AMOS_STUDY,
  obadias: OBADIAS_STUDY,
  jonas: JONAS_STUDY,
  miqueias: MIQUEIAS_STUDY,
  naum: NAUM_STUDY,
  habacuque: HABACUQUE_STUDY,
  sofonias: SOFONIAS_STUDY,
  ageu: AGEU_STUDY,
  zacarias: ZACARIAS_STUDY,
  malaquias: MALAQUIAS_STUDY,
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
