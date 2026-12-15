import { useEffect, useState, useSyncExternalStore } from 'react';

import { getBookBySlug, isBookSlug } from '@/shared/bible';

const BOOK_PARAM = 'livro';

const unsubscribeNothing = () => undefined;

/** Nada muda depois da montagem: este "store" só existe para saber se já estamos no navegador. */
function subscribeToNothing(): () => void {
  return unsubscribeNothing;
}

function isClientSnapshot(): boolean {
  return true;
}

function isServerSnapshot(): boolean {
  return false;
}

function readRequestedIndex(): number | null {
  const slug = new URLSearchParams(window.location.search).get(BOOK_PARAM);
  return slug !== null && isBookSlug(slug) ? getBookBySlug(slug).order - 1 : null;
}

/**
 * Índice do livro pedido em `?livro=` (ex.: /?livro=levitico), lido UMA vez, quando a estante abre.
 * Depois disso, o parâmetro sai do endereço e a estante passa a ser dona da própria posição.
 */
export function useRequestedBookIndex(): number | null {
  const isClient = useSyncExternalStore(subscribeToNothing, isClientSnapshot, isServerSnapshot);

  // undefined = ainda não lido; null = lido, mas sem livro válido.
  const [requested, setRequested] = useState<number | null | undefined>(undefined);

  if (isClient && requested === undefined) {
    setRequested(readRequestedIndex());
  }

  useEffect(() => {
    if (requested === undefined) return;

    const url = new URL(window.location.href);
    if (!url.searchParams.has(BOOK_PARAM)) return;

    url.searchParams.delete(BOOK_PARAM);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }, [requested]);

  return requested ?? null;
}
