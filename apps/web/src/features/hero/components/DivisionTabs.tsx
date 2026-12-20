import { useLayoutEffect, useRef } from 'react';

import { type BookDivision } from '@/shared/bible';

import { getTabForDivision, SHELF_TABS } from '../data/ShelfTabs';

interface DivisionTabsProps {
  readonly activeDivision: BookDivision;
  readonly onSelect: (division: BookDivision) => void;
}

/**
 * No celular a faixa de abas rola para o lado: centraliza a aba ativa.
 * No computador tudo cabe, e a função não faz nada.
 */
function revealTab(nav: HTMLElement, tab: HTMLElement, animate: boolean): void {
  if (nav.scrollWidth <= nav.clientWidth) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  nav.scrollTo({
    left: tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2,
    behavior: animate && !reduceMotion ? 'smooth' : 'auto',
  });
}

export function DivisionTabs({ activeDivision, onSelect }: DivisionTabsProps) {
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Dentro de "Profetas", ir de Isaías a Oseias não troca de aba: o indicador fica parado.
  const activeTabId = getTabForDivision(activeDivision).id;

  useLayoutEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const placeIndicator = () => {
      const tab = nav.querySelector<HTMLElement>(`[data-tab="${activeTabId}"]`);
      if (!tab) return;
      indicator.style.width = `${tab.offsetWidth}px`;
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
      // Na abertura da página o pulo é instantâneo; depois disso, desliza.
      revealTab(nav, tab, indicator.dataset.ready === 'true');
    };

    placeIndicator();
    const frame = requestAnimationFrame(() => {
      indicator.dataset.ready = 'true';
    });
    const observer = new ResizeObserver(placeIndicator);
    observer.observe(nav);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [activeTabId]);

  return (
    <nav ref={navRef} aria-label="Divisões da Bíblia" className="hero-tabs">
      <span ref={indicatorRef} className="hero-tabs-indicator" aria-hidden="true" />
      {SHELF_TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          data-tab={tab.id}
          aria-pressed={tab.id === activeTabId}
          className="hero-tab label"
          onClick={() => {
            onSelect(tab.divisions[0]);
          }}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
