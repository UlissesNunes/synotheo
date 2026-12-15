import { playInkReveal } from './InkReveal';
import { sheetTiming, TEXT_EASING, TEXT_RISE_MS, TEXT_RISE_STAGGER_MS } from './SheetMotion';

interface DetailRevealOptions {
  readonly reducedMotion: boolean;
  /** Espera antes da primeira linha subir. */
  readonly delayMs: number;
}

/**
 * Entrada do detalhe de um livro: cada linha sobe pela sua máscara, uma após a outra,
 * e o pôster surge em manchas de tinta. Devolve a função que interrompe tudo.
 */
export function playDetailReveal(
  container: HTMLElement,
  ink: SVGGElement,
  { reducedMotion, delayMs }: DetailRevealOptions,
): () => void {
  const lines = container.querySelectorAll<HTMLElement>('[data-reveal-line] > *');

  const animations = Array.from(lines, (line, index) =>
    line.animate(
      [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
      sheetTiming(TEXT_RISE_MS, TEXT_EASING, reducedMotion, delayMs + index * TEXT_RISE_STAGGER_MS),
    ),
  );

  const stopInk = playInkReveal(Array.from(ink.querySelectorAll('circle')), reducedMotion);

  return () => {
    stopInk();
    for (const animation of animations) {
      animation.cancel();
    }
  };
}
