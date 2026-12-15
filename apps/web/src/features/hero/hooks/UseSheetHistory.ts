import { useCallback, useEffect, useMemo, useRef } from 'react';

import { type BookSlug } from '@/shared/bible';

export interface SheetHistory {
  /** Muda o endereço para o livro aberto, criando uma entrada no histórico. */
  readonly push: (slug: BookSlug) => void;
  /** Desfaz a entrada criada pelo push, se ela ainda existir. */
  readonly release: () => void;
}

/**
 * Liga a folha ao histórico do navegador: abrir muda o endereço para /livros/<slug>,
 * e o botão Voltar com a folha aberta chama onBack em vez de sair da página.
 */
export function useSheetHistory(onBack: () => void): SheetHistory {
  const pushedRef = useRef(false);

  const onBackRef = useRef(onBack);
  useEffect(() => {
    onBackRef.current = onBack;
  });

  useEffect(() => {
    const handlePopState = () => {
      if (!pushedRef.current) return;
      pushedRef.current = false;
      onBackRef.current();
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const push = useCallback((slug: BookSlug) => {
    window.history.pushState(null, '', `/livros/${slug}`);
    pushedRef.current = true;
  }, []);

  const release = useCallback(() => {
    if (!pushedRef.current) return;
    pushedRef.current = false;
    window.history.back();
  }, []);

  return useMemo(() => ({ push, release }), [push, release]);
}
