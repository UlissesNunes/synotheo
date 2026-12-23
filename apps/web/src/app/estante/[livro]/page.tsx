import { type Metadata } from 'next';
import { notFound } from 'next/navigation';

import { HomePage } from '@/features/hero';
import { BIBLE_BOOKS, isBookSlug } from '@/shared/bible';

interface ShelfRouteProps {
  readonly params: Promise<{ livro: string }>;
}

/** Só existem as 66 versões geradas no build; qualquer outro endereço vira 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return BIBLE_BOOKS.map((book) => ({ livro: book.slug }));
}

/** O conteúdo repete a página inicial, então estas versões ficam fora dos buscadores. */
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

/** A página inicial já nascendo num livro. Chega aqui pela reescrita de /?livro= no next.config.ts. */
export default async function ShelfRoute({ params }: ShelfRouteProps) {
  const { livro } = await params;
  if (!isBookSlug(livro)) {
    notFound();
  }

  return <HomePage requestedBook={livro} />;
}
