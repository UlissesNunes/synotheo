import { type BookSlug } from '@/shared/bible';

import { HeroFooter } from './HeroFooter';
import { HeroHeader } from './HeroHeader';
import { HeroSection } from './HeroSection';

interface HomePageProps {
  /** Livro em que a estante nasce. Sem ele, a estante abre em Gênesis. */
  readonly requestedBook?: BookSlug;
}

/** Conteúdo da página inicial, usado por / e por /estante/[livro]. */
export function HomePage({ requestedBook }: HomePageProps) {
  return (
    <>
      <HeroHeader />
      <HeroSection requestedBook={requestedBook} />
      <HeroFooter />
    </>
  );
}
