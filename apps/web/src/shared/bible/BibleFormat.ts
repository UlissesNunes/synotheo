import { type BibleBook } from './Bible';
import { BIBLE_BOOKS } from './BibleBooks';
import { type DivisionInfo, DIVISIONS, TESTAMENT_LABELS } from './Divisions';

export function formatChapters(count: number): string {
  return count === 1 ? '1 capítulo' : `${count} capítulos`;
}

/** "o 3º dos 5 livros do Pentateuco", "a 1ª das 13 Epístolas Paulinas", "o único Livro Histórico do Novo Testamento". */
function describePlace(position: number, total: number, division: DivisionInfo): string {
  if (total === 1) {
    return `o único ${division.singularName} do ${TESTAMENT_LABELS[division.testament]}`;
  }

  const isFeminine = division.gender === 'feminine';
  const article = isFeminine ? 'a' : 'o';
  const ordinal = isFeminine ? 'ª' : 'º';
  const contraction = isFeminine ? 'das' : 'dos';

  return `${article} ${position}${ordinal} ${contraction} ${total} ${division.groupName}`;
}

/** Frase de apresentação do livro, montada só a partir dos dados. */
export function describeBook(book: BibleBook): string {
  const sameDivision = BIBLE_BOOKS.filter((other) => other.division === book.division);
  const position = sameDivision.indexOf(book) + 1;
  const place = describePlace(position, sameDivision.length, DIVISIONS[book.division]);

  return `${book.name} é o ${book.order}º livro da Bíblia e ${place}. Tema central: ${book.theme}.`;
}
