import { BOOK_PARAM, HeroFooter, HeroHeader, HeroSection } from '@/features/hero';

interface HomeProps {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Lê ?livro= no servidor: a estante já nasce no livro certo, sem pulo na tela. */
export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;

  return (
    <>
      <HeroHeader />
      <HeroSection requestedBook={params[BOOK_PARAM]} />
      <HeroFooter />
    </>
  );
}
