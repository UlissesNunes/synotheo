import { type ReactNode, type RefObject } from 'react';

import {
  type BibleBook,
  describeBook,
  DIVISION_LABELS,
  formatChapters,
  TESTAMENT_LABELS,
} from '@/shared/bible';

import { BookPoster } from './BookPoster';
import { BookStudyPanel } from './BookStudyPanel';

interface BookDetailProps {
  readonly book: BibleBook;
  readonly inkRef: RefObject<SVGGElement | null>;
  /** h1 na página própria do livro; h2 dentro da folha, que fica sobre a estante. */
  readonly headingLevel?: 'h1' | 'h2';
}

/** Cada linha mora numa máscara própria, para subir sozinha na animação de entrada. */
function DetailLine({ children }: { readonly children: ReactNode }) {
  return (
    <div className="overflow-hidden" data-reveal-line="">
      <div>{children}</div>
    </div>
  );
}

export function BookDetail({ book, inkRef, headingLevel = 'h2' }: BookDetailProps) {
  const Heading = headingLevel;

  return (
    <div className="grid items-start gap-[4vw] max-md:gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex max-w-180 min-w-0 flex-col gap-4.5">
        <DetailLine>
          <p className="label font-medium text-cobalt">
            {book.transliteration} / <bdi className="normal-case">{book.originalName}</bdi>
          </p>
        </DetailLine>
        <DetailLine>
          <Heading
            id="book-detail-title"
            className="font-serif text-[clamp(44px,5.4vw,84px)] leading-none tracking-tight max-md:text-[42px]"
          >
            {book.name}
          </Heading>
        </DetailLine>
        <DetailLine>
          <p className="label text-muted">
            {formatChapters(book.chapters)} / {DIVISION_LABELS[book.division]} /{' '}
            {TESTAMENT_LABELS[book.testament]}
          </p>
        </DetailLine>
        <DetailLine>
          <p className="max-w-[42ch] font-serif text-[17px] leading-normal max-md:text-base">
            {describeBook(book)}
          </p>
        </DetailLine>
        <DetailLine>
          <p className="font-serif text-[15px] text-muted italic">
            Autoria segundo a tradição: {book.traditionalAuthor}.
          </p>
        </DetailLine>

        <BookStudyPanel book={book} />
      </div>

      <BookPoster book={book} inkRef={inkRef} />
    </div>
  );
}
