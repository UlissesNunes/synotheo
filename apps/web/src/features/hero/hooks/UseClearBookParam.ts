import { useEffect } from 'react';

import { BOOK_PARAM } from '../data/RequestedBook';

/**
 * O servidor já leu ?livro= e a estante abriu no livro certo.
 * Aqui o parâmetro só sai do endereço: daí em diante a estante é dona da própria posição.
 *
 * Roda num efeito porque, numa navegação por <Link>, o Next só atualiza a barra de
 * endereço depois de desenhar a página; no efeito, a URL já é a nova.
 */
export function useClearBookParam(): void {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has(BOOK_PARAM)) return;

    url.searchParams.delete(BOOK_PARAM);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);
}
