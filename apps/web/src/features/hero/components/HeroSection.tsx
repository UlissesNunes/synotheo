'use client';

import '../styles/HeroChrome.css';

import { useCallback, useRef, useState } from 'react';

import { formatChapters, getBookAt, getFirstBookIndex } from '@/shared/bible';
import { usePrefersReducedMotion } from '@/shared/hooks/UsePrefersReducedMotion';

import { toRequestedBookIndex } from '../data/RequestedBook';
import { useCaptionQueue } from '../hooks/UseCaptionQueue';
import { useClearBookParam } from '../hooks/UseClearBookParam';
import { useSheetHistory } from '../hooks/UseSheetHistory';
import { useShelfEngine } from '../hooks/UseShelfEngine';
import { BookSheet, type BookSheetHandle } from './BookSheet';
import { DivisionTabs } from './DivisionTabs';
import { HeroCursor } from './HeroCursor';
import { Shelf } from './Shelf';
import { ShelfArrows } from './ShelfArrows';
import { ShelfCaption } from './ShelfCaption';

/** Sem ?livro= no endereço, a estante abre em Gênesis. */
const DEFAULT_INDEX = 0;

interface HeroSectionProps {
  /** Livro pedido em ?livro=, entregue pela rota estática /estante/[livro]. */
  readonly requestedBook?: string | readonly string[] | undefined;
}

export function HeroSection({ requestedBook }: HeroSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const initialIndex = toRequestedBookIndex(requestedBook) ?? DEFAULT_INDEX;
  const caption = useCaptionQueue(initialIndex);

  useClearBookParam();

  const [sheetIndex, setSheetIndex] = useState<number | null>(null);
  const sheetRef = useRef<BookSheetHandle>(null);
  const sheetHistory = useSheetHistory(() => {
    sheetRef.current?.close();
  });

  const { sectionRef, stageRef, probeRef, playRingRef, handlers, controls } = useShelfEngine({
    initialIndex,
    onActiveChange: caption.show,
    onOpenRequest: openSheet,
  });

  function openSheet() {
    if (sheetIndex !== null) return;
    controls.setOpen(true);
    setSheetIndex(caption.activeIndex);
    sheetHistory.push(getBookAt(caption.activeIndex).slug);
  }

  const handleSheetClosed = useCallback(() => {
    setSheetIndex(null);
    controls.setOpen(false);
    sheetHistory.release();
  }, [controls, sheetHistory]);

  const activeBook = getBookAt(caption.activeIndex);

  return (
    <main className="relative h-svh overflow-hidden select-none">
      <DivisionTabs
        activeDivision={activeBook.division}
        onSelect={(division) => {
          controls.goToIndex(getFirstBookIndex(division));
        }}
      />

      <Shelf
        sectionRef={sectionRef}
        stageRef={stageRef}
        probeRef={probeRef}
        playRingRef={playRingRef}
        handlers={handlers}
        onPlay={controls.open}
      />

      <ShelfCaption
        entries={caption.entries}
        reducedMotion={reducedMotion}
        onExited={caption.remove}
      />

      <ShelfArrows onStep={controls.step} />

      <p className="sr-only" aria-live="polite">
        {activeBook.name}, {formatChapters(activeBook.chapters)}
      </p>

      <HeroCursor />

      <BookSheet
        ref={sheetRef}
        bookIndex={sheetIndex}
        reducedMotion={reducedMotion}
        getOriginRect={controls.getCoverRect}
        onClosed={handleSheetClosed}
      />
    </main>
  );
}
