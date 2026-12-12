import { type ReactNode, type RefObject } from 'react';

import {
  type BibleBook,
  describeBook,
  DIVISION_LABELS,
  formatChapters,
  TESTAMENT_LABELS,
} from '@/shared/bible';

import { BookPoster } from './BookPoster';

interface BookDetailProps {
  readonly book: BibleBook;
  readonly inkRef: RefObject<SVGGElement | null>;
}

/** Cada linha mora numa máscara própria, para subir sozinha na animação de entrada. */
function DetailLine({ children }: { readonly children: ReactNode }) {
  return (
    <div className="overflow-hidden" data-sheet-line="">
      <div>{children}</div>
    </div>
  );
}

export function BookDetail({ book, inkRef }: BookDetailProps) {
  return (
    <div className="grid h-full grid-cols-2 items-center gap-[4vw] max-md:h-auto max-md:grid-cols-1 max-md:gap-6">
      <div className="flex max-w-130 flex-col gap-4.5">
        <DetailLine>
          <p className="label font-medium text-cobalt">
            {book.transliteration} / <bdi className="normal-case">{book.originalName}</bdi>
          </p>
        </DetailLine>
        <DetailLine>
          <h2
            id="book-detail-title"
            className="font-serif text-[clamp(44px,5.4vw,84px)] leading-none tracking-tight max-md:text-[42px]"
          >
            {book.name}
          </h2>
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
      </div>

      <BookPoster book={book} inkRef={inkRef} />
    </div>
  );
}
