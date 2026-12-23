import { TOTAL_BOOKS, TOTAL_CHAPTERS } from '@/shared/bible';
import { Logo } from '@/shared/components/Logo';

const CHAPTERS_LABEL = TOTAL_CHAPTERS.toLocaleString('pt-BR');

/**
 * Grade de 3 colunas iguais nas laterais: o logo fica sempre no centro.
 * A coluna da esquerda fica vazia de propósito; o login entra nela na Fase 13.
 */
export function HeroHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 grid h-21 grid-cols-[1fr_auto_1fr] items-center px-8 max-md:h-16 max-md:px-4">
      <div className="col-start-2">
        <Logo />
      </div>
      <p className="label col-start-3 justify-self-end max-md:hidden">
        {TOTAL_BOOKS} livros / {CHAPTERS_LABEL} capítulos
      </p>
    </header>
  );
}
