import { Fragment } from 'react';

import {
  type BibleBook,
  CERTAINTY_LABELS,
  getApprovedStudy,
  STUDY_CATEGORIES,
  STUDY_CATEGORY_LABELS,
  type StudyFact,
  type StudySection,
} from '@/shared/bible';

interface BookStudyPanelProps {
  readonly book: BibleBook;
}

/**
 * A forma do selo diz o grau de certeza; a cor vem do livro (variáveis --detail-*,
 * declaradas no BookDetail). Assim o selo se lê mesmo sem distinguir cores.
 */
const CERTAINTY_STYLES = {
  certain: 'border-(--detail-text) bg-(--detail-wash)',
  probable: 'border-(--detail-text)',
  traditional: 'border-transparent bg-(--detail-wash)',
  debated: 'border-dashed border-(--detail-text)',
} as const satisfies Record<NonNullable<StudyFact['certainty']>, string>;

function FactValue({ fact }: { readonly fact: StudyFact }) {
  const hasMeta = fact.certainty !== undefined || (fact.references?.length ?? 0) > 0;

  return (
    <dd className="m-0 flex flex-col gap-2">
      <span>{fact.text}</span>
      {hasMeta && (
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans">
          {fact.certainty !== undefined && (
            <span
              className={`border px-2 py-0.5 text-[11px] text-(--detail-text) ${CERTAINTY_STYLES[fact.certainty]}`}
            >
              {CERTAINTY_LABELS[fact.certainty]}
            </span>
          )}
          {fact.references?.map((reference) => (
            <span
              key={reference}
              className="border-l-2 border-(--detail-line) pl-2 text-xs text-cobalt"
            >
              {reference}
            </span>
          ))}
        </span>
      )}
    </dd>
  );
}

/**
 * Uma categoria. <details> nativo: abrir e fechar não roda JavaScript,
 * funciona antes da hidratação e o leitor de tela já entende como expansível.
 */
function StudyItem({ title, section }: { readonly title: string; readonly section: StudySection }) {
  return (
    <details className="group border-b border-ink/15">
      <summary className="flex min-h-14 cursor-pointer list-none items-start gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="mt-px text-sm transition-transform group-open:rotate-90"
        >
          ›
        </span>
        {/* Marcador da categoria aberta: ocupa espaço sempre, para o título não pular. */}
        <span
          aria-hidden="true"
          className="mt-0.5 h-3.5 w-0.75 shrink-0 group-open:bg-(--detail-line)"
        />
        <span className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
          <span className="label shrink-0 md:w-52">{title}</span>
          <span className="font-serif text-[15px] leading-snug text-muted">{section.summary}</span>
        </span>
      </summary>

      <dl className="grid gap-x-5 gap-y-3 pb-6 pl-6 font-serif text-base leading-normal md:grid-cols-[9rem_minmax(0,1fr)]">
        {section.facts.map((fact) => (
          <Fragment key={fact.label}>
            <dt className="label pt-1 text-muted">
              <bdi>{fact.label}</bdi>
            </dt>
            <FactValue fact={fact} />
          </Fragment>
        ))}
      </dl>
    </details>
  );
}

/** As 10 categorias do estudo; só aparece se o estudo do livro foi autorizado (Regra 3). */
export function BookStudyPanel({ book }: BookStudyPanelProps) {
  const study = getApprovedStudy(book.slug);

  if (!study) {
    return <p className="label mt-4 text-muted">Estudo do livro em preparação</p>;
  }

  return (
    <section aria-label={`Estudo de ${book.name}`} className="mt-4">
      <p className="label border-b border-(--detail-text) pb-3">Estudo do livro</p>
      {STUDY_CATEGORIES.map((category) => (
        <StudyItem
          key={category}
          title={STUDY_CATEGORY_LABELS[category]}
          section={study.sections[category]}
        />
      ))}
    </section>
  );
}
