import { HomePage } from '@/features/hero';

/**
 * Página inicial estática: gerada no build e entregue pronta pela CDN, com a estante em Gênesis.
 * Endereços com ?livro= válido são reescritos no next.config.ts para /estante/[livro].
 */
export default function Home() {
  return <HomePage />;
}
