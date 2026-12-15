import { type Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BookPage } from '@/features/hero';
import { BIBLE_BOOKS, describeBook, getBookBySlug, isBookSlug } from '@/shared/bible';

interface BookRouteProps {
  readonly params: Promise<{ slug: string }>;
}

/** Só existem as 66 páginas geradas no build; qualquer outro endereço vira 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return BIBLE_BOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: BookRouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isBookSlug(slug)) return {};

  const book = getBookBySlug(slug);
  const description = describeBook(book);

  return {
    title: book.name,
    description,
    openGraph: {
      title: `${book.name} · SynoTheo`,
      description,
      type: 'article',
    },
  };
}

export default async function BookRoute({ params }: BookRouteProps) {
  const { slug } = await params;
  if (!isBookSlug(slug)) {
    notFound();
  }

  return <BookPage slug={slug} />;
}
